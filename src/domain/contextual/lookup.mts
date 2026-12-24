import type {ContextDirection, CorpusEntry} from './types.mts';

export type CorpusMatch = {entry: CorpusEntry; via: 'original' | 'reading' | 'translation' | 'term' | 'context'};

const exact = (text: string) => text.normalize('NFC').trim();
const folded = (text: string) => exact(text).toLowerCase();

/** Reúne las particiones de un idioma: una expresión presente en varias conserva las referencias de todas. */
export function mergeCorpus(shards: readonly (readonly CorpusEntry[])[]): CorpusEntry[] {
  const merged = new Map<string, CorpusEntry>();
  for (const entry of shards.flat()) {
    const known = merged.get(entry.key);
    merged.set(entry.key, known ? {
      ...known,
      localization: known.localization ?? entry.localization,
      terms: Array.from(new Set([...known.terms, ...entry.terms])),
      references: [...known.references, ...entry.references],
      examples: [...known.examples, ...entry.examples],
      alternatives: [...known.alternatives, ...entry.alternatives],
    } : entry);
  }
  // Docusaurus transpila `[...iterable]` como `[].concat(iterable)`, que no recorre un Map ni un Set.
  return Array.from(merged.values());
}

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
