import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import test from 'node:test';
import {assessPilot} from '../scripts/content/publication.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {pilotCandidateFixture} from './fixtures/p11.mjs';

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
  assert.ok(draft.issues.some(({code}) => code === 'audio'));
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

test('la verificación detecta muestras ausentes, sin revisión o con un ejemplo ajeno', () => {
  for (const mutate of [
    (language) => delete language.publication,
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
  async function save(path, value) {
    const file = join(input, path);
    await mkdir(dirname(file), {recursive: true});
    await writeFile(file, Buffer.isBuffer(value) || typeof value === 'string' ? value : JSON.stringify(value));
  }
  const md = (header, body = '') => `---\n${JSON.stringify(header)}\n---\n${body}`;
  const run = (...args) => spawnSync(process.execPath, ['scripts/content/verify-publication.mts', '--input', input, ...args], {encoding: 'utf8'});
  await Promise.all([
    save('manifest.json', {schemaVersion: 1, locales: content.locales}),
    save('curriculum/groups.json', content.groups),
    save('curriculum/concepts.json', content.concepts),
    save(`${root}/profile.json`, language.profile),
    save(`${root}/sources.json`, language.sources),
    save(`${root}/audio.json`, language.audio),
    save(`${root}/publication.json`, language.publication),
    ...language.cards.map((card) => save(`${root}/groups/${card.groupId}/${card.id}.md`, md(card))),
    ...language.expressions.map((entry) => save(`${root}/expressions/${entry.id}.json`, entry)),
    ...language.examples.map((example) => save(`${root}/examples/${example.id}.json`, example)),
    ...language.cardLocalizations.map(({definition, ...header}) =>
      save(`${root}/locales/${header.locale}/cards/${header.cardId}.md`, md(header,
        `## ${header.locale === 'es' ? 'Definición' : 'Definition'}\n\n${definition}`))),
    ...language.expressionLocalizations.map((entry) =>
      save(`${root}/locales/${entry.locale}/expressions/${entry.expressionId}.json`, entry)),
    ...Array.from(media, ([path, bytes]) => save(`${root}/${path}`, bytes)),
  ]);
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
  await save(`${root}/profile.json`, {...language.profile, status: 'draft'});
  await Promise.all(language.cards.map((card) => save(`${root}/groups/${card.groupId}/${card.id}.md`, md({...card, status: 'draft'}))));
  assert.equal(run().status, 1);
  const pending = run('--if-published');
  assert.equal(pending.status, 0, pending.stderr);
  assert.match(pending.stdout, /pendiente de entrega editorial/);
});
