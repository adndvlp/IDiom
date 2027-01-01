import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, readdir, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {assessLanguageDelivery} from '../scripts/content/language-delivery.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {unpackCorpus} from '../src/domain/contextual/compact.mts';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {scheduleReviews} from '../src/learning/schedule.mts';
import {expansionFixture} from './fixtures/p12.mjs';
import {pilotCandidateFixture} from './fixtures/p11.mjs';
import {writeContentFixture, writeFixtureFile, writeLanguageFixture} from './fixtures/content-files.mjs';

const assets = (files, locale = 'es') =>
  buildNavigation(files, locale, locale === 'es' ? '/IDiom/' : '/IDiom/en/', '/IDiom/').assets;

test('incorpora una entrega lingüística en memoria, preservando el resto y distinguiendo la traducción pendiente', () => {
  const content = expansionFixture();
  const snapshot = structuredClone(content);
  const [fr, ru, de] = content.languages;
  const report = assessLanguageDelivery(content, 'ru', ru);
  assert.equal(report.languageId, 'ru');
  assert.equal(report.cards.published, 1);
  assert.deepEqual(report.locales, [{locale: 'es', reviewed: 1, fallback: 0}, {locale: 'en', reviewed: 0, fallback: 1}]);
  assert.deepEqual(content, snapshot);
  assert.equal(assessLanguageDelivery(content, 'de', de).cards.published, 0);
  assert.throws(() => assessLanguageDelivery(content, 'fr', ru), {code: 'reference'});
  fr.cards.push({...fr.cards[0], id: 'next-block', kind: 'expression', status: 'draft'});
  assert.equal(assessLanguageDelivery({...content, languages: [ru, de]}, 'fr', fr).cards.published, 1);
  assert.equal(assessLanguageDelivery(content, 'fr', fr).cards.draft, 1);
  assert.equal(assets(compileContent(content)).get('navigation/cards.json').includes('fr/next-block'), false);
});

test('las tres entregas comparten compilador y el borrador queda fuera de los índices', () => {
  const content = expansionFixture();
  const files = compileContent(content);
  const es = assets(files);
  const en = assets(files, 'en');
  const french = unpackCorpus(JSON.parse(es.get('navigation/contextual/fr.json')));
  const russian = unpackCorpus(JSON.parse(es.get('navigation/contextual/ru.json')));
  assert.equal(french[0].expression.text, 'É 01');
  assert.equal(russian[0].expression.text, 'Я 02');
  assert.ok(es.has('navigation/practice/fr/entry.json'));
  assert.deepEqual(JSON.parse(en.get('navigation/search/ru.json')).groups, []);
  assert.ok(JSON.parse(en.get('navigation/cards.json'))['ru/entry'].fallback);
  assert.ok(!es.has('navigation/search/de.json'));
  const [fr, ru, de] = content.languages;
  de.profile.status = de.cards[0].status = 'published';
  assert.deepEqual(assessLanguageDelivery({...content, languages: [fr, ru]}, 'de', de).locales,
    [{locale: 'es', reviewed: 1, fallback: 0}, {locale: 'en', reviewed: 1, fallback: 0}]);
  assert.equal(unpackCorpus(JSON.parse(assets(compileContent(content)).get('navigation/contextual/de.json')))[0].expression.text, 'Ä 03');
});

test('las rutas publicadas se preservan mediante traslado o retiro con la misma identidad', () => {
  const base = expansionFixture();
  const move = structuredClone(base.languages[0]);
  move.profile.groupOrder = ['next'];
  move.groups.push({id: 'next', order: 2});
  move.cards[0].groupId = 'next';
  assert.throws(() => assessLanguageDelivery(base, 'fr', move), {code: 'route'});
  move.cards[0].previousGroupIds = ['sample'];
  assert.equal(assessLanguageDelivery(base, 'fr', move).cards.published, 1);
  const replacement = structuredClone(base.languages[0]);
  replacement.cards[0].status = 'retired';
  replacement.profile.status = 'retired';
  assert.equal(assessLanguageDelivery(base, 'fr', replacement).cards.retired, 1);
  const removed = structuredClone(replacement);
  removed.cards = [];
  removed.cardLocalizations = [];
  removed.mappings = [];
  removed.exercises = [];
  assert.throws(() => assessLanguageDelivery(base, 'fr', removed), {code: 'route'});
});

