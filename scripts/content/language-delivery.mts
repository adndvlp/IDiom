import {isDeepStrictEqual} from 'node:util';
import {compileContent} from '../../src/domain/content/generate.mts';
import type {CompiledOriginals, PublicRoute} from '../../src/domain/content/generate.mts';
import {isFixture} from '../../src/domain/content/relations.mts';
import {ContentError} from '../../src/domain/content/schema.mts';
import type {EditorialContent, LanguageBundle} from '../../src/domain/content/types.mts';

interface DeliveryManifest {
  routes: PublicRoute[];
  standards?: Record<string, unknown[]>;
}

function checkRevisions<T extends {id: string; revision?: number}>(previous: readonly T[], current: readonly T[],
  published: Record<string, unknown>, prefix: string, kind: string, reviewedText: (item: T) => unknown) {
  const byId = new Map(current.map((item) => [item.id, item]));
  for (const original of previous) {
    const key = prefix + original.id;
    const updated = byId.get(original.id);
    if (!updated || !Object.hasOwn(published, key)) continue;
    const revision = updated.revision ?? 1;
    const before = original.revision ?? 1;
    if (revision < before || (revision === before && !isDeepStrictEqual(reviewedText(original), reviewedText(updated)))) {
      throw new ContentError('revision', key, `${kind} publicado en revisión ${before}; actualiza la revisión del original y sus revisiones asociadas`);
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
    checkRevisions(incumbent.expressions, delivery.expressions, before.expressions, prefix, 'Original',
      ({text, lang, segments, readings, synthesis}) => ({text, lang, segments, readings, synthesis: synthesis && synthesis.text}));
    checkRevisions(incumbent.examples, delivery.examples, before.examples, prefix, 'Ejemplo', ({expressionIds}) => expressionIds);
    checkRevisions(incumbent.cards, delivery.cards, before.cards, prefix, 'Ficha',
      ({kind, expressionIds, exampleIds, paradigm}) => ({kind, expressionIds, exampleIds, paradigm}));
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
