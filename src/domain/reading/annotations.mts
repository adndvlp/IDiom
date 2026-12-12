import type {Segment} from '../content/types.mts';

export const categoryLabels = {
  es: {noun: 'Sustantivo', 'proper-noun': 'Nombre propio', pronoun: 'Pronombre', verb: 'Verbo', auxiliary: 'Auxiliar',
    adjective: 'Adjetivo', adverb: 'Adverbio', determiner: 'Determinante', article: 'Artículo', adposition: 'Adposición',
    conjunction: 'Conjunción', numeral: 'Numeral', particle: 'Partícula', interjection: 'Interjección', unknown: 'Categoría sin clasificar'},
  en: {noun: 'Noun', 'proper-noun': 'Proper noun', pronoun: 'Pronoun', verb: 'Verb', auxiliary: 'Auxiliary',
    adjective: 'Adjective', adverb: 'Adverb', determiner: 'Determiner', article: 'Article', adposition: 'Adposition',
    conjunction: 'Conjunction', numeral: 'Numeral', particle: 'Particle', interjection: 'Interjection', unknown: 'Unclassified category'},
};

type Category = keyof typeof categoryLabels.es;

export function segmentCategory(segment: Segment): Category | undefined {
  if (!segment.pos || segment.kind === 'space' || segment.kind === 'punctuation') return;
  return Object.hasOwn(categoryLabels.es, segment.pos) ? segment.pos as Category : 'unknown';
}

export function segmentRuns(segments: readonly Segment[], ids: readonly string[]): string[] {
  const selected = new Set(ids);
  const runs: string[] = [];
  let current = '';
  for (const segment of segments) {
    if (selected.has(segment.id)) current += segment.text;
    else if (current) {
      runs.push(current);
      current = '';
    }
  }
  if (current) runs.push(current);
  return runs;
}
