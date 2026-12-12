import type {CardKey} from '../src/domain/content/types.mts';
import type {CompiledOriginals, LocalizedBundle} from '../src/domain/content/generate.mts';
import type {CardLink} from '../src/domain/navigation/types.mts';
import {canGrade, editionKey, scopeKey} from '../src/domain/standards/coverage.mts';
import type {CompiledEdition, CoverageEdition, CoverageRequirement, Requirement} from '../src/domain/standards/types.mts';

export function projectCoverage(language: string, editions: readonly CompiledEdition[], local: LocalizedBundle,
  cards: ReadonlyMap<string, CardLink>, audio: CompiledOriginals['audio']): CoverageEdition[] {
  const visible = new Set(editions.map(editionKey));
  const key = (id: string): CardKey => `${language}/${id}`;

  function project(requirement: Requirement): CoverageRequirement {
    const links = requirement.cardIds.flatMap((id) => {
      const card = cards.get(key(id));
      return card && !card.fallback ? [{key: card.key, title: card.title, path: card.path}] : [];
    });
    const coverage = !links.length ? 'unmapped' :
      requirement.verification === 'mapped' && links.length === requirement.cardIds.length ? 'mapped' : 'partial';
    const {id, sourceId, locator, rubric, exerciseIds} = requirement;
    const exercises = rubric && coverage === 'mapped' ? links.flatMap(({key: cardId}) =>
      (local.exercises?.[cardId] ?? []).filter((exercise) =>
        exerciseIds.includes(exercise.id) && canGrade(requirement, exercise) &&
        (exercise.kind !== 'listening' || (exercise.audioId && Object.hasOwn(audio, key(exercise.audioId)))))
        .map(({id: exerciseId, revision}) => ({cardId, exerciseId, revision, locale: local.locale}))) : [];
    const evidence = rubric && exercises.length && (rubric === 'any' || exercises.length === exerciseIds.length)
      ? {rule: rubric, exercises} : undefined;
    return {id, sourceId, locator, description: requirement.descriptions[local.locale], coverage, cards: links, evidence};
  }

  return editions.map(({scopes, requirements, correspondences, ...edition}) => {
    const grouped = new Map<string, CoverageRequirement[]>();
    for (const requirement of requirements) {
      const key = scopeKey(requirement.level, requirement.skill);
      const group = grouped.get(key) ?? [];
      group.push(project(requirement));
      grouped.set(key, group);
    }
    return {
      ...edition,
      scopes: scopes.map(({level, skill, unit, denominator}) => {
        const requirements = grouped.get(scopeKey(level, skill)) ?? [];
        return {level, skill, unit, requirements, mapped: requirements.filter(({coverage}) => coverage === 'mapped').length,
          denominator: denominator?.count, audit: denominator && {sourceId: denominator.sourceId, locator: denominator.locator}};
      }),
      correspondences: (correspondences ?? []).filter(({fromEdition}) => visible.has(editionKey({id: edition.id, edition: fromEdition})))
        .map(({review: _review, ...link}) => link),
    };
  });
}
