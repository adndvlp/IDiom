import {compileCurriculum, plannedLanguages, studiedLanguageOrder} from './curriculum.mts';
import {parseMarkdown} from './markdown.mts';
import type {MarkdownNode} from './markdown.mts';
import {
  availableCardLocales, cardRoute, expressionIdsFor, isCurrent, isFixture, languageIndex, localKey,
} from './relations.mts';
import {ContentError} from './schema.mts';
import type {
  AudioAsset, Card, CardKey, ConceptMapping, Course, EditorialContent, Example, Expression, ExpressionLocalization,
  LanguageProfile, Locale, ParadigmLabels, Source,
} from './types.mts';
import {validateContent} from './validate.mts';
import {publicAudioPath} from '../audio/assets.mts';
import type {Exercise} from '../../learning/types.mts';
import {isReviewed} from './relations.mts';
import {compileStandards} from './compile-standards.mts';
import type {CompiledEdition} from '../standards/types.mts';

export type PublicRoute = {
  cardKey: CardKey;
  locale: Locale;
  path: string;
} & (
  | {kind: 'card'}
  | {kind: 'fallback'; availableLocales: Locale[]}
  | {kind: 'retired'}
  | {kind: 'redirect'; to: string}
);

interface LocalizedCard {
  title: string;
  definition: MarkdownNode[];
  remember?: MarkdownNode[];
  notes: MarkdownNode[][];
  searchTerms: string[];
  aliases?: string[];
  paradigm?: ParadigmLabels;
  speakers?: Record<string, string>;
  sourceRevision: number;
}

interface SearchEntry {
  cardKey: CardKey;
  path: string;
  title: string;
  aliases?: string[];
  terms: string[];
}

export interface LocalizedBundle {
  locale: Locale;
  ui: Record<string, string>;
  mappingNotes: Record<string, string>;
  cards: Record<string, LocalizedCard>;
  expressions: Record<string, Omit<ExpressionLocalization, 'review' | 'status'>>;
  examples: Record<string, {title?: string; explanation?: MarkdownNode[]; sourceRevision: number}>;
  exercises?: Record<string, CompiledExercise[]>;
}

export type CompiledExercise = Omit<Exercise, 'review' | 'status' | 'locale' | 'cardId' | 'cardRevision' | 'expressionRefs'>;

export interface CompiledOriginals {
  cards: Record<string, Omit<Card, 'review' | 'exampleException' | 'previousGroupIds'>>;
  expressions: Record<string, Omit<Expression, 'synthesis'> & {synthesisText?: string | null}>;
  examples: Record<string, Example>;
  sources: Record<string, Source>;
  audio: Record<string, AudioAsset>;
}

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (!value || typeof value !== 'object') return value;
  const entries = Object.entries(value).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
  return Object.fromEntries(entries.map(([key, child]) => [key, sortKeys(child)]));
}

function serialize(value: unknown): string {
  return JSON.stringify(sortKeys(value), null, 2) + '\n';
}

function byPath<T extends {path: string}>(a: T, b: T) {
  return a.path < b.path ? -1 : a.path > b.path ? 1 : 0;
}

