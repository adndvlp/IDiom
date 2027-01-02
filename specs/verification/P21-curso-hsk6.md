# P21 · Curso de HSK 6 en mandarín

**Fecha** 2027-01-01. **Base** `fa7a0487`. **Estado** HSK 6 completo, revisado con IA y cotejado con el temario oficial.

Este informe es la evidencia a la que apunta el `review` de cada lección de HSK 6, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

| | HSK 1 | HSK 2 | HSK 3 | HSK 4 | HSK 5 | HSK 6 | Curso |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Lecciones | 22 | 16 | 32 | 52 | 82 | 93 | 297 |
| Palabras oficiales | 300 | 200 | 500 | 1 000 | 1 600 | 1 800 | 5 400 |
| Fichas publicadas | 176 | 208 | 475 | 915 | 975 | 687 | 3 436 |
| Oraciones distintas | 500 | 756 | 1 524 | 2 931 | 3 865 | 4 149 | 13 724 |
| Ejercicios, sumando español e inglés | 792 | 614 | 1 684 | 3 438 | 4 542 | 4 500 | 15 570 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. Siguen siendo cinco las que salen en más de una ficha, todas de tres palabras o menos y ninguna de HSK 6.

HSK 6 tiene menos fichas que HSK 5 porque cada una explica dos o tres palabras o usos que van juntos, con más frases. El número de oraciones por lección es parecido.

