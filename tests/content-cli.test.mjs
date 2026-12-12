import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {fixture} from './fixtures/p01.mjs';
import {testWave} from './fixtures/p06.mjs';

const cli = fileURLToPath(new URL('../scripts/content/cli.mts', import.meta.url));

async function contentFixture(testContext, publishedId) {
  const workspace = await mkdtemp(join(tmpdir(), 'idiom-content-'));
  testContext.after(() => rm(workspace, {recursive: true, force: true}));
  const input = join(workspace, 'content');
  const output = join(workspace, 'generated');
  const data = fixture();
  const language = data.languages[0];
  if (publishedId) {
    language.profile.id = publishedId;
    language.cards[0].languageId = publishedId;
    language.expressions[0].languageId = publishedId;
  }
  const root = `languages/${language.profile.id}`;
  async function save(path, value) {
    const file = join(input, path);
    await mkdir(dirname(file), {recursive: true});
    await writeFile(file, typeof value === 'string' || Buffer.isBuffer(value) ? value : JSON.stringify(value));
    return file;
  }
  const frontmatter = (metadata, body = '') => `---\n${JSON.stringify(metadata)}\n---\n${body}`;
  const {definition, ...metadata} = language.cardLocalizations[0];
  await Promise.all([
    save('manifest.json', {schemaVersion: 1, locales: data.locales}),
    save('curriculum/groups.json', data.groups), save('curriculum/concepts.json', data.concepts),
    save(`${root}/profile.json`, language.profile),
    save(`${root}/mappings.json`, [{...language.mappings[0], relation: 'functional', noteKey: 'fixture-note'}]),
    save(`${root}/locales/es/mapping-notes.json`, {'fixture-note': 'Nota sintética'}),
    save(`${root}/sources.json`, language.sources),
    save(`${root}/groups/sample/entry.md`, frontmatter(language.cards[0])),
    save(`${root}/expressions/example.json`, language.expressions[0]),
    save(`${root}/locales/es/cards/entry.md`, frontmatter(metadata, `## Definición\n\n${definition}\n`)),
    save(`${root}/locales/es/expressions/example.json`, language.expressionLocalizations[0]),
  ]);
  function run(command, ...options) {
    return spawnSync(process.execPath, [cli, command, '--input', input, '--output', output, ...options], {encoding: 'utf8'});
  }
  return {input, output, root, language, save, run};
}

test('la CLI valida fuentes, genera y detecta un artefacto desactualizado', async (t) => {
  const {run, output, save, root} = await contentFixture(t);
  assert.equal(run('validate').status, 0);
  assert.equal(run('generate', '--check').status, 1);
  assert.equal(run('generate').status, 0);
  assert.equal(run('generate', '--check').status, 0);
  const manifest = join(output, 'manifest.json');
  const bytes = await readFile(manifest, 'utf8');
  assert.deepEqual(JSON.parse(bytes).routes, []);

  await writeFile(manifest, '{}');
  const mismatch = run('generate', '--check');
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /desactualizada/);
  assert.equal(run('generate').status, 0);
  assert.equal(await readFile(manifest, 'utf8'), bytes);

  await save(`${root}/expressions/extra.json`, '{');
  const invalid = run('generate');
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /JSON inválido/);
  assert.equal(await readFile(manifest, 'utf8'), bytes);
});

test('la CLI comprueba la identidad de archivo y el hash de un recurso local', async (t) => {
  const {run, save, root, language} = await contentFixture(t);
  const bytes = Buffer.from('Fixture de integridad, sin audio real', 'utf8');
  const asset = {id: 'fixture-audio', expressionId: 'example', lang: 'es', textRevision: 1,
    kind: 'recorded', path: 'media/sample.wav', sha256: createHash('sha256').update(bytes).digest('hex'),
    voiceId: 'fixture', license: 'CC0-1.0', sourceIds: ['source'], verified: false};
  await Promise.all([
    save(`${root}/audio.json`, [asset]), save(`${root}/${asset.path}`, bytes),
    save(`${root}/expressions/example.json`, {...language.expressions[0], audioIds: [asset.id]}),
  ]);
  assert.equal(run('validate').status, 0);
  await save(`${root}/${asset.path}`, 'Contenido alterado');
  const altered = run('validate');
  assert.equal(altered.status, 1);
  assert.match(altered.stderr, /SHA-256 no coincide/);

  await save(`${root}/expressions/example.json`, {...language.expressions[0], id: 'different'});
  const mismatch = run('validate');
  assert.equal(mismatch.status, 1);
  assert.match(mismatch.stderr, /identidad declarada/);
});

