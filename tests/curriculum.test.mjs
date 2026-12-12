import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {test} from 'node:test';
import {readContent} from '../scripts/content/input.mts';
import {studiedLanguageOrder} from '../src/domain/content/curriculum.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {validateContent} from '../src/domain/content/validate.mts';
import {fixture} from './fixtures/p01.mjs';

const load = () => readContent(resolve('content'));
const json = (files, name) => JSON.parse(files.get(name));

async function pendingPilot() {
  const input = await load();
  const profile = input.languages.find(({profile}) => profile.id === 'zh-hans').profile;
  const language = {...fixture().languages[0], profile: {...profile, status: 'draft', groupOrder: []},
    mappings: [], cards: [], expressions: [], sources: [], cardLocalizations: [], expressionLocalizations: []};
  return {...input, languages: [language]};
}

function curricularKeys(source) {
  const table = source.split('## Ampliación común propuesta')[0];
  return table.split('\n').filter((row) => row.startsWith('| ') && row.includes('(`'))
    .flatMap((row) => {
      const [, group, ids] = row.split('|');
      const groupId = /`([^`]+)`/.exec(group)[1];
      return [...ids.matchAll(/`([^`]+)`/g)].map(([, id]) => `${groupId}/${id}`);
    });
}

test('el inventario conserva las 25 claves de origen y el orden de los grupos del SDD', async () => {
  const input = await load();
  const source = await readFile('specs/curriculum/master-curriculum.md', 'utf8');
  const required = curricularKeys(source);
  assert.equal(required.length, 25);
  const compiled = json(compileContent(input), 'curriculum.json');
  assert.deepEqual(compiled.origin.map(({conceptId}) => conceptId), required);
  assert.deepEqual(compiled.groupOrder.slice(0, 5), ['hello-world', 'script-sounds', 'pronouns', 'verbs', 'nouns']);
  assert.equal(compiled.groupOrder.length, 19);
});

test('el validador rechaza un núcleo incompleto y ciclos de prerrequisitos', async () => {
  const input = await load();
  input.concepts = input.concepts.filter(({id}) => id !== 'drink');
  assert.throws(() => validateContent(input), {code: 'curriculum'});
  const cycle = await load();
  cycle.concepts.find(({id}) => id === 'greet-and-ask-wellbeing').prerequisites = ['hello-world/reply-wellbeing'];
  assert.throws(() => validateContent(cycle), {code: 'cycle'});
});

test('el piloto y la prioridad aparecen como planificación sin rutas ni fichas públicas', async () => {
  const input = await pendingPilot();
  const files = compileContent(input);
  const pilot = input.languages.find(({profile}) => profile.id === 'zh-hans').profile;
  assert.equal(pilot.tag, 'zh-Hans');
  assert.deepEqual(pilot.voiceLocales, ['zh-CN']);
  assert.equal(pilot.status, 'draft');
  assert.deepEqual(pilot.availableLocales, ['es', 'en']);
  const manifest = json(files, 'manifest.json');
  assert.deepEqual(manifest.plannedLanguages, ['zh-hans', 'fr', 'ru', 'de']);
  assert.deepEqual(manifest.languageOrder, []);
  assert.deepEqual(manifest.routes, []);
  assert.deepEqual(json(files, 'search/es.json'), []);
  assert.equal(json(files, 'locales/en.json').ui['group.hello-world.label'], 'Hello World');
  assert.equal(json(files, 'curriculum.json').coverage['zh-hans'].length, 25);
  assert.equal(json(files, 'curriculum.json').coverage['zh-hans'][0].relation, 'pending');
});

test('las extensiones y sus alias se resuelven sin alterar las claves canónicas', () => {
  const input = fixture();
  const [language] = input.languages;
  language.concepts.push({id: 'extra', groupId: 'sample', prerequisites: ['sample/alternate'], order: 2,
    kind: 'expression', intent: 'Fixture', aliases: ['alternative-extra']});
  input.concepts[0].aliases = ['alternate'];
  language.cards[0].conceptIds.push('fixture-test/sample/alternative-extra');
  language.mappings[0].conceptId = 'sample/alternate';
  const result = validateContent(input);
  assert.deepEqual(result.languages[0].cards[0].conceptIds, ['sample/sample', 'fixture-test/sample/extra']);
  assert.deepEqual(result.languages[0].concepts[0].prerequisites, ['sample/sample']);
  assert.equal(result.languages[0].mappings[0].conceptId, 'sample/sample');
  assert.equal(input.languages[0].mappings[0].conceptId, 'sample/alternate');
  const compiled = json(compileContent(input, {includeFixtures: true}), 'curriculum.json');
  assert.equal(compiled.aliases['fixture-test/sample/alternative-extra'], 'fixture-test/sample/extra');
  assert.equal(compiled.concepts['fixture-test/sample/extra'].id, 'extra');
  language.cards[0].conceptIds.push('sample/alternate');
  assert.throws(() => validateContent(input), {code: 'alias'});
});

