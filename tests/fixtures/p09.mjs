import {contextualFixture} from './p07.mjs';

export function practiceFixture() {
  const fixture = contextualFixture();
  const [zh] = fixture.content.languages;
  const review = zh.cards.find(({id}) => id === 'render').review;
  const common = {
    cardId: 'render', revision: 1, cardRevision: 1, expressionRefs: [{id: 'annotated', revision: 1}],
    status: 'reviewed', review, locale: 'es', feedback: 'Explicación de prueba.',
    assessment: 'graded', competencyIds: [],
  };
  zh.exercises = [
    {...common, id: 'a-tones', kind: 'guided-translation', prompt: 'Introduce la variante de prueba.',
      acceptedAnswers: ['nǐ hǎo', '你好']},
    {...common, id: 'b-flashcard', kind: 'flashcard', assessment: 'self', prompt: 'Recuerda la muestra.',
      acceptedAnswers: ['你好']},
    {...common, id: 'c-choice', kind: 'choice', prompt: 'Selecciona la opción de prueba.',
      acceptedAnswers: ['甲'], distractors: ['乙', '丙']},
    {...common, id: 'd-cloze', kind: 'cloze', prompt: 'Prueba ___ 12.', acceptedAnswers: ['甲']},
    {...common, id: 'e-order', kind: 'order', prompt: 'Ordena los símbolos de prueba.',
      tokens: ['乙', '甲', '乙'], separator: '', acceptedOrders: [[1, 0, 2], [1, 2, 0]]},
    {...common, id: 'f-listen', kind: 'listening', prompt: 'Escucha la muestra de prueba.',
      audioId: 'fixture-tone', acceptedAnswers: ['你好']},
    {...common, id: 'a-tones', locale: 'en', kind: 'guided-translation', prompt: 'Enter the test variant.',
      feedback: 'Test feedback.', acceptedAnswers: ['nǐ hǎo', '你好']},
    {...common, id: 'draft-only', kind: 'cloze', status: 'draft', prompt: 'Marcador de borrador de prueba.', acceptedAnswers: ['甲']},
  ];
  return fixture;
}
