# P12 · Mandarín B02b · Cantidad y estructura de oraciones

**Fecha** 2026-12-12, Ciudad de México. **Base** `2f5a928`. **Estado** Integrado y validado en borrador.

B02b añade 23 fichas, 47 expresiones y 13 ejemplos. Cada registro nuevo tiene localización en español e inglés. El bloque integra una tabla de cero a diez, números hasta 99, los clasificadores 个 y 本 y patrones para identificar, ubicar y presentar entidades. El perfil acumula 70 fichas en borrador. [Inventario B02b](../languages/zh-hans-sdd.md#11-entrega-editorial-b02b).

Se cotejaron la formación de decenas, las formas 二 y 两, la posición de los clasificadores y las construcciones con 在 y 有. Los ejemplos reutilizan el vocabulario y las situaciones de B01 y B02a. [ChinGram, numerales](https://chingram.upol.cz/grammar/numerals), [ChinGram, clasificadores](https://chingram.upol.cz/grammar/measure-words-nouns), [ChinGram, ubicación](https://chingram.upol.cz/grammar/location-words), [MIT OpenCourseWare, unidad 2](https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/533eaf6eb819cabf6473006586f6ab86_MITRES_21G_003S11_unit02.pdf#page=8).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | Pasó sobre el candidato aislado con 70 fichas acumuladas en `draft`. |
| Auditoría con el lector y el compilador | Se cotejaron los 23 IDs y sus prerrequisitos con el SDD. Se verificaron los dos locales, las revisiones, las lecturas por segmento, las glosas y los rótulos de las once filas de la tabla. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato válido, tipos correctos y 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Diez pruebas de artefacto verdes, siete archivos generados vigentes y 44 páginas de prueba verificadas. |
| `npm exec -- playwright test tests/ui/reading.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 18 pruebas de navegador con datos sintéticos en Chromium, Firefox y WebKit. |
| HTTP en hosting estático local | Doce respuestas 404 para las rutas de la tabla de números, la ficha `basic-svo` y el índice de búsqueda de mandarín, en ambos locales y montajes. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |

La publicación requiere revisión lingüística humana, derechos y el cierre del piloto P11. La tabla editorial de B02b queda pendiente de comprobación en navegador sobre el candidato aprobado. [Condiciones de publicación](P11-zh-hans-B01.md#pendientes-de-publicación).
