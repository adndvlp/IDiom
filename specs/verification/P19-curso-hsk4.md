# P19 · Curso de HSK 4 en mandarín

**Fecha** 2026-12-24. **Base** `97fd1620`. **Estado** HSK 4 completo, revisado con IA y cotejado con el temario oficial.

Este informe es la evidencia a la que apunta el `review` de cada lección de HSK 4, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

| | HSK 1 | HSK 2 | HSK 3 | HSK 4 | Curso |
| --- | ---: | ---: | ---: | ---: | ---: |
| Lecciones | 22 | 16 | 32 | 52 | 122 |
| Palabras oficiales | 300 | 200 | 500 | 1 000 | 2 000 |
| Fichas publicadas | 176 | 208 | 475 | 915 | 1 774 |
| Oraciones distintas | 500 | 755 | 1 524 | 2 931 | 5 710 |
| Ejercicios, sumando español e inglés | 792 | 614 | 1 684 | 3 438 | 6 528 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. Siguen siendo cinco las que salen en más de una ficha, todas de tres palabras o menos y ninguna de HSK 4.

Antes de las lecciones se aligeró el sitio. La lista de fichas sale del JavaScript de entrada, y el aspecto común de iconos, bloques y flechas del índice lateral pasa a la hoja de estilos. Está en el [ADR 0018](../adrs/0018-peso-del-sitio.md).

Se comparó el contenido generado con el de `main`. Las 1 762 direcciones que había, en español y en inglés, siguen existiendo. Las 859 fichas de HSK 1 a HSK 3 no cambian, ni sus frases ni sus ejercicios.

## Cotejo con el temario oficial

El temario se leyó antes de escribir y las lecciones se planearon con él. Al terminar se volvió a cotejar lo escrito, apartado por apartado:

| Apartado | Resultado | Qué se añadió en el segundo cotejo |
| --- | --- | --- |
| 1 000 palabras | Están todas: 992 nuevas y 8 que el curso ya enseñaba; la huella de la lista coincide | — |
| Lectura y categoría de cada palabra | Coinciden | Unas 40 frases, para que cada uso oficial de una palabra tenga al menos una: 计划 como verbo, 骄傲 como nombre, 麻烦 como nombre |
| 441 caracteres nuevos que se leen | Están todos | — |
| 150 caracteres que se escriben | Están todos, repartidos entre las lecciones | — |
| Gramática | Cada punto tiene una regla y al menos una frase propia | Más ejemplos en ocho lecciones |
| 77 temas y 30 tareas | Todos cubiertos | Los drones, la Gran Muralla y Tiananmén, una tienda centenaria, la excursión de la oficina, comprar o rentar casa, un niño perdido y la biblioteca nueva |

