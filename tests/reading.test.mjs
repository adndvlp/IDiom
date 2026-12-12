import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {parseCard, parseCardLocalization} from '../scripts/content/input.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {validateContent} from '../src/domain/content/validate.mts';
import {segmentCategory, segmentRuns} from '../src/domain/reading/annotations.mts';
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
