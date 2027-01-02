# Contrato del curso — P16

Amplía el [contrato de contenido v1](content-contract-sdd.md) según el [ADR 0016](../adrs/0016-curso-por-niveles-y-lecciones.md). Un curso se compila a las mismas fichas, expresiones y localizaciones de v1, así que búsqueda, audio, consulta contextual, práctica y publicación no cambian de contrato.

## 1. Estructura

```text
content/languages/<idioma>/
  course.json            niveles, unidades, orden de las lecciones, hablantes y fichas retiradas
  lessons/<lección>.md   una lección
```

| Pieza | Qué es |
| --- | --- |
| Nivel | Un nivel de un temario oficial, con su objetivo y sus cifras. Puede no tener lecciones todavía |
| Unidad | Tres o cuatro lecciones con un tema común |
| Lección | Una sesión de estudio. Tiene título, objetivo, caracteres para escribir y fichas |
| Ficha | Una página. Tiene un tipo y una tabla de filas |

El identificador de la lección es el nombre del archivo y forma parte de la ruta: `/apuntes/<idioma>/<lección>/<ficha>/`. El nivel no aparece en la ruta, para que una revisión del temario no rompa enlaces.

## 2. `course.json`

```ts
type Text = Record<Locale, string>; // una entrada por cada locale del perfil
interface Course {
  version: 1;
  syllabus: {title: string; edition: string; sourceIds: Id[]};
  levels: {
    id: Id; label: Text; goal: Text;
    target: {words: number; characters: number; writing: number; wordsSha256?: string; writingSha256?: string};
    complete?: boolean;
    units: {id: Id; label: Text; lessons: Id[]}[];
  }[];
  speakers: Record<Id, Text>;
  retired: {id: Id; groupId: Id; replacedBy: Id}[];
}
```

`target` lleva las cifras del nivel, sin acumular. `wordsSha256` es el SHA-256 en hexadecimal de las palabras del nivel, ordenadas por punto de código Unicode y unidas con saltos de línea. `writingSha256` resume igual los caracteres para escribir.

### Criterio de fuentes

1. La base de un nivel es el temario oficial que cita `syllabus.sourceIds`. Una lista no oficial solo complementa: sirve para contrastar o ampliar, nunca para decidir qué falta.
2. El temario es un subconjunto del curso. Todo lo que pide para un nivel completo se enseña: palabras y sus usos, caracteres, gramática, temas y tareas.
3. El curso puede llevar más. Lo que añade se marca (`+` o `proper-noun`) y no tiene límite, salvo el de palabras por lección.
4. El repositorio no reproduce la lista oficial. Guarda cuántas palabras y caracteres tiene y su huella, y con eso la validación detecta si falta algo o si una fila propia quedó sin marcar.

## 3. Lección

```markdown
---
title:
  es: Nombres
  en: Names
goal:
  es: Preguntar y decir cómo te llamas.
  en: Ask and say names.
writing: 他她叫什么
sourceIds: [hsk-syllabus-2025]
status: published
review:
  reviewer: Revisión con IA
  date: '2026-12-23'
  evidence: specs/verification/P16-curso-hsk1.md
---

## words names-words

- es: Palabras nuevas
- en: New words

| text | reading | es | en | pos | parts |
| --- | --- | --- | --- | --- | --- |
| 叫 | jiào | llamarse | to be called | verb | |
| 学生 | xué·sheng | estudiante | student | noun | 学=estudiar/study 生=persona/person |

## rule be-identity

- es: A 是 B
- en: A 是 B

### es

是 une dos nombres: «A es B». No cambia con la persona.

### en

是 links two nouns: “A is B”. It never changes form.

| text | es | en |
| --- | --- | --- |
| 我 [是/叫/有]=soy/am 学生 。 | Soy estudiante. | I am a student. |

## dialogue names-dialogue

- es: En la puerta
- en: At the door

| who | text | es | en |
| --- | --- | --- | --- |
| mali | 你 叫=te_llamas/are_called 什么 名字 ？ | ¿Cómo te llamas? | What is your name? |
```

### Tipos de ficha

