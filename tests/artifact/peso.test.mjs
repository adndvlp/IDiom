import assert from 'node:assert/strict';
import {readFile, readdir, stat} from 'node:fs/promises';
import {join} from 'node:path';
import {test} from 'node:test';
import {resolveSiteSettings} from '../../config/site-settings.mts';

const {baseUrl} = resolveSiteSettings(process.env);
const output = process.env.IDIOM_OUTPUT_DIR ?? 'build';
const files = await readdir(output, {recursive: true});
const pages = files.filter((path) => /(?:^|[/\\])apuntes[/\\].*index\.html$/.test(path));

test(`peso ${baseUrl}: el JavaScript de entrada no lleva la lista de páginas del curso`, async () => {
  for (const [route, prefix] of [['index.html', ''], ['en/index.html', 'en/']]) {
    const html = await readFile(join(output, route), 'utf8');
    const scripts = Array.from(html.matchAll(/<script\b[^>]*\bsrc="([^"]+\.js)"/g), ([, path]) => path);
    assert.ok(scripts.length > 0);
    for (const path of scripts) {
      const source = await readFile(join(output, path.slice(baseUrl.length)), 'utf8');
      const listed = source.match(new RegExp(`${baseUrl}${prefix}apuntes/[\\w-]+/[\\w-]+/`, 'g')) ?? [];
      assert.equal(listed.length, 0, `${path} nombra ${listed.length} páginas, por ejemplo ${listed[0]}`);
    }
  }
});

test(`peso ${baseUrl}: cada página del curso trae sus datos en un archivo contiguo`, async () => {
  for (const path of pages) {
    const page = JSON.parse(await readFile(join(output, path.replace(/index\.html$/, 'page.json')), 'utf8'));
    assert.equal(page.path, baseUrl + path.replaceAll('\\', '/').replace(/index\.html$/, ''));
  }
});

test(`peso ${baseUrl}: el sitio cabe en GitHub Pages con margen`, async (context) => {
  let bytes = 0;
  let html = 0;
  for (const path of files) {
    const info = await stat(join(output, path));
    if (!info.isFile()) continue;
    bytes += info.size;
    if (pages.includes(path)) html += info.size;
  }
  const average = pages.length ? html / pages.length : 0;
  context.diagnostic(`${(bytes / 1e6).toFixed(1)} MB, ${pages.length} páginas de curso, ${(average / 1e3).toFixed(1)} KB de media`);
  // GitHub Pages admite 1 GB por sitio publicado (ADR 0018).
  assert.ok(bytes <= 800e6, 'El sitio publicado supera 800 MB.');
  assert.ok(average <= 48e3, 'La página media del curso supera 48 KB.');
});
