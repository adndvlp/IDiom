import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {searchCards} from '../src/domain/navigation/search.mts';
import {applyLibraryChange, parseLibraryExport} from '../src/storage/library-data.mts';
import {fixture} from './fixtures/p01.mjs';
import {compileContent} from '../src/domain/content/generate.mts';

test('las rutas compartidas conservan el prefijo de proyecto y locale y agrupan una sola identidad', () => {
  const content = fixture();
  content.languages[0].cards[0].previousGroupIds = ['previous'];
  const data = buildNavigation(compileContent(content, {includeFixtures: true}), 'en', '/IDiom/en/');
  const group = data.routes.find(({kind}) => kind === 'group');
  assert.equal(group.path, '/IDiom/en/apuntes/fixture-test/sample/');
  assert.deepEqual(group.language.groups[0].cards.map(({key}) => key), ['fixture-test/entry']);
  const card = data.routes.find(({kind}) => kind === 'fallback');
  assert.equal(card.path, '/IDiom/en/apuntes/fixture-test/sample/entry/');
  assert.equal(card.alternates[0].path, '/IDiom/apuntes/fixture-test/sample/entry/');
  assert.equal(data.routes.find(({kind}) => kind === 'redirect').to, card.path);
});

const entry = (key, lang, title, terms, aliases = []) => ({
  key, title, terms, aliases, languageId: lang, language: lang, group: 'Prueba', path: '/apuntes/' + key + '/',
});
const entries = [
  entry('fixture-zh/a', 'fixture-zh', 'Prueba A', ['你好', 'nǐ hǎo']),
  entry('fixture-zh/b', 'fixture-zh', 'Prueba B', ['您好吗', 'ní hǎo'], ['muestra fuerte']),
  entry('fixture-ru/c', 'fixture-ru', 'Prueba C', ['Привет']),
];
test('la búsqueda distingue coincidencia exacta, diacríticos, prefijos, aproximación y escritura', () => {
  assert.equal(searchCards(entries, 'nǐ hǎo')[0].key, 'fixture-zh/a');
  assert.equal(searchCards(entries, 'ni hao').length, 2);
  assert.equal(searchCards(entries, '你好')[0].key, 'fixture-zh/a');
  assert.equal(searchCards(entries, '你好', 'fixture-ru').length, 0);
  assert.equal(searchCards(entries, 'прив')[0].key, 'fixture-ru/c');
  assert.equal(searchCards(entries, 'превет')[0].key, 'fixture-ru/c');
  assert.equal(searchCards([...entries, entries[1]], 'muestra fuerte').length, 1);
});

test('la biblioteca fusiona favoritos y visitas por clave y valida importaciones antes de aplicarlas', () => {
  const key = 'fixture-zh/a';
  const entries = applyLibraryChange([], {kind: 'visit', key, at: 12});
  const starred = applyLibraryChange(entries, {kind: 'toggle', key});
  const merged = applyLibraryChange(starred, {kind: 'import', entries: [{key, favorite: false, visitedAt: 4}]});
  assert.deepEqual(merged, [{key, favorite: true, visitedAt: 12}]);
  assert.deepEqual(applyLibraryChange(merged, {kind: 'reset', section: 'recents'}), [{key, favorite: true, visitedAt: 0}]);
  assert.throws(() => parseLibraryExport('{"version":1,"entries":[{"key":"../x"}]}'));
});


test('la segmentación multiescritura tiene fallback cuando falta Intl.Segmenter', () => {
  const descriptor = Object.getOwnPropertyDescriptor(Intl, 'Segmenter');
  try {
    Object.defineProperty(Intl, 'Segmenter', {value: undefined, configurable: true});
    const rows = [entry('fixture-zh/a', 'fixture-zh', 'Muestra', ['您好！请坐。']),
      entry('fixture-zh/b', 'fixture-zh', 'Otra prueba', ['您好吗'])];
    assert.deepEqual(searchCards(rows, '您好 请坐').map(({key}) => key), ['fixture-zh/a']);
  } finally {
    if (descriptor) Object.defineProperty(Intl, 'Segmenter', descriptor);
  }
});
