# P20 · Curso de HSK 5 en mandarín

**Fecha** 2026-12-25. **Base** `bb318ee0`. **Estado** HSK 5 completo, revisado con IA y cotejado con el temario oficial.

Este informe es la evidencia a la que apunta el `review` de cada lección de HSK 5, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

| | HSK 1 | HSK 2 | HSK 3 | HSK 4 | HSK 5 | Curso |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Lecciones | 22 | 16 | 32 | 52 | 82 | 204 |
| Palabras oficiales | 300 | 200 | 500 | 1 000 | 1 600 | 3 600 |
| Fichas publicadas | 176 | 208 | 475 | 915 | 975 | 2 749 |
| Oraciones distintas | 500 | 755 | 1 524 | 2 931 | 3 865 | 9 575 |
| Ejercicios, sumando español e inglés | 792 | 614 | 1 684 | 3 438 | 4 542 | 11 070 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. Siguen siendo cinco las que salen en más de una ficha, todas de tres palabras o menos y ninguna de HSK 5.

Antes de las lecciones se hicieron dos cambios que HSK 4 dejó anotados. La consulta contextual escribe cada palabra y cada ficha una sola vez, como explica el [ADR 0008](../adrs/0008-consulta-contextual-local.md#formato-compacto). Las pruebas de cada navegador se reparten en tres trabajos.

Se comparó el contenido generado con el de `main`. Las 3 548 páginas que había, sumando español e inglés, siguen existiendo. Las 1 774 fichas de HSK 1 a HSK 4 no cambian, ni sus frases, sus traducciones o sus ejercicios.

## Cotejo con el temario oficial

El temario se leyó antes de escribir y las lecciones se planearon con él. Al terminar se volvió a cotejar lo escrito, apartado por apartado:

| Apartado | Resultado | Qué se añadió en el segundo cotejo |
| --- | --- | --- |
| 1 600 palabras | Están todas: 1 590 nuevas y 10 que el curso ya enseñaba; la huella de la lista coincide | — |
| Lectura de cada palabra | Coincide en las 1 600 | — |
| Categoría de cada palabra | Coincide, con las diferencias de abajo | 130 frases para usos sin ejemplo: 保险 como adjetivo, 堵 para contar muros, 领 como «cuello», 联合 como adjetivo |
| 431 caracteres nuevos que se leen | Están todos | — |
| 150 caracteres que se escriben | Están todos, repartidos entre las lecciones | — |
| Usos nuevos de palabras conocidas | Cada uno tiene una regla o una frase propia | 管 para contar tubos |
| Gramática | Cada punto tiene una regla y al menos una frase propia | Más ejemplos en seis lecciones |
| 72 temas y 28 tareas | Todos cubiertos | — |

Hay once palabras cuya categoría en el curso no es la que imprime el temario. Seis son sufijos o piezas que el curso presenta como partícula o nombre, porque el contrato no tiene una categoría de sufijo: 化, 品, 式, 头, 族 y 首次, que el temario marca como número y medida. Las otras cinco llevan la categoría que tienen en la frase que se enseña: 客服 y 门诊 son nombres, 相关 y 足够 son adjetivos, y 应当 es verbo auxiliar.

El temario da varias categorías a 220 palabras. Las que no tenían un ejemplo para alguna de ellas recibieron uno, también cuando ese uso es poco frecuente, como 签字 de nombre o 繁荣 de verbo. La glosa de cada frase dice qué significa la palabra ahí.

El curso añade dos palabras que el temario de HSK 5 no trae. La [referencia HSK](../curriculum/hsk-2025.md#plan-de-hsk-5) dice cuáles son y por qué, y en qué lección está cada uso, cada punto de gramática y cada tarea.

## Revisión del contenido

Las 82 lecciones se leyeron completas dos veces, con el texto, el pinyin, las glosas y las dos traducciones a la vista: cada unidad al escribirla y el nivel entero al final. Se comprobó lo mismo que en [HSK 1](P16-curso-hsk1.md#revisión-del-contenido). Las 130 frases del cotejo se añadieron después de la segunda lectura y se revisaron una por una al escribirlas.

La segunda lectura corrigió traducciones que sonaban a calco, nombres que cambiaban de una lección a otra, como Beijing o los de los panecillos y las empanadillas, y opciones falsas que también podían ser correctas. También se comprobó cada carácter con dos lecturas, como 地, 得, 过 o 着, en todas las frases del nivel.

Se buscaron frases casi iguales entre los cinco niveles. De unas 10 200 frases, se cambiaron 14 de HSK 5 que se parecían demasiado a otra. Quedan nueve parejas. Son fórmulas de la conversación, como 祝您生日快乐, o datos que se repiten a propósito, como los 56 pueblos de China.

## Comprobaciones automáticas

La validación confirma que HSK 5 contiene sus 1 600 palabras y que las huellas coinciden con las registradas en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2026-12-25 sobre `062155f6`, en Linux con Node 26.13.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 5505 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 131 pruebas, 0 fallos |
| `npm run verify:static` | 5964 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 74 páginas verificadas, 241 archivos |
| `npm run verify:publication` | Validado, 2749 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |
| `npm run verify:dependencies` | 1177 versiones con licencia inventariada |

## Pruebas de interfaz

`npm run test:ui` se ejecuta en GitHub Actions sobre la rama, porque el entorno local no tiene navegadores. Cada vuelta usa Chromium, Firefox y WebKit. El flujo no publica nada fuera de `main`.

| Ejecución | Commit | Resultado |
| --- | --- | --- |
| [51724073488](https://github.com/adndvlp/IDiom/actions/runs/51724073488) | `757f8a28` | Todo pasa, antes de las lecciones, con la consulta compacta |
| [51731829460](https://github.com/adndvlp/IDiom/actions/runs/51731829460) | `633c3e15` | Todo pasa, con 7 unidades |
| [51766501011](https://github.com/adndvlp/IDiom/actions/runs/51766501011) | `24f9f101` | 780 pasan, 0 fallan, 6 omitidas; 9 unidades |
| [51770064983](https://github.com/adndvlp/IDiom/actions/runs/51770064983) | `9c626d0c` | 837 pasan, 0 fallan, 6 omitidas; 13 unidades |
| [51802272869](https://github.com/adndvlp/IDiom/actions/runs/51802272869) | `6bc4702e` | 876 pasan, 0 fallan, 6 omitidas; 16 unidades |
| [51805555540](https://github.com/adndvlp/IDiom/actions/runs/51805555540) | `febd464a` | 891 pasan, 0 fallan, 6 omitidas; el nivel entero |
| [51807442762](https://github.com/adndvlp/IDiom/actions/runs/51807442762) | `6086758c` | 891 pasan, 0 fallan, 6 omitidas; primer cotejo cerrado |
| [51838977117](https://github.com/adndvlp/IDiom/actions/runs/51838977117) | `062155f6` | 891 pasan, 0 fallan, 6 omitidas; contenido final |
| [52970158748](https://github.com/adndvlp/IDiom/actions/runs/52970158748) | `cfd729cf`, en `main` | 891 pasan, 0 fallan, 6 omitidas; sitio publicado |
| [53025078925](https://github.com/adndvlp/IDiom/actions/runs/53025078925) | `5aaccf60`, en `main` | 891 pasan, 0 fallan, 6 omitidas; repaso de HSK 1 a HSK 4 publicado |

Las pruebas abren en 360 px las 2 749 fichas y los 204 índices de lección en español, y comprueban que nada se salga de la pantalla. En inglés no se abre cada ficha a ese ancho. Se comparó el largo de los significados y ninguna palabra inglesa es más larga que la más larga en español, que sí cabe.

Repartidos en tres, ningún trabajo pasa de 18 minutos. El límite de cada uno es de 25.

`npm run measure:static -- --check` solo corre en `main`. En `cfd729cf` pasó, con una mediana de LCP de 1216 ms y CLS 0; en `5aaccf60`, con 1204 ms y CLS 0. Con cuatro niveles eran 1220 ms.

## Revisión en el sitio publicado

El 31 de diciembre de 2026 se abrieron en un navegador, sobre `cfd729cf`:

- el índice del curso, en español y en inglés: HSK 5 sale con sus 17 unidades y 82 lecciones, y «En preparación» empieza en HSK 6;
- la lección `moving-day`, su ficha `for-a-while` con un ejercicio respondido, y su diálogo `where-does-it-go` con la consulta contextual, en español;
- la lección `saying-goodbye` y su ficha `hold-on-to-it` en inglés, esta en ventana estrecha;
- de los niveles anteriores, la lección `eating-out` y las fichas `moving/carry-the-sofa` y `graduation/getting-in` en español;
- dos direcciones antiguas de HSK 1, `dialogues/intro-dialogue` en español y `hello-world/ask-age` en inglés, que llevan a su ficha nueva.

Todo se veía con el modo oscuro. Ese navegador no tiene voces, así que el sonido no se probó.

Al abrir palabras sueltas se vio que algunas frases de HSK 5 daban un sentido que no era el suyo: 把握 salía como «agarrar» donde quiere decir «seguridad», y 打 como «jugar» en 打电话. También había lecturas equivocadas de caracteres con más de una, como 两, 只, 得 o 过, que la segunda lectura no había visto, y palabras del curso escritas por partes, como 一起. Se repasaron las palabras de todas las frases del nivel y se corrigieron 788 líneas en las 82 lecciones, en el commit `e1e88027`. Las frases y sus traducciones completas no cambian; HSK 1 a HSK 4, tampoco.

## Repaso de HSK 1 a HSK 4

El mismo día se hizo ese repaso en los cuatro niveles anteriores, en el commit `0b6f542a`. Se miraron las palabras de todas las frases, los diálogos, los textos y los ejercicios, con sus glosas en español y en inglés, y se corrigieron las que no encajaban con su frase:

| | HSK 1 | HSK 2 | HSK 3 | HSK 4 | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lecciones corregidas | 4 de 22 | 15 de 16 | 32 de 32 | 52 de 52 | 103 de 122 |
| Filas corregidas | 9 | 138 | 630 | 1 871 | 2 648 |
| Glosas | 9 | 157 | 805 | 3 016 | 3 987 |
| Lecturas | 0 | 0 | 4 | 162 | 166 |
| Palabras partidas | 0 | 1 | 35 | 122 | 158 |

Más de la mitad de las lecturas eran 得, que salía como dé, «sacar una nota», donde es la partícula de. Otras 36 eran 张 para contar, que salía como el apellido Zhang. Entre las glosas, 打 salía como «jugar» en 打电话, 下 como «debajo» en 下雨 y 就 como «justo» donde quiere decir «entonces» o «ya». Entre las palabras partidas estaban 打电话, 听见 y 搬家.

Se comparó cada fila con la de `6b4616ad` sin glosas ni separadores: ninguna frase ni ninguna traducción completa cambia. Las lecciones de HSK 5 tampoco.

Quedaron dos cosas anotadas. En HSK 5, 就, 好 y 说 seguían mostrando casi siempre su primer sentido; se corrigió después, en la [segunda vuelta](#segunda-vuelta-de-hsk-5). En la lección `online-shopping`, 倒 se lee dǎo en 它刚才自己倒了, pero esa lectura se enseña en HSK 5; ahí solo se corrigió la glosa. La lectura se corrigió el 1 de enero de 2027, como explica [Dos lecturas adelantadas](#dos-lecturas-adelantadas).

Ejecutadas sobre `0b6f542a`, en Linux con Node 26.13.1:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 5505 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 131 pruebas, 0 fallos |
| `npm run verify:static` | 5964 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 74 páginas verificadas |
| `npm run verify:publication` | Validado, 2749 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |

El sitio para `/IDiom/` pesa 374,5 MB y la página media del curso, 46,5 KB. El límite es 48 KB.

Con `5aaccf60` publicado se abrieron en un navegador, en español y en inglés, fichas de los cinco niveles: `countries/countries-dialogue`, `eating-out/tea-shop`, `bank/bring-along`, `apartment/if-ruguo`, `repairs/right-away-ganjin` y `night-market/scan-to-pay`. También las dos direcciones antiguas de HSK 1, que siguen llevando a su ficha. Las glosas corregidas salían en los dos idiomas.

## Segunda vuelta de HSK 5

HSK 5 se había corregido antes de fijar el criterio con el que después se repasaron HSK 1 a HSK 4, y muchas palabras seguían mostrando el primer sentido de su ficha. El 31 de diciembre de 2026 se volvió a leer el nivel entero de dos maneras: todas las filas en orden, y después cada palabra con todas sus frases juntas, para comparar unos usos con otros. Las correcciones están en los commits `e3b6a216`, `ec4a3a86` y `d4ddaf74`:

| | HSK 5 |
| --- | ---: |
| Lecciones corregidas | 82 de 82 |
| Filas corregidas | 2 765 |
| Glosas | 5 394 |
| Lecturas | 8 |
| Palabras partidas | 7 |

Las correcciones tocan unas 700 palabras. Las que más cambian son 了, que ahora distingue «completado», «ya» y énfasis; 说, que salía como «hablar» donde es «decir»; 就, como «justo» donde es «entonces», «ya» o «solo»; 都, 看, 的 y 好. En `scan-to-pay`, 扫 salía como «barrer» y es «escanear». Seis de las ocho lecturas son 了 leído liǎo, como en 承受不了.

El segundo commit reúne 137 glosas que aparecieron al releer juntas todas las frases de las palabras con varios sentidos: 多 cuando es «mucho», 还是 cuando une dos opciones, 走 cuando no es «caminar», 有 en 有人, 欢迎 como saludo y casos sueltos, como 笔, que es «pincel» en la unidad de caligrafía. El tercero reúne 38 más, de la misma lectura: 多 en 比去年热得多, 在 cuando la acción está en curso, 接 cuando es contestar el teléfono y 份 cuando es una copia del contrato.

Se comparó cada fila con la de `5aaccf60` sin glosas ni separadores: ninguna frase ni ninguna traducción completa cambia. Las lecciones de HSK 1 a HSK 4 tampoco.

En `words-and-sounds`, el curso escribía xíng sobre el 行 suelto de 银行的“行”, porque la lectura háng se enseña después, en `kung-fu-master`. La glosa decía cómo se lee. También se corrigió en [Dos lecturas adelantadas](#dos-lecturas-adelantadas).

Los mismos comandos de la tabla anterior, ejecutados sobre `d4ddaf74`, dan el mismo resultado: 5505 archivos de contenido, 131 pruebas sin fallos y 5964 páginas en cada artefacto. El sitio para `/IDiom/` pesa 374,7 MB y la página media del curso, 46,5 KB.

La ejecución de CI 53036847737, sobre `0f2a72bc`, terminó en verde, incluido el despliegue: 891 pruebas pasan, 6 se omiten y ninguna falla. Con ese commit publicado se abrieron en un navegador `night-market/scan-to-pay`, en español y en inglés, y `by-car/the-taxi-driver-s-map`, en español. En la segunda se vieron las primeras glosas de 还是 y 走 que corrige `ec4a3a86`.

## Dos lecturas adelantadas

El compilador rechazaba una palabra numerada antes de la lección que la presenta, así que dos frases mostraban la lectura de otra palabra que se escribe igual. Desde el commit `248d8732`, una frase puede adelantar esa palabra si la que se escribe igual ya está presentada y la frase trae la glosa en todos los idiomas. El [contrato del curso](../core/course-contract-sdd.md#frases) recoge la regla y una prueba la comprueba.

| Lección | Frase | Antes | Ahora | Commit |
| --- | --- | --- | --- | --- |
| `online-shopping`, HSK 4 | 它刚才自己倒了 | dào | dǎo | `86d4bd2b` |
| `words-and-sounds`, HSK 5 | 银行的“行” | xíng | háng | `f7498028` |

Se compiló el curso antes y después, y se compararon sus 13 358 expresiones: solo cambian esas dos, en la lectura. La explicación del ejercicio de `words-and-sounds` toma la lectura nueva. Las glosas y las traducciones son las mismas. También se leyeron las demás frases que usan 倒 y 行, y ninguna muestra una lectura equivocada.

Sobre `f7498028` pasan `content:validate`, `generate --check` con 5505 archivos, `typecheck`, las 132 pruebas y `verify:static`, con 5964 páginas en cada artefacto. La página media del curso sigue en 46,5 KB.

## Peso

| Medida | Con HSK 4 | Con HSK 5 |
| --- | ---: | ---: |
| Sitio completo para `/IDiom/` | 237 MB, 3 850 páginas | 375 MB, 5 964 páginas |
| Página del curso de mandarín, media sin comprimir | 40 KB | 47 KB |
| JavaScript de entrada, con gzip | 189 KB | 188 KB |
| Índice de búsqueda en español | 2,5 MB; 802 KB con gzip | 4,3 MB; 1,4 MB con gzip |
| Consulta contextual del nivel más grande | 9,0 MB; 1,1 MB con gzip | 2,1 MB; 557 KB con gzip |

Dos medidas quedan cerca de su límite y hay que atenderlas antes de escribir HSK 6:

- La página media está a 1,5 KB del límite de 48 KB. Una ficha de HSK 5 pesa 59 KB de media porque el índice lateral nombra las 82 lecciones del nivel.
- El índice de búsqueda se descarga entero la primera vez que se abre el buscador, y ya pesa 1,4 MB comprimido.

El [ADR 0018](../adrs/0018-peso-del-sitio.md#cuánto-cabe) dice qué hacer con cada una y cuánto cabe.

## Sin comprobar

- La estructura del examen nuevo. Está en otro documento oficial, que no se ha podido leer.
- La lectura de una persona nativa o de un docente.
- El sonido. No se escuchó la voz de ningún dispositivo.
- El uso en un aula.
