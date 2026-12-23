import {canonicalizeConceptReferences, validateCurriculum} from './curriculum.mts';
import {markdownLinks, parseMarkdown, publicUrl} from './markdown.mts';
import {
  assertDag, availableCardLocales, expressionIdsFor, indexBy, isFixture, isReviewed, languageIndex, required,
} from './relations.mts';
import {assertSchema, ContentError} from './schema.mts';
import type {Card, EditorialContent, Group, LanguageBundle, LanguageProfile, Review, Status, UniversalConcept} from './types.mts';
import {matchingPronunciation} from '../audio/voices.mts';
import {checkExercise} from './exercise-contract.mts';
import {checkStandards} from './standard-contract.mts';

const languages = new Intl.DisplayNames('en', {type: 'language', fallback: 'none'});
const scripts = new Intl.DisplayNames('en', {type: 'script', fallback: 'none'});
const regions = new Intl.DisplayNames('en', {type: 'region', fallback: 'none'});

type Index = ReturnType<typeof languageIndex>;

function canonicalTag(tag: string, location: string): Intl.Locale {
  try {
    const locale = new Intl.Locale(tag);
    if (locale.toString() === tag && locale.baseName === tag && languages.of(locale.language) &&
        (!locale.script || scripts.of(locale.script)) && (!locale.region || regions.of(locale.region))) return locale;
  } catch {
    // Report the editorial field, not the underlying Intl implementation.
  }
  throw new ContentError('locale', location, `etiqueta de idioma sin registro o no canónica: ${tag}`);
}

function checkDate(value: string, location: string) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.valueOf()) || date.toISOString().slice(0, 10) !== value) {
    throw new ContentError('date', location, `fecha de calendario inválida: ${value}`);
  }
}

function assertUnicode(value: unknown, location: string) {
  if (typeof value === 'string') {
    if (/[\uD800-\uDFFF]/u.test(value) || value.normalize('NFC') !== value || value.includes('\0')) {
      throw new ContentError('unicode', location, 'el texto debe ser Unicode válido y estar en NFC');
    }
    return;
  }
  if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) assertUnicode(child, `${location}/${key}`);
  }
}

function checkReview(status: Status, review: Review | undefined, location: string) {
  if (isReviewed(status) && !review) throw new ContentError('review', location, 'falta evidencia de revisión');
  if (review) checkDate(review.date, location);
}

function checkLocalization(localization: {status: Status; review?: Review; sourceRevision: number; locale: string},
  revision: number, profile: LanguageProfile, location: string) {
  if (!profile.availableLocales.includes(localization.locale)) {
    throw new ContentError('locale', location, `localización no declarada en el perfil: ${localization.locale}`);
  }
  checkReview(localization.status, localization.review, location);
  if (localization.sourceRevision > revision || (isReviewed(localization.status) && localization.sourceRevision !== revision)) {
    throw new ContentError('revision', location, `revisión localizada ${localization.sourceRevision}; original ${revision}`);
  }
}

function targetTag(tag: string, target: Intl.Locale, script: string, location: string) {
  const locale = canonicalTag(tag, location);
  if (locale.language !== target.language || (locale.script && locale.script !== script)) {
    throw new ContentError('locale', location, `etiqueta incompatible con el perfil: ${tag}`);
  }
}

function checkProfile(profile: LanguageProfile, locales: readonly string[]) {
  const location = `languages/${profile.id}/profile`;
  const target = canonicalTag(profile.tag, location);
  if (!scripts.of(profile.script) || (target.script && target.script !== profile.script)) {
    throw new ContentError('locale', location, 'la escritura es desconocida o incompatible con la etiqueta del perfil');
  }
  for (const locale of profile.voiceLocales) targetTag(locale, target, profile.script, location);
  for (const locale of profile.availableLocales) {
    if (!locales.includes(locale)) throw new ContentError('locale', location, `locale no registrado: ${locale}`);
  }
  if (profile.status === 'published' && !profile.availableLocales.length) {
    throw new ContentError('publication', location, 'un idioma publicado necesita al menos una localización');
  }
  return target;
}

