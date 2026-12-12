# P04 · Verificación de localización

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `33b5427eceb39ee4df6589c383f546761c224e2d` más los cambios de P04.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

La interfaz, las etiquetas del catálogo y las localizaciones de fichas se sirven en sus rutas `es` y `en`. El selector usa el manifiesto y los originales conservan su identidad lingüística. La portada genérica puede elegir el idioma con la preferencia guardada o con los idiomas del navegador. El [ADR 0005](../adrs/0005-localizacion-y-preferencias.md) detalla la precedencia de la URL, el formato de preferencias y la navegación estática.

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `npm exec -- playwright test tests/ui/localization.spec.ts --project=chromium` sobre P03 | 4 fallos iniciales. Faltaban la negociación de la portada en ambos montajes y el guardado del locale al cambiar una ficha o salir del fallback. El cambio con almacenamiento bloqueado ya funcionaba. |
| `npm run typecheck` y `npm test` | Tipos correctos y 41 pruebas verdes, incluidas 4 de P04. Se comprobaron el orden BCP 47, la validación por campo, la cobertura de mensajes y la separación de paquetes localizados y originales. |
| `npm run content:generate -- --check` | 7 archivos generados verificados. |
| `npm run verify:dependencies` | 1 178 versiones con licencia inventariada. Se conservó el lockfile. |
| `npm run verify:static` | Dos builds de producción en `/` y `/IDiom/` y 10 pruebas de artefacto verdes. |
| `npm run test:ui` | 72 de 72 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2, incluidas 18 pruebas P04. |

Las pruebas de integración comprobaron que el selector conserva la ficha, el original, los favoritos, la consulta de URL y los otros campos de preferencias al cambiar de idioma. También comprobaron la recarga, Atrás y Adelante, el locale desconocido, el aviso de traducción ausente y el selector con JavaScript o almacenamiento deshabilitados. Los casos usan fichas sintéticas del artefacto de pruebas.

Durante la implementación se detectó que React podía hidratar los enlaces con parámetros diferentes de los que tenía el HTML prerenderizado. Al usar el observador de historial de Docusaurus, los enlaces empiezan con los destinos del build y añaden los parámetros de navegación al completar la hidratación. Las pruebas de regresión que consultan la portada española ahora fijan el idioma del navegador en `es-MX`.

## Artefactos

| Ruta de producción | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 167 675 B | 14 607 B |
| `/en/` | 165 863 B | 14 607 B |
| `/IDiom/` | 167 702 B | 14 607 B |
| `/IDiom/en/` | 165 882 B | 14 607 B |

Las referencias JS y CSS de los cuatro HTML quedan dentro de sus presupuestos de 300 KiB y 100 KiB. [Selector sobre la ficha sintética en inglés](P04/selector-en-fixture.png), [aviso de localización ausente a 360×800](P04/fallback-en-fixture.png).

`npm run measure:static` midió cinco visitas a `/IDiom/` con el perfil móvil de P03, caché desactivada e idioma de navegador `es-MX`. Los LCP fueron 1 236, 1 160, 1 168, 1 168 y 1 168 ms. La mediana fue **1 168 ms** y el CLS fue **0** en todas las visitas.

## Dependencias pendientes

- El catálogo público espera las fichas y localizaciones revisadas de los paquetes editoriales externos. La verificación de traducciones y terminología reales corresponde a esas entregas.
- P05 integra el render anotado y el control de glosas. P06 integra la aplicación de la velocidad al audio. El formato de preferencias de P04 contempla ambos valores.
- El selector se verificó con teclado automatizado. Queda pendiente la revisión manual con lector de pantalla.