export function compileContent(input: unknown, {includeFixtures = false} = {}): Map<string, string> {
  const content = validateContent(input);
  const files = new Map<string, string>();
  const routes = new Map<string, PublicRoute>();
  const locales = new Map<string, LocalizedBundle>();
  const indexes = new Map<string, SearchEntry[]>();
  const profiles: Record<string, LanguageProfile> = {};
  const standards: Record<string, CompiledEdition[]> = {};
  const courses: Record<string, Course> = {};
  const originals: CompiledOriginals = {cards: {}, expressions: {}, examples: {}, sources: {}, audio: {}};

  for (const locale of content.locales) {
    locales.set(locale, {locale, ui: content.ui[locale] ?? {}, mappingNotes: {}, cards: {}, expressions: {}, examples: {}});
    indexes.set(locale, []);
  }

  function addRoute(route: PublicRoute) {
    if (routes.has(route.path)) throw new ContentError('route', route.path, 'ruta pública duplicada');
    routes.set(route.path, route);
  }

  for (const language of content.languages) {
    const {profile} = language;
    if (!includeFixtures && isFixture(profile.id)) continue;
    const index = languageIndex(language);
    const publicCards = new Map(language.cards.filter((card) => card.status === 'published' &&
      (includeFixtures || !isFixture(card.id))).map((card) => [card.id, card]));
    const isPublic = (id: string) => publicCards.has(id);
    const key = (id: string): CardKey => `${profile.id}/${id}`;
    const practice = new Map<string, CompiledExercise[]>();
    for (const {review: _review, status, locale, cardId, cardRevision: _cardRevision, expressionRefs, ...exercise}
        of language.exercises ?? []) {
      if (!isReviewed(status) || !isPublic(cardId) || (!includeFixtures &&
          [exercise.id, exercise.audioId ?? '', ...expressionRefs.map(({id}) => id)].some(isFixture))) continue;
      const key = localKey(locale, cardId);
      const entries = practice.get(key) ?? [];
      entries.push(exercise);
      practice.set(key, entries);
    }
    if (publicCards.size) {
      const groups = new Set([...publicCards.values()].map((card) => card.groupId));
      profiles[profile.id] = {...profile, groupOrder: profile.groupOrder.filter((id) => groups.has(id))};
      if (language.course) courses[profile.id] = publicCourse(language.course, isPublic);
      const editions = compileStandards(language, index, includeFixtures);
      if (editions.length) standards[profile.id] = editions;
    }
    function addSources(ids: string[]) {
      for (const id of ids) originals.sources[key(id)] = index.sources.get(id)!;
    }

    for (const card of index.cards.values()) {
      if (!includeFixtures && isFixture(`${card.groupId}/${card.id}`)) continue;
      const cardKey = key(card.id);
      if (card.status === 'retired') {
        const replacement = card.replacedBy ? index.cards.get(card.replacedBy) : undefined;
        for (const locale of content.locales) {
          const path = cardRoute(content, locale, card);
          const target = replacement && (includeFixtures || !isFixture(replacement.id));
          if (target) addRoute({cardKey, locale, path, kind: 'redirect', to: cardRoute(content, locale, replacement)});
          else addRoute({cardKey, locale, path, kind: 'retired'});
          for (const group of card.previousGroupIds ?? []) {
            if (includeFixtures || !isFixture(group)) {
              addRoute({cardKey, locale, path: cardRoute(content, locale, card, group), kind: 'redirect', to: path});
            }
          }
        }
        continue;
      }
      if (!isPublic(card.id)) continue;

      const {review: _review, exampleException: _exception, previousGroupIds: _oldGroups, ...original} = card;
      originals.cards[cardKey] = {...original, prerequisites: original.prerequisites.filter(isPublic)};
      addSources(card.sourceIds);
      const expressionIds = expressionIdsFor(card, index);
      for (const id of expressionIds) {
        const {synthesis, ...expression} = index.expressions.get(id)!;
        const audioIds = expression.audioIds.filter((audioId) => index.audio.get(audioId)!.verified);
        const segments = expression.segments.map(({lemmaId, ...segment}) =>
          lemmaId && isPublic(lemmaId) ? {...segment, lemmaId} : segment);
        originals.expressions[key(id)] = {...expression, revision: expression.revision ?? 1, audioIds, segments,
          synthesisText: synthesis === null ? null : synthesis?.text};
        addSources(expression.sourceIds);
        for (const audioId of audioIds) {
          const audio = index.audio.get(audioId)!;
          originals.audio[key(audioId)] = {...audio, path: publicAudioPath(profile.id, audio)};
          addSources(audio.sourceIds);
        }
      }
      for (const id of card.exampleIds) {
        const example = index.examples.get(id)!;
        originals.examples[key(id)] = {...example, revision: example.revision ?? 1,
          prerequisiteIds: example.prerequisiteIds.filter(isPublic)};
        addSources(example.sourceIds);
      }

      const available = availableCardLocales(language, card, index);
      for (const [locale, localized] of locales) {
        const path = cardRoute(content, locale, card);
        for (const group of card.previousGroupIds ?? []) {
          addRoute({cardKey, locale, path: cardRoute(content, locale, card, group), kind: 'redirect', to: path});
        }
        if (!available.includes(locale)) {
          addRoute({cardKey, locale, path, kind: 'fallback', availableLocales: available});
          continue;
        }
        addRoute({cardKey, locale, path, kind: 'card'});
        const exercises = practice.get(localKey(locale, card.id));
        if (exercises) (localized.exercises ??= {})[cardKey] = exercises.sort((a, b) => a.id < b.id ? -1 : 1);
        const fields = index.cardLocalizations.get(localKey(locale, card.id))!;
        localized.cards[cardKey] = {
          title: fields.title,
          definition: parseMarkdown(fields.definition, cardKey),
          remember: fields.remember ? parseMarkdown(fields.remember, cardKey) : undefined,
          notes: (fields.notes ?? []).map((note) => parseMarkdown(note, cardKey)),
          searchTerms: fields.searchTerms,
          aliases: fields.aliases,
          paradigm: fields.paradigm,
          speakers: fields.speakers,
          sourceRevision: fields.sourceRevision,
        };
        const terms = new Set([card.id, fields.title, ...fields.searchTerms, ...(fields.aliases ?? [])]);
        for (const id of expressionIds) {
          const {review: _review, status: _status, ...expression} = index.expressionLocalizations.get(localKey(locale, id))!;
          localized.expressions[key(id)] = expression;
          const source = index.expressions.get(id)!;
          terms.add(source.text);
          terms.add(expression.naturalTranslation);
          // Una frase se encuentra por su texto, su lectura entera y su traducción. Repetir cada palabra
          // con su lectura, glosa y categoría triplicaba el índice, y esa palabra ya tiene su propia ficha.
          const sentence = source.segments.filter(({pos}) => pos).length > 1;
          for (const {value, segmentIds} of source.readings) if (!sentence || !segmentIds) terms.add(value);
          if (sentence) continue;
          for (const gloss of expression.glosses) terms.add(gloss.text);
          for (const {pos} of source.segments) if (pos) terms.add(pos);
        }
        for (const id of card.exampleIds) {
          const example = index.exampleLocalizations.get(localKey(locale, id));
          if (example && isCurrent(example, index.examples.get(id)!.revision ?? 1)) {
            localized.examples[key(id)] = {title: example.title, sourceRevision: example.sourceRevision,
              explanation: example.explanation ? parseMarkdown(example.explanation, key(id)) : undefined};
          }
        }
        indexes.get(locale)!.push({cardKey, path, title: fields.title, aliases: fields.aliases, terms: [...terms]});
        const wrapper = `import localized from '../../../../locales/${locale}.json';\n\n` +
          `export const cardKey = ${JSON.stringify(cardKey)};\n\nexport const card = localized.cards[cardKey];\n`;
        files.set(`docs/${locale}/${profile.id}/${card.groupId}/${card.id}.mdx`, wrapper);
      }
    }
  }

  for (const route of routes.values()) {
    if (route.kind === 'redirect' && !routes.has(route.to)) {
      throw new ContentError('route', route.path, `el destino del redirect no es público: ${route.to}`);
    }
  }
  const languageOrder = studiedLanguageOrder(content, Object.keys(profiles));
  const publishedCards = new Set(Object.keys(originals.cards));
  const conceptMappings = addPublishedMappings(content, publishedCards, locales);
  files.set('manifest.json', serialize({schemaVersion: content.schemaVersion, locales: content.locales,
    languages: profiles, languageOrder, plannedLanguages: plannedLanguages(content, new Set(languageOrder)),
    conceptMappings, routes: [...routes.values()].sort(byPath), ...(Object.keys(standards).length ? {standards} : {}),
    ...(Object.keys(courses).length ? {courses} : {})}));
  files.set('curriculum.json', serialize(compileCurriculum(content, publishedCards, includeFixtures)));
  files.set('originals.json', serialize(originals));
  for (const [locale, bundle] of locales) {
    files.set(`locales/${locale}.json`, serialize(bundle));
    files.set(`search/${locale}.json`, serialize(indexes.get(locale)!.sort(byPath)));
  }
  return new Map([...files].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}

/** Conserva todos los niveles y solo las unidades, lecciones y fichas publicadas. */
function publicCourse({syllabus, levels}: Course, isPublic: (id: string) => boolean): Course {
  return {syllabus, levels: levels.map((level) => ({...level, units: level.units.flatMap((unit) => {
    const lessons = unit.lessons.flatMap((lesson) => {
      const cardIds = lesson.cardIds.filter(isPublic);
      return cardIds.length ? [{...lesson, cardIds}] : [];
    });
    return lessons.length ? [{...unit, lessons}] : [];
  })}))};
}

function addPublishedMappings(content: EditorialContent, publicCards: ReadonlySet<string>, locales: Map<Locale, LocalizedBundle>) {
  type PublicMapping = Omit<ConceptMapping, 'conceptId' | 'cardIds'> & {cardKeys: CardKey[]};
  const projected = new Map<string, Record<string, PublicMapping>>();
  for (const {profile, mappings, mappingNotes} of content.languages) {
    for (const {conceptId, relation, cardIds, noteKey} of mappings) {
      const cardKeys = cardIds.map((id): CardKey => `${profile.id}/${id}`).filter((key) => publicCards.has(key));
      if (!cardKeys.length) continue;
      const language = projected.get(profile.id) ?? {};
      language[conceptId] = {relation, cardKeys, noteKey};
      projected.set(profile.id, language);
      if (!noteKey) continue;
      for (const [locale, bundle] of locales) {
        const notes = mappingNotes?.[locale];
        if (notes && Object.hasOwn(notes, noteKey) && cardKeys.some((key) => Object.hasOwn(bundle.cards, key))) {
          bundle.mappingNotes[`${profile.id}/${noteKey}`] = notes[noteKey];
        }
      }
    }
  }
  return Object.fromEntries(projected);
}
