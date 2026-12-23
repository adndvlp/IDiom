import {expect} from '@playwright/test';
import {localePicker, staticTest} from '../support/static-test';

const production = staticTest();
const preview = staticTest('build-navigation');
const base = '/IDiom/';
const language = base + 'apuntes/fixture-zh/';
const preferences = 'idiom.preferences.v1';

production.use({locale: 'es-MX', colorScheme: 'light'});
preview.use({locale: 'es-MX', colorScheme: 'light'});

production('la apariencia sigue al dispositivo hasta elegirla y se conserva en ambos idiomas', async ({page}) => {
  await page.goto(base);
  const root = page.locator('html');
  await expect(root).toHaveAttribute('data-has-hydrated', 'true');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({colorScheme: 'dark'});
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', {name: 'Activar modo claro'}).click();
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(root).toHaveAttribute('data-has-hydrated', 'true');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await localePicker(page).click();
  await page.getByRole('link', {name: 'English', exact: true}).click();
  await expect(page).toHaveURL(base + 'en/');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', {name: 'Switch to dark mode'}).click();
  await expect(root).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), preferences))
    .toMatchObject({palette: 'dark', locale: 'en'});
});

production('el enlace de salto se muestra sobre la cabecera al recibir el foco', async ({page}) => {
  await page.goto(base);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const skip = page.getByRole('link', {name: 'Saltar al contenido principal'});
  await skip.focus();
  await expect(skip).toBeInViewport();
  expect(await skip.evaluate((node) => {
    const bounds = node.getBoundingClientRect();
    return node.contains(document.elementFromPoint(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2));
  })).toBe(true);
  await skip.press('Enter');
  await expect(page.getByRole('heading', {name: 'Consulta de idiomas'})).toBeInViewport();
});

production('sin almacenamiento se puede cambiar de tema y seguir usando la biblioteca', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {get() {throw new Error('Storage blocked');}});
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const theme = page.getByRole('button', {name: 'Activar modo oscuro'});
  await expect(theme).toBeVisible();
  await theme.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('button', {name: 'Biblioteca personal'}).click();
  await expect(page.getByRole('dialog', {name: 'Biblioteca personal'})).toBeVisible();
});

production('la búsqueda del catálogo vacío filtra idiomas sin crear rutas ni cargar índices', async ({page}) => {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('/navigation/search/')) requests.push(request.url());
  });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const catalog = page.getByRole('region', {name: 'Catálogo', exact: true});
  production.skip(await catalog.getByRole('link').count() > 0, 'Con fichas publicadas se usa el buscador de fichas.');
  const field = page.getByRole('searchbox', {name: 'Buscar un idioma'});
  await expect(field).toBeVisible();
  await page.keyboard.press('Control+k');
  await expect(field).toBeFocused();
  const languages = catalog.getByRole('listitem');
  const initial = await languages.count();
  expect(initial).toBeGreaterThan(0);
  await field.fill('frances');
  await expect(languages).toHaveCount(1);
  await expect(languages.first()).toContainText('Francés');
  await expect(catalog.getByRole('status')).toContainText('Francés');
  expect((await catalog.getByRole('status').boundingBox())!.height).toBeLessThanOrEqual(1);
  await field.fill('Deutsch');
  await expect(languages.first()).toContainText('Alemán');
  await field.fill('qwertyui');
  await expect(catalog.getByText('No hay coincidencias.')).toBeVisible();
  await catalog.getByRole('button', {name: 'Ver todos los idiomas'}).click();
  await expect(languages).toHaveCount(initial);
  await expect(field).toHaveValue('');
  await field.fill('frances');
  await field.press('Escape');
  await expect(languages).toHaveCount(initial);
  await field.fill('chino');
  await expect(languages).toHaveCount(1);
  await field.press('Enter');
  await expect(catalog.getByRole('button', {name: /Mandarín/})).toBeFocused();
  await page.getByRole('button', {name: 'Limpiar búsqueda'}).click();
  await expect(field).toBeFocused();
  await expect(languages).toHaveCount(initial);
  const list = page.getByRole('button', {name: 'Vista de lista'});
  await list.click();
  await expect(list).toHaveAttribute('aria-pressed', 'true');
  const french = catalog.getByRole('button', {name: /Francés/});
  await french.click();
  const details = page.getByRole('dialog', {name: 'Francés'});
  await expect(details).toBeVisible();
  await expect(details).toContainText('En preparación');
  await expect(details.getByRole('link')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(french).toBeFocused();
  await expect(page).toHaveURL('/');
  expect(requests).toEqual([]);
});

