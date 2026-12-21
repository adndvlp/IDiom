import {expect} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const production = staticTest();
const test = staticTest('build-navigation');
const key = 'idiom.preferences.v1';
const base = '/IDiom/';
const entry = 'apuntes/fixture-zh/sample/entry/';
const detail = 'apuntes/fixture-zh/sample/detail/';

for (const mount of ['/', base]) {
  production(`${mount} la portada genérica prioriza la preferencia y luego el idioma del navegador`, async ({browser, baseURL}) => {
    const context = await browser.newContext({baseURL, locale: 'en-GB'});
    try {
      const page = await context.newPage();
      await page.goto(`${mount}?ref=preview`);
      await expect(page).toHaveURL(`${mount}en/?ref=preview`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
      await expect(localePicker(page)).toHaveText('English');
      await localePicker(page).click();
      await page.getByRole('link', {name: 'Español', exact: true}).click();
      await expect(page).toHaveURL(`${mount}?ref=preview`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'es');
      expect(await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey)!), key)).toEqual({locale: 'es'});
      const newVisit = await context.newPage();
      await newVisit.goto(mount);
      await expect(newVisit.locator('html')).toHaveAttribute('lang', 'es');
      await expect(newVisit.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
      await localePicker(newVisit).click();
      await newVisit.getByRole('link', {name: 'English', exact: true}).click();
      await expect(newVisit).toHaveURL(`${mount}en/`);
      await newVisit.goBack();
      await expect(newVisit).toHaveURL(mount);
      await newVisit.reload();
      await expect(newVisit).toHaveURL(mount);
      await expect(newVisit.locator('html')).toHaveAttribute('lang', 'es');
      await page.goBack();
      await expect(page).toHaveURL(`${mount}en/?ref=preview`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    } finally {
      await context.close();
    }
  });
}

test('el selector conserva la ficha, el original, el historial y las preferencias válidas', async ({page}) => {
  await page.addInitScript((storageKey) => {
    if (!localStorage.getItem(storageKey)) localStorage.setItem(storageKey, JSON.stringify({
      locale: 'en', palette: 'dark', speechRate: 0.75, showGlosses: false,
    }));
  }, key);
  await page.goto(`${base}${entry}?ref=preview`);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  const original = page.locator('[data-layer="original"][lang="zh-Hans"][dir="ltr"]');
  await expect(original).toHaveText('你好');
  await expect(page.locator('.idiom-block-translation')).toHaveText('Ficha de prueba');
  await page.getByRole('button', {name: 'Guardar en favoritos'}).click();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos'})).toHaveAttribute('aria-pressed', 'true');
  await expect(localePicker(page)).toHaveText('Español');
  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page).toHaveURL(`${base}en/${entry}?ref=preview`);
  await expect(page.getByRole('heading', {name: 'Test entry'})).toBeVisible();
  await expect(page.locator('.idiom-block-translation')).toHaveText('Test entry');
  await expect(page.getByRole('button', {name: 'Remove from favorites'})).toHaveAttribute('aria-pressed', 'true');
  await expect(original).toHaveText('你好');
  await localePicker(page).click();
  await page.getByRole('link', {name: 'Español', exact: true}).click();
  await expect(page).toHaveURL(`${base}${entry}?ref=preview`);
  await page.reload();
  await expect(original).toHaveText('你好');
  expect(await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey)!), key)).toEqual({
    locale: 'es', palette: 'dark', speechRate: 0.75, showGlosses: false,
  });
  await page.goBack();
  await expect(page).toHaveURL(`${base}en/${entry}?ref=preview`);
  await page.goForward();
  await expect(page).toHaveURL(`${base}${entry}?ref=preview`);
});

test('las fichas y el selector se pueden leer y navegar sin JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, javaScriptEnabled: false, locale: 'fr-CA', viewport: {width: 360, height: 800}});
  try {
    const page = await context.newPage();
    await page.goto(`${base}en/${entry}`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', {name: 'Test entry'})).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
    await expect(page.locator('[data-layer="original"][lang="zh-Hans"]')).toHaveText('你好');
    await localePicker(page).press('Enter');
    await page.getByRole('link', {name: 'Español', exact: true}).click();
    await expect(page).toHaveURL(`${base}${entry}`);
    await expect(page.getByRole('heading', {name: 'Ficha de prueba'})).toBeVisible();
    expect((await page.goto(`${base}fr/${entry}`))?.status()).toBe(404);
    await localePicker(page).click();
    await expect(page.getByRole('link', {name: 'English', exact: true})).toHaveAttribute('href', `${base}en/`);
  } finally {
    await context.close();
  }
});

test('el fallback anuncia la falta de localización y la preferencia espera una ficha vigente', async ({page}) => {
  await page.goto(`${base}${detail}`);
  await localePicker(page).click();
  await page.getByRole('link', {name: /English/}).click();
  await expect(page).toHaveURL(`${base}en/${detail}`);
  await expect(page.getByRole('heading', {name: 'Entry available in another language'})).toBeVisible();
  await expect(page.locator('.idiom-originals')).toHaveCount(0);
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex');
  expect(await page.evaluate((storageKey) => localStorage.getItem(storageKey), key)).toBeNull();
  await page.getByRole('main').getByRole('link', {name: 'Español'}).click();
  await expect(page).toHaveURL(`${base}${detail}`);
  expect(await page.evaluate((storageKey) => JSON.parse(localStorage.getItem(storageKey)!), key)).toEqual({locale: 'es'});
});

test('la elección explícita de español funciona con almacenamiento bloqueado', async ({browser, baseURL}) => {
  const context = await browser.newContext({baseURL, locale: 'en-US'});
  try {
    await context.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {get() {throw new Error('storage blocked');}});
    });
    const page = await context.newPage();
    await page.goto(`${base}en/`);
    await localePicker(page).click();
    await page.getByRole('link', {name: 'Español', exact: true}).click();
    await expect(page).toHaveURL(base);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await page.reload();
    await expect(page).toHaveURL(base);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  } finally {
    await context.close();
  }
});
