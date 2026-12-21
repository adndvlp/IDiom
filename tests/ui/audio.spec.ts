import {expect} from '@playwright/test';
import type {Page} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const base = '/IDiom/';
const reading = 'apuntes/fixture-zh/sample/';
const media = /\/IDiom\/media\/fixture-zh\/[a-f0-9]{64}\.wav$/;

type Voice = {name: string; lang: string; voiceURI: string; localService: boolean};
type Call = {type: 'speak' | 'cancel'; text?: string; lang?: string; rate?: number; voice?: string};
type AudioTestWindow = typeof window & {audioTest: {calls: Call[]; changeVoices: (voices: Voice[]) => void}};
const first: Voice = {name: 'Fixture A', lang: 'zh-CN', voiceURI: 'a', localService: true};
const second: Voice = {name: 'Fixture B', lang: 'zh-CN', voiceURI: 'b', localService: true};
const remote: Voice = {name: 'Fixture remote', lang: 'zh-Hans', voiceURI: 'remote', localService: false};
const otherRegion: Voice = {name: 'Fixture other', lang: 'zh-TW', voiceURI: 'other', localService: true};

async function mockSpeech(page: Page, initial: Voice[]) {
  await page.addInitScript((available) => {
    let voices = available;
    const calls: Call[] = [];
    class Utterance {
      voice?: Voice;
      lang = '';
      rate = 1;
      onstart?: () => void;
      constructor(readonly text: string) {}
    }
    const speech = Object.assign(new EventTarget(), {
      getVoices: () => voices,
      speak(utterance: Utterance) {
        calls.push({type: 'speak', text: utterance.text, lang: utterance.lang, rate: utterance.rate, voice: utterance.voice?.voiceURI});
        queueMicrotask(() => utterance.onstart?.());
      },
      cancel() {calls.push({type: 'cancel'});},
    });
    Object.defineProperty(window, 'speechSynthesis', {value: speech});
    Object.defineProperty(window, 'SpeechSynthesisUtterance', {value: Utterance});
    (window as AudioTestWindow).audioTest = {calls, changeVoices(updated) {
      voices = updated;
      speech.dispatchEvent(new Event('voiceschanged'));
    }};
  }, initial);
}

const calls = (page: Page) => page.evaluate(() => (window as AudioTestWindow).audioTest.calls);

test('reproduce un WAV real bajo demanda desde la ruta compartida y respeta la velocidad', async ({page}) => {
  await page.addInitScript(() => {
    const original = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      document.documentElement.dataset.testRate = String(this.playbackRate);
      return original.call(this);
    };
  });
  const downloads: string[] = [];
  page.on('request', (request) => {if (media.test(request.url())) downloads.push(request.url());});
  await page.goto(`${base}en/${reading}render/`);
  const expression = page.locator('#expression-annotated');
  const listen = expression.getByRole('button', {name: /^Listen/});
  await expect(listen).toBeEnabled();
  expect(downloads).toEqual([]);
  await page.getByRole('combobox', {name: 'Audio speed'}).selectOption('0.75');
  const response = page.waitForResponse((item) => media.test(item.url()) && [200, 206].includes(item.status()));
  await listen.press('Enter');
  expect((await (await response).headerValue('content-type'))).toBe('audio/wav');
  await expect(expression.getByRole('status')).toHaveText('Playing · Reviewed synthesis');
  await expect(page.locator('html')).toHaveAttribute('data-test-rate', '0.75');
  await expression.getByRole('button', {name: /^Stop audio/}).click();
  await expect(listen).toHaveAttribute('aria-pressed', 'false');
  await listen.click();
  await expect(expression.getByRole('status')).toHaveText('Playing · Reviewed synthesis');
  await expect(listen).toHaveAttribute('aria-pressed', 'false', {timeout: 8000});
});

