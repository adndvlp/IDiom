# P02 · Verificación del currículo común

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `f22e8854f00db9d1711cb2ba30de925363e0bfed` más los cambios de P02.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, TypeScript 7.0.2, Docusaurus 3.10.2 y Playwright 1.65.1.

## Alcance y fuentes

Se registraron 19 grupos del currículo maestro, 25 intenciones de origen, las etiquetas de los grupos en `es` y `en` y el perfil técnico de mandarín simplificado. La traza de las intenciones se comprobó contra el inventario de la tabla del SDD v0.2. La traza identifica grupo, paso y posición y no depende de la lista de fichas que prepare cada idioma. El [ADR 0003](../adrs/0003-curriculo-comun-y-orden.md) documenta la fuente de población, el alcance de las estimaciones y las decisiones del contrato.

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/curriculum.test.mjs` sobre P01 | 5 fallos iniciales. Faltaban el manifiesto de currículo y el perfil piloto, el inventario incompleto pasaba y el esquema rechazaba los alias antes de comprobar su identidad. |
| `npm run typecheck` y `npm test` | Tipos correctos. 33 pruebas verdes, 8 de P02 y 25 de regresión. |
| `npm run content:validate` | Contrato válido con un perfil técnico y 25 intenciones de origen. Cero fichas publicadas. |
| `npm run content:generate -- --check` | 7 archivos generados verificados. El resultado es idéntico aunque se invierta el orden de las filas demográficas en el fixture. |
| `npm run verify:dependencies` | 1 178 pares paquete/versión con licencia inventariada. El manifiesto y lockfile npm son los de P01. |
| `npm run verify:static` | Dos builds, `/` y `/IDiom/`, y 10 pruebas de artefacto verdes. Los 22 archivos de cada build conservaron los SHA-256 del baseline de P00. |
| `npm run test:ui` | 30 de 30 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |

Los casos nuevos verifican la traza exacta de las 25 claves, la detección de omisiones y ciclos, la resolución y colisión de alias, el rechazo de mapeos incompatibles, la distinción entre pendiente y ausencia explícita, la exclusión de borradores y fixtures en el catálogo y el desempate de estimaciones. Las equivalencias generadas contienen claves de fichas publicadas. El piloto figura como idioma planificado, sin ruta pública.

## Dependencias pendientes

- El piloto técnico espera su SDD particular, fichas, mapeos a las 25 intenciones, localizaciones y evidencias de revisión. Las 25 entradas de cobertura del perfil están en `pending`. Los estados de mapeo y el filtrado de equivalentes se verificaron con datos sintéticos.
- La selección de más idiomas por hablantes totales dispone de diez estimaciones relativas comparables de 2022. Quedan pendientes los recuentos absolutos del mismo año y una fuente con cobertura más amplia. El orden inicial se fija independientemente de esas estimaciones. [World Factbook 2024 archivado](https://www.thefactbook.org/world/2024).
- P03 puede consumir el manifiesto compilado y avanzar con fixtures. Los estándares y la revisión de audio se acreditarán con sus entregas y pruebas específicas.
