import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {parseCard, parseCardLocalization} from '../scripts/content/input.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {validateContent} from '../src/domain/content/validate.mts';
import {segmentCategory, segmentRuns} from '../src/domain/reading/annotations.mts';
import {alignExpression} from '../src/domain/reading/alignment.mts';
import {readingFixture} from './fixtures/p05.mjs';

test('las referencias solapadas o discontinuas conservan el orden de los segmentos', () => {
  const expression = readingFixture().languages[0].expressions.find(({id}) => id === 'annotated');
  const {segments, text} = expression;
  assert.equal(segments.map((segment) => segment.text).join(''), text);
  assert.deepEqual(segmentRuns(segments, ['second', 'first']), ['你好']);
  assert.deepEqual(segmentRuns(segments, ['number', 'first']), ['你', '12']);
  assert.deepEqual(segmentRuns(segments, []), []);
  assert.deepEqual(segments.map(segmentCategory), ['pronoun', 'unknown', undefined, undefined, undefined, undefined]);
});

const layout = ({groups, rows, reading}) => ({rows, reading, groups: groups.map(({cells}) =>
  cells.map(({row, column, span, text, tone}) => `${row}:${column}+${span}:${text}:${tone ?? '-'}`))});

test('cada segmento forma una columna con su lectura y su glosa y un color propio, y la puntuación sigue a su palabra', () => {
  const expression = {segments: [{id: 's1', text: '你', kind: 'word'}, {id: 's2', text: '好', kind: 'word'},
    {id: 's3', text: '！', kind: 'punctuation'}], readings: [{system: 'pinyin', value: 'nǐ hǎo'},
    {system: 'pinyin', value: 'nǐ', segmentIds: ['s1']}, {system: 'pinyin', value: 'hǎo', segmentIds: ['s2']}]};
  const glosses = [{segmentIds: ['s1'], text: 'tú', kind: 'meaning'}, {segmentIds: ['s2'], text: 'bien', kind: 'meaning'},
    {segmentIds: [], text: 'Sin verbo', kind: 'implicit'}];
  assert.deepEqual(layout(alignExpression(expression, glosses)), {rows: {readings: 1, glosses: 1}, reading: undefined, groups: [
    ['0:0+1:你:0', '1:0+1:nǐ:0', '2:0+1:tú:0'], ['0:1+1:好:1', '1:1+1:hǎo:1', '2:1+1:bien:1', '0:2+1:！:-']]});
});

test('las glosas compartidas unen columnas y color, y la lectura completa queda aparte si no hay lecturas por segmento', () => {
  const expression = readingFixture().languages[0].expressions.find(({id}) => id === 'annotated');
  const glosses = readingFixture().languages[0].expressionLocalizations.find(({expressionId, locale}) =>
    expressionId === 'annotated' && locale === 'es').glosses;
  assert.deepEqual(layout(alignExpression(expression, glosses)), {rows: {readings: 1, glosses: 2}, reading: undefined, groups: [
    ['0:0+1:你:0', '1:0+2:nǐ hǎo:0', '2:0+2:Glosa conjunta:0', '3:0+1:Glosa discontinua:0', '0:1+1:好:0', '3:1+1:Glosa compartida:0',
      '0:2+1:，:-'], ['0:3+1:12:0', '0:4+1:。:-']]});
  const plain = {segments: [{id: 'a', text: 'Bonjour', kind: 'word'}, {id: 'b', text: ' ', kind: 'space'},
    {id: 'c', text: 'Marie', kind: 'word'}], readings: [{system: 'ipa', value: 'bɔ̃ʒuʁ maʁi'}]};
  assert.deepEqual(layout(alignExpression(plain, [])), {rows: {readings: 0, glosses: 0}, reading: 'bɔ̃ʒuʁ maʁi',
    groups: [['0:0+1:Bonjour:0'], ['0:1+1:Marie:1']]});
  const quoted = {segments: [{id: 'a', text: 'Oui', kind: 'word'}, {id: 'b', text: ' ', kind: 'space'},
    {id: 'c', text: '«', kind: 'punctuation'}, {id: 'd', text: 'non', kind: 'word'}, {id: 'e', text: '»', kind: 'punctuation'}], readings: []};
  assert.deepEqual(layout(alignExpression(quoted, [])).groups, [['0:0+1:Oui:0'], ['0:1+1:«:-', '0:2+1:non:1', '0:3+1:»:-']]);
});