test('una identidad retirada puede enlazar un reemplazo con ID propio', () => {
  const base = expansionFixture();
  const [fr] = base.languages;
  const published = structuredClone(fr);
  fr.profile.status = fr.cards[0].status = 'retired';

  assert.throws(() => assessLanguageDelivery(base, 'fr', published), {
    code: 'route', message: /fr\/entry.*identidad retirada/,
  });

  const delivery = structuredClone(published);
  const [replacement] = delivery.cards;
  replacement.id = 'next-entry';
  delivery.cards.push({...fr.cards[0], replacedBy: replacement.id});
  for (const localization of delivery.cardLocalizations) localization.cardId = replacement.id;
  for (const mapping of delivery.mappings) mapping.cardIds = [replacement.id];
  for (const exercise of delivery.exercises) exercise.cardId = replacement.id;
  const report = assessLanguageDelivery(base, 'fr', delivery);
  assert.equal(report.cards.retired, 1);
  assert.equal(report.cards.published, 1);
  const files = compileContent({...base, languages: [delivery]});
  const {routes} = JSON.parse(files.get('manifest.json'));
  assert.deepEqual(routes.find(({path}) => path === '/apuntes/fr/sample/entry/'), {
    cardKey: 'fr/entry', locale: 'es', path: '/apuntes/fr/sample/entry/',
    kind: 'redirect', to: '/apuntes/fr/sample/next-entry/',
  });
  const reused = structuredClone(delivery);
  reused.cards[1] = {...published.cards[0], kind: 'expression'};
  reused.cardLocalizations.push(...published.cardLocalizations);
  assert.throws(() => assessLanguageDelivery({...base, languages: [delivery]}, 'fr', reused), {
    code: 'route', message: /fr\/entry.*identidad retirada/,
  });
});

test('la revisión vigente debe cambiar si se modifica un original ya publicado', () => {
  const base = expansionFixture();
  const delivery = structuredClone(base.languages[0]);
  delivery.expressions[0].text = 'É 02';
  delivery.expressions[0].segments[0].text = 'É 02';
  assert.throws(() => assessLanguageDelivery(base, 'fr', delivery), {code: 'revision'});
  delivery.expressions[0].revision = 2;
  for (const localization of delivery.expressionLocalizations) localization.sourceRevision = 2;
  assert.throws(() => assessLanguageDelivery(base, 'fr', delivery), {code: 'revision'});
  const [exercise] = delivery.exercises;
  exercise.revision = 2;
  exercise.expressionRefs[0].revision = 2;
  exercise.acceptedAnswers = ['É 02'];
  assert.equal(assessLanguageDelivery(base, 'fr', delivery).cards.published, 1);
});

test('un cambio en la corrección publicada requiere una nueva revisión en el locale afectado', () => {
  const base = expansionFixture();
  const [fr] = base.languages;
  const [spanish] = fr.exercises;
  fr.exercises.push({...spanish, locale: 'en', kind: 'guided-translation', assessment: 'graded'});
  const delivery = structuredClone(fr);
  const [es, en] = delivery.exercises;
  es.feedback = 'Ajuste explicativo de prueba.';
  es.review = {...es.review, evidence: 'Revisión técnica de prueba del feedback.'};
  es.acceptedAnswers = ['  É 01  '];
  assert.equal(assessLanguageDelivery(base, 'fr', delivery).cards.published, 1);

  en.acceptedAnswers = ['É 02'];
  assert.throws(() => assessLanguageDelivery(base, 'fr', delivery), {
    code: 'revision',
    message: /^fr\/entry\/sample-task\/en:/,
  });
  en.revision = 2;
  assert.equal(assessLanguageDelivery(base, 'fr', delivery).cards.published, 1);
  const old = JSON.parse(assets(compileContent(base), 'en').get('navigation/review/fr.json'))[0];
  const active = JSON.parse(assets(compileContent({...base, languages: [delivery]}), 'en').get('navigation/review/fr.json'))[0];
  const event = {...old, id: 'test-event', at: 1, grade: 'good', mode: 'graded', correct: true};
  assert.equal(scheduleReviews([old], [event]).length, 1);
  assert.deepEqual(scheduleReviews([active], [event]), []);
  assert.equal(es.revision, 1);
  assert.throws(() => assessLanguageDelivery({...base, languages: [delivery]}, 'fr', fr), {code: 'revision'});
});

