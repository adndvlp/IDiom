export function fixture() {
  const languageId = 'fixture-test';
  const review = {reviewer: 'fixture', date: '2026-12-11', evidence: 'Prueba automatizada'};
  const card = {
    id: 'entry', languageId, groupId: 'sample', kind: 'overview', status: 'published',
    conceptIds: ['sample/sample'], prerequisites: [], expressionIds: ['example'], exampleIds: [],
    sourceIds: ['source'], revision: 1, review, exampleException: 'Fixture mínimo',
  };
  return {
    schemaVersion: 1,
    locales: ['es', 'en'],
    groups: [{id: 'sample', order: 1}],
    concepts: [{id: 'sample', groupId: 'sample', prerequisites: [], order: 1, kind: 'overview', intent: 'Fixture'}],
    ui: {},
    languages: [{
      profile: {id: languageId, tag: 'es', voiceLocales: ['es-MX'], script: 'Latn', direction: 'ltr',
        defaultReadingSystems: [], status: 'published', groupOrder: ['sample'], availableLocales: ['es']},
      groups: [], concepts: [], mappings: [{conceptId: 'sample/sample', relation: 'direct', cardIds: ['entry']}],
      cards: [card],
      expressions: [{id: 'example', languageId, text: 'Á ·', lang: 'es', readings: [], audioIds: [], sourceIds: ['source'],
        segments: [{id: 'a', text: 'Á', kind: 'word'}, {id: 'b', text: ' ', kind: 'space'}, {id: 'c', text: '·', kind: 'punctuation'}]}],
      examples: [], audio: [],
      sources: [{id: 'source', title: 'Fixture', checkedAt: '2026-12-11', scope: 'Prueba', evidence: 'Datos sintéticos'}],
      cardLocalizations: [{cardId: 'entry', locale: 'es', title: 'Fixture', definition: 'Texto **mínimo**.',
        searchTerms: ['muestra'], status: 'reviewed', sourceRevision: 1, review}],
      expressionLocalizations: [{expressionId: 'example', locale: 'es', naturalTranslation: 'Fixture',
        glosses: [{segmentIds: ['a', 'c'], text: 'Muestra', kind: 'meaning'}, {segmentIds: [], text: 'Implícito', kind: 'implicit'}],
        status: 'reviewed', sourceRevision: 1, review}],
      exampleLocalizations: [],
    }],
  };
}
