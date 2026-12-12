import {canGrade, editionKey, scopeKey} from '../standards/coverage.mts';
import type {Requirement, StandardEdition} from '../standards/types.mts';
import {publicUrl} from './markdown.mts';
import {indexBy, isReviewed, required} from './relations.mts';
import type {LanguageIndex} from './relations.mts';
import {ContentError} from './schema.mts';
import type {LanguageBundle, Review} from './types.mts';

const pending = /^(?:pending|pendiente|tbd|unknown|desconocid[oa]|n\/a|none)$/i;
const documented = (value?: string) => value && !pending.test(value.trim());

function checkRequirement(requirement: Requirement, language: LanguageBundle, index: LanguageIndex, entry: string) {
  const {cardIds, exerciseIds, rubric, descriptions, verification} = requirement;
  if (Object.keys(descriptions).some((locale) => !language.profile.availableLocales.includes(locale))) {
    throw new ContentError('locale', entry, 'la descripción requiere un locale declarado en el perfil');
  }
  if ((verification === 'unmapped') !== (cardIds.length === 0) || (rubric && !exerciseIds.length)) {
    throw new ContentError('standard', entry, 'el estado del mapeo y la rúbrica deben corresponder a sus referencias');
  }
  for (const id of cardIds) required(index.cards, id, entry);
  for (const id of exerciseIds) {
    const exercises = language.exercises?.filter((exercise) => exercise.id === id) ?? [];
    if (!exercises.length || exercises.some((exercise) => !cardIds.includes(exercise.cardId))) {
      throw new ContentError('reference', entry, `el ejercicio ${id} debe pertenecer a una ficha del mapeo`);
    }
    const reviewed = exercises.filter((exercise) => isReviewed(exercise.status));
    if (rubric && reviewed.length && !reviewed.some((exercise) => canGrade(requirement, exercise))) {
      throw new ContentError('standard', entry, `el ejercicio ${id} no evalúa la habilidad y el requisito declarados`);
    }
  }
}

export function checkStandards(language: LanguageBundle, index: LanguageIndex, checkDate: (date: string, entry: string) => void) {
  if (!language.standards) return;
  const root = `languages/${language.profile.id}/standards`;
  const editions = indexBy(language.standards.editions, editionKey, root);
  for (const [key, edition] of editions) {
    const entry = `${root}/${key}`;
    const reviewed = (review: Review | undefined, field: string) => {
      if (!review || !documented(review.evidence)) throw new ContentError('review', field, 'falta evidencia de revisión');
      checkDate(review.date, field);
    };
    const source = (id: string, field: string) => {
      if (!edition.sourceIds.includes(id)) throw new ContentError('reference', field, `fuente ajena a la edición: ${id}`);
      return required(index.sources, id, field);
    };
    if (edition.effectiveFrom) checkDate(edition.effectiveFrom, entry);
    for (const id of edition.sourceIds) required(index.sources, id, entry);
    if (edition.status === 'verified') {
      reviewed(edition.review, entry);
      if (!documented(edition.reuseEvidence) || !edition.sourceIds.length ||
          edition.sourceIds.some((id) => !source(id, entry).url || !documented(source(id, entry).evidence))) {
        throw new ContentError('review', entry, 'faltan fuentes enlazadas o evidencia de permiso para publicar referencias y descripciones');
      }
    }
    for (const id of edition.practiceSourceIds ?? []) source(id, entry);
    const requirements = indexBy(edition.requirements, ({id}) => id, `${entry}/requirements`);
    indexBy(edition.requirements, ({id, sourceId, locator}) => {
      const where = `${entry}/${id}`;
      const {url} = source(sourceId, where);
      return JSON.stringify([url ? publicUrl(url, where) : sourceId, locator.trim()]);
    }, `${entry}/locators`);
    const scopes = indexBy(edition.scopes, ({level, skill}) => scopeKey(level, skill), `${entry}/scopes`);
    const totals = new Map<string, number>();
    for (const requirement of requirements.values()) {
      const where = `${entry}/${requirement.id}`;
      const scope = scopeKey(requirement.level, requirement.skill);
      required(scopes, scope, where);
      checkRequirement(requirement, language, index, where);
      totals.set(scope, (totals.get(scope) ?? 0) + 1);
    }
    for (const [scope, {level, denominator}] of scopes) {
      const where = `${entry}/${scope}`;
      if (!edition.levels.includes(level)) throw new ContentError('reference', where, 'nivel ausente de la edición');
      if (!denominator) continue;
      source(denominator.sourceId, where);
      reviewed(denominator.review, where);
      if (denominator.count !== totals.get(scope)) {
        throw new ContentError('standard', where, 'el total auditado debe coincidir con los requisitos únicos del nivel y habilidad');
      }
    }
    checkCorrespondences(edition, editions, requirements, source, reviewed, entry);
  }
}

function checkCorrespondences(edition: StandardEdition, editions: ReadonlyMap<string, StandardEdition>,
  requirements: ReadonlyMap<string, Requirement>, source: (id: string, field: string) => unknown,
  reviewed: (review: Review, field: string) => void, entry: string) {
  const links = indexBy(edition.correspondences ?? [], ({fromEdition, fromRequirement, toRequirement}) =>
    `${fromEdition}/${fromRequirement}/${toRequirement}`, `${entry}/correspondences`);
  for (const [key, link] of links) {
    const where = `${entry}/${key}`;
    if (link.fromEdition === edition.edition) throw new ContentError('standard', where, 'la correspondencia debe unir ediciones distintas');
    const previous = required(editions, editionKey({id: edition.id, edition: link.fromEdition}), where);
    if (!previous.requirements.some(({id}) => id === link.fromRequirement)) {
      throw new ContentError('reference', where, 'requisito de origen inexistente');
    }
    required(requirements, link.toRequirement, where);
    source(link.sourceId, where);
    reviewed(link.review, where);
  }
}
