import type {CardKey, Relation} from '../content/types.mts';
import type {ReadingContent} from '../reading/types.mts';
import type {ContextSeed} from '../contextual/types.mts';
import type {TranslationRelease} from '../translation/policy.mts';

export interface LanguageLink {
  id: string;
  label: string;
  path: string;
  tag: string;
}

export interface StudiedLanguage extends LanguageLink {
  /** Particiones del corpus de consulta, una por nivel publicado si el idioma tiene curso. */
  corpus: string[];
}

export interface CardLink {
  key: CardKey;
  title: string;
  languageId: string;
  language: string;
  group: string;
  path: string;
  fallback: boolean;
}

export interface SearchDocument extends CardLink {
  aliases?: string[];
  terms: string[];
}

/** Índice de búsqueda de un idioma: nombre y dirección de cada grupo, y en cada ficha id, título, términos y alias. */
export interface SearchShard {
  language: [id: string, label: string];
  groups: [label: string, path: string, cards: [id: string, title: string, terms: string[], aliases?: string[]][]][];
}

export interface NavigationIndex {
  locale: string;
  home: string;
  homes: LocaleDestination[];
  languages: StudiedLanguage[];
  planned: {id: string; label: string}[];
  assets: string;
  translationReleases: readonly TranslationRelease[];
  capabilities: CapabilityManifest;
}

export interface LanguageCapabilities {
  entries: number;
  fallbacks: number;
  reviewedAudio: number;
  contextual: boolean;
  practice: boolean;
  standards: boolean;
}

export interface CapabilityManifest {
  version: 1;
  locale: string;
  languages: Record<string, LanguageCapabilities>;
  deviceSpeech: 'depends-on-local-voice';
  freeTranslation: {
    engine: 'chrome-on-device';
    directions: Omit<TranslationRelease, 'evidence'>[];
  };
}

export interface GroupNavigation {
  id: string;
  label: string;
  path: string;
  cards: CardLink[];
  /** Solo en lecciones de un curso. */
  number?: number;
  goal?: string;
  writing?: string;
}

export interface CourseLevel {
  id: string;
  label: string;
  goal: string;
  words: number;
  units: {id: string; label: string; lessons: string[]}[];
}

export interface LanguageNavigation extends LanguageLink {
  groups: GroupNavigation[];
  course?: {levels: CourseLevel[]};
  direction: 'ltr' | 'rtl';
}

export interface LocaleLink {
  locale: string;
  path: string;
}

export interface LocaleDestination extends LocaleLink {
  available: boolean;
}

interface BasePage {
  path: string;
  alternates?: LocaleLink[];
  localeDestinations?: LocaleDestination[];
  contextual?: ContextSeed;
}

export type NavigationPage = BasePage & (
  | {kind: 'language'; practice?: true; standards?: true}
  | {kind: 'group'; groupId: string}
  | {kind: 'retired'}
  | {kind: 'redirect'; to: string}
  | {kind: 'fallback'; groupId: string; card: CardLink; alternates: LocaleLink[]}
  | ({kind: 'card'; groupId: string; card: CardLink; practice?: true;
      equivalents: (CardLink & {relation: Relation; note?: string})[]} & ReadingContent)
);

export type NavigationRoute = NavigationPage & {language?: LanguageNavigation};
