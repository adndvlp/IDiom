import assert from 'node:assert/strict';
import {test} from 'node:test';
import {resolveSiteSettings} from '../config/site-settings.mts';

test('la configuración predeterminada genera rutas en raíz', () => {
  assert.deepEqual(resolveSiteSettings({}), {
    url: 'https://adndvlp.github.io',
    baseUrl: '/',
  });
});

test('la subruta conserva el nombre del proyecto y admite otro origen', () => {
  assert.deepEqual(resolveSiteSettings({
    IDIOM_SITE_URL: 'https://example.org/',
    IDIOM_BASE_URL: '/IDiom/',
  }), {
    url: 'https://example.org',
    baseUrl: '/IDiom/',
  });
});

test('el origen excluye protocolos no HTTP, rutas, credenciales y parámetros', () => {
  for (const value of [
    'example.org', 'file:///site', 'ftp://example.org',
    'https://user@example.org/', 'https://example.org/IDiom/',
    'https://example.org/?lang=en', 'https://example.org/#home',
  ]) {
    assert.throws(() => resolveSiteSettings({IDIOM_SITE_URL: value}), /IDIOM_SITE_URL/, value);
  }
});

test('la base exige una ruta absoluta y excluye rutas ambiguas', () => {
  for (const value of [
    '', 'IDiom/', '/IDiom', '//host/', '/x/../',
    '/%2f/', '/x/?query=true', '/x/#fragment', '/lengua española/',
  ]) {
    assert.throws(() => resolveSiteSettings({IDIOM_BASE_URL: value}), /IDIOM_BASE_URL/, value);
  }
});
