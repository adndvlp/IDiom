import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {staticTest} from '../support/static-test';

const preview = staticTest('build-navigation');
const production = staticTest();
const chinese = '/IDiom/apuntes/fixture-zh/';
const english = '/IDiom/en/apuntes/fixture-zh/';

interface RecordedCalls {
  probe: string[];
  prepare: string[];
  inputs: string[];
  spoken: string[];
  destroyed: number;
  aborted: number;
  preparationAborted: number;
  copied: string;
  fail: boolean;
  finish?: (value: string) => void;
  finishPreparation?: () => void;
}

declare global {
  interface Window {
    translationFixture: RecordedCalls;
  }
}

async function installNativeFixture(page: Page, settings: {
  availability?: string; hold?: boolean; holdPreparation?: boolean; version?: string;
} = {}) {
  await page.addInitScript(({availability, hold, holdPreparation, version}) => {
    const calls: RecordedCalls = {probe: [], prepare: [], inputs: [], spoken: [], destroyed: 0, aborted: 0,
      preparationAborted: 0, copied: '', fail: false};
    window.translationFixture = calls;
    Object.defineProperty(navigator, 'userAgentData', {value: {
      platform: 'macOS', mobile: false,
      getHighEntropyValues: async () => ({fullVersionList: [{brand: 'Google Chrome', version: version ?? '999.0.0.0'}]}),
    }});
    Object.defineProperty(navigator, 'clipboard', {value: {
      async writeText(value: string) { calls.copied = value; },
    }});
    const local = {lang: 'zh-CN', voiceURI: 'fixture-local', localService: true};
    const remote = {lang: 'zh-Hans', voiceURI: 'fixture-remote', localService: false};
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {value: class {
      text: string;
      constructor(text: string) { this.text = text; }
    }});
    Object.defineProperty(window, 'speechSynthesis', {value: Object.assign(new EventTarget(), {
      getVoices: () => [remote, local],
      speak(utterance: SpeechSynthesisUtterance) { calls.spoken.push(utterance.voice!.voiceURI); utterance.onend?.({} as SpeechSynthesisEvent); },
      cancel() {},
    })});
    Object.defineProperty(globalThis, 'Translator', {value: {
      async availability(pair: {sourceLanguage: string; targetLanguage: string}) {
        calls.probe.push(`${pair.sourceLanguage}:${pair.targetLanguage}`);
        return availability ?? 'downloadable';
      },
      async create({sourceLanguage, targetLanguage, monitor, signal}: {
        sourceLanguage: string; targetLanguage: string; monitor: (events: EventTarget) => void; signal: AbortSignal;
      }) {
        calls.prepare.push(`${sourceLanguage}:${targetLanguage}`);
        const events = new EventTarget();
        monitor(events);
        events.dispatchEvent(new ProgressEvent('downloadprogress', {loaded: 1, total: 2, lengthComputable: true}));
        if (calls.fail) throw new DOMException('', 'NetworkError');
        if (holdPreparation) {
          signal.addEventListener('abort', () => calls.preparationAborted++, {once: true});
          await new Promise<void>((resolve) => { calls.finishPreparation = resolve; });
        }
        return {
          sourceLanguage, targetLanguage,
          async translate(value: string, {signal}: {signal: AbortSignal}) {
            calls.inputs.push(value);
            signal.addEventListener('abort', () => calls.aborted++, {once: true});
            if (calls.fail) throw new DOMException('', 'OperationError');
            if (hold) return new Promise<string>((resolve) => { calls.finish = resolve; });
            return `<span id="synthetic-output">${value}</span>`;
          },
          destroy() { calls.destroyed++; },
        };
      },
    }});
  }, settings);
}

async function openFree(page: Page, locale = 'es') {
  const spanish = locale === 'es';
  const name = spanish ? 'Consulta contextual' : 'Contextual lookup';
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.getByRole('button', {name, exact: true}).click();
  const panel = page.getByRole('dialog', {name, exact: true});
  await panel.getByRole('tab', {name: spanish ? 'Libre' : 'Free', exact: true}).click();
  return panel.getByRole('tabpanel', {name: spanish ? 'Libre' : 'Free'});
}

async function prepare(panel: Locator) {
  await panel.getByRole('button', {name: 'Permitir descarga y preparar'}).click();
  await expect(panel.getByRole('status').first()).toHaveText('Recursos del par disponibles.');
}

production('el artefacto público no prueba ni prepara motores sin acreditaciones', async ({page}) => {
  await installNativeFixture(page);
  await page.goto('/IDiom/en/');
  const panel = await openFree(page, 'en');
  await panel.getByRole('combobox', {name: 'Target language'}).selectOption('zh-Hans');
  await panel.getByRole('textbox', {name: 'Draft'}).fill('01\n🧪');
  await expect(panel.getByRole('status')).toContainText('pending validation');
  await expect(panel.getByRole('button', {name: 'Translate'})).toBeDisabled();
  await expect(panel.getByRole('button', {name: 'Allow download and prepare'})).toHaveCount(0);
  expect(await page.evaluate(() => window.translationFixture.probe)).toEqual([]);
});

