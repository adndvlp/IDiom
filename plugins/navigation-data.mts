import type {MarkdownNode} from '../src/domain/content/markdown.mts';
import type {Card, CardKey, Expression, LanguageProfile, Relation, UniversalConcept} from '../src/domain/content/types.mts';
import type {PublicRoute} from '../src/domain/content/generate.mts';
import type {CardLink, LanguageNavigation, LocaleDestination, NavigationIndex, NavigationRoute, SearchDocument} from '../src/domain/navigation/types.mts';

interface Manifest {
  locales: string[];
  languages: Record<string, LanguageProfile>;
  languageOrder: string[];
  plannedLanguages: string[];
  routes: PublicRoute[];
  conceptMappings: Record<string, Record<string, {relation: Relation; cardKeys: CardKey[]; noteKey?: string}>>;
}

interface LocalContent {
  ui: Record<string, string>;
  cards: Record<string, {title: string; definition: MarkdownNode[]}>;
  mappingNotes: Record<string, string>;
}

function *internalLinks(nodes: MarkdownNode[]): Generator<string> {
  for (const node of nodes) {
    if (node.type === 'link' && node.url.startsWith('card:')) yield node.url.slice(5);
    if ('children' in node) yield* internalLinks(node.children);
  }
}

export const navigationInputs = (locale: string) =>
  ['manifest.json', 'originals.json', 'curriculum.json', `locales/${locale}.json`, `search/${locale}.json`];

