# P05 · Verificación del render lingüístico

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `377f7994a6de6a81c6e8bc25e6a243555065ac6a` más los cambios de P05.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

El render recibe las expresiones originales y las localizaciones vigentes. Presenta definiciones, lecturas estándar, ayudas fonéticas, texto segmentado, glosas, traducción natural, anotaciones, ejemplos, recordatorios, notas y fuentes. Los paradigmas opcionales usan referencias a expresiones y rótulos separados por locale. El [ADR 0006](../adrs/0006-render-anotado-y-paradigmas.md) documenta el contrato y las decisiones de lectura.

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `npm exec -- playwright test tests/ui/reading.spec.ts --project=chromium --timeout=12000` sobre los artefactos de P04 | Tres fallos iniciales. Faltaban las rutas sintéticas y los controles de lectura anotada, paradigmas y RTL. |
| `npm run typecheck` y `npm test` | Tipos correctos y 45 pruebas verdes, incluidas 4 de P05. Se cubrieron segmentos discontinuos, frontmatter compatible, matrices inválidas, revisiones y reutilización por ID. |
| `npm run verify:dependencies` | 1 178 versiones con licencia inventariada. Se conservó el lockfile. |
| `npm run content:validate` | Contrato v1 válido con el perfil técnico del piloto. |
| `npm run content:generate -- --check` | 7 archivos generados verificados. |
| `npm run verify:static` | Builds `es/en` en `/` y `/IDiom/`. Diez pruebas de artefacto verdes, incluida la ausencia de rutas y términos sintéticos. |
| `npm exec -- playwright test tests/ui/reading.spec.ts` | Nueve pruebas P05 verdes en Chromium, Firefox y WebKit. |
| `npm run test:ui` y repetición final con `npm exec -- playwright test --reporter=dot` | 81 de 81 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |

Los recorridos comprueban el texto literal seleccionado mediante un rango DOM, glosas que comparten segmentos, referencias discontinuas e implícitas, el acceso a anotaciones por teclado y el cambio a texto continuo. El caso de contraste mide los colores observados de texto contra su fondo y supera 4.5:1. La vista estática conserva `lang` y `dir` del original RTL y las cabeceras accesibles del paradigma. A 360 y 320 píxeles la tabla se desplaza dentro de su contenedor y la página conserva el ancho de la ventana. La preferencia de glosas sobrevive al cambio `es` a `en`. [Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

## Artefactos

| Ruta de producción | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 168 045 B | 15 223 B |
| `/en/` | 166 231 B | 15 223 B |
| `/IDiom/` | 168 069 B | 15 223 B |
| `/IDiom/en/` | 166 250 B | 15 223 B |

El artefacto separado `build-navigation/` combina los datos sintéticos de P05 y el fixture de navegación. La compilación de producción conserva el catálogo de idiomas planificados. [Fixture de P05](../../tests/fixtures/p05.mjs), [ficha anotada](P05/ficha-anotada-es.png), [ficha RTL en móvil](P05/ficha-rtl-movil.png).

`npm run measure:static` midió cinco visitas a `/IDiom/` con Chromium, el perfil móvil de P04 y caché desactivada. Los LCP fueron 1 316, 1 188, 1 192, 1 192 y 1 196 ms. La mediana fue **1 192 ms** y el CLS fue **0** en las cinco visitas.

## Ficha mínima alineada

**Fecha** 2026-12-21. Base `88c7ba3`. Entorno Linux x86_64, Node 26.13.1, npm 11.20.0, TypeScript 7.0.2, Docusaurus 3.10.2 y Playwright 1.65.1 con Chrome for Testing 158.0.8127.88.

El [ADR 0015](../adrs/0015-ficha-minima-alineada.md) cambia la ficha a petición del titular. Cada expresión es ahora un bloque centrado con cuatro filas: la traducción en grande, el original, la lectura y la glosa, alineadas por columna con un color por segmento. La ficha deja de mostrar definición, ejemplos titulados, recordatorio, notas, fuentes, ayudas, anotaciones y controles de lectura. `alignExpression` calcula las columnas, los colores y los grupos que se reparten en líneas. `ExpressionBlock` los dibuja.

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/reading.test.mjs` | Rojo en la base porque faltaba `alignExpression`. Verde con el cambio. Los tres casos añadidos después, la puntuación con su palabra, la puntuación de apertura con la palabra siguiente y la glosa que repite la traducción, fallaron antes de su cambio y pasan con él. |
| `tests/ui/reading.spec.ts` | Rojo en la base: no había bloques. La prueba de aceptación sobre la ficha «Saludar: 你好 y 您好» publicada, a 360 px de ancho, comprueba lo siguiente: «Hola.» de al menos 28 px; 你 好 / nǐ hǎo / tú y «bien / bueno» en filas sucesivas con el mismo centro por columna, con un solo color por columna y colores distintos entre columnas; todo centrado en el contenido; sin definición, notas, fuentes, ejemplos, interruptores ni botón de consulta; y sin desbordamiento. También comprueba el icono de audio, que falló con 10 px de ancho y pasa con 18 px o más. |
| Primera ejecución en el navegador | Error tras la hidratación: el build del cliente compila `[...new Set()]` como `[].concat(set)`. Se usa `Array.from`. |
| `node --test tests/contextual.test.mjs` | Los enlaces de la consulta a expresiones y ejemplos apuntan a `#expression-…`. |
| `npm run typecheck` y `npm test` | Tipos correctos y 108 de 108. |
| `npm run verify:static` y `npm run verify:navigation` | Salida 0. Cinco pruebas de artefacto verdes por montaje. |
| `npx playwright test` en Chromium con un config temporal no versionado | 79 verdes y 2 omitidas por diseño. Se actualizaron las pruebas que buscaban la línea continua, la definición o el botón de consulta de cada expresión. En una ejecución intermedia falló una vez la prueba de posición de desplazamiento del buscador móvil, con 292 en lugar de 300. Pasó en las tres ejecuciones siguientes. Firefox y WebKit no están instalados en este entorno y no se ejecutaron. |
| `npm run verify:release`, `content:validate`, `content:generate -- --check` y `verify:dependencies` | Salida 0 en todos. |
| `npm run measure:static -- --check` | Salida 0. LCP de 1 288, 1 228, 1 220, 1 204 y 1 208 ms. Mediana **1 220 ms** y CLS **0**. |
| Pasos de publicación de la CI y `verify:artifact` sobre `build-pages` | Salida 0. 58 páginas, 181 archivos y 7 289 837 bytes, frente a 8 265 782 antes del cambio. |

Se revisaron capturas en Pixel 7 de las fichas «Saludar: 你好 y 您好», «Los cuatro tonos» y «Conversación de presentación» en modo claro, y de «Saludar: 你好 y 您好» en modo oscuro y en escritorio. Las capturas son de trabajo y no se versionan.

## Dependencias pendientes

- La publicación de fichas y la comprobación lingüística requieren los paquetes externos. Los originales y glosas de prueba se usan para validar el contrato y la interfaz.
- P06 incorpora reproducción y archivos verificados. P07 conecta la consulta contextual. P10 incorpora la vista de estándares.
- Quedan por revisar el zoom nativo al 200 % y la lectura con tecnologías de asistencia en un dispositivo real. Las pruebas automatizadas cubren teclado, HTML estático, contraste y reflow.