function checkCards(language: LanguageBundle, index: Index, groups: Map<string, Group>, concepts: Map<string, UniversalConcept>) {
  const {profile} = language;
  const location = `languages/${profile.id}/cards`;
  assertDag(index.cards, (card) => card.prerequisites, location);
  assertDag(index.cards, (card) => card.replacedBy ? [card.replacedBy] : [], `${location}/redirects`);
  const overviews = new Map<string, Card>();
  const publicGroups = new Set<string>();
  for (const card of index.cards.values()) {
    const entry = `${location}/${card.id}`;
    if (card.languageId !== profile.id) throw new ContentError('reference', entry, 'idioma de ficha incorrecto');
    required(groups, card.groupId, entry);
    if (card.status !== 'retired' && !profile.groupOrder.includes(card.groupId)) {
      throw new ContentError('reference', entry, 'grupo activo ausente del orden del perfil');
    }
    if (card.kind === 'overview' && card.status !== 'retired') {
      if (overviews.has(card.groupId)) throw new ContentError('duplicate', entry, 'el grupo ya tiene una ficha introductoria');
      overviews.set(card.groupId, card);
    }
    if (card.status === 'published') publicGroups.add(card.groupId);
    for (const id of card.conceptIds) required(concepts, id, entry);
    for (const id of card.expressionIds) required(index.expressions, id, entry);
    if (card.paradigm) {
      const table = `${entry}/paradigm`;
      const {columnIds, rows} = card.paradigm;
      indexBy(rows, ({id}) => id, table);
      for (const {id, cells} of rows) {
        if (cells.length !== columnIds.length || cells.some((cell) => cell !== null && !card.expressionIds.includes(cell))) {
          throw new ContentError('paradigm', `${table}/${id}`, 'las celdas deben corresponder a las columnas y usar expresiones de la ficha');
        }
      }
    }
    if (card.lines && !(card.kind === 'dialogue' && card.lines.every(({expressionId}) => card.expressionIds.includes(expressionId)))) {
      throw new ContentError('reference', entry, 'los turnos pertenecen a un diálogo y usan sus expresiones');
    }
    for (const id of card.exampleIds) required(index.examples, id, entry);
    for (const id of card.sourceIds) required(index.sources, id, entry);
    checkReview(card.status, card.review, entry);
    if (card.previousGroupIds?.includes(card.groupId)) {
      throw new ContentError('route', entry, 'el grupo anterior coincide con el grupo vigente');
    }
    if (card.replacedBy && card.status !== 'retired') throw new ContentError('route', entry, 'replacedBy requiere una ficha retirada');
    if (card.replacedBy && !['retired', 'published'].includes(index.cards.get(card.replacedBy)!.status)) {
      throw new ContentError('publication', entry, 'un reemplazo debe estar publicado o conservar su retiro');
    }
  }
  for (const groupId of profile.groupOrder) {
    const group = required(groups, groupId, location);
    const overview = overviews.get(groupId);
    if (profile.status !== 'retired' && !group.overviewException &&
        (!overview || (publicGroups.has(groupId) && overview.status !== 'published'))) {
      throw new ContentError('group', `${location}/${groupId}`, 'falta ficha introductoria con estado válido o justificación');
    }
  }
}

