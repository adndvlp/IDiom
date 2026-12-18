import {assertSchema, ContentError} from '../../src/domain/content/schema.mts';
import type {
  Card, CardLocalization, Example, Expression, ExpressionLocalization, LanguageProfile, Source,
} from '../../src/domain/content/types.mts';

type Fields = Record<string, unknown>;

function fields(value: unknown, location: string): asserts value is Fields {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new ContentError('frontmatter', location, 'se requiere un mapa YAML');
  }
}

function reserved(data: Fields, keys: string[], file: string) {
  for (const key of keys) {
    if (Object.hasOwn(data, key)) throw new ContentError('frontmatter', file, `el campo ${key} ya se deduce y debe omitirse`);
  }
}

function expanded(value: unknown, key: 'text' | 'naturalTranslation', location: string): Fields {
  if (typeof value === 'string') return {[key]: value};
  fields(value, location);
  return value;
}

export function compactProfile(metadata: object, id: string, file: string) {
  fields(metadata, file);
  reserved(metadata, ['id'], file);
  const {sources = [], ...data} = metadata;
  if (!Array.isArray(sources)) throw new ContentError('frontmatter', file, 'sources debe ser un arreglo');
  const checked = sources.map((source: unknown, index) => {
    assertSchema<Source>(source, 'source', `${file}/sources[${index}]`);
    return source;
  });

  if (typeof data.tag !== 'string') throw new ContentError('frontmatter', file, 'falta tag');
  let locale: Intl.Locale;
  try {
    locale = new Intl.Locale(data.tag, typeof data.script === 'string' ? {script: data.script} : {});
  } catch {
    throw new ContentError('locale', file, 'tag o script inválido');
  }
  // El sitio usa ES2022, pero el lector editorial se ejecuta en Node 26.
  const {direction} = (locale as Intl.Locale & {getTextInfo(): {direction: string}}).getTextInfo();
  const profile = {id, script: locale.maximize().script, direction, voiceLocales: [], defaultReadingSystems: [],
    status: 'draft', ...data};
  assertSchema<LanguageProfile>(profile, 'profile', file);
  return {profile, sources: checked};
}

export function compactCard(metadata: object, sections: {label: string; text: string}[],
  profile: LanguageProfile, groupId: string, id: string, file: string) {
  fields(metadata, file);
  const {locales, expression, example, ...data} = metadata;
  fields(locales, `${file}/locales`);
  reserved(data, ['id', 'languageId', 'groupId'], file);
  if (expression !== undefined) reserved(data, ['expressionIds'], file);
  if (example !== undefined) reserved(data, ['exampleIds'], file);
  const languageId = profile.id;
  const card = {id, languageId, groupId, status: 'draft', revision: 1, sourceIds: [], prerequisites: [], conceptIds: [],
    expressionIds: expression === undefined ? [] : [id + '-text'], exampleIds: example === undefined ? [] : [id + '-example'], ...data};
  assertSchema<Card>(card, 'card', file);
  const {sourceIds, revision} = card;
  const expressions: Expression[] = [];
  const examples: Example[] = [];
  const cardLocalizations: CardLocalization[] = [];
  const expressionLocalizations: ExpressionLocalization[] = [];

  function addExpression(expressionId: string, original: unknown, key: string) {
    const location = `${file}/${key}`;
    const entry = expanded(original, 'text', location);
    reserved(entry, ['id', 'languageId', 'revision', 'sourceIds'], location);
    // Sin segmentación editorial se preservan incluso los espacios y los signos en una unidad.
    const row = {id: expressionId, languageId, lang: profile.tag, revision, sourceIds, readings: [], audioIds: [],
      segments: [{id: 'full', kind: 'other', text: entry.text}], ...entry};
    assertSchema<Expression>(row, 'expression', location);
    expressions.push(row);
  }
  if (expression !== undefined) addExpression(card.expressionIds[0], expression, 'expression');
  if (example !== undefined) {
    const exampleId = card.exampleIds[0];
    addExpression(exampleId, example, 'example');
    examples.push({id: exampleId, expressionIds: [exampleId], prerequisiteIds: [], sourceIds, revision});
  }

  const definitions = new Map<string, string>();
  for (const section of sections) {
    const locale = section.label;
    if (!Object.hasOwn(locales, locale) || !section.text || definitions.has(locale)) {
      throw new ContentError('markdown', file, `sección desconocida, vacía o repetida: ## ${locale}`);
    }
    definitions.set(locale, section.text);
  }
  for (const [locale, entry] of Object.entries(locales)) {
    const location = `${file}/locales/${locale}`;
    fields(entry, location);
    reserved(entry, ['cardId', 'locale', 'definition'], location);
    const {translation, example: translatedExample, status = 'draft', ...rest} = entry;
    const definition = definitions.get(locale);
    if (!definition) throw new ContentError('markdown', file, `falta la sección ## ${locale}`);
    const localized = {cardId: id, locale, definition, searchTerms: [], status,
      ...(status === 'draft' && {sourceRevision: revision}), ...rest};
    assertSchema<CardLocalization>(localized, 'cardLocalization', location);
    cardLocalizations.push(localized);
    const {sourceRevision, review} = localized;

    function translate(key: string, expressionId: string | undefined, value: unknown) {
      if (!expressionId) {
        if (value !== undefined) throw new ContentError('frontmatter', location, `${key} requiere el original en la ficha`);
        return;
      }
      if (value === undefined) throw new ContentError('frontmatter', location, `falta ${key}`);
      const path = `${location}/${key}`;
      const translation = expanded(value, 'naturalTranslation', path);
      reserved(translation, ['expressionId', 'locale', 'status', 'sourceRevision', 'review'], path);
      const row = {expressionId, locale, glosses: [], status, sourceRevision, ...(review && {review}), ...translation};
      assertSchema<ExpressionLocalization>(row, 'expressionLocalization', path);
      expressionLocalizations.push(row);
    }
    translate('translation', expression === undefined ? undefined : card.expressionIds[0], translation);
    translate('example', example === undefined ? undefined : card.exampleIds[0], translatedExample);
  }
  return {card, expressions, examples, cardLocalizations, expressionLocalizations};
}
