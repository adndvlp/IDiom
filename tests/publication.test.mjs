import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {assessPilot} from '../scripts/content/publication.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {pilotCandidateFixture} from './fixtures/p11.mjs';
import {writeContentFixture, writeFixtureFile, writeLanguageFixture} from './fixtures/content-files.mjs';

const candidate = () => pilotCandidateFixture().content;

test('el piloto distingue borrador, candidato verificable y estándares pendientes', () => {
  const content = candidate();
  const report = assessPilot(content, compileContent(content));
  assert.equal(report.status, 'ready');
  assert.equal(report.cards, 1);
  assert.equal(report.audioSamples, 3);
  assert.equal(report.standards, 'pending');
  assert.deepEqual(report.issues, []);
  const [language] = content.languages;
  language.profile.status = 'draft';
  language.cards[0].status = 'draft';
  delete language.publication;
  const draft = assessPilot(content, compileContent(content));
  assert.equal(draft.status, 'pending');
  assert.equal(draft.cards, 0);
  assert.ok(draft.issues.some(({code}) => code === 'profile'));
  assert.ok(!draft.issues.some(({code}) => code === 'audio'));
});

test('el piloto se publica sin grabaciones porque la voz del dispositivo lee las fichas', () => {
  const content = candidate();
  const [language] = content.languages;
  delete language.publication;
  language.audio = [];
  for (const expression of language.expressions) expression.audioIds = [];
  const report = assessPilot(content, compileContent(content));
  assert.deepEqual(report.issues, []);
  assert.equal(report.status, 'ready');
  assert.equal(report.audioSamples, 0);
});

test('el contrato general conserva fallback pero el piloto exige revisión y fichas directas en ambos locales', () => {
  const content = candidate();
  const [language] = content.languages;
  language.expressionLocalizations = language.expressionLocalizations.filter(({locale, expressionId}) =>
    locale !== 'en' || expressionId !== 'sample-phrase');
  const files = compileContent(content);
  const en = JSON.parse(files.get('manifest.json')).routes.find(({locale}) => locale === 'en');
  assert.equal(en.kind, 'fallback');
  const report = assessPilot(content, files);
  assert.equal(report.status, 'blocked');
  assert.deepEqual(report.issues.filter(({code}) => code === 'locale').map(({cardId, locale}) => [cardId, locale]), [['entry', 'en']]);
});

test('si la entrega incluye grabaciones, la verificación detecta muestras sin revisión, ausentes o con un ejemplo ajeno', () => {
  for (const mutate of [
    (language) => {language.audio.find(({id}) => id === 'sample-b').verified = false;},
    (language) => {language.publication.audioSamples.phrase.audioId = 'sample-a';},
    (language) => {language.publication.audioSamples.expression = 'sample-phrase';},
    (language) => {language.publication.audioSamples.contrast = ['missing'];},
  ]) {
    const content = candidate();
    mutate(content.languages[0]);
    const report = assessPilot(content, compileContent(content));
    assert.equal(report.status, 'blocked');
    assert.ok(report.issues.some(({code}) => code === 'audio'));
  }
});

test('una ruta que falta o un índice sin ficha bloquea la proyección del candidato', () => {
  const content = candidate();
  const files = compileContent(content);
  files.set('search/en.json', '[]');
  let report = assessPilot(content, files);
  assert.ok(report.issues.some(({code, locale}) => code === 'artifact' && locale === 'en'));
  const manifest = JSON.parse(files.get('manifest.json'));
  manifest.routes = manifest.routes.filter(({locale}) => locale !== 'es');
  files.set('manifest.json', JSON.stringify(manifest));
  report = assessPilot(content, files);
  assert.ok(report.issues.some(({code, locale}) => code === 'artifact' && locale === 'es'));
});

test('la CLI admite un candidato aislado, comprueba los bytes y distingue el borrador en CI', async (t) => {
  const input = await mkdtemp(join(tmpdir(), 'idiom-pilot-'));
  t.after(() => rm(input, {recursive: true, force: true}));
  const {content, media} = pilotCandidateFixture();
  const [language] = content.languages;
  const root = 'languages/zh-hans';
  const save = (path, value) => writeFixtureFile(join(input, path), value);
  const run = (...args) => spawnSync(process.execPath, ['scripts/content/verify-publication.mts', '--input', input, ...args], {encoding: 'utf8'});
  await writeContentFixture(input, {...content, languages: []});
  await writeLanguageFixture(join(input, root), language, media);
  const ready = run();
  assert.equal(ready.status, 0, ready.stderr || ready.stdout);
  assert.match(ready.stdout, /Fichas bilingües: 1\. Archivos de muestra: 3/);
  assert.match(ready.stdout, /Registro de estándar pendiente/);
  const [sample] = language.audio;
  await save(`${root}/${sample.path}`, 'modified bytes');
  const corrupt = run('--if-published');
  assert.equal(corrupt.status, 1);
  assert.match(corrupt.stderr, /SHA-256 no coincide/);
  await save(`${root}/${sample.path}`, media.get(sample.path));
  await save(`${root}/publication.json`, {...language.publication, audioSamples: {expression: sample.id}});
  const wrongContract = run();
  assert.equal(wrongContract.status, 1);
  assert.match(wrongContract.stderr, /publication\.json/);
  await save(`${root}/publication.json`, language.publication);
  language.profile.status = 'draft';
  for (const card of language.cards) card.status = 'draft';
  await writeLanguageFixture(join(input, root), language, media);
  assert.equal(run().status, 1);
  const pending = run('--if-published');
  assert.equal(pending.status, 0, pending.stderr);
  assert.match(pending.stdout, /pendiente de entrega editorial/);
});

test('la CLI verifica la carpeta de entrega del piloto contra el contenido base', async (t) => {
  const workspace = await mkdtemp(join(tmpdir(), 'idiom-pilot-delivery-'));
  t.after(() => rm(workspace, {recursive: true, force: true}));
  const input = join(workspace, 'content');
  const directory = join(workspace, 'entrega');
  const {content, media} = pilotCandidateFixture();
  const [language] = content.languages;
  const profile = join(input, 'languages/zh-hans/profile.json');
  await writeContentFixture(input, {...content, languages: []});
  await writeFixtureFile(profile, {...language.profile, status: 'draft', groupOrder: []});
  const baseProfile = await readFile(profile, 'utf8');
  await writeLanguageFixture(directory, language, media);
  const run = () => spawnSync(process.execPath,
    ['scripts/content/verify-publication.mts', '--input', input, '--delivery', directory], {encoding: 'utf8'});

  const ready = run();
  assert.equal(ready.status, 0, ready.stderr || ready.stdout);
  assert.match(ready.stdout, /Fichas bilingües: 1\. Archivos de muestra: 3/);

  const audio = join(directory, language.audio[0].path);
  await writeFixtureFile(audio, 'modified delivery bytes');
  const corrupt = run();
  assert.equal(corrupt.status, 1);
  assert.ok(corrupt.stderr.includes(audio));
  assert.match(corrupt.stderr, /SHA-256 no coincide/);
  assert.equal(await readFile(profile, 'utf8'), baseProfile);
});