function checkExpressions(language: LanguageBundle, index: Index, concepts: Map<string, UniversalConcept>, target: Intl.Locale) {
  const {profile} = language;
  for (const expression of index.expressions.values()) {
    const entry = `languages/${profile.id}/expressions/${expression.id}`;
    if (expression.languageId !== profile.id) throw new ContentError('reference', entry, 'idioma de expresión incorrecto');
    targetTag(expression.lang, target, profile.script, entry);
    if (expression.synthesis) {
      checkDate(expression.synthesis.review.date, `${entry}/synthesis`);
      if (['Hans', 'Hant'].includes(profile.script) && !/\p{Script=Han}/u.test(expression.synthesis.text)) {
        throw new ContentError('locale', `${entry}/synthesis`, 'la síntesis del original requiere texto en escritura han');
      }
    }
    const segments = indexBy(expression.segments, ({id}) => id, `${entry}/segments`);
    if (expression.segments.map(({text}) => text).join('') !== expression.text) {
      throw new ContentError('segments', entry, 'la concatenación de segmentos debe coincidir exactamente con el texto');
    }
    for (const segment of expression.segments) {
      if (segment.lemmaId && required(index.cards, segment.lemmaId, entry).kind !== 'lexeme') {
        throw new ContentError('reference', entry, 'el lema debe referenciar una ficha léxica');
      }
      for (const id of segment.conceptIds ?? []) required(concepts, id, entry);
    }
    for (const reading of expression.readings) {
      for (const id of reading.segmentIds ?? []) required(segments, id, entry);
    }
    for (const id of expression.sourceIds) required(index.sources, id, entry);
    for (const id of expression.audioIds) {
      if (required(index.audio, id, entry).expressionId !== expression.id) {
        throw new ContentError('reference', entry, 'el audio pertenece a otra expresión');
      }
    }
  }
  indexBy(language.audio, ({path}) => path, `languages/${profile.id}/audio/path`);
  for (const asset of index.audio.values()) {
    const entry = `languages/${profile.id}/audio/${asset.id}`;
    const expression = required(index.expressions, asset.expressionId, entry);
    targetTag(asset.lang, target, profile.script, entry);
    if (asset.verified && !matchingPronunciation(new Intl.Locale(asset.lang), new Intl.Locale(expression.lang), profile.script)) {
      throw new ContentError('locale', entry, 'el audio verificado debe corresponder a la variante de la expresión');
    }
    if (!expression.audioIds.includes(asset.id)) throw new ContentError('reference', entry, 'la expresión debe declarar el audio');
    if (asset.textRevision > (expression.revision ?? 1) || (asset.verified && asset.textRevision !== (expression.revision ?? 1))) {
      throw new ContentError('revision', entry, 'la evidencia de audio debe corresponder a la revisión vigente');
    }
    if (/^(?:unknown|pending|unlicensed|unverified|tbd|n\/a|pendiente|desconocida)$/i.test(asset.license.trim())) {
      throw new ContentError('license', entry, 'falta una licencia concreta del recurso');
    }
    for (const id of asset.sourceIds) required(index.sources, id, entry);
  }
}

function checkLocalizations(language: LanguageBundle, index: Index) {
  const location = `languages/${language.profile.id}/locales`;
  for (const localization of language.cardLocalizations) {
    const entry = `${location}/${localization.locale}/cards/${localization.cardId}`;
    const card = required(index.cards, localization.cardId, entry);
    checkLocalization(localization, card.revision, language.profile, entry);
    if (isReviewed(localization.status) && card.lines?.some(({speaker}) => speaker && !localization.speakers?.[speaker])) {
      throw new ContentError('reference', entry, 'falta el nombre localizado de un hablante');
    }
    const table = card.paradigm;
    const labels = localization.paradigm;
    if (labels || (table && isReviewed(localization.status))) {
      const matches = (ids: string[], fields: Record<string, string>) =>
        ids.length === Object.keys(fields).length && ids.every((id) => Object.hasOwn(fields, id));
      if (!table || !labels || !matches(table.columnIds, labels.columns) || !matches(table.rows.map(({id}) => id), labels.rows)) {
        throw new ContentError('paradigm', entry, 'las etiquetas localizadas deben cubrir exactamente las columnas y filas');
      }
    }
    if (localization.status === 'published' && card.status !== 'published') {
      throw new ContentError('publication', entry, 'una localización publicada requiere una ficha publicada');
    }
  }
  for (const localization of language.expressionLocalizations) {
    const entry = `${location}/${localization.locale}/expressions/${localization.expressionId}`;
    const expression = required(index.expressions, localization.expressionId, entry);
    checkLocalization(localization, expression.revision ?? 1, language.profile, entry);
    const segments = new Set(expression.segments.map(({id}) => id));
    for (const gloss of localization.glosses) {
      if (!gloss.segmentIds.length && gloss.kind !== 'implicit') {
        throw new ContentError('gloss', entry, 'solo una glosa implícita puede quedar sin segmentos');
      }
      for (const id of gloss.segmentIds) {
        if (!segments.has(id)) throw new ContentError('reference', entry, `segmento de glosa inexistente: ${id}`);
      }
    }
    for (const reading of localization.learnerReadings ?? []) {
      for (const id of reading.segmentIds ?? []) {
        if (!segments.has(id)) throw new ContentError('reference', entry, `segmento de lectura inexistente: ${id}`);
      }
    }
  }
  for (const localization of language.exampleLocalizations) {
    const entry = `${location}/${localization.locale}/examples/${localization.exampleId}`;
    const example = required(index.examples, localization.exampleId, entry);
    checkLocalization(localization, example.revision ?? 1, language.profile, entry);
    if (!localization.title && !localization.explanation) throw new ContentError('schema', entry, 'falta título o explicación');
  }
}

