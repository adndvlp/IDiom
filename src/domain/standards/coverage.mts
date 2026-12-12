import {itemId} from '../../learning/schedule.mts';
import type {Exercise, ReviewEvent, ReviewIdentity} from '../../learning/types.mts';
import type {CoverageLocation, CoverageRequirement, Requirement, StudyIdentity} from './types.mts';

export function scopeKey(level: string, skill: string) {
  return `${level}/${skill}`;
}

export function editionKey(standard: {id: string; edition: string}) {
  return `${standard.id}/${standard.edition}`;
}

export function markKey({languageId, standardId, edition, requirementId, locale}: StudyIdentity) {
  return `${languageId}/${standardId}/${edition}/${requirementId}/${locale}`;
}

export function canGrade(requirement: Pick<Requirement, 'id' | 'skill'>, exercise: Pick<Exercise, 'assessment' | 'kind' | 'competencyIds'>) {
  const {skill} = requirement;
  if (exercise.assessment !== 'graded' || !exercise.competencyIds.includes(requirement.id)) return false;
  if (skill === 'speaking' || skill === 'interaction') return false;
  if (exercise.kind === 'listening' || skill === 'listening') return exercise.kind === 'listening' && skill === 'listening';
  if (skill === 'writing') return exercise.kind === 'cloze' || exercise.kind === 'guided-translation';
  return exercise.kind !== 'flashcard';
}

function evidenceKey(exercise: ReviewIdentity) {
  return `${itemId(exercise)}/${exercise.revision}`;
}

export function coverageProgress(requirements: readonly CoverageRequirement[], location: CoverageLocation, visitedCards: ReadonlySet<string>,
  studyMarks: ReadonlySet<string>, events: readonly ReviewEvent[]) {
  const correct = new Set(events.filter((event) => event.locale === location.locale && event.mode === 'graded' && event.correct)
    .map(evidenceKey));
  const counts = {visited: 0, studied: 0, evidenced: 0, evaluable: 0};
  const rows = new Map<string, {visited: boolean; studied: boolean; evidenced: boolean; evaluable: boolean}>();
  for (const requirement of requirements) {
    if (rows.has(requirement.id)) continue;
    const visited = requirement.cards.some(({key}) => visitedCards.has(key));
    const studied = studyMarks.has(markKey({...location, requirementId: requirement.id}));
    const eligible = requirement.evidence;
    const evaluable = Boolean(eligible?.exercises.length);
    const passed = eligible?.exercises.filter((exercise) => correct.has(evidenceKey(exercise))).length ?? 0;
    const evidenced = Boolean(eligible && passed > 0 && (eligible.rule === 'any' || passed === eligible.exercises.length));
    rows.set(requirement.id, {visited, studied, evidenced, evaluable});
    if (requirement.coverage === 'mapped') {
      counts.visited += Number(visited);
      counts.studied += Number(studied);
      counts.evidenced += Number(evidenced);
      counts.evaluable += Number(evaluable);
    }
  }
  return {counts, rows};
}
