import {isDeepStrictEqual} from 'node:util';
import {compileContent} from '../../src/domain/content/generate.mts';
import type {CompiledOriginals, LocalizedBundle, PublicRoute} from '../../src/domain/content/generate.mts';
import {isFixture} from '../../src/domain/content/relations.mts';
import {ContentError} from '../../src/domain/content/schema.mts';
import type {AudioAsset, CardKey, EditorialContent, LanguageBundle} from '../../src/domain/content/types.mts';
import {normalizeAnswer, solutions} from '../../src/learning/exercises.mts';
import {itemId} from '../../src/learning/schedule.mts';
import type {Exercise} from '../../src/learning/types.mts';

interface DeliveryManifest {
  routes: PublicRoute[];
  standards?: Record<string, unknown[]>;
}

function checkRevision(before: number, revision: number, key: string, kind: string, previous: unknown, current: unknown) {
  if (revision < before || (revision === before && !isDeepStrictEqual(previous, current))) {
    throw new ContentError('revision', key, `${kind} publicado en revisión ${before}; actualiza la revisión y sus referencias asociadas`);
  }
}

function checkRevisions<T extends {id: string; revision?: number}>(previous: readonly T[], current: readonly T[],
  published: Record<string, unknown>, prefix: string, kind: string, reviewedText: (item: T) => unknown) {
  const byId = new Map(current.map((item) => [item.id, item]));
  for (const original of previous) {
    const key = prefix + original.id;
    const updated = byId.get(original.id);
    if (!updated || !Object.hasOwn(published, key)) continue;
    checkRevision(original.revision ?? 1, updated.revision ?? 1, key, kind, reviewedText(original), reviewedText(updated));
  }
}

function exerciseContent(exercise: Exercise, studyLanguage: string, audio?: AudioAsset) {
  const answerLang = exercise.answerIn === 'explanation' ? exercise.locale : studyLanguage;
  const normalizedSet = (answers: readonly string[]) =>
    [...new Set(answers.map((answer) => normalizeAnswer(answer, answerLang, exercise.normalization)))].sort();
  return {
    kind: exercise.kind,
    prompt: exercise.prompt,
    assessment: exercise.assessment,
    answerLang,
    ignoreCase: exercise.normalization?.ignoreCase === true,
    ignorePunctuation: exercise.normalization?.ignorePunctuation === true,
    answers: normalizedSet(solutions(exercise)),
    distractors: normalizedSet(exercise.distractors ?? []),
    tokens: exercise.tokens,
    separator: exercise.kind === 'order' ? exercise.separator ?? ' ' : undefined,
    expressions: exercise.expressionRefs.map(({id, revision}) => `${id}/${revision}`).sort(),
    competencies: [...exercise.competencyIds].sort(),
    audio: audio && {sha256: audio.sha256, lang: audio.lang},
  };
}

function checkExerciseRevisions(incumbent: LanguageBundle, delivery: LanguageBundle,
  previousFiles: ReadonlyMap<string, string>, locales: readonly string[]) {
  const prefix = `${incumbent.profile.id}/`;
  const index = (language: LanguageBundle) => {
    const audio = new Map(language.audio.map((asset) => [asset.id, asset]));
    const exercises = new Map((language.exercises ?? []).map((exercise) => [
      itemId({cardId: `${language.profile.id}/${exercise.cardId}`, exerciseId: exercise.id,
        locale: exercise.locale, revision: exercise.revision}), exercise,
    ]));
    return {audio, exercises, tag: language.profile.tag};
  };
  const before = index(incumbent);
  const after = index(delivery);
  for (const locale of locales) {
    const {exercises} = JSON.parse(previousFiles.get(`locales/${locale}.json`)!) as LocalizedBundle;
    for (const [cardId, published] of Object.entries(exercises ?? {})) {
      if (!cardId.startsWith(prefix)) continue;
      for (const {id, revision} of published) {
        const key = itemId({cardId: cardId as CardKey, exerciseId: id, locale, revision});
        const updated = after.exercises.get(key);
        if (!updated) continue;
        const original = before.exercises.get(key)!;
        checkRevision(revision, updated.revision, key, 'Ejercicio',
          exerciseContent(original, before.tag, original.audioId ? before.audio.get(original.audioId) : undefined),
          exerciseContent(updated, after.tag, updated.audioId ? after.audio.get(updated.audioId) : undefined));
      }
    }
  }
}