function checkPublication(language: LanguageBundle, index: Index) {
  const {profile} = language;
  if (profile.status === 'published' && !language.cards.some((card) =>
    card.status === 'published' && (isFixture(profile.id) || !isFixture(card.id)))) {
    throw new ContentError('publication', `languages/${profile.id}`, 'un idioma publicado requiere una ficha publicada');
  }
  for (const card of index.cards.values()) {
    if (card.status !== 'published') continue;
    const entry = `languages/${profile.id}/cards/${card.id}`;
    if (profile.status !== 'published' || !card.sourceIds.length || (!card.exampleIds.length && !card.exampleException)) {
      throw new ContentError('publication', entry, 'se requiere idioma publicado, fuentes y ejemplo o justificación');
    }
    if (!availableCardLocales(language, card, index).length) {
      throw new ContentError('publication', entry, 'falta una localización vigente y revisada de la ficha y sus expresiones');
    }
    if (isFixture(`${profile.id}/${card.id}`)) continue;
    const fixtures = [card.groupId, ...(card.previousGroupIds ?? []), ...card.sourceIds, ...card.conceptIds, ...card.exampleIds];
    for (const id of expressionIdsFor(card, index)) {
      const expression = index.expressions.get(id)!;
      fixtures.push(id, ...expression.sourceIds, ...expression.audioIds,
        ...expression.segments.flatMap((segment) => [segment.id, ...(segment.conceptIds ?? [])]));
    }
    for (const id of card.exampleIds) fixtures.push(...index.examples.get(id)!.sourceIds);
    if (fixtures.some(isFixture)) throw new ContentError('publication', entry, 'una ficha pública referencia datos de prueba');
  }
}

function checkMappings(language: LanguageBundle, index: Index, concepts: Map<string, UniversalConcept>, requireNotes: boolean) {
  const {profile} = language;
  const location = `languages/${profile.id}`;
  const noteKeys = new Set<string>();
  for (const [locale, notes] of Object.entries(language.mappingNotes ?? {})) {
    if (!profile.availableLocales.includes(locale)) {
      throw new ContentError('locale', `${location}/mapping-notes`, `localización no declarada en el perfil: ${locale}`);
    }
    for (const key of Object.keys(notes)) noteKeys.add(key);
  }
  for (const mapping of indexBy(language.mappings, ({conceptId}) => conceptId, `${location}/mappings`).values()) {
    const entry = `${location}/mappings/${mapping.conceptId}`;
    required(concepts, mapping.conceptId, entry);
    const isAbsent = mapping.relation === 'not-applicable';
    if (isAbsent !== (mapping.cardIds.length === 0) || (mapping.relation !== 'direct' && !mapping.noteKey)) {
      throw new ContentError('mapping', entry, 'las fichas y la nota deben corresponder a la clase de relación');
    }
    if (requireNotes && mapping.noteKey && !noteKeys.has(mapping.noteKey)) {
      throw new ContentError('mapping', entry, `nota de mapeo inexistente: ${mapping.noteKey}`);
    }
    for (const id of mapping.cardIds) {
      if (!required(index.cards, id, entry).conceptIds.includes(mapping.conceptId)) {
        throw new ContentError('mapping', entry, `la ficha ${id} no declara el concepto`);
      }
    }
  }
}

