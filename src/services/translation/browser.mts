import {codePointCount, translationLimit} from '../../domain/translation/policy.mts';
import type {TranslationRelease} from '../../domain/translation/policy.mts';
import type {Capability, TranslationProvider} from './types.mts';

type NativePair = {sourceLanguage: string; targetLanguage: string};

interface NativeTranslator extends NativePair {
  translate(text: string, options: {signal: AbortSignal}): Promise<string>;
  destroy(): void;
}

interface TranslatorAPI {
  availability(pair: NativePair): Promise<string>;
  create(options: NativePair & {signal: AbortSignal; monitor: (events: EventTarget) => void}): Promise<NativeTranslator>;
}

interface BrowserIdentity {
  platform: string;
  mobile: boolean;
  getHighEntropyValues(hints: string[]): Promise<{fullVersionList?: {brand: string; version: string}[]}>;
}

export function browserIdentity() {
  return (navigator as Navigator & {userAgentData?: BrowserIdentity}).userAgentData;
}

export function nativeTranslator() {
  const api = (globalThis as typeof globalThis & {Translator?: TranslatorAPI}).Translator;
  return globalThis.isSecureContext && typeof api?.availability === 'function' && typeof api.create === 'function' ? api : undefined;
}

export async function findBrowserRelease(releases: readonly TranslationRelease[], identity: BrowserIdentity | undefined,
  source: string, target: string): Promise<TranslationRelease | undefined> {
  if (!identity || typeof identity.getHighEntropyValues !== 'function') return;
  const relevant = releases.filter((item) => item.source === source && item.target === target &&
    item.platform === identity.platform && item.mobile === identity.mobile);
  if (!relevant.length) return;
  const {fullVersionList} = await identity.getHighEntropyValues(['fullVersionList']);
  const brand = fullVersionList?.find(({brand}) => brand === 'Google Chrome');
  if (!brand || fullVersionList?.some(({brand}) =>
    brand !== 'Google Chrome' && brand !== 'Chromium' && !/^Not[^a-z0-9]*A[^a-z0-9]*Brand$/i.test(brand))) return;
  return relevant.find(({version}) => version === brand.version);
}

export function translationErrorKind(error: unknown): 'unsupported' | 'quota' | 'timeout' | 'error' {
  const name = error instanceof Error || error instanceof DOMException ? error.name : '';
  if (name === 'NotSupportedError' || name === 'NotAllowedError' || name === 'SecurityError') return 'unsupported';
  if (name === 'QuotaExceededError') return 'quota';
  if (name === 'TimeoutError') return 'timeout';
  return 'error';
}

export function browserTranslation(release: Pick<TranslationRelease, 'source' | 'target' | 'version' | 'pivot'>,
  api?: TranslatorAPI): TranslationProvider {
  const pair = {sourceLanguage: release.source, targetLanguage: release.target};
  const matches = (source: string, target: string) => source === pair.sourceLanguage && target === pair.targetLanguage;
  const info = {id: 'chrome-translator', version: release.version, mode: 'local' as const, license: 'browser-managed'};
  let session: NativeTranslator | undefined;
  let preparing: AbortController | undefined;
  let disposed = false;

  return {
    info,
    async availability(source, target): Promise<Capability> {
      if (disposed || !matches(source, target)) return 'disabled';
      if (session) return 'ready';
      if (!api) return 'unsupported';
      try {
        const state = await api.availability(pair);
        if (state === 'available') return 'ready';
        if (state === 'downloadable' || state === 'downloading') return 'download-required';
        return 'unsupported';
      } catch (error) {
        return translationErrorKind(error) === 'unsupported' ? 'unsupported' : 'error';
      }
    },
    async prepare(source, target, signal, onProgress) {
      signal.throwIfAborted();
      if (disposed || !api || !matches(source, target)) throw new DOMException('Translation pair unavailable', 'NotSupportedError');
      if (session) return;
      preparing?.abort();
      const current = new AbortController();
      preparing = current;
      const preparationSignal = AbortSignal.any([signal, current.signal]);
      try {
        const translator = await api.create({...pair, signal: preparationSignal, monitor(events) {
          events.addEventListener('downloadprogress', (event) => {
            const {loaded, total, lengthComputable} = event as ProgressEvent;
            if (preparing === current && !preparationSignal.aborted && Number.isFinite(loaded) && loaded >= 0) {
              onProgress(loaded, lengthComputable && Number.isFinite(total) && total > 0 ? total : undefined);
            }
          }, {signal: preparationSignal});
        }});
        if (preparationSignal.aborted || !matches(translator.sourceLanguage, translator.targetLanguage)) {
          translator.destroy();
          preparationSignal.throwIfAborted();
          throw new DOMException('Unexpected translation direction', 'NotSupportedError');
        }
        session = translator;
      } finally {
        if (preparing === current) preparing = undefined;
      }
    },
    async translate(request, signal) {
      signal.throwIfAborted();
      const {source, target, requestId, text} = request;
      if (!session || !matches(source, target)) throw new DOMException('Translation pair not prepared', 'NotSupportedError');
      if (!text.trim() || codePointCount(text) > translationLimit) throw new RangeError('Invalid translation length');
      const translator = session;
      const output = await translator.translate(text, {signal});
      signal.throwIfAborted();
      if (session !== translator) throw new DOMException('Translation session closed', 'AbortError');
      if (typeof output !== 'string' || !output.trim()) throw new DOMException('Empty translation', 'OperationError');
      return {requestId, source, target, text: output, provider: info, machine: true, ...(release.pivot ? {pivot: release.pivot} : {})};
    },
    async dispose() {
      disposed = true;
      preparing?.abort();
      const previous = session;
      session = undefined;
      previous?.destroy();
    },
  };
}
