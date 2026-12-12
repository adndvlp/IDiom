import {parseMarkdown} from './markdown.mts';
import type {MarkdownNode} from './markdown.mts';
import {
  availableCardLocales, cardRoute, expressionIdsFor, isCurrent, isFixture, languageIndex, localKey,
} from './relations.mts';
import {ContentError} from './schema.mts';
import type {
  AudioAsset, Card, CardKey, Example, Expression, ExpressionLocalization, LanguageProfile, Locale, Source,
} from './types.mts';
import {validateContent} from './validate.mts';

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
  sourceRevision: number;
}

interface SearchEntry {
  cardKey: CardKey;
  path: string;
  title: string;
  terms: string[];
}

interface LocalizedBundle {
  locale: Locale;
  ui: Record<string, string>;
  cards: Record<string, LocalizedCard>;
  expressions: Record<string, Omit<ExpressionLocalization, 'review' | 'status'>>;
  examples: Record<string, {title?: string; explanation?: MarkdownNode[]; sourceRevision: number}>;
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
  const originals = {
    cards: {} as Record<string, Omit<Card, 'review' | 'exampleException' | 'previousGroupIds'>>,
    expressions: {} as Record<string, Expression>,
    examples: {} as Record<string, Example>,
    sources: {} as Record<string, Source>,
    audio: {} as Record<string, AudioAsset>,
  };

  for (const locale of content.locales) {
    locales.set(locale, {locale, ui: content.ui[locale] ?? {}, cards: {}, expressions: {}, examples: {}});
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
    if (publicCards.size) {
      const groups = new Set([...publicCards.values()].map((card) => card.groupId));
      profiles[profile.id] = {...profile, groupOrder: profile.groupOrder.filter((id) => groups.has(id))};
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
        const expression = index.expressions.get(id)!;
        const audioIds = expression.audioIds.filter((audioId) => index.audio.get(audioId)!.verified);
        const segments = expression.segments.map(({lemmaId, ...segment}) =>
          lemmaId && isPublic(lemmaId) ? {...segment, lemmaId} : segment);
        originals.expressions[key(id)] = {...expression, revision: expression.revision ?? 1, audioIds, segments};
        addSources(expression.sourceIds);
        for (const audioId of audioIds) {
          const audio = index.audio.get(audioId)!;
          originals.audio[key(audioId)] = {...audio, path: `media/${profile.id}/${audio.path.slice('media/'.length)}`};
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
        const fields = index.cardLocalizations.get(localKey(locale, card.id))!;
        localized.cards[cardKey] = {
          title: fields.title,
          definition: parseMarkdown(fields.definition, cardKey),
          remember: fields.remember ? parseMarkdown(fields.remember, cardKey) : undefined,
          notes: (fields.notes ?? []).map((note) => parseMarkdown(note, cardKey)),
          searchTerms: fields.searchTerms,
          sourceRevision: fields.sourceRevision,
        };
        const terms = new Set([card.id, fields.title, ...fields.searchTerms]);
        for (const id of expressionIds) {
          const {review: _review, status: _status, ...expression} = index.expressionLocalizations.get(localKey(locale, id))!;
          localized.expressions[key(id)] = expression;
          const source = index.expressions.get(id)!;
          terms.add(source.text);
          terms.add(expression.naturalTranslation);
          for (const reading of source.readings) terms.add(reading.value);
          for (const gloss of expression.glosses) terms.add(gloss.text);
          for (const segment of source.segments) if (segment.pos) terms.add(segment.pos);
        }
        for (const id of card.exampleIds) {
          const example = index.exampleLocalizations.get(localKey(locale, id));
          if (example && isCurrent(example, index.examples.get(id)!.revision ?? 1)) {
            localized.examples[key(id)] = {title: example.title, sourceRevision: example.sourceRevision,
              explanation: example.explanation ? parseMarkdown(example.explanation, key(id)) : undefined};
          }
        }
        indexes.get(locale)!.push({cardKey, path, title: fields.title, terms: [...terms]});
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
  files.set('manifest.json', serialize({schemaVersion: content.schemaVersion, locales: content.locales,
    languages: profiles, routes: [...routes.values()].sort(byPath)}));
  files.set('originals.json', serialize(originals));
  for (const [locale, bundle] of locales) {
    files.set(`locales/${locale}.json`, serialize(bundle));
    files.set(`search/${locale}.json`, serialize(indexes.get(locale)!.sort(byPath)));
  }
  return new Map([...files].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
}
