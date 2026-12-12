import assert from 'node:assert/strict';
import test from 'node:test';
import {coverageProgress, markKey} from '../src/domain/standards/coverage.mts';
import {applyStudyChange, validateStudyData} from '../src/storage/study-data.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {standardsFixture} from './fixtures/p10.mjs';

const path = 'navigation/standards/fixture-zh.json';
const compile = (content = standardsFixture().content, includeFixtures = true) =>
  compileContent(content, {includeFixtures});

test('el artefacto distingue denominadores auditados, referencias parciales y recursos del locale', () => {
  const files = compile();
  const es = buildNavigation(files, 'es', '/IDiom/');
  const en = buildNavigation(files, 'en', '/IDiom/en/', '/IDiom/');
  const [first, second] = JSON.parse(es.assets.get(path));
  const [english] = JSON.parse(en.assets.get(path));
  assert.equal(JSON.parse(es.assets.get(path)).length, 2);
  assert.equal(second.correspondences[0].fromEdition, 'sample-1');
  assert.equal(es.routes.find(({kind, language}) => kind === 'language' && language.id === 'fixture-zh').standards, true);
  assert.equal(first.scopes[0].denominator, 3);
  assert.equal(first.scopes[0].mapped, 1);
  assert.equal(first.scopes[0].requirements[0].cards.length, 2);
  assert.equal(first.scopes[0].requirements[1].coverage, 'partial');
  assert.equal(first.scopes[2].denominator, undefined);
  assert.equal(english.scopes[2].requirements[0].coverage, 'unmapped');
  assert.equal(english.scopes[1].requirements[0].evidence, undefined);
  assert.equal(english.scopes[0].requirements[0].evidence.exercises[0].locale, 'en');
  assert.equal(first.scopes[1].requirements[0].evidence.exercises[0].locale, 'es');
  assert.equal(es.assets.get(path).includes('sample-pending'), false);
  assert.equal(buildNavigation(compile(undefined, false), 'es', '/IDiom/').assets.has(path), false);
});

test('el validador rechaza totales inconsistentes, derechos pendientes y mapeos imposibles', () => {
  const patches = [
    [(edition) => edition.requirements.push(edition.requirements[0]), 'duplicate'],
    [(edition) => edition.requirements[1].locator = edition.requirements[0].locator, 'duplicate'],
    [(edition) => edition.scopes[0].denominator.count = 4, 'standard'],
    [(edition) => edition.requirements[0].level = 'OTHER', 'reference'],
    [(edition) => edition.requirements[0].cardIds = ['absent'], 'reference'],
    [(edition) => edition.requirements[1].verification = 'unmapped', 'standard'],
    [(edition) => edition.requirements[0].sourceId = 'source', 'reference'],
    [(edition) => edition.reuseEvidence = 'pending', 'review'],
    [(edition) => edition.requirements[3].exerciseIds = ['a-tones'], 'standard'],
    [(_, next) => next.correspondences[0].fromRequirement = 'absent', 'reference'],
  ];
  for (const [patch, code] of patches) {
    const content = standardsFixture().content;
    patch(...content.languages[0].standards.editions);
    assert.throws(() => compile(content), {code});
  }
});

test('una edición no puede contar dos veces el mismo localizador de una fuente enlazada', () => {
  const {content} = standardsFixture();
  const [language] = content.languages;
  const [edition] = language.standards.editions;
  const [first, repeated] = edition.requirements;
  const original = language.sources.find(({id}) => id === first.sourceId);
  const alias = {...original, id: 'fixture-source-alias', url: 'https://EXAMPLE.ORG:443/fixture-standard'};
  language.sources.push(alias);
  edition.sourceIds.push(alias.id);
  repeated.sourceId = alias.id;
  repeated.locator = ` ${first.locator} `;

  assert.throws(() => compile(content), {code: 'duplicate', message: /sample-1\/locators/});

  alias.url = 'https://example.org/another-fixture';
  const [projected] = JSON.parse(buildNavigation(compile(content), 'es', '/IDiom/').assets.get(path));
  assert.equal(projected.scopes[0].denominator, 3);
  assert.equal(projected.scopes[0].requirements.length, 3);
});