export function validateContent(data: unknown): EditorialContent {
  assertSchema<EditorialContent>(data, 'content', 'content');
  assertUnicode(data, 'content');
  const input = canonicalizeConceptReferences(data);
  if (input.locales[0] !== 'es') throw new ContentError('locale', 'manifest', 'es debe ocupar la primera posición');
  for (const locale of input.locales) canonicalTag(locale, 'manifest/locales');
  for (const locale of Object.keys(input.ui)) {
    if (!input.locales.includes(locale)) throw new ContentError('locale', 'locales/ui', `locale no registrado: ${locale}`);
  }
  if (input.languagePolicy) checkDate(input.languagePolicy.population.checkedAt, 'manifest/languagePolicy/population');
  validateCurriculum(input);
  const byLanguage = indexBy(input.languages, ({profile}) => profile.id, 'languages');
  const cards = indexBy(input.languages.flatMap((language) => language.cards),
    (card) => `${card.languageId}/${card.id}`, 'cards');
  const globalGroups = indexBy(input.groups, ({id}) => id, 'curriculum/groups');
  const globalConcepts = indexBy(input.concepts, (concept) => `${concept.groupId}/${concept.id}`, 'curriculum/concepts');
  for (const concept of globalConcepts.values()) required(globalGroups, concept.groupId, 'curriculum/concepts');
  assertDag(globalConcepts, (concept) => concept.prerequisites, 'curriculum/concepts');

  for (const language of byLanguage.values()) {
    const {profile} = language;
    const location = `languages/${profile.id}`;
    const target = checkProfile(profile, input.locales);
    const groups = indexBy([...input.groups, ...language.groups], ({id}) => id, `${location}/groups`);
    const localConcepts = indexBy(language.concepts,
      (concept) => `${profile.id}/${concept.groupId}/${concept.id}`, `${location}/concepts`);
    const concepts = new Map([...globalConcepts, ...localConcepts]);
    for (const concept of localConcepts.values()) required(groups, concept.groupId, `${location}/concepts`);
    assertDag(concepts, (concept) => concept.prerequisites, `${location}/concepts`);
    const index = languageIndex(language);
    for (const source of language.sources) {
      const entry = `${location}/sources/${source.id}`;
      checkDate(source.checkedAt, entry);
      if (source.url) publicUrl(source.url, entry);
    }
    for (const example of language.examples) {
      const entry = `${location}/examples/${example.id}`;
      for (const id of example.expressionIds) required(index.expressions, id, entry);
      for (const id of example.sourceIds) required(index.sources, id, entry);
      for (const id of example.prerequisiteIds) required(index.cards, id, entry);
    }
    checkCards(language, index, groups, concepts);
    checkExpressions(language, index, concepts, target);
    checkLocalizations(language, index);
    checkPublication(language, index);
    const exerciseCards = new Map<string, string>();
    for (const exercise of indexBy(language.exercises ?? [], (row) => `${row.locale}/${row.id}`, `${location}/exercises`).values()) {
      const entry = `${location}/exercises/${exercise.locale}/${exercise.id}`;
      const card = required(index.cards, exercise.cardId, entry);
      if (exerciseCards.has(exercise.id) && exerciseCards.get(exercise.id) !== card.id) {
        throw new ContentError('reference', entry, 'las localizaciones de un ejercicio deben usar la misma ficha');
      }
      exerciseCards.set(exercise.id, card.id);
      checkLocalization({...exercise, sourceRevision: exercise.cardRevision}, card.revision, profile, entry);
      checkExercise(exercise, language, card, index, entry);
    }
    checkStandards(language, index, checkDate);

    checkMappings(language, index, concepts, Boolean(input.languagePolicy));
    for (const localized of language.cardLocalizations) {
      const card = index.cards.get(localized.cardId)!;
      const entry = `${location}/locales/${localized.locale}/cards/${card.id}`;
      const isPublic = card.status === 'published' && isReviewed(localized.status);
      checkMarkdown([localized.definition, localized.remember, ...(localized.notes ?? [])],
        entry, cards, card, isPublic);
    }
    for (const localized of language.exampleLocalizations) {
      const isPublic = isReviewed(localized.status) && language.cards.some((card) =>
        card.status === 'published' && !isFixture(card.id) && card.exampleIds.includes(localized.exampleId));
      checkMarkdown([localized.explanation], `${location}/locales/${localized.locale}/examples/${localized.exampleId}`,
        cards, undefined, isPublic && !isFixture(profile.id));
    }
  }
  return input;
}

function checkMarkdown(sections: (string | undefined)[], entry: string, cards: Map<string, Card>,
  card: Card | undefined, isPublic: boolean) {
  for (const section of sections) {
    if (!section) continue;
    for (const link of markdownLinks(parseMarkdown(section, entry))) {
      const target = required(cards, link, entry);
      if (isPublic && (!['published', 'retired'].includes(target.status) ||
          (isFixture(link) && !isFixture(card ? `${card.languageId}/${card.id}` : entry)))) {
        throw new ContentError('publication', entry, `el enlace no tiene destino público: ${link}`);
      }
    }
  }
}
