import {expect} from '@playwright/test';
import type {Page} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const test = staticTest();
test.use({locale: 'es-MX'});

async function expectCatalog(page: Page, base: string) {
  const response = await page.request.get(base + 'en/navigation/cards.json');
  expect(response.ok()).toBe(true);
  const index = await response.json() as Record<string, {languageId: string}>;
  const languages = new Set(Object.values(index).map(({languageId}) => languageId));
  const catalog = page.getByRole('region', {name: 'Catalog', exact: true});
  await expect(catalog.getByRole('link')).toHaveCount(languages.size);
  if (!languages.size) await expect(catalog.getByText('No entries have been published yet.')).toBeVisible();
}

for (const base of ['/', '/IDiom/']) {
  test(`${base} sirve ambos idiomas, enlaces y activos en un servidor de archivos`, async ({page, baseURL}) => {
    const externalRequests: string[] = [];
    const failedRequests: string[] = [];
    const cancelledRequests = new Set<string>();
    const pageErrors: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('response', (response) => {
      if (response.status() >= 400) failedRequests.push(response.url());
    });
    page.on('requestfailed', (request) => {
      const reason = request.failure()?.errorText;
      if (reason && ['NS_BINDING_ABORTED', 'net::ERR_ABORTED', 'cancelled', 'Load request cancelled'].includes(reason)) {
        cancelledRequests.add(request.url());
      } else {
        failedRequests.push(`${request.url()} (${reason})`);
      }
    });
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (new URL(url).origin === baseURL) return route.continue();
      externalRequests.push(url);
      return route.abort();
    });

    const response = await page.goto(base + 'en/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.getByRole('heading', {name: 'Language reference'})).toBeVisible();
    await expectCatalog(page, base);
    await expect(page.getByRole('navigation').getByRole('link', {name: 'IDiom'})).toHaveAttribute('href', base + 'en/');

    await page.reload();
    await expect(page.getByRole('heading', {name: 'Language reference'})).toBeVisible();

    await localePicker(page).click();
    await page.getByRole('link', {name: 'Español', exact: true}).click();
    await expect(page).toHaveURL(baseURL + base);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await expect(page.getByRole('heading', {name: 'Consulta de idiomas'})).toBeVisible();

    await page.goBack();
    await expect(page).toHaveURL(baseURL + base + 'en/');
    await expect(page.getByRole('heading', {name: 'Language reference'})).toBeVisible();
    expect(externalRequests).toEqual([]);
    expect(failedRequests).toEqual([]);
    // Leaving a document can cancel its prefetches. Check that those files still resolve.
    for (const url of cancelledRequests) {
      expect((await page.request.head(url)).status(), url).toBe(200);
    }
    expect(pageErrors).toEqual([]);
  });

  test(`${base} mantiene la consulta visible con JavaScript desactivado`, async ({browser, baseURL}) => {
    const context = await browser.newContext({baseURL, javaScriptEnabled: false});
    try {
      const page = await context.newPage();
      await page.goto(base + 'en/');
      await expect(page.getByRole('heading', {name: 'Language reference'})).toBeVisible();
      await expect(page.getByRole('navigation').getByRole('link', {name: 'IDiom'})).toBeVisible();
      await page.getByText('Feature availability', {exact: true}).click();
      await expect(page.getByText('Speech synthesis depends on the voices available locally on your device.')).toBeVisible();
      await expect(page.getByText('Entries and their translations are written and reviewed with AI. They may contain errors.')).toBeVisible();
      await expectCatalog(page, base);
      expect((await page.goto(base + 'ruta-inexistente/'))?.status()).toBe(404);
    } finally {
      await context.close();
    }
  });

  for (const [width, height] of [[360, 800], [768, 1024], [1280, 800]]) {
    test(`${base} cabe en ${width}×${height}`, async ({page}) => {
      await page.setViewportSize({width, height});
      await page.goto(base);
      await expect(page.getByRole('heading', {name: 'Consulta de idiomas'})).toBeVisible();
      await expect(page.getByRole('navigation').getByRole('link', {name: 'IDiom'})).toBeVisible();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(overflow).toBe(false);
    });
  }
}