test('progreso distingue visita, marca voluntaria y aprobación con revisión vigente', () => {
  const [edition, next] = JSON.parse(buildNavigation(compile(), 'es', '/IDiom/').assets.get(path));
  const location = {languageId: 'fixture-zh', standardId: edition.id, edition: edition.edition, locale: 'es'};
  const requirement = edition.scopes[0].requirements[0];
  const marked = new Set([markKey({...location, requirementId: requirement.id})]);
  const read = new Set(['fixture-zh/render']);
  const base = {...requirement.evidence.exercises[0], at: 10, id: 'fixture-event', grade: 'good'};
  const current = {...base, mode: 'graded', correct: true};
  const history = [
    {...base, id: 'self', mode: 'self'},
    {...current, id: 'old', revision: 2},
    {...current, id: 'locale', locale: 'en'},
    {...current, id: 'incorrect', correct: false},
  ];
  const summary = (scope, where, events) => coverageProgress(scope.requirements, where, read, marked, events);
  assert.deepEqual(summary(edition.scopes[0], location, history).counts, {visited: 1, studied: 1, evidenced: 0, evaluable: 1});
  assert.deepEqual(summary(edition.scopes[0], location, [...history, current, current]).counts,
    {visited: 1, studied: 1, evidenced: 1, evaluable: 1});
  assert.deepEqual(summary(next.scopes[0], {...location, edition: next.edition}, [current]).counts,
    {visited: 1, studied: 0, evidenced: 0, evaluable: 0});
});

test('las marcas de estudio usan claves separadas y una operación idempotente', () => {
  const identity = {languageId: 'fixture-zh', standardId: 'fixture-framework', edition: 'sample-1',
    requirementId: 'fixture-tone-reading', locale: 'es'};
  const set = (data, value, fields = {}) => applyStudyChange(data, {identity: {...identity, ...fields}, studied: value});
  const first = set({version: 1, marks: []}, true);
  const both = set(first, true, {edition: 'sample-2'});
  assert.deepEqual(set(first, true), first);
  assert.deepEqual(set(both, false).marks, [markKey({...identity, edition: 'sample-2'})]);
  assert.throws(() => validateStudyData({version: 2, marks: []}));
  assert.throws(() => validateStudyData({version: 1, marks: ['../invalid']}));
});

test('una rúbrica exige sus ejercicios vigentes y el audio ausente impide evaluar escucha', () => {
  const content = standardsFixture().content;
  const language = content.languages[0];
  const listening = language.exercises.find(({id}) => id === 'f-listen');
  listening.status = 'draft';
  language.audio[0].verified = false;
  language.exercises.find(({id, locale}) => id === 'd-cloze' && locale === 'es').competencyIds = ['fixture-tone-reading'];
  const practice = language.standards.editions[0].requirements[0];
  practice.exerciseIds.push('d-cloze');
  const [edition] = JSON.parse(buildNavigation(compile(content), 'es', '/IDiom/').assets.get(path));
  const location = {languageId: language.profile.id, standardId: edition.id, edition: edition.edition, locale: 'es'};
  const [reading, listeningScope] = edition.scopes;
  assert.equal(listeningScope.requirements[0].coverage, 'mapped');
  assert.equal(listeningScope.requirements[0].evidence, undefined);
  const item = reading.requirements[0];
  const approved = item.evidence.exercises.map((exercise, at) => ({...exercise, at,
    id: `grade-${at}`, grade: 'good', mode: 'graded', correct: true}));
  const progress = (requirement, events) => coverageProgress([requirement], location, new Set(), new Set(), events).counts;
  assert.equal(progress(item, approved.slice(0, 1)).evidenced, 0);
  assert.equal(progress(item, approved).evidenced, 1);
  assert.equal(progress({...item, evidence: {...item.evidence, rule: 'any'}}, approved.slice(0, 1)).evidenced, 1);
});
