import assert from 'node:assert/strict';
import {access, readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {test} from 'node:test';
import {gzipSync} from 'node:zlib';
import {resolveSiteSettings} from '../../config/site-settings.mts';

const {baseUrl, url} = resolveSiteSettings(process.env);
const output = process.env.IDIOM_OUTPUT_DIR ?? 'build';

for (const [locale, route, heading, status] of [
  ['es', '', 'Consulta de idiomas', 'Todavía no hay fichas publicadas.'],
  ['en', 'en/', 'Language reference', 'No entries have been published yet.'],
]) {
  test(`estático ${baseUrl + route}: portada y encabezado en ${locale}`, async () => {
    const html = await readFile(join(output, route, 'index.html'), 'utf8');
    assert.match(html, new RegExp(`<html[^>]* lang="${locale}"`));
    assert.match(html, /<nav[^>]*>[\s\S]*?IDiom[\s\S]*?<\/nav>/);
    assert.ok(html.includes(heading));
    const index = JSON.parse(await readFile(join(output, route, 'navigation/cards.json'), 'utf8'));
    const languages = new Set(Object.values(index).map(({languageId}) => languageId));
    assert.equal(html.includes(status), languages.size === 0);
    for (const id of languages) assert.ok(html.includes(`href="${baseUrl + route}apuntes/${id}/"`), id);
    assert.ok(html.includes(`rel="canonical" href="${url + baseUrl + route}"`));
    for (const [language, path] of [['es', ''], ['en', 'en/']]) {
      assert.ok(html.includes(`href="${url + baseUrl + path}" hreflang="${language}"`) ||
        html.includes(`hreflang="${language}" href="${url + baseUrl + path}"`));
    }
    assert.doesNotMatch(html, /AllDoc|alldoc-practice-origin|<iframe\b/i);
  });

  test(`estático ${baseUrl + route}: recursos locales y presupuesto de entrada`, async (context) => {
    const html = await readFile(join(output, route, 'index.html'), 'utf8');
    const tags = html.matchAll(/<(?:script|link)\b[^>]*\b(?:src|href)="([^"]+\.(js|css))"[^>]*>/g);
    const resources = new Map(Array.from(tags, ([, path, extension]) => [path, extension]));
    const sizes = {js: 0, css: 0};
    for (const [path, extension] of resources) {
      assert.ok(path.startsWith(baseUrl + 'assets/') || path.startsWith(baseUrl + route + 'assets/'), path);
      const contents = await readFile(join(output, path.slice(baseUrl.length)));
      sizes[extension] += gzipSync(contents).byteLength;
    }
    context.diagnostic(`JS ${sizes.js} bytes gzip, CSS ${sizes.css} bytes gzip (referencias HTML)`);
    assert.ok(sizes.js > 0 && sizes.js <= 300 * 1024);
    assert.ok(sizes.css > 0 && sizes.css <= 100 * 1024);
  });
}

test(`estático ${baseUrl}: artefacto portable sin runtime de AllDoc`, async () => {
  for (const path of ['.nojekyll', '404.html', 'en/404.html']) {
    await access(join(output, path));
  }
  const files = await readdir(output, {recursive: true});
  for (const path of files) {
    assert.doesNotMatch(path, /(?:^|[/\\])fixture-(?:ar|zh|ru)(?:[/\\]|$)/);
    if (/\.(html|js|json|xml)$/.test(path)) {
      assert.doesNotMatch(await readFile(join(output, path), 'utf8'), /fixture-(?:ar|zh|ru)|Ficha de prueba|Paradigma de prueba/);
    }
    assert.doesNotMatch(path, /(?:^|[/\\])(?:node_modules|runtime|vendor)(?:[/\\]|$)|\.(?:wasm|onnx)$/i);
    assert.doesNotMatch(path, /^(?:en[/\\])?practice(?:[/\\]|$)/i);
  }
});
