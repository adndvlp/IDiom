# P16 · Curso de HSK 1 en mandarín

**Fecha** 2026-12-23. **Base** `24c7a24`. **Estado** HSK 1 completo, revisado con IA y cotejado con el temario oficial.

Este informe es la evidencia a la que apunta el `review` de cada lección, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

Las 22 fichas publicadas por categoría gramatical se sustituyen por un curso de 22 lecciones en 6 unidades. Las 124 fichas que seguían en borrador se retiran y quedan en el historial de Git.

| | Antes | Curso de HSK 1 |
| --- | ---: | ---: |
| Fichas publicadas | 22 | 176 |
| Oraciones distintas | 26 | 500 |
| Oraciones que salen en más de una ficha | 23 | 4 |
| Fichas en las que aparece 你好吗 | 5 | 1 |
| Ejercicios, sumando español e inglés | 0 | 792 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. Las cuatro repetidas tienen tres palabras o menos.

## Cotejo con el temario oficial

La primera entrega se apoyó en listas no oficiales porque el sitio del examen no se podía abrir. Después, la persona responsable del proyecto aportó el texto del temario oficial, *HSK 考试大纲* (2025-11), y pidió que sea la base: todo lo oficial debe estar en el curso, que puede llevar más. Se comparó HSK 1 entero, apartado por apartado:

