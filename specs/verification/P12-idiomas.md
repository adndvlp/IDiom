# P12 · Integración de idiomas por bloques

**Estado** Infraestructura de integración verificada en local. Publicación de la expansión pendiente.  
**Fecha** 2026-12-12, hora de Ciudad de México.  
**Base IDiom** `4b2860114df8ea15ca4ae8b08b45af5a5864b1f2` más los cambios de P12.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

`content:verify-language` lee una entrega externa en su propia carpeta y la comprueba junto al contenido base. Conserva el resto de los idiomas, detecta pérdidas de rutas históricas o cambios sin revisión en originales públicos y usa el mismo verificador de SHA-256 que la compilación. Expone las localizaciones vigentes, los fallbacks, el audio y las ediciones de estándares del candidato. [Contrato de entrega P12](../guides/contrato-de-entrega-v1.md#integración-por-bloques-p12).

La compuerta de publicación exige que el candidato de P11 esté verificado antes de incorporar otros idiomas al catálogo público. La validación de una entrega aislada sigue disponible. Se ajustaron las pruebas del sitio para verificar los catálogos vacíos y poblados según el índice de cada artefacto y para aceptar las particiones legítimas de ejercicios de P09.

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/expansion.test.mjs` sobre P11 | Rojo. Faltaba el verificador de entregas por idioma. |
| `node --test tests/expansion.test.mjs tests/publication.test.mjs tests/curriculum.test.mjs` | 19 pruebas verdes en la primera comprobación de integración. |
| `npm run typecheck`, `npm run content:generate -- --check` y `npm test` | Tipos correctos, siete archivos generados vigentes y 80 pruebas verdes. |
| `npm run verify:dependencies` y `npm run content:validate` | 1 178 versiones inventariadas. Contrato editorial válido en el repositorio actual. |
| `npm run verify:publication -- --if-published` | Estado pendiente de P11, con salida 0 para el catálogo actual en preparación. |
| `npm run verify:static` | Diez pruebas de artefacto en raíz y `/IDiom/`. |
| `npm run verify:navigation` | Build de navegación sintética en `es/en`. |
| Builds temporales de P12 y `npm run test:artifact` | Diez pruebas de artefacto en raíz y `/IDiom/` con francés y ruso visibles y alemán en borrador. |
| `npm exec -- playwright test --reporter=dot` | 174 de 174 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |

El [fixture P12](../../tests/fixtures/p12.mjs) usa una ficha sintética por idioma y comparte el mismo identificador de ficha para comprobar el namespace. Los casos verifican incorporación individual, aislamiento de los borradores, escritura latina y cirílica, fallbacks y conservación de rutas al trasladar o retirar fichas. Un caso entrega un directorio externo con audio y comprueba que el contenido base permanezca intacto. Otro ejercita la secuencia de P11 con un candidato aislado y sintético.

Los builds temporales compilaron ese fixture con la configuración de navegación y montajes en raíz y `/IDiom/`. Se comprobó la partición de práctica de francés, el fallback inglés de ruso y la ausencia de rutas públicas de alemán en ese estado. Una prueba independiente activa el bloque sintético de alemán y comprueba su índice. Los directorios de la simulación se eliminaron al terminar.

`npm run measure:static` midió cinco visitas a la portada actual de `/IDiom/` con el perfil móvil reproducible de Chromium. Los LCP fueron 1 400, 1 268, 1 244, 1 256 y 1 300 ms. La mediana fue **1 268 ms** y el CLS fue **0** en las cinco visitas.

## Conservación de identidades retiradas

Sobre `002108f`, el verificador aceptaba reactivar una ficha retirada si la entrega conservaba su ruta e ID. La comprobación compara el estado con el contenido base. La regresión usa un bloque sintético y cubre el retiro directo, el retiro con redirección y la incorporación de un reemplazo con ID propio. [Prueba de integración](../../tests/expansion.test.mjs).

| Comprobación | Resultado observado |
| --- | --- |
| `node --test --test-name-pattern='una identidad retirada' tests/expansion.test.mjs` | Falló en la base porque aceptaba la reactivación. Pasó con la comprobación del estado. |
| `npm run typecheck`, `npm test` y `npm run content:validate` | Tipos correctos, 92 pruebas verdes y contenido base válido. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |
| `npm run verify:static` y `npm run verify:navigation` | Compilaciones `es/en` en raíz y `/IDiom/`, diez pruebas de artefacto verdes y 44 páginas sintéticas verificadas. |
| `npm exec -- playwright test tests/ui/navigation.spec.ts --grep 'redirects, retiro' --reporter=dot` | Tres ejecuciones verdes en Chromium, Firefox y WebKit. |

## Dependencias pendientes

- Publicación del bloque piloto P11 y sus revisiones externas. El candidato actual conserva el perfil de mandarín en borrador.
- Las entregas de [francés](P12-fr-B1.md), [ruso](P12-ru-B03.md) y [alemán](P12-de-B03.md) están integradas en borrador junto a sus SDD particulares de [francés](../languages/fr-sdd.md), [ruso](../languages/ru-sdd.md) y [alemán](../languages/de-sdd.md). Faltan la revisión lingüística humana, las localizaciones revisadas y las muestras de audio que correspondan.
- Registro, ediciones y permisos de estándares por idioma. Los datos técnicos de prueba no acreditan calidad lingüística, pronunciación ni alcance oficial.
