import assert from 'node:assert/strict';
import test from 'node:test';
import {evaluateExercise, normalizeAnswer} from '../src/learning/exercises.mts';
import {day, itemId, scheduleReviews} from '../src/learning/schedule.mts';
import {applyReviewChange, emptyReviews, validateReviewData} from '../src/storage/review-data.mts';

const es = {cardId: 'zh-hans/entry', exerciseId: 'tones', locale: 'es', revision: 1};
const en = {...es, locale: 'en'};
const other = {...es, cardId: 'fixture-ru/entry'};
const at = Date.UTC(2026, 10, 1, 5, 30);
const event = (id, grade, fields = {}) => ({...es, id, at, grade, mode: 'self', ...fields});

test('las respuestas conservan tonos y aceptan NFC, variantes revisadas y solo las equivalencias declaradas', () => {
  const exercise = {kind: 'guided-translation', assessment: 'graded', answerLang: 'zh-Hans', acceptedAnswers: ['mā', '妈']};
  assert.equal(evaluateExercise(exercise, ' ma\u0304 ').correct, true);
  assert.equal(evaluateExercise(exercise, '妈').correct, true);
  assert.equal(evaluateExercise(exercise, 'ma').correct, false);
  assert.equal(evaluateExercise(exercise, 'MĀ。').correct, false);
  assert.equal(evaluateExercise({...exercise, normalization: {ignoreCase: true, ignorePunctuation: true}}, 'MĀ。').correct, true);
  assert.equal(evaluateExercise({...exercise, assessment: 'self'}, 'ma').mode, 'self');
  assert.equal(evaluateExercise({...exercise, kind: 'listening'}, 'ma', true).mode, 'self');
  assert.equal(normalizeAnswer('a， b', 'en', {ignorePunctuation: true}), 'a b');
  assert.equal(normalizeAnswer('  A  B. ', 'en'), 'A  B.');
});

test('interval-v1 usa el reloj del evento, días UTC y deduplica una respuesta retransmitida', () => {
  const items = [es];
  for (const [index, [grade, days]] of [['again', 0], ['hard', 1], ['good', 1], ['easy', 3]].entries()) {
    const response = event(`grade-${index}`, grade);
    const [review] = scheduleReviews(items, [response, response]);
    assert.equal(review.intervalDays, days);
    assert.equal(review.dueAt, at + (days * day || 10 * 60_000));
    assert.equal(review.lastEventId, response.id);
    assert.equal(review.algorithm, 'interval-v1');
  }
  const responses = [event('first', 'easy'), event('second', 'hard', {at: at + day}),
    event('third', 'good', {at: at + 2 * day})];
  const [review] = scheduleReviews(items, responses.toReversed());
  assert.equal(review.intervalDays, 8);
  assert.equal(review.dueAt, at + 10 * day);
  const growth = Array.from({length: 20}, (_, index) => event(`growth-${index}`, 'easy', {at: at + index * day}));
  assert.equal(scheduleReviews(items, growth)[0].intervalDays, 365);
  assert.deepEqual(scheduleReviews(items, []), []);
  assert.equal(scheduleReviews([es, en], [event('es', 'again'), event('en', 'again', en)])[0].itemId, itemId(en));
});

test('agenda y evidencia se aíslan por locale, idioma y revisión mientras el historial se conserva', () => {
  const entries = [
    event('es-v1', 'good', {mode: 'graded', correct: true}),
    event('en-v1', 'hard', en), event('ru-v1', 'easy', other),
    event('es-v2', 'again', {...es, revision: 2, at: at + 10}),
  ];
  const items = [{...es, revision: 2}, en, other];
  const [first, second, third] = scheduleReviews(items, entries);
  assert.equal(first.lastEventId, 'es-v2');
  assert.equal(second.itemId, itemId(en));
  assert.equal(third.itemId, itemId(other));
  const deferral = {...es, revision: 2, lastEventId: 'es-v2', at: at + 100, dueAt: at + day};
  assert.equal(scheduleReviews([items[0]], entries, [deferral])[0].dueAt, at + day);
  assert.equal(scheduleReviews([items[0]], [...entries, event('es-v2b', 'again', {...es, revision: 2, at: at + 101})],
    [deferral])[0].dueAt, at + 101 + 10 * 60_000);
  assert.equal(entries.length, 4);
});

