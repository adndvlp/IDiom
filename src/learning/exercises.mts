import type {AnswerNormalization, Assessment, PracticeExercise} from './types.mts';

export function normalizeAnswer(value: string, lang: string, rules?: AnswerNormalization): string {
  let answer = value.normalize('NFC');
  if (rules?.ignorePunctuation) answer = answer.replace(/\p{P}/gu, '');
  if (rules?.ignoreCase) answer = answer.toLocaleLowerCase(lang);
  return answer.trim().normalize('NFC');
}

export function orderAnswer(exercise: Pick<PracticeExercise, 'tokens' | 'separator'>, order: readonly number[]): string {
  return order.map((index) => exercise.tokens?.[index]).join(exercise.separator ?? ' ');
}

export function solutions(exercise: Pick<PracticeExercise, 'kind' | 'acceptedOrders' | 'tokens' | 'separator' | 'acceptedAnswers'>): string[] {
  return exercise.kind === 'order'
    ? (exercise.acceptedOrders ?? []).map((order) => orderAnswer(exercise, order))
    : exercise.acceptedAnswers ?? [];
}

export function evaluateExercise(exercise: PracticeExercise, answer: string, usedTranscript = false): Assessment {
  if (exercise.assessment === 'self' || exercise.kind === 'flashcard' || usedTranscript) return {mode: 'self'};
  const normalize = (value: string) => normalizeAnswer(value, exercise.answerLang, exercise.normalization);
  const input = normalize(answer);
  return {mode: 'graded', correct: Boolean(input && solutions(exercise).some((value) => normalize(value) === input))};
}
