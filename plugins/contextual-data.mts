import type {CompiledOriginals, LocalizedBundle} from '../src/domain/content/generate.mts';
import {packCorpus} from '../src/domain/contextual/compact.mts';
import type {CorpusEntry} from '../src/domain/contextual/types.mts';
import type {NavigationRoute} from '../src/domain/navigation/types.mts';

type ReadingRoute = Extract<NavigationRoute, {kind: 'card' | 'fallback'}>;

export function corpusPayload(routes: readonly NavigationRoute[], originals: CompiledOriginals, local: LocalizedBundle,
  languageIds: Iterable<string>): Map<string, Map<string, string>> {
  const corpora = new Map(Array.from(languageIds, (languageId) => [languageId, new Map<string, Map<string, CorpusEntry>>()]));
  for (const page of routes) {
    if (page.kind !== 'card' && page.kind !== 'fallback') continue;
    const card = originals.cards[page.card.key];
    const key = (id: string) => `${card.languageId}/${id}`;
    const examples = card.exampleIds.map((id) => originals.examples[key(id)]);
    const expressionIds = new Set([...card.expressionIds, ...examples.flatMap(({expressionIds}) => expressionIds)]);
    const corpus = corpora.get(card.languageId)!;
    const shardId = page.contextual!.shard!;
    const shard = corpus.get(shardId) ?? new Map<string, CorpusEntry>();
    corpus.set(shardId, shard);
    for (const id of expressionIds) {
      const expressionKey = key(id);
      const expression = page.kind === 'card' ? page.expressions[id] :
        {...originals.expressions[expressionKey], audio: [], direction: page.language!.direction};
      const entry = shard.get(expressionKey) ?? {key: expressionKey, expression, terms: [], references: [], examples: [], alternatives: []};
      const primary = card.expressionIds.includes(id);
      // Every expression of the card and its examples is shown once as a block with its own anchor (ADR 0015).
      const anchor = `#expression-${id}`;
      if (page.kind === 'card') {
        addLocalizedReferences(entry, page, local, primary, anchor, card.revision);
      } else {
        for (const {locale, path} of page.alternates) {
          const target = path + anchor;
          if (!entry.alternatives.some((item) => item.path === target)) entry.alternatives.push({locale, path: target});
        }
      }
      shard.set(expressionKey, entry);
    }
  }
  return new Map(Array.from(corpora, ([languageId, shards]) => [languageId, new Map(Array.from(
    shards.size ? shards : new Map([[languageId, new Map<string, CorpusEntry>()]]),
    ([id, entries]) => [id, JSON.stringify(packCorpus(Array.from(entries.values())))]))]));
}

export const corpusAsset = (shard: string) => `navigation/contextual/${shard}.json`;

function addLocalizedReferences(entry: CorpusEntry, page: Extract<ReadingRoute, {kind: 'card'}>, local: LocalizedBundle,
  primary: boolean, anchor: string, revision: number) {
  const id = entry.expression.id;
  const {key, title} = page.card;
  entry.expression = page.expressions[id];
  entry.localization = page.expressionLocalizations[id];
  entry.references.push({cardKey: key, path: page.path + anchor, title, primary, revision});
  if (primary) {
    const {searchTerms, aliases} = local.cards[key];
    entry.terms = [...new Set([...entry.terms, title, ...searchTerms, ...(aliases ?? [])])];
  }
  page.examples.forEach((example, index) => {
    if (primary || example.expressionIds.includes(id)) {
      entry.examples.push({id: example.id, cardKey: key, path: `${page.path}#expression-${example.expressionIds[0]}`, title: example.title,
        cardTitle: title, number: index + 1});
    }
  });
}
