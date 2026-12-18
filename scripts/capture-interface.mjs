import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mkdir} from 'node:fs/promises';
import {chromium, firefox, webkit} from '@playwright/test';
import {createStaticServer} from '../tests/support/static-server.mjs';

// Run after verify:static and verify:navigation. Only /IDiom/ uses test content.
const engine = process.argv[2] ?? 'chromium';
const drivers = {chromium, firefox, webkit};
assert.ok(Object.hasOwn(drivers, engine), 'Usa chromium, firefox o webkit.');
const folder = `tmp/gui-evidence/${engine}`;
await mkdir(folder, {recursive: true});

const card = '/IDiom/apuntes/fixture-zh/sample/render/';
const screens = [
  ['portada-clara', '/', 1440, 900, 'light'],
  ['portada-oscura', '/', 1440, 900, 'dark'],
  ['panoramica', '/', 2560, 1080, 'dark'],
  ['movil-claro', '/', 360, 800, 'light'],
  ['movil-oscuro', '/', 390, 844, 'dark'],
  ['tableta', '/en/', 768, 1024, 'light'],
  ['lista', '/', 390, 844, 'light', 'Vista de lista'],
  ['biblioteca', '/', 1280, 800, 'dark', 'Biblioteca personal'],
  ['consulta', '/', 360, 800, 'light', 'Consulta contextual'],
  ['muestra-busqueda', '/IDiom/', 390, 844, 'light', 'Buscar fichas'],
  ['muestra-ficha', card, 1440, 900, 'light'],
  ['muestra-ficha-oscura', card, 390, 844, 'dark'],
  ['muestra-practica', card, 360, 800, 'light', 'Practicar'],
];

const server = createStaticServer('build-navigation');
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await drivers[engine].launch();
  for (const [name, path, width, height, colorScheme, action] of screens) {
    const page = await browser.newPage({viewport: {width, height}, locale: 'es-MX', colorScheme, reducedMotion: 'reduce'});
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    try {
      const response = await page.goto(origin + path, {waitUntil: 'networkidle'});
      assert.equal(response.status(), 200, path);
      await page.locator('html[data-has-hydrated="true"]').waitFor();
      if (action) await page.getByRole('button', {name: action, exact: true}).click();
      if (name === 'consulta') await page.getByRole('tab', {name: 'Libre'}).click();
      if (name === 'muestra-busqueda') {
        await page.getByRole('combobox', {name: 'Buscar por texto, título o alias'}).fill('ni hao');
        await page.getByRole('listbox').getByRole('option').first().waitFor();
      }
      if (name === 'muestra-practica') await page.getByRole('textbox', {name: 'Tu respuesta'}).waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('html').getAttribute('data-theme'), colorScheme);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name);
      if (name === 'panoramica') {
        const size = await page.locator('.idiom-hero').evaluate((el) => getComputedStyle(el).backgroundSize);
        assert.match(size, /cover|contain|auto/, 'El paisaje debe conservar sus proporciones.');
        const first = await page.locator('.idiom-tile').first().boundingBox();
        assert.ok(first && first.y + first.height <= height, 'La primera tarjeta debe verse completa.');
      }
      await page.screenshot({path: `${folder}/${name}.png`, animations: 'disabled'});
      assert.deepEqual(errors, [], name);
    } finally {
      await page.close();
    }
  }
  console.log(`${screens.length} capturas con ${engine} ${browser.version()} en ${folder}`);
} finally {
  await browser?.close();
  server.close();
}
