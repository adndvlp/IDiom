import {readFile} from 'node:fs/promises';
import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
test.use({locale: 'es-MX'});
const base = '/IDiom/';
const zh = `${base}apuntes/fixture-zh/`;
const ru = `${base}apuntes/fixture-ru/`;
const entry = `${zh}sample/entry/`;
const detail = `${zh}sample/detail/`;
const english = `${base}en/apuntes/fixture-zh/sample/entry/`;

const main = (page: Page) => page.getByRole('main');

test('la ruta profunda abre el ancestro correcto y el control de grupo conserva la ficha', async ({page}) => {
  const response = await page.goto(detail);
  expect(response?.status()).toBe(200);
  await expect(main(page).getByRole('heading', {name: 'Detalle de prueba'})).toBeVisible();
  const sidebar = page.getByRole('navigation', {name: 'Grupos'});
  const group = sidebar.getByRole('button', {name: 'Grupo de prueba'});
  const other = sidebar.getByRole('button', {name: 'Otro grupo'});
  await expect(group).toHaveAttribute('aria-expanded', 'true');
  await expect(other).toHaveAttribute('aria-expanded', 'false');
  await expect(sidebar.getByRole('link', {name: 'Detalle de prueba'})).toHaveCount(1);
  await other.click();
  await expect(other).toHaveAttribute('aria-expanded', 'true');
  await expect(page).toHaveURL(detail);
  await group.click();
  await expect(group).toHaveAttribute('aria-expanded', 'false');
  await page.reload();
  await expect(group).toHaveAttribute('aria-expanded', 'true');
  // Las flechas del índice son de la hoja de estilos: la del grupo abierto apunta hacia abajo.
  const arrow = (control: Locator, side: string) => control.evaluate((node, pseudo) => {
    const {width, maskImage, transform} = getComputedStyle(node, pseudo);
    return {width, drawn: maskImage.startsWith('url('), turned: transform !== 'none'};
  }, side);
  expect(await arrow(group, '::before')).toEqual({width: '16px', drawn: true, turned: true});
  expect(await arrow(other, '::before')).toEqual({width: '16px', drawn: true, turned: false});
  expect(await arrow(sidebar.getByRole('link', {name: 'Otro grupo'}), '::after')).toEqual({width: '17px', drawn: true, turned: false});
  const canonical = page.locator('link[rel=canonical]');
  await expect(canonical).toHaveAttribute('href', `https://adndvlp.github.io${detail}`);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(0);
});

test('catálogo, grupo y equivalencias usan enlaces independientes y mantienen el historial', async ({page}) => {
  await page.goto(base);
  await main(page).getByRole('link', {name: 'Mandarín de prueba'}).click();
  await expect(page).toHaveURL(zh);
  await main(page).getByRole('link', {name: 'Grupo de prueba'}).click();
  await expect(page).toHaveURL(`${zh}sample/`);
  await main(page).getByRole('link', {name: 'Ficha de prueba'}).click();
  await expect(page).toHaveURL(entry);
  await page.getByText('Ver equivalentes').click();
  await expect(main(page).getByRole('link', {name: 'Variante de prueba'})).toBeVisible();
  await main(page).getByRole('link', {name: 'Equivalente de prueba'}).press('Enter');
  await expect(page).toHaveURL(`${ru}sample/entry/`);
  await page.goBack();
  await expect(page).toHaveURL(entry);
  await page.getByRole('navigation', {name: 'Principal'}).getByRole('link', {name: 'Ruso de prueba'}).click();
  await expect(page).toHaveURL(ru);
});

test('cada ficha pide solo sus datos y cambia de página sin recargar el sitio', async ({page}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    const {pathname} = new URL(request.url());
    if (pathname.endsWith('.json')) requests.push(pathname);
  });
  await page.goto(entry);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  expect(requests.sort()).toEqual([`${entry}page.json`, `${base}navigation/languages/fixture-zh.json`].sort());
  await page.evaluate(() => {document.documentElement.dataset.visit = 'one';});
  await page.getByRole('navigation', {name: 'Grupos'}).getByRole('link', {name: 'Detalle de prueba'}).click();
  await expect(page).toHaveURL(detail);
  await expect(main(page).getByRole('heading', {name: 'Detalle de prueba'})).toBeVisible();
  await page.goBack();
  await expect(main(page).getByRole('heading', {name: 'Ficha de prueba'})).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-visit', 'one');
  expect(requests.filter((path) => path.endsWith('page.json'))).toEqual([`${entry}page.json`, `${detail}page.json`]);
});

