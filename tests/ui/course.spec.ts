import {expect} from '@playwright/test';
import type {Locator} from '@playwright/test';
import {staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const root = '/IDiom/apuntes/fixture-course/';
const box = async (locator: Locator) => (await locator.boundingBox())!;

test('el idioma muestra niveles, unidades y lecciones con su objetivo, y anuncia los niveles siguientes', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto(root);
  const main = page.getByRole('main');
  const level = main.getByRole('region', {name: 'Nivel 1'});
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
  await expect(sidebar.getByText('Conocerse')).toBeVisible();
  await expect(sidebar.getByRole('link', {name: 'Persona + 好'})).toBeVisible();
});

test('las palabras se reparten en columnas y no llevan texto añadido', async ({page}) => {
  await page.setViewportSize({width: 1280, height: 900});
  await page.goto(`${root}greetings/greetings-words/`);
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
  await page.goto(`${root}greetings/hello/`);
  const main = page.getByRole('main');
  const title = main.getByRole('heading', {level: 1, name: 'Persona + 好'});
  const explanation = main.getByText('Di a quién saludas y añade');
  await expect(explanation).toBeVisible();
  await expect(explanation.locator('[lang="zh-Hant"]')).toHaveText('好');
  const [heading, text, block] = [await box(title), await box(explanation), await box(main.locator('.idiom-block').first())];
  expect(heading.width).toBeGreaterThan(40);
  expect(heading.y).toBeLessThan(text.y);
  expect(text.y + text.height).toBeLessThanOrEqual(block.y);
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
