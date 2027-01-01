import {readFileSync} from 'node:fs';
import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const production = staticTest();
const root = '/IDiom/apuntes/fixture-course/';
const box = async (locator: Locator) => (await locator.boundingBox())!;
const hydrated = (page: Page) => expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');

// React replaces the server HTML when it does not match; the site reports it only in the console.
function hydrationErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error' && message.text().includes('onRecoverableError')) errors.push(message.text());
  });
  return errors;
}

test('el idioma muestra niveles, unidades y lecciones con su objetivo, y anuncia los niveles siguientes', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto(root);
  const main = page.getByRole('main');
  const level = main.getByRole('region', {name: 'Nivel 1', exact: true});
  await expect(level.getByText('Empezar.')).toBeVisible();
  await expect(level.getByRole('heading', {level: 3, name: 'Conocerse'})).toBeVisible();
  const lessons = level.getByRole('listitem');
  await expect(lessons).toHaveCount(2);
  await expect(lessons.first().getByRole('link', {name: /Saludos.*Objetivo de Saludos\./})).toHaveAttribute('href', `${root}greetings/`);
  const upcoming = main.getByRole('region', {name: 'En preparación'});
  await expect(upcoming).toContainText('Nivel 2');
  await expect(upcoming).toContainText('20 palabras nuevas');
  await expect(upcoming.getByRole('link')).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('la lección muestra objetivo, fichas en orden y caracteres para escribir', async ({page}) => {
  await page.goto(`${root}greetings/`);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', {level: 1, name: 'Saludos'})).toBeVisible();
  await expect(main.getByText('Objetivo de Saludos.')).toBeVisible();
  expect(await main.getByRole('listitem').getByRole('link').allTextContents()).toEqual(['Palabras', 'Persona + 好', 'En la puerta']);
  const writing = main.getByRole('region', {name: 'Caracteres para escribir'});
  await expect(writing.getByText('你', {exact: true})).toHaveAttribute('lang', 'zh-Hant');
  const sidebar = page.getByRole('navigation', {name: 'Lecciones'});
  await expect(sidebar.getByRole('button', {name: 'Conocerse'})).toHaveAttribute('aria-expanded', 'true');
  await expect(sidebar.getByRole('link', {name: 'Persona + 好'})).toBeVisible();
  // La unidad cerrada no lleva sus lecciones en la página hasta que se abre.
  await expect(sidebar.locator('a[href*="/names/"]')).toHaveCount(0);
  await sidebar.getByRole('button', {name: 'Llamarse'}).click();
  await expect(sidebar.locator('a[href*="/names/"]')).toHaveCount(1);
  await sidebar.getByRole('button', {name: 'Nombres'}).click();
  await expect(sidebar.getByRole('link', {name: '叫什么'})).toBeVisible();
});

test('las palabras se reparten en columnas y no llevan texto añadido', async ({page}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await page.goto(`${root}greetings/greetings-words/`);
  await hydrated(page);
  const main = page.getByRole('main');
  const blocks = main.locator('.idiom-block');
  await expect(blocks).toHaveCount(6);
  const [first, second] = [await box(blocks.nth(0)), await box(blocks.nth(1))];
  expect(second.y).toBe(first.y);
  expect(second.x).toBeGreaterThan(first.x);
  await expect(main.getByText('Objetivo de Saludos.')).toHaveCount(0);
  await page.setViewportSize({width: 360, height: 800});
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('la gramática muestra su título y una explicación breve antes de las frases', async ({page}) => {
  const errors = hydrationErrors(page);
  await page.goto(`${root}greetings/hello/`);
  await hydrated(page);
  const main = page.getByRole('main');
  const title = main.getByRole('heading', {level: 1, name: 'Persona + 好'});
  const explanation = main.getByText('Di a quién saludas y añade');
  await expect(explanation).toBeVisible();
  await expect(explanation.locator('[lang="zh-Hant"]')).toHaveText('好');
  const [heading, text, block] = [await box(title), await box(explanation), await box(main.locator('.idiom-block').first())];
  expect(heading.width).toBeGreaterThan(40);
  expect(heading.y).toBeLessThan(text.y);
  expect(text.y + text.height).toBeLessThanOrEqual(block.y);
  expect(errors).toEqual([]);
});

test('el diálogo muestra cada turno con su hablante y continúa en la lección siguiente', async ({page}) => {
  await page.goto(`${root}greetings/greetings-dialogue/`);
  const main = page.getByRole('main');
  expect(await main.locator('.idiom-block-speaker').allTextContents()).toEqual(['Ana', 'Li', 'Ana', 'Li']);
  await expect(main.locator('.idiom-block')).toHaveCount(4);
  const ids = await main.locator('[id^="expression-"]').evaluateAll((items) => items.map(({id}) => id));
  expect(new Set(ids).size).toBe(ids.length);
  const next = main.getByRole('link', {name: /Siguiente/});
  await expect(next).toContainText('Nombres');
  await next.click();
  await expect(page).toHaveURL(`${root}names/names-words/`);
  await expect(main.getByRole('link', {name: /Anterior/})).toContainText('En la puerta');
});

test('la práctica de la lección se responde sin escribir', async ({page}) => {
  await page.goto(`${root}greetings/hello/`);
  await page.getByRole('button', {name: 'Practicar'}).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('heading', {name: /你女儿___吗？/})).toBeVisible();
  await dialog.getByRole('radio', {name: '好'}).check();
  await dialog.getByRole('button', {name: 'Comprobar'}).click();
  await expect(dialog.getByText('Respuesta aceptada.')).toBeVisible();
});

for (const path of ['', 'en/', 'apuntes/zh-hans/', 'en/apuntes/zh-hans/', 'en/apuntes/zh-hans/restaurant/restaurant-dialogue/']) {
  production(`React conserva el HTML servido en /IDiom/${path}`, async ({page}) => {
    const errors = hydrationErrors(page);
    expect((await page.goto(`/IDiom/${path}`))!.status()).toBe(200);
    await hydrated(page);
    expect(errors).toEqual([]);
  });
}

const {levels} = JSON.parse(readFileSync('content/languages/zh-hans/course.json', 'utf8')) as
  {levels: {units: {lessons: string[]}[]}[]};

for (const lesson of levels.flatMap(({units}) => units.flatMap(({lessons}) => lessons))) {
  production(`las fichas de la lección ${lesson} caben en un móvil de 360 px`, async ({page}) => {
    const errors = hydrationErrors(page);
    await page.setViewportSize({width: 360, height: 800});
    const index = `/IDiom/apuntes/zh-hans/${lesson}/`;
    await page.goto(index);
    const main = page.getByRole('main');
    const cards = await main.getByRole('listitem').getByRole('link').evaluateAll((links) => links.map((link) => link.getAttribute('href')!));
    expect(cards.length).toBeGreaterThan(3);
    for (const path of [index, ...cards]) {
      if (path !== index) {
        expect((await page.goto(path))!.status(), path).toBe(200);
        await expect(main.getByRole('heading', {level: 1})).toHaveCount(1);
        await expect(main.locator('.idiom-block').first(), path).toBeVisible();
      }
      await hydrated(page);
      const outside = await page.evaluate(() => [...document.querySelectorAll('main .idiom-block *')]
        .filter((element) => {const {left, right} = element.getBoundingClientRect(); return left < -1 || right > innerWidth + 1;})
        .map(({textContent}) => textContent));
      expect(outside, path).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
    }
    expect(errors).toEqual([]);
  });
}