preview('la expresión y las siete familias de colores se leen sobre ambas superficies', async ({page}) => {
  await page.goto(language + 'sample/render/');
  const expression = page.locator('#expression-annotated');
  await expect(expression).toBeVisible();
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await page.getByRole('button', {name: 'Activar modo oscuro'}).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
    await expect.poll(() => expression.evaluate((node) => getComputedStyle(node).getPropertyValue('--noun').trim()))
      .toMatch(/^#[0-9a-f]{6}$/i);
    const ratios = await expression.evaluate((node) => {
      const style = getComputedStyle(node);
      function luminance(hex: string) {
        const channels = hex.trim().slice(1).match(/../g)!.map((pair) => parseInt(pair, 16) / 255);
        return channels.map((c) => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4)
          .reduce((sum, c, i) => sum + c * [.2126, .7152, .0722][i], 0);
      }
      const background = luminance(style.getPropertyValue('--surface').trim().replace(/^#fff$/, '#ffffff'));
      return ['noun', 'pronoun', 'verb', 'adjective', 'adverb', 'article', 'linking', 'ink', 'secondary', 'muted', 'accent']
        .map((token) => {
          const foreground = luminance(style.getPropertyValue('--' + token));
          return [token, (Math.max(foreground, background) + .05) / (Math.min(foreground, background) + .05)] as const;
        });
    });
    for (const [token, ratio] of ratios) expect(ratio, mode + ' ' + token).toBeGreaterThanOrEqual(4.5);
  }
});

production('en móvil se solicita temprano solo el paisaje del tema inicial y las portadas pequeñas', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.emulateMedia({colorScheme: 'dark'});
  const artwork = new Set<string>();
  page.on('request', (request) => {
    const filename = new URL(request.url()).pathname.split('/').pop()!;
    if (filename.endsWith('.webp')) artwork.add(filename);
  });
  await page.goto(base);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const hero = page.locator('.idiom-hero');
  const selected = await hero.evaluate((node) => {
    const image = getComputedStyle(node).backgroundImage;
    return Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="preload"][as="image"]'))
      .some((link) => matchMedia(link.media).matches && image.includes(link.href));
  });
  expect(selected).toBe(true);
  expect([...artwork].filter((file) => /^(day|night)-/.test(file))).toEqual([expect.stringMatching(/^night-mobile-/)]);
  for (const img of await page.locator('.idiom-tile img').all()) {
    await expect.poll(() => img.evaluate((node: HTMLImageElement) => node.currentSrc)).toContain('-small-');
  }
});

production('en móvil los cuatro idiomas iniciales caben por encima de la barra inferior', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const tiles = page.locator('.idiom-planned .idiom-tile');
  production.skip(await tiles.count() !== 4, 'Esta comprobación corresponde al catálogo inicial.');
  const last = (await tiles.last().boundingBox())!;
  const bottomBar = (await page.locator('.idiom-main-actions').boundingBox())!;
  expect(last.y + last.height).toBeLessThanOrEqual(bottomBar.y);
});

