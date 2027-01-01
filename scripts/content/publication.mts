import {corpusAsset} from '../../plugins/contextual-data.mts';
import {buildNavigation} from '../../plugins/navigation-data.mts';
import {unpackCorpus} from '../../src/domain/contextual/compact.mts';
import {mergeCorpus} from '../../src/domain/contextual/lookup.mts';
import {availableCardLocales, cardRoute, expressionIdsFor, isFixture, languageIndex} from '../../src/domain/content/relations.mts';
import type {LanguageIndex} from '../../src/domain/content/relations.mts';
import type {CompiledOriginals} from '../../src/domain/content/generate.mts';
import type {AudioAsset, Card, CardKey, EditorialContent, LanguageBundle} from '../../src/domain/content/types.mts';
import {unpackSearch} from '../../src/domain/navigation/search.mts';

export const pilotId = 'zh-hans';
const pilotLocales = ['es', 'en'] as const;
const mounts = ['/', '/IDiom/'];
type IssueCode = 'profile' | 'block' | 'locale' | 'audio' | 'artifact';

export interface PublicationIssue {
  code: IssueCode;
  message: string;
  cardId?: string;
  locale?: string;
}

export interface PublicationReport {
  status: 'pending' | 'blocked' | 'ready';
  cards: number;
  audioSamples: number;
  standards: 'registered' | 'pending';
  issues: PublicationIssue[];
}

function checkAudio(language: LanguageBundle, cards: readonly Card[], index: LanguageIndex, originals: CompiledOriginals,
  issues: PublicationIssue[]) {
  // Las grabaciones son opcionales: sin ellas, la voz del dispositivo lee las fichas (ADR 0014).
  const samples = language.publication?.audioSamples;
  if (!samples) return [];
  const ids = Array.from(new Set([samples.expression, samples.phrase.audioId, ...samples.contrast]));
  const audio = new Map(ids.flatMap((id) => {
    const asset = originals.audio[`${pilotId}/${id}`];
    if (asset?.verified && !isFixture(id)) return [[id, asset] as const];
    issues.push({code: 'audio', message: `La muestra ${id} necesita un audio revisado publicado con su expresión vigente.`});
    return [];
  }));
  const expression = audio.get(samples.expression);
  if (expression && !cards.some(({expressionIds}) => expressionIds.includes(expression.expressionId))) {
    issues.push({code: 'audio', message: `La muestra de expresión ${expression.id} debe pertenecer a una ficha publicada.`});
  }
  const phrase = audio.get(samples.phrase.audioId);
  const example = index.examples.get(samples.phrase.exampleId);
  if (phrase && (!example?.expressionIds.includes(phrase.expressionId) ||
      !cards.some(({exampleIds}) => exampleIds.includes(samples.phrase.exampleId)))) {
    issues.push({code: 'audio', message: `La muestra de frase ${phrase.id} debe corresponder al ejemplo publicado ${samples.phrase.exampleId}.`});
  }
  return Array.from(audio.values());
}

