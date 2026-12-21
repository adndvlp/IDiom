import {expect} from '@playwright/test';
import type {Locator} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const path = '/IDiom/apuntes/fixture-zh/sample/render/';

const production = staticTest();

const cells = (block: Locator, layer: string) => block.locator(`[data-layer="${layer}"]`);
const texts = (block: Locator, layer: string) => cells(block, layer).allTextContents();

production('la ficha muestra cada expresión centrada: traducción, original, lectura y glosa con un color por columna', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto('/IDiom/apuntes/zh-hans/hello-world/hello/');
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', {level: 1, name: 'Saludar: 你好 y 您好'})).toHaveCount(1);
  await expect(main.locator('.idiom-block')).toHaveCount(3);
  const block = main.locator('#expression-ni-hao');
  const translation = block.locator('.idiom-block-translation');
  await expect(translation).toHaveText('Hola.');
  expect(await texts(block, 'original')).toEqual(['你', '好']);
  expect(await texts(block, 'reading')).toEqual(['nǐ', 'hǎo']);
  expect(await texts(block, 'gloss')).toEqual(['tú', 'bien / bueno']);
  await expect(cells(block, 'original').first()).toHaveAttribute('lang', 'zh-Hans');
  const box = async (locator: Locator) => (await locator.boundingBox())!;
  const center = ({x, width}: {x: number; width: number}) => x + width / 2;
  const layers = await Promise.all(['original', 'reading', 'gloss'].map((layer) => Promise.all([0, 1].map((index) =>
    box(cells(block, layer).nth(index))))));
  const top = await box(translation);
  for (const column of [0, 1]) {
    const [original, reading, gloss] = layers.map((row) => row[column]);
    expect(top.y + top.height).toBeLessThanOrEqual(original.y + 1);
    expect(original.y + original.height).toBeLessThanOrEqual(reading.y + 1);
    expect(reading.y + reading.height).toBeLessThanOrEqual(gloss.y + 1);
    expect(Math.abs(center(original) - center(reading))).toBeLessThanOrEqual(1);
    expect(Math.abs(center(original) - center(gloss))).toBeLessThanOrEqual(1);
  }
  const colors = await Promise.all(['original', 'reading', 'gloss'].map((layer) => cells(block, layer).evaluateAll((items) =>
    items.map((item) => getComputedStyle(item).color))));
  for (const column of [0, 1]) expect(new Set(colors.map((row) => row[column])).size).toBe(1);
  expect(colors[0][0]).not.toBe(colors[0][1]);
  const article = await box(main);
  expect(Math.abs(center(top) - center(article))).toBeLessThanOrEqual(2);
  const original = await box(block.locator('.idiom-block-align'));
  expect(Math.abs(center(original) - center(article))).toBeLessThanOrEqual(2);
  expect(await translation.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(28);
  for (const text of ['你好 es un saludo general', 'Notas', 'Fuentes', 'Ejemplos', 'Para recordar', 'Lecturas', 'Traducción natural']) {
    await expect(main.getByText(text)).toHaveCount(0);
  }
  const icon = await box(block.getByRole('button', {name: /^Escuchar/}).locator('svg'));
  expect(Math.min(icon.width, icon.height)).toBeGreaterThanOrEqual(18);
  await expect(main.getByRole('checkbox')).toHaveCount(0);
  await expect(main.getByRole('button', {name: /Consultar contexto/})).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('las glosas compartidas unen columnas y color y la glosa implícita no se muestra', async ({page}) => {
  await page.goto(path);
  const block = page.getByRole('main').locator('#expression-annotated');
  expect((await texts(block, 'original')).join('')).toBe('你好，12。');
  expect(await texts(block, 'reading')).toEqual(['nǐ hǎo']);
  expect(await texts(block, 'gloss')).toEqual(['Glosa conjunta', 'Glosa discontinua', 'Glosa compartida']);
  await expect(block.getByText('Glosa implícita')).toHaveCount(0);
  const tones = await cells(block, 'original').evaluateAll((items) => items.map((item) => item.getAttribute('data-tone')));
  expect(tones).toEqual(['0', '0', null, '0', null]);
  const contrast = await block.evaluate((element) => {
    const luminance = (rgb: string) => rgb.match(/\d+/g)!.slice(0, 3).map((channel) => {
      const level = Number(channel) / 255;
      return level <= 0.04045 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4;
    }).reduce((total, level, index) => total + level * [0.2126, 0.7152, 0.0722][index], 0);
    let surface: Element | null = element;
    while (surface && getComputedStyle(surface).backgroundColor === 'rgba(0, 0, 0, 0)') surface = surface.parentElement;
    const background = luminance(getComputedStyle(surface ?? document.body).backgroundColor);
    return Math.min(...Array.from(element.querySelectorAll('[data-layer]'), (cell) => {
      const foreground = luminance(getComputedStyle(cell).color);
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    }));
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);
});

test('la ficha muestra las expresiones de sus ejemplos sin repetirlas y conserva el paradigma', async ({page}) => {
  await page.goto(path);
  const main = page.getByRole('main');
  await expect(main.locator('.idiom-block')).toHaveCount(3);
  for (const id of ['annotated', 'form', 'example-only']) await expect(main.locator(`#expression-${id}`)).toHaveCount(1);
  await expect(main.getByRole('table', {name: 'Paradigma de prueba'})).toBeVisible();
  for (const text of ['Ejemplo de prueba', 'Recordatorio de prueba.', 'Nota de prueba.', 'Ayuda de prueba']) {
    await expect(main.getByText(text)).toHaveCount(0);
  }
  await expect(main.locator('.idiom-sources')).toHaveCount(0);
  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page).toHaveURL(path.replace('/IDiom/', '/IDiom/en/'));
  await expect(main.getByRole('table', {name: 'Test paradigm'})).toBeVisible();
  await expect(main.locator('#expression-annotated .idiom-block-translation')).toHaveText('Test translation');
  expect(await texts(main.locator('#expression-annotated'), 'gloss')).toEqual(['Combined gloss', 'Discontinuous gloss', 'Shared gloss']);
});

test('la ficha RTL y el paradigma se leen sin JS y solo la tabla desplaza', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, javaScriptEnabled: false, viewport: {width: 360, height: 800}});
  try {
    const page = await context.newPage();
    await page.goto('/IDiom/apuntes/fixture-ar/sample/entry/');
    const block = page.locator('.idiom-block').first();
    await expect(block.locator('.idiom-block-align')).toHaveAttribute('dir', 'rtl');
    await expect(cells(block, 'original').first()).toHaveAttribute('lang', 'ar');
    expect((await texts(block, 'original')).join('')).toBe('أب12، ب');
    await page.goto(path);
    const table = page.getByRole('table', {name: 'Paradigma de prueba'});
    await expect(table.getByRole('columnheader', {name: 'Variante A'})).toBeVisible();
    await expect(table.getByRole('rowheader', {name: 'Fila de prueba'})).toBeVisible();
    await expect(table.getByRole('cell', {name: 'Sin forma registrada'})).toBeVisible();
    const region = page.getByRole('region', {name: 'Paradigma de prueba'});
    expect(await region.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    await page.setViewportSize({width: 320, height: 800});
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  } finally {
    await context.close();
  }
});