production('en móvil los dos selectores de traducción dejan espacio para el nombre completo', async ({page}) => {
  await page.setViewportSize({width: 320, height: 640});
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.getByRole('button', {name: 'Consulta contextual'}).click();
  await page.getByRole('tab', {name: 'Libre'}).click();
  const dialog = page.getByRole('dialog');
  for (const name of ['Idioma de origen', 'Idioma de destino']) {
    const select = dialog.getByRole('combobox', {name});
    await expect(select).toBeVisible();
    expect((await select.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    const available = await select.evaluate((node: HTMLSelectElement) => {
      const context = document.createElement('canvas').getContext('2d')!;
      const style = getComputedStyle(node);
      context.font = style.fontSize + ' ' + style.fontFamily;
      const width = context.measureText(node.selectedOptions[0].text).width;
      return node.clientWidth - width - parseFloat(style.paddingInlineStart);
    });
    expect(available).toBeGreaterThan(22);
  }
  expect(await dialog.evaluate((node) => node.scrollWidth - node.clientWidth)).toBeLessThanOrEqual(1);
});

preview('al tocar fuera de un menú abierto se despeja la lectura', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto(base);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  for (const menu of [localePicker(page), page.locator('.idiom-language-overflow summary')]) {
    await menu.click();
    await expect(menu.locator('..')).toHaveAttribute('open', '');
    await page.locator('.idiom-hero').click({position: {x: 12, y: 250}});
    await expect(menu.locator('..')).not.toHaveAttribute('open', '', {timeout: 1000});
  }
});

preview('sin JavaScript la portada conserva los enlaces y oculta las acciones inertes', async ({browser, baseURL}) => {
  const page = await browser.newPage({baseURL, javaScriptEnabled: false, viewport: {width: 360, height: 800}});
  try {
    await page.goto(base);
    await expect(page.getByRole('button', {name: 'Buscar fichas'})).toHaveCount(0);
    await expect(page.getByRole('button', {name: 'Activar modo oscuro'})).toHaveCount(0);
    await page.getByRole('region', {name: 'Catálogo', exact: true}).getByRole('link', {name: /Mandarín/}).click();
    await page.getByRole('main').getByRole('link', {name: /Grupo de prueba/}).click();
    await page.getByRole('main').getByRole('link', {name: /Render de prueba/}).click();
    await expect(page.locator('#expression-annotated [data-layer="original"]')).toHaveText(['你', '好', '，', '12', '。']);
    await expect(page.getByRole('button', {name: 'Practicar'})).toHaveCount(0);
    await expect(page.getByRole('link', {name: 'Ver grupos'})).toBeVisible();
  } finally {
    await page.close();
  }
});

preview('la portada publicada abre una búsqueda enfocada y la ficha prioriza la expresión', async ({page}) => {
  await page.goto(base);
  const trigger = page.getByRole('main').getByRole('button', {name: 'Buscar fichas', exact: true});
  await expect(trigger).toBeVisible();
  await trigger.click();
  const field = page.getByRole('combobox', {name: 'Buscar por texto, título o alias'});
  await expect(field).toBeFocused();
  await field.fill('Render de prueba');
  await page.getByRole('option').filter({hasText: 'Render de prueba'}).click();
  await expect(page).toHaveURL(language + 'sample/render/');
  const original = page.locator('#expression-annotated [data-layer="original"]');
  const paradigm = page.getByRole('table', {name: 'Paradigma de prueba'});
  await expect(original.first()).toBeInViewport();
  expect((await original.first().boundingBox())!.y).toBeLessThan((await paradigm.boundingBox())!.y);
  await page.getByRole('button', {name: 'Activar modo oscuro'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(original).toHaveText(['你', '好', '，', '12', '。']);
});

preview('la búsqueda de la barra móvil conserva su lugar y devuelve el foco sin desplazar el catálogo', async ({page}) => {
  await page.setViewportSize({width: 360, height: 560});
  await page.goto(base);
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const position = await page.evaluate(() => window.scrollY);
  const button = page.getByRole('navigation', {name: 'Principal'}).getByRole('button', {name: 'Buscar', exact: true});
  await expect(button).toBeInViewport();
  await button.click();
  await expect(page.getByRole('dialog')).toHaveCount(1);
  await expect(page.getByRole('combobox', {name: 'Buscar por texto, título o alias'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(position);
});

preview('en móvil el índice lleva al grupo activo sin recorrer una ficha larga', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  await page.goto(language + 'sample/render/');
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
  const jump = page.getByRole('link', {name: 'Ver grupos', exact: true});
  await expect(jump).toBeInViewport();
  await jump.press('Enter');
  const sidebar = page.getByRole('navigation', {name: 'Grupos'});
  await expect(sidebar).toBeInViewport();
  await sidebar.getByRole('link', {name: 'Ficha de prueba', exact: true}).click();
  await expect(page).toHaveURL(language + 'sample/entry/');
  await expect(page.getByRole('heading', {level: 1, name: 'Ficha de prueba', exact: true})).toHaveCount(1);
  await expect(page.locator('.idiom-block').first()).toBeInViewport();
});
