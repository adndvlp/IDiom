# P17 · Curso de HSK 2 en mandarín

**Fecha** 2026-12-23. **Base** `c4a24431`. **Estado** HSK 2 completo, revisado con IA y cotejado con el temario oficial.

Este informe es la evidencia a la que apunta el `review` de cada lección de HSK 2, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

| | HSK 1 | HSK 2 | Curso |
| --- | ---: | ---: | ---: |
| Lecciones | 22 | 16 | 38 |
| Palabras oficiales | 300 | 200 | 500 |
| Fichas publicadas | 176 | 208 | 384 |
| Oraciones distintas | 500 | 755 | 1 255 |
| Ejercicios, sumando español e inglés | 792 | 614 | 1 406 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. En todo el curso cinco salen en más de una ficha y todas tienen tres palabras o menos, como 太好了！ 你好吗 sigue en una sola ficha.

Dos cambios afectan a HSK 1:

- El 了 que sigue a un verbo se une a él en el pinyin (`mǎile`), como pide GB/T 16159-2012. Corrige once frases. Cambia el identificador interno de esas frases y de sus ejercicios, no la dirección de ninguna ficha.
- El formato admite palabras distintas que se escriben igual: 过 (*guo* y *guò*), 花 («gastar» y «flor») y 点 («en punto» y «pedir»). La regla está en el [contrato del curso](../core/course-contract-sdd.md#palabras-que-se-escriben-igual).

Las 396 direcciones de ficha que había en `main`, en español y en inglés, siguen existiendo y llevan a la misma ficha.

## Cotejo con el temario oficial

El temario se leyó antes de escribir y las lecciones se planearon con él. Al terminar se volvió a cotejar lo escrito, apartado por apartado:

| Apartado | Resultado | Qué se añadió en el segundo cotejo |
| --- | --- | --- |
| 200 palabras | Están todas; la huella de la lista coincide | — |
| Lectura y categoría de cada palabra | Coinciden | 比 como verbo, 开始 como nombre y 那么 al empezar una frase |
| 125 caracteres nuevos que se leen | Están todos; 留 se enseña con 留学生, palabra propia del curso | — |
| Caracteres que se escriben | Los 100 son comunes a HSK 1, que ya los pide | — |
| Gramática | Cada punto tiene al menos una frase propia | Cuatro formas compuestas de dirección: 跑进去, 走上去, 跳下来 y 走回去 |
| Temas y 17 tareas | Todos cubiertos | Qué tiempo prefieres, si sabes cocinar y qué te parece la comida china |

La [referencia HSK](../curriculum/hsk-2025.md#plan-de-hsk-2) dice en qué lección está cada uso, cada punto de gramática y cada tarea.

## Revisión del contenido

Se leyeron dos veces las 16 lecciones completas, ya compiladas, con el texto, el pinyin, las glosas y las dos traducciones a la vista. Se comprobó lo mismo que en [HSK 1](P16-curso-hsk1.md#revisión-del-contenido). La primera cambió frases y glosas mientras se escribía cada unidad. La segunda corrigió diez puntos; los que afectan a la enseñanza:

| Lección | Cambio |
| --- | --- |
| `eating-out` | La mesera contestaba 有 a una pregunta con 哪些 |
| `travel` | Una pregunta con 是……吗 se contestaba con 可以; un boleto era «más rápido» que un tren |
| `directions` | Lectura de 旁边: pángbiān |
| `home` | Una orden que no se diría así en español |
| `comparing`, `new-year` | Frases para los usos que faltaban de 比, 那么 y 开始 |

También se buscaron frases casi iguales entre los dos niveles. Las que hay son sobre todo parejas de pregunta y respuesta.

## Comprobaciones automáticas

La validación confirma que HSK 2 contiene sus 200 palabras y que las huellas coinciden con las registradas en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2026-12-23 sobre `59ef0a63`, en Linux con Node 26.15.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 775 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 125 pruebas, 0 fallos |
| `npm run verify:static` | 902 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 66 páginas verificadas |
| `npm run verify:publication` | Validado, 384 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |
| `npm run verify:dependencies` | 1177 versiones con licencia inventariada |

## Pruebas de interfaz

`npm run test:ui` se ejecuta en GitHub Actions sobre la rama, porque el entorno local no tiene navegadores. Cada vuelta usa Chromium, Firefox y WebKit. El flujo no publica nada fuera de `main`.

| Ejecución | Commit | Resultado |
| --- | --- | --- |
| [51468164236](https://github.com/adndvlp/IDiom/actions/runs/51468164236) | `8b72e397` | Cancelada a los 15 minutos, sin terminar WebKit |
| [51470885831](https://github.com/adndvlp/IDiom/actions/runs/51470885831) | `b0c7d083` | 381 pasan, 3 fallan, 6 omitidas |
| [51471888577](https://github.com/adndvlp/IDiom/actions/runs/51471888577) | `e3f09d08` | 384 pasan, 0 fallan, 6 omitidas |
| [51473312234](https://github.com/adndvlp/IDiom/actions/runs/51473312234) | `1012c477`, en `main` | 384 pasan, 0 fallan, 6 omitidas; sitio publicado |
| [51475182368](https://github.com/adndvlp/IDiom/actions/runs/51475182368) | `3d7ebf06` | 384 pasan, 0 fallan, 6 omitidas |

La primera vuelta no cabía en el límite del trabajo, porque las pruebas abren todas las fichas y el curso tiene más del doble. Ahora cada navegador se prueba en su propio trabajo y el sitio solo se publica si pasan los tres. La segunda falló en los tres navegadores por la misma causa: la glosa de 春节 en `new-year-invitation` era tan larga que se salía de una pantalla de 360 px. La tercera incluye la glosa corregida.

Las pruebas abren en 360 px las 384 fichas y los 38 índices de lección en español, y comprueban que nada se salga de la pantalla. En inglés no se abre cada ficha a ese ancho; su glosa más larga dentro de una frase es más corta que la más larga del español, que sí se comprueba.

`npm run measure:static -- --check` solo corre en `main`. En `1012c477` pasó, con una mediana de LCP de 1296 ms y un CLS de 0.

## Revisión en el sitio publicado

El 24 de diciembre de 2026 se abrieron en un navegador, sobre `1012c477`, el índice del curso y la lección `eating-out` en español, una ficha suya en cada idioma y una dirección antigua de HSK 1 en español y en inglés, que lleva a la ficha nueva. Ese navegador no tiene voces, así que el sonido no se probó.

La revisión encontró dos lecciones con el mismo título, `restaurant` en HSK 1 y `eating-out` en HSK 2. La segunda pasa a llamarse «Comer fuera» y la regla `course/title` impide que vuelva a ocurrir.

## Peso

| Medida | HSK 1 | HSK 1 y HSK 2 |
| --- | ---: | ---: |
| Sitio completo para `/IDiom/` | 30 MB, 454 páginas | 64 MB, 902 páginas |
| Página del curso de mandarín, media sin comprimir | 44 KB | 48 KB |
| Índice de búsqueda en español | — | 0,4 MB; 133 KB con gzip |
| Índice de consulta contextual en español | 1,3 MB; 117 KB con gzip | 3,2 MB; 337 KB con gzip |

El índice de consulta contextual solo se descarga al abrir ese panel, así que no retrasa la lectura de una ficha. Con HSK 3, si crece al mismo ritmo, pasaría de 6 MB. Por eso dividirlo por nivel es requisito para publicar HSK 3.

Las pruebas de interfaz también crecen con el curso: entre dos y cinco minutos por navegador con HSK 2.

## Sin comprobar

- La estructura del examen nuevo. Está en otro documento oficial, que no se ha podido leer.
- La lectura de una persona nativa o de un docente.
- El sonido. No se escuchó la voz de ningún dispositivo.
- El uso en un aula.