test('una dirección que no existe conserva el aviso del sitio', async ({page}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => {errors.push(error.message);});
  expect((await page.goto(`${zh}sample/missing/`))?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await expect(main(page).getByRole('heading', {level: 1})).toBeVisible();
  await main(page).getByRole('link').click();
  await expect(page).toHaveURL(base);
  await main(page).getByRole('link', {name: 'Mandarín de prueba'}).click();
  await expect(page).toHaveURL(zh);
  expect(errors).toEqual([]);
});

test('búsqueda multiescritura espera la composición, recorre resultados y filtra por idioma', async ({page}) => {
  const requests: URL[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/navigation/search/')) requests.push(new URL(request.url()));
  });
  await page.goto(base);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.keyboard.press('Control+k');
  const modal = page.getByRole('dialog', {name: 'Buscar fichas'});
  const input = modal.getByRole('combobox', {name: 'Buscar por texto, título o alias'});
  await expect(input).toBeFocused();
  expect(requests).toHaveLength(0);
  await input.fill('ni hao');
  const options = modal.getByRole('listbox').getByRole('option');
  await expect(options.filter({hasText: 'Ficha de prueba'})).toHaveCount(1);
  expect(requests.map(({pathname, search}) => pathname + search).sort()).toEqual([
    '/IDiom/navigation/search/fixture-ar.json', '/IDiom/navigation/search/fixture-course.json',
    '/IDiom/navigation/search/fixture-ru.json', '/IDiom/navigation/search/fixture-zh.json',
  ]);
  await input.fill('nǐ hǎo');
  await expect(options.first()).toContainText('nǐ hǎo');
  await input.evaluate((element) => {
    // Firefox's fill() commits a complete composition of its own.
    element.dispatchEvent(new CompositionEvent('compositionstart', {bubbles: true}));
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(element, '你好');
    element.dispatchEvent(new InputEvent('input', {bubbles: true, isComposing: true,
      inputType: 'insertCompositionText', data: '你好'}));
  });
  await expect(input).toHaveValue('你好');
  await expect(options.first()).toContainText('nǐ hǎo');
  await input.press('Enter');
  await expect(modal).toBeVisible();
  await input.evaluate((element) => element.dispatchEvent(new CompositionEvent('compositionend', {bubbles: true})));
  await expect(options.first()).toContainText('你好');
  await modal.getByRole('combobox', {name: 'Idioma de búsqueda'}).selectOption('fixture-ru');
  await expect(modal.getByRole('status')).toHaveText('No hay coincidencias.');
  await input.fill('превет');
  await expect(options).toHaveCount(2);
  await input.press('ArrowDown');
  const chosen = await options.nth(1).locator('a').getAttribute('href');
  await input.press('Enter');
  await expect(page).toHaveURL(chosen!);
  await expect(modal).toBeHidden();
});

test('los favoritos y recientes sobreviven recarga, cambio de locale y escrituras en dos pestañas', async ({page, context}) => {
  const other = await context.newPage();
  await Promise.all([page.goto(entry), other.goto(detail)]);
  await Promise.all([
    page.getByRole('button', {name: 'Guardar en favoritos'}).click(),
    other.getByRole('button', {name: 'Guardar en favoritos'}).click(),
  ]);
  await expect(page.getByRole('button', {name: 'Quitar de favoritos'})).toHaveAttribute('aria-pressed', 'true');
  await expect(other.getByRole('button', {name: 'Quitar de favoritos'})).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos'})).toBeVisible();
  await page.getByRole('button', {name: 'Biblioteca personal'}).click();
  const library = page.getByRole('dialog', {name: 'Biblioteca personal'});
  await expect(library.getByRole('link', {name: /Ficha de prueba/})).toHaveCount(1);
  await expect(library.getByRole('link', {name: /Detalle de prueba/})).toHaveCount(1);
  await library.getByRole('button', {name: 'Recientes', exact: true}).click();
  await expect(library.getByRole('link', {name: /Detalle de prueba/})).toHaveCount(1);
  await library.getByRole('button', {name: 'Cerrar'}).click();
  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page).toHaveURL(english);
  await expect(page.getByRole('button', {name: 'Remove from favorites'})).toHaveAttribute('aria-pressed', 'true');
});