test('la salida atómica incluye solo los bytes publicados y rechaza alteraciones', async (t) => {
  const {run, save, root, output, language} = await contentFixture(t, 'sample');
  const bytes = testWave();
  const asset = {id: 'tone', expressionId: 'example', lang: 'es', textRevision: 1,
    kind: 'generated', path: 'media/sample.wav', sha256: createHash('sha256').update(bytes).digest('hex'),
    voiceId: 'fixture-tone', license: 'CC0-1.0', sourceIds: ['source'], verified: true};
  await Promise.all([
    save(`${root}/audio.json`, [asset]), save(`${root}/${asset.path}`, bytes),
    save(`${root}/expressions/example.json`, {...language.expressions[0], audioIds: [asset.id]}),
  ]);
  const result = run('generate');
  assert.equal(result.status, 0, result.stderr);
  const path = join(output, `media/sample/${asset.sha256}.wav`);
  assert.deepEqual(await readFile(path), bytes);
  assert.equal(run('generate', '--check').status, 0);
  await writeFile(path, 'alterado');
  assert.equal(run('generate', '--check').status, 1);
  await save(`${root}/audio.json`, [{...asset, verified: false}]);
  assert.equal(run('generate').status, 0);
  await assert.rejects(readFile(path), {code: 'ENOENT'});
});

test('la generación conserva un directorio de salida sin marca de propiedad', async (t) => {
  const {run, output} = await contentFixture(t);
  const unrelated = join(output, 'keep.txt');
  await mkdir(output);
  await writeFile(unrelated, 'conservar');
  const result = run('generate');
  assert.equal(result.status, 1);
  assert.match(result.stderr, /directorio de salida/);
  assert.equal(await readFile(unrelated, 'utf8'), 'conservar');
});

test('la CLI integra ejercicios revisados desde el archivo opcional del idioma', async (t) => {
  const {run, save, root, output, language} = await contentFixture(t, 'sample');
  const exercise = {
    id: 'sample-task', cardId: 'entry', revision: 1, cardRevision: 1,
    expressionRefs: [{id: 'example', revision: 1}], status: 'reviewed',
    kind: 'flashcard', assessment: 'self', locale: 'es', review: language.cards[0].review,
    prompt: 'Consigna sintética.', feedback: 'Feedback sintético.', acceptedAnswers: ['Muestra'], competencyIds: [],
  };
  await save(`${root}/exercises.json`, [exercise]);
  const build = run('generate');
  assert.equal(build.status, 0, build.stderr);
  const es = JSON.parse(await readFile(join(output, 'locales/es.json'), 'utf8'));
  const en = JSON.parse(await readFile(join(output, 'locales/en.json'), 'utf8'));
  assert.deepEqual(es.exercises['sample/entry'].map(({id}) => id), [exercise.id]);
  assert.equal(en.exercises, undefined);
  await save(`${root}/exercises.json`, [{...exercise, revision: 0}]);
  const invalid = run('validate');
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /exercises\.json\[0\]\/revision/);
});

test('la CLI lee registros de estándares opcionales y publica únicamente ediciones con respaldo', async (t) => {
  const {run, save, root, output, language} = await contentFixture(t, 'sample');
  const source = {...language.sources[0], url: 'https://example.org/fixture-standard'};
  const review = language.cards[0].review;
  const edition = {id: 'sample-framework', edition: 'sample-1', title: 'Marco sintético', authority: 'Autoridad sintética',
    sourceIds: [source.id], status: 'verified', review, reuseEvidence: 'Descripción sintética propia',
    levels: ['N1'], scopes: [{level: 'N1', skill: 'reading', unit: 'descriptor',
      denominator: {sourceId: source.id, locator: 'Inventario sintético', count: 1, review}}],
    requirements: [{id: 'sample-item', level: 'N1', skill: 'reading', sourceId: source.id, locator: '1',
      descriptions: {es: 'Descripción sintética'}, verification: 'mapped', cardIds: ['entry'], exerciseIds: []}],
  };
  await save(`${root}/sources.json`, [source]);
  await save(`${root}/standards.json`, {version: 1, editions: [edition, {...edition, edition: 'sample-draft', status: 'draft'}]});
  const generated = run('generate');
  assert.equal(generated.status, 0, generated.stderr);
  const manifest = JSON.parse(await readFile(join(output, 'manifest.json'), 'utf8'));
  assert.deepEqual(manifest.standards.sample.map(({edition}) => edition), ['sample-1']);
  await save(`${root}/sources.json`, language.sources);
  const invalid = run('validate');
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /faltan fuentes enlazadas/);
});
