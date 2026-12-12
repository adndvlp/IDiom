import type {MarkdownNode} from '../content/markdown.mts';
import type {CardKey, Relation} from '../content/types.mts';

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
}

export type NavigationPage = BasePage & (
  | {kind: 'language'}
  | {kind: 'group'; groupId: string}
  | {kind: 'retired'}
  | {kind: 'redirect'; to: string}
  | {kind: 'fallback'; groupId: string; card: CardLink; alternates: LocaleLink[]}
  | {kind: 'card'; groupId: string; card: CardLink; definition: MarkdownNode[];
      expressions: {id: string; lang: string; direction: 'ltr' | 'rtl'; text: string}[];
      references: Record<string, CardLink | {path: string}>;
      equivalents: (CardLink & {relation: Relation; note?: string})[]}
);

export type NavigationRoute = NavigationPage & {language?: LanguageNavigation};
