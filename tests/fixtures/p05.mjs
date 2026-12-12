import {fixture} from './p01.mjs';
import {navigationFixture} from './p03.mjs';

export function readingFixture() {
  const data = navigationFixture();
  const [zh] = data.languages;
  const template = zh.cards[0];
  const source = zh.expressions[0];
  const expression = (id, segments, readings = []) => ({...source, id, segments, readings,
    text: segments.map(({text}) => text).join('')});
  zh.cards.push({...template, id: 'render', kind: 'paradigm', previousGroupIds: [], expressionIds: ['annotated', 'form'],
    exampleIds: ['example'], paradigm: {columnIds: ['a', 'b', 'c', 'd'],
      rows: [{id: 'row', cells: ['annotated', 'form', null, 'form']}]}});
  zh.expressions.push(
    expression('annotated', [
      {id: 'first', text: '你', kind: 'word', pos: 'pronoun', features: {fixture: '1'}},
      {id: 'second', text: '好', kind: 'word', pos: 'fixture-category'},
      {id: 'comma', text: '，', kind: 'punctuation', pos: 'noun'},
      {id: 'space', text: ' ', kind: 'space'},
      {id: 'number', text: '12', kind: 'other'},
      {id: 'period', text: '。', kind: 'punctuation'},
    ], [{system: 'pinyin', value: 'nǐ hǎo', segmentIds: ['first', 'second']}]),
    expression('form', [{id: 'form', text: '乙'.repeat(8), kind: 'word', pos: 'noun'}]),
    expression('example-only', [{id: 'sample', text: '甲', kind: 'word', pos: 'noun'}]),
  );
  zh.examples.push({id: 'example', expressionIds: ['form', 'example-only'], prerequisiteIds: ['entry'], sourceIds: ['source']});
  for (const locale of data.locales) {
    const es = locale === 'es';
    const card = zh.cardLocalizations.find((entry) => entry.locale === locale);
    const localized = zh.expressionLocalizations.find((entry) => entry.locale === locale);
    zh.cardLocalizations.push({...card, cardId: 'render', title: es ? 'Render de prueba' : 'Test rendering', aliases: [],
      remember: es ? 'Recordatorio de prueba.' : 'Test reminder.', notes: [es ? 'Nota de prueba.' : 'Test note.'],
      paradigm: {caption: es ? 'Paradigma de prueba' : 'Test paradigm', rowHeading: es ? 'Forma' : 'Form',
        columns: Object.fromEntries(['a', 'b', 'c', 'd'].map((column) => [column, `${es ? 'Variante' : 'Variant'} ${column.toUpperCase()}`])),
        rows: {row: es ? 'Fila de prueba' : 'Test row'}}});
    zh.expressionLocalizations.push({...localized, expressionId: 'annotated', naturalTranslation: es ? 'Traducción de prueba' : 'Test translation',
      glosses: [
        {segmentIds: ['second', 'first'], text: es ? 'Glosa conjunta' : 'Combined gloss', kind: 'meaning'},
        {segmentIds: ['second'], text: es ? 'Glosa compartida' : 'Shared gloss', kind: 'function'},
        {segmentIds: ['first', 'number'], text: es ? 'Glosa discontinua' : 'Discontinuous gloss', kind: 'meaning'},
        {segmentIds: [], text: es ? 'Glosa implícita' : 'Implicit gloss', kind: 'implicit'},
      ], learnerReadings: [{segmentIds: ['first'], text: es ? 'Ayuda de prueba' : 'Test reading help'}]},
    ...['form', 'example-only'].map((expressionId) => ({...localized, expressionId,
      naturalTranslation: es ? 'Forma de prueba' : 'Test form'})));
    zh.exampleLocalizations.push({exampleId: 'example', locale, title: es ? 'Ejemplo de prueba' : 'Test example',
      explanation: es ? '[Consultar](card:fixture-zh/entry).' : '[Read](card:fixture-zh/entry).',
      status: 'reviewed', sourceRevision: 1, review: card.review});
  }

  const ar = fixture().languages[0];
  const id = 'fixture-ar';
  ar.profile = {...ar.profile, id, tag: 'ar', script: 'Arab', direction: 'rtl', voiceLocales: []};
  ar.mappings = [];
  ar.cards[0].languageId = id;
  ar.expressions[0] = {...ar.expressions[0], languageId: id, lang: 'ar', text: 'أب 12، ب', segments: [
    {id: 'a', text: 'أب', kind: 'word', pos: 'noun'}, {id: 'b', text: ' ', kind: 'space'},
    {id: 'c', text: '12', kind: 'word', pos: 'numeral'}, {id: 'd', text: '، ', kind: 'punctuation'},
    {id: 'e', text: 'ب', kind: 'word', pos: 'particle'},
  ]};
  ar.expressionLocalizations[0].glosses[1].text = 'Glosa de prueba';
  data.languages.push(ar);
  data.ui.es[`language.${id}.label`] = 'Árabe de prueba';
  data.ui.en[`language.${id}.label`] = 'Arabic fixture';
  return data;
}
