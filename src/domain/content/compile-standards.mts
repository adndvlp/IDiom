import type {CompiledEdition} from '../standards/types.mts';
import {isFixture} from './relations.mts';
import type {LanguageIndex} from './relations.mts';
import type {LanguageBundle} from './types.mts';

export function compileStandards(language: LanguageBundle, index: LanguageIndex, includeFixtures: boolean): CompiledEdition[] {
  const editions = language.standards?.editions ?? [];
  return editions.flatMap(({status, review: _review, reuseEvidence: _reuseEvidence, sourceIds, ...edition}) => {
    if (status !== 'verified' || (!includeFixtures &&
        [edition.id, edition.edition, ...sourceIds, ...edition.requirements.map(({id}) => id)].some(isFixture))) return [];
    return [{...edition, sources: sourceIds.map((id) => {
      const {title, url} = index.sources.get(id)!;
      return {id, title, url: url!};
    })}];
  });
}
