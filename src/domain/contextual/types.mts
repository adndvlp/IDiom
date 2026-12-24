import type {CardKey} from '../content/types.mts';
import type {ReadableExpression, ReadableLocalization} from '../reading/types.mts';

export type ContextDirection = 'original' | 'explanation';

export interface ContextSeed {
  languageId: string;
  expressionId?: string;
  cardKey?: CardKey;
  exampleId?: string;
  /** Partición del corpus que contiene la ficha. */
  shard?: string;
}

export interface CorpusReference {
  cardKey: CardKey;
  path: string;
  title: string;
  revision: number;
  primary: boolean;
}

export interface CorpusEntry {
  key: string;
  expression: ReadableExpression;
  localization?: ReadableLocalization;
  terms: string[];
  references: CorpusReference[];
  examples: {id: string; cardKey: CardKey; path: string; title?: string; cardTitle: string; number: number}[];
  alternatives: {locale: string; path: string}[];
}
