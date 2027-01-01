import assert from 'node:assert/strict';
import {cp, mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import test from 'node:test';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {readContent, readLanguage} from '../scripts/content/input.mts';
import {assessLanguageDelivery} from '../scripts/content/language-delivery.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {writeContentFixture, writeFixtureFile} from './fixtures/content-files.mjs';

const template = 'specs/guides/plantilla-idioma';
const card = 'fichas/hello-world/saludo.md';
const base = {schemaVersion: 1, locales: ['es', 'en'], groups: [{id: 'hello-world', order: 1}],
  concepts: [], languages: [], ui: {es: {}, en: {}}};
const withLanguage = (bundle) => ({...base, languages: [bundle]});

async function setup(t) {
  const root = await mkdtemp(join(tmpdir(), 'idiom-md-'));
  t.after(() => rm(root, {recursive: true, force: true}));
  await writeContentFixture(root, base);
  const path = join(root, 'languages/pt');
  await cp(template, path, {recursive: true});
  const save = (file, value) => writeFixtureFile(join(path, file), value);
  const replace = async (file, change) => save(file, change(await readFile(join(path, file), 'utf8')));
  return {root, path, save, replace, read: () => readLanguage(path, 'pt')};
}

test('la plantilla de dos archivos se descubre y se valida sin publicar ni registrar el idioma', async (t) => {
  const {root} = await setup(t);
  const content = await readContent(root);
  const [bundle] = content.languages;
  assert.deepEqual(bundle.profile, {id: 'pt', tag: 'pt-BR', script: 'Latn', direction: 'ltr', voiceLocales: [],
    defaultReadingSystems: [], availableLocales: ['es', 'en'], groupOrder: ['hello-world'], status: 'draft'});
  assert.deepEqual(bundle.cards[0].expressionIds, ['saludo-text']);
  assert.deepEqual(bundle.cards[0].exampleIds, ['saludo-example']);
  assert.deepEqual(bundle.examples[0].expressionIds, ['saludo-example']);
  assert.equal(bundle.expressions[1].segments[0].text, 'Olá, Ana!');
  assert.equal(bundle.expressionLocalizations.length, 4);
  assert.ok(bundle.cardLocalizations.every((entry) => entry.status === 'draft' && !entry.review));
  assert.equal(assessLanguageDelivery(base, 'pt', bundle).cards.draft, 1);
  const files = compileContent(content);
  for (const [file, before] of compileContent(base)) {
    if (file !== 'curriculum.json') assert.equal(files.get(file), before, file);
  }
  assert.deepEqual(JSON.parse(files.get('curriculum.json')).coverage.pt, []);
});

test('una ficha adicional cabe en un archivo y puede coexistir con el perfil y las fichas v1', async (t) => {
  const {root, read} = await setup(t);
  const original = await read();
  await writeContentFixture(root, withLanguage(original));
  const dir = join(root, 'languages/pt');
  await rm(join(dir, 'idioma.md'));
  await rm(join(dir, card));
  await writeFixtureFile(join(dir, 'fichas/hello-world/uso.md'), `---
kind: rule
prerequisites: [saludo]
expressionIds: [saludo-text]
locales:
  es:
    title: Uso
    remember: Di el saludo en voz alta.
---
## es

Un **saludo** inicia una conversación.`);
  const bundle = await read();
  assert.equal(assessLanguageDelivery(base, 'pt', bundle).cards.draft, 2);
  assert.equal(bundle.expressions.length, 2);
  assert.equal(bundle.cardLocalizations.find((row) => row.cardId === 'uso').remember, 'Di el saludo en voz alta.');
});

test('el perfil infiere la escritura y la dirección y respeta la configuración indicada', async (t) => {
  const {replace, read} = await setup(t);
  await replace('idioma.md', (md) => md.replace('pt-BR', 'ar'));
  const {profile, expressions} = await read();
  assert.equal(profile.direction, 'rtl');
  assert.equal(profile.script, 'Arab');
  assert.equal(expressions[0].lang, 'ar');
  await replace('idioma.md', (md) => md.replace('tag: ar', 'tag: sr\nscript: Latn\ndirection: ltr'));
  assert.equal((await read()).profile.script, 'Latn');
});

test('un perfil ausente o erróneo explica qué archivo o dato necesita el autor', async (t) => {
  const {path, read, save, replace} = await setup(t);
  await replace('idioma.md', (md) => md.replace('pt-BR', 'pt_BR'));
  await assert.rejects(read(), /idioma\.md.*tag/);
  await save('idioma.md', '---\ntag: pt-BR\n---\nTexto suelto');
  await assert.rejects(read(), /idioma\.md.*metadatos/);
  await rm(join(path, 'idioma.md'));
  await assert.rejects(read(), /idioma\.md.*profile\.json/);
});

// Metadatos sintéticos de prueba. No constituyen una revisión editorial.
async function reviewed(t) {
  const fixture = await setup(t);
  const review = 'review: {reviewer: Test, date: 2026-01-01, evidence: Test}';
  await fixture.replace('idioma.md', (md) => md.replace('tag:', `status: published
sources:
  - {id: ref, title: Test, checkedAt: 2026-01-01, scope: Test, evidence: Test}
tag:`));
  await fixture.replace(card, (md) => md.replace('kind:', `status: published\n${review}\nsourceIds: [ref]\nkind:`)
    .replaceAll('    title:', `    status: reviewed\n    sourceRevision: 1\n    ${review}\n    title:`));
  return fixture;
}

test('el idioma revisado en memoria obtiene nombre, ruta y búsqueda con el flujo estático habitual', async (t) => {
  const {read} = await reviewed(t);
  const bundle = await read();
  assert.deepEqual(assessLanguageDelivery(base, 'pt', bundle).locales.map((l) => l.reviewed), [1, 1]);
  const files = compileContent(withLanguage(bundle));
  for (const [locale, mount, name, translation] of [['es', '/', /portugués/i, '¡Hola!'],
    ['en', '/IDiom/en/', /Portuguese/i, 'Hello!']]) {
    const {global, routes, assets} = buildNavigation(files, locale, mount);
    assert.match(global.languages[0].label, name);
    const page = routes.find((route) => route.kind === 'card');
    assert.equal(page.path, mount + 'apuntes/pt/hello-world/saludo/');
    assert.ok(JSON.stringify(page).includes(translation));
    assert.ok(JSON.parse(assets.get('navigation/search/pt.json')).groups.length);
  }
  const custom = {...withLanguage(bundle), ui: {es: {'language.pt.label': 'Portugués brasileño'}, en: {}}};
  assert.equal(buildNavigation(compileContent(custom), 'es', '/').global.languages[0].label, 'Portugués brasileño');
});

test('el estado del perfil no revisa textos ni sustituye la evidencia de las traducciones', async (t) => {
  const {replace, read} = await reviewed(t);
  await replace(card, (md) => md.replaceAll('    status: reviewed', '    status: draft'));
  const draft = await read();
  assert.throws(() => compileContent(withLanguage(draft)), {code: 'publication'});
  await replace(card, (md) => md.replaceAll('    status: draft', '    status: reviewed').replace(/^    review: .+$/gm, ''));
  const unverified = await read();
  assert.throws(() => compileContent(withLanguage(unverified)), {code: 'review'});
});

test('los errores de autoría indican el archivo y rechazan datos ambiguos o incompletos', async (t) => {
  const {read, save} = await setup(t);
  const md = await readFile(join(template, card), 'utf8');
  for (const [bad, error] of [
    [md.replace('## en', '## es'), /saludo\.md.*es/],
    [md.replace('## en', '## fr'), /saludo\.md.*fr/],
    [md.slice(0, md.indexOf('## en')), /saludo\.md.*en/],
    [md.replace('    translation: "¡Hola!"', ''), /saludo\.md.*translation/],
    [md.replace('expression: "Olá!"', ''), /saludo\.md.*translation/],
    [md.replace('expression: "Olá!"', 'expression: {id: otro, text: Olá}'), /saludo\.md.*id/],
    [md.replace('translation: "¡Hola!"', 'translation: {status: published}'), /saludo\.md.*status/],
    [md.replace('kind:', 'id: otro\nkind:'), /saludo\.md.*id/],
    [md.replace('kind:', 'exampleIds: []\nkind:'), /saludo\.md.*exampleIds/],
    [md.replace('kind:', 'typo: true\nkind:'), /saludo\.md.*typo/],
    [md.split('locales:')[0] + 'locales: []\n---\n## es\nTexto', /saludo\.md.*locales/],
  ]) {
    await save(card, bad);
    await assert.rejects(read(), error);
  }
  await save(card, md);
  await save('profile.json', (await read()).profile);
  await assert.rejects(read(), /idioma\.md.*profile\.json/);
});

test('una revisión requiere versión explícita y no se actualiza al modificar el original', async (t) => {
  const {read, replace} = await reviewed(t);
  await replace(card, (md) => md.replace('kind:', 'revision: 2\nkind:'));
  const stale = await read();
  assert.throws(() => compileContent(withLanguage(stale)), {code: 'revision'});
  await replace(card, (md) => md.replace('    sourceRevision: 1', ''));
  await assert.rejects(read(), /saludo\.md.*sourceRevision/);
});

test('la ficha puede incluir segmentos, lecturas y glosas sin crear registros separados', async (t) => {
  const {read, replace} = await reviewed(t);
  await replace(card, (md) => md.replace('expression: "Olá!"', `expression:
  text: "Olá!"
  readings: [{system: test, value: "test", segmentIds: [word]}]
  segments:
    - {id: word, kind: word, text: Olá}
    - {id: end, kind: punctuation, text: "!"}`)
    .replace('translation: "¡Hola!"', `translation:
      naturalTranslation: "¡Hola!"
      glosses: [{segmentIds: [word], kind: meaning, text: hola}]`));
  const files = compileContent(withLanguage(await read()));
  const {routes} = buildNavigation(files, 'es', '/');
  const page = routes.find((route) => route.kind === 'card');
  assert.deepEqual(page.expressions['saludo-text'].readings[0].segmentIds, ['word']);
  assert.equal(page.expressionLocalizations['saludo-text'].glosses[0].text, 'hola');
  await replace(card, (md) => md.replace('kind: punctuation, text: "!"', 'kind: punctuation, text: "?"'));
  const broken = await read();
  assert.throws(() => compileContent(withLanguage(broken)), {code: 'segments'});
});

test('la misma ficha en archivos separados y compactos da una salida idéntica y rechaza colisiones', async (t) => {
  const {root, read, save} = await reviewed(t);
  const compact = await read();
  const separate = join(root, 'separate');
  await writeContentFixture(separate, withLanguage(compact));
  assert.deepEqual(compileContent(await readContent(separate)), compileContent(withLanguage(compact)));
  await save('expressions/saludo-text.json', compact.expressions[0]);
  const duplicate = await read();
  assert.throws(() => compileContent(withLanguage(duplicate)), /saludo-text/);
});