test('una glosa que solo repite la traducción no se muestra', () => {
  const word = {segments: [{id: 's1', text: '妈', kind: 'word'}], readings: [{system: 'pinyin', value: 'mā', segmentIds: ['s1']}]};
  const gloss = [{segmentIds: ['s1'], text: 'mamá', kind: 'meaning'}];
  assert.deepEqual(layout(alignExpression(word, gloss, 'Mamá.')), {rows: {readings: 1, glosses: 0}, reading: undefined,
    groups: [['0:0+1:妈:0', '1:0+1:mā:0']]});
  assert.equal(layout(alignExpression(word, gloss, 'Mi mamá')).rows.glosses, 1);
});

test('el paradigma opcional se lee desde el frontmatter de las fichas y sus localizaciones', () => {
  const [language] = readingFixture().languages;
  const card = language.cards.find(({id}) => id === 'render');
  const {definition, remember, notes, ...localization} = language.cardLocalizations.find(({cardId}) => cardId === 'render');
  assert.deepEqual(parseCard(`---\n${JSON.stringify(card)}\n---\n`, 'fixture').paradigm, card.paradigm);
  assert.deepEqual(parseCardLocalization(`---\n${JSON.stringify(localization)}\n---\n## Definición\n${definition}\n`, 'fixture').paradigm,
    localization.paradigm);
});

test('rechaza matrices con filas duplicadas, dimensiones inválidas, expresiones ajenas o etiquetas incompletas', () => {
  const invalid = [
    (table) => table.rows.push({...table.rows[0]}),
    (table) => table.rows[0].cells.pop(),
    (table) => {table.rows[0].cells[0] = 'example-only';},
    (_table, language) => {delete language.cardLocalizations.find(({cardId, locale}) => cardId === 'render' && locale === 'en').paradigm;},
  ];
  for (const change of invalid) {
    const content = readingFixture();
    const [language] = content.languages;
    change(language.cards.find(({id}) => id === 'render').paradigm, language);
    assert.throws(() => validateContent(content), /paradigm|etiquetas localizadas/);
  }
});

test('el render integra únicamente registros vigentes del locale y reutiliza expresiones por ID', () => {
  const files = compileContent(readingFixture(), {includeFixtures: true});
  const page = (locale, base) => buildNavigation(files, locale, base).routes.find((route) => route.card?.key === 'fixture-zh/render');
  const es = page('es', '/IDiom/');
  const en = page('en', '/IDiom/en/');
  assert.deepEqual(es.expressions, en.expressions);
  assert.deepEqual(Object.keys(es.expressions).sort(), ['annotated', 'example-only', 'form']);
  assert.deepEqual(es.examples[0].expressionIds, ['form', 'example-only']);
  assert.equal(es.sources.length, 1);
  assert.equal(es.examples[0].title, 'Ejemplo de prueba');
  assert.equal(en.examples[0].title, 'Test example');
  assert.equal(es.paradigm.labels.caption, 'Paradigma de prueba');
  assert.equal(en.paradigm.labels.caption, 'Test paradigm');
  assert.deepEqual(es.paradigm.structure, en.paradigm.structure);
  assert.equal(en.references['fixture-zh/entry'].path, '/IDiom/en/apuntes/fixture-zh/sample/entry/');
  const production = compileContent(readingFixture());
  assert.doesNotMatch(production.get('manifest.json'), /fixture-(?:ar|zh|ru)/);
});