El curso añade 19 palabras que el temario de HSK 4 no trae. La [referencia HSK](../curriculum/hsk-2025.md#plan-de-hsk-4) dice cuáles son y por qué, y en qué lección está cada uso, cada punto de gramática y cada tarea.

## Revisión del contenido

Las 52 lecciones se leyeron completas dos veces, con el texto, el pinyin, las glosas y las dos traducciones a la vista: cada unidad al escribirla y el nivel entero al final. Se comprobó lo mismo que en [HSK 1](P16-curso-hsk1.md#revisión-del-contenido). La segunda lectura cambió unas 230 líneas en 47 lecciones. Una parte son ejercicios de ordenar palabras, que faltaban en las primeras unidades. El resto son traducciones que sonaban a calco, opciones falsas que también podían ser correctas y explicaciones largas.

También se buscaron frases casi iguales entre los cuatro niveles. De 5 021 frases de ocho caracteres o más, ocho parejas con HSK 4 se parecían demasiado. Se cambiaron cuatro. Las otras cuatro se quedan porque contrastan una palabra nueva con la conocida, como 前方 y 前面.

## Comprobaciones automáticas

La validación confirma que HSK 4 contiene sus 1 000 palabras y que las huellas coinciden con las registradas en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2026-12-24 sobre `14c95e93`, en Linux con Node 26.15.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 3555 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 129 pruebas, 0 fallos |
| `npm run verify:static` | 3850 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 74 páginas verificadas, 241 archivos |
| `npm run verify:publication` | Validado, 1774 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |
| `npm run verify:dependencies` | 1177 versiones con licencia inventariada |

## Pruebas de interfaz

`npm run test:ui` se ejecuta en GitHub Actions sobre la rama, porque el entorno local no tiene navegadores. Cada vuelta usa Chromium, Firefox y WebKit. El flujo no publica nada fuera de `main`.

| Ejecución | Commit | Resultado |
| --- | --- | --- |
| [51653013139](https://github.com/adndvlp/IDiom/actions/runs/51653013139) | `0a883a64` | Antes de las lecciones, con el sitio ya aligerado. Falló una prueba en Chromium y Firefox; era de la prueba nueva |
| [51654170962](https://github.com/adndvlp/IDiom/actions/runs/51654170962) | `10868473` | Todo pasa, antes de las lecciones |
| [51671127031](https://github.com/adndvlp/IDiom/actions/runs/51671127031) | `7a171e08` | Falló el peso: la página media del curso pasaba de 48 KB. Las flechas del índice lateral pasaron a la hoja de estilos |
| [51671714125](https://github.com/adndvlp/IDiom/actions/runs/51671714125) | `961e2be2` | Falló el ancho en móvil de dos fichas, en `choosing-major` y `graduation`: el significado bajo la palabra era demasiado largo |
| [51673034391](https://github.com/adndvlp/IDiom/actions/runs/51673034391) | `14c95e93` | 645 pasan, 0 fallan, 6 omitidas |
| [51675246627](https://github.com/adndvlp/IDiom/actions/runs/51675246627) | `f18df586`, en `main` | 645 pasan, 0 fallan, 6 omitidas; sitio publicado |

Las pruebas abren en 360 px las 1 774 fichas y los 122 índices de lección en español, y comprueban que nada se salga de la pantalla. En inglés no se abre cada ficha a ese ancho; se calculó el de cada palabra con su significado y la más ancha también cabe.

Con cuatro niveles, Chromium tarda 8 minutos, y Firefox y WebKit entre 10 y 15, contando la compilación. El límite de cada uno es de 25. Con HSK 5 conviene repartir las fichas entre varios trabajos por navegador.

`npm run measure:static -- --check` solo corre en `main`. En `f18df586` pasó, con una mediana de LCP de 1220 ms y un CLS de 0. Con tres niveles eran 1448 ms.

## Revisión en el sitio publicado

El 24 de diciembre de 2026 se abrieron en un navegador, sobre `f18df586`:

- el índice del curso, en español y en inglés: HSK 4 sale con sus 13 unidades y 52 lecciones, y «En preparación» empieza en HSK 5;
- la ficha `graduation/getting-in` en español, con su práctica y la consulta contextual;
- la ficha `choosing-major/masters-program-notice` en inglés;
- la lección `renting` y su diálogo `david-calls-the-landlady` en español, en ventana estrecha y con el modo oscuro;
- de los niveles anteriores, `names/names-dialogue` y la lección `eating-out` en español, `age/ask-age` en inglés y `moving/carry-the-sofa` en español;
- dos direcciones antiguas de HSK 1, `dialogues/intro-dialogue` en español y `hello-world/ask-age` en inglés, que llevan a su ficha nueva.

Ahí se vio que los resúmenes de las 52 lecciones de HSK 4 no llevaban punto final, como sí lo llevan los de HSK 1 a HSK 3. Se añadió en un commit aparte, que no toca fichas, frases ni ejercicios.

Ese navegador no tiene voces, así que el sonido no se probó.

## Peso

| Medida | HSK 1 a HSK 3, antes de aligerar | Con HSK 4 |
| --- | ---: | ---: |
| Sitio completo para `/IDiom/` | 155 MB, 1 916 páginas | 237 MB, 3 850 páginas |
| Página del curso de mandarín, media sin comprimir | 57 KB | 40 KB |
| JavaScript de entrada, con gzip | 267 KB | 189 KB |
| Índice de búsqueda en español | 1,4 MB; 354 KB con gzip | 2,5 MB; 802 KB con gzip |
| Consulta contextual del nivel más grande | 4,2 MB; 469 KB con gzip | 9,0 MB; 1,1 MB con gzip |

La consulta contextual solo se descarga al abrir su panel, y solo la del nivel de la ficha. Aun así, la de HSK 4 pesa más del doble que la de HSK 3. Es lo primero que hay que compactar antes de escribir HSK 5, que tiene 1 600 palabras.

El sitio cabe en GitHub Pages hasta HSK 6. Con HSK 7–9 pasaría de 1 GB, que es el límite del alojamiento. El [ADR 0018](../adrs/0018-peso-del-sitio.md#cuánto-cabe) dice qué hacer antes de llegar ahí.

## Sin comprobar

- La estructura del examen nuevo. Está en otro documento oficial, que no se ha podido leer.
- La lectura de una persona nativa o de un docente.
- El sonido. No se escuchó la voz de ningún dispositivo.
- El uso en un aula.