test('la lectura y la biblioteca en memoria siguen disponibles con IndexedDB bloqueada', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'indexedDB', {get() {throw new Error('storage blocked');}});
  });
  await page.goto(entry);
  await page.getByRole('button', {name: 'Guardar en favoritos'}).click();
  await page.getByRole('navigation', {name: 'Grupos'}).getByRole('link', {name: 'Detalle de prueba'}).click();
  await expect(page).toHaveURL(detail);
  const button = page.getByRole('button', {name: 'Biblioteca personal'});
  await button.click();
  const library = page.getByRole('dialog', {name: 'Biblioteca personal'});
  await expect(library.getByText('Los cambios se guardan en memoria durante esta visita.')).toBeVisible();
  await expect(library.getByRole('link', {name: /Ficha de prueba/})).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
});

test('redirects, retiro, fallback y borradores resuelven desde archivos estáticos', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, javaScriptEnabled: false});
  try {
    const page = await context.newPage();
    await page.goto(`${zh}previous/entry/`);
    await expect(page).toHaveURL(entry);
    await page.goto(`${zh}sample/retired/`);
    await expect(page).toHaveURL(entry);
    await page.goto(`${zh}sample/gone/`);
    await expect(main(page).getByRole('heading', {name: 'Ficha retirada'})).toBeVisible();
    expect((await page.goto(`${zh}sample/draft/`))?.status()).toBe(404);
    await page.goto(`${base}en/apuntes/fixture-zh/sample/detail/`);
    await expect(main(page).getByRole('heading', {name: 'Entry available in another language'})).toBeVisible();
    await main(page).getByRole('link', {name: 'Español'}).click();
    await expect(page).toHaveURL(detail);
  } finally {
    await context.close();
  }
});

test('el selector compacto muestra los idiomas y la consulta cabe en 360 px', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto(base);
  await page.locator('.idiom-language-overflow summary').click();
  await page.locator('.idiom-language-overflow').getByRole('link', {name: 'Mandarín de prueba'}).click();
  await expect(page).toHaveURL(zh);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('la biblioteca exporta, rechaza una importación inválida y borra solo la lista confirmada', async ({page}) => {
  await page.goto(entry);
  await page.getByRole('button', {name: 'Guardar en favoritos'}).click();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos'})).toBeVisible();
  await page.getByRole('button', {name: 'Biblioteca personal'}).click();
  const modal = page.getByRole('dialog', {name: 'Biblioteca personal'});
  await expect(modal.getByRole('link', {name: /Ficha de prueba/})).toBeVisible();
  const [download] = await Promise.all([page.waitForEvent('download'), modal.getByRole('button', {name: 'Exportar'}).click()]);
  const exported = JSON.parse(await readFile(await download.path(), 'utf8'));
  expect(exported).toMatchObject({version: 1, entries: [{key: 'fixture-zh/entry', favorite: true}]});
  const file = modal.locator('input[type=file]');
  await file.setInputFiles({name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{"version":9}')});
  await expect(modal.getByRole('alert')).toHaveText('El archivo de biblioteca no es válido.');
  await file.setInputFiles({name: 'library.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify({
    version: 1, entries: [{key: 'fixture-zh/detail', favorite: true, visitedAt: 0}],
  }))});
  await expect(modal.getByRole('link', {name: /Detalle de prueba/})).toBeVisible();
  await modal.getByRole('button', {name: 'Borrar lista'}).click();
  await modal.getByRole('group', {name: '¿Borrar los elementos de esta lista?'}).getByRole('button', {name: 'Borrar lista'}).click();
  await expect(modal.getByText('Todavía no has guardado fichas.')).toBeVisible();
  await modal.getByRole('button', {name: 'Recientes', exact: true}).click();
  await expect(modal.getByRole('link', {name: /Ficha de prueba/})).toBeVisible();
});
