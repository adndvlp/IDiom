import type {Review} from '../content/types.mts';
import type {CardLink} from '../navigation/types.mts';
import type {ReviewIdentity} from '../../learning/types.mts';

export type Skill = 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'writing' | 'speaking' | 'interaction' | 'script' | 'other';
export type Unit = 'descriptor' | 'entry' | 'task' | 'requirement';
export type Verification = 'unmapped' | 'partial' | 'mapped';
export type Rubric = 'all' | 'any';

interface Citation {
  sourceId: string;
  locator: string;
}

export interface StandardScope {
  level: string;
  skill: Skill;
  unit: Unit;
  denominator?: Citation & {count: number; review: Review};
}

export interface Requirement extends Citation {
  id: string;
  level: string;
  skill: Skill;
  descriptions: Record<string, string>;
  verification: Verification;
  cardIds: string[];
  exerciseIds: string[];
  rubric?: Rubric;
}

export interface Correspondence extends Citation {
  fromEdition: string;
  fromRequirement: string;
  toRequirement: string;
  relation: 'equivalent' | 'partial';
  review: Review;
}

export interface StandardEdition {
  id: string;
  edition: string;
  title: string;
  authority: string;
  status: 'draft' | 'verified';
  sourceIds: string[];
  effectiveFrom?: string;
  levels: string[];
  reuseEvidence?: string;
  review?: Review;
  scopes: StandardScope[];
  requirements: Requirement[];
  practiceSourceIds?: string[];
  correspondences?: Correspondence[];
}

export interface StandardsRegistry {
  version: 1;
  editions: StandardEdition[];
}

export interface StandardSource {
  id: string;
  title: string;
  url: string;
}

export interface CompiledEdition extends Pick<StandardEdition, 'id' | 'edition' | 'title' | 'authority' | 'levels' | 'effectiveFrom' |
  'practiceSourceIds' | 'scopes' | 'requirements' | 'correspondences'> {
  sources: StandardSource[];
}

export interface CoverageRequirement extends Pick<Requirement, 'id' | 'sourceId' | 'locator'> {
  description?: string;
  coverage: Verification;
  cards: Pick<CardLink, 'key' | 'title' | 'path'>[];
  evidence?: {rule: Rubric; exercises: ReviewIdentity[]};
}

export interface CoverageScope extends Omit<StandardScope, 'denominator'> {
  denominator?: number;
  audit?: Citation;
  mapped: number;
  requirements: CoverageRequirement[];
}

export interface CoverageEdition extends Omit<CompiledEdition, 'scopes' | 'requirements' | 'correspondences'> {
  scopes: CoverageScope[];
  correspondences: Omit<Correspondence, 'review'>[];
}

export interface CoverageLocation {
  languageId: string;
  standardId: string;
  edition: string;
  locale: string;
}

export type StudyIdentity = CoverageLocation & {requirementId: string};
