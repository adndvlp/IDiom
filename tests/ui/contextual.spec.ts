import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const production = staticTest();
const base = '/IDiom/';
const language = `${base}apuntes/fixture-zh/`;
const sample = `${language}sample/`;
const corpusRequests = '/navigation/contextual/';

async function openContext(page: Page, title = 'Consulta contextual') {
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const button = page.getByRole('button', {name: title, exact: true});
  await button.click();
  return page.getByRole('dialog', {name: title, exact: true});
}

async function lookup(panel: Locator, value: string) {
  await panel.getByRole('textbox', {name: 'Texto para buscar en el corpus'}).fill(value);
  await panel.getByRole('button', {name: 'Consultar corpus'}).click();
}

test('muestra los sentidos del corpus y mantiene la consulta sin red después de cargarlo', async ({page, context, baseURL}) => {
  const requests: string[] = [];
  const external: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'fetch' || request.resourceType() === 'xhr') requests.push(request.url());
    if (new URL(request.url()).origin !== baseURL) external.push(request.url());
  });
  await page.goto(language);
  expect(requests.filter((url) => url.includes(corpusRequests))).toEqual([]);
  const panel = await openContext(page);
  await expect(panel.getByText('Escribe una expresión, una lectura o un término.')).toBeVisible();
  expect(requests.filter((url) => url.includes(corpusRequests))).toEqual([`${baseURL}${base}navigation/contextual/fixture-zh.json`]);

  await context.setOffline(true);
  await lookup(panel, '你好');
  const matches = panel.getByRole('list', {name: 'Coincidencias y variantes'});
  await expect(matches.getByRole('button')).toHaveCount(2);
  await matches.getByRole('button', {name: /Sentido de prueba/}).click();
  const result = panel.locator('.idiom-contextual-result');
  await expect(result.getByRole('group', {name: 'Traducción natural'}).getByText('Sentido de prueba', {exact: true})).toBeVisible();
  await expect(result.getByRole('list', {name: 'Glosas'})).toHaveCount(0);
  await expect(result.getByRole('link', {name: 'Sentido de prueba'})).toHaveAttribute('href', `${sample}context-alternate/#expression-context-alternate`);
  await expect(result.getByText('Revisión 1')).toBeVisible();

  await lookup(panel, 'nǐ hǎo');
  await expect(result.getByRole('link', {name: 'Ficha de prueba'})).toBeVisible();
  await lookup(panel, '你好之外');
  await expect(panel.getByRole('status')).toHaveText('No hay coincidencias en el corpus.');
  await expect(result).toHaveCount(0);
  expect(requests.filter((url) => url.includes(corpusRequests))).toEqual([`${baseURL}${base}navigation/contextual/fixture-zh.json`]);
  expect(external).toEqual([]);
  await context.setOffline(false);
});

test('abre la expresión activa y un ejemplo sin perder el borrador, con foco y enlaces de vuelta', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto(`${sample}render/`);
  const header = page.getByRole('button', {name: 'Consulta contextual', exact: true});
  const panel = await openContext(page);
  await expect(panel.locator('.idiom-original-text')).toHaveText('你好， 12。');
  const scroll = await page.evaluate(() => window.scrollY);
  await panel.evaluate((element) => {element.scrollTop = element.scrollHeight;});
  expect(await panel.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(scroll);
  const contextualTab = panel.getByRole('tab', {name: 'Contextual', exact: true});
  await contextualTab.press('ArrowRight');
  const freeTab = panel.getByRole('tab', {name: 'Libre', exact: true});
  await expect(freeTab).toBeFocused();
  const draft = panel.getByRole('textbox', {name: 'Borrador'});
  await draft.fill('Borrador local\npara conservar');
  await page.keyboard.press('Escape');
  await expect(header).toBeFocused();

  await openContext(page);
  await lookup(panel, '甲');
  await expect(panel.locator('.idiom-contextual-result .idiom-original-text')).toHaveText('甲');
  await panel.getByRole('tab', {name: 'Libre'}).click();
  await expect(draft).toHaveValue('Borrador local\npara conservar');
  await panel.getByRole('tab', {name: 'Contextual', exact: true}).click();
  await panel.getByText('Ejemplos de las fichas', {exact: true}).click();
  await panel.getByRole('link', {name: 'Ejemplo de prueba', exact: true}).click();
  await expect(page).toHaveURL(`${sample}render/#expression-form`);
  await expect(panel).toBeHidden();
  await expect(page.locator('#expression-form')).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('el locale sin traducción enlaza a la ficha revisada y la dirección inversa distingue términos', async ({page}) => {
  const missing = `${base}en/apuntes/fixture-zh/sample/context-es/`;
  await page.goto(missing);
  const english = await openContext(page, 'Contextual lookup');
  await expect(english.getByRole('status')).toHaveText('This expression has no reviewed translation in this explanation language.');
  await expect(english.getByText('Original de prueba', {exact: true})).toHaveCount(0);
  await english.getByRole('link', {name: 'Español', exact: true}).click();
  await expect(page).toHaveURL(`${sample}context-es/#expression-context-es`);
  const panel = await openContext(page);
  await panel.getByRole('combobox', {name: 'Dirección'}).selectOption('explanation');
  await lookup(panel, 'entrada contextual');
  await expect(panel.getByText('Término de ficha', {exact: true})).toBeVisible();
  await expect(panel.locator('.idiom-original-text')).toHaveText('你好');
  await lookup(panel, 'Glosa conjunta');
  await expect(panel.getByRole('status')).toHaveText('No hay coincidencias en el corpus.');
});

test('en un curso carga el nivel de la ficha y deja los demás para la búsqueda', async ({page}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    const [, shard] = request.url().split(corpusRequests);
    if (shard) requests.push(shard);
  });
  await page.goto(`${base}apuntes/fixture-course/family/whose/`);
  const panel = await openContext(page);
  await expect(panel.locator('.idiom-original-text')).toHaveText('我妈妈叫安娜。');
  expect(requests).toEqual(['fixture-course/one-b.json']);

  await lookup(panel, '你好！');
  const result = panel.locator('.idiom-contextual-result');
  await expect(result.getByRole('link', {name: 'En la puerta'})).toBeVisible();
  await expect(result.getByRole('link', {name: 'En casa'})).toBeVisible();
  expect(requests).toEqual(['fixture-course/one-b.json', 'fixture-course/one.json']);
});

