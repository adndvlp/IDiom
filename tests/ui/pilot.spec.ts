import {expect} from '@playwright/test';
import {resolveSiteSettings} from '../../config/site-settings.mts';
import {verifyArtifact} from '../../scripts/content/artifact.mts';
import {compileContent} from '../../src/domain/content/generate.mts';
import {standardsFixture} from '../fixtures/p10.mjs';
import {fixtureTranslationReleases} from '../support/fixture-translation.mts';
import {localePicker, staticTest} from '../support/static-test';

const preview = staticTest('build-navigation');
const production = staticTest();
const language = 'apuntes/fixture-zh/';
const sample = `${language}sample/render/`;
const original = '你好， 12。';
const segments = ['你', '好', '，', '12', '。'];
const audio = /\/IDiom\/media\/fixture-zh\/[a-f0-9]{64}\.wav$/;

preview('compara las respuestas HTTP del piloto técnico con su artefacto', async ({baseURL}) => {
  const {content} = standardsFixture();
  const {httpResponses} = await verifyArtifact({
    ...resolveSiteSettings({...process.env, IDIOM_BASE_URL: '/IDiom/'}),
    directory: 'build-navigation',
    files: compileContent(content, {includeFixtures: true}),
    releases: fixtureTranslationReleases,
    servedOrigin: baseURL!,
  });
  expect(httpResponses).toBeGreaterThanOrEqual(15);
});

preview('recorre la consulta bilingüe del piloto técnico con búsqueda, audio y trazabilidad', async ({page, baseURL}) => {
  const requestedAudio: string[] = [];
  const external: string[] = [];
  const crashes: string[] = [];
  page.on('request', (request) => {
    if (audio.test(request.url())) requestedAudio.push(request.url());
    if (new URL(request.url()).origin !== baseURL) external.push(request.url());
  });
  page.on('pageerror', (error) => crashes.push(error.message));
  await page.goto('/IDiom/' + language);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.getByRole('button', {name: 'Buscar fichas', exact: true}).click();
  const search = page.getByRole('dialog', {name: 'Buscar fichas'});
  await search.getByRole('combobox', {name: 'Buscar por texto, título o alias'}).fill('Render de prueba');
  await search.getByRole('option').filter({hasText: 'Render de prueba'}).click();
  await expect(page).toHaveURL('/IDiom/' + sample);
  await expect(page.getByRole('heading', {name: 'Render de prueba', exact: true})).toBeVisible();
  const expression = page.locator('#expression-annotated');
  await expect(expression.locator('[data-layer="original"]')).toHaveText(segments);
  expect(requestedAudio).toEqual([]);

  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page).toHaveURL('/IDiom/en/' + sample);
  await expect(page.getByRole('heading', {name: 'Test rendering', exact: true})).toBeVisible();
  await expect(expression.locator('[data-layer="original"]')).toHaveText(segments);
  await expect(page.locator('link[rel="alternate"][hreflang="es"]')).toHaveAttribute('href',
    'https://adndvlp.github.io/IDiom/' + sample);
  await page.reload();
  await expect(expression.locator('[data-layer="original"]')).toHaveText(segments);
  expect(requestedAudio).toEqual([]);

  const response = page.waitForResponse((item) => audio.test(item.url()) && [200, 206].includes(item.status()));
  await expression.getByRole('button', {name: /^Listen/}).click();
  expect(await (await response).headerValue('content-type')).toBe('audio/wav');
  await expect(expression.getByRole('status')).toContainText('Reviewed synthesis');
  await expression.getByRole('button', {name: /^Stop audio/}).click();

  await page.getByRole('button', {name: 'Contextual lookup', exact: true}).click();
  const panel = page.getByRole('dialog', {name: 'Contextual lookup'});
  await expect(panel.locator('.idiom-original-text')).toHaveText(original);
  await expect(panel.getByRole('group', {name: 'Natural translation'}).getByText('Test translation', {exact: true})).toBeVisible();
  await expect(panel.getByRole('list', {name: 'Source entry'}).getByRole('link', {name: 'Test rendering', exact: true})).toHaveAttribute('href',
    '/IDiom/en/' + sample + '#expression-annotated');
  expect(external).toEqual([]);
  expect(crashes).toEqual([]);
});

production('la compilación pública excluye la ficha sintética y sus índices en ambas bases', async ({request}) => {
  for (const base of ['/', '/IDiom/']) {
    for (const locale of ['', 'en/']) {
      expect((await request.get(base + locale + sample)).status()).toBe(404);
      expect((await request.get(base + locale + 'navigation/contextual/fixture-zh.json')).status()).toBe(404);
    }
  }
});
