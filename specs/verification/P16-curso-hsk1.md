# P16 · Curso de HSK 1 en mandarín

**Fecha** 2026-12-23. **Base** `24c7a24`. **Estado** HSK 1 completo y revisado con IA en la rama `curso/hsk-1`.

Este informe es la evidencia a la que apunta el `review` de cada lección, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Qué cambia

Las 22 fichas publicadas por categoría gramatical se sustituyen por un curso de 22 lecciones en 6 unidades. Las 124 fichas que seguían en borrador se retiran y quedan en el historial de Git.

| | Antes | Curso de HSK 1 |
| --- | ---: | ---: |
| Fichas publicadas | 22 | 156 |
| Oraciones distintas | 26 | 444 |
| Oraciones que salen en más de una ficha | 23 | 3 |
| Fichas en las que aparece 你好吗 | 5 | 1 |
| Ejercicios | 0 | 774 |

Se cuentan como oraciones las expresiones con punto, interrogación o exclamación que usan las fichas publicadas. Las tres repetidas tienen tres palabras o menos.

## Revisión del contenido

Se leyeron dos veces las 22 lecciones completas, ya compiladas, con el texto, el pinyin, las glosas y las dos traducciones a la vista. Para cada frase se comprobó:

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

La validación confirma que HSK 1 tiene exactamente 300 palabras y que su huella coincide con la registrada en `course.json`. También confirma que ninguna frase usa una palabra sin enseñar, que cada palabra aparece en dos frases o más y que ninguna frase de cuatro palabras o más se repite.

Ejecutadas el 2026-12-23 sobre `68447b02`, en Linux con Node 26.13.1 y las dependencias de `package-lock.json`:

| Comando | Resultado |
| --- | --- |
| `npm run content:validate` | Válido, 4 idiomas |
| `npm run content:generate -- --check` | 319 archivos verificados |
| `npm run typecheck` | Sin errores |
| `npm test` | 122 pruebas, 0 fallos |
| `npm run verify:static` | 414 páginas verificadas en cada artefacto; pruebas de artefacto sin fallos |
| `npm run verify:navigation` | 66 páginas verificadas |
| `npm run verify:publication` | Validado, 156 fichas bilingües; estándar pendiente |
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

Los dos fallos de la primera vuelta fueron en WebKit. La segunda añadió una comprobación de que React conserve el HTML servido y mostró la causa: el panel de traducción libre escribía los nombres de los idiomas con los datos del navegador, distintos en Safari, y React volvía a crear cada página. El defecto ya estaba en `main`. La tercera vuelta incluye la corrección.

Las pruebas abren en 360 px las 156 fichas y los 22 índices de lección, y comprueban que nada se salga de la pantalla. También comprueban la navegación por nivel, unidad y lección, la explicación de gramática, los hablantes del diálogo y una práctica sin escritura.

`npm run measure:static -- --check` no se ejecutó: necesita un navegador y el flujo solo lo corre en `main`.

## Peso

| Medida | HSK 1 |
| --- | ---: |
| Sitio completo para `/IDiom/` | 27 MB, 414 páginas |
| Página de ficha, media sin comprimir | 45 KB |
| Índice de consulta contextual | 1,1 MB; 100 KB con gzip |

El índice lateral incluía las fichas de todas las lecciones y duplicaba el peso de cada página. Ahora solo incluye las de la lección abierta. Antes de publicar HSK 3 hay que dividir por nivel el índice de consulta contextual, que crece con el curso.

## Sin comprobar

- El temario oficial. El entorno no pudo abrir `chinesetest.cn`. Las 300 palabras, los caracteres para escribir y los puntos de gramática se apoyan en las recopilaciones que describe la [referencia HSK](../curriculum/hsk-2025.md#sin-cotejar-con-el-documento-oficial).
- La lectura de una persona nativa o de un docente.
- El sonido. No se escuchó la voz de ningún dispositivo.
- El uso en un aula.
