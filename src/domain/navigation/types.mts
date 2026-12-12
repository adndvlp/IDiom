import type {CardKey, Relation} from '../content/types.mts';
import type {ReadingContent} from '../reading/types.mts';
import type {ContextSeed} from '../contextual/types.mts';

export interface LanguageLink {
  id: string;
  label: string;
  path: string;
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

export interface NavigationIndex {
  locale: string;
  home: string;
  homes: LocaleDestination[];
  languages: LanguageLink[];
  planned: {id: string; label: string}[];
  assets: string;
}

export interface GroupNavigation {
  id: string;
  label: string;
  path: string;
  cards: CardLink[];
}

export interface LanguageNavigation extends LanguageLink {
  groups: GroupNavigation[];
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
  | {kind: 'language'}
  | {kind: 'group'; groupId: string}
  | {kind: 'retired'}
  | {kind: 'redirect'; to: string}
  | {kind: 'fallback'; groupId: string; card: CardLink; alternates: LocaleLink[]}
  | ({kind: 'card'; groupId: string; card: CardLink;
      equivalents: (CardLink & {relation: Relation; note?: string})[]} & ReadingContent)
);

export type NavigationRoute = NavigationPage & {language?: LanguageNavigation};
