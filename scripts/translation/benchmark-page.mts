import {browserIdentity, browserTranslation, nativeTranslator, translationErrorKind} from '../../src/services/translation/browser.mts';
import type {Capability, TranslationProvider} from '../../src/services/translation/types.mts';
import {measureTranslation, translationStep} from './benchmark.mts';
import type {BenchmarkInput} from './benchmark.mts';

interface Configuration {
  input: BenchmarkInput;
  capability: Capability;
  providerFor: () => TranslationProvider;
  allowDownload: boolean;
}

let configured: Configuration | undefined;
let preparation: ReturnType<typeof prepareResources> | undefined;

async function prepareResources({input, providerFor}: Configuration) {
  const provider = providerFor();
  const start = performance.now();
  let progress: number | null = null;
  try {
    await translationStep((signal) => provider.prepare(input.source, input.target, signal, (loaded, total) => {
      if (total && loaded <= total) progress = Math.max(progress ?? 0, loaded / total);
    }));
    return {status: 'prepared' as const, elapsedMs: Math.round(performance.now() - start), progress};
  } catch (error) {
    return {status: 'error' as const, kind: translationErrorKind(error)};
  } finally {
    await provider.dispose();
  }
}

document.querySelector('button')!.addEventListener('click', () => {
  if (!configured || preparation) return;
  const {capability, allowDownload} = configured;
  if (capability === 'ready' || (capability === 'download-required' && allowDownload)) {
    preparation = prepareResources(configured);
  }
});

const pageBenchmark = {
  async configure(input: BenchmarkInput, version: string, allowDownload: boolean) {
    const api = nativeTranslator();
    const identity = browserIdentity();
    const providerFor = () => browserTranslation({version, source: input.source, target: input.target}, api);
    const provider = providerFor();
    let capability: Capability = 'error';
    try {
      capability = await translationStep(() => provider.availability(input.source, input.target));
    } catch (error) {
      return {capability, platform: identity?.platform ?? null, mobile: identity?.mobile ?? null,
        failure: translationErrorKind(error)};
    } finally {
      await provider.dispose();
    }
    configured = {input, capability, providerFor, allowDownload};
    return {capability, platform: identity?.platform ?? null, mobile: identity?.mobile ?? null};
  },
  async preparation() {
    const pending = preparation;
    if (!pending) throw new Error('Preparación pendiente.');
    return pending;
  },
  async measure() {
    if (!configured || (await preparation)?.status !== 'prepared' || navigator.onLine) {
      throw new Error('La medición requiere recursos preparados y el contexto offline.');
    }
    try {
      return {status: 'measured' as const, metrics: await measureTranslation(configured.input, configured.providerFor)};
    } catch (error) {
      return {status: 'error' as const, kind: translationErrorKind(error)};
    }
  },
};

declare global {
  interface Window {
    idiomTranslationBenchmark: typeof pageBenchmark;
  }
}

window.idiomTranslationBenchmark = pageBenchmark;