test('un alias ambiguo o un mapeo a una ficha ajena se rechaza', () => {
  const input = fixture();
  input.concepts[0].aliases = ['other'];
  input.concepts.push({...input.concepts[0], id: 'other', aliases: []});
  assert.throws(() => validateContent(input), {code: 'alias'});
  input.concepts[0].aliases = [];
  input.languages[0].mappings[0].conceptId = 'sample/other';
  assert.throws(() => validateContent(input), {code: 'mapping'});
});


test('el orden editorial es independiente de una estimación con empates y de los locales de explicación', async () => {
  const input = await load();
  const files = compileContent(input);
  const policy = json(files, 'curriculum.json').languagePolicy;
  assert.equal(policy.population.year, 2022);
  assert.equal(policy.population.metric, 'world-percent-l1-l2');
  assert.deepEqual(policy.population.estimates.filter(({value}) => value === 3.4).map(({code}) => code), ['ara', 'ben', 'fra']);
  assert.deepEqual(policy.additionalCandidates, ['en', 'hi', 'es', 'bn', 'pt', 'ur']);
  assert.deepEqual(studiedLanguageOrder(input, ['ru', 'de', 'pt', 'fr', 'zh-hans']), ['zh-hans', 'fr', 'ru', 'de', 'pt']);
  assert.deepEqual(json(files, 'manifest.json').locales, ['es', 'en']);
  const reordered = structuredClone(input);
  reordered.languagePolicy.population.estimates.reverse();
  assert.deepEqual(compileContent(reordered), files);

  input.languagePolicy.population.estimates.find(({code}) => code === 'ara').languageId = 'ar';
  assert.throws(() => validateContent(input), {code: 'curriculum'});
});

test('una ausencia explícita necesita una nota y se distingue de un mapeo pendiente', async () => {
  const input = await pendingPilot();
  const [pilot] = input.languages;
  pilot.mappings.push({conceptId: 'pronouns/third-person-neuter', relation: 'not-applicable', cardIds: [], noteKey: 'fixture-note'});
  assert.throws(() => validateContent(input), {code: 'mapping'});
  pilot.mappingNotes = {es: {'fixture-note': 'Nota sintética de validación'}};
  const files = compileContent(input);
  const coverage = json(files, 'curriculum.json').coverage['zh-hans'];
  assert.deepEqual(coverage.find(({conceptId}) => conceptId === 'pronouns/third-person-neuter'), {
    conceptId: 'pronouns/third-person-neuter', relation: 'not-applicable', publicCardKeys: [],
  });
  assert.equal(coverage[0].relation, 'pending');
  assert.deepEqual(json(files, 'manifest.json').conceptMappings, {});
  assert.deepEqual(json(files, 'locales/es.json').mappingNotes, {});
});

test('los equivalentes y alias de búsqueda solo exponen destinos publicados y locales con ficha', () => {
  const input = fixture();
  const [language] = input.languages;
  language.cards.push({...language.cards[0], id: 'draft-entry', kind: 'expression', status: 'draft'});
  language.mappings[0] = {conceptId: 'sample/sample', relation: 'functional', cardIds: ['entry', 'draft-entry'], noteKey: 'equivalent'};
  language.mappingNotes = {es: {equivalent: 'Nota sintética'}};
  language.cardLocalizations[0].aliases = ['alias sintético'];
  const files = compileContent(input, {includeFixtures: true});
  assert.deepEqual(json(files, 'manifest.json').conceptMappings['fixture-test']['sample/sample'], {
    relation: 'functional', cardKeys: ['fixture-test/entry'], noteKey: 'equivalent',
  });
  assert.equal(json(files, 'locales/es.json').mappingNotes['fixture-test/equivalent'], 'Nota sintética');
  assert.deepEqual(json(files, 'locales/en.json').mappingNotes, {});
  assert.deepEqual(json(files, 'search/es.json')[0].aliases, ['alias sintético']);
  assert.deepEqual(json(compileContent(input), 'manifest.json').conceptMappings, {});
});