export function buildNavigation(files: ReadonlyMap<string, string>, locale: string, base: string, siteBase?: string) {
  function read<T>(name: string): T {
    const json = files.get(name);
    if (json === undefined) throw new Error(`Archivo generado ausente: ${name}`);
    return JSON.parse(json) as T;
  }
  const manifest = read<Manifest>('manifest.json');
  const originals = read<{cards: Record<string, Card>; expressions: Record<string, Expression>}>('originals.json');
  const {concepts} = read<{concepts: Record<string, UniversalConcept>}>('curriculum.json');
  const local = read<LocalContent>(`locales/${locale}.json`);
  const localePrefix = (value: string) => value === manifest.locales[0] ? '/' : `/${value}/`;
  const prefix = localePrefix(locale);
  const root = siteBase ?? (prefix !== '/' && base.endsWith(prefix) ? base.slice(0, 1 - prefix.length) : base);
  const mount = (path: string, value: string) => value === locale
    ? base + path.slice(localePrefix(value).length) : root + path.slice(1);
  const label = (kind: 'language' | 'group', id: string) => local.ui[`${kind}.${id}.label`] ?? id;
  const languageIndex = (id: string) => `${base}apuntes/${id}/`;
  const sharedDestinations = (path: string): LocaleDestination[] => manifest.locales.map((target) => ({
    locale: target, path: mount(`${localePrefix(target)}${path.slice(base.length)}`, target), available: true,
  }));
  const routes: NavigationRoute[] = [];
  const cards = new Map<string, CardLink>();
  const order = new Map<string, number>();
  const groupsByLanguage = new Map<string, Map<string, CardLink[]>>();
  const localizedRoutes = new Map<string, LocaleDestination[]>();
  const destinations = new Map<string, {path: string}>();
  const localRoutes = manifest.routes.filter((route) => route.locale === locale);

  for (const route of manifest.routes) {
    if (route.kind === 'redirect') continue;
    const entries = localizedRoutes.get(route.cardKey) ?? [];
    entries.push({locale: route.locale, path: mount(route.path, route.locale), available: route.kind !== 'fallback'});
    localizedRoutes.set(route.cardKey, entries);
  }
  for (const route of localRoutes) {
    const path = mount(route.path, locale);
    if (route.kind === 'redirect' || route.kind === 'retired') {
      // A moved current card already has a canonical entry below.
      if (!originals.cards[route.cardKey] && !destinations.has(route.cardKey)) destinations.set(route.cardKey, {path});
      continue;
    }
    const card = originals.cards[route.cardKey];
    if (!card || cards.has(route.cardKey)) throw new Error(`Identidad de navegación inválida: ${route.cardKey}`);
    const {languageId, groupId, id} = card;
    const link: CardLink = {key: route.cardKey, title: local.cards[route.cardKey]?.title ?? id, languageId,
      language: label('language', languageId), group: label('group', groupId), path, fallback: route.kind === 'fallback'};
    const groupOrder = card.conceptIds.map((key) => concepts[key]).filter((concept) => concept?.groupId === groupId);
    order.set(link.key, card.kind === 'overview' ? -1 : Math.min(...groupOrder.map((concept) => concept.order)));
    cards.set(link.key, link);
    destinations.set(link.key, link);
    const groups = groupsByLanguage.get(languageId) ?? new Map<string, CardLink[]>();
    const entries = groups.get(groupId) ?? [];
    entries.push(link);
    groups.set(groupId, entries);
    groupsByLanguage.set(languageId, groups);
  }

  const languages = new Map<string, LanguageNavigation>();
  for (const id of manifest.languageOrder) {
    const byGroup = groupsByLanguage.get(id);
    const groups = manifest.languages[id].groupOrder.flatMap((groupId) => {
      const entries = byGroup?.get(groupId);
      if (!entries?.length) return [];
      entries.sort((a, b) => (order.get(a.key)! - order.get(b.key)!) || (a.key < b.key ? -1 : 1));
      return [{id: groupId, label: label('group', groupId), path: `${languageIndex(id)}${groupId}/`, cards: entries}];
    });
    const language = {id, label: label('language', id), path: languageIndex(id), groups};
    languages.set(id, language);
    routes.push({kind: 'language', path: language.path, language, localeDestinations: sharedDestinations(language.path)});
    for (const group of groups) routes.push({kind: 'group', path: group.path, groupId: group.id, language,
      localeDestinations: sharedDestinations(group.path)});
  }

  for (const route of localRoutes) {
    const path = mount(route.path, locale);
    const language = languages.get(route.cardKey.split('/')[0]);
    if (route.kind === 'redirect') {
      routes.push({kind: 'redirect', path, to: mount(route.to, locale)});
      continue;
    }
    const localeDestinations = localizedRoutes.get(route.cardKey)!;
    if (route.kind === 'retired') {
      routes.push({kind: 'retired', path, language, localeDestinations});
      continue;
    }
    const card = originals.cards[route.cardKey];
    const link = cards.get(route.cardKey)!;
    const translations = localeDestinations.filter((item) => item.locale !== locale && item.available)
      .map(({locale: target, path: href}) => ({locale: target, path: href}));
    const page = {path, language, card: link, groupId: card.groupId, alternates: translations, localeDestinations};
    if (route.kind === 'fallback') {
      routes.push({...page, kind: 'fallback'});
      continue;
    }
    const definition = local.cards[route.cardKey].definition;
    const references = Object.fromEntries([...internalLinks(definition)].map((key) => [key, destinations.get(key)]));
    const expressions = card.expressionIds.map((id) => {
      const {lang, text} = originals.expressions[`${card.languageId}/${id}`];
      return {id, lang, text, direction: manifest.languages[card.languageId].direction};
    });
    const equivalents = new Map<string, NonNullable<Extract<NavigationRoute, {kind: 'card'}>['equivalents']>[number]>();
    for (const target of manifest.languageOrder) {
      if (target === card.languageId) continue;
      for (const concept of card.conceptIds) {
        const mapping = manifest.conceptMappings[target]?.[concept];
        if (!mapping) continue;
        for (const key of mapping.cardKeys) {
          const candidate = cards.get(key);
          if (candidate && !equivalents.has(key)) equivalents.set(key, {...candidate, relation: mapping.relation,
            note: mapping.noteKey ? local.mappingNotes[`${target}/${mapping.noteKey}`] : undefined});
        }
      }
    }
    routes.push({...page, kind: 'card', definition, references: Object.fromEntries(
      Object.entries(references).filter((entry): entry is [string, {path: string}] => entry[1] !== undefined)),
    expressions, equivalents: [...equivalents.values()]});
  }

  const global: NavigationIndex = {locale, home: base, homes: sharedDestinations(base), assets: `${base}navigation/`,
    languages: [...languages.values()].map(({id, label, path}) => ({id, label, path})),
    planned: manifest.plannedLanguages.map((id) => ({id, label: label('language', id)}))};
  const shards = new Map<string, SearchDocument[]>([...languages.keys()].map((id) => [id, []]));
  for (const {cardKey, terms, aliases} of read<{cardKey: CardKey; terms: string[]; aliases?: string[]}[]>(`search/${locale}.json`)) {
    const card = cards.get(cardKey);
    if (card && !card.fallback) shards.get(card.languageId)?.push({...card, terms, aliases});
  }
  const assets = new Map<string, string>([['navigation/cards.json', JSON.stringify(Object.fromEntries(cards))]]);
  for (const [id, entries] of shards) assets.set(`navigation/search/${id}.json`, JSON.stringify(entries));
  return {global, routes, assets};
}
