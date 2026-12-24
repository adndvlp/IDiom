# P18 · Curso de HSK 3 en mandarín

**Fecha** 2026-12-24. **Base** `3c7485c9`. **Estado** HSK 3 completo, revisado con IA y cotejado con el temario oficial.

Este informe es la evidencia a la que apunta el `review` de cada lección de HSK 3, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

| | HSK 1 | HSK 2 | HSK 3 | Curso |
| --- | ---: | ---: | ---: | ---: |
| Lecciones | 22 | 16 | 32 | 70 |
| Palabras oficiales | 300 | 200 | 500 | 1 000 |
| Fichas publicadas | 176 | 208 | 475 | 859 |
| Oraciones distintas | 500 | 755 | 1 524 | 2 779 |
| Ejercicios, sumando español e inglés | 792 | 614 | 1 684 | 3 090 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. En todo el curso siguen siendo cinco las que salen en más de una ficha, todas de tres palabras o menos. 你好吗 sigue en una sola lección.

Además de las lecciones cambian dos cosas:

- **La consulta contextual se reparte por nivel.** Al abrir el panel en una ficha solo se descarga el índice de su nivel. Una consulta desde fuera del curso reúne los tres. Está en el [ADR 0008](../adrs/0008-consulta-contextual-local.md).
- **Una palabra propia puede pasar a ser oficial.** 常, 留学生, 跳 y 新年 ya estaban en HSK 1 y HSK 2 como palabras del curso. HSK 3 las recoge sin moverlas, según el [ADR 0017](../adrs/0017-palabras-propias-que-pasan-a-ser-oficiales.md).

Se comparó el contenido generado con el de `main`. Las 812 direcciones que había, en español y en inglés, siguen existiendo. Las 384 fichas de HSK 1 y HSK 2 no cambian.

## Cotejo con el temario oficial

El temario se leyó antes de escribir y las lecciones se planearon con él. Al terminar se volvió a cotejar lo escrito, apartado por apartado:

| Apartado | Resultado | Qué se añadió en el segundo cotejo |
| --- | --- | --- |
| 500 palabras | Están todas: 496 nuevas y 4 recogidas; la huella de la lista coincide | — |
| Lectura y categoría de cada palabra | Coinciden | 回 para contar veces |
| 284 caracteres nuevos que se leen | Están todos | — |
| 150 caracteres que se escriben | Están todos, repartidos entre las lecciones | — |
| Gramática | Cada punto tiene al menos una frase propia | 想起, 写下 y 比 con 早 delante del verbo |
| Temas y 22 tareas | Todos cubiertos | Un aviso para buscar a un niño perdido |

