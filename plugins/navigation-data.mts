import type {CardKey, Course, LanguageProfile, Lesson, LocalizedText, Relation, UniversalConcept} from '../src/domain/content/types.mts';
import type {CompiledOriginals, LocalizedBundle, PublicRoute} from '../src/domain/content/generate.mts';
import type {CapabilityManifest, CardLink, LanguageNavigation, LocaleDestination, NavigationIndex, NavigationRoute, SearchDocument} from '../src/domain/navigation/types.mts';
import type {TranslationRelease} from '../src/domain/translation/policy.mts';
import {unpackCorpus} from '../src/domain/contextual/compact.mts';
import {packSearch} from '../src/domain/navigation/search.mts';
import {projectReading} from './reading-data.mts';
import {corpusAsset, corpusPayload} from './contextual-data.mts';
import type {AgendaItem, PracticeExercise} from '../src/learning/types.mts';
import type {CompiledEdition} from '../src/domain/standards/types.mts';
import {projectCoverage} from './coverage-data.mts';

interface Manifest {
  locales: string[];
  languages: Record<string, LanguageProfile>;
  languageOrder: string[];
  plannedLanguages: string[];
  standards?: Record<string, CompiledEdition[]>;
  courses?: Record<string, Course>;
  routes: PublicRoute[];
  conceptMappings: Record<string, Record<string, {relation: Relation; cardKeys: CardKey[]; noteKey?: string}>>;
}

export const navigationInputs = (locale: string) =>
  ['manifest.json', 'originals.json', 'curriculum.json', `locales/${locale}.json`, `search/${locale}.json`];

export const capabilityPath = 'navigation/capabilities.json';
export const languagePath = (id: string) => `navigation/languages/${id}.json`;

export function projectCapabilities(navigation: ReturnType<typeof buildNavigation>,
  releases: readonly TranslationRelease[]): CapabilityManifest {
  const {global, assets, routes} = navigation;
  const languages = new Map(global.languages.map(({id, corpus}) => [id, {
    entries: 0,
    fallbacks: 0,
    audio: new Set<string>(),
    contextual: corpus.some((shard) => unpackCorpus(JSON.parse(assets.get(corpusAsset(shard))!)).length > 0),
    practice: assets.has(`navigation/review/${id}.json`),
    standards: assets.has(`navigation/standards/${id}.json`),
  }]));
  for (const route of routes) {
    if (route.kind !== 'card' && route.kind !== 'fallback') continue;
    const language = languages.get(route.card.languageId)!;
    if (route.kind === 'fallback') {
      language.fallbacks++;
      continue;
    }
    language.entries++;
    for (const expression of Object.values(route.expressions)) {
      for (const asset of expression.audio) language.audio.add(asset.path);
    }
  }
  return {
    version: 1,
    locale: global.locale,
    languages: Object.fromEntries([...languages].map(([id, {audio, ...counts}]) => [id, {...counts, reviewedAudio: audio.size}])),
    deviceSpeech: 'depends-on-local-voice',
    freeTranslation: {
      engine: 'chrome-on-device',
      directions: releases.map(({evidence: _, ...direction}) => direction),
    },
  };
}

