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

## Dependencias pendientes

- La publicación de fichas y la comprobación lingüística requieren los paquetes externos. Los originales y glosas de prueba se usan para validar el contrato y la interfaz.
- P06 incorpora reproducción y archivos verificados. P07 conecta la consulta contextual. P10 incorpora la vista de estándares.
- Quedan por revisar el zoom nativo al 200 % y la lectura con tecnologías de asistencia en un dispositivo real. Las pruebas automatizadas cubren teclado, HTML estático, contraste y reflow.
