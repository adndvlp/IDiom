# P12 · Mandarín B02d · Pronunciación y escritura

**Fecha** 2026-12-12, Ciudad de México. **Base** `17f8553`. **Estado** Integrado y validado en borrador.

B02d añade diez fichas, 34 expresiones, 14 ejemplos, diez conceptos propios y nueve referencias. Las fichas, expresiones y ejemplos se localizan en `es` y `en`. B02 queda completo con 70 de 70 fichas. Todas las fichas de B01 y B02, 92 en total, siguen en `draft`. [Inventario](../languages/zh-hans-sdd.md#13-entrega-editorial-b02d).

## Evidencia editorial

- Las fichas de pronunciación cubren el soplo de las iniciales aspiradas, la posición de la lengua, los diptongos, las finales nasales y la escritura de `ü`. Los pares para practicar conservan el tono al comparar la inicial o la final. [University of Kansas, lección 5](https://opentext.ku.edu/tingyiting/chapter/lesson5/), [OpenLearn, iniciales](https://www.open.edu/openlearn/mod/oucontent/view.php?id=108700&section=1.2), [OpenLearn, finales](https://www.open.edu/openlearn/mod/oucontent/view.php?id=106435&section=1.1).
- El esquema de pinyin sustenta las abreviaturas `iu`, `ui` y `un`. Se conservan `yī` y `bù` en las lecturas de referencia. En 一杯水, 一次 y 不去, las ayudas localizadas marcan `yì`, `yí` y `bú`, respectivamente. La lectura `jiā li` de 家里 sigue la entrada 170 del estándar de enseñanza. [Esquema Hanyu Pinyin](https://jwc.hnfnu.edu.cn/info/1055/3129.htm), [GB/T 16159-2012](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm), [Jin Zhang, cambios de tono](https://web.mit.edu/jinzhang/www/pinyin/tones/), [GF 0025-2021, vocabulario del primer nivel](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/W020210329527301787356.pdf#page=44).
- Las secuencias descritas para 十, 人, 口 y 木 se cotejaron con sus entradas en GF 0023-2020. Se distingue el componente gráfico del radical que sirve de índice. Los ejemplos originales de enumeración y cita usan los signos de GB/T 15834-2011. Las fuentes se usaron como referencia para la redacción propia. [Orden de trazos](https://www.moe.gov.cn/jyb_sjzl/ziliao/A19/202103/W020210318300204215237.pdf), [Componentes](https://hudong.moe.gov.cn/jyb_xwfb/moe_2082/siju/yywzxxgls/ztzl_yywzgfbz/201001/t20100115_75696.html), [Terminología de escritura](https://www.moe.gov.cn/ewebeditor/uploadfile/2015/03/02/20150302164910787.pdf#page=5), [Puntuación](https://www.moe.gov.cn/jyb_sjzl/ziliao/A19/202103/W020210318300204215237.pdf).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| Auditoría local con `readLanguage`, `compileContent` y `buildNavigation` | La base falló el cotejo porque faltaban las diez fichas de B02d. El candidato y la entrega integrada pasaron con 70 de 70 fichas B02. Se cotejaron tipos, prerrequisitos, conceptos, revisión y localización, así como las lecturas y glosas por segmento de 58 expresiones enlazadas. La proyección pública excluyó las fichas e índices del borrador en ambos locales y montajes. |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | El candidato aislado pasó con 92 fichas acumuladas en `draft`. |
| `npm run content:validate`, `npm run typecheck` y `npm test` | Contrato válido, tipos correctos y 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Compilación de `/` y `/IDiom/` con cinco pruebas de artefacto por montaje. Siete archivos de contenido generados vigentes y 44 páginas del sitio de pruebas verificadas. |
| `npm exec -- playwright test tests/ui/reading.spec.ts tests/ui/pilot.spec.ts --reporter=dot` | 18 pruebas verdes con datos sintéticos en Chromium, Firefox y WebKit. |
| Consultas HTTP al servidor de pruebas estático | Cuatro rutas de control devolvieron 200. Las diez fichas y los índices de búsqueda y consulta contextual devolvieron 404 en los dos locales y los dos montajes, con 48 respuestas en total. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto pendiente de entrega editorial. |

Las fichas de B02d esperan revisión humana del original y de ambas localizaciones. La acreditación de derechos y el audio revisado del piloto siguen pendientes. Las pruebas de navegador usaron el candidato técnico sintético. [Condiciones de publicación del piloto](P11-zh-hans-B01.md#pendientes-de-publicación).
