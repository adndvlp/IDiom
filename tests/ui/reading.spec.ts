import {expect} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const path = '/IDiom/apuntes/fixture-zh/sample/render/';
const original = '你好， 12。';

test('la expresión conserva puntuación y espacios y agrupa glosas n:m', async ({page}) => {
  await page.goto(path);
  const expression = page.getByRole('main').locator('#expression-annotated');
  const line = expression.locator('.idiom-original-text');
  await expect.poll(() => line.textContent()).toBe(original);
  await expect(line).toHaveAttribute('lang', 'zh-Hans');
  await expect(line).toHaveAttribute('dir', 'ltr');
  expect(await line.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.toString();
  })).toBe(original);
  await expect(expression.getByText('Glosa conjunta')).toBeVisible();
  await expect(expression.getByText('Glosa compartida')).toBeVisible();
  await expect(expression.getByText('Glosa implícita')).toBeVisible();
  await expect(expression.getByText('你 … 12', {exact: true})).toBeVisible();
  await expression.getByText('Anotaciones', {exact: true}).press('Enter');
  await expect(expression.getByText('Pronombre', {exact: true})).toBeVisible();
  await expect(expression.getByText('Categoría sin clasificar', {exact: true})).toBeVisible();
  await expect(line.locator('[data-category]')).toHaveCount(2);
  const contrast = await line.evaluate((element) => {
    const luminance = (rgb: string) => rgb.match(/\d+/g)!.slice(0, 3).map((channel) => {
      const level = Number(channel) / 255;
      return level <= 0.04045 ? level / 12.92 : ((level + 0.055) / 1.055) ** 2.4;
    }).reduce((total, level, index) => total + level * [0.2126, 0.7152, 0.0722][index], 0);
    const background = luminance(getComputedStyle(element.parentElement!).backgroundColor);
    return Math.min(...Array.from(element.children, (segment) => {
      const foreground = luminance(getComputedStyle(segment).color);
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    }));
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);
  await page.getByRole('checkbox', {name: 'Texto continuo'}).check();
  await expect(line.locator('[data-category]')).toHaveCount(0);
  await expect.poll(() => line.textContent()).toBe(original);
  await expect(expression.getByText('Glosa conjunta')).toBeHidden();
});

test('la ficha reúne lecturas, formas, ejemplos, notas y fuentes independientes del locale', async ({page}) => {
  await page.goto(path);
  const main = page.getByRole('main');
  await expect(main.getByText('nǐ hǎo', {exact: true}).first()).toBeVisible();
  await main.getByText('Ayuda fonética', {exact: true}).first().click();
  await expect(main.getByText('Ayuda de prueba', {exact: true}).first()).toBeVisible();
  await expect(main.getByRole('table', {name: 'Paradigma de prueba'})).toBeVisible();
  await expect(main.getByRole('heading', {name: 'Ejemplo de prueba'})).toBeVisible();
  await expect(main.getByRole('link', {name: 'Ficha de prueba', exact: true})).toBeVisible();
  await expect(main.getByText('Recordatorio de prueba.')).toBeVisible();
  await expect(main.getByText('Nota de prueba.')).toBeVisible();
  await expect(main.locator('.idiom-sources').getByText('Fixture', {exact: true})).toBeVisible();
  await page.getByRole('checkbox', {name: 'Glosas'}).uncheck();
  await expect(main.getByText('Glosa conjunta').first()).toBeHidden();
  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page).toHaveURL(path.replace('/IDiom/', '/IDiom/en/'));
  await expect(main.getByRole('table', {name: 'Test paradigm'})).toBeVisible();
  await expect(main.getByRole('heading', {name: 'Test example'})).toBeVisible();
  await expect(page.getByRole('checkbox', {name: 'Glosses'})).not.toBeChecked();
  await expect.poll(() => main.locator('#expression-annotated .idiom-original-text').textContent()).toBe(original);
});

test('la ficha RTL y el paradigma se leen sin JS y solo la tabla desplaza', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, javaScriptEnabled: false, viewport: {width: 360, height: 800}});
  try {
    const page = await context.newPage();
    await page.goto('/IDiom/apuntes/fixture-ar/sample/entry/');
    const line = page.locator('.idiom-original-text');
    await expect(line).toHaveAttribute('lang', 'ar');
    await expect(line).toHaveAttribute('dir', 'rtl');
    await expect.poll(() => line.textContent()).toBe('أب 12، ب');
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
