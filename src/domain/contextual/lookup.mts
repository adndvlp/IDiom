import type {ContextDirection, CorpusEntry} from './types.mts';

export type CorpusMatch = {entry: CorpusEntry; via: 'original' | 'reading' | 'translation' | 'term' | 'context'};

const exact = (text: string) => text.normalize('NFC').trim();
const folded = (text: string) => exact(text).toLowerCase();

export function matchCorpus(entries: readonly CorpusEntry[], query: string, direction: ContextDirection): CorpusMatch[] {
  const original = exact(query);
  if (!original) return [];
  const normalized = original.toLowerCase();
  const exactMatches: CorpusMatch[] = [];
  const indirect: CorpusMatch[] = [];
  for (const entry of entries) {
    if (direction === 'explanation') {
      if (!entry.localization) continue;
      if (folded(entry.localization.naturalTranslation) === normalized) exactMatches.push({entry, via: 'translation'});
      else if (entry.terms.some((term) => folded(term) === normalized)) indirect.push({entry, via: 'term'});
      continue;
    }
    const {expression} = entry;
    if (exact(expression.text) === original) {
      exactMatches.push({entry, via: 'original'});
      continue;
    }
    if (expression.readings.some(({value, segmentIds}) => folded(value) === normalized &&
      (!segmentIds || expression.segments.every(({id, kind}) => kind === 'space' || kind === 'punctuation' || segmentIds.includes(id))))) {
      indirect.push({entry, via: 'reading'});
    }
  }
  return [...exactMatches, ...indirect];
}