export function assessLanguageDelivery(base: EditorialContent, languageId: string, delivery: LanguageBundle) {
  if (delivery.profile.id !== languageId || isFixture(languageId)) {
    throw new ContentError('reference', languageId, 'la entrega debe corresponder al idioma seleccionado y usar un ID editorial');
  }
  const previousFiles = compileContent(base);
  const candidateFiles = compileContent({...base, languages: [...base.languages.filter(({profile}) => profile.id !== languageId), delivery]});
  const previous = JSON.parse(previousFiles.get('manifest.json')!) as DeliveryManifest;
  const candidate = JSON.parse(candidateFiles.get('manifest.json')!) as DeliveryManifest;
  const prefix = `${languageId}/`;
  const routes = candidate.routes.filter(({cardKey}) => cardKey.startsWith(prefix));
  const byPath = new Map(routes.map((route) => [route.path, route]));
  for (const route of previous.routes) {
    if (route.cardKey.startsWith(prefix) && byPath.get(route.path)?.cardKey !== route.cardKey) {
      throw new ContentError('route', route.path, `la entrega debe conservar la identidad publicada ${route.cardKey} y su ruta histórica`);
    }
  }
  const before = JSON.parse(previousFiles.get('originals.json')!) as CompiledOriginals;
  const after = JSON.parse(candidateFiles.get('originals.json')!) as CompiledOriginals;
  const incumbent = base.languages.find(({profile}) => profile.id === languageId);
  if (incumbent) {
    const retiredIds = new Set(incumbent.cards.filter(({status}) => status === 'retired').map(({id}) => id));
    for (const {id, status} of delivery.cards) {
      if (status !== 'retired' && retiredIds.has(id)) {
        throw new ContentError('route', `${prefix}${id}`, 'la identidad retirada debe conservarse como retired; usa otro ID para el reemplazo');
      }
    }
    checkRevisions(incumbent.expressions, delivery.expressions, before.expressions, prefix, 'Original',
      ({text, lang, segments, readings, synthesis}) => ({text, lang, segments, readings, synthesis: synthesis && synthesis.text}));
    checkRevisions(incumbent.examples, delivery.examples, before.examples, prefix, 'Ejemplo', ({expressionIds}) => expressionIds);
    checkRevisions(incumbent.cards, delivery.cards, before.cards, prefix, 'Ficha',
      ({kind, expressionIds, exampleIds, paradigm}) => ({kind, expressionIds, exampleIds, paradigm}));
    checkExerciseRevisions(incumbent, delivery, previousFiles, base.locales);
  }

  const cards = {published: 0, reviewed: 0, draft: 0, retired: 0};
  for (const card of delivery.cards) cards[card.status]++;
  cards.published = new Set(routes.filter(({kind}) => kind === 'card' || kind === 'fallback').map(({cardKey}) => cardKey)).size;
  return {
    languageId,
    profileStatus: delivery.profile.status,
    cards,
    locales: base.locales.map((locale) => ({
      locale,
      reviewed: routes.filter((route) => route.locale === locale && route.kind === 'card').length,
      fallback: routes.filter((route) => route.locale === locale && route.kind === 'fallback').length,
    })),
    verifiedAudio: Object.keys(after.audio).filter((key) => key.startsWith(prefix)).length,
    standards: candidate.standards?.[languageId]?.length ?? 0,
  };
}
