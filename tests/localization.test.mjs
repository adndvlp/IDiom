import assert from 'node:assert/strict';
import {test} from 'node:test';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {matchBrowserLocale} from '../src/domain/localization/locale.mts';
import {messagesFor} from '../src/domain/localization/messages.mts';
import {parsePreferences} from '../src/storage/preferences.mts';
import {navigationFixture} from './fixtures/p03.mjs';

test('la selección de idioma respeta las prioridades BCP 47 del navegador', () => {
  assert.equal(matchBrowserLocale(['fr-CA', 'en-GB', 'es-MX'], ['es', 'en']), 'en');
  assert.equal(matchBrowserLocale(['invalid_tag', 'es-MX'], ['es', 'en']), 'es');
  assert.equal(matchBrowserLocale(['zh-Hant-TW', 'en'], ['en', 'zh-Hans', 'zh-Hant']), 'zh-Hant');
  assert.equal(matchBrowserLocale(['ja', 'fr'], ['es', 'en']), undefined);
});

test('las preferencias inválidas conservan los campos válidos al leer la clave versionada', () => {
  const locales = ['es', 'en'];
  assert.deepEqual(parsePreferences('{"locale":"fr","palette":"dark","speechRate":0.75,"showGlosses":false}', locales), {
    palette: 'dark', speechRate: 0.75, showGlosses: false,
  });
  assert.deepEqual(parsePreferences('{"locale":"en","palette":"unknown","speechRate":2,"showGlosses":"false"}', locales), {locale: 'en'});
  for (const input of ['{', 'null', '[]', null]) assert.deepEqual(parsePreferences(input, locales), {});
});

test('cada locale público tiene los mismos mensajes propios', () => {
  assert.deepEqual(Object.keys(messagesFor('en')).sort(), Object.keys(messagesFor('es')).sort());
  assert.throws(() => messagesFor('fr'), /Faltan los mensajes de interfaz/);
});

test('el selector distingue destino revisado y fallback sin alterar la identidad ni el original', () => {
  const data = navigationFixture();
  const pilot = data.languages[0];
  const spanish = pilot.cardLocalizations.find(({cardId, locale}) => cardId === 'entry' && locale === 'es');
  const english = pilot.cardLocalizations.find(({cardId, locale}) => cardId === 'entry' && locale === 'en');
  spanish.notes = ['Nota de prueba.'];
  english.notes = ['Test note.'];
  const files = compileContent(data, {includeFixtures: true});
  const es = buildNavigation(files, 'es', '/IDiom/');
  const en = buildNavigation(files, 'en', '/IDiom/en/');
  const card = (navigation, key) => navigation.routes.find((route) => route.card?.key === key);
  const originalKey = 'fixture-zh/entry';
  assert.deepEqual(card(es, originalKey).expressions, card(en, originalKey).expressions);
  assert.equal(card(es, originalKey).card.title, 'Ficha de prueba');
  assert.equal(card(en, originalKey).card.title, 'Test entry');
  const detail = card(es, 'fixture-zh/detail');
  assert.deepEqual(detail.alternates, []);
  assert.deepEqual(detail.localeDestinations.find(({locale}) => locale === 'en'), {locale: 'en',
    path: '/IDiom/en/apuntes/fixture-zh/sample/detail/', available: false});
  assert.equal(card(en, 'fixture-zh/detail').kind, 'fallback');
  for (const [locale, note] of [['es', 'Nota de prueba.'], ['en', 'Test note.']]) {
    const bundle = JSON.parse(files.get(`locales/${locale}.json`));
    assert.equal(bundle.cards[originalKey].notes[0][0].children[0].value, note);
    assert.equal(bundle.expressions[`fixture-zh/${pilot.expressions[0].id}`].naturalTranslation, bundle.cards[originalKey].title);
  }
});

test('las dos paletas conviven con las preferencias de lectura y de idioma', () => {
  for (const palette of ['light', 'dark']) {
    const settings = {palette, locale: 'en', showGlosses: false, speechRate: 1};
    assert.deepEqual(parsePreferences(JSON.stringify(settings), ['es', 'en']), settings);
  }
});
