import {practiceFixture} from './p09.mjs';
import {courseFixture} from './p16.mjs';

export function standardsFixture() {
  const fixture = practiceFixture();
  const [zh] = fixture.content.languages;
  const review = zh.cards.find(({id}) => id === 'render').review;
  for (const exercise of zh.exercises) {
    if (exercise.id === 'a-tones') exercise.competencyIds = ['fixture-tone-reading'];
    if (exercise.id === 'f-listen') exercise.competencyIds = ['fixture-audio'];
  }
  const sourceId = 'fixture-standard-source';
  zh.sources.push({
    id: sourceId, title: 'Fuente sintética', url: 'https://example.org/fixture-standard',
    checkedAt: '2026-12-11', scope: 'Prueba de infraestructura', license: 'CC0-1.0', evidence: 'Fixture de prueba',
  });
  const base = {
    id: 'fixture-framework', title: 'Marco sintético', authority: 'Autoridad de prueba',
    sourceIds: [sourceId], status: 'verified', reuseEvidence: 'Referencias y descripciones sintéticas propias',
    levels: ['N1', 'N2'], review,
  };
  const requirement = (id, fields) => ({
    id, level: 'N1', skill: 'reading', sourceId, locator: 'Registro sintético ' + id,
    descriptions: {es: 'Descripción de prueba ' + id, en: 'Fixture description ' + id},
    verification: 'unmapped', cardIds: [], exerciseIds: [], ...fields,
  });
  const denominator = (count) => ({sourceId, locator: 'Inventario sintético', count, review});
  zh.standards = {version: 1, editions: [
    {
      ...base, edition: 'sample-1',
      scopes: [
        {level: 'N1', skill: 'reading', unit: 'descriptor', denominator: denominator(3)},
        {level: 'N1', skill: 'listening', unit: 'task', denominator: denominator(1)},
        {level: 'N1', skill: 'writing', unit: 'task'},
      ],
      requirements: [
        requirement('fixture-tone-reading', {verification: 'mapped', cardIds: ['render', 'entry'], exerciseIds: ['a-tones'], rubric: 'all'}),
        requirement('fixture-partial', {verification: 'partial', cardIds: ['render']}),
        requirement('fixture-unmapped', {}),
        requirement('fixture-audio', {skill: 'listening', verification: 'mapped', cardIds: ['render'], exerciseIds: ['f-listen'], rubric: 'all'}),
        requirement('fixture-writing', {skill: 'writing', verification: 'mapped', cardIds: ['context-es']}),
      ],
      practiceSourceIds: [sourceId],
    },
    {
      ...base, edition: 'sample-2',
      scopes: [{level: 'N1', skill: 'reading', unit: 'descriptor'}],
      requirements: [requirement('fixture-tone-reading', {verification: 'mapped', cardIds: ['render']})],
      correspondences: [{
        fromEdition: 'sample-1', fromRequirement: 'fixture-tone-reading', toRequirement: 'fixture-tone-reading',
        relation: 'partial', sourceId, locator: 'Correspondencia sintética', review,
      }],
    },
    {
      ...base, edition: 'sample-pending', status: 'draft', reuseEvidence: 'pending',
      scopes: [], requirements: [],
    },
  ]};
  fixture.content.languages.push(courseFixture());
  return fixture;
}
