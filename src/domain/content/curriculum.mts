import originSnapshot from '../../../content/curriculum/origin-v0.2.json' with {type: 'json'};
import {publicUrl} from './markdown.mts';
import {indexBy, isFixture} from './relations.mts';
import {ContentError} from './schema.mts';
import type {CardKey, ConceptKey, EditorialContent, LanguageBundle, UniversalConcept} from './types.mts';

const origin = originSnapshot.steps.flatMap(({groupId, conceptIds}, step) =>
  conceptIds.map((id, slot) => {
    const conceptId: ConceptKey = `${groupId}/${id}`;
    return {conceptId, step: step + 1, slot: slot + 1};
  }));

function compareId(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function conceptAliases(concepts: UniversalConcept[], prefix = ''): Map<ConceptKey, ConceptKey> {
  const canonical = indexBy(concepts, ({groupId, id}) => `${prefix}${groupId}/${id}`, `${prefix}concepts`);
  const aliases = new Map<ConceptKey, ConceptKey>();
  for (const {groupId, id, aliases: names = []} of concepts) {
    const target: ConceptKey = `${prefix}${groupId}/${id}`;
    for (const name of names) {
      const alias: ConceptKey = `${prefix}${groupId}/${name}`;
      if (canonical.has(alias) || aliases.has(alias)) {
        throw new ContentError('alias', target, `el alias se confunde con otra identidad: ${alias}`);
      }
      aliases.set(alias, target);
    }
  }
  return aliases;
}

export function canonicalizeConceptReferences(content: EditorialContent): EditorialContent {
  const sharedAliases = conceptAliases(content.concepts);
  function canonicalKeys(keys: ConceptKey[], aliases: Map<ConceptKey, ConceptKey>, location: string) {
    const normalized = keys.map((key) => aliases.get(key) ?? key);
    if (new Set(normalized).size !== normalized.length) {
      throw new ContentError('alias', location, 'la misma identidad aparece mediante una clave y un alias');
    }
    return normalized;
  }

  const concepts = sharedAliases.size ? content.concepts.map((concept) => ({...concept,
    prerequisites: canonicalKeys(concept.prerequisites, sharedAliases, `${concept.groupId}/${concept.id}`),
  })) : content.concepts;
  const languages = content.languages.map((language): LanguageBundle => {
    const prefix = `${language.profile.id}/`;
    const aliases = new Map([...sharedAliases, ...conceptAliases(language.concepts, prefix)]);
    if (!aliases.size) return language;
    return {
      ...language,
      concepts: language.concepts.map((concept) => ({...concept,
        prerequisites: canonicalKeys(concept.prerequisites, aliases, `${prefix}${concept.groupId}/${concept.id}`),
      })),
      mappings: language.mappings.map((mapping) => ({...mapping, conceptId: aliases.get(mapping.conceptId) ?? mapping.conceptId})),
      cards: language.cards.map((card) => ({...card, conceptIds: canonicalKeys(card.conceptIds, aliases, `${prefix}${card.id}`)})),
      expressions: language.expressions.map((expression) => ({...expression,
        segments: expression.segments.map((segment) => segment.conceptIds ? {...segment,
          conceptIds: canonicalKeys(segment.conceptIds, aliases, `${prefix}${expression.id}/${segment.id}`),
        } : segment),
      })),
    };
  });
  return {...content, concepts, languages};
}

export function validateCurriculum(content: EditorialContent) {
  const policy = content.languagePolicy;
  if (!policy) return;

  const concepts = new Set(content.concepts.map(({groupId, id}) => `${groupId}/${id}`));
  const missing = origin.filter(({conceptId}) => !concepts.has(conceptId));
  if (missing.length) {
    throw new ContentError('curriculum', 'curriculum/concepts', `faltan intenciones de origen: ${missing.map(({conceptId}) => conceptId).join(', ')}`);
  }
  indexBy(policy.priority, ({languageId}) => languageId, 'manifest/languagePolicy/priority');
  if (policy.priority.some(({languageId}) => isFixture(languageId))) {
    throw new ContentError('curriculum', 'manifest/languagePolicy/priority', 'la planificación excluye los IDs de prueba');
  }

  const {population} = policy;
  const location = 'manifest/languagePolicy/population';
  publicUrl(population.url, location);
  if (/^(?:unknown|pending|unlicensed|pendiente|desconocida)$/i.test(population.license.trim())) {
    throw new ContentError('license', location, 'se requiere una licencia concreta del inventario');
  }
  if (population.year > Number(population.checkedAt.slice(0, 4))) {
    throw new ContentError('curriculum', location, 'el año de la estimación supera la fecha de consulta');
  }
  indexBy(population.estimates, ({code}) => code, location);
  const targets = population.estimates.filter(({languageId}) => languageId !== undefined);
  indexBy(targets, ({languageId}) => languageId!, location);
  for (const {code, value, scope, languageId} of population.estimates) {
    const validEstimate = population.metric === 'world-percent-l1-l2' ? value <= 100 : Number.isSafeInteger(value);
    if (!validEstimate || (languageId && (scope === 'macrolanguage' || isFixture(languageId)))) {
      throw new ContentError('curriculum', `${location}/${code}`, 'estimación o alcance de idioma inválido');
    }
  }
  const measured = new Set(targets.map(({languageId}) => languageId));
  for (const {languageId, reason} of policy.priority) {
    if (reason === 'speaker-estimate' && !measured.has(languageId)) {
      throw new ContentError('curriculum', `manifest/languagePolicy/${languageId}`, 'la prioridad por hablantes requiere una estimación comparable');
    }
  }

  const labels = [
    ...content.groups.filter(({id}) => !isFixture(id)).map(({id}) => `group.${id}.label`),
    ...policy.priority.map(({languageId}) => `language.${languageId}.label`),
  ];
  for (const locale of content.locales) {
    for (const key of labels) {
      if (!content.ui[locale]?.[key]) throw new ContentError('curriculum', `locales/${locale}/ui`, `falta la etiqueta ${key}`);
    }
  }
}

export function studiedLanguageOrder(content: EditorialContent, published: string[]) {
  const priority = content.languagePolicy?.priority.map(({languageId}) => languageId) ?? [];
  const position = new Map(priority.map((id, index) => [id, index]));
  return [...published].sort((a, b) => (position.get(a) ?? priority.length) - (position.get(b) ?? priority.length) || compareId(a, b));
}

export function plannedLanguages(content: EditorialContent, published: ReadonlySet<string>) {
  const retired = new Set(content.languages.filter(({profile}) => profile.status === 'retired').map(({profile}) => profile.id));
  return (content.languagePolicy?.priority ?? []).map(({languageId}) => languageId)
    .filter((id) => !published.has(id) && !retired.has(id));
}

export function compileCurriculum(content: EditorialContent, published: ReadonlySet<string>, includeFixtures: boolean) {
  const policy = content.languagePolicy;
  const requiredConcepts = policy ? origin : [];
  const visible = (key: string) => includeFixtures || !isFixture(key);
  const groups = content.groups.filter(({id}) => visible(id)).sort((a, b) => a.order - b.order || compareId(a.id, b.id));
  const groupOrder = groups.map(({id}) => id);
  const concepts = content.concepts.filter(({groupId, id}) => visible(`${groupId}/${id}`));
  const aliases = conceptAliases(concepts);
  const conceptEntries = concepts.map((concept) => [`${concept.groupId}/${concept.id}`, concept] as const);
  const coverage = content.languages.filter(({profile}) => visible(profile.id)).map((language) => {
    const {profile} = language;
    const prefix = `${profile.id}/`;
    const localConcepts = language.concepts.filter(({groupId, id}) => visible(`${prefix}${groupId}/${id}`));
    for (const [alias, canonical] of conceptAliases(localConcepts, prefix)) aliases.set(alias, canonical);
    for (const concept of localConcepts) conceptEntries.push([`${prefix}${concept.groupId}/${concept.id}`, concept]);
    const mappings = new Map(language.mappings.map((mapping) => [mapping.conceptId, mapping]));
    const entries = requiredConcepts.map(({conceptId}) => {
      const mapping = mappings.get(conceptId);
      return {conceptId, relation: mapping?.relation ?? 'pending',
        publicCardKeys: (mapping?.cardIds ?? []).map((id): CardKey => `${profile.id}/${id}`).filter((key) => published.has(key))};
    });
    return [profile.id, entries] as const;
  });
  const estimates = [...(policy?.population.estimates ?? [])].sort((a, b) => b.value - a.value || compareId(a.code, b.code));
  const priorities = new Set(policy?.priority.map(({languageId}) => languageId));
  const additionalCandidates = estimates.flatMap(({languageId}) => languageId && !priorities.has(languageId) ? [languageId] : []);
  return {
    originSource: policy ? {source: originSnapshot.source, edition: originSnapshot.edition, section: originSnapshot.section} : undefined,
    origin: requiredConcepts,
    groupOrder,
    concepts: Object.fromEntries(conceptEntries),
    aliases: Object.fromEntries([...aliases].filter(([alias]) => visible(alias))),
    coverage: Object.fromEntries(coverage),
    languagePolicy: policy ? {...policy, population: {...policy.population, estimates}, additionalCandidates} : undefined,
  };
}
