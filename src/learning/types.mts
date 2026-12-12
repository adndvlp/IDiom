import type {CardKey, Id, Locale, Review, Status} from '../domain/content/types.mts';

export type ExerciseKind = 'flashcard' | 'choice' | 'cloze' | 'order' | 'guided-translation' | 'listening';
export type AssessmentMode = 'self' | 'graded';

export interface AnswerNormalization {
  ignoreCase?: boolean;
  ignorePunctuation?: boolean;
}

export interface Exercise {
  id: Id;
  cardId: Id;
  revision: number;
  cardRevision: number;
  expressionRefs: {id: Id; revision: number}[];
  locale: Locale;
  kind: ExerciseKind;
  status: Status;
  review?: Review;
  prompt: string;
  feedback: string;
  assessment: AssessmentMode;
  answerIn?: 'study' | 'explanation';
  normalization?: AnswerNormalization;
  acceptedAnswers?: string[];
  distractors?: string[];
  tokens?: string[];
  acceptedOrders?: number[][];
  separator?: '' | ' ';
  audioId?: Id;
  competencyIds: Id[];
}

export interface ReviewIdentity {
  cardId: CardKey;
  exerciseId: Id;
  locale: Locale;
  revision: number;
}

export type PracticeExercise = Pick<Exercise, 'kind' | 'prompt' | 'feedback' | 'assessment' | 'normalization' | 'acceptedAnswers' |
  'distractors' | 'tokens' | 'acceptedOrders' | 'separator' | 'competencyIds'> & ReviewIdentity & {
  answerLang: string;
  audio?: {url: string; lang: string; transcript: string; origin: 'recorded' | 'generated'};
};

export interface AgendaItem extends ReviewIdentity {
  kind: ExerciseKind;
  title: string;
  path: string;
}

export const grades = ['again', 'hard', 'good', 'easy'] as const;
export type Grade = (typeof grades)[number];
export type Assessment = {mode: 'self'} | {mode: 'graded'; correct: boolean};
export type ReviewEvent = ReviewIdentity & Assessment & {id: string; at: number; grade: Grade};
export type ReviewDeferral = ReviewIdentity & {at: number; lastEventId: string; dueAt: number};
