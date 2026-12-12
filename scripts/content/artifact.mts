import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {lstat, readFile, readdir} from 'node:fs/promises';
import {join, relative, resolve, sep} from 'node:path';
import {buildNavigation, capabilityPath, projectCapabilities} from '../../plugins/navigation-data.mts';
import type {NavigationRoute} from '../../src/domain/navigation/types.mts';
import type {TranslationRelease} from '../../src/domain/translation/policy.mts';
import {verifyHostedArtifact} from './hosted-artifact.mts';

interface ArtifactOptions {
  directory: string;
  files: ReadonlyMap<string, string>;
  url: string;
  baseUrl: string;
  releases: readonly TranslationRelease[];
  servedOrigin?: string;
}

type Page = NavigationRoute | {kind: 'home' | 'error'; path: string};
const htmlTags = /<(html|link|meta|a|script|iframe|img|audio|video|source|track|embed|object|form)\b((?:"[^"]*"|'[^']*'|[^'">])*)>/gi;
const htmlAttributes = /([^\s=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
const outputPath = (path: string, base: string) =>
  path.slice(base.length) + (path.endsWith('/') ? 'index.html' : '');

function tagsFor(html: string) {
  return Array.from(html.matchAll(htmlTags), ([, name, attributes]) => ({
    name: name.toLowerCase(),
    attrs: Object.fromEntries(Array.from(attributes.matchAll(htmlAttributes), ([, key, double, single, bare]) =>
      [key.toLowerCase(), (double ?? single ?? bare ?? '').replaceAll('&amp;', '&')])),
  }));
}

function checkPage(html: string, page: Page, locale: string, url: string, baseUrl: string, files: Set<string>) {
  const tags = tagsFor(html);
  const href = url + page.path;
  const attributes = (name: string) => tags.filter((tag) => tag.name === name).map(({attrs}) => attrs);
  assert.equal(attributes('html')[0]?.lang, locale, `${page.path}: idioma del HTML`);
  for (const {name, attrs} of tags) {
    const resource = attrs.src ?? attrs.poster ?? attrs.data ?? attrs.action ??
      (name === 'link' && !['alternate', 'canonical'].includes(attrs.rel) ? attrs.href : undefined);
    const reference = resource ?? (name === 'a' ? attrs.href : undefined);
    if (!reference || reference.startsWith('#')) continue;
    const target = new URL(reference, href);
    if (resource !== undefined) assert.equal(target.origin, url, `${page.path}: recurso externo ${reference}`);
    if (target.origin !== url) continue;
    assert.ok(target.pathname.startsWith(baseUrl) && files.has(outputPath(decodeURIComponent(target.pathname), baseUrl)),
      `${page.path}: destino ausente ${reference}`);
  }
  if (page.kind === 'error') return tags;

  const canonical = page.kind === 'redirect' ? page.to : page.path;
  const links = attributes('link');
  const metadata = attributes('meta');
  assert.ok(links.some(({rel, href}) => rel === 'canonical' && href === url + canonical),
    `${page.path}: URL canónica incorrecta`);
  const noindex = page.kind === 'fallback' || page.kind === 'retired' || page.kind === 'redirect';
  assert.equal(metadata.some(({name, content}) => name === 'robots' && content === 'noindex'), noindex,
    `${page.path}: directiva de indexación incorrecta`);
  if (page.kind === 'redirect') {
    assert.ok(files.has(outputPath(page.to, baseUrl)) && metadata.some(({content, ...attrs}) =>
      attrs['http-equiv'] === 'refresh' && content === `0;url=${page.to}`), `${page.path}: redirección incorrecta`);
  }
  if (page.kind === 'card') {
    const expected = [{locale, path: page.path}, ...(page.alternates ?? [])];
    const actual = links.filter(({rel, hreflang}) => rel === 'alternate' && hreflang && hreflang !== 'x-default');
    assert.deepEqual(actual.map(({hreflang, href}) => `${hreflang} ${href}`).sort(),
      expected.map(({locale, path}) => `${locale} ${url + path}`).sort(), `${page.path}: traducciones indexables`);
  }
  return tags;
}

export async function verifyArtifact({directory, files, url, baseUrl, releases, servedOrigin}: ArtifactOptions, request = fetch) {
  const root = resolve(directory);
  const {locales} = JSON.parse(files.get('manifest.json')!) as {locales: string[]};
  const markers = new Set(['.nojekyll', ...locales.slice(1).map((locale) => `${locale}/.nojekyll`)]);
  const emitted = new Set<string>();
  const expected = new Set<string>();
  const hosted = servedOrigin ? {origin: servedOrigin, targets: new Map<string, string>(), missing: [] as string[]} : undefined;
  let bytes = 0;
  let routes = 0;
  for (const entry of await readdir(root, {recursive: true, withFileTypes: true})) {
    if (entry.isDirectory()) continue;
    const full = join(entry.parentPath, entry.name);
    const path = relative(root, full).split(sep).join('/');
    assert.ok(markers.has(path) || !path.split('/').some((part) => part.startsWith('.')),
      `Archivo oculto inesperado: ${path}`);
    assert.ok(entry.isFile(), `El artefacto contiene un archivo no regular: ${path}`);
    const stats = await lstat(full);
    assert.equal(stats.nlink, 1, `El artefacto contiene un enlace duro: ${path}`);
    bytes += stats.size;
    emitted.add(path);
  }
  assert.ok(bytes <= 1_000_000_000, 'El artefacto supera 1 GB.');
  assert.ok(emitted.has('.nojekyll'), 'Falta .nojekyll en el artefacto.');

  for (const [index, locale] of locales.entries()) {
    const prefix = index === 0 ? '' : `${locale}/`;
    const base = baseUrl + prefix;
    const navigation = buildNavigation(files, locale, base, baseUrl);
    const samples = new Set([base]);
    if (hosted) {
      const sample = navigation.routes.find((page) => page.kind === 'card' && page.alternates?.length) ??
        navigation.routes.find((page) => page.kind === 'card' || page.kind === 'fallback');
      if (sample) samples.add(sample.path);
      const missing = base + '__idiom_missing_path__/';
      assert.ok(!emitted.has(outputPath(missing, baseUrl)), `La ruta de prueba existe en el artefacto: ${missing}`);
      hosted.missing.push(missing);
    }
    navigation.assets.set(capabilityPath, JSON.stringify(projectCapabilities(navigation, releases)));
    const sampledPartitions = new Set<string>();
    for (const [path, body] of navigation.assets) {
      const file = prefix + path;
      expected.add(file);
      assert.ok((await readFile(join(root, file), 'utf8')) === body, `Índice distinto de la proyección: ${file}`);
      if (hosted) {
        const [, partition] = path.split('/', 2);
        if (!sampledPartitions.has(partition)) {
          sampledPartitions.add(partition);
          hosted.targets.set(base + path, file);
        }
      }
    }
    if (index === 0) {
      const firstAudio = navigation.audio[0]?.[0];
      if (hosted && firstAudio) hosted.targets.set(baseUrl + firstAudio, firstAudio);
      for (const [path, sha256] of navigation.audio) {
        expected.add(path);
        assert.equal(createHash('sha256').update(await readFile(join(root, path))).digest('hex'), sha256, `SHA-256: ${path}`);
      }
    }
    const pages: Page[] = [{path: base, kind: 'home'}, {path: base + '404.html', kind: 'error'}, ...navigation.routes];
    for (const page of pages) {
      const path = outputPath(page.path, baseUrl);
      expected.add(path);
      const tags = checkPage(await readFile(join(root, path), 'utf8'), page, locale, url, baseUrl, emitted);
      if (hosted && samples.has(page.path)) {
        hosted.targets.set(page.path, path);
        for (const {name, attrs} of tags) {
          const reference = name === 'script' ? attrs.src : name === 'link' && attrs.rel === 'stylesheet' ? attrs.href : undefined;
          if (reference) {
            const target = new URL(reference, url + page.path);
            hosted.targets.set(target.pathname + target.search, outputPath(decodeURIComponent(target.pathname), baseUrl));
          }
        }
      }
    }
    routes += pages.length;
  }
  for (const file of emitted) {
    if (/^(?:[^/]+\/)?(?:navigation|apuntes|media)\//.test(file)) {
      assert.ok(expected.has(file), `Archivo fuera del manifiesto: ${file}`);
    }
  }
  return {
    routes, files: emitted.size, bytes,
    ...(hosted && {httpResponses: await verifyHostedArtifact(hosted.origin, root, hosted.targets, hosted.missing, request)}),
  };
}