El curso añade 17 palabras que el temario de HSK 3 no trae. La [referencia HSK](../curriculum/hsk-2025.md#plan-de-hsk-3) dice cuáles son y por qué, y en qué lección está cada uso, cada punto de gramática y cada tarea.

## Revisión del contenido

Las 32 lecciones se leyeron completas dos veces, con el texto, el pinyin, las glosas y las dos traducciones a la vista: cada unidad al escribirla y el nivel entero, ya compilado, al final. Se comprobó lo mismo que en [HSK 1](P16-curso-hsk1.md#revisión-del-contenido). La segunda lectura cambió unas 70 líneas en 26 lecciones. Las que afectan a la enseñanza:

| Lección | Cambio |
| --- | --- |
| Veintidós lecciones | Unas 50 frases decían «mi paraguas» sin 的 (我伞). El 的 solo se omite con familia, amigos y lugares propios |
| `healthy` | 早睡早起 es la forma fija, no 早睡早起床 |
| `job` | 从星期一起 podía leerse como 一起; ahora dice 下个星期一 |
| `schooling` | La regla de 听不懂 repetía la de `moving`; ahora la distingue de 不能 y enseña la pregunta 看得见看不见 |
| `asking-leave` | Una opción falsa usaba 不要, que también podía ser correcta |
| `housework`, `lost-found` | «Hasta las diez» no significa lo mismo en México y en España; ahora es «no… hasta» o «apenas» |

También se buscaron frases casi iguales entre los tres niveles. Hay 13 parejas en 2 512 frases de ocho caracteres o más. Ocho tocan HSK 3 y casi todas son a propósito, como 看过三次 y 看过三遍.

## Comprobaciones automáticas

La validación confirma que HSK 3 contiene sus 500 palabras y que las huellas coinciden con las registradas en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2026-12-24 sobre `361719af`, en Linux con Node 26.15.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 1725 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 127 pruebas, 0 fallos |
| `npm run verify:static` | 1916 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 74 páginas verificadas |
| `npm run verify:publication` | Validado, 859 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |
| `npm run verify:dependencies` | 1177 versiones con licencia inventariada |

## Pruebas de interfaz

`npm run test:ui` se ejecuta en GitHub Actions sobre la rama, porque el entorno local no tiene navegadores. Cada vuelta usa Chromium, Firefox y WebKit. El flujo no publica nada fuera de `main`.

| Ejecución | Commit | Resultado |
| --- | --- | --- |
| [51634910850](https://github.com/adndvlp/IDiom/actions/runs/51634910850) | `52e9ece2` | 357 pasan, 30 fallan, 6 omitidas: el panel de consulta no reunía los niveles en el sitio compilado |
| [51635908480](https://github.com/adndvlp/IDiom/actions/runs/51635908480) | `6eaabf44` | 387 pasan, 0 fallan, 6 omitidas, antes de las lecciones de HSK 3 |
| [51642567344](https://github.com/adndvlp/IDiom/actions/runs/51642567344) | `48fc519b` | 483 pasan, 0 fallan, 6 omitidas |
| [51643838059](https://github.com/adndvlp/IDiom/actions/runs/51643838059) | `361719af` | 483 pasan, 0 fallan, 6 omitidas |
| [51645440432](https://github.com/adndvlp/IDiom/actions/runs/51645440432) | `dedc11d8`, en `main` | 483 pasan, 0 fallan, 6 omitidas; sitio publicado |

Las pruebas abren en 360 px las 859 fichas y los 70 índices de lección en español, y comprueban que nada se salga de la pantalla. En inglés no se abre cada ficha a ese ancho.

Con tres niveles, cada navegador tarda entre 6 y 13 minutos, contando la compilación. El límite de cada uno pasa de 15 a 25 minutos.

`npm run measure:static -- --check` solo corre en `main`. En `dedc11d8` pasó, con una mediana de LCP de 1448 ms y un CLS de 0. Con dos niveles eran 1296 ms.

## Revisión en el sitio publicado

El 24 de diciembre de 2026 se abrieron en un navegador, sobre `dedc11d8`:

- el índice del curso en español: HSK 3 sale con sus 32 lecciones y «En preparación» empieza en HSK 4;
- la lección `moving` y su ficha `carry-the-sofa`, en español y en inglés;
- la ficha `ba-place` en español y, desde ella, la consulta contextual, que muestra sus tres frases con lecturas y glosas;
- la lección `eating-out` de HSK 2 en español;
- dos direcciones antiguas de HSK 1, `dialogues/intro-dialogue` en español y `hello-world/ask-age` en inglés, que llevan a su ficha nueva.

Ese navegador no tiene voces, así que el sonido no se probó.

Queda una observación de aspecto, anterior a HSK 3. En las listas de fichas, los títulos no marcan qué parte está en chino, así que el navegador puede elegir una forma regional del carácter, como en el 关 de «开 y 关». Dentro de la ficha se ve bien.

## Peso

| Medida | HSK 1 y HSK 2 | Con HSK 3 |
| --- | ---: | ---: |
| Sitio completo para `/IDiom/` | 65 MB, 902 páginas | 155 MB, 1 916 páginas |
| Página del curso de mandarín, media sin comprimir | 48 KB | 57 KB |
| JavaScript de entrada, con gzip | 226 KB | 267 KB |
| Índice de búsqueda en español | 0,6 MB; 139 KB con gzip | 1,4 MB; 354 KB con gzip |

La consulta contextual en español pesa ahora, según el nivel de la ficha:

| | HSK 1 | HSK 2 | HSK 3 |
| --- | ---: | ---: | ---: |
| Sin comprimir | 1,3 MB | 2,0 MB | 4,2 MB |
| Con gzip | 113 KB | 210 KB | 469 KB |

El JavaScript de entrada crece porque incluye la lista de direcciones del sitio, unas 40 KB más con HSK 3. Ningún límite del proyecto falla, pero es lo primero que hay que medir antes de escribir HSK 4, que tiene 1 000 palabras.

## Sin comprobar

- La estructura del examen nuevo. Está en otro documento oficial, que no se ha podido leer.
- La lectura de una persona nativa o de un docente.
- El sonido. No se escuchó la voz de ningún dispositivo.
- El uso en un aula.
