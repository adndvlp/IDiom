import {canonicalTag, codePointCount, translationTimeout} from '../../src/domain/translation/policy.mts';
import type {TranslationProvider} from '../../src/services/translation/types.mts';

export interface BenchmarkInput {
  version: 1;
  source: string;
  target: string;
  text: string;
  editedText: string;
}

const sampleLength = 100;
const runs = 10;

function validSample(value: unknown): value is string {
  return typeof value === 'string' && Boolean(value.trim()) && codePointCount(value) === sampleLength;
}

export function translationBenchmarkInput(value: unknown): BenchmarkInput {
  const fields = ['version', 'source', 'target', 'text', 'editedText'];
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).some((key) => !fields.includes(key))) {
    throw new Error('Se esperaba un archivo de muestras de desarrollo de traducción v1.');
  }
  const {version, source, target, text, editedText} = value as Record<string, unknown>;
  if (version !== 1 || !canonicalTag(source) || !canonicalTag(target) || source === target) {
    throw new Error('Se requiere una dirección v1 con etiquetas BCP 47 canónicas y distintas.');
  }
  if (!validSample(text) || !validSample(editedText) || text.normalize() === editedText.normalize()) {
    throw new Error(`Se requieren dos muestras de desarrollo distintas y de ${sampleLength} puntos de código cada una.`);
  }
  return {version, source, target, text, editedText};
}

export async function translationStep<T>(run: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const signal = AbortSignal.timeout(translationTimeout);
  const expired = new Promise<never>((_, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason), {once: true});
  });
  return Promise.race([run(signal), expired]);
}

function percentiles(times: number[]) {
  const ordered = [...times].sort((a, b) => a - b);
  const percentile = (rank: number) => Math.round(ordered[Math.ceil(rank * ordered.length) - 1] * 100) / 100;
  return {samples: times.length, p50Ms: percentile(0.5), p95Ms: percentile(0.95)};
}

export async function measureTranslation(input: BenchmarkInput, providerFor: () => TranslationProvider,
  now = () => performance.now()) {
  const {source, target, text, editedText} = input;
  const cold = [];
  const warm = [];
  let editedOutputChanged = false;
  let cancellationObserved = false;
  for (let run = 0; run < runs; run++) {
    const provider = providerFor();
    try {
      const sample = run % 2 === 0 ? text : editedText;
      const translate = (suffix: string, value: string, signal: AbortSignal) =>
        provider.translate({requestId: `${run}-${suffix}`, source, target, text: value}, signal);
      const started = now();
      await translationStep((signal) => provider.prepare(source, target, signal, () => {}));
      const first = await translationStep((signal) => translate('cold', sample, signal));
      cold.push(now() - started);
      const warmed = now();
      await translationStep((signal) => translate('warm', sample, signal));
      warm.push(now() - warmed);

      if (run === 0) {
        const edited = await translationStep((signal) => translate('edited', editedText, signal));
        editedOutputChanged = edited.text !== first.text;
        const controller = new AbortController();
        const cancelled = translate('cancelled', sample, controller.signal);
        controller.abort();
        cancellationObserved = await translationStep(() => cancelled).then(() => false, (error) => {
          if (!(error instanceof DOMException) || error.name !== 'AbortError') throw error;
          return true;
        });
      }
    } finally {
      await provider.dispose();
    }
  }
  return {cold: percentiles(cold), warm: percentiles(warm), editedOutputChanged, cancellationObserved};
}