| Apartado | Resultado | Qué se añadió |
| --- | --- | --- |
| 300 palabras | Estaban todas; la huella de la lista oficial es la misma | — |
| Lectura y categoría de cada palabra | Coinciden, salvo la escritura de 你好 (nǐhǎo) y los usos de once palabras | Los usos que enumera la [referencia HSK](../curriculum/hsk-2025.md#palabras-de-hsk-1) |
| 246 caracteres que se leen | Estaban todos | — |
| 100 caracteres que se escriben, comunes a HSK 1 y HSK 2 | Faltaban cinco: 为, 地, 比, 过, 长 | Una ficha de escritura al final del nivel |
| Gramática | Faltaban 和 «con», 呢 en preguntas y en acción en curso, 家 como clasificador, 在 con tiempo y tres verbos separables con algo en medio | Fichas y frases en `routine`, `rooms`, `phone`, `shopping` y `health` |
| Temas y 15 tareas | Faltaban textos para leer de la vida diaria, visitar a un enfermo y la comida china | Carta, etiquetas, carteles, billete, horario, mensaje, hoja del médico, cartelera, visita y dos lecturas |

En total son 20 fichas nuevas, además de frases añadidas a fichas que ya existían. La validación guarda ahora también la huella de los caracteres para escribir y rechaza un nivel completo al que le falte una palabra o un carácter oficial.

## Revisión del contenido

Se leyeron dos veces las 22 lecciones completas, ya compiladas, y una vez más las fichas añadidas tras el cotejo, con el texto, el pinyin, las glosas y las dos traducciones a la vista. Para cada frase se comprobó:

- que el chino suene natural en esa situación y que el diálogo tenga sentido entre sus dos personajes;
- el pinyin, los tonos, la unión de sílabas y las mayúsculas;
- que la glosa diga lo que aporta cada palabra en esa frase y concuerde en español;
- que la traducción sea la que se diría en español y en inglés;
- que la frase aporte algo nuevo respecto a las anteriores.

La primera lectura cambió frases o traducciones en la mayoría de las lecciones. Los cambios que afectan a la enseñanza:

| Lección | Cambio |
| --- | --- |
| `sounds` | Ficha nueva sobre 儿 al final de sílaba |
| `greetings` | Los diálogos parten de una situación concreta y ya no preguntan 你好吗 |
| `countries` | 你好吗 queda en una sola ficha, que explica a quién se le pregunta |
| `transport` | Ficha nueva sobre verbos separables: 开了两个小时车 |
| `dates` | Se quita una frase que dejaba de ser cierta al cambiar de año |
| `food`, `restaurant`, `shopping`, `health` | Textos nuevos en lugar de listas de frases sueltas |

El inglés usa vocabulario y ortografía de Estados Unidos en todo el curso. El español usa *ustedes*.

## Comprobaciones automáticas

La validación confirma que HSK 1 contiene las 300 palabras y los 100 caracteres para escribir, y que sus huellas coinciden con las registradas en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2026-12-23 sobre `5a729830`, en Linux con Node 26.13.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 359 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 123 pruebas, 0 fallos |
| `npm run verify:static` | 454 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 66 páginas verificadas |
| `npm run verify:publication` | Validado, 176 fichas bilingües; estándar pendiente |
| `npm run verify:release` | Revisión completa |
| `npm run verify:dependencies` | 1177 versiones con licencia inventariada |

En los dos artefactos estáticos se comprobó que las 22 direcciones de ficha publicadas antes, en español y en inglés, llevan a una lección del curso.

## Pruebas de interfaz

`npm run test:ui` se ejecutó en GitHub Actions sobre la rama, porque el entorno local no tiene navegadores. Cada vuelta usa Chromium, Firefox y WebKit. El flujo no publica nada fuera de `main`.

| Ejecución | Commit | Resultado |
| --- | --- | --- |
| [51265441332](https://github.com/adndvlp/IDiom/actions/runs/51265441332) | `dda17578` | 319 pasan, 2 fallan, 6 omitidas |
| [51267189163](https://github.com/adndvlp/IDiom/actions/runs/51267189163) | `b6eee33f` | 298 pasan, 23 fallan, 6 omitidas |
| [51268745046](https://github.com/adndvlp/IDiom/actions/runs/51268745046) | `68447b02` | 336 pasan, 0 fallan, 6 omitidas |
| [51447036439](https://github.com/adndvlp/IDiom/actions/runs/51447036439) | `5a729830` | 335 pasan, 1 falla, 6 omitidas |
| [51449636216](https://github.com/adndvlp/IDiom/actions/runs/51449636216) | `fb2ded2c` | 336 pasan, 0 fallan, 6 omitidas |

Los dos fallos de la primera vuelta fueron en WebKit. La segunda añadió una comprobación de que React conserve el HTML servido y mostró la causa: el panel de traducción libre escribía los nombres de los idiomas con los datos del navegador, distintos en Safari, y React volvía a crear cada página. El defecto ya estaba en `main`. La tercera vuelta incluye la corrección. La cuarta es la primera con el cotejo del temario oficial. Falló en WebKit una prueba que usa datos de ejemplo, no el curso: abría otra página antes de que la visita quedara guardada. La quinta incluye la prueba corregida, que espera a verla en los recientes.

Las pruebas abren en 360 px las 176 fichas y los 22 índices de lección, y comprueban que nada se salga de la pantalla. También comprueban la navegación por nivel, unidad y lección, la explicación de gramática, los hablantes del diálogo y una práctica sin escritura.

`npm run measure:static -- --check` no se ejecutó: necesita un navegador y el flujo solo lo corre en `main`.

## Peso

| Medida | HSK 1 |
| --- | ---: |
| Sitio completo para `/IDiom/` | 30 MB, 454 páginas |
| Página de ficha, media sin comprimir | 44 KB |
| Índice de consulta contextual | 1,3 MB; 117 KB con gzip |

El índice lateral incluía las fichas de todas las lecciones y duplicaba el peso de cada página. Ahora solo incluye las de la lección abierta. Antes de publicar HSK 3 hay que dividir por nivel el índice de consulta contextual, que crece con el curso.

## Sin comprobar

- La estructura del examen nuevo. Está en otro documento oficial, que no se ha podido leer.
- La lectura de una persona nativa o de un docente.
- El sonido. No se escuchó la voz de ningún dispositivo.
- El uso en un aula.