| Tipo | Contenido | Se compila como |
| --- | --- | --- |
| `words` | Palabras nuevas. Una por lección | `lexeme` |
| `rule` | Un punto de gramática con explicación y frases | `rule` |
| `sound`, `script` | Pronunciación o escritura, con explicación y filas de palabra que no cuentan como vocabulario | `sound`, `script` |
| `dialogue` | Conversación. `who` indica el hablante | `dialogue` |
| `text` | Texto seguido, sin hablantes | `dialogue` |

Bajo el encabezado de la ficha van sus atributos: el título en cada locale y, si hacen falta, `concepts` (claves del currículo común), `previous` (grupo anterior de la ficha) y `revision`.

### Filas de palabras

- `reading` separa con `·` las sílabas que se leen juntas y con un espacio las que se escriben aparte. Con `parts`, hay una lectura por parte. La lectura visible une las sílabas y añade el apóstrofo de pinyin donde corresponde. Una frase con punto final empieza en mayúscula; un fragmento, no.
- `parts` descompone la palabra con `trozo=glosa_es/glosa_en`. Se usa solo si ayuda a recordar la palabra. El guion bajo representa un espacio.
- Si la traducción tiene varias acepciones separadas por `;`, la primera es la glosa de la palabra en las frases.
- `pos` usa las categorías de v1. Un `proper-noun` no cuenta en la cobertura del nivel.
- Una palabra tiene una sola lectura y un solo significado de partida en todo el curso. Otra palabra que se escribe igual lleva un número al final de `text`: `过` es la partícula de experiencia y `过2`, el verbo «pasar».

### Palabras que se escriben igual

El temario de HSK 2 tiene tres casos: 过 (*guo* y *guò*), 花 («gastar» y «flor») y 点 («en punto», de HSK 1, y «pedir»). El formato los separa así:

- La primera palabra que presenta el curso no lleva número. Las siguientes llevan `2`, `3`…, sin saltos. No depende de la lectura ni del nivel.
- El número se usa en la fila de la palabra, en las frases y en las opciones de un hueco: `点2=pedimos/ordered`, `[过/了/着]`.
- El número nunca se muestra. Las frases, los ejercicios, la búsqueda y la consulta contextual ven los caracteres reales.
- La palabra sin número conserva su identidad y sus enlaces. En una palabra numerada, el número entra en el cálculo de su ID solo si otra anterior ya tiene el mismo texto y la misma lectura.
- En la cobertura cada palabra cuenta una vez con sus caracteres reales. Una lista con dos 花 pide dos.
- Un ejercicio de significado no ofrece como opción falsa el significado de otra palabra que se escribe igual.
- Si las dos acepciones son la misma palabra con más usos, no hay número. Se amplía la traducción de la palabra o su glosa en la frase, y se explica en una ficha de gramática.
- Un `+` delante de `text` marca una palabra que añade el curso y que no pertenece al temario del nivel.

### Palabras propias que pasan a ser oficiales

Una palabra marcada con `+` puede ser oficial en un nivel posterior. No se mueve ni se vuelve a definir: el nivel que la pide la declara en `course.json`.

```json
{"id": "hsk-3", "adopts": ["留学生", "常", "跳", "新年"], "target": {"words": 500}}
```

- La palabra conserva su lección, su identidad y sus enlaces.
- Cuenta en la cobertura del nivel que la recoge, y ese nivel tiene que usarla en alguna frase.
- Solo se recoge una palabra con `+` de un nivel anterior, y una sola vez.

La razón está en el [ADR 0017](../adrs/0017-palabras-propias-que-pasan-a-ser-oficiales.md).

### Frases

Las palabras y los signos se separan con espacios. Cada palabra toma lectura y glosa de su definición. Se puede precisar una palabra con `palabra=es/en`, o con `palabra=es` para cambiar solo la primera glosa.

- `一·百` une las lecturas (yībǎi) y `第-一` las une con guion (dì-yī). Cada palabra conserva su columna.
- El mandarín sigue GB/T 16159-2012: 着, 过 y 了 se unen al verbo (`去·过`, qùguo; `买·了`, mǎile), salvo el 了 que cierra la frase. Un verbo y su complemento se unen si cada uno tiene una sílaba (`听·懂`, tīngdǒng) y se separan en los demás casos (`拿 出来`, ná chūlái).
- `[correcta/otra/otra]` marca el hueco del ejercicio. La primera opción es la que se lee en la frase.
- Una palabra numerada se puede adelantar a la lección que la presenta si la que se escribe igual ya está presentada y la frase trae la glosa en todos los idiomas. Así, `倒2=caerse/fall_over` se lee dǎo aunque esa lectura se enseñe después.
- `~` al principio genera un ejercicio de ordenar, con tres palabras o más. Se usa solo si la frase admite un único orden.

