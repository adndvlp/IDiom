# P12 · Mandarín B03b · Adjetivos, adverbios y tiempo

**Fecha** 2026-12-12, Ciudad de México. **Base** `94499d0`. **Estado** Integrado y validado en borrador.

B03b añade 17 fichas, 60 expresiones, 17 ejemplos, 14 conceptos y 12 referencias. Las fichas, expresiones y ejemplos nuevos se localizan en `es` y `en`. B03 alcanza 34 de 67 fichas. El perfil acumula 126 borradores. [Inventario](../languages/zh-hans-sdd.md#15-entrega-editorial-b03b).

La ficha de la hora se incorporó antes de los otros temas de cantidad para satisfacer el prerrequisito del orden de tiempo y lugar. B03b añade las introducciones de adjetivos, adverbios y tiempo, aspecto y modalidad. En 三点一刻, el pinyin de referencia conserva *yī* y la ayuda localizada indica *yí* antes del cuarto tono. [MIT OpenCourseWare, unidad 4](https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/d235cb303b7d11e1e24cdcd322ac15bc_MITRES_21G_003S11_unit04.pdf#page=8), [ChinGram, tiempo y lugar](https://chingram.upol.cz/grammar/preposition-zai-%E5%9C%A8-%EF%BC%88%E5%A4%84%E6%89%80%EF%BC%89), [GB/T 16159-2012](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm).

Los ejemplos comparan 很 en una descripción, 太 para expresar exceso y 真 como reacción. Las fichas de adverbios distinguen la frecuencia, el alcance de 都 y la adición o continuidad con 也 y 还. Los ejemplos de referencia temporal mantienen el mismo verbo en mandarín al cambiar la expresión de tiempo. [ChinGram, grado](https://chingram.upol.cz/grammar/degree-adverbs-hen-%E5%BE%88-feichang-%E9%9D%9E%E5%B8%B8-tai-%E5%A4%AA-zhen-%E7%9C%9F-duome-%E5%A4%9A%E4%B9%88-hao-%E5%A5%BD), [Currículo archivado por CARLA, frecuencia](https://archive.carla.umn.edu/conferences/past/immersion2008/documents/Bacon_Hakam_Yin_FunctionsForms.pdf#page=9), [ChinGram, 都](https://chingram.upol.cz/grammar/adverb-dou-%E9%83%BD-all-both), [ChinGram, 还 y 也](https://chingram.upol.cz/grammar/the-adverb-hai-%E8%BF%98-%E9%82%84-expressing-relation-and-time), [OpenLearn, referencia temporal](https://www.open.edu/openlearn/mod/oucontent/view.php?id=106447&section=3).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| Auditoría local con `readLanguage`, `compileContent` y `buildNavigation` | La base falló el cotejo por las 17 fichas ausentes. El candidato y la entrega integrada pasaron con los IDs, tipos, introducciones, prerrequisitos y conceptos previstos. Se cotejaron revisiones, lecturas y glosas por segmento para 69 expresiones enlazadas. |
| Comparación de la proyección con la base | El archivo curricular incorporó los 14 conceptos esperados. Se verificó igualdad de los otros seis archivos generados y ausencia de rutas e índices del borrador en ambos locales y montajes. |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | Candidato aislado y entrega integrada válidos con 126 fichas en `draft`. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato y tipos válidos, con 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Compilación de `/` y `/IDiom/`, cinco pruebas de artefacto por montaje, siete archivos generados vigentes y 44 páginas de prueba verificadas. |
| `npm exec -- playwright test tests/ui/reading.spec.ts tests/ui/localization.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 36 pruebas verdes en Chromium, Firefox y WebKit con el candidato técnico sintético. |
| Consultas HTTP al servidor estático local | Cuatro rutas de control devolvieron 200. Las 17 fichas y los dos índices de mandarín devolvieron 404 en ambos locales y montajes, con 76 respuestas en total. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |

Las fichas siguen pendientes de revisión humana del original y ambas localizaciones, acreditación de derechos y muestras de audio revisado del piloto. [Condiciones del piloto](P11-zh-hans-B01.md#pendientes-de-publicación).