test('un índice fallido puede reintentarse con la misma consulta', async ({page}) => {
  const asset = '**/navigation/contextual/fixture-zh.json';
  await page.route(asset, (route) => route.fulfill({status: 503}), {times: 1});
  await page.goto(language);
  const panel = await openContext(page);
  await expect(panel.getByRole('status')).toHaveText('No se pudo cargar el corpus.');
  await lookup(panel, '你好');
  await panel.getByRole('button', {name: 'Reintentar'}).click();
  await expect(panel.getByRole('list', {name: 'Coincidencias y variantes'}).getByRole('button')).toHaveCount(2);
});

test('un cambio de idioma cancela la carga anterior y evita resultados obsoletos', async ({page}) => {
  const chinese = '**/navigation/contextual/fixture-zh.json';
  let release!: () => void;
  const held = new Promise<void>((resolve) => {release = resolve;});
  await page.route(chinese, async (route) => {
    await held;
    await route.continue();
  });
  await page.addInitScript(() => {
    const fetch = window.fetch.bind(window);
    window.fetch = (url, options) => {
      if (typeof url === 'string' && url.endsWith('/contextual/fixture-zh.json')) {
        options?.signal?.addEventListener('abort', () => {document.documentElement.dataset.contextualAborted = 'true';});
      }
      return fetch(url, options);
    };
  });
  try {
    await page.goto(language);
    const [panel] = await Promise.all([openContext(page), page.waitForRequest(chinese)]);
    await panel.getByRole('combobox', {name: 'Idioma estudiado'}).selectOption('fixture-ru');
    await expect(page.locator('html')).toHaveAttribute('data-contextual-aborted', 'true');
    release();
    await lookup(panel, 'Привет');
    await expect(panel.locator('.idiom-original-text')).toHaveText('Привет');
    await expect(panel.getByRole('list', {name: 'Coincidencias y variantes'})).toHaveCount(0);
    await expect(panel.getByRole('link', {name: 'Equivalente de prueba'})).toBeVisible();
  } finally {
    release();
  }
});

production('la consulta en producción indica si el catálogo tiene expresiones disponibles', async ({page}) => {
  await page.goto(`${base}en/`);
  const hasLanguages = await page.getByRole('region', {name: 'Catalog', exact: true}).getByRole('link').count() > 0;
  const panel = await openContext(page, 'Contextual lookup');
  if (hasLanguages) {
    await expect(panel.getByRole('button', {name: 'Look up in corpus'})).toBeDisabled();
    await expect(panel.getByRole('combobox', {name: 'Studied language'})).toBeVisible();
  } else {
    await expect(panel.getByRole('status')).toHaveText('There are no published expressions to look up yet.');
    await expect(panel.getByRole('button', {name: 'Look up in corpus'})).toHaveCount(0);
  }
});