test('la revisión de escucha protege el audio publicado y admite editar un ejercicio aún en borrador', () => {
  const base = expansionFixture();
  const [fr] = base.languages;
  const [original] = pilotCandidateFixture().content.languages[0].audio;
  const audio = {...original, id: 'clip', expressionId: 'example', lang: 'fr'};
  fr.audio.push(audio);
  fr.expressions[0].audioIds.push(audio.id);
  Object.assign(fr.exercises[0], {kind: 'listening', assessment: 'graded', audioId: audio.id});

  const delivery = structuredClone(fr);
  delivery.audio[0].sha256 = 'e'.repeat(64);
  assert.throws(() => assessLanguageDelivery(base, 'fr', delivery), {code: 'revision'});
  delivery.exercises[0].revision++;
  assert.equal(assessLanguageDelivery(base, 'fr', delivery).cards.published, 1);

  fr.exercises[0].status = 'draft';
  delivery.exercises[0].revision = 1;
  assert.equal(assessLanguageDelivery(base, 'fr', delivery).cards.published, 1);
});

test('la CLI comprueba una entrega externa y su audio sin modificar el árbol base', async (t) => {
  const workspace = await mkdtemp(join(tmpdir(), 'idiom-expansion-'));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const input = join(workspace, 'base');
  const delivery = join(workspace, 'entrega');
  const content = expansionFixture();
  const [fr, ru, de] = content.languages;
  const candidate = pilotCandidateFixture();
  const [asset] = candidate.content.languages[0].audio;
  fr.audio.push({...asset, id: 'tone', expressionId: 'example', lang: 'fr'});
  fr.expressions[0].audioIds.push('tone');
  await writeContentFixture(input, {...content, languages: [ru, de]});
  await writeLanguageFixture(delivery, fr, candidate.media);
  const before = await readFile(join(input, 'manifest.json'), 'utf8');
  const run = (languageId) => spawnSync(process.execPath, ['scripts/content/verify-language.mts', languageId,
    '--delivery', delivery, '--input', input], {encoding: 'utf8'});
  const valid = run('fr');
  assert.equal(valid.status, 0, valid.stderr);
  assert.match(valid.stdout, /Audios verificados en la proyección pública: 1/);
  assert.equal(await readFile(join(input, 'manifest.json'), 'utf8'), before);
  assert.deepEqual((await readdir(join(input, 'languages'))).sort(), ['de', 'ru']);
  assert.match(run('de').stderr, /identidad declarada debe coincidir/);
  await writeFixtureFile(join(delivery, asset.path), 'audio modificado');
  const invalid = run('fr');
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /SHA-256 no coincide/);
});

test('la verificación de publicación aplaza la expansión hasta que P11 forme parte del candidato', async (t) => {
  const input = await mkdtemp(join(tmpdir(), 'idiom-expansion-order-'));
  t.after(() => rm(input, {recursive: true, force: true}));
  const content = expansionFixture();
  const [fr] = content.languages;
  await writeContentFixture(input, {...content, languages: [fr]});
  const run = () => spawnSync(process.execPath, ['scripts/content/verify-publication.mts', '--if-published', '--input', input],
    {encoding: 'utf8'});
  const pending = run();
  assert.equal(pending.status, 1);
  assert.match(pending.stderr, /publicación de fr requiere el piloto P11/);
  const pilot = pilotCandidateFixture();
  await writeLanguageFixture(join(input, 'languages', 'zh-hans'), pilot.content.languages[0], pilot.media);
  const ready = run();
  assert.equal(ready.status, 0, ready.stderr || ready.stdout);
  assert.match(ready.stdout, /Candidato P11 validado/);
});
