import {normalizeAnswer, solutions} from '../../learning/exercises.mts';
import type {Exercise} from '../../learning/types.mts';
import {availableCardLocales, expressionIdsFor, indexBy, isReviewed, required} from './relations.mts';
import type {LanguageIndex} from './relations.mts';
import {ContentError} from './schema.mts';
import type {Card, LanguageBundle} from './types.mts';

function checkAnswers(exercise: Exercise, language: LanguageBundle, entry: string) {
  const {kind, tokens, acceptedOrders, acceptedAnswers, distractors, separator} = exercise;
  const fail = (detail: string) => { throw new ContentError('exercise', entry, detail); };
  if (kind === 'order') {
    if (!tokens || !acceptedOrders || acceptedAnswers ||
        acceptedOrders.some((order) => order.length !== tokens.length || order.some((index) => index >= tokens.length))) {
      fail('cada orden aceptado debe usar todos los índices de las fichas una sola vez');
    }
  } else if (!acceptedAnswers || tokens || acceptedOrders || separator !== undefined) {
    fail('la consigna requiere respuestas de texto o una secuencia de fichas según su tipo');
  }
  if (kind === 'flashcard' && exercise.assessment !== 'self') fail('las tarjetas son de autoevaluación');
  if ((kind === 'choice') !== Boolean(distractors)) fail('solo la selección múltiple requiere distractores');
  const lang = exercise.answerIn === 'explanation' ? exercise.locale : language.profile.tag;
  const answers = solutions(exercise).map((value) => normalizeAnswer(value, lang, exercise.normalization));
  const alternatives = (distractors ?? []).map((value) => normalizeAnswer(value, lang, exercise.normalization));
  if (answers.includes('') || alternatives.includes('') || alternatives.some((value) => answers.includes(value)) ||
      new Set(alternatives).size !== alternatives.length) {
    fail('las soluciones y los distractores deben distinguirse con la normalización declarada');
  }
}

export function checkExercise(exercise: Exercise, language: LanguageBundle, card: Card, index: LanguageIndex, entry: string) {
  checkAnswers(exercise, language, entry);
  const reviewed = isReviewed(exercise.status);
  if (exercise.status === 'published' && (card.status !== 'published' || !availableCardLocales(language, card, index).includes(exercise.locale))) {
    throw new ContentError('publication', entry, 'la ficha y su localización deben estar disponibles en el locale del ejercicio');
  }

  const supported = new Set(expressionIdsFor(card, index));
  const refs = indexBy(exercise.expressionRefs, ({id}) => id, entry);
  for (const {id, revision} of refs.values()) {
    const original = required(index.expressions, id, entry);
    if (!supported.has(id)) throw new ContentError('reference', entry, `la expresión ${id} no pertenece a la ficha`);
    const current = original.revision ?? 1;
    if (revision > current || (reviewed && revision !== current)) {
      throw new ContentError('revision', entry, `la expresión ${id} requiere la revisión ${current}`);
    }
  }

  if ((exercise.kind === 'listening') !== Boolean(exercise.audioId)) {
    throw new ContentError('exercise', entry, 'solo la comprensión auditiva requiere un ID de audio');
  }
  if (exercise.audioId) {
    const asset = required(index.audio, exercise.audioId, entry);
    const expression = required(refs, asset.expressionId, entry);
    if (reviewed && (!asset.verified || asset.textRevision !== expression.revision)) {
      throw new ContentError('review', entry, 'el audio del ejercicio requiere verificación para la revisión indicada');
    }
  }
}
