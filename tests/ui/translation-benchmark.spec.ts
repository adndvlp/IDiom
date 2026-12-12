import {expect, test} from '@playwright/test';
import type {BrowserContext} from '@playwright/test';
import {translationBenchmarkInput} from '../../scripts/translation/benchmark.mts';
import {benchmarkInBrowser} from '../../scripts/translation/benchmark-browser.mts';

const input = translationBenchmarkInput({
  version: 1,
  source: 'es',
  target: 'zh-Hans',
  text: '🧪'.repeat(100),
  editedText: '🧪'.repeat(99) + '1',
});

async function useTestTranslator(context: BrowserContext, availability: string, failTranslation = false) {
  const preparations: {online: boolean; activated: boolean}[] = [];
  await context.exposeFunction('recordBenchmarkPreparation', (online: boolean, activated: boolean) => {
    preparations.push({online, activated});
  });
  await context.addInitScript(({availability, failTranslation}) => {
    const record = (window as typeof window & {
      recordBenchmarkPreparation: (online: boolean, activated: boolean) => Promise<void>;
    }).recordBenchmarkPreparation;
    Object.defineProperty(window, 'Translator', {value: {
      availability: async () => availability,
      async create({sourceLanguage, targetLanguage}: {sourceLanguage: string; targetLanguage: string}) {
        await record(navigator.onLine, navigator.userActivation.isActive);
        return {
          sourceLanguage, targetLanguage,
          async translate(text: string, {signal}: {signal: AbortSignal}) {
            await Promise.resolve();
            signal.throwIfAborted();
            if (failTranslation) throw new DOMException(text, 'OperationError');
            return 'synthetic:' + text;
          },
          destroy() {},
        };
      },
    }});
  }, {availability, failTranslation});
  return preparations;
}

test('el benchmark espera autorización antes de preparar recursos descargables', async ({context}) => {
  const preparations = await useTestTranslator(context, 'downloadable');
  const result = await benchmarkInBrowser(context, input, false);
  expect(result).toMatchObject({status: 'blocked', capability: 'download-required'});
  expect(preparations).toEqual([]);
});

test('la preparación se activa con un clic y las diez sesiones se ejecutan offline', async ({context}) => {
  const preparations = await useTestTranslator(context, 'downloadable');
  const result = await benchmarkInBrowser(context, input, true);
  expect(result).toMatchObject({
    status: 'measured',
    metrics: {cold: {samples: 10}, warm: {samples: 10}, editedOutputChanged: true, cancellationObserved: true},
    network: 'browser-context-offline',
    downloadBytes: null,
    peakModelMemoryBytes: null,
  });
  expect(preparations).toHaveLength(11);
  expect(preparations[0]).toEqual({online: true, activated: true});
  expect(preparations.slice(1).every(({online}) => !online)).toBe(true);
  expect(JSON.stringify(result)).not.toMatch(/🧪|synthetic:/);
});

test('un error del proveedor se registra sin copiar el texto de entrada', async ({context}) => {
  const preparations = await useTestTranslator(context, 'available', true);
  const result = await benchmarkInBrowser(context, input, false);
  expect(result).toMatchObject({status: 'blocked', failure: 'error'});
  expect(preparations).toHaveLength(2);
  expect(preparations.every(({online}) => !online)).toBe(true);
  expect(JSON.stringify(result)).not.toContain(input.text);
});
