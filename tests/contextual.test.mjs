import assert from 'node:assert/strict';
import {test} from 'node:test';
import {matchCorpus, mergeCorpus} from '../src/domain/contextual/lookup.mts';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {contextualFixture} from './fixtures/p07.mjs';
import {courseFixture} from './fixtures/p16.mjs';

const makeEntry = (id, text, translation, readings = [], terms = []) => ({
  key: `fixture-zh/${id}`,
  expression: {text, readings, segments: [{id: 'source', kind: 'word', text}]},
  localization: translation ? {locale: 'es', naturalTranslation: translation, glosses: []} : undefined,
  terms,
});

test('la búsqueda contextual mantiene los sentidos exactos y conserva la escritura y los tonos', () => {
  const entries = [makeEntry('a', '你好', 'Muestra A', [{value: 'nǐ hǎo'}]), makeEntry('b', '你好', 'Muestra B'),
    makeEntry('c', '你好。', 'Muestra C', [{value: 'parcial', segmentIds: ['otro']}])];
  assert.deepEqual(matchCorpus(entries, '你好', 'original').map(({entry}) => entry.key), ['fixture-zh/a', 'fixture-zh/b']);
  assert.deepEqual(matchCorpus(entries, 'ni hao', 'original'), []);
  assert.deepEqual(matchCorpus(entries, 'parcial', 'original'), []);
  assert.equal(matchCorpus(entries, 'nǐ hǎo'.normalize('NFD'), 'original')[0].via, 'reading');
  assert.deepEqual(matchCorpus(entries, '你好。 extra', 'original'), []);
});

test('la dirección hacia el original distingue términos de ficha y traducciones sin invertir glosas', () => {
  const a = makeEntry('a', '甲', 'Muestra A', [], ['Muestra B']);
  a.localization.glosses = [{text: 'glosa de prueba', segmentIds: ['source'], kind: 'meaning'}];
  const b = makeEntry('b', '乙', 'Muestra B');
  assert.deepEqual(matchCorpus([a, b], 'muestra b', 'explanation').map(({entry, via}) => [entry.key, via]),
    [['fixture-zh/b', 'translation'], ['fixture-zh/a', 'term']]);
  assert.deepEqual(matchCorpus([a, b], 'glosa de prueba', 'explanation'), []);
  assert.deepEqual(matchCorpus([a, b], '<script>prueba</script>', 'original'), []);
});

test('cada partición conserva referencias revisadas, ejemplos y destinos de fallback', () => {
  const {content} = contextualFixture();
  const files = compileContent(content, {includeFixtures: true});
  const es = buildNavigation(files, 'es', '/IDiom/');
  const en = buildNavigation(files, 'en', '/IDiom/en/');
  const asset = 'navigation/contextual/fixture-zh.json';
  const index = (navigation) => JSON.parse(navigation.assets.get(asset));
  const results = matchCorpus(index(es), '你好', 'original');
  assert.equal(results.length, 2);
  const main = results.find(({entry}) => entry.key === 'fixture-zh/example').entry;
  assert.equal(main.references.length, 3);
  assert.ok(main.references.every(({path, revision}) => revision === 1 && !path.includes('/draft/')));
  const example = matchCorpus(index(es), '甲', 'original')[0].entry;
  assert.match(example.references[0].path, /\/render\/#expression-example-only$/);
  assert.equal(example.examples[0].title, 'Ejemplo de prueba');
  assert.match(example.examples[0].path, /\/render\/#expression-form$/);
  const unavailable = matchCorpus(index(en), '天', 'original')[0].entry;
  assert.equal(unavailable.localization, undefined);
  assert.deepEqual(unavailable.alternatives, [{locale: 'es', path: '/IDiom/apuntes/fixture-zh/sample/context-es/#expression-context-es'}]);
  assert.deepEqual(matchCorpus(index(en), 'Original de prueba', 'explanation'), []);
  const production = buildNavigation(compileContent(content), 'es', '/');
  assert.equal(production.assets.has(asset), false);
});

test('un idioma con curso reparte el corpus por nivel y las particiones se reúnen por expresión', () => {
  const {content} = contextualFixture();
  content.languages.push(courseFixture());
  const {assets, global, routes} = buildNavigation(compileContent(content, {includeFixtures: true}), 'es', '/IDiom/');
  const corpus = (id) => global.languages.find((language) => language.id === id).corpus;
  assert.deepEqual(corpus('fixture-course'), ['fixture-course/one', 'fixture-course/one-b']);
  assert.deepEqual(corpus('fixture-zh'), ['fixture-zh']);
  assert.equal(assets.has('navigation/contextual/fixture-course.json'), false);
  const [first, second] = corpus('fixture-course').map((id) => JSON.parse(assets.get(`navigation/contextual/${id}.json`)));
  const levels = (entries) => new Set(entries.flatMap(({references}) => references.map(({path}) => path.split('/')[4])));
  assert.deepEqual([...levels(first)], ['greetings', 'names']);
  assert.deepEqual([...levels(second)], ['family']);

  const shard = (path) => routes.find((route) => route.path === path).contextual.shard;
  assert.equal(shard('/IDiom/apuntes/fixture-course/names/ask-name/'), 'fixture-course/one');
  assert.equal(shard('/IDiom/apuntes/fixture-course/family/whose/'), 'fixture-course/one-b');
  assert.equal(shard('/IDiom/apuntes/fixture-zh/sample/render/'), 'fixture-zh');

  const hello = (entries) => matchCorpus(entries, '你好！', 'original')[0].entry;
  const whole = mergeCorpus([first, second]);
  assert.equal(new Set(whole.map(({key}) => key)).size, whole.length);
  assert.deepEqual(hello(whole).references, [...hello(first).references, ...hello(second).references]);
  assert.deepEqual(hello(whole).examples, [...hello(first).examples, ...hello(second).examples]);
  assert.equal(matchCorpus(whole, '妈妈好！', 'original').length, 1);
  assert.deepEqual(mergeCorpus([first]), first);
});