function checkProjection(content: EditorialContent, files: ReadonlyMap<string, string>, index: LanguageIndex,
  cards: readonly Card[], audio: readonly AudioAsset[], locale: string, issues: PublicationIssue[]) {
  let registered = true;
  for (const base of mounts) {
    const prefix = locale === content.locales[0] ? base : `${base}${locale}/`;
    const navigation = buildNavigation(files, locale, prefix, base);
    registered &&= navigation.assets.has(`navigation/standards/${pilotId}.json`);
    if (!navigation.global.languages.some(({id}) => id === pilotId) ||
        !navigation.routes.some((route) => route.kind === 'language' && route.path === `${prefix}apuntes/${pilotId}/`)) {
      issues.push({code: 'artifact', locale, message: `${prefix} carece del índice del piloto.`});
    }

    const search = unpackSearch(JSON.parse(navigation.assets.get(`navigation/search/${pilotId}.json`) ?? '{"language":[],"groups":[]}'));
    const contextual = mergeCorpus((navigation.global.languages.find(({id}) => id === pilotId)?.corpus ?? [])
      .map((shard) => unpackCorpus(JSON.parse(navigation.assets.get(corpusAsset(shard)) ?? 'null'))));
    const routes = new Map(navigation.routes.map((route) => [route.path, route]));
    const searchable = new Map(search.map((entry) => [entry.key, entry.path]));
    const corpus = new Map(contextual.map((entry) => [entry.expression.id, entry]));
    for (const card of cards) {
      const cardId: CardKey = `${pilotId}/${card.id}`;
      const path = base + cardRoute(content, locale, card).slice(1);
      const route = routes.get(path);
      if (routes.get(`${prefix}apuntes/${pilotId}/${card.groupId}/`)?.kind !== 'group' ||
          route?.kind !== 'card' || route.card.key !== cardId || searchable.get(cardId) !== path ||
          !expressionIdsFor(card, index).every((id) => corpus.get(id)?.references.some((reference) =>
            reference.cardKey === cardId && reference.revision === card.revision && reference.path.startsWith(path + '#')))) {
        issues.push({code: 'artifact', cardId: card.id, locale, message: `${path} requiere el grupo, la ficha, la búsqueda y las referencias contextuales.`});
      }
    }
    for (const asset of audio) {
      if (!corpus.get(asset.expressionId)?.expression.audio.some(({path}) => path === base + asset.path)) {
        issues.push({code: 'artifact', locale, message: `Falta la ruta compartida de audio de ${asset.id} en ${prefix}.`});
      }
    }
  }
  return registered;
}

export function assessPilot(content: EditorialContent, files: ReadonlyMap<string, string>): PublicationReport {
  const issues: PublicationIssue[] = [];
  const language = content.languages.find(({profile}) => profile.id === pilotId);
  const cards = (language?.cards ?? []).filter((card) => card.status === 'published' && !isFixture(`${card.groupId}/${card.id}`));
  if (language?.profile.status !== 'published') {
    issues.push({code: 'profile', message: 'El perfil zh-hans está pendiente de publicación.'});
    issues.push({code: 'block', message: 'Falta el bloque inicial de fichas revisadas en es y en.'});
    return {status: 'pending', cards: 0, audioSamples: 0, standards: 'pending', issues};
  }

  const {profile} = language;
  if (profile.tag !== 'zh-Hans' || profile.script !== 'Hans' || !profile.voiceLocales.includes('zh-CN')) {
    issues.push({code: 'profile', message: 'El piloto requiere el perfil de mandarín simplificado zh-Hans y la variante de voz zh-CN.'});
  }
  if (!cards.length) issues.push({code: 'block', message: 'Falta el bloque inicial de fichas publicadas.'});
  const index = languageIndex(language);
  const originals = JSON.parse(files.get('originals.json')!) as CompiledOriginals;
  const audio = checkAudio(language, cards, index, originals, issues);
  const locales = new Map(cards.map((card) => [card.id, availableCardLocales(language, card, index)]));
  let registered = true;
  for (const locale of pilotLocales) {
    if (!content.locales.includes(locale)) {
      issues.push({code: 'locale', locale, message: `Falta el locale ${locale} en el manifiesto del sitio.`});
      registered = false;
      continue;
    }
    const available = cards.filter((card) => {
      if (locales.get(card.id)?.includes(locale)) return true;
      issues.push({code: 'locale', locale, cardId: card.id, message: `La ficha ${card.id} y sus expresiones necesitan revisión vigente en ${locale}.`});
      return false;
    });
    const hasStandards = checkProjection(content, files, index, available, audio, locale, issues);
    registered &&= hasStandards;
  }
  return {status: issues.length ? 'blocked' : 'ready', cards: cards.length, audioSamples: audio.length,
    standards: registered ? 'registered' : 'pending', issues};
}
