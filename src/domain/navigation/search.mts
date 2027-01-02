import type {CardKey} from '../content/types.mts';
import type {SearchDocument, SearchShard} from './types.mts';

const eastAsian = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u;
const clean = (value: string) => value.normalize('NFC').toLowerCase().trim().replace(/\s+/gu, ' ');
const fold = (value: string) => value.normalize('NFD')
  .replace(/([\p{Script=Latin}\p{Script=Cyrillic}])\p{M}+/gu, '$1').normalize('NFC');

let segmenter: Intl.Segmenter | undefined;

function terms(value: string) {
  if (!eastAsian.test(value)) return value.match(/[\p{L}\p{N}]+/gu) ?? [];
  if (typeof Intl.Segmenter === 'function') {
    segmenter ??= new Intl.Segmenter(undefined, {granularity: 'word'});
    return Array.from(segmenter.segment(value))
      .filter((part) => part.isWordLike).map(({segment}) => segment);
  }
  return (value.match(/[\p{L}\p{N}]+/gu) ?? []).flatMap((token) => {
    if (!eastAsian.test(token)) return [token];
    const points = Array.from(token);
    return points.length < 2 ? points : points.slice(1).map((point, index) => points[index] + point);
  });
}

function near(a: string, b: string) {
  if (a.length < 4 || b.length > 64 || a.length > 64) return false;
  const limit = a.length >= 8 ? 2 : 1;
  if (Math.abs(a.length - b.length) > limit) return false;
  let previous = Array.from({length: b.length + 1}, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row.push(Math.min(row[j - 1] + 1, previous[j] + 1, previous[j - 1] + Number(a[i - 1] !== b[j - 1])));
    }
    if (Math.min(...row) > limit) return false;
    previous = row;
  }
  return previous[b.length] <= limit;
}

export function searchCards(entries: SearchDocument[], query: string, languageId?: string) {
  const exact = clean(query);
  if (!exact || exact.length > 128) return [];
  const approximate = fold(exact);
  const words = terms(exact);
  const foldedWords = terms(approximate);
  const byCard = new Map<string, SearchDocument & {score: number; snippet: string}>();
  for (const entry of entries) {
    if (languageId && entry.languageId !== languageId) continue;
    let score = Infinity;
    let snippet = '';
    const primaryTerms = [entry.title, ...(entry.aliases ?? [])];
    for (const [index, text] of [...primaryTerms, ...entry.terms].entries()) {
      const value = clean(text);
      if (!value) continue;
      const folded = fold(value);
      const rank = value === exact ? 0 : folded === approximate ? 2
        : value.startsWith(exact) ? 4 : folded.startsWith(approximate) ? 6
        : words.length && words.every((word) => value.includes(word)) ? 8
        : foldedWords.length && foldedWords.every((word) => folded.includes(word)) ? 10
        : foldedWords.length === 1 && terms(folded).some((word) => near(approximate, word)) ? 12 : Infinity;
      const weight = rank + Number(index >= primaryTerms.length);
      if (weight < score) {
        score = weight;
        snippet = text;
      }
    }
    if (score < (byCard.get(entry.key)?.score ?? Infinity)) byCard.set(entry.key, {...entry, score, snippet});
  }
  return Array.from(byCard.values()).sort((a, b) => a.score - b.score || (a.key < b.key ? -1 : 1)).slice(0, 30);
}

/** Cada grupo escribe una sola vez su nombre y su dirección; la de una ficha es la del grupo más su identificador. */
export function packSearch(languageId: string, language: string, entries: SearchDocument[]): SearchShard {
  const groups = new Map<string, SearchShard['groups'][number]>();
  for (const {key, group, path, title, terms: words, aliases} of entries) {
    const id = key.slice(languageId.length + 1);
    const base = path.slice(0, -id.length - 1);
    if (key !== `${languageId}/${id}` || path !== `${base}${id}/` || !base.endsWith('/')) throw new Error(`Dirección de búsqueda sin su grupo: ${path}`);
    if (!groups.has(base)) groups.set(base, [group, base, []]);
    groups.get(base)![2].push(aliases?.length ? [id, title, words, aliases] : [id, title, words]);
  }
  return {language: [languageId, language], groups: [...groups.values()]};
}

export function unpackSearch({language: [languageId, language], groups}: SearchShard): SearchDocument[] {
  return groups.flatMap(([group, base, cards]) => cards.map(([id, title, words, aliases]) => ({
    key: `${languageId}/${id}` as CardKey, title, languageId, language, group, path: `${base}${id}/`, fallback: false,
    terms: words, ...(aliases ? {aliases} : {}),
  })));
}