preview('dirección estudiada, consentimiento, traducción explícita, texto plano, copia y voz local', async ({page, context}) => {
  await page.setViewportSize({width: 360, height: 800});
  await installNativeFixture(page);
  await page.goto(chinese);
  expect(await page.evaluate(() => window.translationFixture.probe)).toEqual([]);
  const panel = await openFree(page);
  await expect(panel.getByRole('combobox', {name: 'Idioma de origen'})).toHaveValue('es');
  await expect(panel.getByRole('combobox', {name: 'Idioma de destino'})).toHaveValue('zh-Hans');
  const draft = panel.getByRole('textbox', {name: 'Borrador'});
  await draft.fill('01\n🧪');
  const translate = panel.getByRole('button', {name: 'Traducir'});
  await expect(translate).toBeDisabled();
  expect(await page.evaluate(() => window.translationFixture.prepare)).toEqual([]);
  await prepare(panel);
  expect(await page.evaluate(() => window.translationFixture.inputs)).toEqual([]);
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await context.route('**/*', (route) => route.abort());

  await draft.evaluate((element) => element.dispatchEvent(new CompositionEvent('compositionstart', {bubbles: true})));
  await translate.click();
  expect(await page.evaluate(() => window.translationFixture.inputs)).toEqual([]);
  await draft.evaluate((element) => element.dispatchEvent(new CompositionEvent('compositionend', {bubbles: true})));
  await translate.click();
  const output = panel.locator('.idiom-free-output');
  await expect(output).toHaveText('<span id="synthetic-output">01\n🧪</span>');
  await expect(output).toHaveAttribute('lang', 'zh-Hans');
  await expect(panel.getByRole('heading', {name: 'Traducción automática'})).toBeVisible();
  await expect(panel.locator('#synthetic-output')).toHaveCount(0);
  await panel.getByRole('button', {name: 'Copiar resultado'}).click();
  await expect(panel.getByText('Resultado copiado.')).toBeVisible();
  await panel.getByRole('button', {name: 'Escuchar', exact: true}).click();
  expect(await page.evaluate(() => window.translationFixture.spoken)).toEqual(['fixture-local']);
  expect(await page.evaluate(() => window.translationFixture.copied)).toContain('01\n🧪');

  await draft.fill('02');
  await expect(panel.getByText('El borrador o la dirección cambiaron.', {exact: false})).toBeVisible();
  await expect(panel.getByRole('button', {name: 'Copiar resultado'})).toBeDisabled();
  await translate.click();
  await expect(output).toHaveText('<span id="synthetic-output">02</span>');
  expect(requests).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

preview('límite Unicode, botón Limpiar, intercambio real y nueva acreditación por dirección', async ({page}) => {
  await installNativeFixture(page, {availability: 'available'});
  await page.goto(chinese);
  const panel = await openFree(page);
  await prepare(panel);
  const draft = panel.getByRole('textbox', {name: 'Borrador'});
  const translate = panel.getByRole('button', {name: 'Traducir'});
  await draft.fill(' \n');
  await expect(translate).toBeDisabled();
  const atLimit = '𠀀'.repeat(2000);
  await draft.fill(atLimit + '😀');
  await expect(draft).toHaveAttribute('aria-invalid', 'true');
  await expect(draft).toHaveValue(atLimit + '😀');
  await expect(translate).toBeDisabled();
  await draft.fill(atLimit);
  await expect(translate).toBeEnabled();
  await panel.getByRole('button', {name: 'Intercambiar idiomas'}).click();
  await expect(panel.getByRole('combobox', {name: 'Idioma de origen'})).toHaveValue('zh-Hans');
  await expect(panel.getByRole('combobox', {name: 'Idioma de destino'})).toHaveValue('es');
  await expect(draft).toHaveValue(atLimit);
  await expect(translate).toBeDisabled();
  await prepare(panel);
  expect(await page.evaluate(() => window.translationFixture.prepare)).toEqual(['es:zh-Hans', 'zh-Hans:es']);
  await draft.fill('01');
  await translate.click();
  await expect(panel.locator('.idiom-free-output')).toHaveAttribute('lang', 'es');
  await panel.getByRole('button', {name: 'Limpiar'}).click();
  await expect(draft).toBeEmpty();
  await expect(panel.locator('.idiom-free-output')).toHaveCount(0);
  await expect(panel.getByRole('status')).toHaveText('Recursos del par disponibles.');
});

preview('preserva el borrador y recupera errores de preparación y de inferencia', async ({page}) => {
  await installNativeFixture(page);
  await page.goto(chinese);
  const panel = await openFree(page);
  const draft = panel.getByRole('textbox', {name: 'Borrador'});
  await draft.fill('01');
  await page.evaluate(() => { window.translationFixture.fail = true; });
  await panel.getByRole('button', {name: 'Permitir descarga y preparar'}).click();
  await expect(panel.getByRole('status')).toContainText('No se pudo completar');
  await page.evaluate(() => { window.translationFixture.fail = false; });
  await prepare(panel);
  await page.evaluate(() => { window.translationFixture.fail = true; });
  const translate = panel.getByRole('button', {name: 'Traducir'});
  await translate.click();
  await expect(panel.getByRole('status')).toContainText('No se pudo completar');
  await expect(draft).toHaveValue('01');
  await page.evaluate(() => { window.translationFixture.fail = false; });
  await translate.click();
  await expect(panel.locator('.idiom-free-output')).toContainText('01');
});

preview('aborta por cancelación, edición, timeout y cierre, e ignora respuestas tardías', async ({page}) => {
  await page.clock.install();
  await installNativeFixture(page, {hold: true});
  await page.goto(chinese);
  const panel = await openFree(page);
  await prepare(panel);
  const draft = panel.getByRole('textbox', {name: 'Borrador'});
  const translate = panel.getByRole('button', {name: 'Traducir'});
  await draft.fill('01');
  await translate.click();
  await panel.getByRole('button', {name: 'Cancelar solicitud'}).click();
  await page.evaluate(() => window.translationFixture.finish?.('late cancel'));
  await expect(panel.getByRole('status')).toHaveText('Solicitud cancelada.');
  await expect(panel.locator('.idiom-free-output')).toHaveCount(0);

  await translate.click();
  await draft.fill('02');
  await page.evaluate(() => window.translationFixture.finish?.('late edit'));
  await expect(panel.getByRole('status')).toHaveText('Solicitud cancelada.');
  await translate.click();
  await page.clock.fastForward(30_001);
  await page.evaluate(() => window.translationFixture.finish?.('late timeout'));
  await expect(panel.getByRole('status')).toContainText('tiempo límite');
  await expect(panel.locator('.idiom-free-output')).toHaveCount(0);

  await translate.click();
  await page.getByRole('button', {name: 'Cerrar', exact: true}).click();
  await expect.poll(() => page.evaluate(() => window.translationFixture.destroyed)).toBe(1);
  await page.evaluate(() => window.translationFixture.finish?.('late close'));
  expect(await page.evaluate(() => window.translationFixture.aborted)).toBe(4);
  await openFree(page);
  await expect(draft).toHaveValue('02');
  await expect(panel.locator('.idiom-free-output')).toHaveCount(0);
  await expect(translate).toBeDisabled();
});

preview('distingue navegador no acreditado y dirección inversa pendiente en inglés', async ({page}) => {
  await installNativeFixture(page, {version: '999.0.0.1'});
  await page.goto(english);
  const panel = await openFree(page, 'en');
  await expect(panel.getByRole('combobox', {name: 'Source language'})).toHaveValue('en');
  await expect(panel.getByRole('combobox', {name: 'Target language'})).toHaveValue('zh-Hans');
  await expect(panel.getByRole('status')).toContainText('unavailable in this browser or device');
  await panel.getByRole('button', {name: 'Swap languages'}).click();
  await expect(panel.getByRole('status')).toContainText('pending validation for this pair');
  expect(await page.evaluate(() => window.translationFixture.probe)).toEqual([]);
});

preview('muestra progreso recibido, cancela al salir y conserva el borrador al cambiar de contexto', async ({page}) => {
  await installNativeFixture(page, {holdPreparation: true});
  await page.goto(chinese);
  const panel = await openFree(page);
  const draft = panel.getByRole('textbox', {name: 'Borrador'});
  await draft.fill('01\n02');
  await panel.getByRole('button', {name: 'Permitir descarga y preparar'}).click();
  await expect(panel.getByRole('progressbar')).toHaveAttribute('value', '0.5');
  await expect(panel.getByRole('button', {name: 'Traducir'})).toBeDisabled();
  await page.getByRole('tab', {name: 'Contextual', exact: true}).click();
  await expect.poll(() => page.evaluate(() => window.translationFixture.preparationAborted)).toBe(1);
  await page.evaluate(() => window.translationFixture.finishPreparation?.());
  await expect.poll(() => page.evaluate(() => window.translationFixture.destroyed)).toBe(1);
  await page.getByRole('combobox', {name: 'Idioma estudiado'}).selectOption('fixture-ru');
  await page.getByRole('tab', {name: 'Libre', exact: true}).click();
  await expect(draft).toHaveValue('01\n02');
  await expect(panel.getByRole('combobox', {name: 'Idioma de destino'})).toHaveValue('ru');
  await expect(panel.getByRole('status')).toContainText('pendiente de validación');
  expect(await page.evaluate(() => window.translationFixture.inputs)).toEqual([]);
});
