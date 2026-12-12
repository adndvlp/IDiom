# P12 · Mandarín B03a · Léxico, sintaxis y escritura

**Fecha** 2026-12-12, Ciudad de México. **Base** `7913f09`. **Estado** Integrado y validado en borrador.

B03a añade 17 fichas, 55 expresiones, 17 ejemplos y 17 conceptos propios. Cada ficha, expresión y ejemplo nuevo tiene localización `es` y `en`. El bloque alcanza 17 de 67 fichas. El perfil de mandarín reúne 109 borradores desde B01. [Inventario](../languages/zh-hans-sdd.md#14-entrega-editorial-b03a).

Las cuatro fichas de escritura acompañan la ampliación léxica. La serie de 青 muestra cambios de tono y de inicial. El ejemplo de 发 usa las lecturas del mandarín estándar continental en 发展 y 理发. Para el teclado pinyin se eligieron pasos comunes de composición y selección con palabras de B01 y B02. [MIT OpenCourseWare, componentes](https://ocw.mit.edu/courses/21g-107-chinese-i-streamlined-fall-2014/d235719790573ebbafbbb62c2f2b5407_MIT21G_107F14_CourseNote_1.pdf#page=6), [Ministerio de Educación de China, correspondencias de formas](https://www.moe.gov.cn/jyb_xwfb/xw_fbh/moe_2069/s7135/s7562/s7569/201308/t20130827_156343.html), [Material de 现代汉语 alojado por CUPL, contraste de lecturas](https://jwc.cupl.edu.cn/__local/2/FA/EA/892D0D949118612A6016F8B71CE_DEDC092E_6C5F8D.pdf?e=.pdf#page=1055), [GB/T 16159-2012](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm), [Microsoft, entrada pinyin](https://support.microsoft.com/en-gb/windows/hardware/input-devices/microsoft-simplified-chinese-ime).

Los ejemplos distinguen mirar de percibir y escuchar de oír. Se introduce el plural nominal con 们, se recuperan sujeto y objeto a partir de una pregunta y se enlaza el poseedor con el sustantivo mediante 的. El nombre 陈雨禾 se redactó para mostrar la separación de apellido y nombre de pila y la escritura conjunta de las dos sílabas del nombre de pila. [Oxford, complementos resultativos](https://www.ctcfl.ox.ac.uk/materials_lang-work_grammar-database_grammar-database1/), [Cambridge, plural nominal](https://assets.cambridge.org/97810092/33460/frontmatter/9781009233460_frontmatter.pdf#page=21), [Cambridge, sujetos y objetos implícitos](https://www.cambridge.org/core/books/abs/interlanguage-grammars-of-mandarin-chinese/topic-structures-phonetically-unrealised-subjectsobjects-and-ellipsis-in-l2-chinese/C365AF67928E6CC58F8C7A2763296606), [ChinGram, posesión](https://chingram.upol.cz/grammar/personal-pronouns), [GB/T 28039-2011, nombres](https://www.moe.gov.cn/ewebeditor/uploadfile/2015/01/13/20150113091249368.pdf#page=4).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| Auditoría local con `readLanguage`, `compileContent` y `buildNavigation` | La base falló el cotejo por las 17 fichas ausentes. El candidato pasó con los IDs, tipos, dependencias y conceptos esperados. Se comprobaron ambas localizaciones, las revisiones y el pinyin y las glosas por segmento de 73 expresiones enlazadas. |
| Comparación de la proyección con la base | El archivo curricular incorporó los 17 conceptos previstos. Se comprobó igualdad de los otros seis archivos generados y ausencia de rutas e índices de mandarín en los dos montajes y locales. |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | Entrega aislada e integrada válidas con 109 fichas en `draft`. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato y tipos válidos, con 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Compilación de `/` y `/IDiom/`, cinco pruebas de artefacto por montaje, siete archivos generados vigentes y 44 páginas sintéticas verificadas. |
| `npm exec -- playwright test tests/ui/navigation.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 33 pruebas verdes en Chromium, Firefox y WebKit. La búsqueda durante la composición IME se probó con eventos sintéticos. |
| Consultas HTTP al servidor estático local | Cuatro rutas de control devolvieron 200. Las 17 fichas y los dos índices de mandarín devolvieron 404 en los dos locales y los dos montajes, con 76 respuestas en total. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente. |

La ficha de teclado pinyin parte de la documentación del método de entrada. El orden de las opciones depende del teclado y del contexto. Quedan pendientes la revisión humana del original y las localizaciones, la acreditación de derechos y las muestras de audio revisado. [Condiciones del piloto](P11-zh-hans-B01.md#pendientes-de-publicación).
