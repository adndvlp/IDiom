# P12 · Mandarín B03c · Cantidades, relaciones y conectores

**Fecha** 2026-12-12, Ciudad de México. **Base** `2aef8ee`. **Estado** Integrado y validado en borrador.

B03c añade 20 fichas, 74 expresiones, 20 ejemplos, 18 conceptos y 15 referencias. Las fichas, expresiones y ejemplos nuevos están localizados en `es` y `en`. B03 alcanza 54 de 67 fichas y el perfil acumula 146 borradores. Se incorporan los grupos de relaciones y conectores. El subbloque integra la pregunta de cantidad con los precios y la pregunta de elección como requisito de la ficha de disyunción. [Inventario](../languages/zh-hans-sdd.md#16-entrega-editorial-b03c).

Los ejemplos distinguen el cardinal 一百零六 de la secuencia de tres dígitos de una extensión. La lectura de referencia de la extensión conserva *yī* y la ayuda muestra *yāo* para el dictado. Los ordinales siguen la escritura con guion de GB/T 16159-2012. Las fechas leen las cifras del año por separado y los importes practican las unidades del renminbi en el registro común y el coloquial. [GB/T 16159-2012](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm), [ChinGram, ordinales](https://chingram.upol.cz/grammar/ordinal-number), [MIT OpenCourseWare, dígitos al teléfono](https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/7413ef603a88dea457928c1f6f8230bc_MITRES_21G_003S11_unit03.pdf#page=27), [ChinGram, fechas](https://chingram.upol.cz/grammar/dates-and-times), [ChinGram, unidades monetarias](https://chingram.upol.cz/grammar/amounts-of-money).

El grupo de relaciones vuelve a usar las oraciones sobre la escuela para distinguir 在 como verbo locativo y como adposición. Los ejemplos de 跟 diferencian compañía y coordinación mediante el orden y el uso de 都. Las alternativas con 还是, 或 y 或者 se practican en preguntas directas, enunciados y etiquetas breves. [ChinGram, 在](https://chingram.upol.cz/grammar/preposition-zai-%E5%9C%A8-%EF%BC%88%E5%A4%84%E6%89%80%EF%BC%89), [ChinGram, 跟](https://chingram.upol.cz/grammar/preposition-gen-%E8%B7%9Fwith), [Cambridge, coordinación](https://api.pageplace.de/preview/DT0400.9781316396872_A26660948/preview-9781316396872_A26660948.pdf#page=55), [ChinGram, alternativas](https://chingram.upol.cz/grammar/comparison-conjunctions-huozhe-%E6%88%96%E8%80%85-and-haishi-%E8%BF%98-%E6%98%AF-or).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| Auditoría local con `readLanguage`, `compileContent` y `buildNavigation` | La base falló el cotejo por las 20 fichas ausentes. El candidato y la entrega integrada pasaron con los IDs, tipos, introducciones, prerrequisitos y conceptos esperados. Se verificaron las localizaciones vigentes y el pinyin y las glosas por segmento de 77 expresiones enlazadas. |
| Comparación de la proyección con la base | El currículo incorporó los 18 conceptos previstos. Los otros seis archivos generados coincidieron. La navegación excluyó fichas e índices del borrador en los dos montajes y locales. |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | Candidato aislado y entrega integrada válidos con 146 fichas en `draft`. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato y tipos válidos, con 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Compilación de `/` y `/IDiom/`, cinco pruebas de artefacto por montaje, siete archivos generados vigentes y 44 páginas de prueba verificadas. |
| `npm exec -- playwright test tests/ui/reading.spec.ts tests/ui/navigation.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 42 pruebas verdes en Chromium, Firefox y WebKit con datos sintéticos. |
| Consultas HTTP al servidor estático local | Cuatro rutas de control devolvieron 200. Las 20 fichas y los dos índices de mandarín devolvieron 404 en ambos locales y montajes, con 88 respuestas en total. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |

La revisión humana del original y ambas traducciones, la acreditación de derechos y las muestras de audio revisado del piloto siguen pendientes. [Condiciones del piloto](P11-zh-hans-B01.md#pendientes-de-publicación).
