import {ContentError} from './schema.mts';
import type {Card, EditorialContent, LanguageBundle, Locale, Status} from './types.mts';

export function indexBy<T>(records: readonly T[], key: (record: T) => string, location: string): Map<string, T> {
  const index = new Map<string, T>();
  for (const record of records) {
    const id = key(record);
    if (index.has(id)) throw new ContentError('duplicate', location, `ID repetido: ${id}`);
    index.set(id, record);
  }
  return index;
}

export function required<T>(records: ReadonlyMap<string, T>, key: string, location: string): T {
  const record = records.get(key);
  if (record === undefined) throw new ContentError('reference', location, `referencia inexistente: ${key}`);
  return record;
}

export function assertDag<T>(records: Map<string, T>, edges: (record: T) => readonly string[], location: string) {
  const remaining = new Map<string, number>();
  const dependents = new Map<string, string[]>();
  const queue: string[] = [];
  for (const [key, record] of records) {
    const dependencies = edges(record);
    remaining.set(key, dependencies.length);
    if (!dependencies.length) queue.push(key);
    for (const dependency of dependencies) {
      required(records, dependency, `${location}/${key}`);
      const peers = dependents.get(dependency) ?? [];
      peers.push(key);
      dependents.set(dependency, peers);
    }
  }
  for (let index = 0; index < queue.length; index++) {
    for (const dependent of dependents.get(queue[index]) ?? []) {
      const count = remaining.get(dependent)! - 1;
      remaining.set(dependent, count);
      if (count === 0) queue.push(dependent);
    }
  }
  if (queue.length !== records.size) {
    const [id] = [...remaining].find(([, count]) => count > 0)!;
    throw new ContentError('cycle', location, `dependencias cíclicas cerca de ${id}`);
  }
}

export function languageIndex(language: LanguageBundle) {
  const {profile} = language;
  const location = `languages/${profile.id}`;
  const localizations = <T extends {locale: string}>(records: T[], getId: (record: T) => string, collection: string) =>
    indexBy(records, (record) => localKey(record.locale, getId(record)), `${location}/locales/${collection}`);
  return {
    cards: indexBy(language.cards, ({id}) => id, `${location}/cards`),
    expressions: indexBy(language.expressions, ({id}) => id, `${location}/expressions`),
    examples: indexBy(language.examples, ({id}) => id, `${location}/examples`),
    sources: indexBy(language.sources, ({id}) => id, `${location}/sources`),
    audio: indexBy(language.audio, ({id}) => id, `${location}/audio`),
    cardLocalizations: localizations(language.cardLocalizations, ({cardId}) => cardId, 'cards'),
    expressionLocalizations: localizations(language.expressionLocalizations, ({expressionId}) => expressionId, 'expressions'),
    exampleLocalizations: localizations(language.exampleLocalizations, ({exampleId}) => exampleId, 'examples'),
  };
}

export type LanguageIndex = ReturnType<typeof languageIndex>;

export function localKey(locale: Locale, id: string) {
  return `${locale}/${id}`;
}

export function isReviewed(status: Status) {
  return status === 'reviewed' || status === 'published';
}

export function isCurrent(localization: {status: Status; sourceRevision: number} | undefined, revision: number) {
  return Boolean(localization && isReviewed(localization.status) && localization.sourceRevision === revision);
}

export function isFixture(key: string) {
  return key.split('/').some((id) => id.startsWith('fixture-'));
}

export function expressionIdsFor(card: Card, index: LanguageIndex): string[] {
  const ids = new Set(card.expressionIds);
  for (const exampleId of card.exampleIds) {
    for (const expressionId of index.examples.get(exampleId)!.expressionIds) ids.add(expressionId);
  }
  return [...ids];
}

export function availableCardLocales(language: LanguageBundle, card: Card, index: LanguageIndex): Locale[] {
  const ids = expressionIdsFor(card, index);
  return language.profile.availableLocales.filter((locale) => {
    if (!isCurrent(index.cardLocalizations.get(localKey(locale, card.id)), card.revision)) return false;
    return ids.every((id) => isCurrent(index.expressionLocalizations.get(localKey(locale, id)),
      index.expressions.get(id)!.revision ?? 1));
  });
}

export function cardRoute(content: EditorialContent, locale: Locale, card: Card, group = card.groupId) {
  const localePrefix = locale === content.locales[0] ? '' : `/${locale}`;
  return `${localePrefix}/apuntes/${card.languageId}/${group}/${card.id}/`;
}
