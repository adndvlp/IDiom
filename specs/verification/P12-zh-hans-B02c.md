# P12 · Mandarín B02c · Preguntas, negación y determinación

**Fecha** 2026-12-12, Ciudad de México. **Base** `256adc1`. **Estado** Integrado y validado en borrador.

B02c añade 12 fichas, 28 expresiones y 11 ejemplos en español e inglés. Incluye preguntas con 吗, respuestas breves, negación, interrogativos, demostrativos y una ficha para presentar a otra persona. El [inventario](../languages/zh-hans-sdd.md#12-entrega-editorial-b02c) identifica las fichas y el avance de B02.

Se contrastaron las preguntas polares y las respuestas que retoman el predicado, el lugar de los interrogativos y la referencia mediante un demostrativo o un sustantivo sin determinante. Los ejemplos nuevos aprovechan formas de identidad, ubicación y conteo de los bloques anteriores. [ChinGram, 吗](https://chingram.upol.cz/grammar/final-particle-ma-%E5%90%97), [MIT OpenCourseWare, unidad 3 §3.5](https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/7413ef603a88dea457928c1f6f8230bc_MITRES_21G_003S11_unit03.pdf#page=11), [Michigan State University, lección 2](https://openbooks.lib.msu.edu/chs101/chapter/lesson-3a-talking-about-a-photo/), [Liu, Dong y Le Bruyn, sustantivos sin determinante](https://ojs.ub.uni-konstanz.de/sub/index.php/sub/article/view/1018).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | El candidato aislado pasó con 82 fichas acumuladas en `draft`. |
| Auditoría con el lector y el compilador | Se cotejaron los 12 IDs y sus prerrequisitos con el SDD. Se verificaron traducciones vigentes, pinyin y glosas por segmento. El mapeo parcial de tercera persona incluye `demonstratives` y tiene notas en ambos locales. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato válido, tipos correctos y 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Diez pruebas de artefacto verdes, siete archivos generados vigentes y 44 páginas de prueba verificadas. |
| `npm exec -- playwright test tests/ui/localization.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 27 pruebas de navegador con datos sintéticos en Chromium, Firefox y WebKit. |
| HTTP en hosting estático local | Doce respuestas 404 para las fichas de 吗 y de demostrativos y el índice de búsqueda de mandarín, en ambos locales y montajes. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |

La publicación requiere revisión lingüística humana, derechos y el cierre del piloto. El recorrido de las fichas de B02c en navegador queda para el candidato aprobado. [Condiciones de publicación](P11-zh-hans-B01.md#pendientes-de-publicación).
