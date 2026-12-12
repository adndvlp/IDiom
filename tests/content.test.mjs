import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fixture} from './fixtures/p01.mjs';
import {validateContent} from '../src/domain/content/validate.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {parseMarkdown} from '../src/domain/content/markdown.mts';
import {parseCardLocalization} from '../scripts/content/input.mts';

for (const [name, code, mutate] of [
  ['ID repetido en grupos distintos', 'duplicate', (data) => {
    const language = data.languages[0];
    language.cards.push({...language.cards[0], groupId: 'otro'});
  }],
  ['referencia no resuelta', 'reference', (data) => data.languages[0].cards[0].expressionIds.push('ausente')],
  ['ciclo de conceptos', 'cycle', (data) => data.concepts[0].prerequisites.push('sample/sample')],
  ['ciclo de fichas', 'cycle', (data) => data.languages[0].cards[0].prerequisites.push('entry')],
  ['segmento truncado', 'segments', (data) => data.languages[0].expressions[0].segments.pop()],
  ['glosa fuera de la expresión', 'reference', (data) => data.languages[0].expressionLocalizations[0].glosses[0].segmentIds.push('ausente')],
  ['traducción revisada obsoleta', 'revision', (data) => { data.languages[0].expressions[0].revision = 2; }],
  ['original sin NFC', 'unicode', (data) => { data.languages[0].expressions[0].text = 'A\u0301 ·'; }],
  ['recurso sin licencia', 'schema', (data) => data.languages[0].audio.push({
    id: 'audio', expressionId: 'example', lang: 'es', textRevision: 1, kind: 'recorded',
    path: 'media/sample.wav', sha256: 'a'.repeat(64), voiceId: 'fixture', sourceIds: ['source'], verified: true,
  })],
  ['subtag regional desconocido', 'locale', (data) => { data.languages[0].profile.voiceLocales = ['es-XX']; }],
  ['idioma publicado con solo borradores', 'publication', (data) => { data.languages[0].cards[0].status = 'draft'; }],
  ['publicación sin localización vigente', 'publication', (data) => {
    data.languages[0].cardLocalizations[0].status = 'draft';
  }],
]) {
  test(name, () => {
    const content = fixture();
    mutate(content);
    assert.throws(() => validateContent(content), {code});
  });
}

test('la publicación excluye fixtures y la compilación de prueba conserva originales y fallback', () => {
  const content = fixture();
  const production = compileContent(content);
  const preview = compileContent(content, {includeFixtures: true});
  assert.equal(JSON.parse(production.get('manifest.json')).routes.length, 0);
  assert.equal(JSON.parse(preview.get('originals.json')).expressions['fixture-test/example'].text, 'Á ·');
  const routes = JSON.parse(preview.get('manifest.json')).routes;
  assert.ok(routes.some(({locale, kind}) => locale === 'es' && kind === 'card'));
  assert.ok(routes.some(({locale, kind}) => locale === 'en' && kind === 'fallback'));
  assert.equal([...preview.keys()].filter((path) => path.endsWith('.mdx')).length, 1);
});

test('la misma entrada genera los mismos bytes aunque cambie el orden de registros', () => {
  const first = fixture();
  const second = structuredClone(first);
  for (const data of [first, second]) {
    data.languages[0].sources.push({...data.languages[0].sources[0], id: 'extra'});
    data.languages[0].cards[0].sourceIds.push('extra');
  }
  second.languages[0].sources.reverse();
  assert.deepEqual(compileContent(first, {includeFixtures: true}), compileContent(second, {includeFixtures: true}));
});

test('HTML y sintaxis MDX permanecen texto y los enlaces requieren un destino permitido', () => {
  const ast = parseMarkdown('Texto <b>literal</b> y {identificador}.', 'fixture');
  assert.equal(ast[0].children[1].value, '<b>');
  assert.ok(JSON.stringify(ast).includes('{identificador}'));
  assert.throws(() => parseMarkdown('[archivo](file:///local)', 'fixture'), {code: 'url'});
  assert.throws(() => parseMarkdown('![imagen](https://example.org/a.png)', 'fixture'), {code: 'markdown'});
});

test('el frontmatter y las secciones localizadas respetan bloques de código y revisión', () => {
  const input = [
    '---', 'cardId: entry', 'locale: en', 'title: Sample', 'status: draft', 'sourceRevision: 1',
    'searchTerms: [sample, example]', '---', '', '## Definition', 'Text.', '',
    '```text', '## Note', '```', '', '## Note', 'A note.',
  ].join('\n');
  const entry = parseCardLocalization(input, 'fixture.md');
  assert.match(entry.definition, /```text\n## Note\n```/);
  assert.deepEqual(entry.notes, ['A note.']);
  assert.equal(entry.sourceRevision, 1);
});

test('un traslado conserva la clave y un retiro conserva la ruta hacia su reemplazo', () => {
  const data = fixture();
  const language = data.languages[0];
  const current = language.cards[0];
  current.previousGroupIds = ['former'];
  language.cards.push({...current, id: 'old', status: 'retired', previousGroupIds: [], replacedBy: current.id});
  const output = compileContent(data, {includeFixtures: true});
  const routes = JSON.parse(output.get('manifest.json')).routes;
  const moved = routes.find(({path}) => path === '/apuntes/fixture-test/former/entry/');
  const retired = routes.find(({path}) => path === '/apuntes/fixture-test/sample/old/');
  assert.equal(moved.cardKey, 'fixture-test/entry');
  assert.equal(moved.to, '/apuntes/fixture-test/sample/entry/');
  assert.equal(retired.to, moved.to);
  assert.equal(JSON.parse(output.get('originals.json')).cards['fixture-test/old'], undefined);
});

test('un borrador queda fuera de rutas, corpus y búsqueda', () => {
  const data = fixture();
  const language = data.languages[0];
  language.cards.push({...language.cards[0], id: 'draft-entry', kind: 'expression', status: 'draft', expressionIds: ['draft-text']});
  language.expressions.push({...language.expressions[0], id: 'draft-text', text: 'Draft',
    segments: [{id: 'a', text: 'Draft', kind: 'word'}]});
  const artifacts = compileContent(data, {includeFixtures: true});
  assert.doesNotMatch([...artifacts.values()].join('\n'), /draft-entry|draft-text|Draft/);
  language.cardLocalizations[0].definition = '[Borrador](card:fixture-test/draft-entry)';
  assert.throws(() => validateContent(data), {code: 'publication'});
});
