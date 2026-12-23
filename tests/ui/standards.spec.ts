import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const base = '/IDiom/';
const language = 'apuntes/fixture-zh/';
const route = base + language;
const item = 'Descripción de prueba fixture-tone-reading';

async function openCoverage(page: Page, english = false) {
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const name = english ? 'Standards coverage' : 'Cobertura de estándares';
  await page.getByRole('button', {name, exact: true}).click();
  return page.getByRole('dialog', {name});
}

function scope(panel: Locator, name: string) {
  return panel.getByRole('heading', {name, exact: true}).locator('..');
}

function result(section: Locator, name: string) {
  return section.getByText(name, {exact: true}).locator('..').locator('dd');
}

test('abre un mapa estático por demanda con inventarios auditados, brechas, fuentes y edición', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  const requests: string[] = [];
  page.on('request', (request) => {
    const path = new URL(request.url()).pathname;
    if (path.includes('/navigation/standards/')) requests.push(path);
  });
  await page.goto(route);
  expect(requests).toEqual([]);
  const panel = await openCoverage(page);
  const reading = scope(panel, 'Lectura');
  await expect(reading.getByText('Cobertura editorial · 1 de 3 descriptores')).toBeVisible();
  expect(requests).toEqual(['/IDiom/navigation/standards/fixture-zh.json']);
  await expect(reading.getByText('Mapeo parcial', {exact: true})).toBeVisible();
  await expect(reading.getByText('Sin mapeo', {exact: true})).toBeVisible();
  await expect(scope(panel, 'Escritura').getByText('Cobertura indeterminada.', {exact: false})).toBeVisible();
  await expect(panel.getByText('La cobertura no acredita dominio ni certificación.')).toBeVisible();
  await expect(reading.getByRole('link', {name: /Inventario sintético/})).toHaveAttribute('href', 'https://example.org/fixture-standard');
  await panel.getByRole('combobox', {name: 'Nivel'}).selectOption('N2');
  await expect(panel.getByText('Todavía no hay inventarios verificados para este nivel.')).toBeVisible();
  await panel.getByRole('combobox', {name: 'Marco y edición'}).selectOption('fixture-framework/sample-2');
  await expect(reading.getByText('Cobertura indeterminada.', {exact: false})).toBeVisible();
  await panel.getByText('Correspondencias revisadas', {exact: true}).click();
  await expect(panel.getByText('Correspondencia parcial', {exact: false})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(page.getByRole('button', {name: 'Cobertura de estándares', exact: true})).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('un idioma sin edición verificada muestra el estado pendiente y no pide un archivo ausente', async ({page}) => {
  let requests = 0;
  await page.route('**/navigation/standards/**', (request) => {requests++; return request.abort();});
  await page.goto(base + 'apuntes/fixture-ru/');
  const panel = await openCoverage(page);
  await expect(panel.getByRole('status')).toContainText('Estándares pendientes de verificación');
  await expect(panel.getByRole('combobox')).toHaveCount(0);
  expect(requests).toBe(0);
});

test('la cobertura en inglés excluye fichas en fallback y conserva la vista ante fallos recuperables', async ({page}) => {
  await page.route('**/en/navigation/standards/fixture-zh.json', (route) => route.fulfill({status: 503}), {times: 1});
  await page.goto(base + 'en/' + language);
  const panel = await openCoverage(page, true);
  await expect(panel.getByRole('alert')).toHaveText('Coverage could not be loaded.');
  await panel.getByRole('button', {name: 'Try again'}).click();
  await expect(scope(panel, 'Reading').getByText('Editorial coverage · 1 of 3 descriptors')).toBeVisible();
  const writing = scope(panel, 'Writing');
  await expect(writing.getByText('Unmapped', {exact: true})).toBeVisible();
  await expect(writing.getByRole('link', {name: 'Solo en español'})).toHaveCount(0);
  await expect(scope(panel, 'Listening').getByText('No graded exercises are available for this requirement.')).toBeVisible();
});

test('las visitas no marcan estudio y las marcas voluntarias persisten solo en su edición y locale', async ({page}) => {
  await page.goto(route);
  const panel = await openCoverage(page);
  await panel.getByRole('checkbox', {name: 'Mostrar progreso local'}).check();
  const reading = scope(panel, 'Lectura');
  await expect(result(reading, 'Consultados')).toHaveText('0 de 1');
  await expect(result(reading, 'Estudiados')).toHaveText('0 de 1');
  await reading.getByRole('link', {name: 'Render de prueba', exact: true}).first().click();
  await expect(page).toHaveURL(/sample\/render\/$/);
  // Los recientes muestran la visita cuando ya está guardada; salir antes la cancelaría.
  await page.getByRole('button', {name: 'Biblioteca personal'}).click();
  const library = page.getByRole('dialog', {name: 'Biblioteca personal'});
  await library.getByRole('button', {name: 'Recientes', exact: true}).click();
  await expect(library.getByRole('link', {name: /Render de prueba/})).toHaveCount(1);
  await page.goto(route + 'sample/entry/');
  await expect(page.getByRole('heading', {name: 'Ficha de prueba', exact: true})).toBeVisible();
  await page.goto(route);
  await openCoverage(page);
  await panel.getByRole('checkbox', {name: 'Mostrar progreso local'}).check();
  await expect(result(reading, 'Consultados')).toHaveText('1 de 1');
  const row = reading.getByRole('heading', {name: item, exact: true}).locator('..');
  await row.getByRole('checkbox', {name: 'Marcar como estudiado'}).click();
  await expect(result(reading, 'Estudiados')).toHaveText('1 de 1');
  const edition = panel.getByRole('combobox', {name: 'Marco y edición'});
  await edition.selectOption('fixture-framework/sample-2');
  await expect(row.getByRole('checkbox', {name: 'Marcar como estudiado'})).not.toBeChecked();
  await edition.selectOption('fixture-framework/sample-1');
  await expect(row.getByRole('checkbox', {name: 'Marcar como estudiado'})).toBeChecked();
  await panel.getByRole('checkbox', {name: 'Mostrar progreso local'}).uncheck();
  await expect(reading.getByText('Estudiados', {exact: true})).toHaveCount(0);
  await page.goto(base + 'en/' + language);
  const english = await openCoverage(page, true);
  await english.getByRole('checkbox', {name: 'Show local progress'}).check();
  await expect(result(scope(english, 'Reading'), 'Studied')).toHaveText('0 of 1');
  await page.goto(route);
  await openCoverage(page);
  await panel.getByRole('checkbox', {name: 'Mostrar progreso local'}).check();
  await expect(row.getByRole('checkbox', {name: 'Marcar como estudiado'})).toBeChecked();
  await row.getByRole('checkbox', {name: 'Marcar como estudiado'}).click();
  await expect(result(reading, 'Estudiados')).toHaveText('0 de 1');
});

test('solo un aprobado vigente de P09 suma evidencia y la transcripción sigue siendo autoevaluación', async ({page}) => {
  const card = route + 'sample/render/';
  await page.goto(card + '#practice-a-tones');
  const practice = page.getByRole('dialog', {name: 'Ejercicios voluntarios'});
  await practice.getByRole('button', {name: 'Activar repaso local'}).click();
  await practice.getByRole('textbox', {name: 'Tu respuesta'}).fill('你好');
  await practice.getByRole('button', {name: 'Comprobar', exact: true}).click();
  await practice.getByRole('button', {name: 'Bien', exact: true}).click();
  await expect(practice.getByText('Repaso programado.')).toBeVisible();

  await page.goto(card + '#practice-f-listen');
  await practice.getByRole('button', {name: 'Leer transcripción y autoevaluar'}).click();
  await practice.getByRole('button', {name: 'Ver solución'}).click();
  await practice.getByRole('button', {name: 'Bien', exact: true}).click();
  await expect(practice.getByText('Repaso programado.')).toBeVisible();

  await page.goto(route);
  const panel = await openCoverage(page);
  await panel.getByRole('checkbox', {name: 'Mostrar progreso local'}).check();
  await expect(result(scope(panel, 'Lectura'), 'Con evidencia de ejercicios')).toHaveText('1 de 1');
  await expect(result(scope(panel, 'Comprensión auditiva'), 'Con evidencia de ejercicios')).toHaveText('0 de 1');
  await expect(result(scope(panel, 'Lectura'), 'Estudiados')).toHaveText('0 de 1');
  await page.goto(base + 'en/' + language);
  const english = await openCoverage(page, true);
  await english.getByRole('checkbox', {name: 'Show local progress'}).check();
  await expect(result(scope(english, 'Reading'), 'With exercise evidence')).toHaveText('0 of 1');
});
