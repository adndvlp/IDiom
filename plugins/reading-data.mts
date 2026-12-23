import {markdownLinks} from '../src/domain/content/markdown.mts';
import type {MarkdownNode} from '../src/domain/content/markdown.mts';
import type {CompiledOriginals, LocalizedBundle} from '../src/domain/content/generate.mts';
import type {CardKey, LanguageProfile} from '../src/domain/content/types.mts';
import type {CardLink} from '../src/domain/navigation/types.mts';
import type {ReadingContent, ReadableExpression, ReadableLocalization} from '../src/domain/reading/types.mts';

export function projectReading(cardKey: CardKey, profile: LanguageProfile, siteBase: string, originals: CompiledOriginals,
  local: LocalizedBundle, cards: ReadonlyMap<string, CardLink>, destinations: ReadonlyMap<string, {path: string}>): ReadingContent {
  const card = originals.cards[cardKey];
  const current = local.cards[cardKey];
  const {definition, remember, notes} = current;
  const key = (id: string) => `${card.languageId}/${id}`;
  const expressionIds = new Set(card.expressionIds);
  const sourceIds = new Set(card.sourceIds);
  const sections: MarkdownNode[][] = [definition, ...notes];
  if (remember) sections.push(remember);

  const examples = card.exampleIds.map((id) => {
    const original = originals.examples[key(id)];
    const localized = local.examples[key(id)];
    for (const expressionId of original.expressionIds) expressionIds.add(expressionId);
    for (const sourceId of original.sourceIds) sourceIds.add(sourceId);
    if (localized?.explanation) sections.push(localized.explanation);
    return {id, title: localized?.title, explanation: localized?.explanation, expressionIds: original.expressionIds,
      prerequisites: original.prerequisiteIds.flatMap((item) => cards.get(key(item)) ?? [])};
  });

  const expressions: [string, ReadableExpression][] = [];
  const expressionLocalizations: [string, ReadableLocalization][] = [];
  const lemmas = new Map<string, CardLink>();
  for (const id of expressionIds) {
    const source = originals.expressions[key(id)];
    const {locale, naturalTranslation, glosses, learnerReadings} = local.expressions[key(id)];
    const audio = source.audioIds.map((audioId) => {
      const {path, kind, lang, license} = originals.audio[key(audioId)];
      return {path: siteBase + path, kind, lang, license};
    });
    expressions.push([id, {...source, audio, direction: profile.direction}]);
    expressionLocalizations.push([id, {locale, naturalTranslation, glosses, learnerReadings}]);
    for (const sourceId of source.sourceIds) sourceIds.add(sourceId);
    for (const {lemmaId} of source.segments) {
      const lemma = lemmaId && cards.get(key(lemmaId));
      if (lemma) lemmas.set(lemmaId, lemma);
    }
  }

  const references = new Map<string, {path: string}>();
  for (const section of sections) {
    for (const reference of markdownLinks(section)) {
      const link = destinations.get(reference);
      if (link) references.set(reference, {path: link.path});
    }
  }

  const lines = card.lines?.map(({expressionId, speaker}) => ({expressionId, speaker: speaker && current.speakers?.[speaker]}));
  return {cardKind: card.kind, lines, definition, remember, notes, audioProfile: {script: profile.script, voiceLocales: profile.voiceLocales},
    expressionIds: card.expressionIds, expressions: Object.fromEntries(expressions),
    expressionLocalizations: Object.fromEntries(expressionLocalizations), examples, lemmas: Object.fromEntries(lemmas),
    paradigm: card.paradigm && current.paradigm ? {structure: card.paradigm, labels: current.paradigm} : undefined,
    sources: [...sourceIds].map((id) => originals.sources[key(id)]), references: Object.fromEntries(references)};
}
