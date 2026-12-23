import type {Exercise} from '../../learning/types.mts';
import type {StandardsRegistry} from '../standards/types.mts';

export type Id = string;
export type LangTag = string;
export type Locale = LangTag;
export type Status = 'draft' | 'reviewed' | 'published' | 'retired';
export type Kind = 'overview' | 'lexeme' | 'expression' | 'rule' | 'paradigm' | 'script' | 'sound' | 'dialogue';
export type Relation = 'direct' | 'functional' | 'partial' | 'not-applicable';
export type ConceptKey = `${Id}/${Id}` | `${Id}/${Id}/${Id}`;
export type CardKey = `${Id}/${Id}`;

export interface Review {
  reviewer: string;
  date: string;
  evidence: string;
}

export interface LanguageProfile {
  id: Id;
  tag: LangTag;
  voiceLocales: LangTag[];
  script: string;
  direction: 'ltr' | 'rtl';
  defaultReadingSystems: string[];
  status: Status;
  groupOrder: Id[];
  availableLocales: Locale[];
}

export interface Group {
  id: Id;
  order: number;
  overviewException?: string;
}

export interface UniversalConcept {
  id: Id;
  groupId: Id;
  prerequisites: ConceptKey[];
  order: number;
  kind: Kind;
  intent: string;
  aliases?: Id[];
}

export interface ConceptMapping {
  conceptId: ConceptKey;
  relation: Relation;
  cardIds: Id[];
  noteKey?: string;
}

export interface Paradigm {
  columnIds: Id[];
  rows: {id: Id; cells: (Id | null)[]}[];
}

export interface ParadigmLabels {
  caption: string;
  rowHeading: string;
  columns: Record<Id, string>;
  rows: Record<Id, string>;
}

export interface Card {
  id: Id;
  languageId: Id;
  groupId: Id;
  kind: Kind;
  status: Status;
  conceptIds: ConceptKey[];
  prerequisites: Id[];
  expressionIds: Id[];
  exampleIds: Id[];
  sourceIds: Id[];
  revision: number;
  replacedBy?: Id;
  previousGroupIds?: Id[];
  exampleException?: string;
  paradigm?: Paradigm;
  /** Turnos de un diálogo, en orden. Una expresión puede aparecer en más de un turno. */
  lines?: {expressionId: Id; speaker?: Id}[];
  review?: Review;
}

export interface Segment {
  id: Id;
  text: string;
  kind: 'word' | 'morpheme' | 'space' | 'punctuation' | 'other';
  pos?: string;
  features?: Record<string, string>;
  lemmaId?: Id;
  conceptIds?: ConceptKey[];
}

export interface Expression {
  id: Id;
  languageId: Id;
  text: string;
  lang: LangTag;
  revision?: number;
  readings: {system: string; value: string; segmentIds?: Id[]}[];
  segments: Segment[];
  audioIds: Id[];
  synthesis?: {text: string; review: Review} | null;
  register?: 'neutral' | 'formal' | 'informal' | 'other';
  sourceIds: Id[];
}

interface Localization {
  locale: Locale;
  status: Status;
  sourceRevision: number;
  review?: Review;
}

export interface CardLocalization extends Localization {
  cardId: Id;
  title: string;
  definition: string;
  remember?: string;
  notes?: string[];
  searchTerms: string[];
  aliases?: string[];
  paradigm?: ParadigmLabels;
  speakers?: Record<Id, string>;
}

export interface ExpressionLocalization extends Localization {
  expressionId: Id;
  naturalTranslation: string;
  glosses: {segmentIds: Id[]; text: string; kind: 'meaning' | 'function' | 'implicit'}[];
  learnerReadings?: {segmentIds?: Id[]; text: string; note?: string}[];
}

export interface Example {
  id: Id;
  expressionIds: Id[];
  prerequisiteIds: Id[];
  sourceIds: Id[];
  revision?: number;
}

export interface ExampleLocalization extends Localization {
  exampleId: Id;
  title?: string;
  explanation?: string;
}

export interface Source {
  id: Id;
  title: string;
  url?: string;
  author?: string;
  edition?: string;
  checkedAt: string;
  scope: string;
  license?: string;
  evidence: string;
}

export interface AudioAsset {
  id: Id;
  expressionId: Id;
  lang: LangTag;
  textRevision: number;
  kind: 'recorded' | 'generated';
  path: string;
  sha256: string;
  voiceId: string;
  license: string;
  sourceIds: Id[];
  verified: boolean;
}

export interface PublicationSelection {
  version: 1;
  audioSamples: {expression: Id; phrase: {exampleId: Id; audioId: Id}; contrast: Id[]};
}

export type LocalizedText = Record<Locale, string>;

export interface Lesson {
  id: Id;
  /** Las lecciones con vocabulario se numeran dentro del nivel. */
  number?: number;
  title: LocalizedText;
  goal: LocalizedText;
  writing: string;
  cardIds: Id[];
}

export interface Unit {
  id: Id;
  label: LocalizedText;
  lessons: Lesson[];
}

export interface Level {
  id: Id;
  label: LocalizedText;
  goal: LocalizedText;
  target: {words: number; characters: number; writing: number};
  complete?: boolean;
  units: Unit[];
}

export interface Course {
  syllabus: {title: string; edition: string; sourceIds: Id[]};
  levels: Level[];
}

export interface LanguageBundle {
  profile: LanguageProfile;
  groups: Group[];
  concepts: UniversalConcept[];
  mappings: ConceptMapping[];
  cards: Card[];
  expressions: Expression[];
  examples: Example[];
  sources: Source[];
  audio: AudioAsset[];
  exercises?: Exercise[];
  standards?: StandardsRegistry;
  publication?: PublicationSelection;
  course?: Course;
  cardLocalizations: CardLocalization[];
  expressionLocalizations: ExpressionLocalization[];
  exampleLocalizations: ExampleLocalization[];
  mappingNotes?: Record<Locale, Record<string, string>>;
}

export interface SpeakerEstimate {
  code: string;
  scope: 'language' | 'macrolanguage';
  value: number;
  languageId?: Id;
}

export interface LanguagePolicy {
  version: 1;
  priority: {languageId: Id; reason: 'pilot' | 'requested' | 'speaker-estimate'}[];
  population: {
    source: string;
    edition: string;
    year: number;
    checkedAt: string;
    url: string;
    license: string;
    metric: 'world-percent-l1-l2' | 'speaker-count-l1-l2';
    estimates: SpeakerEstimate[];
  };
}

export interface ContentManifest {
  schemaVersion: 1;
  locales: Locale[];
  languagePolicy?: LanguagePolicy;
}

export interface EditorialContent extends ContentManifest {
  groups: Group[];
  concepts: UniversalConcept[];
  languages: LanguageBundle[];
  ui: Record<Locale, Record<string, string>>;
}