test('la voz del dispositivo usa el original y preserva selección y velocidad al cambiar locale', async ({page}) => {
  await page.setViewportSize({width: 320, height: 512});
  const longVoice = {...first, name: 'Voz sintética local de prueba con un nombre largo para el selector'};
  await mockSpeech(page, [remote, otherRegion, second, longVoice]);
  await page.goto(`${base}${reading}entry/`);
  const voice = page.getByRole('combobox', {name: 'Voz del dispositivo'});
  await expect(voice.locator('option')).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await voice.selectOption('b');
  await page.getByRole('combobox', {name: 'Velocidad de audio'}).selectOption('0.75');
  await page.getByRole('button', {name: /^Escuchar/}).press('Enter');
  await expect(page.getByRole('status')).toHaveText('Reproduciendo · Voz sintética del dispositivo · zh-CN');
  expect((await calls(page)).at(-1)).toEqual({type: 'speak', text: '你好', lang: 'zh-CN', rate: 0.75, voice: 'b'});
  await page.getByRole('main').getByRole('link', {name: /Grupo de prueba/}).first().click();
  await expect(page).toHaveURL(`${base}${reading}`);
  expect((await calls(page)).at(-1)?.type).toBe('cancel');
  await page.goBack();
  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page.getByRole('combobox', {name: 'Audio speed'})).toHaveValue('0.75');
  await expect(page.getByRole('combobox', {name: 'Device voice'})).toHaveValue('b');
  await page.getByRole('button', {name: /^Listen/}).click();
  expect((await calls(page)).at(-1)).toEqual({type: 'speak', text: '你好', lang: 'zh-CN', rate: 0.75, voice: 'b'});
});

test('la ausencia de voz conserva la ficha y voiceschanged detecta una opción local', async ({page}) => {
  await mockSpeech(page, [remote, otherRegion]);
  await page.goto(`${base}${reading}entry/`);
  const listen = page.getByRole('button', {name: /^Escuchar/});
  await expect(listen).toBeDisabled();
  await expect(page.getByText('Audio no disponible', {exact: true})).toBeVisible();
  await expect(page.locator('[data-layer="original"]')).toHaveText('你好');
  expect(await calls(page)).toEqual([]);
  await page.evaluate((value) => (window as AudioTestWindow).audioTest.changeVoices([value]), first);
  await expect(listen).toBeEnabled();
  await listen.click();
  await expect(page.getByRole('button', {name: /^Detener audio/})).toHaveAttribute('aria-pressed', 'true');
});

test('una voz en línea solo se usa tras aceptar el aviso y la elección se recuerda', async ({page}) => {
  await mockSpeech(page, [remote]);
  await page.goto(`${base}${reading}entry/`);
  const listen = page.getByRole('button', {name: /^Escuchar/});
  await expect(listen).toBeDisabled();
  await expect(page.getByText('La voz en línea del navegador envía el texto al proveedor de la voz.')).toBeVisible();
  await page.getByRole('button', {name: 'Usar voz en línea'}).click();
  await expect(listen).toBeEnabled();
  expect(await calls(page)).toEqual([]);
  await listen.click();
  await expect(page.getByRole('status')).toHaveText('Reproduciendo · Voz en línea del navegador · zh-Hans');
  expect((await calls(page)).at(-1)).toEqual({type: 'speak', text: '你好', lang: 'zh-Hans', rate: 1, voice: 'remote'});
  await page.reload();
  await expect(page.getByRole('button', {name: /^Escuchar/})).toBeEnabled();
  await expect(page.getByRole('button', {name: 'Usar voz en línea'})).toHaveCount(0);
});

test('un archivo fallido anuncia el error y permite reintentar con una voz local', async ({page}) => {
  await mockSpeech(page, [remote]);
  await page.route(media, (route) => route.fulfill({status: 404}));
  await page.goto(`${base}${reading}render/`);
  const annotated = page.locator('#expression-annotated');
  await annotated.getByRole('button', {name: /^Escuchar/}).click();
  await expect(annotated.getByRole('status')).toHaveText('No se pudo reproducir el audio.');
  expect(await calls(page)).toEqual([]);
  await page.evaluate((value) => (window as AudioTestWindow).audioTest.changeVoices([value]), first);
  await annotated.getByRole('button', {name: /^Reintentar audio/}).click();
  await expect(annotated.getByRole('status')).toHaveText('Reproduciendo · Voz sintética del dispositivo · zh-CN');
  expect((await calls(page)).at(-1)).toEqual({type: 'speak', text: '你 好， 12。', lang: 'zh-CN', rate: 1, voice: 'a'});
  const form = page.locator('#expression-form');
  await form.getByRole('button', {name: /^Escuchar/}).click();
  await expect(annotated.getByRole('button', {name: /^Escuchar/})).toHaveAttribute('aria-pressed', 'false');
  await expect(form.getByRole('button', {name: /^Detener audio/})).toHaveAttribute('aria-pressed', 'true');
  expect((await calls(page)).slice(-2).map(({type}) => type)).toEqual(['cancel', 'speak']);
  await expect(page.getByRole('button', {name: 'Escuchar · 甲'})).toBeDisabled();
});
