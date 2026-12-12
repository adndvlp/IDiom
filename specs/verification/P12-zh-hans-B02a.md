# P12 · Mandarín B02a · Pronombres, verbos y sustantivos

**Fecha** 2026-12-12, Ciudad de México. **Base** `ab987a5`. **Estado** Integrado y validado en borrador.

El primer subbloque de B02 incorpora 25 fichas del inventario, 53 expresiones y 18 ejemplos nuevos. Cada ficha, expresión y ejemplo tiene su localización correspondiente en español e inglés. El perfil activa los grupos de pronombres, verbos y sustantivos con sus introducciones. El bloque añade 17 mapeos y lleva a 25 el total del currículo común. [Inventario de la entrega](../languages/zh-hans-sdd.md#10-entrega-editorial-b02a).

Se cotejaron las formas de tratamiento, la referencia de los pronombres y el contraste entre 我们 y 咱们. Para los verbos se consultaron los usos de 是, 有, 在 y las construcciones cotidianas de movimiento, comida y bebida. Las fichas usan redacción propia y reutilizan expresiones y ejemplos del bloque anterior cuando encajan en el contexto. [ChinGram, pronombres](https://chingram.upol.cz/grammar/personal-pronouns), [ChinGram, ubicación](https://chingram.upol.cz/grammar/location-words), [Michigan State University, Elementary Chinese I](https://openbooks.lib.msu.edu/chs101/), [Michigan State University, Elementary Chinese II](https://openbooks.lib.msu.edu/chs102/).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | El candidato aislado pasó con 47 fichas acumuladas en `draft`. |
| Auditoría con el lector y el compilador | Los 25 IDs nuevos coinciden con B02 en el SDD. Se verificaron revisiones, pinyin y glosas por segmento en cada locale, 25 mapeos y las etiquetas bilingües de la tabla de 7 filas y 2 columnas. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato válido, tipos correctos y 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Diez pruebas de artefacto verdes, siete archivos generados vigentes y 44 páginas de prueba verificadas. |
| `npm exec -- playwright test tests/ui/reading.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 18 ejecuciones con datos sintéticos en Chromium, Firefox y WebKit. Incluyen la presentación de una tabla de formas. |
| HTTP en hosting estático local | Doce respuestas 404 en raíz y `/IDiom/`, en ambos locales, para la tabla de pronombres, la ficha de 是 y el índice de búsqueda de mandarín. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |

La publicación está pendiente de revisión lingüística humana y de las condiciones del piloto P11. La comprobación de interfaz de la tabla de B02a se hará sobre el candidato aprobado. [Condiciones de publicación](P11-zh-hans-B01.md#pendientes-de-publicación).
