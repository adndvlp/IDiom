import type {MarkdownNode} from '../content/markdown.mts';
import type {AudioAsset, Expression, ExpressionLocalization, Id, LanguageProfile, Paradigm, ParadigmLabels, Source} from '../content/types.mts';
import type {CardLink} from '../navigation/types.mts';

export type ReadableAudio = Pick<AudioAsset, 'path' | 'kind' | 'lang' | 'license'>;
export type ReadableExpression = Omit<Expression, 'synthesis'> & {direction: 'ltr' | 'rtl'; synthesisText?: string | null; audio: ReadableAudio[]};
export type ReadableLocalization = Pick<ExpressionLocalization, 'locale' | 'glosses' | 'naturalTranslation' | 'learnerReadings'>;

export interface ReadingContent {
  audioProfile: Pick<LanguageProfile, 'script' | 'voiceLocales'>;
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