test('opt-in, validación del respaldo, importación idempotente y borrado selectivo', () => {
  const response = event('step-es', 'good', {mode: 'graded', correct: false});
  assert.equal(applyReviewChange(emptyReviews, {kind: 'record', event: response}), emptyReviews);
  const opted = applyReviewChange(emptyReviews, {kind: 'enable', enabled: true});
  const snapshot = applyReviewChange(opted, {kind: 'record', event: response});
  assert.deepEqual(applyReviewChange(snapshot, {kind: 'record', event: response}), snapshot);
  const backup = validateReviewData({...snapshot, enabled: false, events: [response, event('step-en', 'easy', en)]});
  const imported = applyReviewChange(snapshot, {kind: 'import', data: backup});
  assert.equal(imported.enabled, true);
  assert.deepEqual(applyReviewChange(imported, {kind: 'import', data: backup}), imported);
  assert.equal(applyReviewChange(imported, {kind: 'reset', languageId: 'zh-hans', locale: 'es'}).events[0].id, 'step-en');
  for (const invalid of [{at: NaN}, {locale: '../es'}, {cardId: 'other'}, {revision: 0}, {mode: 'self'}, {grade: 'unknown'}]) {
    assert.throws(() => validateReviewData({...snapshot, events: [{...response, ...invalid}]}));
  }
  assert.throws(() => validateReviewData({...snapshot, version: 2}));
});

test('compilación publica solo ejercicios vigentes del locale exacto y rechaza referencias o respuestas ambiguas', async () => {
  const {practiceFixture} = await import('./fixtures/p09.mjs');
  const {compileContent} = await import('../src/domain/content/generate.mts');
  const {buildNavigation} = await import('../plugins/navigation-data.mts');
  const make = () => practiceFixture().content;
  const compiled = compileContent(make(), {includeFixtures: true});
  const esNav = buildNavigation(compiled, 'es', '/IDiom/');
  const enNav = buildNavigation(compiled, 'en', '/IDiom/en/', '/IDiom/');
  const shard = 'navigation/practice/fixture-zh/render.json';
  const esPractice = JSON.parse(esNav.assets.get(shard));
  assert.equal(esPractice.length, 6);
  assert.equal(JSON.parse(enNav.assets.get(shard)).length, 1);
  assert.equal(esPractice.find(({kind}) => kind === 'listening').audio.url.startsWith('/IDiom/media/'), true);
  assert.equal(esPractice.some(({exerciseId}) => exerciseId === 'draft-only'), false);
  assert.equal(esNav.routes.find(({kind, card}) => kind === 'card' && card.key === 'fixture-zh/render').practice, true);
  assert.equal(JSON.stringify(esNav.routes).includes('Introduce la variante de prueba.'), false);
  const production = buildNavigation(compileContent(make()), 'es', '/IDiom/');
  assert.equal(production.assets.has(shard), false);

  for (const [exercise, patch, code] of [
    [0, {cardRevision: 2}, 'revision'],
    [0, {expressionRefs: [{id: 'annotated', revision: 2}]}, 'revision'],
    [0, {expressionRefs: [{id: 'context-es', revision: 1}]}, 'reference'],
    [0, {review: undefined}, 'review'],
    [0, {locale: 'fr'}, 'locale'],
    [2, {distractors: ['甲']}, 'exercise'],
    [4, {acceptedOrders: [[1, 0, 3]]}, 'exercise'],
    [5, {audioId: 'missing'}, 'reference'],
    [5, {kind: 'cloze'}, 'exercise'],
  ]) {
    const data = make();
    const record = data.languages[0].exercises[exercise];
    Object.assign(record, patch);
    if (record.review === undefined) delete record.review;
    assert.throws(() => compileContent(data), {code});
  }
});