## 4. Reglas

| Código | Regla |
| --- | --- |
| `course/title` | Dos lecciones no comparten título en ningún idioma de explicación |
| `course/word` | Una palabra se define en una sola lección. Una palabra numerada exige que la anterior ya esté definida |
| `course/unknown` | Una frase solo usa palabras de su lección o de lecciones anteriores. La única excepción es una palabra que se escribe como otra ya presentada, con su glosa en todos los idiomas |
| `course/repeat` | Una frase de cuatro palabras o más aparece una sola vez en el curso. Una más corta puede aparecer hasta tres veces, con la misma traducción |
| `course/unused` | Cada palabra nueva del temario aparece en al menos una frase de su lección. En un nivel completo, en al menos dos frases distintas del curso. Una palabra recogida, además, en una frase del nivel que la recoge |
| `course/adopts` | Un nivel solo recoge palabras propias del curso, marcadas con `+` en un nivel anterior, y cada una se recoge una vez |
| `course/load` | Una lección presenta 20 palabras como máximo |
| `course/shape` | Una lección con palabras tiene una ficha de palabras, al menos una de gramática y al menos un diálogo o texto |
| `course/writing` | Los caracteres para escribir aparecen en palabras o fichas de escritura ya presentadas y no se repiten entre lecciones |
| `course/coverage` | Un nivel completo contiene todas las palabras y todos los caracteres para escribir de su temario. Las oficiales son las filas sin marca del nivel y las palabras que recoge, y su número y su huella coinciden con `target`. Las filas marcadas no cuentan y pueden crecer |

Las reglas se aplican también a los borradores. Una lección se puede entregar incompleta, pero no con frases imposibles de entender para quien ha seguido el curso.

## 5. Identidad y revisión

- El ID de una expresión se calcula a partir de su texto y su lectura. Cambiar el texto crea otra expresión.
- El ID de la ficha es estable. Al mover una ficha publicada se declara `previous`. Al sustituirla se añade a `retired` con `replacedBy`.
- El estado y la revisión de la lección se aplican a todas sus fichas, expresiones, traducciones y ejercicios. Una lección sin `review` queda en borrador.

## 6. Práctica

Se genera al compilar, con orden estable:

| Origen | Ejercicio |
| --- | --- |
| Fila de palabra, salvo partículas y nombres propios | Elegir el significado entre cuatro palabras de la lección |
| Hueco `[…]` | Elegir la palabra que falta |
| Frase con `~` | Ordenar las palabras |

No se generan ejercicios de escucha sin audio revisado.

## 7. Presentación

- La página del idioma muestra los niveles, el objetivo de cada uno, sus unidades y sus lecciones numeradas. Los niveles sin lecciones aparecen como próximos, sin enlaces.
- La página de la lección muestra su objetivo, sus fichas y los caracteres para escribir.
- La ficha de palabras reparte los bloques en columnas. Las de gramática, sonidos y escritura muestran título y explicación. Las de diálogo muestran el hablante de cada línea.
- El índice lateral muestra las unidades del nivel, con las lecciones de la unidad abierta y las fichas de la lección abierta. Las otras unidades se despliegan al pulsarlas. Así el peso de una página no crece con el nivel ni con el curso.
- Cada página lleva sus datos al lado, en `page.json`, y el JavaScript de entrada no enumera las fichas ([ADR 0018](../adrs/0018-peso-del-sitio.md)).
- «Anterior» y «Siguiente» recorren el curso completo, también entre lecciones.

## 8. Aceptación

Pruebas rojas mínimas: una por cada código de §4, dos palabras que se escriben igual, lectura con apóstrofo, glosas derivadas, línea repetida en un diálogo, ejercicio con una sola solución y redirección de una ficha retirada. Se comprueba en 360 px y en escritorio, en `es` y `en`.
