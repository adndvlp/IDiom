import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {mkdir, mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {buildNavigation, projectCapabilities} from '../plugins/navigation-data.mts';
import {verifyArtifact} from '../scripts/content/artifact.mts';
import {releaseIssues} from '../scripts/content/release.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {writeContentFixture, writeFixtureFile, writeLanguageFixture} from './fixtures/content-files.mjs';
import {standardsFixture} from './fixtures/p10.mjs';
import {pilotCandidateFixture} from './fixtures/p11.mjs';

const origin = 'https://example.org';
const mount = '/IDiom/';
const {content, media} = standardsFixture();
const files = compileContent(content, {includeFixtures: true});

test('el cierre requiere derechos, piloto y auditoría revisada para el lockfile actual', () => {
  const lockfileSha256 = 'a'.repeat(64);
  const audit = {lockfileSha256, status: 'reviewed', unmitigatedCritical: 0, evidence: 'specs/verification/P13-cierre.md'};
  const ready = {pilotReady: true, licenseReady: true, rightsReady: true, lockfileSha256, audit, auditEvidenceReady: true};
  assert.deepEqual(releaseIssues(ready), []);
  assert.equal(releaseIssues({...ready, pilotReady: false, licenseReady: false, rightsReady: false}).length, 3);
  assert.match(releaseIssues({...ready, audit: {...audit, status: 'pending'}})[0], /auditoría/);
  assert.match(releaseIssues({...ready, auditEvidenceReady: false})[0], /auditoría/);
  assert.match(releaseIssues({...ready, audit: {...audit, lockfileSha256: 'b'.repeat(64)}})[0], /lockfile/);
  assert.match(releaseIssues({...ready, audit: {...audit, unmitigatedCritical: 1}})[0], /críticas/);
});

test('la CLI de cierre verifica una entrega aislada y exige el informe registrado', async (context) => {
  const cwd = await mkdtemp(join(tmpdir(), 'idiom-release-'));
  context.after(() => rm(cwd, {recursive: true, force: true}));
  const {content, media} = pilotCandidateFixture();
  const [language] = content.languages;
  const root = join(cwd, 'content');
  const evidence = 'specs/verification/release-fixture.md';
  const lockfile = '{}';
  await Promise.all([
    writeContentFixture(root, {...content, languages: []}),
    writeLanguageFixture(join(root, 'languages', language.profile.id), language, media),
    ...Object.entries({
      'package.json': {license: 'SEE LICENSE IN LICENSE'},
      'package-lock.json': lockfile,
      'LICENSE': 'Texto sintético de prueba',
      'licenses/fixture.txt': 'Aviso sintético de prueba',
      'THIRD_PARTY_NOTICES.md': 'Avisos sintéticos de prueba',
      'specs/dependencies/distribution-rights.md': 'Registro sintético de prueba',
      'specs/dependencies/release-audit.json': {
        status: 'reviewed', unmitigatedCritical: 0, evidence,
        lockfileSha256: createHash('sha256').update(lockfile).digest('hex'),
      },
    }).map(([path, data]) => writeFixtureFile(join(cwd, path), data)),
  ]);
  const script = fileURLToPath(new URL('../scripts/content/verify-release.mts', import.meta.url));
  const verify = () => spawnSync(process.execPath, [script], {cwd, encoding: 'utf8'});
  const missing = verify();
  assert.equal(missing.status, 1, missing.stderr);
  assert.match(missing.stderr, /revisión de la auditoría/);
  await writeFixtureFile(join(cwd, evidence), 'Informe sintético de prueba');
  const ready = verify();
  assert.equal(ready.status, 0, ready.stderr);
  assert.match(ready.stdout, /Revisión de publicación completa/);
});

test('el manifiesto distingue disponibilidad por locale y conserva las direcciones acreditadas', () => {
  const releases = [{source: 'es', target: 'zh-Hans', version: '999.0.0.0', platform: 'macOS', mobile: false,
    evidence: 'specs/verification/P08/fixture.md'}];
  const es = projectCapabilities(buildNavigation(files, 'es', mount, mount), releases);
  const en = projectCapabilities(buildNavigation(files, 'en', mount + 'en/', mount), []);
  assert.equal(es.version, 1);
  assert.equal(en.locale, 'en');
  assert.equal(es.languages['fixture-zh'].fallbacks, 0);
  assert.ok(en.languages['fixture-zh'].fallbacks > 0);
  assert.ok(es.languages['fixture-zh'].reviewedAudio > 0);
  assert.equal(es.languages['fixture-zh'].contextual, true);
  assert.equal(es.languages['fixture-zh'].practice, true);
  assert.equal(es.languages['fixture-zh'].standards, true);
  assert.deepEqual(es.freeTranslation.directions, [{source: 'es', target: 'zh-Hans', version: '999.0.0.0',
    platform: 'macOS', mobile: false}]);
  assert.deepEqual(en.freeTranslation.directions, []);
});

test('el cierre comprueba rutas profundas, índices, audio y referencias en ambos locales', async (context) => {
  const dir = await mkdtemp(join(tmpdir(), 'idiom-artifact-'));
  context.after(() => rm(dir, {recursive: true, force: true}));
  async function put(path, data) {
    const file = join(dir, path);
    await mkdir(dirname(file), {recursive: true});
    await writeFile(file, data);
  }
  for (const [path, bytes] of media) await put(path, bytes);
  await put('.nojekyll', '');
  for (const [locale, prefix] of [['es', ''], ['en', 'en/']]) {
    await put(prefix + 'assets/main.js', 'void 0;');
    await put(prefix + 'assets/styles.css', 'main { color: inherit; }');
    const navigation = buildNavigation(files, locale, mount + prefix, mount);
    const index = projectCapabilities(navigation, []);
    for (const [path, body] of navigation.assets) await put(prefix + path, body);
    await put(prefix + 'navigation/capabilities.json', JSON.stringify(index));
    await put(prefix + '404.html', `<html lang="${locale}"></html>`);
    for (const page of [{path: mount + prefix, kind: 'home'}, ...navigation.routes]) {
      const path = page.path.slice(mount.length) + 'index.html';
      const target = page.kind === 'redirect' ? page.to : page.path;
      const noindex = ['fallback', 'retired', 'redirect'].includes(page.kind);
      const metadata = page.kind === 'redirect' ? `<meta http-equiv="refresh" content="0;url=${target}">`
        : page.kind === 'card' ? [{locale, path: page.path}, ...page.alternates].map((item) =>
          `<link rel="alternate" hreflang="${item.locale}" href="${origin + item.path}">`).join('') : '';
      await put(path, `<html lang="${locale}"><head><link rel="canonical" href="${origin + target}">` +
        (noindex ? '<meta name="robots" content="noindex">' : '') + metadata +
        `<link rel="stylesheet" href="${mount + prefix}assets/styles.css">` +
        `<script src="${mount + prefix}assets/main.js"></script></head></html>`);
    }
  }

  const verify = () => verifyArtifact({directory: dir, files, url: origin, baseUrl: mount, releases: []});
  await verify();
  const requested = new Set();
  const servedOrigin = 'https://preview.example.org';
  const types = {html: 'text/html', json: 'application/json', js: 'text/javascript', css: 'text/css', wav: 'audio/wav'};
  const serve = async (url, options) => {
    const {origin: host, pathname} = new URL(url);
    assert.equal(host, servedOrigin);
    assert.equal(options.redirect, 'manual');
    requested.add(pathname);
    const file = pathname.slice(mount.length) + (pathname.endsWith('/') ? 'index.html' : '');
    return readFile(join(dir, file)).then(
      (bytes) => new Response(bytes, {headers: {'content-type': types[file.split('.').at(-1)]}}),
      (error) => {
        if (error.code !== 'ENOENT') throw error;
        return new Response('Página desconocida', {status: 404, headers: {'content-type': 'text/html'}});
      },
    );
  };
  const verifyServed = (request = serve) =>
    verifyArtifact({directory: dir, files, url: origin, baseUrl: mount, releases: [], servedOrigin}, request);
  const report = await verifyServed();
  assert.equal(report.httpResponses, requested.size);
  for (const prefix of ['', 'en/']) {
    const base = mount + prefix;
    assert.ok(requested.has(base + 'navigation/capabilities.json'));
    assert.ok(requested.has(base + 'assets/main.js'));
    assert.ok([...requested].some((path) => path.startsWith(base + 'apuntes/')));
  }
  assert.ok(requested.has(mount + [...media.keys()][0]));
  await assert.rejects(verifyServed(async (url, options) =>
    new URL(url).pathname.endsWith('/assets/main.js')
      ? new Response('<!doctype html>', {headers: {'content-type': 'text/html'}})
      : serve(url, options)), /MIME.*main\.js|main\.js.*MIME/);
  await assert.rejects(verifyServed(async (url, options) =>
    new URL(url).pathname === mount
      ? Response.redirect('https://preview.example.org/', 302)
      : serve(url, options)), /se esperaba HTTP 200, se recibió 302/);
  await assert.rejects(verifyServed(async (url, options) => {
    const response = await serve(url, options);
    if (response.status === 404) return new Response('Página desconocida', {headers: response.headers});
    return response;
  }), /HTTP 404/);
  await assert.rejects(verifyServed(async (url, options) =>
    new URL(url).pathname.endsWith('/navigation/cards.json')
      ? new Response('{}', {headers: {'content-type': 'application/json'}})
      : serve(url, options)), /cards\.json.*artefacto/);
  const sample = (partition) => [...requested].find((path) => path.startsWith(mount + partition));
  const practice = sample('en/navigation/practice/');
  await assert.rejects(verifyServed(async (url, options) =>
    new URL(url).pathname === practice
      ? new Response('Página desconocida', {status: 404, headers: {'content-type': 'text/html'}})
      : serve(url, options)), /en\/navigation\/practice\/.*se recibió 404/);
  const standards = sample('navigation/standards/');
  await assert.rejects(verifyServed(async (url, options) =>
    new URL(url).pathname === standards
      ? new Response('[]', {headers: {'content-type': 'application/json'}})
      : serve(url, options)), /navigation\/standards\/.*artefacto/);
  for (const prefix of ['', 'en/']) {
    for (const partition of ['search', 'contextual', 'practice', 'review', 'standards']) {
      assert.equal([...requested].filter((path) => path.startsWith(`${mount}${prefix}navigation/${partition}/`)).length, 1);
    }
  }
  await put('.env', 'FIXTURE_ONLY=true');
  await assert.rejects(verify, /Archivo oculto inesperado: .env/);
  await rm(join(dir, '.env'));
  const [audioPath, bytes] = [...media][0];
  await put(audioPath, 'audio dañado');
  await assert.rejects(verify, /SHA-256/);
  await put(audioPath, bytes);
  await put('en/navigation/cards.json', '{}');
  await assert.rejects(verify, /en\/navigation\/cards\.json/);
  const navigation = buildNavigation(files, 'en', mount + 'en/', mount);
  await put('en/navigation/cards.json', navigation.assets.get('navigation/cards.json'));
  await rm(join(dir, 'en/apuntes/fixture-zh/sample/render/index.html'));
  await assert.rejects(verify, /en\/apuntes\/fixture-zh\/sample\/render\/index\.html/);
  await put('en/apuntes/fixture-zh/sample/render/index.html',
    '<html lang="en"><script src="https://example.net/tracker.js"></script></html>');
  await assert.rejects(verify, /tracker\.js/);
});