Antes de las lecciones se hicieron los dos cambios que HSK 5 dejó anotados: el índice lateral ya solo lleva las lecciones de la unidad abierta y el índice de búsqueda dejó de repetir datos. El [ADR 0018](../adrs/0018-peso-del-sitio.md#índice-lateral-y-buscador) los explica.

Se comparó el contenido generado con el de `main`. Las 5 498 páginas que había, sumando español e inglés, siguen existiendo. Las 2 749 fichas de HSK 1 a HSK 5 no cambian, ni sus frases, sus traducciones o sus ejercicios.

## Cotejo con el temario oficial

El temario se leyó antes de escribir y las lecciones se planearon con él. Al terminar se volvió a cotejar lo escrito, apartado por apartado:

| Apartado | Resultado | Qué se cambió en el segundo cotejo |
| --- | --- | --- |
| 1 800 palabras | Están todas: 1 797 nuevas y 3 que el curso ya enseñaba; la huella de la lista coincide | — |
| Lectura de cada palabra | Coincide en las 1 800 | 散, 卷, 露 y 吐, que se escriben igual que otra palabra con otra lectura; la erización de 模特儿 y 小偷儿 |
| Categoría de cada palabra | Coincide, con las diferencias de abajo | 冲 como preposición, 局 como nombre, 料 como verbo |
| 413 caracteres nuevos que se leen | Están todos | — |
| 150 caracteres que se escriben | Están todos, repartidos entre las lecciones; la huella coincide | — |
| Usos nuevos de palabras conocidas | Cada uno tiene una regla o una frase propia | — |
| Gramática | Cada punto tiene una regla y al menos dos frases | 亚—, 准—, 反—, 枝 y 那倒也是 |
| Temas y tareas | Todos cubiertos | — |

Hay once palabras cuya categoría en el curso no es la que imprime el temario. 率 y 业 son sufijos, y el curso los presenta como nombres porque el contrato no tiene esa categoría; por lo mismo, 哇, que el temario da como onomatopeya, y 一阵, como número y medida, llevan la más cercana. Las otras siete llevan la categoría que tienen en la frase que se enseña: 备用, 家常, 配套 y 散 son adjetivos, 争议 es nombre, 好容易 es adverbio y 得了 es interjección.

El temario da varias categorías a 196 palabras. Se miró una por una si cada uso tenía su frase.

El curso añade siete palabras que el temario de HSK 6 no trae. La [referencia HSK](../curriculum/hsk-2025.md#plan-de-hsk-6) dice cuáles son y por qué, y en qué lección está cada uso, cada punto de gramática y cada tarea.

## Revisión del contenido

Las 93 lecciones se leyeron completas dos veces: cada unidad al escribirla, con el texto, el pinyin, las glosas y las dos traducciones a la vista, y el nivel entero al final, en chino y de corrido. Se comprobó lo mismo que en [HSK 1](P16-curso-hsk1.md#revisión-del-contenido).

Después se miraron las palabras más frecuentes de otra manera: cada una con todas sus frases del nivel juntas, para ver si la glosa dice el sentido que tiene en cada frase. Es la lectura que en HSK 5 encontró más errores. Aquí se hizo antes de publicar.

Cada palabra nueva aparece en dos oraciones o más. Las que al acabar las unidades solo tenían una recibieron otra, escrita para esa palabra.

Se buscaron frases casi iguales dentro de cada lección y entre los seis niveles, unas 15 000. Se cambiaron 28 de HSK 6 que se parecían demasiado a otra. Entre niveles quedan nueve parejas, todas preguntas o respuestas cortas de la conversación, como 你怎么不早说. Dentro de una misma lección quedan unas treinta: son estructuras que la lección enseña con dos ejemplos o frases que un diálogo retoma a propósito.

## Comprobaciones automáticas

La validación confirma que HSK 6 contiene sus 1 800 palabras y que las huellas coinciden con las registradas en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2027-01-01 sobre `c01f6078`, en Linux con Node 26.13.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 6879 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 134 pruebas, 0 fallos |
| `npm run verify:static` | 7524 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 74 páginas verificadas, 241 archivos |
| `npm run verify:publication` | Validado, 3436 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |
| `npm run verify:dependencies` | 1177 versiones con licencia inventariada |

## Pruebas de interfaz

`npm run test:ui` se ejecuta en GitHub Actions, porque el entorno local no tiene navegadores. Cada vuelta usa Chromium, Firefox y WebKit. El flujo no publica nada fuera de `main`.

| Ejecución | Commit | Resultado |
| --- | --- | --- |
| [53225609429](https://github.com/adndvlp/IDiom/actions/runs/53225609429) | `b23a811c` | No llega a las pruebas: al compilar se acaban los 4 GB de memoria que Node usa por omisión. Se canceló |
| [53226591793](https://github.com/adndvlp/IDiom/actions/runs/53226591793) | `b543a137` | 1170 pasan, 0 fallan, 6 omitidas; el nivel entero, con más memoria para compilar |
| [53228451936](https://github.com/adndvlp/IDiom/actions/runs/53228451936) | `a942e1ac`, en `main` | 1170 pasan, 0 fallan, 6 omitidas; sitio publicado |

Las pruebas abren en 360 px las 3 436 fichas y los 297 índices de lección en español, y comprueban que nada se salga de la pantalla. En inglés no se abre cada ficha a ese ancho. Se comparó el largo de las palabras de las explicaciones, y en HSK 6 ninguna en inglés es más larga que las que ya había.

Compilar el sitio llega a 5,3 GB de memoria. `npm run build` permite ahora hasta 8 GB, como explica el [ADR 0018](../adrs/0018-peso-del-sitio.md#cuánto-cabe). Ningún trabajo pasa de 17 minutos; el límite de cada uno es de 25.

`npm run measure:static -- --check` solo corre en `main`. En `a942e1ac` pasó, con una mediana de LCP de 1208 ms y CLS 0. Con cinco niveles eran 1204 ms.

## Revisión en el sitio publicado

El 2 de enero de 2027 se abrieron en un navegador, sobre `a942e1ac`:

- el índice del curso, en español y en inglés: HSK 6 sale con sus 18 unidades y 93 lecciones, y «En preparación» empieza en HSK 7–9;
- la lección `new-tenant` y su ficha `a-room-to-rent`, con un ejercicio respondido, en español;
- la lección `full-circle` en inglés y su diálogo `is-this-my-room` en los dos idiomas, con la consulta contextual en inglés y en ventana estrecha en español;
- el índice lateral, que solo muestra las lecciones de la unidad abierta y despliega otra al pulsarla;
- el buscador, en los dos idiomas, con palabras de HSK 1 y de HSK 6 en chino y una en español;
- de los niveles anteriores, `names/names-dialogue`, `bank/bring-along` y la lección `moving-day` en español, y `age/ask-age`, `eating-out/tea-shop` y `repairs/right-away-ganjin` en inglés;
- dos direcciones antiguas de HSK 1, `dialogues/intro-dialogue` en español y `hello-world/ask-age` en inglés, que llevan a su ficha nueva.

Todo se veía con el modo oscuro. Ese navegador no tiene voces, así que el sonido no se probó. El buscador mira las fichas, no los nombres de las lecciones, igual que antes de HSK 6.

En `is-this-my-room` se vieron dos descuidos, que también estaban en otras lecciones y se corrigieron en `29f25f58`:

- 人 salía como «personas» o «gente» donde la frase habla de una sola, como en 一个人 o 那个人. Ahora es «persona» en 104 sitios, de HSK 3 a HSK 6.
- Siete nombres salían con el pinyin pegado, como ZhōuPíng. Ahora llevan espacio, como Lǐ Míng: 周平, 林雨, 毕昇, 屠呦呦, 李白, 老孙 y 中华民族.

Ninguna frase ni ninguna traducción completa cambia.

## Peso

| Medida | Con HSK 5, antes de HSK 6 | HSK 5 con los cambios de peso | Con HSK 6 |
| --- | ---: | ---: | ---: |
| Sitio completo | 375 MB, 5 964 páginas | 272 MB | 382 MB, 7 524 páginas |
| Página del curso de mandarín, media sin comprimir | 46,5 KB | 30,1 KB | 32,6 KB |
| JavaScript de entrada, con gzip | 188 KB | 188 KB | 188 KB |
| Índice de búsqueda en español | 4,3 MB; 1,4 MB con gzip | 2,2 MB; 0,9 MB con gzip | 3,3 MB; 1,4 MB con gzip |
| Consulta contextual del nivel más grande | 2,1 MB; 557 KB con gzip | 2,1 MB; 557 KB con gzip | 2,6 MB; 660 KB con gzip |

Una ficha de HSK 6 pesa 45 KB de media, más que las 35 KB de HSK 5, porque lleva más frases. El índice de búsqueda queda justo en el límite de 1,4 MB que pone la prueba. Hay que repartirlo por nivel antes de escribir HSK 7–9, como dice el [ADR 0018](../adrs/0018-peso-del-sitio.md#cuánto-cabe).

## Sin comprobar

- La estructura del examen nuevo. Está en otro documento oficial, que no se ha podido leer.
- La lectura de una persona nativa o de un docente.
- El uso en una clase real.
- El sonido. No se escuchó la voz de ningún dispositivo.