export function buildNavigation(files: ReadonlyMap<string, string>, locale: string, base: string, siteBase?: string) {
  function read<T>(name: string): T {
    const json = files.get(name);
    if (json === undefined) throw new Error(`Archivo generado ausente: ${name}`);
    return JSON.parse(json) as T;
  }
  const manifest = read<Manifest>('manifest.json');
  const originals = read<CompiledOriginals>('originals.json');
  const {concepts} = read<{concepts: Record<string, UniversalConcept>}>('curriculum.json');
  const local = read<LocalizedBundle>(`locales/${locale}.json`);
  const practiceLanguages = new Set(Object.keys(local.exercises ?? {}).map((key) => key.split('/')[0]));
  const agenda = new Map<string, AgendaItem[]>();
  const practiceAssets = new Map<string, string>();
  const localePrefix = (value: string) => value === manifest.locales[0] ? '/' : `/${value}/`;
  const prefix = localePrefix(locale);
  const root = siteBase ?? (prefix !== '/' && base.endsWith(prefix) ? base.slice(0, 1 - prefix.length) : base);
  const mount = (path: string, value: string) => value === locale
    ? base + path.slice(localePrefix(value).length) : root + path.slice(1);
  const languageNames = new Intl.DisplayNames([locale], {type: 'language', fallback: 'none'});
  function label(kind: 'language' | 'group', id: string) {
    const explicit = local.ui[`${kind}.${id}.label`];
    const tag = kind === 'language' ? manifest.languages[id]?.tag : undefined;
    return explicit ?? (tag ? languageNames.of(tag) : undefined) ?? id;
  }
  const lessons = new Map<string, Lesson>();
  const lessonOrder = new Map<string, number>();
  const lessonShard = new Map<string, string>();
  for (const [id, {levels}] of Object.entries(manifest.courses ?? {})) {
    for (const level of levels) {
      for (const lesson of level.units.flatMap((unit) => unit.lessons)) {
        lessons.set(`${id}/${lesson.id}`, lesson);
        lessonShard.set(`${id}/${lesson.id}`, `${id}/${level.id}`);
        for (const [index, cardId] of lesson.cardIds.entries()) lessonOrder.set(`${id}/${cardId}`, index);
      }
    }
  }
  // Un locale sin traducción del curso muestra el texto del idioma principal del sitio.
  const localText = (text: LocalizedText) => text[locale] ?? text[manifest.locales[0]] ?? Object.values(text)[0];
  function groupLabel(languageId: string, groupId: string) {
    const lesson = lessons.get(`${languageId}/${groupId}`);
    return lesson ? localText(lesson.title) : label('group', groupId);
  }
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
      language: label('language', languageId), group: groupLabel(languageId, groupId), path, fallback: route.kind === 'fallback'};
    const groupOrder = card.conceptIds.map((key) => concepts[key]).filter((concept) => concept?.groupId === groupId);
    order.set(link.key, lessonOrder.get(link.key) ?? (card.kind === 'overview' ? -1 : Math.min(...groupOrder.map((concept) => concept.order))));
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
      const lesson = lessons.get(`${id}/${groupId}`);
      return [{id: groupId, label: groupLabel(id, groupId), path: `${languageIndex(id)}${groupId}/`, cards: entries,
        ...(lesson && {number: lesson.number, goal: localText(lesson.goal), writing: lesson.writing || undefined})}];
    });
    const {direction, tag} = manifest.languages[id];
    const course = manifest.courses?.[id];
    const language = {id, label: label('language', id), path: languageIndex(id), groups, direction, tag,
      ...(course && {course: {levels: course.levels.map((level) => ({id: level.id, label: localText(level.label), goal: localText(level.goal),
        words: level.target.words, units: level.units.map((unit) => ({id: unit.id, label: localText(unit.label),
          lessons: unit.lessons.map((lesson) => lesson.id)}))}))}})};
    languages.set(id, language);
    routes.push({kind: 'language', path: language.path, language, localeDestinations: sharedDestinations(language.path),
      ...(practiceLanguages.has(id) ? {practice: true as const} : {}),
      ...(manifest.standards?.[id]?.length ? {standards: true as const} : {})});
    for (const group of groups) routes.push({kind: 'group', path: group.path, groupId: group.id, language,
      localeDestinations: sharedDestinations(group.path)});
  }

  for (const route of localRoutes) {
    const path = mount(route.path, locale);
    const language = languages.get(route.cardKey.split('/')[0]);
    if (route.kind === 'redirect') {
      routes.push({kind: 'redirect', path, to: mount(route.to, locale)});
      // El índice de un grupo que ya no existe lleva al curso.
      const group = path.replace(/[^/]+\/$/, '');
      if (language && !routes.some((entry) => entry.path === group)) routes.push({kind: 'redirect', path: group, to: language.path});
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
    const contextual = {languageId: card.languageId, cardKey: route.cardKey,
      shard: lessonShard.get(`${card.languageId}/${card.groupId}`) ?? card.languageId, expressionId: card.expressionIds[0] ??
      card.exampleIds.map((id) => originals.examples[`${card.languageId}/${id}`].expressionIds[0]).find(Boolean)};
    const page = {path, language, card: link, groupId: card.groupId, alternates: translations, localeDestinations, contextual};
    if (route.kind === 'fallback') {
      routes.push({...page, kind: 'fallback'});
      continue;
    }
    const reading = projectReading(route.cardKey, manifest.languages[card.languageId], root, originals, local, cards, destinations);
    const exercises = local.exercises?.[route.cardKey];
    if (exercises) {
      const entries = agenda.get(card.languageId) ?? [];
      const payload: PracticeExercise[] = exercises.map(({id, answerIn, audioId, ...exercise}) => {
        const identity = {cardId: route.cardKey, exerciseId: id, locale, revision: exercise.revision};
        entries.push({...identity, kind: exercise.kind, title: link.title, path});
        const asset = audioId ? originals.audio[`${card.languageId}/${audioId}`] : undefined;
        const audio = asset && {url: root + asset.path, lang: asset.lang, origin: asset.kind,
          transcript: originals.expressions[`${card.languageId}/${asset.expressionId}`].text};
        return {...exercise, ...identity, answerLang: answerIn === 'explanation' ? locale : language!.tag, audio};
      });
      agenda.set(card.languageId, entries);
      practiceAssets.set(`navigation/practice/${route.cardKey}.json`, JSON.stringify(payload));
    }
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
    routes.push({...page, ...reading, kind: 'card', equivalents: [...equivalents.values()],
      ...(exercises ? {practice: true as const} : {})});
  }

  const corpora = corpusPayload(routes, originals, local, languages.keys());
  const levelOrder = [...new Set(lessonShard.values())];
  const corpus = (id: string) => [...corpora.get(id)!.keys()].sort((a, b) => levelOrder.indexOf(a) - levelOrder.indexOf(b));
  const global: Omit<NavigationIndex, 'translationReleases' | 'capabilities'> = {locale, home: base, homes: sharedDestinations(base), assets: `${base}navigation/`,
    languages: [...languages.values()].map(({id, label, path, tag}) => ({id, label, path, tag, corpus: corpus(id)})),
    planned: manifest.plannedLanguages.map((id) => ({id, label: label('language', id)}))};
  const shards = new Map<string, SearchDocument[]>([...languages.keys()].map((id) => [id, []]));
  for (const {cardKey, terms, aliases} of read<{cardKey: CardKey; terms: string[]; aliases?: string[]}[]>(`search/${locale}.json`)) {
    const card = cards.get(cardKey);
    if (card && !card.fallback) shards.get(card.languageId)?.push({...card, terms, aliases});
  }
  const assets = new Map<string, string>([['navigation/cards.json', JSON.stringify(Object.fromEntries(cards))]]);
  for (const [id, entries] of shards) assets.set(`navigation/search/${id}.json`,
    JSON.stringify(packSearch(id, languages.get(id)!.label, entries)));
  for (const [shard, payload] of [...corpora.values()].flatMap((shards) => [...shards])) assets.set(corpusAsset(shard), payload);
  for (const [path, payload] of practiceAssets) assets.set(path, payload);
  for (const [id, entries] of agenda) assets.set(`navigation/review/${id}.json`, JSON.stringify(entries));
  for (const id of languages.keys()) {
    const editions = manifest.standards?.[id];
    if (editions?.length) assets.set(`navigation/standards/${id}.json`,
      JSON.stringify(projectCoverage(id, editions, local, cards, originals.audio)));
  }
  // El navegador pide los datos de cada página a su lado, y los de su idioma una vez (ADR 0018).
  for (const [id, language] of languages) assets.set(languagePath(id), JSON.stringify(language));
  for (const {language: _, ...page} of routes) {
    if (!page.path.startsWith(`${base}apuntes/`)) throw new Error(`Página de contenido fuera de apuntes: ${page.path}`);
    assets.set(`${page.path.slice(base.length)}page.json`, JSON.stringify(page));
  }
  const audio = [...new Map(Object.values(originals.audio).map(({path, sha256}) => [path, sha256])).entries()];
  return {global, routes, assets, audio};
}
