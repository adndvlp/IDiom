import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
const base = '/IDiom/';
const language = base + 'apuntes/fixture-zh/';
const card = language + 'sample/render/';

async function expectPageFits(page: Page) {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth))
    .toBeLessThanOrEqual(1);
}

async function expectDialogFits(panel: Locator) {
  await expect(panel).toBeVisible();
  expect(await panel.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
}

async function expectNavbarFits(page: Page) {
  const menu = page.locator('.idiom-language-overflow summary');
  const tools = page.locator('.idiom-navbar-tools');
  await expect(menu).toBeVisible();
  await expect(tools).toBeVisible();
  const [menuBox, toolsBox] = await Promise.all([menu.boundingBox(), tools.boundingBox()]);
  if (!menuBox || !toolsBox) throw new Error('La barra debe permanecer visible durante la medición.');
  expect(menuBox.x + menuBox.width).toBeLessThanOrEqual(toolsBox.x);
}

for (const width of [640, 320]) {
  test.describe(`${width} píxeles CSS`, () => {
    test.use({locale: 'es-MX', viewport: {width, height: 512}});

    test('los menús de idioma se cierran con Escape o al mover el foco fuera', async ({page}) => {
      await page.goto(base);
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
      await expectNavbarFits(page);
      const languages = page.locator('.idiom-language-overflow');
      const summary = languages.locator('summary');
      const firstLanguage = languages.getByRole('link').first();
      await summary.press('Enter');
      await expect(firstLanguage).toBeVisible();
      await expectPageFits(page);
      await firstLanguage.focus();
      await expect(firstLanguage).toBeFocused();
      await page.keyboard.press('Escape');
      await expect(languages).not.toHaveAttribute('open', '');
      await expect(summary).toBeFocused();

      await summary.press('Enter');
      await languages.getByRole('link').last().focus();
      await page.getByRole('button', {name: 'Buscar fichas', exact: true}).focus();
      await expect(languages).not.toHaveAttribute('open', '');

      const locale = localePicker(page);
      await locale.press('Enter');
      const english = page.getByRole('link', {name: 'English', exact: true});
      await expect(english).toBeVisible();
      await expectPageFits(page);
      await english.focus();
      const catalog = page.getByRole('region', {name: 'Catálogo', exact: true});
      await catalog.getByRole('link').first().focus();
      await expect(locale.locator('..')).not.toHaveAttribute('open', '');
      await locale.press('Enter');
      await english.press('Enter');
      await expect(page).toHaveURL(base + 'en/');
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
      await expectNavbarFits(page);
    });

    test('la ficha, la consulta, la práctica y la cobertura conservan el ancho y el foco', async ({page}) => {
      await page.goto(card);
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
      await expect(page.getByRole('heading', {name: 'Render de prueba', exact: true})).toBeVisible();
      await expectPageFits(page);

      const context = page.getByRole('button', {name: 'Consulta contextual', exact: true});
      await context.press('Enter');
      const lookup = page.getByRole('dialog', {name: 'Consulta contextual'});
      await expectDialogFits(lookup);
      await lookup.getByRole('tab', {name: 'Contextual', exact: true}).press('ArrowRight');
      await expect(lookup.getByRole('tab', {name: 'Libre', exact: true})).toBeFocused();
      await expect(lookup.getByRole('textbox', {name: 'Borrador'})).toBeVisible();
      await expectDialogFits(lookup);
      await page.keyboard.press('Escape');
      await expect(lookup).toBeHidden();
      await expect(context).toBeFocused();

      const practice = page.getByRole('button', {name: 'Practicar', exact: true});
      await practice.press('Enter');
      const exercises = page.getByRole('dialog', {name: 'Ejercicios voluntarios'});
      await expect(exercises.getByRole('textbox', {name: 'Tu respuesta'})).toBeVisible();
      await expectDialogFits(exercises);
      await page.keyboard.press('Escape');
      await expect(exercises).toBeHidden();
      await expect(practice).toBeFocused();

      await page.goto(language);
      await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
      const standards = page.getByRole('button', {name: 'Cobertura de estándares', exact: true});
      await standards.press('Enter');
      const coverage = page.getByRole('dialog', {name: 'Cobertura de estándares'});
      await expect(coverage.getByRole('combobox', {name: 'Marco y edición'})).toBeVisible();
      await expectDialogFits(coverage);
      await page.keyboard.press('Escape');
      await expect(coverage).toBeHidden();
      await expect(standards).toBeFocused();
      await expectPageFits(page);
    });
  });
}
