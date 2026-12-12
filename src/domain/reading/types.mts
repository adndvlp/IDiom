import type {MarkdownNode} from '../content/markdown.mts';
import type {Expression, ExpressionLocalization, Id, Paradigm, ParadigmLabels, Source} from '../content/types.mts';
import type {CardLink} from '../navigation/types.mts';

export type ReadableExpression = Expression & {direction: 'ltr' | 'rtl'};
export type ReadableLocalization = Pick<ExpressionLocalization, 'locale' | 'glosses' | 'naturalTranslation' | 'learnerReadings'>;

export interface ReadingContent {
  definition: MarkdownNode[];
  remember?: MarkdownNode[];
  notes: MarkdownNode[][];
  expressionIds: Id[];
  expressions: Record<Id, ReadableExpression>;
  expressionLocalizations: Record<Id, ReadableLocalization>;
  examples: {id: Id; title?: string; explanation?: MarkdownNode[]; expressionIds: Id[]; prerequisites: CardLink[]}[];
  paradigm?: {structure: Paradigm; labels: ParadigmLabels};
  sources: Source[];
  references: Record<string, {path: string}>;
  lemmas: Record<Id, CardLink>;
}
