import {expect} from '@playwright/test';
import type {Locator, Page} from '@playwright/test';
import {staticTest} from '../support/static-test';

const test = staticTest('build-navigation');
test.use({timezoneId: 'America/New_York'});
const root = '/IDiom/';
const language = 'apuntes/fixture-zh/';
const card = `${language}sample/render/`;
const fixtureTime = new Date('2026-11-01T05:30:00.000Z');

async function hydrated(page: Page) {
  await expect(page.locator('html')).toHaveAttribute('data-has-hydrated', 'true');
}

async function openPractice(page: Page) {
  await hydrated(page);
  await page.getByRole('button', {name: 'Practicar', exact: true}).click();
  return page.getByRole('dialog', {name: 'Ejercicios voluntarios'});
}

async function openAgenda(page: Page, locale = 'es') {
  await hydrated(page);
  const name = locale === 'en' ? 'Review' : 'Repaso';
  await page.getByRole('button', {name, exact: true}).click();
  return page.getByRole('dialog', {name});
}

async function check(panel: Locator, response: string) {
  await panel.getByRole('textbox', {name: 'Tu respuesta'}).fill(response);
  await panel.getByRole('button', {name: 'Comprobar', exact: true}).click();
}

test('la lectura no carga ejercicios y el panel acepta variantes, conserva tonos y permite repetir o saltar por teclado', async ({page}) => {
  await page.setViewportSize({width: 360, height: 800});
  const requests: string[] = [];
  page.on('request', (request) => {
    if (/\/navigation\/(practice|review)\//.test(request.url())) requests.push(new URL(request.url()).pathname);
  });
  await page.goto(root + card);
  await expect(page.getByRole('heading', {name: 'Render de prueba', exact: true})).toBeVisible();
  expect(requests).toEqual([]);
  const start = page.getByRole('button', {name: 'Practicar', exact: true});
  await hydrated(page);
  await start.press('Enter');
  const panel = page.getByRole('dialog', {name: 'Ejercicios voluntarios'});
  await expect(panel.getByRole('heading', {name: 'Introduce la variante de prueba.'})).toBeFocused();
  expect(requests).toEqual([`/IDiom/navigation/practice/fixture-zh/render.json`]);
  await check(panel, 'ni hao');
  await expect(panel.getByText('La respuesta no coincide con las variantes aceptadas.')).toBeVisible();
  await expect(panel.getByRole('button', {name: 'Bien'})).toHaveCount(0);
  await panel.getByRole('button', {name: 'Repetir ejercicio'}).click();
  const input = panel.getByRole('textbox', {name: 'Tu respuesta'});
  await input.fill(' ni\u030c ha\u030co ');
  await input.evaluate((element) => element.dispatchEvent(new CompositionEvent('compositionstart', {bubbles: true})));
  await page.keyboard.press('Escape');
  await expect(panel).toBeVisible();
  await panel.getByRole('button', {name: 'Comprobar', exact: true}).click();
  await expect(panel.getByText('Respuesta aceptada.')).toHaveCount(0);
  await input.evaluate((element) => element.dispatchEvent(new CompositionEvent('compositionend', {bubbles: true})));
  await panel.getByRole('button', {name: 'Comprobar', exact: true}).click();
  await expect(panel.getByText('Respuesta aceptada.')).toBeVisible();
  await panel.getByRole('button', {name: 'Siguiente ejercicio'}).click();
  await expect(panel.getByRole('heading', {name: 'Recuerda la muestra.'})).toBeFocused();
  await panel.getByRole('button', {name: 'Saltar'}).press('Enter');
  await expect(panel.getByRole('heading', {name: 'Selecciona la opción de prueba.'})).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(start).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('tarjeta, elección, completar y ordenar conservan modalidades y alternativas', async ({page}) => {
  await page.goto(`${root}${card}#practice-b-flashcard`);
  const panel = page.getByRole('dialog', {name: 'Ejercicios voluntarios'});
  await panel.getByRole('button', {name: 'Ver solución'}).click();
  await expect(panel.getByText('Compara tu respuesta con la solución.')).toBeVisible();
  await panel.getByRole('button', {name: 'Siguiente ejercicio'}).click();
  await panel.getByRole('radio', {name: '乙', exact: true}).check();
  await panel.getByRole('button', {name: 'Comprobar', exact: true}).click();
  await expect(panel.getByText('La respuesta no coincide con las variantes aceptadas.')).toBeVisible();
  await panel.getByRole('button', {name: 'Siguiente ejercicio'}).click();
  await expect(panel.getByRole('button', {name: 'Comprobar', exact: true})).toBeDisabled();
  await check(panel, '甲');
  await expect(panel.getByText('Respuesta aceptada.')).toBeVisible();
  await panel.getByRole('button', {name: 'Siguiente ejercicio'}).click();
  const tokens = panel.getByRole('group', {name: 'Fichas disponibles'});
  await tokens.getByRole('button', {name: '甲'}).click();
  await tokens.getByRole('button', {name: '乙', exact: true}).last().click();
  await panel.getByRole('button', {name: 'Deshacer último paso'}).click();
  await tokens.getByRole('button', {name: '乙', exact: true}).last().click();
  await tokens.getByRole('button', {name: '乙', exact: true}).first().click();
  await panel.getByRole('button', {name: 'Comprobar', exact: true}).click();
  await expect(panel.getByText('Respuesta aceptada.')).toBeVisible();
});

test('la escucha se carga a petición y su transcripción accesible solo permite autoevaluación', async ({page}) => {
  const audio = '**/media/fixture-zh/*.wav';
  let requests = 0;
  await page.route(audio, (route) => {requests++; return route.abort();});
  await page.goto(`${root}${card}#practice-f-listen`);
  const panel = page.getByRole('dialog', {name: 'Ejercicios voluntarios'});
  await expect(panel.getByText('Escucha el audio completo o usa la transcripción.')).toBeVisible();
  expect(requests).toBe(0);
  await panel.getByRole('button', {name: 'Reproducir audio del ejercicio'}).click();
  await expect(panel.getByText('No se pudo reproducir el audio.', {exact: false})).toBeVisible();
  expect(requests).toBeGreaterThan(0);
  await expect(panel.getByRole('textbox', {name: 'Tu respuesta'})).toHaveCount(0);
  await panel.getByRole('button', {name: 'Leer transcripción y autoevaluar'}).click();
  await expect(panel.getByText('你好， 12。', {exact: true})).toHaveAttribute('lang', 'zh-Hans');
  await panel.getByRole('textbox', {name: 'Tu respuesta'}).fill('ejemplo');
  await panel.getByRole('button', {name: 'Ver solución'}).click();
  await expect(panel.getByText('Compara tu respuesta con la solución.')).toBeVisible();
  await panel.getByRole('button', {name: 'Siguiente ejercicio'}).click();
  await expect(panel.getByText('Terminaste la práctica.')).toBeVisible();
});

test('el repaso persiste, se puede pausar y posponer, filtra por locale y vuelve al ejercicio de la agenda', async ({page}) => {
  await page.clock.setFixedTime(fixtureTime);
  await page.goto(root + card);
  const panel = await openPractice(page);
  await panel.getByRole('button', {name: 'Activar repaso local'}).click();
  await check(panel, '你好');
  await panel.getByRole('button', {name: 'Bien', exact: true}).click();
  await expect(panel.getByText('Repaso programado.')).toBeVisible();
  await page.goto(root + 'en/' + language);
  const english = await openAgenda(page, 'en');
  await expect(english.getByText('There are no reviews scheduled in this explanation language yet.')).toBeVisible();

  await page.goto(root + language);
  const agenda = await openAgenda(page);
  await expect(agenda.locator('time')).toHaveAttribute('datetime', '2026-11-02T05:30:00.000Z');
  expect(await agenda.locator('time').evaluate((element) => {
    const due = new Date(element.getAttribute('datetime')!);
    return {offset: due.getTimezoneOffset(), hours: due.getHours(), minutes: due.getMinutes(), text: element.textContent?.trim()};
  })).toEqual({offset: 300, hours: 0, minutes: 30, text: expect.stringMatching(/0:30/)});
  await agenda.getByRole('button', {name: 'Pausar repaso'}).click();
  await expect(agenda.getByRole('button', {name: 'Posponer un día'})).toBeDisabled();
  await agenda.getByRole('button', {name: 'Reanudar repaso'}).click();
  await agenda.getByRole('button', {name: 'Posponer un día'}).click();
  await expect(agenda.locator('time')).toHaveAttribute('datetime', '2026-11-03T05:30:00.000Z');
  await agenda.getByRole('button', {name: 'Omitir en esta sesión'}).click();
  await expect(agenda.locator('time')).toHaveCount(0);
  await agenda.getByRole('button', {name: 'Cerrar', exact: true}).click();
  await openAgenda(page);
  await agenda.getByRole('link', {name: 'Render de prueba'}).click();
  await expect(page).toHaveURL(/render\/#practice-a-tones$/);
  await expect(panel.getByRole('heading', {name: 'Introduce la variante de prueba.'})).toBeVisible();
  await panel.getByRole('button', {name: 'Cerrar', exact: true}).click();
  await expect(page).toHaveURL(/render\/$/);
});

test('importa historial sin reactivar la agenda, descarta revisiones antiguas y borra solo el ámbito confirmado', async ({page}) => {
  await page.clock.setFixedTime(fixtureTime);
  await page.goto(root + language);
  const agenda = await openAgenda(page);
  const input = agenda.getByLabel('Importar historial');
  const current = {cardId: 'fixture-zh/render', exerciseId: 'a-tones', locale: 'es', revision: 1,
    at: +fixtureTime, grade: 'good', mode: 'graded', correct: true};
  const file = (value: unknown) => ({name: 'history.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(value))});
  await input.setInputFiles(file({version: 99}));
  await expect(agenda.getByText('El archivo de repaso no es válido.')).toBeVisible();
  const bundle = file({version: 1, enabled: true, events: [
    {...current, id: 'old', revision: 2}, {...current, id: 'es-valid'}, {...current, id: 'en-valid', locale: 'en'},
  ], deferrals: []});
  await input.setInputFiles(bundle);
  await expect(agenda.getByText('Historial importado.')).toBeVisible();
  await input.setInputFiles(bundle);
  await expect(agenda.locator('time')).toHaveCount(1);
  await expect(agenda.getByText('El repaso está pausado.')).toBeVisible();
  const clear = 'Borrar historial de este idioma y lengua de explicación';
  await agenda.getByRole('button', {name: clear}).click();
  await agenda.getByRole('group', {name: /¿Borrar el historial/}).getByRole('button', {name: clear}).click();
  await expect(agenda.locator('time')).toHaveCount(0);
  await page.goto(root + 'en/' + language);
  const english = await openAgenda(page, 'en');
  await expect(english.locator('time')).toHaveCount(1);
});

test('la cuota de repaso conserva la sesión en memoria y la biblioteca mantiene su base separada', async ({page}) => {
  await page.addInitScript(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (this: IDBObjectStore, ...args: Parameters<typeof put>) {
      if (this.transaction.db.name === 'idiom.review.v1') throw new DOMException('Fixture quota', 'QuotaExceededError');
      return put.apply(this, args);
    };
  });
  await page.goto(root + card);
  await hydrated(page);
  const favorite = page.getByRole('button', {name: 'Guardar en favoritos'});
  await favorite.click();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos'})).toHaveAttribute('aria-pressed', 'true');
  const panel = await openPractice(page);
  await panel.getByRole('button', {name: 'Activar repaso local'}).click();
  await expect(panel.getByText('Los cambios se conservan en memoria durante esta visita.')).toBeVisible();
  await check(panel, '你好');
  await panel.getByRole('button', {name: 'Fácil'}).click();
  await expect(panel.getByText('Repaso programado.')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', {name: 'Quitar de favoritos'})).toHaveAttribute('aria-pressed', 'true');
  await openPractice(page);
  await expect(panel.getByRole('button', {name: 'Activar repaso local'})).toBeVisible();
});

test('dos pestañas conservan ambas calificaciones y el respaldo exporta solo los datos de repaso', async ({page, context}) => {
  const peer = await context.newPage();
  await Promise.all([page.goto(root + card), peer.goto(root + card)]);
  const first = await openPractice(page);
  const second = await openPractice(peer);
  await first.getByRole('button', {name: 'Activar repaso local'}).click();
  await expect(second.getByRole('button', {name: 'Pausar repaso'})).toBeVisible();
  await Promise.all([check(first, '你好'), check(second, 'ni hao')]);
  await Promise.all([
    first.getByRole('button', {name: 'Bien', exact: true}).click(),
    second.getByRole('button', {name: 'Otra vez', exact: true}).click(),
  ]);
  await expect(first.getByText('Repaso programado.')).toBeVisible();
  await expect(second.getByText('Repaso programado.')).toBeVisible();
  await page.goto(root + language);
  const agenda = await openAgenda(page);
  await expect(agenda.locator('time')).toHaveCount(1);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    agenda.getByRole('button', {name: 'Exportar historial completo'}).click(),
  ]);
  expect(download.suggestedFilename()).toBe('idiom-review.json');
  const stream = await download.createReadStream();
  const chunks = [];
  for await (const chunk of stream) chunks.push(chunk as Buffer);
  const serialized = Buffer.concat(chunks).toString('utf8');
  expect(serialized).not.toMatch(/你好|ni hao|favorite|visitedAt/);
  const backup = JSON.parse(serialized) as {events: {id: string; mode: string; correct: boolean}[]};
  expect(backup.events.map(({correct}) => correct).sort()).toEqual([false, true]);
  expect(new Set(backup.events.map(({id}) => id)).size).toBe(2);
});
