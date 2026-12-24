import assert from 'node:assert/strict';
import {test} from 'node:test';
import {withoutContentRoutes} from '../plugins/client-routes.mjs';

const route = (path) => `  {\n    path: '${path}',\n    component: ComponentCreator('${path}', '0a1'),\n    exact: true\n  },\n`;
const options = {base: '/IDiom/', version: 'abc', routes: 2};

test('el JavaScript de entrada no enumera las páginas de contenido', () => {
  const routes = `import React from 'react';\n\nexport default [\n${route('/IDiom/apuntes/zh/')}${route('/IDiom/apuntes/zh/uno/')}${route('/IDiom/')}];\n`;
  const kept = withoutContentRoutes('routes.js', routes, options);
  assert.doesNotMatch(kept, /apuntes\/zh/);
  assert.match(kept, /contentRoute\("\/IDiom\/", "abc"\)/);
  assert.match(kept, /path: '\/IDiom\/'/);

  const names = withoutContentRoutes('routesChunkNames.json',
    JSON.stringify({'/IDiom/apuntes/zh/-1': {}, '/IDiom/apuntes/zh/uno/-2': {}, '/IDiom/-3': {__comp: 'c'}}), options);
  assert.deepEqual(JSON.parse(names), {'/IDiom/-3': {__comp: 'c'}});

  const registry = withoutContentRoutes('registry.js', ['export default {',
    '  "0a": [() => import("/r/.docusaurus/idiom-navigation/default/route-1.json"), "x"],',
    '  "0b": [() => import("@site/src/pages/index.tsx"), "y"],',
    '  "0c": [() => import("@site/src/components/navigation/ContentPage.tsx"), "z"],};', ''].join('\n'), options);
  assert.doesNotMatch(registry, /idiom-navigation|ContentPage/);
  assert.match(registry, /"0b".*\n\s*\};/);
});

test('la compilación se detiene si Docusaurus cambia la forma de sus listas', () => {
  const routes = `export default [\n${route('/IDiom/apuntes/zh/')}${route('/IDiom/')}];\n`;
  assert.throws(() => withoutContentRoutes('routes.js', routes, options), /Se esperaban 2/);
  assert.throws(() => withoutContentRoutes('routesChunkNames.json', '{}', options), /Se esperaban 2/);
});
