# IDiom — SDD de alemán (Deutsch)

**Ruta:** `specs/languages/de/de-sdd.md`  
**Versión del diseño:** 0.4 · **Fecha:** 2026-12-12 (America/Mexico_City) · **Estado:** B01, B02 y B03 redactados íntegramente, candidato editorial acumulativo `draft`; revisión y publicación pendientes  
**Contrato:** contenido v1 · **Identidad:** `de` · **Responsabilidad:** contenido lingüístico, no implementación de software.

Este SDD conserva el alcance y el inventario revisable de alemán. B01 (86 fichas de A1 inicial), B02 (54 fichas de consolidación A1) y B03 (61 fichas de A2 inicial) están redactados en su totalidad: 201 de 339 fichas planificadas. Los bloques B04–B09 permanecen planificados y no se han desarrollado. No equivale a 339 fichas ya redactadas, a una certificación del MCER ni a una autorización de publicación. Las marcas **Fuente**, **Decisión** y **Pendiente** distinguen evidencia consultada, elección editorial y comprobación por realizar. Las referencias R01–R17 se resuelven en §8. La secuencia B01–B09 es la de producción editorial; no impone un itinerario obligatorio al lector.

## 1. Punto de partida, alcance y fuentes de partida

### 1.1 Perfil y variante

**Fuente.** El alemán es una lengua germánica occidental con estándares nacionales y regionales. La ortografía de referencia es el *Amtliches Regelwerk der deutschen Rechtschreibung* de 2024, acordado por las autoridades de las regiones participantes (R01). La gramática de referencia es el alemán contemporáneo documentado por el Leibniz-Institut für Deutsche Sprache (IDS, R02–R04, R07, R10). No existe una autoridad única de gramática o pronunciación que invalide todas las variantes de los estándares austríaco y suizo. La codificación de Halle y los materiales fonéticos del Goethe-Institut orientan la pronunciación (R08–R09).

**Decisión.** Se enseña principalmente Standarddeutsch contemporáneo de Alemania, con pronunciación estándar de referencia `de-DE`. Se reconocen y etiquetan contrastes del estándar austríaco (`de-AT`) y suizo (`de-CH`) cuando sean útiles, sin confundir Schweizer Hochdeutsch con los dialectos alemánicos. La variedad de Alemania no se describe como superior. El estándar suizo escrito emplea `ss` en lugar de `ß`; no se altera el original de otra variedad mediante una sustitución silenciosa. Las formas `Grüß Gott`, `Grüezi`, `Jänner`, `Marille`, `Velo` y `Spital` serán ejemplos de variación contextual, no equivalentes exclusivos de un país ni material de síntesis sin revisión. Los dialectos, la gramática histórica y los repertorios profesionales completos quedan fuera de esta primera edición. Las referencias regionales se verifican por entrada antes de publicarse.

| Campo | Propuesta y condición |
|---|---|
| `id` | `de`, existente en `content/manifest.json`, prioridad solicitada tras `zh-hans`, `fr`, `ru`. |
| `tag` | `de` (BCP 47); las expresiones principales pueden usar `de-DE`, las variantes su propia etiqueta compatible. |
| `script` / `direction` | `Latn` / `ltr`. 26 letras básicas más ä, ö, ü, ß y sus usos en mayúscula, incluida ẞ. Preservar NFC. |
| `voiceLocales` | `["de-DE"]` inicial. Ampliar a `de-AT`, `de-CH` solo con evidencia de compatibilidad y corpus de la variante; el original regional podrá publicarse sin audio comprobado si procede. |
| `defaultReadingSystems` | `["ipa"]` como propuesta de etiqueta del sistema de lectura; el schema admite texto. Comprobar reconocimiento del render. No se necesita romanización porque la escritura ya es latina. |
| `availableLocales` | `["es", "en"]`; español claro, comprensible en México y fuera de él, e inglés internacional. |
| `status` | `draft` hasta las revisiones y el visto bueno del mantenedor. |
| `groupOrder` | Orden local completo en §2; en cada bloque, incluir únicamente grupos con introducción activa y fichas efectivamente entregadas. |

Público: personas sin alemán previo, que sepan leer español o inglés. No se presupone IPA ni análisis sintáctico formal. Explicar primero por función, después por término técnico alemán y sus equivalentes en ambos locales. El catálogo es una referencia de consulta breve, no un curso rígido. La meta de diseño cubre A1–C2 mediante gramática, vocabulario funcional, pronunciación, registros y textos propios; C1/C2 requieren exposición diversa y práctica prolongada que una colección de fichas no garantiza. No se fija un número «oficial» de palabras por nivel.

### 1.2 Base de IDiom inspeccionada

El ZIP local `Idioma esquema.zip` fue abierto y se leyeron sus 26 Markdown (README más 25 fichas). Siete archivos de verbos están vacíos. Se omitieron metadatos de macOS y Obsidian. La guía de integración adjunta se contrastó con la del repositorio. Se accedió a `adndvlp/IDiom` en modo solo lectura; se recuperaron los siguientes archivos de su rama predeterminada. Se anotan hashes de blob donde se dispone de ellos, no un commit de HEAD inferido de esos hashes.

| Archivo | Resultado de lectura / referencia |
|---|---|
| `specs/idiom-sdd.md` | Maestro 0.2, 2026-12-11: decisiones D05–D12, D14, D17–D20; consulta libre y revisión editorial. |
| `specs/curriculum/master-curriculum.md` | P02: 25 intenciones de origen, grupos semilla y extensiones locales; DAG sin bloquear acceso. |
| `specs/guides/guia-sdd-idiomas.md` | `7301e98ed431fd926a964b3e4a751765ab8a8b92`; ocho secciones obligatorias, muestras, estándares y revisión. |
| `specs/guides/contrato-de-entrega-v1.md` | `72e37b705eda4f1364f8096d7f8183e46be3f89f`; P01/P11/P12. |
| `specs/guides/guia-integracion-contenido.md` | `b3a376fbf56a4d54bf12a6014a81ed8f81a180f9`; guía v1 que menciona `1889955`. |
| `content/manifest.json` | `968d1a16bd706979698b4768cd2a3790fc494891`; versión 1, es/en, política de prioridad. |
| `content/curriculum/groups.json` | `93a265df460cbf05a275bdd19ff2ca0485da9325`; 19 IDs comunes. |
| `content/curriculum/concepts.json` | `1b952cfc06b1945a602a133936888b4fbc6f2e60`; 25 claves exactas; no hay otros conceptos registrados en este archivo. |
| `schemas/content-v1.schema.json` | `43604b487800b032e6e47f841abba4c4600aa088`; inspección de las definiciones de perfil, concepto, ficha, mapeo, segmentos, lecturas, ejemplos, revisión, fuentes, audio, ejercicios y estándares. |
| `src/domain/reading/annotations.mts` | `db7008cd3c0de1d8fd36dae737dc556509ae87e5`; categorías de color admitidas. |
| `content/locales/es/ui.json`, `content/locales/en/ui.json` | `638b90a246cbae33119c9f394fc3bcf62c2d3a52` (es); etiquetas de idioma `de` y los 19 grupos comunes presentes. |
| `README.md` | Procedimientos `content:verify-language`, build y publicación; no se ejecutaron. |
| `content/languages/de/profile.json` | Solicitud devolvió 404; no se obtuvo árbol anterior. No se concluye que no existan otros archivos o ramas. Antes de B01, cotejar directorio vigente completo y reconciliar IDs. |
| `content/languages/zh-hans/profile.json` | Se observó `draft` y `groupOrder: []` en la lectura del repositorio; no se altera el piloto. |

No se ha clonado ni ejecutado el repositorio. Las rutas adivinadas de los SDD separados de plataforma, servicios y estándares no se recuperaron; se aplica lo efectivamente leído en maestro, guía, contrato y schema y se cotejarán los documentos especializados antes de cualquier extensión. No se importa el contrato de práctica de lenguajes de programación de AllDoc: se toma de él únicamente granularidad, dependencia, ejemplos originales y entrega incremental. La guía específica de IDiom prevalece.

### 1.3 Transformación del material del propietario

El README propone analogía entre categorías gramaticales y programación y recombinación progresiva. Se conserva la intención; no se asume que todas las lenguas tengan las mismas categorías. La primera ficha propone texto, pronunciación, glosa y colores; se respeta mediante el esquema vigente. El ZIP contiene ejemplos ingleses de orientación, no traducciones alemanas validadas. Se corrige *Us* → *we*, *Them* → *they* como sujetos y *Im* → *I'm*. Se conserva el nombre Andrés y la edad 22 en ejemplos cuando resulte natural (no se deducen datos personales del lector). El artículo de Persona se anticipa expresamente.

La tabla de §3 traza cada uno de los 25 archivos, incluido cada verbo vacío. B01 completa las 25 intenciones iniciales; B02–B09 profundizan los usos y categorías sin reemplazar ni duplicar las claves comunes. Los archivos fuente no se reproducen ni se convierten directamente en material publicable.

### 1.4 Criterios de exactitud

- Distinguir género gramatical, sexo/género de referente, número y caso. Aprender un nombre con su artículo de citación y plural; `das Mädchen` no contradice el género de la persona. `die` puede indicar femenino singular o plural y también acusativo.
- Enseñar nominativo → acusativo → dativo → genitivo; el caso lo determina la estructura y el régimen, no siempre la semántica «directo/indirecto». `helfen` rige dativo; `fragen` puede regir acusativo. Los casos son cuatro, pero no cuatro formas distintas de cada palabra. [R03, R07]
- El verbo finito ocupa la segunda **unidad sintáctica**, no la segunda palabra, en una declarativa V2. V1 en interrogativas cerradas e imperativos; subordinadas prototípicas con complejo verbal final; documentar excepciones en B06–B08. [R04]
- Las Wechselpräpositionen expresan ubicación con dativo y destino/cambio de relación espacial con acusativo; no «todo movimiento implica acusativo». Contrastar `Ich gehe im Park spazieren` y `Ich gehe in den Park`. Régimen léxico en `warten auf + Akk.` no se infiere de dirección espacial. [R07]
- Los verbos separables se enseñan como unidad léxica aunque sus partes ocupen posiciones distintas: `Ich stehe früh auf`. Separación condicionada por forma y sintaxis, acento orientativo, no absoluto. `aufstehen` / `steht ... auf` / `aufgestanden` / `aufzustehen` se relacionan sin inventar nuevos lemas.
- Perfekt no es el calco obligatorio del pretérito perfecto español/inglés. Selección de `haben/sein` por verbo, uso y construcción; Präteritum común en narración escrita y también para `sein`, `haben` y modales en conversación, con variación regional. `werden` distingue cambio, futuro y pasiva. No imponer aspecto perfecto/imperfecto como flexión equivalente al ruso. [R02, R04]
- `mögen`, `gern`, `gefallen` y `möchte` difieren en estructura y sentido. `Mir gefällt das Buch` no se glosa como sujeto *mir*. `nicht` puede negar frase o constituyente; `kein` niega la determinación nominal apropiada. `doch` responde a una negación y también tiene usos de partícula.
- Ortografía y pronunciación no son intercambiables: vocales largas/breves, `ch`, `r`, `v`, `s`, ensordecimiento y préstamos exigen verificación léxica. No normalizar `ä` a `a`, `ß` a `ss` ni mayúsculas a minúsculas en originales. [R01, R08–R09]
- No declarar excepciones como reglas absolutas: flexión adjetival pedagógica fuerte/débil/mixta, artículo cero, compuestos generalmente encabezados por el último componente, tendencia TeKaMoLo, orden de objetos, puntuación 2024 e infinitivos se comprueban por construcción y registro.

## 2. Árbol, inventario y dependencias

**Decisión.** Reutilizar los 19 grupos comunes. Agregar dos grupos propios, `cases` (casos y declinación) y `word-formation` (formación de palabras), porque se consultan transversalmente y tienen entidad suficiente. Las etiquetas existentes de grupos comunes se preservan en la UI; los títulos ampliados de esta especificación son descriptivos, no propuestas de reemplazo de etiqueta. En el menú propuesto se adelantan determinación, casos, oraciones y números para poder combinar pronombre + verbo + sustantivo desde el principio. Los saludos se aprenden como bloques de expresión, aunque anticipen morfología; ningún prerrequisito formal de gramática es necesario para la primera conversación.

Convenciones de inventario:

- Cada ficha tiene ID global de idioma (no relativo al grupo), título ES y EN, `kind`, nivel de introducción orientativo, bloque y prerrequisitos. Los títulos de introducción son siempre «Definición» / «Definition» (ID `<grupo>-overview`), sin numeración visible. Todos los IDs son propuestas locales mientras no se confronte un árbol previo.
- La columna **Concepto** usa las claves comunes exactas de §3 donde corresponda; en las demás filas se declara una extensión local de clave `de/<grupo>/<id>`. Las introducciones también tienen concepto local para fijar su intención. `concepts.json` no redeclara claves comunes. Su `order` es el orden de la fila dentro del grupo (1-based, incluyendo overview); `intent` = título ES más propósito breve al redactar el bloque. En caso de múltiples fichas de un concepto común, conservar la misma referencia común; el orden real del render se verifica con el compilador, pues no hay campo `order` en el registro de ficha. No agregarlo.
- `prerequisites` de ficha = los IDs de su fila, incluyendo el overview en fichas no introductorias. Las dependencias de concepto se derivan a partir de estos IDs, sustituyéndolos por las claves de concepto canónicas; no se cambian las dependencias de las 25 claves compartidas. Eliminar autorreferencias cuando dos fichas comparten concepto y comprobar el DAG de conceptos propios con el común. La secuencia de redacción dentro del bloque es un orden topológico; el orden de consulta puede agrupar variantes próximas. Los grupos no son unidades de bloqueo: se intercalan fichas de varios grupos en un bloque.
- `kind: lexeme` identifica una ficha léxica y se reserva el `lemmaId` al lema principal inequívoco; cuando una ficha compara varias palabras, las variantes adicionales no se enlazan como si fueran el mismo lema. Las familias temáticas son `expression` (colecciones de expresiones con formas de citación contextualizadas), no lemas artificiales. Se registrarán expresiones distintas para cada acepción y forma pertinente; si se decide darles fichas léxicas individuales, se incorpora el alta al inventario explícitamente, no se reutiliza un ID ajeno.
- Las fuentes de grupo son punto de partida; al redactar se escoge una fuente concreta por regla/acepción, localizador y edición, no una bibliografía decorativa. La clasificación de niveles es decisión pedagógica, no asignación oficial de gramática del Goethe-Institut ni de Profile deutsch.

### 2.1 Orden del perfil y distribución

| Orden | Grupo | ID | Fichas | Primer bloque | Fuentes base |
|---:|---|---|---:|---|---|
| 1 | Hola Mundo / Hello world | `hello-world` | 14 | B01 | R05,R06 |
| 2 | Escritura y pronunciación / Writing and pronunciation | `script-sounds` | 28 | B01 | R01,R08,R09 |
| 3 | Pronombres / Pronouns | `pronouns` | 22 | B01 | R02,R03 |
| 4 | Verbos / Verbs | `verbs` | 28 | B01 | R02,R04,R07 |
| 5 | Sustantivos / Nouns | `nouns` | 11 | B01 | R01,R02,R03 |
| 6 | Determinantes / Determiners | `determiners` | 13 | B01 | R02,R03 |
| 7 | Casos y declinación / Cases and declension | `cases` | 9 | B01 | R02,R03,R07 |
| 8 | Estructura de oraciones / Sentence structure | `sentences` | 17 | B01 | R02,R04 |
| 9 | Afirmación, negación e interrogación / Polarity and questions | `polarity-questions` | 11 | B01 | R02,R04 |
| 10 | Números y cantidad / Numbers and quantity | `numbers-quantity` | 14 | B01 | R01,R05,R06 |
| 11 | Adjetivos / Adjectives | `adjectives` | 13 | B02 | R02,R03 |
| 12 | Adverbios / Adverbs | `adverbs` | 11 | B02 | R02,R04 |
| 13 | Relaciones y preposiciones / Relations and prepositions | `adpositions` | 12 | B02 | R02,R03,R07 |
| 14 | Conectores / Connectors | `conjunctions` | 12 | B02 | R02,R04 |
| 15 | Interjecciones y cortesía / Interjections and politeness | `interjections` | 7 | B01 | R05,R06 |
| 16 | Tiempo, aspecto y modo / Tense, aspect and mood | `tense-aspect-mood` | 18 | B02 | R02,R04,R07 |
| 17 | Formación de palabras / Word formation | `word-formation` | 10 | B03 | R01,R02,R10 |
| 18 | Vocabulario temático / Thematic vocabulary | `thematic-vocabulary` | 26 | B01 | R05,R06,R07 |
| 19 | Expresiones cotidianas / Everyday expressions | `daily-expressions` | 24 | B01 | R05,R06 |
| 20 | Conversaciones y textos / Dialogues and texts | `dialogues` | 20 | B01 | R05,R06 |
| 21 | Construcciones avanzadas / Advanced constructions | `advanced-constructions` | 19 | B05 | R02,R04,R07 |

Total: **21 grupos, 339 fichas** (21 introducciones + 318 fichas específicas; 19 grupos comunes + 2 propios). Las 25 claves comunes se cubren con una ficha primaria cada una; las 314 restantes se vinculan a conceptos locales. `cases` y `word-formation` se registrarán con `order` local 20 y 21, respectivamente, mientras `profile.groupOrder` determina el orden local de lectura propuesto. El orden de registro local no renumera los 19 grupos comunes.

### 2.2 Inventario por grupo

#### Hola Mundo — `hello-world`

Fuentes de partida: R05,R06. 14 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `hello-world-overview` | Definición / Definition | `overview` | A1 / B01 | `de/hello-world/hello-world-overview` | — |
| `greet-and-ask-wellbeing` | Saludar y preguntar cómo estás / Greetings and asking how someone is | `expression` | A1 / B01 | `hello-world/greet-and-ask-wellbeing` | `hello-world-overview` |
| `reply-wellbeing` | Responder sobre el bienestar / Replying about wellbeing | `expression` | A1 / B01 | `hello-world/reply-wellbeing` | `hello-world-overview`, `greet-and-ask-wellbeing` |
| `ask-name` | Preguntar el nombre / Asking someone's name | `expression` | A1 / B01 | `hello-world/ask-name` | `hello-world-overview` |
| `give-name` | Decir el nombre / Giving one's name | `expression` | A1 / B01 | `hello-world/give-name` | `hello-world-overview`, `ask-name` |
| `ask-age` | Preguntar la edad / Asking someone's age | `expression` | A1 / B01 | `hello-world/ask-age` | `hello-world-overview` |
| `give-age` | Decir la edad / Giving one's age | `expression` | A1 / B01 | `hello-world/give-age` | `hello-world-overview`, `ask-age` |
| `ask-residence` | Preguntar dónde vive alguien / Asking where someone lives | `expression` | A1 / B01 | `hello-world/ask-residence` | `hello-world-overview` |
| `give-residence` | Decir dónde se vive / Giving one's place of residence | `expression` | A1 / B01 | `hello-world/give-residence` | `hello-world-overview`, `ask-residence` |
| `hello` | Saludos según la hora y el registro / Greetings by time and register | `expression` | A1 / B01 | `de/hello-world/hello` | `hello-world-overview`, `greet-and-ask-wellbeing` |
| `goodbye` | Despedirse / Saying goodbye | `expression` | A1 / B01 | `de/hello-world/goodbye` | `hello-world-overview`, `hello` |
| `ask-origin` | Preguntar de dónde viene alguien / Asking where someone comes from | `expression` | A1 / B01 | `de/hello-world/ask-origin` | `hello-world-overview`, `ask-residence` |
| `reply-origin` | Decir de dónde se viene / Giving one's origin | `expression` | A1 / B01 | `de/hello-world/reply-origin` | `hello-world-overview`, `ask-origin` |
| `introduce-others` | Presentar a otra persona / Introducing someone else | `expression` | A1 / B01 | `de/hello-world/introduce-others` | `hello-world-overview`, `give-name` |

#### Escritura y pronunciación — `script-sounds`

Fuentes de partida: R01,R08,R09. 28 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `script-sounds-overview` | Definición / Definition | `overview` | A1 / B01 | `de/script-sounds/script-sounds-overview` | — |
| `alphabet` | Alfabeto y nombres de letras / Alphabet and letter names | `script` | A1 / B01 | `de/script-sounds/alphabet` | `script-sounds-overview` |
| `letters-umlaut-eszett` | Ä, Ö, Ü y ß / Ä, Ö, Ü and ß | `script` | A1 / B01 | `de/script-sounds/letters-umlaut-eszett` | `script-sounds-overview`, `alphabet` |
| `spell-name` | Deletrear nombres / Spelling names | `expression` | A1 / B01 | `de/script-sounds/spell-name` | `script-sounds-overview`, `alphabet`, `give-name` |
| `vowels-length` | Vocales largas y breves / Long and short vowels | `sound` | A1 / B01 | `de/script-sounds/vowels-length` | `script-sounds-overview`, `alphabet` |
| `vowels-front-rounded` | Vocales anteriores redondeadas / Front rounded vowels | `sound` | A1 / B01 | `de/script-sounds/vowels-front-rounded` | `script-sounds-overview`, `letters-umlaut-eszett`, `vowels-length` |
| `diphthongs` | Diptongos ei, au, eu/äu / Diphthongs ei, au, eu/äu | `sound` | A1 / B01 | `de/script-sounds/diphthongs` | `script-sounds-overview`, `vowels-length` |
| `vowels-schwa` | Schwa y -er átono / Schwa and unstressed -er | `sound` | A1 / B01 | `de/script-sounds/vowels-schwa` | `script-sounds-overview`, `vowels-length` |
| `ich-ach` | Ich-Laut y Ach-Laut / Ich-Laut and Ach-Laut | `sound` | A1 / B01 | `de/script-sounds/ich-ach` | `script-sounds-overview`, `vowels-length` |
| `s-z-ss` | s, ss, ß y z / s, ss, ß and z | `sound` | A1 / B01 | `de/script-sounds/s-z-ss` | `script-sounds-overview`, `letters-umlaut-eszett` |
| `sch-sp-st` | sch, sp y st / sch, sp and st | `sound` | A1 / B01 | `de/script-sounds/sch-sp-st` | `script-sounds-overview`, `alphabet` |
| `consonant-pairs` | w/v/f, b/p, d/t, g/k, j / w/v/f, b/p, d/t, g/k, j | `sound` | A1 / B01 | `de/script-sounds/consonant-pairs` | `script-sounds-overview`, `alphabet` |
| `final-devoicing` | Ensordecimiento en coda / Final devoicing | `sound` | A1 / B01 | `de/script-sounds/final-devoicing` | `script-sounds-overview`, `consonant-pairs` |
| `r-variants` | R consonántica y vocalizada / Consonantal and vocalized R | `sound` | A1 / B01 | `de/script-sounds/r-variants` | `script-sounds-overview`, `vowels-schwa` |
| `aspiration` | Aspiración de p, t, k / Aspiration of p, t, k | `sound` | A2 / B03 | `de/script-sounds/aspiration` | `script-sounds-overview`, `consonant-pairs` |
| `consonant-clusters` | Grupos consonánticos, pf y ng / Consonant clusters, pf and ng | `sound` | A2 / B03 | `de/script-sounds/consonant-clusters` | `script-sounds-overview`, `consonant-pairs`, `sch-sp-st` |
| `word-stress` | Acento léxico y sílabas / Word stress and syllables | `sound` | A1 / B01 | `de/script-sounds/word-stress` | `script-sounds-overview`, `vowels-length` |
| `sentence-stress` | Acento de frase y foco / Sentence stress and focus | `sound` | A2 / B03 | `de/script-sounds/sentence-stress` | `script-sounds-overview`, `word-stress` |
| `intonation` | Entonación y pausas / Intonation and pauses | `sound` | A1 / B01 | `de/script-sounds/intonation` | `script-sounds-overview`, `word-stress` |
| `capitalization` | Mayúsculas en sustantivos y trato / Capitalization of nouns and address forms | `script` | A1 / B01 | `de/script-sounds/capitalization` | `script-sounds-overview`, `alphabet` |
| `vowel-spelling` | ie, h y consonantes dobles / ie, h and doubled consonants | `script` | A2 / B03 | `de/script-sounds/vowel-spelling` | `script-sounds-overview`, `vowels-length` |
| `ss-eszett` | Ortografía de ss y ß / Spelling ss and ß | `script` | A2 / B03 | `de/script-sounds/ss-eszett` | `script-sounds-overview`, `s-z-ss`, `vowels-length` |
| `punctuation-basic` | Puntuación básica / Basic punctuation | `script` | A1 / B01 | `de/script-sounds/punctuation-basic` | `script-sounds-overview`, `alphabet` |
| `comma-clauses` | Comas en subordinadas e infinitivos / Commas in subordinate and infinitive clauses | `script` | B1 / B05 | `de/script-sounds/comma-clauses` | `script-sounds-overview`, `punctuation-basic`, `subordinate-verb-final`, `infinitive-zu` |
| `spelling-compounds` | Escritura unida, separada y guion / Compounding, spacing and hyphenation | `script` | B2 / B06 | `de/script-sounds/spelling-compounds` | `script-sounds-overview`, `capitalization`, `compound-nouns` |
| `nominalization-spelling` | Mayúsculas en nominalizaciones / Capitalization of nominalizations | `script` | B2 / B06 | `de/script-sounds/nominalization-spelling` | `script-sounds-overview`, `capitalization`, `nominalized-infinitive` |
| `connected-speech` | Reducciones, enlaces y habla rápida / Reductions, linking and rapid speech | `sound` | B2 / B06 | `de/script-sounds/connected-speech` | `script-sounds-overview`, `vowels-schwa`, `sentence-stress` |
| `regional-pronunciation` | Pronunciaciones estándar regionales / Regional standard pronunciations | `sound` | B2 / B07 | `de/script-sounds/regional-pronunciation` | `script-sounds-overview`, `connected-speech` |

#### Pronombres — `pronouns`

Fuentes de partida: R02,R03. 22 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `pronouns-overview` | Definición / Definition | `overview` | A1 / B01 | `de/pronouns/pronouns-overview` | — |
| `first-person-singular` | ich — yo / ich — I | `lexeme` | A1 / B01 | `pronouns/first-person-singular` | `pronouns-overview` |
| `second-person-singular` | du y Sie — tú y usted / du and Sie — you | `lexeme` | A1 / B01 | `pronouns/second-person-singular` | `pronouns-overview` |
| `third-person-masculine` | er — él / er — he/it | `lexeme` | A1 / B01 | `pronouns/third-person-masculine` | `pronouns-overview` |
| `third-person-feminine` | sie — ella / sie — she/it | `lexeme` | A1 / B01 | `pronouns/third-person-feminine` | `pronouns-overview` |
| `third-person-neuter` | es — neutro / es — it | `lexeme` | A1 / B01 | `pronouns/third-person-neuter` | `pronouns-overview` |
| `first-person-plural` | wir — nosotros / wir — we | `lexeme` | A1 / B01 | `pronouns/first-person-plural` | `pronouns-overview` |
| `second-person-plural` | ihr y Sie — ustedes / ihr and Sie — you (plural) | `lexeme` | A1 / B01 | `pronouns/second-person-plural` | `pronouns-overview`, `second-person-singular` |
| `third-person-plural` | sie — ellos/ellas / sie — they | `lexeme` | A1 / B01 | `pronouns/third-person-plural` | `pronouns-overview` |
| `subject-pronouns` | Paradigma de sujetos / Subject pronoun paradigm | `paradigm` | A1 / B01 | `de/pronouns/subject-pronouns` | `pronouns-overview`, `first-person-singular`, `second-person-singular`, `third-person-masculine`, `third-person-feminine`, `third-person-neuter`, `first-person-plural`, `second-person-plural`, `third-person-plural` |
| `pronoun-sie-contrast` | sie, Sie y concordancia / sie, Sie and agreement | `rule` | A1 / B01 | `de/pronouns/pronoun-sie-contrast` | `pronouns-overview`, `subject-pronouns` |
| `object-pronouns-acc` | Pronombres de acusativo / Accusative pronouns | `paradigm` | A1 / B02 | `de/pronouns/object-pronouns-acc` | `pronouns-overview`, `subject-pronouns`, `case-accusative` |
| `object-pronouns-dat` | Pronombres de dativo / Dative pronouns | `paradigm` | A2 / B03 | `de/pronouns/object-pronouns-dat` | `pronouns-overview`, `subject-pronouns`, `case-dative` |
| `reflexive-pronouns` | Pronombres reflexivos / Reflexive pronouns | `paradigm` | A2 / B03 | `de/pronouns/reflexive-pronouns` | `pronouns-overview`, `object-pronouns-acc`, `object-pronouns-dat` |
| `man-pronoun` | man impersonal / Impersonal man | `lexeme` | A2 / B03 | `de/pronouns/man-pronoun` | `pronouns-overview`, `subject-pronouns` |
| `es-functions` | es referencial, impersonal y anticipador / Referential, impersonal and anticipatory es | `rule` | B1 / B05 | `de/pronouns/es-functions` | `pronouns-overview`, `third-person-neuter`, `weather-expressions`, `subordinate-verb-final` |
| `demonstrative-pronouns` | dieser, der, das / Demonstrative pronouns | `paradigm` | A2 / B03 | `de/pronouns/demonstrative-pronouns` | `pronouns-overview`, `demonstrative-determiners`, `case-dative` |
| `indefinite-pronouns` | jemand, niemand, etwas, nichts / Indefinite pronouns | `paradigm` | A2 / B03 | `de/pronouns/indefinite-pronouns` | `pronouns-overview`, `object-pronouns-dat` |
| `possessive-pronouns` | meiner, deins y afines / Possessive pronouns | `paradigm` | B1 / B05 | `de/pronouns/possessive-pronouns` | `pronouns-overview`, `possessive-determiners`, `case-dative` |
| `relative-pronouns` | Pronombres relativos / Relative pronouns | `paradigm` | B1 / B05 | `de/pronouns/relative-pronouns` | `pronouns-overview`, `case-genitive`, `demonstrative-pronouns` |
| `pronominal-adverbs` | da(r)- y wo(r)- / Pronominal adverbs da(r)- and wo(r)- | `rule` | B1 / B05 | `de/pronouns/pronominal-adverbs` | `pronouns-overview`, `verb-preposition`, `wh-questions` |
| `reciprocal-pronouns` | einander y sich recíproco / Reciprocal einander and sich | `rule` | B2 / B06 | `de/pronouns/reciprocal-pronouns` | `pronouns-overview`, `reflexive-pronouns` |

#### Verbos — `verbs`

Fuentes de partida: R02,R04,R07. 28 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `verbs-overview` | Definición / Definition | `overview` | A1 / B01 | `de/verbs/verbs-overview` | `subject-pronouns` |
| `sein` | sein: identidad y estado / sein: identity and state | `lexeme` | A1 / B01 | `verbs/be-identity` | `verbs-overview`, `subject-pronouns` |
| `sein-present` | Presente de sein / Present tense of sein | `paradigm` | A1 / B01 | `de/verbs/sein-present` | `verbs-overview`, `sein` |
| `haben` | haben: posesión / haben: possession | `lexeme` | A1 / B01 | `verbs/have` | `verbs-overview`, `subject-pronouns` |
| `haben-present` | Presente de haben / Present tense of haben | `paradigm` | A1 / B01 | `de/verbs/haben-present` | `verbs-overview`, `haben` |
| `verb-present-regular` | Presente regular: machen y lernen / Regular present: machen and lernen | `paradigm` | A1 / B01 | `de/verbs/verb-present-regular` | `verbs-overview`, `subject-pronouns` |
| `machen` | machen y tun / machen and tun | `lexeme` | A1 / B01 | `verbs/do-make` | `verbs-overview`, `verb-present-regular` |
| `sagen` | sagen, sprechen, erzählen / sagen, sprechen, erzählen | `lexeme` | A1 / B01 | `verbs/say` | `verbs-overview`, `verb-present-regular` |
| `moegen` | mögen: gustos y preferencias / mögen: likes and preferences | `lexeme` | A1 / B01 | `verbs/like` | `verbs-overview`, `subject-pronouns` |
| `gehen` | gehen, fahren y kommen / gehen, fahren and kommen | `lexeme` | A1 / B01 | `verbs/go` | `verbs-overview`, `verb-present-regular` |
| `essen` | essen: comer / essen: eating | `lexeme` | A1 / B01 | `verbs/eat` | `verbs-overview`, `verb-present-regular` |
| `trinken` | trinken: beber / trinken: drinking | `lexeme` | A1 / B01 | `verbs/drink` | `verbs-overview`, `verb-present-regular` |
| `heissen` | heißen: llamarse / heißen: to be called | `lexeme` | A1 / B01 | `de/verbs/heissen` | `verbs-overview`, `verb-present-regular`, `give-name` |
| `wohnen` | wohnen y leben / wohnen and leben | `lexeme` | A1 / B01 | `de/verbs/wohnen` | `verbs-overview`, `verb-present-regular`, `give-residence` |
| `verb-present-stem-change` | Cambios de raíz en presente / Stem changes in the present | `paradigm` | A1 / B02 | `de/verbs/verb-present-stem-change` | `verbs-overview`, `verb-present-regular`, `essen` |
| `verb-present-endings` | Raíces en -t/-d, sibilantes y -eln / Stems in -t/-d, sibilants and -eln | `rule` | A1 / B02 | `de/verbs/verb-present-endings` | `verbs-overview`, `verb-present-regular` |
| `verb-valency` | Valencia y complementos / Verb valency and complements | `rule` | A1 / B02 | `de/verbs/verb-valency` | `verbs-overview`, `case-accusative`, `haben`, `articles-accusative` |
| `modal-verbs` | können, müssen, dürfen, wollen, sollen, mögen / Modal verbs | `paradigm` | A1 / B02 | `de/verbs/modal-verbs` | `verbs-overview`, `verb-present-regular`, `moegen`, `verb-bracket` |
| `moechten` | möchte y peticiones / möchte and requests | `expression` | A1 / B02 | `de/verbs/moechten` | `verbs-overview`, `modal-verbs` |
| `separable-verbs` | Verbos separables / Separable verbs | `rule` | A1 / B02 | `de/verbs/separable-verbs` | `verbs-overview`, `verb-bracket`, `verb-present-regular` |
| `inseparable-verbs` | Prefijos inseparables / Inseparable prefixes | `rule` | A2 / B03 | `de/verbs/inseparable-verbs` | `verbs-overview`, `separable-verbs`, `word-stress` |
| `verb-reflexive` | Verbos reflexivos / Reflexive verbs | `rule` | A2 / B03 | `de/verbs/verb-reflexive` | `verbs-overview`, `reflexive-pronouns`, `verb-valency` |
| `verb-dative` | helfen, danken, gefallen / Dative verbs | `rule` | A2 / B03 | `de/verbs/verb-dative` | `verbs-overview`, `case-dative`, `verb-valency` |
| `verb-preposition` | Régimen preposicional de verbos / Prepositional verb complements | `rule` | A2 / B03 | `de/verbs/verb-preposition` | `verbs-overview`, `prepositions-dative`, `prepositions-accusative`, `verb-valency` |
| `werden` | werden: cambio y auxiliar / werden: change and auxiliary | `lexeme` | A2 / B04 | `de/verbs/werden` | `verbs-overview`, `verb-present-stem-change`, `sein-present` |
| `lassen` | lassen: dejar y hacer que / lassen: letting and causation | `rule` | B1 / B05 | `de/verbs/lassen` | `verbs-overview`, `modal-verbs`, `infinitive-zu` |
| `verb-double-prefix` | Prefijos con separación variable / Prefixes with variable separability | `rule` | B2 / B06 | `de/verbs/verb-double-prefix` | `verbs-overview`, `inseparable-verbs`, `separable-verbs` |
| `funktionsverbgefuege` | Construcciones verbo-nominales / Light-verb constructions | `rule` | C1 / B08 | `de/verbs/funktionsverbgefuege` | `verbs-overview`, `verb-preposition`, `nominal-style` |

#### Sustantivos — `nouns`

Fuentes de partida: R01,R02,R03. 11 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `nouns-overview` | Definición / Definition | `overview` | A1 / B01 | `de/nouns/nouns-overview` | `sein-present` |
| `person` | die Person y der Mensch / die Person and der Mensch | `lexeme` | A1 / B01 | `nouns/person` | `nouns-overview`, `sein-present` |
| `noun-gender` | Género: masculino, femenino y neutro / Masculine, feminine and neuter gender | `rule` | A1 / B01 | `de/nouns/noun-gender` | `nouns-overview`, `person` |
| `noun-plural` | Plural: patrones y Umlaut / Plural patterns and umlaut | `paradigm` | A1 / B02 | `de/nouns/noun-plural` | `nouns-overview`, `noun-gender` |
| `noun-gender-patterns` | Indicios de género y excepciones / Gender cues and exceptions | `rule` | A2 / B03 | `de/nouns/noun-gender-patterns` | `nouns-overview`, `noun-gender` |
| `noun-n-declension` | Declinación débil de masculinos / Weak masculine noun declension | `paradigm` | B1 / B05 | `de/nouns/noun-n-declension` | `nouns-overview`, `case-dative`, `case-genitive`, `noun-plural` |
| `noun-dative-plural` | Terminación -n de dativo plural / Dative plural -n | `rule` | A2 / B03 | `de/nouns/noun-dative-plural` | `nouns-overview`, `noun-plural`, `case-dative` |
| `noun-genitive` | Genitivo nominal: -s/-es / Noun genitive -s/-es | `rule` | B1 / B05 | `de/nouns/noun-genitive` | `nouns-overview`, `case-genitive` |
| `proper-names` | Nombres propios y artículos / Proper names and articles | `rule` | A2 / B03 | `de/nouns/proper-names` | `nouns-overview`, `zero-article`, `noun-gender` |
| `mass-count-nouns` | Contables, masa y plural restringido / Count, mass and restricted-plural nouns | `rule` | A2 / B03 | `de/nouns/mass-count-nouns` | `nouns-overview`, `noun-plural`, `zero-article` |
| `noun-gender-meaning` | Género, significado y personas / Gender, meaning and people | `rule` | B2 / B06 | `de/nouns/noun-gender-meaning` | `nouns-overview`, `noun-gender-patterns` |

#### Determinantes — `determiners`

Fuentes de partida: R02,R03. 13 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `determiners-overview` | Definición / Definition | `overview` | A1 / B01 | `de/determiners/determiners-overview` | `noun-gender` |
| `articles-nominative` | der, die, das; ein, eine / Definite and indefinite nominative articles | `paradigm` | A1 / B01 | `de/determiners/articles-nominative` | `determiners-overview`, `noun-gender` |
| `articles-accusative` | Artículos en acusativo / Accusative articles | `paradigm` | A1 / B02 | `de/determiners/articles-accusative` | `determiners-overview`, `articles-nominative`, `case-accusative` |
| `zero-article` | Ausencia de artículo / Zero article | `rule` | A1 / B02 | `de/determiners/zero-article` | `determiners-overview`, `articles-nominative`, `noun-plural` |
| `kein-determiner` | kein: determinación negativa / Negative determiner kein | `paradigm` | A1 / B02 | `de/determiners/kein-determiner` | `determiners-overview`, `articles-accusative`, `zero-article` |
| `possessive-determiners` | mein, dein, sein, ihr, unser, euer, Ihr / Possessive determiners | `paradigm` | A1 / B02 | `de/determiners/possessive-determiners` | `determiners-overview`, `articles-accusative`, `subject-pronouns` |
| `articles-dative` | Artículos en dativo / Dative articles | `paradigm` | A2 / B03 | `de/determiners/articles-dative` | `determiners-overview`, `articles-accusative`, `case-dative` |
| `articles-genitive` | Artículos en genitivo / Genitive articles | `paradigm` | B1 / B05 | `de/determiners/articles-genitive` | `determiners-overview`, `articles-dative`, `case-genitive` |
| `articles-all-cases` | Paradigma de artículos completo / Full article paradigm | `paradigm` | B1 / B05 | `de/determiners/articles-all-cases` | `determiners-overview`, `articles-genitive`, `kein-determiner` |
| `article-choice` | Referencia definida e indefinida / Definite and indefinite reference | `rule` | A2 / B03 | `de/determiners/article-choice` | `determiners-overview`, `zero-article`, `articles-dative` |
| `demonstrative-determiners` | dieser, jener y der demostrativo / Demonstrative determiners | `paradigm` | A2 / B03 | `de/determiners/demonstrative-determiners` | `determiners-overview`, `articles-dative` |
| `quantifiers` | alle, viele, einige, jeder / Quantifiers | `paradigm` | A2 / B03 | `de/determiners/quantifiers` | `determiners-overview`, `noun-plural`, `articles-dative` |
| `welcher-determiner` | welcher y was für ein / welcher and was für ein | `rule` | A2 / B03 | `de/determiners/welcher-determiner` | `determiners-overview`, `articles-dative`, `wh-questions` |

#### Casos y declinación — `cases`

Fuentes de partida: R02,R03,R07. 9 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `cases-overview` | Definición / Definition | `overview` | A1 / B01 | `de/cases/cases-overview` | `noun-gender` |
| `case-nominative` | Nominativo: sujeto y predicativo / Nominative: subject and predicative complement | `rule` | A1 / B01 | `de/cases/case-nominative` | `cases-overview`, `sein-present`, `articles-nominative` |
| `case-accusative` | Acusativo: objeto y régimen / Accusative: object and government | `rule` | A1 / B02 | `de/cases/case-accusative` | `cases-overview`, `case-nominative`, `basic-sentence` |
| `case-dative` | Dativo: destinatario y régimen / Dative: recipient and government | `rule` | A2 / B03 | `de/cases/case-dative` | `cases-overview`, `case-accusative` |
| `case-genitive` | Genitivo: atributo y régimen / Genitive: attribute and government | `rule` | B1 / B05 | `de/cases/case-genitive` | `cases-overview`, `case-dative` |
| `case-syncretism` | Formas coincidentes y resolución / Syncretism and disambiguation | `rule` | B1 / B05 | `de/cases/case-syncretism` | `cases-overview`, `case-genitive`, `articles-all-cases` |
| `case-objects-contrast` | Acusativo y dativo con dos objetos / Accusative and dative with two objects | `rule` | A2 / B03 | `de/cases/case-objects-contrast` | `cases-overview`, `case-dative`, `object-pronouns-dat` |
| `case-predicate-apposition` | Caso en predicativos y aposiciones / Case in predicatives and appositions | `rule` | B2 / B06 | `de/cases/case-predicate-apposition` | `cases-overview`, `case-syncretism` |
| `case-regional-variation` | Variación de régimen y registro / Variation in case government and register | `rule` | C1 / B08 | `de/cases/case-regional-variation` | `cases-overview`, `case-genitive`, `prepositions-genitive` |

#### Estructura de oraciones — `sentences`

Fuentes de partida: R02,R04. 17 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `sentences-overview` | Definición / Definition | `overview` | A1 / B01 | `de/sentences/sentences-overview` | `sein-present` |
| `basic-sentence` | Sujeto, verbo y predicado / Subject, verb and predicate | `rule` | A1 / B01 | `de/sentences/basic-sentence` | `sentences-overview`, `sein-present`, `subject-pronouns` |
| `verb-second` | Verbo finito en segunda posición / Finite verb in second position | `rule` | A1 / B01 | `de/sentences/verb-second` | `sentences-overview`, `basic-sentence` |
| `subject-agreement` | Concordancia de sujeto y verbo / Subject–verb agreement | `rule` | A1 / B01 | `de/sentences/subject-agreement` | `sentences-overview`, `basic-sentence`, `verb-present-regular` |
| `predicate-adjective` | Predicado nominal y adjetival / Nominal and adjectival predicates | `rule` | A1 / B01 | `de/sentences/predicate-adjective` | `sentences-overview`, `basic-sentence`, `case-nominative` |
| `verb-first` | Verbo en primera posición / Verb-first order | `rule` | A1 / B02 | `de/sentences/verb-first` | `sentences-overview`, `verb-second` |
| `verb-bracket` | Marco verbal: Satzklammer / Verb bracket: Satzklammer | `rule` | A1 / B02 | `de/sentences/verb-bracket` | `sentences-overview`, `verb-second` |
| `fronting` | Anteposición de tiempo, lugar u objeto / Fronting time, place or object | `rule` | A1 / B02 | `de/sentences/fronting` | `sentences-overview`, `verb-second`, `case-accusative` |
| `subject-omission` | Sujeto expreso y omisiones permitidas / Overt subject and permitted omissions | `rule` | A2 / B03 | `de/sentences/subject-omission` | `sentences-overview`, `subject-agreement`, `imperative` |
| `object-order` | Orden de dos objetos nominales y pronominales / Order of two noun and pronoun objects | `rule` | A2 / B03 | `de/sentences/object-order` | `sentences-overview`, `case-objects-contrast`, `verb-bracket` |
| `adverbial-order` | Orden de adjuntos y tendencia TeKaMoLo / Adverbial order and TeKaMoLo tendency | `rule` | A2 / B04 | `de/sentences/adverbial-order` | `sentences-overview`, `adverbs-time`, `adverbs-manner`, `fronting` |
| `subordinate-verb-final` | Verbo final en subordinadas / Verb-final subordinate clauses | `rule` | A2 / B04 | `de/sentences/subordinate-verb-final` | `sentences-overview`, `verb-bracket`, `conjunction-weil` |
| `infinitive-zu` | Infinitivo con zu y sin zu / Infinitives with and without zu | `rule` | B1 / B05 | `de/sentences/infinitive-zu` | `sentences-overview`, `subordinate-verb-final`, `modal-verbs`, `separable-verbs` |
| `information-structure` | Tema, foco, información dada y nueva / Topic, focus, given and new information | `rule` | B2 / B06 | `de/sentences/information-structure` | `sentences-overview`, `fronting`, `sentence-stress`, `object-order` |
| `verb-cluster-order` | Orden de complejos verbales / Verb cluster order | `rule` | B2 / B06 | `de/sentences/verb-cluster-order` | `sentences-overview`, `subordinate-verb-final`, `modal-perfect` |
| `extraposition` | Nachfeld y extrapolación / Nachfeld and extraposition | `rule` | C1 / B08 | `de/sentences/extraposition` | `sentences-overview`, `verb-cluster-order`, `information-structure` |
| `ellipsis` | Elipsis y coordinación / Ellipsis and coordination | `rule` | B2 / B06 | `de/sentences/ellipsis` | `sentences-overview`, `conjunction-coordinating`, `subject-omission` |

#### Afirmación, negación e interrogación — `polarity-questions`

Fuentes de partida: R02,R04. 11 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `polarity-questions-overview` | Definición / Definition | `overview` | A1 / B01 | `de/polarity-questions/polarity-questions-overview` | `verb-second` |
| `yes-no-answers` | ja, nein y doch / ja, nein and doch | `expression` | A1 / B01 | `de/polarity-questions/yes-no-answers` | `polarity-questions-overview`, `basic-sentence` |
| `yes-no-questions` | Preguntas sí/no / Yes/no questions | `rule` | A1 / B02 | `de/polarity-questions/yes-no-questions` | `polarity-questions-overview`, `verb-first`, `yes-no-answers` |
| `wh-questions` | wer, was, wo, wie, wann, warum / Wh-questions | `rule` | A1 / B02 | `de/polarity-questions/wh-questions` | `polarity-questions-overview`, `verb-second`, `yes-no-questions` |
| `negation-nicht` | Negación con nicht / Negation with nicht | `rule` | A1 / B02 | `de/polarity-questions/negation-nicht` | `polarity-questions-overview`, `verb-bracket` |
| `negation-kein` | kein frente a nicht / kein versus nicht | `rule` | A1 / B02 | `de/polarity-questions/negation-kein` | `polarity-questions-overview`, `kein-determiner`, `negation-nicht` |
| `short-answers` | Respuestas breves y eco / Short and echo answers | `expression` | A1 / B02 | `de/polarity-questions/short-answers` | `polarity-questions-overview`, `yes-no-questions`, `negation-nicht` |
| `negative-questions` | Preguntas negativas y doch / Negative questions and doch | `rule` | A2 / B03 | `de/polarity-questions/negative-questions` | `polarity-questions-overview`, `negation-kein`, `yes-no-answers` |
| `case-interrogatives` | wer, wen, wem, wessen / Case forms of interrogatives | `paradigm` | B1 / B05 | `de/polarity-questions/case-interrogatives` | `polarity-questions-overview`, `wh-questions`, `case-genitive` |
| `indirect-questions` | Preguntas indirectas con ob y W- / Indirect ob and wh-questions | `rule` | B1 / B05 | `de/polarity-questions/indirect-questions` | `polarity-questions-overview`, `subordinate-verb-final`, `wh-questions` |
| `negation-scope` | Alcance y foco de la negación / Negation scope and focus | `rule` | B2 / B06 | `de/polarity-questions/negation-scope` | `polarity-questions-overview`, `negation-nicht`, `information-structure` |

#### Números y cantidad — `numbers-quantity`

Fuentes de partida: R01,R05,R06. 14 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `numbers-quantity-overview` | Definición / Definition | `overview` | A1 / B01 | `de/numbers-quantity/numbers-quantity-overview` | — |
| `numbers-zero-twenty` | Números de 0 a 20 / Numbers 0–20 | `paradigm` | A1 / B01 | `de/numbers-quantity/numbers-zero-twenty` | `numbers-quantity-overview` |
| `numbers-tens` | Decenas, unidades y 21–99 / Tens, units and 21–99 | `paradigm` | A1 / B01 | `de/numbers-quantity/numbers-tens` | `numbers-quantity-overview`, `numbers-zero-twenty` |
| `numbers-hundreds` | Centenas, millares y millones / Hundreds, thousands and millions | `rule` | A1 / B02 | `de/numbers-quantity/numbers-hundreds` | `numbers-quantity-overview`, `numbers-tens` |
| `age-numbers` | Edad y años / Age and years | `expression` | A1 / B01 | `de/numbers-quantity/age-numbers` | `numbers-quantity-overview`, `give-age`, `numbers-tens` |
| `phone-numbers` | Teléfono, códigos y números de habitación / Phone, code and room numbers | `expression` | A1 / B01 | `de/numbers-quantity/phone-numbers` | `numbers-quantity-overview`, `numbers-zero-twenty` |
| `prices` | Precios, euros y céntimos / Prices, euros and cents | `expression` | A1 / B02 | `de/numbers-quantity/prices` | `numbers-quantity-overview`, `numbers-hundreds` |
| `clock-formal` | Hora oficial y horarios / Official time and schedules | `expression` | A1 / B02 | `de/numbers-quantity/clock-formal` | `numbers-quantity-overview`, `numbers-tens` |
| `clock-colloquial` | Hora coloquial y variación regional / Colloquial time and regional variation | `expression` | A2 / B03 | `de/numbers-quantity/clock-colloquial` | `numbers-quantity-overview`, `clock-formal` |
| `ordinals` | Ordinales / Ordinal numbers | `paradigm` | A2 / B03 | `de/numbers-quantity/ordinals` | `numbers-quantity-overview`, `numbers-hundreds`, `adjective-weak` |
| `dates` | Fechas y años / Dates and years | `expression` | A2 / B03 | `de/numbers-quantity/dates` | `numbers-quantity-overview`, `ordinals`, `clock-formal` |
| `measures` | Medidas, peso, volumen y distancia / Measures, weight, volume and distance | `expression` | A2 / B03 | `de/numbers-quantity/measures` | `numbers-quantity-overview`, `prices`, `noun-plural` |
| `decimals-fractions` | Decimales, fracciones y porcentajes / Decimals, fractions and percentages | `rule` | B1 / B05 | `de/numbers-quantity/decimals-fractions` | `numbers-quantity-overview`, `numbers-hundreds`, `measures` |
| `approximate-quantity` | ungefähr, etwa, knapp, gut / Approximate quantities | `rule` | B1 / B05 | `de/numbers-quantity/approximate-quantity` | `numbers-quantity-overview`, `decimals-fractions` |

#### Adjetivos — `adjectives`

Fuentes de partida: R02,R03. 13 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `adjectives-overview` | Definición / Definition | `overview` | A1 / B02 | `de/adjectives/adjectives-overview` | `noun-gender`, `predicate-adjective` |
| `adjective-basic` | Cualidades, tamaño y color / Qualities, size and colour | `rule` | A1 / B02 | `de/adjectives/adjective-basic` | `adjectives-overview`, `predicate-adjective` |
| `adjective-predicative` | Adjetivo predicativo sin terminación / Uninflected predicative adjective | `rule` | A1 / B02 | `de/adjectives/adjective-predicative` | `adjectives-overview`, `adjective-basic` |
| `adjective-weak` | Declinación tras artículo definido / Weak adjective declension | `paradigm` | A2 / B03 | `de/adjectives/adjective-weak` | `adjectives-overview`, `articles-dative`, `adjective-basic` |
| `adjective-mixed` | Declinación tras ein, kein y posesivos / Mixed adjective declension | `paradigm` | A2 / B03 | `de/adjectives/adjective-mixed` | `adjectives-overview`, `adjective-weak`, `possessive-determiners` |
| `adjective-strong` | Declinación sin artículo / Strong adjective declension | `paradigm` | A2 / B03 | `de/adjectives/adjective-strong` | `adjectives-overview`, `adjective-mixed`, `zero-article` |
| `adjective-comparison` | Comparativo y superlativo / Comparative and superlative | `paradigm` | A2 / B03 | `de/adjectives/adjective-comparison` | `adjectives-overview`, `adjective-predicative` |
| `comparative-als-wie` | als y wie en comparaciones / als and wie in comparisons | `rule` | A2 / B03 | `de/adjectives/comparative-als-wie` | `adjectives-overview`, `adjective-comparison` |
| `adjective-irregular` | gut, viel, gern, hoch y nah / Irregular comparison | `paradigm` | A2 / B03 | `de/adjectives/adjective-irregular` | `adjectives-overview`, `adjective-comparison` |
| `adjective-genitive` | Terminaciones en genitivo / Genitive adjective endings | `paradigm` | B1 / B05 | `de/adjectives/adjective-genitive` | `adjectives-overview`, `case-genitive`, `adjective-strong` |
| `adjective-series` | Varios adjetivos y determinación / Multiple adjectives and determination | `rule` | B2 / B06 | `de/adjectives/adjective-series` | `adjectives-overview`, `adjective-genitive` |
| `adjective-complements` | Adjetivos con caso o preposición / Adjective complements | `rule` | B2 / B06 | `de/adjectives/adjective-complements` | `adjectives-overview`, `verb-preposition`, `adjective-predicative` |
| `participle-adjectives` | Participios como adjetivos / Participles as adjectives | `rule` | B2 / B06 | `de/adjectives/participle-adjectives` | `adjectives-overview`, `participle-two`, `adjective-genitive` |

#### Adverbios — `adverbs`

Fuentes de partida: R02,R04. 11 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `adverbs-overview` | Definición / Definition | `overview` | A1 / B02 | `de/adverbs/adverbs-overview` | `basic-sentence` |
| `adverbs-time` | heute, morgen, gestern, jetzt / Time adverbs | `expression` | A1 / B02 | `de/adverbs/adverbs-time` | `adverbs-overview` |
| `adverbs-frequency` | immer, oft, manchmal, nie / Frequency adverbs | `expression` | A1 / B02 | `de/adverbs/adverbs-frequency` | `adverbs-overview`, `adverbs-time` |
| `adverbs-place` | hier, dort, da, draußen / Place adverbs | `expression` | A1 / B02 | `de/adverbs/adverbs-place` | `adverbs-overview` |
| `adverbs-manner` | gern, gut, schnell, langsam / Manner adverbs | `expression` | A1 / B02 | `de/adverbs/adverbs-manner` | `adverbs-overview`, `adjective-predicative` |
| `adverbs-degree` | sehr, zu, ziemlich, genug / Degree adverbs | `rule` | A2 / B03 | `de/adverbs/adverbs-degree` | `adverbs-overview`, `adverbs-manner` |
| `adverbs-direction` | hin, her, hinein, heraus / Directional adverbs | `rule` | A2 / B03 | `de/adverbs/adverbs-direction` | `adverbs-overview`, `adverbs-place`, `prepositions-location` |
| `adverbs-connective` | deshalb, trotzdem, danach, außerdem / Connective adverbs | `rule` | A2 / B04 | `de/adverbs/adverbs-connective` | `adverbs-overview`, `fronting`, `conjunction-coordinating` |
| `adverbs-focus` | nur, auch, sogar, erst, schon / Focus particles and adverbs | `rule` | B1 / B05 | `de/adverbs/adverbs-focus` | `adverbs-overview`, `adverbial-order` |
| `modal-particles` | doch, ja, mal, denn, eben, wohl / Modal particles | `rule` | B2 / B06 | `de/adverbs/modal-particles` | `adverbs-overview`, `sentence-stress`, `yes-no-answers` |
| `stance-adverbs` | vermutlich, offenbar, angeblich / Stance adverbs | `rule` | B2 / B06 | `de/adverbs/stance-adverbs` | `adverbs-overview`, `adverbs-degree`, `modal-particles` |

#### Relaciones y preposiciones — `adpositions`

Fuentes de partida: R02,R03,R07. 12 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `adpositions-overview` | Definición / Definition | `overview` | A1 / B02 | `de/adpositions/adpositions-overview` | `case-accusative` |
| `prepositions-accusative` | durch, für, gegen, ohne, um / Accusative prepositions | `rule` | A1 / B02 | `de/adpositions/prepositions-accusative` | `adpositions-overview`, `articles-accusative` |
| `prepositions-dative` | aus, bei, mit, nach, seit, von, zu, gegenüber / Dative prepositions | `rule` | A2 / B03 | `de/adpositions/prepositions-dative` | `adpositions-overview`, `articles-dative` |
| `prepositions-location` | Lugar y destino: wo y wohin / Location and destination: wo and wohin | `rule` | A2 / B03 | `de/adpositions/prepositions-location` | `adpositions-overview`, `prepositions-dative`, `prepositions-accusative` |
| `prepositions-two-way` | Nueve Wechselpräpositionen / Nine two-way prepositions | `paradigm` | A2 / B03 | `de/adpositions/prepositions-two-way` | `adpositions-overview`, `prepositions-location` |
| `prepositions-motion-contrast` | Movimiento dentro de un lugar frente a destino / Motion within a place versus destination | `rule` | A2 / B03 | `de/adpositions/prepositions-motion-contrast` | `adpositions-overview`, `prepositions-two-way` |
| `prepositions-contractions` | im, ins, am, ans, zum, zur, beim, vom / Preposition–article contractions | `rule` | A2 / B03 | `de/adpositions/prepositions-contractions` | `adpositions-overview`, `prepositions-two-way`, `articles-dative` |
| `prepositions-time` | am, um, im, seit, vor, ab, bis / Time prepositions | `rule` | A2 / B03 | `de/adpositions/prepositions-time` | `adpositions-overview`, `prepositions-contractions`, `clock-formal` |
| `prepositions-origin` | aus, von, nach, zu e in / Origin and destination prepositions | `rule` | A2 / B03 | `de/adpositions/prepositions-origin` | `adpositions-overview`, `prepositions-location`, `reply-origin` |
| `prepositions-genitive` | wegen, während, trotz, statt, innerhalb / Genitive prepositions | `rule` | B1 / B05 | `de/adpositions/prepositions-genitive` | `adpositions-overview`, `case-genitive` |
| `prepositions-postposed` | entlang, gegenüber y otras posiciones / Postpositions and other positions | `rule` | B2 / B06 | `de/adpositions/prepositions-postposed` | `adpositions-overview`, `prepositions-genitive` |
| `prepositions-abstract` | Régimen fijo frente a lectura espacial / Fixed government versus spatial meaning | `rule` | B2 / B06 | `de/adpositions/prepositions-abstract` | `adpositions-overview`, `verb-preposition`, `prepositions-two-way` |

#### Conectores — `conjunctions`

Fuentes de partida: R02,R04. 12 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `conjunctions-overview` | Definición / Definition | `overview` | A1 / B02 | `de/conjunctions/conjunctions-overview` | `verb-second` |
| `conjunction-coordinating` | und, oder, aber, denn, sondern / Coordinating conjunctions | `rule` | A1 / B02 | `de/conjunctions/conjunction-coordinating` | `conjunctions-overview`, `negation-nicht` |
| `conjunction-weil` | weil: causa / weil: reason | `rule` | A2 / B04 | `de/conjunctions/conjunction-weil` | `conjunctions-overview`, `conjunction-coordinating`, `verb-bracket` |
| `conjunction-dass` | dass: contenido / dass: content | `rule` | A2 / B04 | `de/conjunctions/conjunction-dass` | `conjunctions-overview`, `subordinate-verb-final` |
| `conjunction-wenn-als` | wenn frente a als / wenn versus als | `rule` | A2 / B04 | `de/conjunctions/conjunction-wenn-als` | `conjunctions-overview`, `subordinate-verb-final`, `perfect-auxiliary` |
| `conjunction-obwohl` | obwohl y contraste / obwohl and concession | `rule` | B1 / B05 | `de/conjunctions/conjunction-obwohl` | `conjunctions-overview`, `subordinate-verb-final`, `adverbs-connective` |
| `conjunction-ob` | ob: pregunta indirecta / ob: indirect question | `rule` | B1 / B05 | `de/conjunctions/conjunction-ob` | `conjunctions-overview`, `indirect-questions` |
| `conjunction-time` | bevor, nachdem, während, seitdem, bis, sobald / Temporal conjunctions | `rule` | B1 / B05 | `de/conjunctions/conjunction-time` | `conjunctions-overview`, `conjunction-wenn-als`, `pluperfect` |
| `conjunction-purpose` | damit y um ... zu / damit and um ... zu | `rule` | B1 / B05 | `de/conjunctions/conjunction-purpose` | `conjunctions-overview`, `infinitive-zu`, `conjunction-dass` |
| `conjunction-paired` | entweder ... oder, sowohl ... als auch, weder ... noch / Paired conjunctions | `rule` | B1 / B05 | `de/conjunctions/conjunction-paired` | `conjunctions-overview`, `conjunction-coordinating` |
| `conjunction-contrast` | indem, sodass, als ob, insofern / Manner, result and comparison connectors | `rule` | B2 / B06 | `de/conjunctions/conjunction-contrast` | `conjunctions-overview`, `conjunction-purpose`, `conditional-hypothetical` |
| `conjunction-advanced` | zumal, sofern, falls, wenngleich, wohingegen / Advanced connectors | `rule` | C1 / B08 | `de/conjunctions/conjunction-advanced` | `conjunctions-overview`, `conjunction-contrast` |

#### Interjecciones y cortesía — `interjections`

Fuentes de partida: R05,R06. 7 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `interjections-overview` | Definición / Definition | `overview` | A1 / B01 | `de/interjections/interjections-overview` | `hello` |
| `thanks` | Danke, bitte y respuestas / Thanks and responses | `expression` | A1 / B01 | `de/interjections/thanks` | `interjections-overview` |
| `apology` | Entschuldigung, tut mir leid / Apologies | `expression` | A1 / B01 | `de/interjections/apology` | `interjections-overview` |
| `reactions-basic` | Ach!, Oh!, Aha!, Na ja! / Basic reactions | `expression` | A1 / B01 | `de/interjections/reactions-basic` | `interjections-overview` |
| `congratulations` | Alles Gute! y felicitaciones / Good wishes and congratulations | `expression` | A2 / B03 | `de/interjections/congratulations` | `interjections-overview`, `thanks` |
| `conversation-markers` | Also, tja, na, ach so / Conversation markers | `expression` | B1 / B05 | `de/interjections/conversation-markers` | `interjections-overview`, `reactions-basic`, `adverbs-connective` |
| `interjection-register` | Reacciones y registro contextual / Reactions and contextual register | `rule` | B2 / B06 | `de/interjections/interjection-register` | `interjections-overview`, `conversation-markers`, `modal-particles` |

#### Tiempo, aspecto y modo — `tense-aspect-mood`

Fuentes de partida: R02,R04,R07. 18 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `tense-aspect-mood-overview` | Definición / Definition | `overview` | A1 / B02 | `de/tense-aspect-mood/tense-aspect-mood-overview` | `verb-present-regular` |
| `present-uses` | Präsens: presente, hábito y futuro contextual / Present, habit and contextual future | `rule` | A1 / B02 | `de/tense-aspect-mood/present-uses` | `tense-aspect-mood-overview`, `adverbs-time` |
| `imperative` | Imperativo: du, ihr, Sie / Imperative: du, ihr, Sie | `paradigm` | A1 / B02 | `de/tense-aspect-mood/imperative` | `tense-aspect-mood-overview`, `verb-first`, `verb-present-stem-change` |
| `participle-two` | Partizip II: débiles, fuertes y mixtos / Past participle: weak, strong and mixed | `paradigm` | A2 / B04 | `de/tense-aspect-mood/participle-two` | `tense-aspect-mood-overview`, `inseparable-verbs`, `separable-verbs` |
| `perfect-auxiliary` | Perfekt con haben o sein / Perfect with haben or sein | `rule` | A2 / B04 | `de/tense-aspect-mood/perfect-auxiliary` | `tense-aspect-mood-overview`, `participle-two`, `sein-present`, `haben-present`, `verb-bracket` |
| `perfect-usage` | Perfekt frente a pasado narrativo / Perfect and narrative past | `rule` | A2 / B04 | `de/tense-aspect-mood/perfect-usage` | `tense-aspect-mood-overview`, `perfect-auxiliary`, `preterite-basic` |
| `preterite-basic` | Präteritum de sein, haben y modales / Preterite of sein, haben and modals | `paradigm` | A2 / B04 | `de/tense-aspect-mood/preterite-basic` | `tense-aspect-mood-overview`, `modal-verbs`, `sein-present`, `haben-present` |
| `preterite-weak-strong` | Präteritum débil, fuerte y mixto / Weak, strong and mixed preterite | `paradigm` | B1 / B05 | `de/tense-aspect-mood/preterite-weak-strong` | `tense-aspect-mood-overview`, `preterite-basic`, `participle-two` |
| `future-one` | Futur I y presente con futuro / Futur I and present with future meaning | `rule` | A2 / B04 | `de/tense-aspect-mood/future-one` | `tense-aspect-mood-overview`, `werden`, `verb-bracket`, `present-uses` |
| `pluperfect` | Plusquamperfekt / Pluperfect | `rule` | B1 / B05 | `de/tense-aspect-mood/pluperfect` | `tense-aspect-mood-overview`, `perfect-auxiliary`, `preterite-basic` |
| `aspect-lexical` | Duración, repetición y completitud / Duration, iteration and completion | `rule` | B1 / B05 | `de/tense-aspect-mood/aspect-lexical` | `tense-aspect-mood-overview`, `perfect-usage`, `adverbs-frequency`, `prepositions-time` |
| `konjunktiv-two-politeness` | Konjunktiv II de cortesía / Polite subjunctive II | `paradigm` | A2 / B04 | `de/tense-aspect-mood/konjunktiv-two-politeness` | `tense-aspect-mood-overview`, `moechten`, `preterite-basic` |
| `conditional-hypothetical` | Konjunktiv II hipotético y würde / Hypothetical subjunctive II and würde | `rule` | B1 / B05 | `de/tense-aspect-mood/conditional-hypothetical` | `tense-aspect-mood-overview`, `konjunktiv-two-politeness`, `conjunction-wenn-als` |
| `konjunktiv-two-past` | Irrealidad pasada / Past counterfactuals | `rule` | B2 / B06 | `de/tense-aspect-mood/konjunktiv-two-past` | `tense-aspect-mood-overview`, `conditional-hypothetical`, `pluperfect` |
| `modal-perfect` | Perfecto modal y Ersatzinfinitiv / Modal perfect and substitute infinitive | `rule` | B2 / B06 | `de/tense-aspect-mood/modal-perfect` | `tense-aspect-mood-overview`, `perfect-auxiliary`, `modal-verbs` |
| `konjunktiv-one` | Konjunktiv I y discurso referido / Subjunctive I and reported speech | `paradigm` | B2 / B06 | `de/tense-aspect-mood/konjunktiv-one` | `tense-aspect-mood-overview`, `preterite-weak-strong`, `conjunction-dass` |
| `future-two` | Futur II: anterioridad y conjetura / Futur II: anteriority and conjecture | `rule` | B2 / B06 | `de/tense-aspect-mood/future-two` | `tense-aspect-mood-overview`, `future-one`, `perfect-auxiliary` |
| `modal-epistemic` | Modales de conjetura y atribución / Epistemic and reportative modals | `rule` | C1 / B08 | `de/tense-aspect-mood/modal-epistemic` | `tense-aspect-mood-overview`, `future-two`, `modal-perfect`, `konjunktiv-one` |

#### Formación de palabras — `word-formation`

Fuentes de partida: R01,R02,R10. 10 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `word-formation-overview` | Definición / Definition | `overview` | A2 / B03 | `de/word-formation/word-formation-overview` | `noun-gender`, `noun-plural` |
| `compound-nouns` | Compuestos nominales y núcleo derecho / Noun compounds and right-hand head | `rule` | A2 / B03 | `de/word-formation/compound-nouns` | `word-formation-overview` |
| `compound-linking` | Elementos de enlace: -s-, -n-, -en- / Linking elements | `rule` | B1 / B05 | `de/word-formation/compound-linking` | `word-formation-overview`, `compound-nouns` |
| `noun-suffixes` | Sufijos -ung, -heit, -keit, -chen y otros / Noun suffixes | `rule` | A2 / B03 | `de/word-formation/noun-suffixes` | `word-formation-overview`, `noun-gender-patterns` |
| `adjective-formation` | Sufijos -ig, -lich, -bar, -los / Adjective formation | `rule` | B1 / B05 | `de/word-formation/adjective-formation` | `word-formation-overview`, `adjective-basic`, `noun-suffixes` |
| `verb-formation` | Prefijos, derivación y significado / Verb formation | `rule` | B1 / B05 | `de/word-formation/verb-formation` | `word-formation-overview`, `inseparable-verbs`, `separable-verbs` |
| `nominalized-infinitive` | Infinitivos sustantivados / Nominalized infinitives | `rule` | B1 / B05 | `de/word-formation/nominalized-infinitive` | `word-formation-overview`, `zero-article`, `capitalization` |
| `nominalized-adjective` | Adjetivos y participios sustantivados / Nominalized adjectives and participles | `rule` | B2 / B06 | `de/word-formation/nominalized-adjective` | `word-formation-overview`, `adjective-genitive`, `nominalized-infinitive` |
| `abbreviations` | Siglas, abreviaturas y género / Acronyms, abbreviations and gender | `rule` | B2 / B07 | `de/word-formation/abbreviations` | `word-formation-overview`, `compound-nouns` |
| `loanwords` | Préstamos, flexión y pronunciación / Loanwords, inflection and pronunciation | `rule` | C1 / B08 | `de/word-formation/loanwords` | `word-formation-overview`, `regional-pronunciation`, `noun-plural` |

#### Vocabulario temático — `thematic-vocabulary`

Fuentes de partida: R05,R06,R07. 26 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `thematic-vocabulary-overview` | Definición / Definition | `overview` | A1 / B01 | `de/thematic-vocabulary/thematic-vocabulary-overview` | `person` |
| `vocab-identity` | Identidad, países, idiomas y nacionalidades / Identity, countries, languages and nationalities | `expression` | A1 / B01 | `de/thematic-vocabulary/vocab-identity` | `thematic-vocabulary-overview`, `give-residence`, `reply-origin` |
| `vocab-family` | Familia y relaciones / Family and relationships | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-family` | `thematic-vocabulary-overview`, `possessive-determiners`, `noun-plural` |
| `vocab-food` | Alimentos y bebidas / Food and drink | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-food` | `thematic-vocabulary-overview`, `essen`, `trinken`, `articles-accusative` |
| `vocab-home` | Casa y objetos / Home and objects | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-home` | `thematic-vocabulary-overview`, `noun-plural` |
| `vocab-people` | Personas, profesiones y rasgos / People, professions and traits | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-people` | `thematic-vocabulary-overview`, `person`, `adjective-basic` |
| `vocab-routine` | Rutina y actividades / Routine and activities | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-routine` | `thematic-vocabulary-overview`, `separable-verbs`, `adverbs-frequency` |
| `vocab-days-months` | Días, meses y estaciones / Days, months and seasons | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-days-months` | `thematic-vocabulary-overview`, `clock-formal` |
| `vocab-city` | Ciudad y lugares / City and places | `expression` | A1 / B02 | `de/thematic-vocabulary/vocab-city` | `thematic-vocabulary-overview`, `noun-plural`, `adverbs-place` |
| `vocab-transport` | Transporte y viajes / Transport and travel | `expression` | A2 / B03 | `de/thematic-vocabulary/vocab-transport` | `thematic-vocabulary-overview`, `prepositions-origin`, `vocab-city` |
| `vocab-clothes` | Ropa, colores y tallas / Clothes, colours and sizes | `expression` | A2 / B03 | `de/thematic-vocabulary/vocab-clothes` | `thematic-vocabulary-overview`, `adjective-mixed`, `prices` |
| `vocab-weather` | Clima y naturaleza / Weather and nature | `expression` | A2 / B03 | `de/thematic-vocabulary/vocab-weather` | `thematic-vocabulary-overview`, `adjective-predicative` |
| `vocab-health` | Cuerpo, síntomas y salud / Body, symptoms and health | `expression` | A2 / B03 | `de/thematic-vocabulary/vocab-health` | `thematic-vocabulary-overview`, `case-dative`, `noun-plural` |
| `vocab-work` | Trabajo, horarios y tareas / Work, schedules and tasks | `expression` | A2 / B04 | `de/thematic-vocabulary/vocab-work` | `thematic-vocabulary-overview`, `prepositions-time`, `modal-verbs` |
| `vocab-study` | Estudios, escuela y aprendizaje / Study, school and learning | `expression` | A2 / B04 | `de/thematic-vocabulary/vocab-study` | `thematic-vocabulary-overview`, `vocab-work`, `perfect-auxiliary` |
| `vocab-leisure` | Ocio, deporte y cultura / Leisure, sport and culture | `expression` | A2 / B04 | `de/thematic-vocabulary/vocab-leisure` | `thematic-vocabulary-overview`, `moegen`, `adverbs-manner` |
| `vocab-services` | Servicios, trámites y dinero / Services, administration and money | `expression` | B1 / B05 | `de/thematic-vocabulary/vocab-services` | `thematic-vocabulary-overview`, `vocab-city`, `prices` |
| `vocab-digital` | Tecnología, internet y comunicación / Technology, internet and communication | `expression` | B1 / B05 | `de/thematic-vocabulary/vocab-digital` | `thematic-vocabulary-overview`, `vocab-work` |
| `vocab-emotions` | Emociones y relaciones sociales / Emotions and social relationships | `expression` | B1 / B05 | `de/thematic-vocabulary/vocab-emotions` | `thematic-vocabulary-overview`, `adjective-comparison`, `verb-reflexive` |
| `vocab-environment` | Medio ambiente y energía / Environment and energy | `expression` | B2 / B06 | `de/thematic-vocabulary/vocab-environment` | `thematic-vocabulary-overview`, `vocab-weather`, `compound-nouns` |
| `vocab-society` | Sociedad, instituciones y noticias / Society, institutions and news | `expression` | B2 / B07 | `de/thematic-vocabulary/vocab-society` | `thematic-vocabulary-overview`, `vocab-services`, `konjunktiv-one` |
| `vocab-economy` | Economía y consumo / Economy and consumption | `expression` | B2 / B07 | `de/thematic-vocabulary/vocab-economy` | `thematic-vocabulary-overview`, `decimals-fractions`, `vocab-work` |
| `vocab-academic` | Investigación, estudios superiores y evidencia / Research, higher education and evidence | `expression` | C1 / B08 | `de/thematic-vocabulary/vocab-academic` | `thematic-vocabulary-overview`, `vocab-study`, `vocab-society` |
| `vocab-abstract` | Valores, ética y argumentación / Values, ethics and argument | `expression` | C1 / B08 | `de/thematic-vocabulary/vocab-abstract` | `thematic-vocabulary-overview`, `vocab-society`, `stance-adverbs` |
| `vocab-idioms` | Locuciones y colocaciones idiomáticas / Idioms and collocations | `expression` | C2 / B09 | `de/thematic-vocabulary/vocab-idioms` | `thematic-vocabulary-overview`, `funktionsverbgefuege`, `modal-particles` |
| `vocab-regional` | Léxico estándar de Alemania, Austria y Suiza / Standard vocabulary across Germany, Austria and Switzerland | `expression` | C1 / B08 | `de/thematic-vocabulary/vocab-regional` | `thematic-vocabulary-overview`, `regional-pronunciation`, `vocab-food` |

#### Expresiones cotidianas — `daily-expressions`

Fuentes de partida: R05,R06. 24 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `daily-expressions-overview` | Definición / Definition | `overview` | A1 / B01 | `de/daily-expressions/daily-expressions-overview` | `greet-and-ask-wellbeing` |
| `ask-repeat` | Pedir repetición y aclaración / Asking for repetition and clarification | `expression` | A1 / B01 | `de/daily-expressions/ask-repeat` | `daily-expressions-overview`, `thanks`, `apology` |
| `ask-help` | Pedir ayuda / Asking for help | `expression` | A1 / B02 | `de/daily-expressions/ask-help` | `daily-expressions-overview`, `modal-verbs` |
| `order-food` | Pedir comida y bebida / Ordering food and drinks | `expression` | A1 / B02 | `de/daily-expressions/order-food` | `daily-expressions-overview`, `vocab-food`, `moechten` |
| `buy-pay` | Comprar, preguntar precio y pagar / Shopping, prices and paying | `expression` | A1 / B02 | `de/daily-expressions/buy-pay` | `daily-expressions-overview`, `prices`, `moechten` |
| `ask-time` | Preguntar la hora y horarios / Asking the time and schedules | `expression` | A1 / B02 | `de/daily-expressions/ask-time` | `daily-expressions-overview`, `clock-formal`, `wh-questions` |
| `preferences` | Expresar preferencias: mögen y gern / Expressing preferences with mögen and gern | `expression` | A1 / B02 | `de/daily-expressions/preferences` | `daily-expressions-overview`, `moegen`, `adverbs-manner` |
| `weather-expressions` | Hablar del tiempo atmosférico / Talking about the weather | `expression` | A2 / B03 | `de/daily-expressions/weather-expressions` | `daily-expressions-overview`, `vocab-weather`, `third-person-neuter` |
| `ask-directions` | Pedir y dar direcciones / Asking and giving directions | `expression` | A2 / B03 | `de/daily-expressions/ask-directions` | `daily-expressions-overview`, `vocab-city`, `prepositions-two-way`, `imperative` |
| `appointments` | Concertar y cambiar citas / Making and changing appointments | `expression` | A2 / B03 | `de/daily-expressions/appointments` | `daily-expressions-overview`, `dates`, `modal-verbs` |
| `health-visit` | Explicar síntomas y pedir atención / Describing symptoms and asking for care | `expression` | A2 / B03 | `de/daily-expressions/health-visit` | `daily-expressions-overview`, `vocab-health`, `verb-dative` |
| `invitations` | Invitar, aceptar y rechazar / Inviting, accepting and declining | `expression` | A2 / B04 | `de/daily-expressions/invitations` | `daily-expressions-overview`, `konjunktiv-two-politeness`, `appointments` |
| `travel-problems` | Incidencias en viajes y alojamiento / Travel and accommodation problems | `expression` | A2 / B04 | `de/daily-expressions/travel-problems` | `daily-expressions-overview`, `vocab-transport`, `perfect-auxiliary` |
| `work-expressions` | Interacciones laborales cotidianas / Everyday workplace interaction | `expression` | A2 / B04 | `de/daily-expressions/work-expressions` | `daily-expressions-overview`, `vocab-work`, `konjunktiv-two-politeness` |
| `opinions` | Dar opinión y justificar / Giving and justifying opinions | `expression` | B1 / B05 | `de/daily-expressions/opinions` | `daily-expressions-overview`, `conjunction-weil`, `conjunction-dass` |
| `complaint` | Reclamar y negociar una solución / Complaining and negotiating a solution | `expression` | B1 / B05 | `de/daily-expressions/complaint` | `daily-expressions-overview`, `conditional-hypothetical`, `vocab-services` |
| `formal-email` | Correo formal y fórmulas de cierre / Formal email and closing formulas | `expression` | B1 / B05 | `de/daily-expressions/formal-email` | `daily-expressions-overview`, `pronoun-sie-contrast`, `infinitive-zu` |
| `phone-call` | Llamadas y mensajes de voz / Calls and voice messages | `expression` | B1 / B05 | `de/daily-expressions/phone-call` | `daily-expressions-overview`, `indirect-questions`, `appointments` |
| `mediation-basic` | Transmitir información práctica a otra persona / Relaying practical information | `expression` | B1 / B05 | `de/daily-expressions/mediation-basic` | `daily-expressions-overview`, `indirect-questions`, `conjunction-dass` |
| `argumentation` | Acordar, disentir, matizar y conceder / Agreeing, disagreeing, hedging and conceding | `expression` | B2 / B07 | `de/daily-expressions/argumentation` | `daily-expressions-overview`, `opinions`, `conjunction-obwohl`, `stance-adverbs` |
| `presentation-expressions` | Presentar, enlazar ideas y cerrar / Presenting, linking ideas and concluding | `expression` | B2 / B07 | `de/daily-expressions/presentation-expressions` | `daily-expressions-overview`, `argumentation`, `adverbs-connective` |
| `formal-negotiation` | Negociación formal y registro profesional / Formal negotiation and professional register | `expression` | C1 / B08 | `de/daily-expressions/formal-negotiation` | `daily-expressions-overview`, `argumentation`, `formal-email` |
| `mediation-complex` | Reformular y mediar entre perspectivas / Reformulating and mediating perspectives | `expression` | C1 / B08 | `de/daily-expressions/mediation-complex` | `daily-expressions-overview`, `mediation-basic`, `presentation-expressions` |
| `register-switch` | Cambiar registro y reformular con precisión / Register switching and precise reformulation | `expression` | C2 / B09 | `de/daily-expressions/register-switch` | `daily-expressions-overview`, `formal-negotiation`, `mediation-complex` |

#### Conversaciones y textos — `dialogues`

Fuentes de partida: R05,R06. 20 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `dialogues-overview` | Definición / Definition | `overview` | A1 / B01 | `de/dialogues/dialogues-overview` | `give-name`, `give-age`, `give-residence` |
| `dialogue-introduction` | Presentación completa / Complete introduction | `dialogue` | A1 / B01 | `de/dialogues/dialogue-introduction` | `dialogues-overview`, `reply-wellbeing`, `give-name`, `give-age`, `give-residence` |
| `dialogue-cafe` | En una cafetería / At a café | `dialogue` | A1 / B02 | `de/dialogues/dialogue-cafe` | `dialogues-overview`, `order-food`, `buy-pay` |
| `dialogue-family` | Presentar a la familia / Introducing family | `dialogue` | A1 / B02 | `de/dialogues/dialogue-family` | `dialogues-overview`, `vocab-family`, `preferences` |
| `dialogue-directions` | Llegar a un lugar / Getting somewhere | `dialogue` | A2 / B03 | `de/dialogues/dialogue-directions` | `dialogues-overview`, `ask-directions`, `ask-time` |
| `dialogue-doctor` | Consulta médica simulada / Simulated medical visit | `dialogue` | A2 / B03 | `de/dialogues/dialogue-doctor` | `dialogues-overview`, `health-visit`, `appointments` |
| `dialogue-trip` | Contar un viaje y solucionar un problema / Recounting a trip and solving a problem | `dialogue` | A2 / B04 | `de/dialogues/dialogue-trip` | `dialogues-overview`, `travel-problems`, `perfect-usage` |
| `dialogue-work` | Coordinar una tarea / Coordinating a task | `dialogue` | A2 / B04 | `de/dialogues/dialogue-work` | `dialogues-overview`, `work-expressions`, `invitations` |
| `text-a1-notice` | Aviso breve y horario / Short notice and schedule | `dialogue` | A1 / B02 | `de/dialogues/text-a1-notice` | `dialogues-overview`, `ask-time`, `clock-formal` |
| `text-a2-message` | Mensaje personal y respuesta / Personal message and reply | `dialogue` | A2 / B04 | `de/dialogues/text-a2-message` | `dialogues-overview`, `invitations`, `perfect-auxiliary` |
| `dialogue-b1-complaint` | Reclamación de servicio / Service complaint | `dialogue` | B1 / B05 | `de/dialogues/dialogue-b1-complaint` | `dialogues-overview`, `complaint`, `phone-call` |
| `text-b1-narrative` | Relato y cronología / Narrative and chronology | `dialogue` | B1 / B05 | `de/dialogues/text-b1-narrative` | `dialogues-overview`, `preterite-weak-strong`, `conjunction-time` |
| `text-b1-email` | Correo para un trámite / Administrative email | `dialogue` | B1 / B05 | `de/dialogues/text-b1-email` | `dialogues-overview`, `formal-email`, `vocab-services` |
| `dialogue-b2-debate` | Debate y contraargumentos / Debate and counterarguments | `dialogue` | B2 / B07 | `de/dialogues/dialogue-b2-debate` | `dialogues-overview`, `argumentation`, `vocab-society` |
| `text-b2-news` | Noticia original y resumen / Original news-style text and summary | `dialogue` | B2 / B07 | `de/dialogues/text-b2-news` | `dialogues-overview`, `konjunktiv-one`, `vocab-society` |
| `text-b2-report` | Informe breve con datos / Short report with data | `dialogue` | B2 / B07 | `de/dialogues/text-b2-report` | `dialogues-overview`, `vocab-economy`, `presentation-expressions`, `passive-process` |
| `dialogue-c1-seminar` | Seminario y mediación / Seminar and mediation | `dialogue` | C1 / B08 | `de/dialogues/dialogue-c1-seminar` | `dialogues-overview`, `mediation-complex`, `vocab-academic` |
| `text-c1-academic` | Texto académico y síntesis / Academic text and synthesis | `dialogue` | C1 / B08 | `de/dialogues/text-c1-academic` | `dialogues-overview`, `nominal-style`, `vocab-academic` |
| `dialogue-c2-nuance` | Negociación de matices e implicaturas / Negotiating nuances and implicatures | `dialogue` | C2 / B09 | `de/dialogues/dialogue-c2-nuance` | `dialogues-overview`, `register-switch`, `pragmatic-implicature` |
| `text-c2-style` | Comparar textos de registros distintos / Comparing texts in different registers | `dialogue` | C2 / B09 | `de/dialogues/text-c2-style` | `dialogues-overview`, `register-switch`, `advanced-style` |

#### Construcciones avanzadas — `advanced-constructions`

Fuentes de partida: R02,R04,R07. 19 fichas, incluidas ampliaciones.

| ID de ficha | Título ES / EN | Tipo | Nivel / bloque | Concepto | Prerrequisitos de ficha |
|---|---|---|---|---|---|
| `advanced-constructions-overview` | Definición / Definition | `overview` | B1 / B05 | `de/advanced-constructions/advanced-constructions-overview` | `subordinate-verb-final`, `case-dative` |
| `relative-clauses` | Oraciones relativas y caso del relativo / Relative clauses and relative pronoun case | `rule` | B1 / B05 | `de/advanced-constructions/relative-clauses` | `advanced-constructions-overview`, `relative-pronouns`, `subordinate-verb-final` |
| `relative-preposition` | Relativas con preposición / Relative clauses with prepositions | `rule` | B1 / B05 | `de/advanced-constructions/relative-preposition` | `advanced-constructions-overview`, `relative-clauses`, `verb-preposition` |
| `passive-process` | Pasiva de proceso: werden + Partizip II / Process passive | `rule` | B1 / B05 | `de/advanced-constructions/passive-process` | `advanced-constructions-overview`, `werden`, `participle-two`, `case-accusative` |
| `passive-state` | Pasiva de estado: sein + Partizip II / State passive | `rule` | B2 / B06 | `de/advanced-constructions/passive-state` | `advanced-constructions-overview`, `passive-process`, `sein-present` |
| `passive-impersonal` | Pasiva impersonal y límites de pasivización / Impersonal passive and passivization limits | `rule` | B2 / B06 | `de/advanced-constructions/passive-impersonal` | `advanced-constructions-overview`, `passive-process`, `verb-dative` |
| `passive-alternatives` | sich lassen, sein + zu, bekommen-Passiv / Passive alternatives | `rule` | B2 / B06 | `de/advanced-constructions/passive-alternatives` | `advanced-constructions-overview`, `passive-state`, `lassen`, `infinitive-zu` |
| `conditional-clauses` | Condiciones reales e irreales / Real and unreal conditional clauses | `rule` | B1 / B05 | `de/advanced-constructions/conditional-clauses` | `advanced-constructions-overview`, `conditional-hypothetical`, `conjunction-wenn-als` |
| `infinitive-purpose` | Finalidad, sustitución y ausencia: um, statt, ohne zu / Purpose, substitution and absence infinitives | `rule` | B1 / B05 | `de/advanced-constructions/infinitive-purpose` | `advanced-constructions-overview`, `conjunction-purpose`, `infinitive-zu` |
| `reported-speech` | Discurso referido y cambios de perspectiva / Reported speech and perspective shifts | `rule` | B2 / B06 | `de/advanced-constructions/reported-speech` | `advanced-constructions-overview`, `konjunktiv-one`, `conditional-hypothetical` |
| `participial-attributes` | Atributos participiales ampliados / Extended participial attributes | `rule` | B2 / B06 | `de/advanced-constructions/participial-attributes` | `advanced-constructions-overview`, `participle-adjectives`, `relative-clauses` |
| `relative-free` | Relativas libres y referencias con was, wo / Free relatives and was/wo references | `rule` | B2 / B06 | `de/advanced-constructions/relative-free` | `advanced-constructions-overview`, `relative-preposition`, `pronominal-adverbs` |
| `nominal-style` | Estilo nominal y verbal / Nominal and verbal style | `rule` | B2 / B06 | `de/advanced-constructions/nominal-style` | `advanced-constructions-overview`, `nominalized-infinitive`, `passive-process`, `conjunction-purpose` |
| `text-cohesion` | Cohesión: anáfora, referencia y conectores / Cohesion: anaphora, reference and connectors | `rule` | B2 / B07 | `de/advanced-constructions/text-cohesion` | `advanced-constructions-overview`, `information-structure`, `conjunction-contrast` |
| `complex-clause-combining` | Combinación y jerarquía de cláusulas / Complex clause combining | `rule` | C1 / B08 | `de/advanced-constructions/complex-clause-combining` | `advanced-constructions-overview`, `verb-cluster-order`, `relative-free`, `text-cohesion` |
| `hedging-evidentiality` | Atenuación, certeza y fuente de información / Hedging, certainty and source attribution | `rule` | C1 / B08 | `de/advanced-constructions/hedging-evidentiality` | `advanced-constructions-overview`, `reported-speech`, `modal-epistemic` |
| `academic-register` | Registro académico y reformulación / Academic register and reformulation | `rule` | C1 / B08 | `de/advanced-constructions/academic-register` | `advanced-constructions-overview`, `nominal-style`, `complex-clause-combining` |
| `pragmatic-implicature` | Implicaturas, ironía y cortesía / Implicature, irony and politeness | `rule` | C2 / B09 | `de/advanced-constructions/pragmatic-implicature` | `advanced-constructions-overview`, `modal-particles`, `hedging-evidentiality` |
| `advanced-style` | Estilo, ambigüedad, ritmo y precisión / Style, ambiguity, rhythm and precision | `rule` | C2 / B09 | `de/advanced-constructions/advanced-style` | `advanced-constructions-overview`, `academic-register`, `text-cohesion`, `pragmatic-implicature` |

### 2.3 Vocabulario: alcance verificable por familia

Las 25 fichas `vocab-*` son colecciones de consulta contextualizadas, no un diccionario de una sola palabra ni una licencia para volcar listas externas. Cada colección tendrá como mínimo 12 unidades léxicas distintas con formas de citación, ejemplos y localizaciones, más combinaciones suficientes para sus tareas. El mínimo es una decisión de tamaño inicial de lote, no un umbral oficial de dominio. La expansión de léxico por auditoría será explícita y podrá añadir fichas de lemas, siempre preservando los IDs anteriores. Para el vocabulario A1–B1, cotejar con las listas de examen autorizadas; no afirmar cobertura sin inventario. En B2–C2 ampliar por frecuencia, colocación, género textual y necesidad comunicativa, no por una lista universal inexistente.

| Ficha | Semillas originales para desarrollo (no inventario oficial ni expresiones revisadas) |
|---|---|
| `vocab-identity` | Name, Vorname, Nachname, Adresse, Land, Stadt, Sprache, Deutsch, Spanisch, Englisch, Herkunft, Nationalität |
| `vocab-family` | Familie, Mutter, Vater, Eltern, Schwester, Bruder, Kind, Sohn, Tochter, Großeltern, Partner, Freundin |
| `vocab-food` | Brot, Wasser, Tee, Kaffee, Milch, Apfel, Reis, Gemüse, Obst, Käse, Suppe, Rechnung |
| `vocab-home` | Wohnung, Haus, Zimmer, Küche, Bad, Tisch, Stuhl, Bett, Tür, Fenster, Schlüssel, Schrank |
| `vocab-people` | Mensch, Frau, Mann, Kind, Ärztin, Lehrer, Studentin, Nachbar, freundlich, müde, groß, klein |
| `vocab-routine` | aufstehen, frühstücken, arbeiten, lernen, einkaufen, kochen, schlafen, aufräumen, anrufen, duschen, lesen, fernsehen |
| `vocab-days-months` | Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag, Januar, April, Sommer, Herbst, Winter; completar los doce meses y cuatro estaciones. |
| `vocab-city` | Bahnhof, Straße, Platz, Schule, Apotheke, Supermarkt, Bank, Post, Park, Bibliothek, Museum, Haltestelle |
| `vocab-transport` | Zug, Bus, Fahrrad, Auto, Flugzeug, Ticket, Fahrkarte, Gleis, Anschluss, Verspätung, Abfahrt, Ankunft |
| `vocab-clothes` | Hose, Hemd, Kleid, Jacke, Schuh, Pullover, Mantel, Rock, Größe, Farbe, anprobieren, passen |
| `vocab-weather` | Sonne, Regen, Schnee, Wind, Wolke, Temperatur, warm, kalt, nass, trocken, Wald, See |
| `vocab-health` | Kopf, Bauch, Hals, Hand, Bein, Rücken, Fieber, Husten, Schmerz, Termin, Praxis, Rezept |
| `vocab-work` | Beruf, Stelle, Aufgabe, Besprechung, Kollege, Chefin, Schicht, Pause, Vertrag, Bewerbung, Gehalt, erledigen |
| `vocab-study` | Unterricht, Kurs, Prüfung, Hausaufgabe, Heft, Aufgabe, Lösung, Semester, Abschluss, Vorlesung, erklären, bestehen |
| `vocab-leisure` | Freizeit, Sport, Musik, Kino, Konzert, Ausflug, Verein, Hobby, schwimmen, wandern, spielen, teilnehmen |
| `vocab-services` | Antrag, Formular, Ausweis, Anmeldung, Gebühr, Konto, Überweisung, Quittung, Frist, Beratung, Schalter, zuständig |
| `vocab-digital` | Datei, Nachricht, Passwort, Gerät, Bildschirm, Verbindung, Netzwerk, Anhang, herunterladen, speichern, löschen, Einstellungen |
| `vocab-emotions` | Freude, Angst, Sorge, Ärger, Hoffnung, Vertrauen, überrascht, enttäuscht, zufrieden, erleichtert, sich freuen, sich ärgern |
| `vocab-environment` | Klima, Umwelt, Energie, Strom, Abfall, Ressource, Verkehr, Emission, Verbrauch, nachhaltig, schützen, reduzieren |
| `vocab-society` | Gesellschaft, Gemeinde, Behörde, Wahl, Gesetz, Öffentlichkeit, Presse, Meldung, Verantwortung, Maßnahme, Debatte, Beteiligung |
| `vocab-economy` | Preis, Einkommen, Angebot, Nachfrage, Umsatz, Gewinn, Verlust, Ausgaben, Haushalt, Investition, Wachstum, Inflation |
| `vocab-academic` | Forschung, Fragestellung, Hypothese, Methode, Stichprobe, Befund, Nachweis, Quelle, Fachliteratur, Schlussfolgerung, Einschränkung, Auswertung |
| `vocab-abstract` | Gerechtigkeit, Freiheit, Würde, Gleichheit, Verantwortung, Voraussetzung, Widerspruch, Abwägung, Überzeugung, Grundsatz, Auslegung, Konsequenz |
| `vocab-idioms` | ins Gewicht fallen, auf den Punkt bringen, den Faden verlieren, zu kurz greifen, unter die Lupe nehmen, in Kauf nehmen, auf dem Spiel stehen, etwas in Frage stellen, den Ausschlag geben, auf der Hand liegen, über den Tellerrand schauen, auf etwas hinauslaufen |
| `vocab-regional` | Jänner, Marille, Velo, Spital, Paradeiser, Erdäpfel, Rahm, Sackerl, Grüezi, Grüß Gott, Semmel, Brötchen; distribución y registros por comprobar. |

La selección definitiva verificará género, plural, acepción, valencia y variante, incluirá palabras de función y verbos de alta utilidad que no aparecen en una lista temática de nombres, y separará locuciones de palabras simples. Las semillas son una base editable; cada ampliación se registra y se mide por unidad/acepción, no por número de tokens ni de formas flexionadas.

## 3. Mapeo de las 25 intenciones comunes y trazabilidad

Cada fila representa un archivo de origen (los nombres se muestran normalizados). Las claves del currículo se conservan exactamente, aunque el ID de la ficha alemana difiera. La relación describe correspondencia funcional, no grado de avance. En este SDD todas son propuestas; `mappings.json` solo incluirá las entradas cuyos `cardIds` existan en la entrega. Las notas de mapeo no se utilizan para ocultar una carencia de contenido.

| Archivo del ZIP / intención | `conceptId` | `relation` | Fichas iniciales | Realización y observaciones |
|---|---|---|---|---|
| 1.1 Hola, ¿cómo estás? | `hello-world/greet-and-ask-wellbeing` | direct | `greet-and-ask-wellbeing` | `Hallo! Wie geht es dir?` / `Guten Tag! Wie geht es Ihnen?`; dativo anticipado. |
| 1.2 Bien gracias, ¿y tú? | `hello-world/reply-wellbeing` | direct | `reply-wellbeing` | `Gut, danke. Und dir?` / `Und Ihnen?`; elipsis. |
| 1.3 ¿Cuál es tu nombre? | `hello-world/ask-name` | direct | `ask-name` | `Wie heißt du?` / `Wie heißen Sie?` |
| 1.4 Mi nombre es Andrés | `hello-world/give-name` | direct | `give-name` | `Ich heiße Andrés.` / `Mein Name ist Andrés.` |
| 1.5 ¿Cuántos años tienes? | `hello-world/ask-age` | direct | `ask-age` | `Wie alt bist du?` / `Wie alt sind Sie?` |
| 1.6 Tengo 22 años | `hello-world/give-age` | direct | `give-age` | `Ich bin 22 Jahre alt.`; edad con sein, no haben. |
| 1.7 ¿Dónde vives? | `hello-world/ask-residence` | direct | `ask-residence` | `Wo wohnst du?` / `Wo wohnen Sie?` |
| 1.8 Vivo en México | `hello-world/give-residence` | direct | `give-residence` | `Ich wohne in Mexiko.`; distinguir ciudad/país cuando proceda. |
| 2.1 Yo (I) | `pronouns/first-person-singular` | direct | `first-person-singular` | `ich`, sujeto nominativo; minúscula salvo inicio de oración. |
| 2.2 Tú (You) | `pronouns/second-person-singular` | functional | `second-person-singular` | `du` informal, `Sie` formal; concordancia distinta. |
| 2.3 Él (He) | `pronouns/third-person-masculine` | functional | `third-person-masculine` | `er` para referente personal o nombre masculino. |
| 2.4 Ella (She) | `pronouns/third-person-feminine` | functional | `third-person-feminine` | `sie` femenino singular, no confundir con plural. |
| 2.5 Eso (It) | `pronouns/third-person-neuter` | functional | `third-person-neuter` | `es` neutro referencial, también impersonal; demostración con `das` en otros contextos. |
| 2.6 Nosotros (Us) | `pronouns/first-person-plural` | direct | `first-person-plural` | `wir`, sujeto; *us* inglés no corresponde a sujeto. |
| 2.7 Ustedes (You) | `pronouns/second-person-plural` | functional | `second-person-plural` | `ihr` informal plural, `Sie` formal plural; `ustedes` no fija formalidad en español latinoamericano. |
| 2.8 Ellos (Them) | `pronouns/third-person-plural` | direct | `third-person-plural` | `sie`, sujeto; inglés *they*, no *them*. |
| 3.1 Ser (Be) | `verbs/be-identity` | direct | `sein` | `Ich bin ...`; el paradigma `sein-present` amplía las personas y concordancia; `sein` también puede expresar estado. |
| 3.2 Tener (vacío) | `verbs/have` | direct | `haben` | `Ich habe ein Buch.`; posesión; usos auxiliares después. |
| 3.3 Hacer (vacío) | `verbs/do-make` | functional | `machen` | `machen` y `tun` según acción, resultado o colocación. |
| 3.4 Decir (vacío) | `verbs/say` | direct | `sagen` | `sagen`; contrastes con `sprechen` y `erzählen` no equivalentes exactos. |
| 3.5 Gustar (vacío) | `verbs/like` | functional | `moegen` | `Ich mag Tee.` / `Ich trinke gern Tee.` (B02) / `Der Tee schmeckt mir.` o `Mir gefällt ...` según sentido (B03); estructuras distintas. |
| 3.6 Ir (vacío) | `verbs/go` | functional | `gehen` | `gehen` a pie o determinados usos amplios; `fahren` con vehículo; `kommen` deíctico. |
| 3.7 Comer (vacío) | `verbs/eat` | direct | `essen` | `essen` y raíz variable `isst`. |
| 3.8 Beber (vacío) | `verbs/drink` | direct | `trinken` | `trinken`, distinguir complemento y flexión. |
| 4.1 Persona (Person) | `nouns/person` | direct | `person` | `die Person`, pl. `die Personen`; `der Mensch` como contraste. `Ich bin eine Person.` es ejemplo de estructura, no presentación idiomática habitual. |

Las siguientes son las claves de nota que se usarán en los mapeos `functional`; se redactarán tanto en `locales/es/mapping-notes.json` como en `locales/en/mapping-notes.json`.

| `noteKey` | ES | EN |
|---|---|---|
| `map-second-person-singular` | du es familiar; Sie expresa tratamiento formal singular o plural y lleva concordancia de tercera persona plural. | du is familiar; Sie is formal singular or plural and takes third-person plural agreement. |
| `map-third-person-masculine` | er retoma referentes masculinos y sustantivos de género masculino, no solo varones. | er refers to masculine referents and masculine-gender nouns, not only men. |
| `map-third-person-feminine` | sie puede retomar un sustantivo femenino, incluso no humano; la concordancia distingue el plural. | sie can refer to a feminine noun, including non-human referents; agreement distinguishes the plural. |
| `map-third-person-neuter` | es es pronombre neutro o elemento impersonal; el demostrativo das no equivale siempre a es. | es is a neuter pronoun or impersonal element; demonstrative das is not always interchangeable with es. |
| `map-second-person-plural` | ihr se usa para varias personas tratadas informalmente; Sie es formal singular o plural. | ihr addresses several people informally; Sie is formal singular or plural. |
| `map-do-make` | machen y tun no se distribuyen igual que hacer, do y make; aprender colocaciones y valencia. | machen and tun do not divide meanings exactly like hacer, do and make; learn collocations and valency. |
| `map-like` | mögen admite un sujeto experimentante; gern modifica la actividad; gefallen coloca el experimentante en dativo. | mögen takes an experiencer subject; gern modifies an activity; gefallen takes a dative experiencer. |
| `map-go` | gehen y fahren distinguen, entre otros factores, modo de desplazamiento; kommen depende del punto de referencia. | gehen and fahren distinguish, among other things, means of travel; kommen depends on the deictic reference point. |

Las 25 intenciones tienen destino. Ninguna requiere `not-applicable`: los huecos de los verbos eran editoriales, no lingüísticos. Las diferencias estructurales de edad, nombre y bienestar se explican en la ficha aunque su intención tenga mapeo `direct`. No declarar `hello-world/hello`: el saludo opcional no está registrado como concepto común, por lo que será `de/hello-world/hello`. Los conceptos semilla de otros grupos del currículo maestro todavía no existen como claves en `concepts.json`; se usan extensiones locales, no se crean supuestas claves comunes. Si en el futuro el mantenedor introduce una clave común equivalente, se añade la correspondencia sin cambiar los IDs de las fichas.

## 4. Contrato editorial, ejemplos y localización

### 4.1 Estructura de cada entrega

```text
entrega/
  specs/languages/de/de-sdd.md
  content/languages/de/
    profile.json
    groups.json                      # únicamente grupos locales activos
    concepts.json                    # únicamente conceptos locales activos
    mappings.json
    sources.json
    groups/<grupo>/<ficha>.md         # solo frontmatter YAML
    expressions/<expresion>.json
    examples/<ejemplo>.json
    locales/es/cards/<ficha>.md
    locales/es/expressions/<expresion>.json
    locales/es/examples/<ejemplo>.json
    locales/es/mapping-notes.json
    locales/en/cards/<ficha>.md
    locales/en/expressions/<expresion>.json
    locales/en/examples/<ejemplo>.json
    locales/en/mapping-notes.json
    audio.json                       # solo si se entregan binarios reales
    media/<archivo>
  cambios.md                         # fuera del árbol de contenido
  evidencia.md                       # fuera del árbol de contenido
```

No incluir `exercises.json`, `standards.json` o `publication.json` por iniciativa propia en las entregas base: el último corresponde a las muestras de verificación del piloto mandarín; los otros dos requieren encargo del mantenedor. No introducir informes, inventario auxiliar, archivos generados, Python, JS, MDX, UI ni archivos ajenos al contrato dentro de `content/languages/de/`.

`profile.json` de ejemplo propuesto para B01 cuando estén todas sus introducciones; ajustar orden al subbloque real, no dejar grupos vacíos. `tag` = `de`, `script` = `Latn`, `direction` = `ltr`, `voiceLocales` = `["de-DE"]`, `defaultReadingSystems` = `["ipa"]`, `status` = `draft`, `availableLocales` = `["es","en"]`. El inventario de §2 determina `groupOrder`. Confirmar con verificador el valor exacto `ipa` y la ordenación de fichas antes de publicación.

La ficha original necesita `id`, `languageId`, `groupId`, `kind`, `status`, `conceptIds`, `prerequisites`, `expressionIds`, `exampleIds`, `sourceIds`, `revision`. Cuerpo vacío. `kind` solo admite `overview`, `lexeme`, `expression`, `rule`, `paradigm`, `script`, `sound`, `dialogue`. El Markdown localizado lleva `cardId`, `locale`, `status`, `sourceRevision`, `title`, `searchTerms` y, si es útil, `aliases` y rótulos de `paradigm`. Secciones `## Definición` / `## Definition`, `## Para recordar` / `## Remember`, `## Nota` / `## Note`. El schema normalizado exige `definition`, que el lector deriva del cuerpo, no añadirla al frontmatter de la fuente. Las rutas se derivan de `de/<ficha>`, por ejemplo `/apuntes/de/nouns/person/` y `/en/apuntes/de/nouns/person/` bajo montaje raíz; enlaces de ficha `card:de/person`.

### 4.2 Estilo y granularidad

- Definición de 1–3 frases; una regla central y un recordatorio útil. Añadir notas para excepciones que cambian la interpretación. No llenar todas las notas con teoría. Título ES/EN localizado; forma alemana conserva ortografía. En B01 enseñar fórmulas de comunicación desde el primer momento; cuando anticipan un concepto, incluir glosa funcional y aclaración mínima, sin dependencia hacia bloque futuro.
- Ficha de lema nominal: citación con artículo (p. ej., `die Person`), plural (`die Personen`), género, declinación especial cuando aplique, registro y acepción. Verbo: infinitivo, formas principales (presente 3.ª singular cuando irregular, Präteritum, Partizip II y auxiliar cuando se introduzcan), valencia, separación y construcción; no anticipar tablas largas sin necesidad. Adjetivo: forma base, comparación irregular y régimen cuando proceda. Expresiones: intención, formalidad, contexto, traducción natural y alternativas.
- Dos ejemplos mínimos por regla productiva (forma prototípica y contraste); una ficha léxica, un uso en frase además de citación; un paradigma, celdas relevantes y ejemplo fuera de la tabla; una conversación, turnos ordenados con intención clara y cierre. En el cierre de cada bloque, texto/dialogue de síntesis con al menos una tarea original de recepción y producción sugerida; no depende de ejercicios integrados. Una regla puede tener más ejemplos si evita ambigüedad.
- Cada ejemplo registra `expressionIds`, `prerequisiteIds` y `sourceIds`; se enseñan primero las piezas necesarias o se aclara el anticipo. No inventar campos `speaker`, `cefrLevel`, `gender` de ficha, `translation` de original o `order` de ficha. Los turnos pueden explicarse en la localización del ejemplo como secuencia A/B, sin añadir «A:» al audio/texto hablado si no pertenece a él. Evitar duplicar IDs de expresión dentro del mismo ejemplo (schema exige `uniqueItems`); si una repetición es necesaria, distinguir ocurrencias/contextos con IDs diferentes y justificación.
- Reusar una expresión cuando forma, sentido, registro, análisis y lectura sean iguales. Homógrafos con lectura o sentido diferentes llevan IDs distintos (`umfahren` separable/ inseparable; `übersetzen`; `Sie/sie`). IDs ASCII, minúscula y guiones. Propuesta de transliteración solo para ID: ä→ae, ö→oe, ü→ue, ß→ss; no se usa como romanización del contenido ni como coincidencia de respuesta automática.
- No mezclar idioma de explicación con el original. Español: `tú`, `usted`, `ustedes`, notas para vosotros si aclaran `ihr`; inglés: explicitar singular/plural y formalidad cuando `you` no distingue. Conservar semántica y pragmática, no hacer traducción literal salvo en glosa. `Ich bin 22 Jahre alt.` → «Tengo 22 años» / «I'm 22 years old»; glosa de `bin` = «soy/estoy (sein, 1.ª sg.)» según contexto. `Wie geht es dir?` no se traduce palabra por palabra como «¿Cómo va ello a ti?». No se añaden pronombres españoles omitidos como segmentos inexistentes; una glosa `implicit` solo explica información efectivamente implícita.
- Anotación: tokenizar palabras, espacios y signos en segmentos cuyo texto concatenado sea idéntico. Etiquetas admitidas `noun`, `proper-noun`, `pronoun`, `verb`, `auxiliary`, `adjective`, `adverb`, `determiner`, `article`, `adposition`, `conjunction`, `numeral`, `particle`, `interjection`, `unknown`. No usar códigos ajenos al render (`DET`, `AUX`, etc.). Contracciones `im`/`zum` pueden mantenerse como un segmento `adposition` con glosa múltiple (in dem / zu dem), sin simular caracteres no escritos. Prefijo separado `auf` de `steht ... auf`: `particle` y glosa conjunta que cite los segmentos de ambas partes. En compuestos, segmentación por palabra por defecto; por morfema solo si enseña composición y la suma conserva exactamente los caracteres.
- `features`: convención editorial propuesta de claves y valores textuales, no contrato nuevo: `person`: `1|2|3`, `number`: `singular|plural`, `gender`: `masculine|feminine|neuter`, `case`: `nominative|accusative|dative|genitive`, `tense`: `present|preterite`, `mood`: `indicative|imperative|subjunctive-i|subjunctive-ii`, `verb-form`: `finite|infinitive|participle`, `degree`: `positive|comparative|superlative`, `definiteness`: `definite|indefinite`, `politeness`: `formal|informal`. Usar solo rasgos comprobables de ese segmento/contexto; el pronombre formal `Sie` puede referir a una persona pero concuerda en plural; no añadir rasgos arbitrarios si el render no los muestra. `lemmaId` solo apunta a ficha `lexeme` existente. No inventar un lemma ID por cada forma flexionada.
- Glosas: `meaning` para sentido, `function` para caso, partícula o relación gramatical, `implicit` con `segmentIds: []` solo para contenido no representado literalmente. No obligar correspondencia palabra a palabra. `glosses` pueden referir segmentos no contiguos. Localizar todas las glosas, no solo traducción global. Los rasgos y los colores no sustituyen la explicación.
- Revisión de búsqueda: términos ES/EN, alemán con diacríticos y variantes de tecleo (`moegen`, `heissen`, `groesse`) como aliases solo de búsqueda. No confundir `Masse` y `Maße`, `schon` y `schön`, `sie` y `Sie`. En futuras prácticas no habilitar `ignoreCase` por defecto: puede borrar una distinción ortográfica/semántica; no equiparar ß/ss sin contexto regional.

### 4.3 Muestras de diseño

Las tres muestras a continuación muestran registros completos de fichas, expresiones, ejemplos y localizaciones, no un paquete importable independiente. Las referencias a introducciones/prerrequisitos, conceptos propios y fuentes se resolverán al completar B01; los registros de fuentes se redactarán a partir de §8. Se usan IDs reales propuestos, no `fixture-`, pues son originales candidatos y no datos sintéticos de prueba. Todo queda `draft`; no se han revisado con hablantes ni probado audio. La sección de muestras se genera más adelante en este documento (Anexo A), para separar la especificación del detalle de archivos.

### 4.4 Escenarios acumulativos y contrastes de aceptación lingüística

Contexto recurrente ficticio: Andrés se presenta y conversa con Lea; más adelante se introduce Samir, un trabajo, un café, una cita y un trayecto. Las personas y datos no se identifican con el usuario. Cada ejemplo debe entenderse independientemente del resto. El corpus evoluciona:

| Bloque | Ejemplo de acumulación (original propio, aún draft) | ES / EN | Contraste a revisar |
|---|---|---|---|
| B01 | Ich heiße Andrés. Ich bin 22 Jahre alt. Ich wohne in Mexiko. | Me llamo Andrés. Tengo 22 años. Vivo en México. / My name is Andrés. I'm 22. I live in Mexico. | heiße, bin, wohne; trato y edad. |
| B02 | Heute kaufe ich einen Apfel und trinke Wasser. | Hoy compro una manzana y bebo agua. / Today I'm buying an apple and drinking water. | V2 con hoy; acusativo masculino; artículo cero. |
| B03 | Ich gehe mit meiner Freundin in den Park. Wir gehen im Park spazieren. | Voy al parque con mi amiga. Paseamos por el parque. / I'm going to the park with my friend. We walk around the park. | mit+D; destino A vs local D. |
| B04 | Gestern bin ich mit dem Zug gefahren, weil mein Auto kaputt war. | Ayer fui en tren porque mi coche estaba averiado. / Yesterday I travelled by train because my car was broken. | Perfekt, subordinación y Präteritum. |
| B05 | Wenn ich mehr Zeit hätte, würde ich den Kurs besuchen. | Si tuviera más tiempo, asistiría al curso. / If I had more time, I would attend the course. | Konjunktiv II; V2 después de subordinada. |
| B06 | Die Unterlagen hätten gestern geschickt werden müssen. | Los documentos deberían haberse enviado ayer. / The documents should have been sent yesterday. | Pasiva, modalidad y complejo verbal. |
| B07 | Die Sprecherin erklärte, die Maßnahme sei notwendig, räumte aber Nachteile ein. | La portavoz afirmó que la medida era necesaria, aunque admitió desventajas. / The spokesperson said the measure was necessary but acknowledged drawbacks. | Discurso referido, matiz. |
| B08 | Angesichts der begrenzten Datenlage lässt sich die Schlussfolgerung nur bedingt rechtfertigen. | Dados los escasos datos disponibles, la conclusión solo se puede justificar con reservas. / Given the limited data, the conclusion is defensible only to a certain extent. | Registro, alternativa pasiva y cautela. |
| B09 | So überzeugend das auf den ersten Blick klingen mag, die Folgerung greift zu kurz. | Por convincente que parezca a primera vista, la conclusión se queda corta. / Convincing as it may sound at first, the conclusion falls short. | Concesión y precisión idiomática; el registro no es mera dificultad morfológica. |

No exigir un prerequisito de una ficha futura para entender B01: la primera aparición de `dir`, `Ihnen`, `in` y `eine` se explica de forma mínima; B02/B03 formalizan sus paradigmas. Cuando se añada una ampliación, mantener el ejemplo original y agregar otro si es posible en lugar de cambiar el texto publicado innecesariamente.

## 5. Pronunciación, lecturas y audio

### 5.1 Notación y objetivos de aprendizaje

El texto alemán es ya latino, por lo que no se inventa un pinyin o una romanización paralela. `readings` puede almacenar `system: "ipa"`, `value` en AFI y opcionalmente `segmentIds`. Convención: transcripción amplia de pronunciación estándar de referencia entre corchetes, consistente con [ʁ]/[ɐ̯] cuando corresponda y sin transcribir cada reducción variable. Usar barras `/.../` solo en explicaciones de fonemas, no mezclar convenciones sin etiqueta. Acento primario ˈ y secundario ˌ, longitud ː. En frase, acento orientativo de lectura neutra: foco puede cambiarlo. Los ejemplos IPA de este SDD son propuestas autorales por verificar léxicamente, no extraídos del diccionario de Halle ni acreditados con grabación. R08–R09 y R13 son fuentes de comprobación. La tabla IPA de la asociación tiene licencia CC BY-SA 3.0; no importar la tabla como activo ni relicenciarla bajo NC. Usar símbolos para transcripciones propias.

| Dificultad | Contraste o muestra propuesta | Riesgo para ES / EN | Criterio de revisión |
|---|---|---|---|
| Vocales largas/breves y calidad | `bieten` [ˈbiːtn̩] / `bitten` [ˈbɪtn̩] | ES tiende a igualarlas; EN puede añadir deslizamiento o usar sus propias vocales. | Distinguir duración y timbre; no «solo alargar». |
| Redondeadas anteriores | `fühlen` [ˈfyːlən], `füllen` [ˈfʏlən]; `schön` [ʃøːn], `schon` [ʃoːn] | ES y gran parte del EN no poseen estos pares exactos. | Instrucción articulatoria: lengua anterior de i/e y labios redondeados; evitar sustituir ü por u. |
| Diptongos | `mein` [maɪ̯n], `Haus` [haʊ̯s], `neu` [nɔʏ̯] | ei no se lee como e+i; eu/äu no son secuencias españolas. | Audio y contraste de grafías ie/ei. |
| ch | `ich` [ɪç], `Bach` [bax] | ES j es más cercana a [x] que a [ç]; EN sh tampoco es [ç]. | Lugar de articulación, excepciones y palabras de préstamo. |
| s, ß y z | `reisen` [ˈʁaɪ̯zən], `reißen` [ˈʁaɪ̯sən], `Zeit` [tsaɪ̯t] | ES s sorda por defecto; EN z no es [ts]. | Distinguir grafía, sonoridad y africación. |
| Final sorda | `Rad` y `Rat` [ʁaːt]; `Räder` y `Räte` | Confusión entre grafía y sonido final. | Contrastar formas flexionadas; no cambiar d→t ortográficamente. |
| Acento y reducción | `umfahren` separable [ˈʊmfaːʁən] vs inseparable [ʊmˈfaːʁən]; `bitte` [ˈbɪtə] | Acentuación por reglas ES/EN; pérdida de schwa. | Lectura por acepción; variantes regionales de r y schwa. |
| Consonantes agrupadas | `Schule` [ˈʃuːlə], `Sport` [ʃpɔʁt], `Pferd` [pfeːɐ̯t] | Inserción de e en grupos iniciales; sustitución de pf. | Separar y unir grupos sin vocal epentética. |
| Entonación | `Kommst du?` / `Wann kommst du?` | Curvas distintas según cortesía, expectativa y foco. | No imponer subida final a todas las preguntas; muestras contextualizadas. |

Las ayudas `learnerReadings` pertenecen a ES/EN, son aproximaciones o instrucciones, no sustituyen IPA. Preferir articulación explícita cuando la ortografía aproximada induciría error. En ES usar indicación de acento, duración y articulación sin inventar equivalencias; en EN evitar aproximaciones ligadas a un acento particular si no se declara. No introducir símbolos fonéticos ambiguos en `synthesis.text` ni reproducir la ayuda en voz del dispositivo. En una muestra de palabra se puede omitir learnerReading si IPA + nota localizada es más fiable. Para B01 se pretende que todas las expresiones habladas tengan IPA; para textos largos se puede usar lectura por segmentos/expresión con ayuda focalizada y se registra cobertura real. Los nombres extranjeros requieren confirmación del nombre y de la lectura elegida.

### 5.2 Audio: candidatos, derechos y revisión real

- Candidatos iniciales: voz nativa del dispositivo con idioma `de-DE` cuando exista; grabación de hablante competente bajo cesión/permiso expreso; síntesis externa solo si la licencia autoriza redistribuir la salida, no requiere alterar la plataforma y se revisa el resultado real. No se han evaluado voces en esta entrega. No se propone backend, proveedor nuevo ni clave API. No usar voz inglesa/española como fallback alemán. R09 ofrece material pedagógico para consultar, no archivos con permiso acreditado para redistribución.
- Corpus mínimo a revisar: saludos formal e informal, edad 22, deletreo, `ich`/`Bach`, `bieten`/`bitten`, `fühlen`/`füllen`, `schon`/`schön`, `reisen`/`reißen`, `Rad`/`Rat`, `umfahren` por acepción, números (13/30, 21, 22, 1999), `Sie` y `sie`, verbo separable, oración con `weil`, frase con Perfekt, diálogo por registro y frase larga de B06. Añadir de-AT/de-CH si se acredita origen. Pares ilustrativos no cuentan como audios existentes.
- Verificar expresiones completas (no concatenar audios de tokens para fingir habla natural); pronunciación de fonemas, longitud, estrés, segmentación, ritmo, ausencia de clipping y silencios excesivos, inteligibilidad y contexto. Escuchar a velocidad normal y, si existe control real de velocidad, comprobar que sigue siendo inteligible; no certificar todas las voces por escuchar una. La revisión la firma una persona identificable, fecha y evidencia, con variant/tag, texto exacto y revisión.
- Guardar binarios solo cuando se disponga de ellos, declarar `audio.json` con `id`, `expressionId`, `lang`, `textRevision`, `kind`, `path`, `sha256`, `voiceId`, `license`, `sourceIds`, `verified`. `expression.audioIds` referencia el audio propio. Hash SHA-256 de bytes finales, 64 hex en minúscula; `verified: true` solo tras escucha real y revisión vigente. Sin archivo no declarar registro ni hash inventado. Si no hay audio verificado, usar `audioIds: []` y estado no acreditado; `synthesis: null` desactiva explícitamente una expresión ambigua; omitir `synthesis` cuando sea normal y el contrato permita sintetizar texto original por defecto. Una variante textual de síntesis lleva `review` real. `umfahren`, nombres, cifras, abreviaturas y homógrafos: usar contexto o audio revisado; no resolverlos mediante una falsa pronunciación.
- Verificación de P06 pertenece a plataforma: audio/ausencia, cambio de ficha/locale, no voz de otro idioma, reproducción de contraste, velocidad, móvil y navegador. El equipo editorial solo entrega corpus, revisiones, fuentes, archivos y casos de prueba; Codex ejecuta la UI. Ningún bloqueo de audio o traducción libre se disfraza de éxito.

## 6. Estándares de dominio, cobertura y brechas

### 6.1 Autoridades y ediciones

**Fuente.** Marco Común Europeo de Referencia (MCER/CEFR, Consejo de Europa, 2001; *Companion Volume*, 2020, R05) es un marco de competencia, no un inventario de formas gramaticales de alemán. Se elige la edición de descriptores de 2020 como referencia de dominio; incluye mediación, interacción en línea y plurilingüismo además de las actividades comunicativas. Goethe-Zertifikat A1–C2 (Goethe-Institut, R06) ofrece exámenes por niveles y materiales de preparación; las listas publicadas de A1–B1 se orientan al vocabulario de sus exámenes, no a todo el léxico de esos niveles. Para concreción específica de alemán, *Profile deutsch* A1–C2 (Glaboniat et al., referencia de producto ISBN 9783126065184, R11) es candidato; se consultaron las descripciones institucionales, no el libro/base completos ni su edición material exacta. Su licencia de redistribución no está acreditada. No atribuir los niveles de las fichas a sus listas ni declarar equivalencias de examen por inferencia. telc y ÖSD son fuentes candidatas complementarias de evaluación y variedades, no estándares que sustituyan el MCER.

| Registro editorial previsto (ID propuesto, no `standards.json` aún) | Edición / fecha | Unidad / competencias | Evidencia / estado |
|---|---|---|---|
| `cefr` | `companion-volume-2020` / 2020 | Descriptor: recepción (lectura/escucha), producción (oral/escrita), interacción, mediación; competencias lingüística, sociolingüística y pragmática, fonológica. | R05 página de descriptores y marco; texto de escalas completo no inventariado; `draft`, sin denominador. |
| `goethe-zertifikat` | fijar versión por examen adulto A1, A2, B1, B2, C1, C2 y fecha de materiales consultados | Task / requirement según examen; listas de entradas A1–B1 como alcance diferenciado. | R06 índices, no inventario completo; permisos y ediciones de cada lista pendientes. |
| `profile-deutsch` | producto A1–C2, ISBN anterior, versión exacta pendiente | Descripciones específicas, formas léxicas, gramática, estrategias y géneros. | R11, catálogo y descripción Goethe; acceso/permiso pendientes; no se calcula cobertura. |
| `german-orthography` | `regelwerk-2024`, 2024 | Norma ortográfica, no nivel MCER; referencia lingüística. | R01 índice/secciones de la edición; no convertir automáticamente en estándar de dominio. |

### 6.2 Correspondencia pedagógica propuesta por nivel

Los niveles de §2 son orientaciones editoriales de introducción; se comprobarán contra descriptores y tareas concretas antes de asignar una relación verificada. El MCER no prescribe que el genitivo aparezca exactamente en B1 ni que C2 equivalga a una lista cerrada de construcciones. Se evaluarán tareas originales, no capacidad de recitar paradigmas.

| Nivel objetivo | Bloques | Recepción: lectura/escucha (tareas propias) | Producción e interacción | Mediación y adecuación | Gramática/léxico ilustrativos |
|---|---|---|---|---|---|
| A1 | B01–B02 | Entender saludo, nombre, número, aviso, menú y horario breves; reconocer contraste básico. | Presentarse, preguntar/responder datos, pedir comida, escribir información personal sencilla. | Transmitir datos elementales con apoyo y escoger trato apropiado. | Präsens, V2/V1, pronombres, Nom/Akk, negación, modal y marco verbal. |
| A2 | B03–B04 | Extraer información de mensajes, indicaciones, conversación sobre rutina y viaje. | Describir familia, entorno y experiencias recientes; concertar una cita; escribir nota. | Explicar instrucciones cotidianas y resolver intercambios previsibles. | Dativo, preposiciones, adjetivos, Perfekt, Präteritum básico, subordinadas simples. |
| B1 | B05 | Comprender relato, mensajes claros y asuntos familiares, identificar secuencia y motivo. | Narrar y justificar planes/opiniones, reclamar, escribir correo conectado. | Pasar información práctica y resumir contenido sencillo. | Genitivo, relativas, pasiva inicial, infinitivo zu, K II, cronología. |
| B2 | B06–B07 | Distinguir argumentos, hechos atribuidos y opiniones en textos y audio relativamente complejos. | Debatir, responder a objeciones, redactar un informe o texto argumentativo. | Sintetizar fuentes sencillas de varias perspectivas y adecuar registros. | K I, pasiva alternativa, complejos verbales, cohesión, contraste de modalidades. |
| C1 | B08 | Inferir estructura y actitudes en textos extensos y audios exigentes de diversos registros. | Elaborar exposición, negociación o escrito estructurado y matizado. | Reformular información especializada, mediar en discusión y reconocer variantes. | Estilo nominal/verbal, valencia compleja, registro, atenuación y matices. |
| C2 | B09 | Interpretar implicaturas, ironía y estilo en materiales variados, con voces/ritmos diversos. | Reformular con precisión, controlar género textual y matices sin esfuerzo desproporcionado. | Conciliar puntos de vista y adaptar información compleja a destinatarios. | Colocaciones, ambigüedad, estilo, presuposición e implicatura; no «nueva gramática C2» obligatoria. |

Las tareas son formulaciones originales del SDD inspiradas en la lógica del marco, no descriptores oficiales reproducidos ni verificados. Cada fila necesita en el futuro evidencia de textos auténticos/autorizados o propios, muestras auditivas, instrucciones, criterio de logro y revisión de un especialista. Las actividades de mediación se mapearán con nota y localizador real; `standardSkill` del schema actual admite `other` pero no `mediation` como categoría explícita: usar `other` con identificación en descripción si el mantenedor lo aprueba, o proponer ADR separado si necesita desglose. No ampliar el enum por cuenta propia.

### 6.3 Proceso de cobertura y límites

Para cada edición se registrarán `sourceId`, autoridad, fecha, localizador de descriptor/entrada/tarea, unidad, habilidad y nivel, versión y permiso concreto. Seleccionar alcance/edición antes de contar; separar vocabulario de gramática y tareas de comprensión/producción. Cada requisito del schema `standardRequirement` lleva `id`, `level`, `skill`, `sourceId`, `locator`, `descriptions` es/en, `verification` (`unmapped`, `partial`, `mapped`), `cardIds`, `exerciseIds`; no registrar requisitos imaginarios. Si hay múltiples evidencias decidir `rubric: all|any` según el contrato y el requisito. `standardEdition` admite `status: draft|verified`, `levels`, `scopes`, `requirements`, `reuseEvidence`, revisión; la condición de verified y permiso se acredita, no se infiere de una URL. No mezclar escalas de 2001 con edición 2020 ni importar identificadores de una edición a otra sin correspondencia y fuente.

El denominador de cada alcance será el número de unidades identificadas en la edición y habilidad exactas, con localizador y revisión documentada. No usar número de fichas como denominador de MCER. Si no hay fuente o permiso, declarar «pendiente/sin denominador», nunca 0% o 100%. Cobertura editorial de requisito mapeado ≠ desempeño individual; una ficha con regla no demuestra hablar, escribir o comprender audio. La futura evaluación debe observar producciones/recepción e interacción, no convertir un ejercicio de opción múltiple en certificación global. No agregar porcentajes de niveles, doble contar una ficha entre requisitos ni equiparar Goethe/telc/ÖSD/TestDaF sin documentación de sus ediciones.

Estado actual: 25/25 intenciones del ZIP **planificadas**, 339 fichas **inventariadas**, 0 fichas entregadas como contenido publicado en esta entrega, 0 grabaciones verificadas, 0 ediciones de estándar verificadas. No hay base para declarar cobertura oficial cuantitativa. Verificar listas de vocabulario A1–B1 por entradas/acepciones con derechos; las listas completas no se copian ni se scrapean. C1/C2 requieren especialmente textos de géneros distintos, pragmática, comprensión de acentos y producción compleja. Requerir revisión de cobertura y alta de fichas o expresiones faltantes; la completitud de un inventario planificado no equivale a dominio exhaustivo de una lengua abierta.

## 7. Plan de desarrollo editorial por bloques

### 7.1 Entregas y criterios de cierre

B00 corresponde al presente SDD (no altera contenido). B01–B09 son entregas editoriales acumulativas. Se subdividen por dependencias para revisar conjuntos manejables, sin que un subbloque deje referencias colgantes. El cierre de un nivel exige completar sus bloques y auditar brechas, no simplemente alcanzar su número de fichas.

| Bloque | Nivel orientativo | Fichas previstas | Prerrequisitos de entrega | Objetivo / evidencia de cierre específica |
|---|---|---:|---|---|
| B00 | Diseño | 0 | fuentes del proyecto | SDD, inventario único, DAG, mapeo de 25, fuentes y límites. |
| B01 | A1 inicial | 86 | B00 y árbol vigente | Núcleo del ZIP completo; alfabeto/sonidos, pronombres, sein/haben, presente, sustantivo, Nom, números, fórmulas y presentación. Ocho saludos, ocho pronombres y ocho verbos más persona; verificar paradigmas y trato. |
| B02 | A1 | 54 | B01 | Acusativo y artículos, plural, preguntas, negación, verbos modales/separables, tiempo y vocabulario de supervivencia. Menú, horario y diálogo de compras; contraste V2, marco y negación. |
| B03 | A2 inicial | 61 | B02 | Dativo, preposiciones fijas/alternantes, pronombres de objeto/reflexivos, flexión adjetival, fechas, indicaciones, salud y composición. Contrastes caso/destino, objetos y género; tablas con las celdas exactas previstas. |
| B04 | A2 | 22 | B03 | Perfekt, pasado frecuente, futuro, subordinadas, cortesía, trabajo y viaje. Relato con dos tiempos, modalidad y preguntas en contexto. |
| B05 | B1 | 51 | B04 | Genitivo, declinaciones completas, Präteritum, Plusquamperfekt, K II, relativas, pasiva inicial, infinitivos, correo y mediación práctica. Auditar concordancia y regímenes. |
| B06 | B2 estructural | 33 | B05 | K I, irrealidad pasada, Ersatzinfinitiv, pasiva y alternativas, complejos, partículas, cohesión inicial, puntuación y registro. Contrastar sintaxis y significados no equivalentes. |
| B07 | B2 discursivo | 10 | B06 | Debate, noticia e informe, registro y variación estándar. Verificar tareas de síntesis, argumentos/contraargumentos y tratamiento de voces regionales. |
| B08 | C1 | 16 | B07 | Valencias y estilo académico, modales epistémicos, conectores, variación, negociación y mediación. Auditar naturalidad de textos, colocaciones y matices. |
| B09 | C2 | 6 | B08 | Implicaturas, estilo y ambigüedad, locuciones, reformulación y géneros. Validar con textos/turnos amplios y revisar huecos de los niveles anteriores; no declarar certificación. |

B01, B02, B03 y B05 son macrobloques; no enviar 86/61 fichas sin revisión incremental. El Anexo B detalla lotes topológicos de hasta 20 fichas, todos con IDs exactos. Los lotes representan unidades de autoría y verificación aislada con la base anterior acumulada; solo se publica un subconjunto si constituye un bloque coherente, su overview está publicado y el mantenedor lo acepta. Los futuros bloques no dependen de que P08/P09 estén integrados. P11 mandarín verificado es gate transversal para catálogo público, no para redacción ni verificación aislada de de. En B00 no entregar un `profile.json` vacío ni placeholders de todo el temario. B01 se entrega completo por solicitud expresa del propietario; se redactó por los cinco lotes del anexo y se comprobó el inventario acumulado. B02 se entregó completo en la revisión anterior (tres lotes); B03 se entrega completo en esta revisión (cuatro lotes). No se ha desarrollado ningún bloque posterior a B03.

### 7.2 Criterios editoriales y técnicos de cada lote

1. Obtener árbol vigente, comparar hashes y revisiones, conservar IDs y registrar cambios. Resolver títulos, alcance y fuentes específicas; verificar hechos de gramática, diccionario y ejemplos antes de redactar. Declarar nuevos conceptos/overviews solo si se entregan sus fichas y todos sus prerrequisitos. El original se redacta en alemán, las dos localizaciones por separado, sin traducir glosas literalmente de una a otra cuando difieran las funciones.
2. Validación de contenido: UTF-8 NFC, claves únicas, coincidencia nombre/ID, enum exacto, no extras, concatenación de segmentos, pertenencia de segmentIds, lemmaId a `lexeme`, DAG de fichas y conceptos, mapeo recíproco, paradigmas y rótulos exactos, rutas y enlaces válidos. Probar con casos de ß, Ä, guion, apóstrofo, contracciones, minúsculas y `Sie`; ninguna lectura altera el texto. No publicar `fixture-`.
3. Revisión lingüística: hablante/editor con competencia acreditable en Standarddeutsch revisa texto, régimen, caso, género/plural, concordancia, registro, naturalidad y lectura IPA; revisores competentes ES/EN verifican sentido, glosas, ayudas y notas. Revisión auditiva separada si hay audio. Cada revisor real deja `reviewer`, `date` ISO y `evidence` (ID/informe de revisión, alcance, observaciones y correcciones). No inventar nombres ni dar por aprobada la revisión de un asistente. Mantener `draft` si falta alguna comprobación necesaria.
4. Control de revisiones: original nuevo `revision: 1`; localización `sourceRevision` vigente. Al cambiar original publicado (texto, lang, segments, readings, síntesis, relaciones, tipo, paradigma), incrementar revisión, revisar dependencias y actualizar localizaciones/audio después de comprobarlas. Retiro con ID/ruta conservados; `replacedBy` opcional sin ciclos; traslado con `previousGroupIds`. Publicación de original y perfil requiere revisión y fuentes, ejemplo o excepción fundada; no editar manualmente los generados. Criterio editorial alemán: ambos locales vigentes y revisados para ficha y todas sus expresiones antes de candidato, aunque v1 permita fallback técnico de uno.
5. Evidencia de fuentes: cada afirmación material tiene referencia, edición/fecha y alcance. Derechos de textos propios, fuentes externas y audio acreditados por registro; no entregar activos, listas ni traducciones masivas de terceros sin permiso. Conservar procedencia y distinguir licencia de la fuente del permiso de citar. Sin permiso, consultar y redactar original, o dejar pendiente.
6. Control acumulativo: casos, verbos y vocabulario se reutilizan; cada ejemplo declara prerrequisitos reales. Regresión de fichas previas, referencias y rutas; comprobar que los cambios de una variante no obliguen a reemplazar una ficha ya publicada. Las fichas nuevas no bloquean acceso a ninguna anterior.

### 7.3 Comandos y verificación (a ejecutar por el mantenedor / chat si tiene copia local)

Desde la raíz del repositorio con la versión fijada en `.node-version`, registrar commit, comando exacto, fecha, salida y código de retorno:

```sh
npm run content:verify-language -- de --delivery /ruta/entrega/content/languages/de
# Para cotejar otra copia base:
npm run content:verify-language -- de --delivery /ruta/entrega/content/languages/de --input /ruta/base/content
# Tras componer un candidato aislado completo:
npm run content:validate -- --input /ruta/candidato/content
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada --check
npm run verify:publication -- --input /ruta/candidato/content
```

Si el piloto sigue `draft`, `verify:publication` puede informar pendiente; `--if-published` es la modalidad documentada de CI, no prueba que un idioma adicional sea publicable. Registrar salida real, nunca una salida esperada como evidencia. La presente entrega no ejecutó ninguno de esos comandos: no hay copia local del repositorio ni paquete de idioma completo. Se verificó estáticamente el inventario de diseño con un script auxiliar, no software entregado, y se inspeccionó el schema del repo.

| Familia de pruebas solicitadas a Codex / revisión editorial | Falla que se debe detectar | Criterio de aceptación |
|---|---|---|
| Contrato y orden | Duplicar ID, introducir concepto inexistente, dependencia circular, grupo sin intro o `order` en ficha. | Validador rechaza candidato defectuoso; candidato válido pasa. Si orden visible difiere del diseño, registrar incidencia; no modificar schema. |
| Render | Segmentos pierden espacios o guion, glosa discontinua del prefijo se corta, paradigma sin rótulo. | Texto original exacto, glosas n:m y tablas legibles en ES/EN. |
| Rutas y localización | Ruta alemana desaparece al cambiar locale; `sourceRevision` obsoleta o enlace a borrador. | Ruta estable, estados/fallback correctos, contenido revisado coherente en ambos locales. |
| Búsqueda | Consulta «acusativo», «Akkusativ», «accusative» o «moegen» no encuentra ficha, o confunde Maße/Masse. | Alias localizados recuperan destino correcto; escritura original se preserva. |
| Accesibilidad | IPA no se lee, tabla desborda, solo color distingue categoría. | Etiquetas/textos accesibles, reflow/zoom, teclas y contraste según P05/P13; revisión móvil y escritorio. |
| Audio | Hash incorrecto, locale equivocado, lectura homógrafa incorrecta o archivo no revisado publicado. | Verificador rechaza inconsistencia, escucha real acreditada y ausencia explícita cuando no hay voz. |
| Estándares | Denominador ficticio, doble conteo o nivel certificado por ficha. | Edición y alcance documentados, cobertura separada de progreso, aviso pendiente si falta permiso. |
| Regresión | Trasladar una ficha cambia identidad de favorito o modifica otros idiomas. | Mantener ID y redirects, pruebas de P03/P12 y build en raíz/subruta. |

No se implementarán pruebas de aplicación desde este chat. Sí se hará revisión de contenido (datos y criterios) y se adjuntarán evidencias de verificaciones disponibles. Si hay bloqueo de infraestructura, registrar `blocked` para esa comprobación, no `verified`.

### 7.4 Entrega de control de cambios

Cada lote adjunta el árbol completo de de tras incorporar el lote, el SDD revisado y `cambios.md` fuera del árbol: altas (rutas/IDs), modificaciones (revisión anterior/nueva y dependencias), traslados (grupo anterior y actual), retiros (motivo y reemplazo), fuentes/licencias, revisiones por locale y audio, mapeos y brechas. B00: alta propuesta de `specs/languages/de/de-sdd.md`; ninguna alta en `content/`, ningún traslado/retiro/modificación de originales; no commits efectuados. La existencia de `de` en manifiesto y etiquetas se conserva.

## 8. Decisiones abiertas, fuentes y evidencia

### 8.1 Pendientes que afectan el trabajo

| Pendiente / decisión adoptada sin instrucción expresa | Evidencia para cerrar | Afecta |
|---|---|---|
| Referencia Standarddeutsch de Alemania, cobertura de Austria/Suiza gradual; dos grupos propios; IPA; nivel A1–C2 y 339 fichas. | Revisión del propietario y de especialistas; ajustar inventario sin cambiar IDs ya publicados. | B00/B01 y B07–B09 |
| Árbol de de: ausencia confirmada en la rama predeterminada al preparar B01; `content/languages` solo contenía `zh-hans`. | Reconciliar con HEAD de integración antes de copiar; conservar todo registro histórico que se haya incorporado después. | B01, integración |
| Orden de ficha sin campo `order`; sistema `ipa` y etiquetas nuevas. | Probar esquema, generador y render con candidato real; decisión del mantenedor si falta soporte. | B01 |
| Fuentes consultadas de forma selectiva para diseñar; falta comprobación exhaustiva de cada lema, transcripción, ejemplo, texto, lista y descriptor. | Fichas con fuentes granulares y revisión real por bloque. R08 y diccionarios de léxico; Profile deutsch de acceso completo pendiente. | Todos |
| Derechos de autor del proyecto, listas, corpus y audio. | Acreditar política D19 (licencias candidatas del maestro, no licencia final inferida), permisos de tercero y de hablante/voz. | Publicación |
| Registro de estándar, edición y permisos. | Revisión de P10 y catálogo de descriptores con localizadores y denominadores válidos; permiso expreso cuando sea necesario. | Cobertura, no consulta base |
| Lectura y audio real no verificados; voces regionales y homógrafos. | Corpus, escucha revisada y hashes, dispositivos y variantes. | P06, B01–B09 |
| SDD específicos de plataforma, servicios y estándares no recuperados por las rutas inicialmente probadas. | Leer rutas vigentes proporcionadas por el mantenedor o localizar en el repositorio; comprobar P10/P06 antes de extensiones. | Validación especializada |

### 8.2 Propuesta transversal (no modifica archivos comunes)

Solicitud editorial al mantenedor, separada de cualquier paquete de contenido:

| Clave UI propuesta | ES | EN |
|---|---|---|
| `group.cases.label` | Casos y declinación | Cases and declension |
| `group.word-formation.label` | Formación de palabras | Word formation |

`language.de.label` ya existe en ambos locales; no cambiarlo. Los grupos nuevos solo se declaran en `content/languages/de/groups.json` (`id`, `order` entero, sin excepción de overview). No es necesario añadirlos a los grupos comunes. Si Codex comprueba que el render permite etiquetas locales de grupos, se sigue el mecanismo acordado; si requiere UI global, el mantenedor agrega las dos claves anteriores. Para `ipa` o una etiqueta específica de mediación, primero verificar capacidad; solo si falta se presenta propuesta ADR con caso de uso, alternativas compatibles y alcance, sin extender campos o enums por iniciativa editorial. La fase B00 no genera `standards.json` ni `exercises.json`, y no exige que Codex cambie arquitectura.

### 8.3 Fuentes externas, alcance y derechos

Fecha de consulta de las referencias: 2026-12-12. IDs de fuente propuestos para `sources.json`: se usarán solo donde se haya comprobado efectivamente la afirmación y con localizador más preciso en cada bloque. Cuando no se pudo leer un documento completo, se indica. Consultar no equivale a permiso de reutilizar bases, textos, ejemplos, audio o material de examen. Las explicaciones, tablas simples de formas lingüísticas, traducciones y frases aquí son propias, no copias de los materiales citados. Se reserva a los titulares toda licencia que no haya sido verificada.

| Ref / `sourceId` | Autoridad, edición y acceso | Alcance consultado, uso y permisos |
|---|---|---|
| R01 `rat-orthography-2024` | Rat für deutsche Rechtschreibung, *Amtliches Regelwerk*, Mannheim 2024. [Edición online](https://grammis.ids-mannheim.de/rechtschreibung). | Página de edición e índice de secciones A–F, no se leyó íntegro el Wörterverzeichnis. Base ortográfica; contrastar cada regla concreta (ss/ß, mayúsculas, separación y comas) con su apartado en el lote. No redistribuir índice/diccionario. |
| R02 `ids-grammar` | Leibniz-Institut für Deutsche Sprache, [Systematische Grammatik](https://grammis.ids-mannheim.de/systematische-grammatik), edición web continua. DOI portal 10.14618/grammis. | Índice consultado y páginas temáticas recuperadas; base de terminología, categorías, tiempos y flexión. No lectura completa de la gramática. [Modalverben](https://grammis.ids-mannheim.de/systematische-grammatik/380), [auxiliares](https://grammis.ids-mannheim.de/systematische-grammatik/1612), [Konjunktiv und Tempus](https://grammis.ids-mannheim.de/systematische-grammatik/685). Cita, no extracción masiva. |
| R03 `ids-case-inflection` | IDS, [Kasus](https://grammis.ids-mannheim.de/terminologie/117), [Genus](https://grammis.ids-mannheim.de/terms/view/91), [Deklination](https://grammis.ids-mannheim.de/terminologie/49), [Flexion der Adjektive](https://grammis.ids-mannheim.de/kontrastive-grammatik/3500). | Entradas y resultados recuperados; alcance nominal, artículo/adjetivo, concordancia y caso. Validar tablas completas por celda en lote. No copiar tablas. |
| R04 `ids-word-order` | IDS, [Stellungsfelder und Satzklammer](https://grammis.ids-mannheim.de/systematische-grammatik/1241), [Wortstellung](https://grammis.ids-mannheim.de/systematische-grammatik/748). | Página de campos y marco verbal abierta (V1/V2/V-final y complejo); índice de orden. Apoya separación, orden y subordinación; no copiar ejemplos. |
| R05 `cefr-cv-2020` | Consejo de Europa, [CEFR Companion Volume 2020](https://book.coe.int/en/education-and-modern-languages/8150-common-european-framework-of-reference-for-languages-learning-teaching-assessment-companion-volume.html), [descriptores](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors), [RLD](https://www.coe.int/en/web/language-policy/cefr-reference-level-descriptions). | Páginas institucionales sobre escalas, edición y diferencia entre marco y repertorios específicos. No inventario de descriptores leído íntegro. Citar y producir tareas originales; reproducción/ traducción de colección exige permisos aplicables (R12). |
| R06 `goethe-exams` | Goethe-Institut, [exámenes A1–C2](https://www.goethe.de/de/spr/prf.html), [preparación](https://www.goethe.de/de/m/spr/prf/ueb.html), [A1](https://www.goethe.de/de/spr/prf/ueb/pa1.html), [niveles ES México](https://www.goethe.de/ins/mx/es/spr/wdl/stu.html). | Índices y descripción de alcance de listas A1–B1, módulos y niveles; no se descargaron ni analizaron las listas completas o modelos PDF. Fijar versiones y derechos antes de mapeo por entrada. No redistribuir pruebas, listas ni audio. |
| R07 `ids-valency` | IDS, [E-VALBU](https://grammis.ids-mannheim.de/verbvalenz), [preposiciones locales/directivas](https://grammis.ids-mannheim.de/systematische-grammatik/1448), [régimen léxico](https://grammis.ids-mannheim.de/fragen/3140), [lista A1/A2 como referencia](https://grammis.ids-mannheim.de/VmP-Listen). | Descripción del diccionario, sección local/directiva abierta, información de régimen y orientación léxica. Verificar valencias de cada acepción; no copiar la base ni listas. |
| R08 `halle-pronunciation` | Martin-Luther-Universität Halle-Wittenberg, [información de la Deutsche Aussprachedatenbank](https://www.sprechwiss.uni-halle.de/information_fuer_wissenschaftler/); Krech, Stock, Hirschfeld y Anders, *Deutsches Aussprachewörterbuch*, 2009, [ficha editorial](https://www.degruyterbrill.com/de/document/doi/10.1515/9783110215564/html). | Descripciones de base y obra; no consulta de entradas individuales ni licencia de redistribución. Revisar cada IPA antes de publicar. Acceso libre no equivale a libre reutilización. |
| R09 `goethe-pronunciation` | Goethe-Institut, [Aussprachetutorials](https://www.goethe.de/ins/it/de/spr/wdl/ded/aut.html) y [portal Deutschstunde](https://www.goethe.de/prj/dlp/de/unterrichtsmaterial/aussprachetutorials). | Descripción/indexación de temas ich/ach, vocales, consonantes, ritmo, umlauts. No se escucharon ni se extrajeron grabaciones; usar como referencia pedagógica. |
| R10 `ids-word-formation` | IDS, [Wortbildung](https://grammis.ids-mannheim.de/terminologie/297), [Wortbildungsarten](https://grammis.ids-mannheim.de/systematische-grammatik/496). | Entradas consultadas a nivel de descripción de composición, derivación y conversión. Verificar sufijos, género y excepciones por entrada. |
| R11 `profile-deutsch` | Goethe-Institut [Profile Deutsch](https://www.goethe.de/de/spr/sbp/prd.html); Klett [ISBN 9783126065184](https://www.klett-sprachen.de/profile-deutsch/t-168/9783126065184); [ÖSD](https://osd.at/ueberblick-profile-deutsch/). | Páginas de descripción del producto A1–C2; no acceso a la base de datos. Edición material y permiso no acreditados. Candidato para cotejo de contenidos específicos por nivel. |
| R12 `coe-rights` | Consejo de Europa, [Copyright, licensing & permissions](https://www.coe.int/en/web/portal/copyright-licensing-permissions). | Página abierta: distingue referencia, extractos, sitios y reutilización/ traducción de publicaciones; hay condiciones y excepciones. No se interpreta como licencia abierta general; no se reproduce colección de descriptores. |
| R13 `ipa-notation` | International Phonetic Association, [The IPA Chart](https://www.internationalphoneticassociation.org/content/chart), revisión de símbolos 2015/2005, emisión anual desde 2025. | Descripción de notación y licencia CC BY-SA 3.0 de la tabla. Usar símbolos/transcripciones propias; no incluir tabla/imagen derivada sin cumplir SA. |
| R14 `ids-rights` | IDS, [Impressum](https://grammis.ids-mannheim.de/impressum). | Aviso de copyright consultado: cita y enlaces adecuados, autorización escrita para explotación de contenidos. No licenciar sus textos como propios. |
| R15 `german-variation` | IDS, [descripción de variedades estándares](https://pub.ids-mannheim.de/extern/slg/slg106.html); ÖSD R11. | Página de referencia bibliográfica; no inventario completo de variantes. Verificar voz y léxico de cada país con fuente local, no derivar de una etiqueta de país. |
| R16 `telc-exams` | telc, [catálogo alemán](https://www.telc.net/es/examenes-de-idiomas/examenes-de-certificacion/aleman/). | Listado de exámenes, complemento candidato; no equivalencias automáticas ni materiales reproducidos. |
| R17 `goethe-rights` | Goethe-Institut, [condiciones de uso](https://www.goethe.de/escl/nut.html). | Localizadas condiciones generales, no permiso específico de material de examen o lista; solicitar confirmación antes de reutilización. |

Fuentes adicionales pendientes: DWDS (el acceso de búsqueda fue bloqueado por robots.txt), Deutsche Welle/Nicos Weg (acceso bloqueado), diccionario y corpus regionales para variantes, entradas individuales de la DAD, descriptores/ediciones completos y derechos correspondientes. No se atribuye información a materiales inaccesibles. No se hizo scraping ni se descargaron PDFs de examen. La investigación inicial combina fuentes normativas, descriptivas y de evaluación, pero la verificación exhaustiva de los cientos/miles de originales se ejecutará durante los bloques, no se declara realizada aquí.

## Anexo A. Tres muestras completas de diseño en contrato v1

Los siguientes registros son ilustrativos y no constituyen un bloque completo. Se incluyen originales, localizaciones y ejemplos. Los IDs de fuentes y prerrequisitos se vinculan en B01. No se declara audio disponible. En todas las expresiones de muestra se usa `synthesis: null` de forma conservadora mientras se revisa la pronunciación. Los campos IPA son borradores. Las expresiones de artículo aislado tienen análisis por género/número: se mantienen IDs distintos aun cuando coincida la grafía. El patrón de mayúsculas de YAML y JSON es conforme al esquema inspeccionado; todavía no ejecutado en su parser.

### A.1 `person`

**`content/languages/de/groups/nouns/person.md`**

```markdown
---
id: person
languageId: de
groupId: nouns
kind: lexeme
status: draft
conceptIds: [nouns/person]
prerequisites: [nouns-overview, sein-present]
expressionIds: [person-nom, person-pl]
exampleIds: [person-example]
sourceIds: [ids-grammar, ids-case-inflection, halle-pronunciation]
revision: 1
---

```

**`content/languages/de/locales/es/cards/person.md`**

```markdown
---
cardId: person
locale: es
title: die Person y der Mensch
status: draft
sourceRevision: 1
searchTerms: [die Person y der Mensch, Person]
---

## Definición

die Person es un sustantivo femenino, plural die Personen. Significa una persona, independientemente de su género.

## Nota

En Ich bin eine Person. se anticipa eine como artículo indefinido. Es una muestra estructural; para presentarse normalmente se usa Ich heiße … .
```

**`content/languages/de/locales/en/cards/person.md`**

```markdown
---
cardId: person
locale: en
title: die Person and der Mensch
status: draft
sourceRevision: 1
searchTerms: [die Person and der Mensch, Person]
---

## Definition

die Person is a feminine noun, plural die Personen. It means a person, regardless of their gender.

## Note

Ich bin eine Person. introduces eine as an indefinite article. It illustrates structure; Ich heiße … is a more usual self-introduction.
```

**`content/languages/de/examples/person-example.json`**

```json
{"id":"person-example","expressionIds":["i-am-a-person"],"prerequisiteIds":["first-person-singular","sein-present"],"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"],"revision":1}
```

**`content/languages/de/locales/es/examples/person-example.json`**

```json
{"exampleId":"person-example","locale":"es","status":"draft","sourceRevision":1,"title":"Ejemplo de uso"}
```

**`content/languages/de/locales/en/examples/person-example.json`**

```json
{"exampleId":"person-example","locale":"en","status":"draft","sourceRevision":1,"title":"Usage example"}
```

**`content/languages/de/expressions/person-nom.json`**

```json
{"id":"person-nom","languageId":"de","text":"die Person","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[diː pɛʁˈzoːn]"}],"segments":[{"id":"s1","text":"die","kind":"word","pos":"article","features":{"gender":"feminine","number":"singular","case":"nominative","definiteness":"definite"}},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"Person","kind":"word","pos":"noun","features":{"gender":"feminine","number":"singular","case":"nominative"},"lemmaId":"person"}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/person-nom.json`**

```json
{"expressionId":"person-nom","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"la persona","glosses":[{"segmentIds":["s1"],"text":"artículo definido femenino nominativo","kind":"function"},{"segmentIds":["s3"],"text":"persona","kind":"meaning"}],"learnerReadings":[{"text":"di per-ZÓON","note":"Acento final; la o es larga y la s de Person es sonora [z]."}]}
```

**`content/languages/de/locales/en/expressions/person-nom.json`**

```json
{"expressionId":"person-nom","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"the person","glosses":[{"segmentIds":["s1"],"text":"feminine nominative definite article","kind":"function"},{"segmentIds":["s3"],"text":"person","kind":"meaning"}],"learnerReadings":[{"text":"dee per-ZOHN","note":"Stress the final syllable; the long vowel is steady, not an English diphthong."}]}
```

**`content/languages/de/expressions/person-pl.json`**

```json
{"id":"person-pl","languageId":"de","text":"die Personen","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[diː pɛʁˈzoːnən]"}],"segments":[{"id":"s1","text":"die","kind":"word","pos":"article","features":{"number":"plural","case":"nominative","definiteness":"definite"}},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"Personen","kind":"word","pos":"noun","features":{"gender":"feminine","number":"plural","case":"nominative"},"lemmaId":"person"}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/person-pl.json`**

```json
{"expressionId":"person-pl","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"las personas","glosses":[{"segmentIds":["s1"],"text":"artículo definido plural","kind":"function"},{"segmentIds":["s3"],"text":"personas","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/person-pl.json`**

```json
{"expressionId":"person-pl","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"the people","glosses":[{"segmentIds":["s1"],"text":"plural definite article","kind":"function"},{"segmentIds":["s3"],"text":"people","kind":"meaning"}]}
```

**`content/languages/de/expressions/i-am-a-person.json`**

```json
{"id":"i-am-a-person","languageId":"de","text":"Ich bin eine Person.","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[ɪç bɪn ˈaɪ̯nə pɛʁˈzoːn]"}],"segments":[{"id":"s1","text":"Ich","kind":"word","pos":"pronoun","features":{"person":"1","number":"singular","case":"nominative"},"lemmaId":"first-person-singular"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"bin","kind":"word","pos":"verb","features":{"person":"1","number":"singular","tense":"present","mood":"indicative","verb-form":"finite"},"lemmaId":"sein"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"eine","kind":"word","pos":"article","features":{"gender":"feminine","number":"singular","case":"nominative","definiteness":"indefinite"}},{"id":"s6","text":" ","kind":"space"},{"id":"s7","text":"Person","kind":"word","pos":"noun","features":{"gender":"feminine","number":"singular","case":"nominative"},"lemmaId":"person"},{"id":"s8","text":".","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/i-am-a-person.json`**

```json
{"expressionId":"i-am-a-person","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"Soy una persona.","glosses":[{"segmentIds":["s1"],"text":"yo","kind":"meaning"},{"segmentIds":["s3"],"text":"soy (sein)","kind":"meaning"},{"segmentIds":["s5"],"text":"una; artículo indefinido nominativo","kind":"function"},{"segmentIds":["s7"],"text":"persona","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/i-am-a-person.json`**

```json
{"expressionId":"i-am-a-person","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"I am a person.","glosses":[{"segmentIds":["s1"],"text":"I","kind":"meaning"},{"segmentIds":["s3"],"text":"am (sein)","kind":"meaning"},{"segmentIds":["s5"],"text":"a; indefinite nominative article","kind":"function"},{"segmentIds":["s7"],"text":"person","kind":"meaning"}]}
```

### A.2 `articles-nominative`

**`content/languages/de/groups/determiners/articles-nominative.md`**

```markdown
---
id: articles-nominative
languageId: de
groupId: determiners
kind: paradigm
status: draft
conceptIds: [de/determiners/articles-nominative]
prerequisites: [determiners-overview, noun-gender]
expressionIds: [article-nom-def-m, article-nom-def-f, article-nom-def-n, article-nom-def-pl,
  article-nom-indef-m, article-nom-indef-f, article-nom-indef-n]
exampleIds: [article-nom-sample]
sourceIds: [ids-grammar, ids-case-inflection, halle-pronunciation]
revision: 1
paradigm:
  columnIds: [definite, indefinite]
  rows:
  - id: masculine
    cells: [article-nom-def-m, article-nom-indef-m]
  - id: feminine
    cells: [article-nom-def-f, article-nom-indef-f]
  - id: neuter
    cells: [article-nom-def-n, article-nom-indef-n]
  - id: plural
    cells: [article-nom-def-pl, null]
---

```

**`content/languages/de/locales/es/cards/articles-nominative.md`**

```markdown
---
cardId: articles-nominative
locale: es
title: der, die, das; ein, eine
status: draft
sourceRevision: 1
searchTerms: ['der, die, das; ein, eine', der die das ein eine]
paradigm:
  caption: Artículos del nominativo
  rowHeading: Género o número
  columns: {definite: Definido, indefinite: Indefinido}
  rows: {masculine: Masculino, feminine: Femenino, neuter: Neutro, plural: Plural}
---

## Definición

El artículo definido identifica un referente determinado; el indefinido introduce uno no identificado. Aquí se muestran las formas del nominativo.

## Nota

No hay artículo indefinido plural equivalente a ein. La celda nula representa esa ausencia, no un dato olvidado. Das ist ein Buch contiene un predicativo nominativo; no se requiere aún el paradigma de los otros casos.
```

**`content/languages/de/locales/en/cards/articles-nominative.md`**

```markdown
---
cardId: articles-nominative
locale: en
title: Definite and indefinite nominative articles
status: draft
sourceRevision: 1
searchTerms: [Definite and indefinite nominative articles, der die das ein eine]
paradigm:
  caption: Nominative articles
  rowHeading: Gender or number
  columns: {definite: Definite, indefinite: Indefinite}
  rows: {masculine: Masculine, feminine: Feminine, neuter: Neuter, plural: Plural}
---

## Definition

The definite article identifies a specified referent; the indefinite article introduces an unspecified one. These are the nominative forms.

## Note

There is no plural indefinite article corresponding to ein. The null cell records this absence, not a missing entry. Das ist ein Buch contains a nominative predicative complement; other cases come later.
```

**`content/languages/de/examples/article-nom-sample.json`**

```json
{"id":"article-nom-sample","expressionIds":["article-nom-example"],"prerequisiteIds":["noun-gender","sein-present"],"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"],"revision":1}
```

**`content/languages/de/locales/es/examples/article-nom-sample.json`**

```json
{"exampleId":"article-nom-sample","locale":"es","status":"draft","sourceRevision":1,"title":"Ejemplo de uso"}
```

**`content/languages/de/locales/en/examples/article-nom-sample.json`**

```json
{"exampleId":"article-nom-sample","locale":"en","status":"draft","sourceRevision":1,"title":"Usage example"}
```

**`content/languages/de/expressions/article-nom-def-m.json`**

```json
{"id":"article-nom-def-m","languageId":"de","text":"der","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[deːɐ̯]"}],"segments":[{"id":"s1","text":"der","kind":"word","pos":"article","features":{"case":"nominative","number":"singular","definiteness":"definite","gender":"masculine"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-def-m.json`**

```json
{"expressionId":"article-nom-def-m","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"el","glosses":[{"segmentIds":["s1"],"text":"el; artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-def-m.json`**

```json
{"expressionId":"article-nom-def-m","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"the","glosses":[{"segmentIds":["s1"],"text":"the; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-def-f.json`**

```json
{"id":"article-nom-def-f","languageId":"de","text":"die","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[diː]"}],"segments":[{"id":"s1","text":"die","kind":"word","pos":"article","features":{"case":"nominative","number":"singular","definiteness":"definite","gender":"feminine"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-def-f.json`**

```json
{"expressionId":"article-nom-def-f","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"la","glosses":[{"segmentIds":["s1"],"text":"la; artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-def-f.json`**

```json
{"expressionId":"article-nom-def-f","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"the","glosses":[{"segmentIds":["s1"],"text":"the; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-def-n.json`**

```json
{"id":"article-nom-def-n","languageId":"de","text":"das","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[das]"}],"segments":[{"id":"s1","text":"das","kind":"word","pos":"article","features":{"case":"nominative","number":"singular","definiteness":"definite","gender":"neuter"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-def-n.json`**

```json
{"expressionId":"article-nom-def-n","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"el/la (neutro alemán)","glosses":[{"segmentIds":["s1"],"text":"el/la (neutro alemán); artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-def-n.json`**

```json
{"expressionId":"article-nom-def-n","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"the","glosses":[{"segmentIds":["s1"],"text":"the; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-def-pl.json`**

```json
{"id":"article-nom-def-pl","languageId":"de","text":"die","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[diː]"}],"segments":[{"id":"s1","text":"die","kind":"word","pos":"article","features":{"case":"nominative","number":"plural","definiteness":"definite"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-def-pl.json`**

```json
{"expressionId":"article-nom-def-pl","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"los/las","glosses":[{"segmentIds":["s1"],"text":"los/las; artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-def-pl.json`**

```json
{"expressionId":"article-nom-def-pl","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"the","glosses":[{"segmentIds":["s1"],"text":"the; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-indef-m.json`**

```json
{"id":"article-nom-indef-m","languageId":"de","text":"ein","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[aɪ̯n]"}],"segments":[{"id":"s1","text":"ein","kind":"word","pos":"article","features":{"case":"nominative","number":"singular","definiteness":"indefinite","gender":"masculine"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-indef-m.json`**

```json
{"expressionId":"article-nom-indef-m","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"un","glosses":[{"segmentIds":["s1"],"text":"un; artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-indef-m.json`**

```json
{"expressionId":"article-nom-indef-m","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"a/an","glosses":[{"segmentIds":["s1"],"text":"a/an; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-indef-f.json`**

```json
{"id":"article-nom-indef-f","languageId":"de","text":"eine","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[ˈaɪ̯nə]"}],"segments":[{"id":"s1","text":"eine","kind":"word","pos":"article","features":{"case":"nominative","number":"singular","definiteness":"indefinite","gender":"feminine"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-indef-f.json`**

```json
{"expressionId":"article-nom-indef-f","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"una","glosses":[{"segmentIds":["s1"],"text":"una; artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-indef-f.json`**

```json
{"expressionId":"article-nom-indef-f","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"a/an","glosses":[{"segmentIds":["s1"],"text":"a/an; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-indef-n.json`**

```json
{"id":"article-nom-indef-n","languageId":"de","text":"ein","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[aɪ̯n]"}],"segments":[{"id":"s1","text":"ein","kind":"word","pos":"article","features":{"case":"nominative","number":"singular","definiteness":"indefinite","gender":"neuter"}}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-indef-n.json`**

```json
{"expressionId":"article-nom-indef-n","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"un/una (neutro alemán)","glosses":[{"segmentIds":["s1"],"text":"un/una (neutro alemán); artículo nominativo","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-indef-n.json`**

```json
{"expressionId":"article-nom-indef-n","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"a/an","glosses":[{"segmentIds":["s1"],"text":"a/an; nominative article","kind":"function"}]}
```

**`content/languages/de/expressions/article-nom-example.json`**

```json
{"id":"article-nom-example","languageId":"de","text":"Das ist ein Buch.","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[das ɪst aɪ̯n buːx]"}],"segments":[{"id":"s1","text":"Das","kind":"word","pos":"pronoun"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"ist","kind":"word","pos":"verb","features":{"person":"3","number":"singular","tense":"present","mood":"indicative","verb-form":"finite"},"lemmaId":"sein"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"ein","kind":"word","pos":"article","features":{"gender":"neuter","number":"singular","case":"nominative","definiteness":"indefinite"}},{"id":"s6","text":" ","kind":"space"},{"id":"s7","text":"Buch","kind":"word","pos":"noun","features":{"gender":"neuter","number":"singular","case":"nominative"}},{"id":"s8","text":".","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["ids-grammar","ids-case-inflection","halle-pronunciation"]}
```

**`content/languages/de/locales/es/expressions/article-nom-example.json`**

```json
{"expressionId":"article-nom-example","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"Es un libro.","glosses":[{"segmentIds":["s1"],"text":"eso (demostrativo)","kind":"meaning"},{"segmentIds":["s3"],"text":"es","kind":"meaning"},{"segmentIds":["s5"],"text":"un; indefinido neutro nominativo","kind":"function"},{"segmentIds":["s7"],"text":"libro","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/article-nom-example.json`**

```json
{"expressionId":"article-nom-example","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"That is a book.","glosses":[{"segmentIds":["s1"],"text":"that","kind":"meaning"},{"segmentIds":["s3"],"text":"is","kind":"meaning"},{"segmentIds":["s5"],"text":"a; neuter indefinite nominative article","kind":"function"},{"segmentIds":["s7"],"text":"book","kind":"meaning"}]}
```

### A.3 `dialogue-introduction`

**`content/languages/de/groups/dialogues/dialogue-introduction.md`**

```markdown
---
id: dialogue-introduction
languageId: de
groupId: dialogues
kind: dialogue
status: draft
conceptIds: [de/dialogues/dialogue-introduction]
prerequisites: [dialogues-overview, reply-wellbeing, give-name, give-age, give-residence]
expressionIds: [intro-hello-question]
exampleIds: [intro-conversation]
sourceIds: [goethe-exams, ids-word-order, halle-pronunciation]
revision: 1
---

```

**`content/languages/de/locales/es/cards/dialogue-introduction.md`**

```markdown
---
cardId: dialogue-introduction
locale: es
title: Presentación completa
status: draft
sourceRevision: 1
searchTerms: [Presentación completa, Hallo Wie heißt du]
---

## Definición

Una conversación informal permite saludar y pedir datos básicos como nombre, edad y lugar de residencia.

## Nota

Los turnos impares los dice Lea, los pares Andrés. Se usa du; en trato formal se cambia a Sie y se ajusta el verbo. El nombre propio conserva su escritura; su lectura propuesta debe confirmarse.
```

**`content/languages/de/locales/en/cards/dialogue-introduction.md`**

```markdown
---
cardId: dialogue-introduction
locale: en
title: Complete introduction
status: draft
sourceRevision: 1
searchTerms: [Complete introduction, Hallo Wie heißt du]
---

## Definition

An informal conversation allows people to greet one another and ask for basic information such as name, age and place of residence.

## Note

Lea speaks the odd-numbered turns and Andrés the even-numbered turns. The conversation uses du; formal address uses Sie with corresponding verb forms. The name keeps its spelling; its proposed pronunciation needs confirmation.
```

**`content/languages/de/examples/intro-conversation.json`**

```json
{"id":"intro-conversation","expressionIds":["intro-hello-question","intro-name-andres","intro-ask-age","intro-age-22","intro-ask-residence","intro-residence"],"prerequisiteIds":["give-name","give-age","give-residence","ask-name","ask-age","ask-residence"],"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"revision":1}
```

**`content/languages/de/locales/es/examples/intro-conversation.json`**

```json
{"exampleId":"intro-conversation","locale":"es","status":"draft","sourceRevision":1,"title":"Conversación de presentación"}
```

**`content/languages/de/locales/en/examples/intro-conversation.json`**

```json
{"exampleId":"intro-conversation","locale":"en","status":"draft","sourceRevision":1,"title":"Introduction conversation"}
```

**`content/languages/de/expressions/intro-hello-question.json`**

```json
{"id":"intro-hello-question","languageId":"de","text":"Hallo! Wie heißt du?","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[haˈloː viː haɪ̯st duː]"}],"segments":[{"id":"s1","text":"Hallo","kind":"word","pos":"interjection"},{"id":"s2","text":"!","kind":"punctuation"},{"id":"s3","text":" ","kind":"space"},{"id":"s4","text":"Wie","kind":"word","pos":"adverb"},{"id":"s5","text":" ","kind":"space"},{"id":"s6","text":"heißt","kind":"word","pos":"verb","features":{"person":"2","number":"singular","tense":"present"},"lemmaId":"heissen"},{"id":"s7","text":" ","kind":"space"},{"id":"s8","text":"du","kind":"word","pos":"pronoun","features":{"person":"2","number":"singular","case":"nominative","politeness":"informal"},"lemmaId":"second-person-singular"},{"id":"s9","text":"?","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"register":"informal"}
```

**`content/languages/de/locales/es/expressions/intro-hello-question.json`**

```json
{"expressionId":"intro-hello-question","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"¡Hola! ¿Cómo te llamas?","glosses":[{"segmentIds":["s1"],"text":"hola","kind":"meaning"},{"segmentIds":["s4"],"text":"cómo","kind":"meaning"},{"segmentIds":["s6","s8"],"text":"te llamas","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/intro-hello-question.json`**

```json
{"expressionId":"intro-hello-question","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"Hi! What’s your name?","glosses":[{"segmentIds":["s1"],"text":"hi","kind":"meaning"},{"segmentIds":["s4","s6","s8"],"text":"what’s your name?","kind":"meaning"}]}
```

**`content/languages/de/expressions/intro-name-andres.json`**

```json
{"id":"intro-name-andres","languageId":"de","text":"Ich heiße Andrés.","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[ɪç ˈhaɪ̯sə anˈdɾes]"}],"segments":[{"id":"s1","text":"Ich","kind":"word","pos":"pronoun","features":{"person":"1","number":"singular","case":"nominative"},"lemmaId":"first-person-singular"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"heiße","kind":"word","pos":"verb","features":{"person":"1","number":"singular","tense":"present"},"lemmaId":"heissen"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"Andrés","kind":"word","pos":"proper-noun"},{"id":"s6","text":".","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"register":"neutral"}
```

**`content/languages/de/locales/es/expressions/intro-name-andres.json`**

```json
{"expressionId":"intro-name-andres","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"Me llamo Andrés.","glosses":[{"segmentIds":["s1","s3"],"text":"me llamo","kind":"meaning"},{"segmentIds":["s5"],"text":"Andrés","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/intro-name-andres.json`**

```json
{"expressionId":"intro-name-andres","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"My name is Andrés.","glosses":[{"segmentIds":["s1","s3"],"text":"my name is","kind":"meaning"},{"segmentIds":["s5"],"text":"Andrés","kind":"meaning"}]}
```

**`content/languages/de/expressions/intro-ask-age.json`**

```json
{"id":"intro-ask-age","languageId":"de","text":"Wie alt bist du?","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[viː alt bɪst duː]"}],"segments":[{"id":"s1","text":"Wie","kind":"word","pos":"adverb"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"alt","kind":"word","pos":"adjective"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"bist","kind":"word","pos":"verb","features":{"person":"2","number":"singular","tense":"present"},"lemmaId":"sein"},{"id":"s6","text":" ","kind":"space"},{"id":"s7","text":"du","kind":"word","pos":"pronoun","features":{"person":"2","number":"singular","case":"nominative","politeness":"informal"},"lemmaId":"second-person-singular"},{"id":"s8","text":"?","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"register":"informal"}
```

**`content/languages/de/locales/es/expressions/intro-ask-age.json`**

```json
{"expressionId":"intro-ask-age","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"¿Cuántos años tienes?","glosses":[{"segmentIds":["s1","s3"],"text":"cuántos años (cómo de mayor)","kind":"meaning"},{"segmentIds":["s5","s7"],"text":"tienes (literalmente, eres)","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/intro-ask-age.json`**

```json
{"expressionId":"intro-ask-age","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"How old are you?","glosses":[{"segmentIds":["s1","s3"],"text":"how old","kind":"meaning"},{"segmentIds":["s5","s7"],"text":"are you","kind":"meaning"}]}
```

**`content/languages/de/expressions/intro-age-22.json`**

```json
{"id":"intro-age-22","languageId":"de","text":"Ich bin 22 Jahre alt.","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[ɪç bɪn ˈtsvaɪ̯ʊntˌtsvantsɪç ˈjaːʁə alt]"}],"segments":[{"id":"s1","text":"Ich","kind":"word","pos":"pronoun","features":{"person":"1","number":"singular","case":"nominative"},"lemmaId":"first-person-singular"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"bin","kind":"word","pos":"verb","features":{"person":"1","number":"singular","tense":"present"},"lemmaId":"sein"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"22","kind":"word","pos":"numeral"},{"id":"s6","text":" ","kind":"space"},{"id":"s7","text":"Jahre","kind":"word","pos":"noun","features":{"number":"plural"}},{"id":"s8","text":" ","kind":"space"},{"id":"s9","text":"alt","kind":"word","pos":"adjective"},{"id":"s10","text":".","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"register":"neutral"}
```

**`content/languages/de/locales/es/expressions/intro-age-22.json`**

```json
{"expressionId":"intro-age-22","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"Tengo 22 años.","glosses":[{"segmentIds":["s1","s3"],"text":"tengo (con sein)","kind":"meaning"},{"segmentIds":["s5"],"text":"22; zweiundzwanzig","kind":"meaning"},{"segmentIds":["s7"],"text":"años","kind":"meaning"},{"segmentIds":["s9"],"text":"de edad","kind":"function"}]}
```

**`content/languages/de/locales/en/expressions/intro-age-22.json`**

```json
{"expressionId":"intro-age-22","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"I’m 22 years old.","glosses":[{"segmentIds":["s1","s3"],"text":"I am","kind":"meaning"},{"segmentIds":["s5"],"text":"22; zweiundzwanzig","kind":"meaning"},{"segmentIds":["s7"],"text":"years","kind":"meaning"},{"segmentIds":["s9"],"text":"old","kind":"meaning"}]}
```

**`content/languages/de/expressions/intro-ask-residence.json`**

```json
{"id":"intro-ask-residence","languageId":"de","text":"Wo wohnst du?","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[voː voːnst duː]"}],"segments":[{"id":"s1","text":"Wo","kind":"word","pos":"adverb"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"wohnst","kind":"word","pos":"verb","features":{"person":"2","number":"singular","tense":"present"},"lemmaId":"wohnen"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"du","kind":"word","pos":"pronoun","features":{"person":"2","number":"singular","case":"nominative","politeness":"informal"},"lemmaId":"second-person-singular"},{"id":"s6","text":"?","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"register":"informal"}
```

**`content/languages/de/locales/es/expressions/intro-ask-residence.json`**

```json
{"expressionId":"intro-ask-residence","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"¿Dónde vives?","glosses":[{"segmentIds":["s1"],"text":"dónde","kind":"meaning"},{"segmentIds":["s3","s5"],"text":"vives","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/intro-ask-residence.json`**

```json
{"expressionId":"intro-ask-residence","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"Where do you live?","glosses":[{"segmentIds":["s1"],"text":"where","kind":"meaning"},{"segmentIds":["s3","s5"],"text":"do you live","kind":"meaning"}]}
```

**`content/languages/de/expressions/intro-residence.json`**

```json
{"id":"intro-residence","languageId":"de","text":"Ich wohne in Mexiko.","lang":"de-DE","revision":1,"readings":[{"system":"ipa","value":"[ɪç ˈvoːnə ɪn ˈmɛksiko]"}],"segments":[{"id":"s1","text":"Ich","kind":"word","pos":"pronoun","features":{"person":"1","number":"singular","case":"nominative"},"lemmaId":"first-person-singular"},{"id":"s2","text":" ","kind":"space"},{"id":"s3","text":"wohne","kind":"word","pos":"verb","features":{"person":"1","number":"singular","tense":"present"},"lemmaId":"wohnen"},{"id":"s4","text":" ","kind":"space"},{"id":"s5","text":"in","kind":"word","pos":"adposition"},{"id":"s6","text":" ","kind":"space"},{"id":"s7","text":"Mexiko","kind":"word","pos":"proper-noun"},{"id":"s8","text":".","kind":"punctuation"}],"audioIds":[],"synthesis":null,"sourceIds":["goethe-exams","ids-word-order","halle-pronunciation"],"register":"neutral"}
```

**`content/languages/de/locales/es/expressions/intro-residence.json`**

```json
{"expressionId":"intro-residence","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"Vivo en México.","glosses":[{"segmentIds":["s1","s3"],"text":"vivo","kind":"meaning"},{"segmentIds":["s5"],"text":"en","kind":"meaning"},{"segmentIds":["s7"],"text":"México","kind":"meaning"}]}
```

**`content/languages/de/locales/en/expressions/intro-residence.json`**

```json
{"expressionId":"intro-residence","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"I live in Mexico.","glosses":[{"segmentIds":["s1","s3"],"text":"I live","kind":"meaning"},{"segmentIds":["s5"],"text":"in","kind":"meaning"},{"segmentIds":["s7"],"text":"Mexico","kind":"meaning"}]}
```

## Anexo B. Lotes editoriales y orden de autoría

Orden topológico estable dentro de cada macrobloque, priorizando el orden del inventario cuando varias fichas están disponibles. Máximo 20 fichas por lote; se agrupan para revisión, no para prometer que cada lote sea público por sí solo. Todas las fichas previas siguen en el árbol completo. Un lote incompleto sigue `draft` y el verificador debe resolver referencias antes de integrar. Los IDs siguientes enumeran cada ficha exactamente una vez.

**B01.01 — 20 fichas:** `hello-world-overview`, `greet-and-ask-wellbeing`, `reply-wellbeing`, `ask-name`, `give-name`, `ask-age`, `give-age`, `ask-residence`, `give-residence`, `hello`, `goodbye`, `ask-origin`, `reply-origin`, `introduce-others`, `script-sounds-overview`, `alphabet`, `letters-umlaut-eszett`, `spell-name`, `vowels-length`, `vowels-front-rounded`.

**B01.02 — 20 fichas:** `diphthongs`, `vowels-schwa`, `ich-ach`, `s-z-ss`, `sch-sp-st`, `consonant-pairs`, `final-devoicing`, `r-variants`, `word-stress`, `intonation`, `capitalization`, `punctuation-basic`, `pronouns-overview`, `first-person-singular`, `second-person-singular`, `third-person-masculine`, `third-person-feminine`, `third-person-neuter`, `first-person-plural`, `second-person-plural`.

**B01.03 — 20 fichas:** `third-person-plural`, `subject-pronouns`, `pronoun-sie-contrast`, `verbs-overview`, `sein`, `sein-present`, `haben`, `haben-present`, `verb-present-regular`, `machen`, `sagen`, `moegen`, `gehen`, `essen`, `trinken`, `heissen`, `wohnen`, `nouns-overview`, `person`, `noun-gender`.

**B01.04 — 20 fichas:** `determiners-overview`, `articles-nominative`, `cases-overview`, `case-nominative`, `sentences-overview`, `basic-sentence`, `verb-second`, `subject-agreement`, `predicate-adjective`, `polarity-questions-overview`, `yes-no-answers`, `numbers-quantity-overview`, `numbers-zero-twenty`, `numbers-tens`, `age-numbers`, `phone-numbers`, `interjections-overview`, `thanks`, `apology`, `reactions-basic`.

**B01.05 — 6 fichas:** `thematic-vocabulary-overview`, `vocab-identity`, `daily-expressions-overview`, `ask-repeat`, `dialogues-overview`, `dialogue-introduction`.

**B02.01 — 20 fichas:** `verb-present-stem-change`, `verb-present-endings`, `noun-plural`, `zero-article`, `case-accusative`, `object-pronouns-acc`, `articles-accusative`, `verb-valency`, `kein-determiner`, `possessive-determiners`, `verb-first`, `verb-bracket`, `modal-verbs`, `moechten`, `separable-verbs`, `fronting`, `yes-no-questions`, `wh-questions`, `negation-nicht`, `negation-kein`.

**B02.02 — 20 fichas:** `short-answers`, `numbers-hundreds`, `prices`, `clock-formal`, `adjectives-overview`, `adjective-basic`, `adjective-predicative`, `adverbs-overview`, `adverbs-time`, `adverbs-frequency`, `adverbs-place`, `adverbs-manner`, `adpositions-overview`, `prepositions-accusative`, `conjunctions-overview`, `conjunction-coordinating`, `tense-aspect-mood-overview`, `present-uses`, `imperative`, `vocab-family`.

**B02.03 — 14 fichas:** `vocab-food`, `vocab-home`, `vocab-people`, `vocab-routine`, `vocab-days-months`, `vocab-city`, `ask-help`, `order-food`, `buy-pay`, `ask-time`, `preferences`, `dialogue-cafe`, `dialogue-family`, `text-a1-notice`.

**B03.01 — 20 fichas:** `aspiration`, `consonant-clusters`, `sentence-stress`, `vowel-spelling`, `ss-eszett`, `man-pronoun`, `inseparable-verbs`, `noun-gender-patterns`, `proper-names`, `mass-count-nouns`, `case-dative`, `object-pronouns-dat`, `reflexive-pronouns`, `indefinite-pronouns`, `verb-reflexive`, `verb-dative`, `noun-dative-plural`, `articles-dative`, `article-choice`, `demonstrative-determiners`.

**B03.02 — 20 fichas:** `demonstrative-pronouns`, `quantifiers`, `welcher-determiner`, `case-objects-contrast`, `subject-omission`, `object-order`, `negative-questions`, `clock-colloquial`, `measures`, `adjective-weak`, `ordinals`, `dates`, `adjective-mixed`, `adjective-strong`, `adjective-comparison`, `comparative-als-wie`, `adjective-irregular`, `adverbs-degree`, `prepositions-dative`, `verb-preposition`.

**B03.03 — 20 fichas:** `prepositions-location`, `adverbs-direction`, `prepositions-two-way`, `prepositions-motion-contrast`, `prepositions-contractions`, `prepositions-time`, `prepositions-origin`, `congratulations`, `word-formation-overview`, `compound-nouns`, `noun-suffixes`, `vocab-transport`, `vocab-clothes`, `vocab-weather`, `vocab-health`, `weather-expressions`, `ask-directions`, `appointments`, `health-visit`, `dialogue-directions`.

**B03.04 — 1 fichas:** `dialogue-doctor`.

**B04.01 — 20 fichas:** `werden`, `adverbial-order`, `adverbs-connective`, `conjunction-weil`, `subordinate-verb-final`, `conjunction-dass`, `participle-two`, `perfect-auxiliary`, `conjunction-wenn-als`, `preterite-basic`, `perfect-usage`, `future-one`, `konjunktiv-two-politeness`, `vocab-work`, `vocab-study`, `vocab-leisure`, `invitations`, `travel-problems`, `work-expressions`, `dialogue-trip`.

**B04.02 — 2 fichas:** `dialogue-work`, `text-a2-message`.

**B05.01 — 20 fichas:** `es-functions`, `possessive-pronouns`, `pronominal-adverbs`, `case-genitive`, `relative-pronouns`, `noun-n-declension`, `noun-genitive`, `articles-genitive`, `articles-all-cases`, `case-syncretism`, `infinitive-zu`, `comma-clauses`, `lassen`, `case-interrogatives`, `indirect-questions`, `decimals-fractions`, `approximate-quantity`, `adjective-genitive`, `adverbs-focus`, `prepositions-genitive`.

**B05.02 — 20 fichas:** `conjunction-obwohl`, `conjunction-ob`, `conjunction-purpose`, `conjunction-paired`, `conversation-markers`, `preterite-weak-strong`, `pluperfect`, `conjunction-time`, `aspect-lexical`, `conditional-hypothetical`, `compound-linking`, `adjective-formation`, `verb-formation`, `nominalized-infinitive`, `vocab-services`, `vocab-digital`, `vocab-emotions`, `opinions`, `complaint`, `formal-email`.

**B05.03 — 11 fichas:** `phone-call`, `mediation-basic`, `dialogue-b1-complaint`, `text-b1-narrative`, `text-b1-email`, `advanced-constructions-overview`, `relative-clauses`, `relative-preposition`, `passive-process`, `conditional-clauses`, `infinitive-purpose`.

**B06.01 — 20 fichas:** `spelling-compounds`, `nominalization-spelling`, `connected-speech`, `reciprocal-pronouns`, `verb-double-prefix`, `noun-gender-meaning`, `case-predicate-apposition`, `information-structure`, `ellipsis`, `negation-scope`, `adjective-series`, `adjective-complements`, `participle-adjectives`, `modal-particles`, `stance-adverbs`, `prepositions-postposed`, `prepositions-abstract`, `conjunction-contrast`, `interjection-register`, `konjunktiv-two-past`.

**B06.02 — 13 fichas:** `modal-perfect`, `verb-cluster-order`, `konjunktiv-one`, `future-two`, `nominalized-adjective`, `vocab-environment`, `passive-state`, `passive-impersonal`, `passive-alternatives`, `reported-speech`, `participial-attributes`, `relative-free`, `nominal-style`.

**B07.01 — 10 fichas:** `regional-pronunciation`, `abbreviations`, `vocab-society`, `vocab-economy`, `argumentation`, `presentation-expressions`, `dialogue-b2-debate`, `text-b2-news`, `text-b2-report`, `text-cohesion`.

**B08.01 — 16 fichas:** `funktionsverbgefuege`, `case-regional-variation`, `extraposition`, `conjunction-advanced`, `modal-epistemic`, `loanwords`, `vocab-academic`, `vocab-abstract`, `vocab-regional`, `formal-negotiation`, `mediation-complex`, `dialogue-c1-seminar`, `text-c1-academic`, `complex-clause-combining`, `hedging-evidentiality`, `academic-register`.

**B09.01 — 6 fichas:** `vocab-idioms`, `register-switch`, `pragmatic-implicature`, `dialogue-c2-nuance`, `advanced-style`, `text-c2-style`.

## Anexo C. Evidencia estática de B00

Comprobación local del inventario y las muestras (script auxiliar fuera de la entrega, no parte de la aplicación):

```text
groups_total=21
cards_total=339
common_concepts_mapped=25
local_concepts=314
unique_ids=PASS
card_prerequisite_references=PASS
card_dependency_dag=PASS
concept_dependency_dag_with_25_common_keys=PASS
no_prerequisites_from_later_blocks=PASS
block_counts={"B01": 86, "B02": 54, "B03": 61, "B04": 22, "B05": 51, "B06": 33, "B07": 10, "B08": 16, "B09": 6}
sample_cards=3
sample_expressions=17
sample_expression_localizations=34
sample_examples=3
sample_segment_concat_and_gloss_refs=PASS
sample_paradigm_cells=PASS
repo_content_verify_language=NOT_RUN
repo_content_validate_generate=NOT_RUN
human_linguistic_review=NOT_PERFORMED
verified_audio=0
standards_verified=0
```

Esta comprobación confirma consistencia estructural del diseño, no validez semántica de cada ficha ni compatibilidad certificada del compilador. Los bloques reales deben pasar las comprobaciones de §7.


## 9. Registro de entrega B01 — 2026-12-12

**Registro histórico de B01 (versión 0.2):** los estados y conteos de esta sección corresponden al cierre anterior. B02 se registra en el anexo siguiente.

**Estado:** finalización de autoría de B01, no aprobación lingüística humana ni publicación. Los 86 IDs del anexo B se mantienen exactamente, así como sus tipos, grupos, conceptos y prerrequisitos. Los 339 IDs planificados no se renumeran. Se entregan los cinco lotes como un árbol completo nuevo, sin fichas vacías ni registros de B02–B09.

| Métrica | B01 entregado |
|---|---:|
| Fichas originales | 86 |
| Grupos activos (uno local, `cases`) | 14 |
| Expresiones originales con lectura IPA | 384 |
| Ejemplos, incluidas secuencias de diálogo | 177 |
| Paradigmas | 7 |
| Conceptos propios | 61 |
| Mapeos comunes | 25 |
| Localizaciones de ficha (ES + EN) | 172 |
| Localizaciones de expresión (ES + EN) | 768 |
| Localizaciones de ejemplo (ES + EN) | 354 |
| Glosas localizadas | 1 848 |
| Ayudas fonéticas localizadas | 1 092 |
| Fuentes registradas | 25 |
| Archivos de contenido | 1 948 |

Los originales y sus localizaciones tienen revisión de contenido `1` (o `sourceRevision: 1`) y estado `draft` donde lo admite el contrato. Las expresiones y ejemplos no tienen campo `status` en v1. No se declara ninguna revisión humana. Se usan `de-DE`, `Latn` y `ipa`; la IPA entre corchetes es una lectura editorial amplia, no una transcripción de una grabación real. Las notas fonéticas focalizan articulaciones en cada idioma. En el caso del nombre Andrés se conserva una pronunciación hispánica de referencia; la lectura de nombres propios admite variación individual. `audioIds: []` y `synthesis: null` mantienen desactivada la síntesis para los originales de este candidato, a la espera de revisión. No se aportan binarios ni permisos de audio inventados.

El registro `sources.json` contiene las fuentes efectivamente consultadas en B01, incluyendo las páginas específicas de grammis, la norma ortográfica de 2024, el portal de pronunciación, el examen A1 y el volumen complementario MCER 2020. Como contraste adicional se consultaron [Redemittel und Grammatik, Kapitel 1](https://lernen.goethe.de/deutschonline/A1/PDF/DE/deutschonline_Redemittel_und_Grammatik_1.pdf) de Goethe y [Grammatikübersicht Nicos Weg A1](https://static.dw.com/downloads/59835913/grammatikuebersicht-nicos-weg-a1.pdf) de Deutsche Welle. El alcance individual y las restricciones de reutilización se especifican en cada registro de fuente; no se redistribuyen los materiales.

B01 corresponde a la presentación básica, datos personales, fórmulas sociales, petición de repetición, reconocimiento de números, escritura, pronunciación, presente inicial y nominativo. La cobertura oficial A1 es parcial: B02 sigue pendiente; no se asigna un porcentaje ni se identifica cada ficha con un descriptor oficial. No se incorporan `standards.json` ni `exercises.json` en esta entrega base, de acuerdo con §4 y la guía. El informe `evidencia.md` incluye la trazabilidad de A1 y los comandos pendientes.

**Verificación:** las comprobaciones independientes locales de campos, referencias, NFC, DAG, paradigmas, mapeos, segmentación y localizaciones han pasado. No equivalen a `npm run content:verify-language` ni a una evaluación lingüística humana. Se consultó el repositorio en modo lectura: rama `main`, HEAD recuperado `002108fa8e18dd04b798be9b08dd8b0989533d77`; blob del esquema v1 `43604b487800b032e6e47f841abba4c4600aa088`; el directorio `de` no existía en el listado consultado. Debe repetirse la comparación con la base vigente al integrar. Se conserva la separación entre contenido, SDD e informes. No se modificaron el repositorio ni los contratos transversales. B02 no iniciado.


## Anexo — Cierre editorial de B02 (versión 0.3)

**Registro histórico:** los estados y conteos de esta sección corresponden a la entrega anterior. B03 se registra en el anexo siguiente.

**Fecha:** 2026-12-12. **Estado:** redacción completa en `draft`, no revisión humana ni publicación. La entrega acumulativa parte exactamente de `IDiom-de-B01.zip`; incluye B01 y B02. No se inicia B03. Se conservan los 339 IDs, los tipos, grupos, conceptos y dependencias de inventario. Se mantiene el perfil `de`, `Latn`, `de-DE`, IPA, `es`/`en`, y no se modifican registros comunes.

### Alcance y trazabilidad

| Lote | Fichas | Resultado |
|---|---:|---|
| B02.01 | 20 | Acusativo, pronombres objeto, flexión presente, plural, determinación, valencia, modales, separables, marco verbal, preguntas, negación. |
| B02.02 | 20 | Respuestas breves, cardinales, precios, horarios, adjetivos, adverbios, preposiciones con acusativo, coordinación, presente, imperativo y familia. |
| B02.03 | 14 | Alimentos, vivienda, personas, rutina, calendario, ciudad, peticiones, compras, preferencias, dos diálogos y un aviso propio. |
| Total B02 | 54 | Redacción completa de todos los originales, localizaciones y ejemplos. |

Se incorporan 539 expresiones nuevas y 158 ejemplos nuevos, con 13 expresiones de B01 referenciadas de nuevo sin modificar su contenido. Hay ocho paradigmas nuevos: pronombres de acusativo, cambios de raíz (fahren, essen, lesen), seis modales en presente, plural, artículos nominativo/acusativo, kein, posesivos nominativo/acusativo y formas de petición/imperativo. Las formas formales se agrupan pedagógicamente con el imperativo sin afirmar identidad morfológica: `Seien Sie` lleva Konjunktiv I; las formas ordinarias de trato formal son sincréticas. El dativo de `mir helfen`, `mit Karte`, `am Freitag` e `im Januar` se anticipa como fórmula fija, no como enseñanza completa de B03. La posición de `nicht` depende del foco y del predicado; no se impone un final universal. El plural se aprende por lema; se distinguen cantidad, género y caso. La transcripción es IPA segmental amplia de referencia alemana, no una grabación ni una transcripción comprobada de habla espontánea. Glosas agrupadas explican expresiones fijas y partes discontinuas, sin eliminar las glosas por palabra.

### Orden, preservación y entrega

Se amplía `profile.groupOrder` con `adjectives`, `adverbs`, `adpositions`, `conjunctions`, `tense-aspect-mood` respetando el orden del perfil completo y el orden relativo anterior. Se añaden 54 conceptos locales; los 25 mapeos compartidos, `groups.json`, los dos diccionarios de notas y todas las fichas, expresiones, ejemplos y localizaciones previas permanecen iguales byte por byte. Los registros anteriores de `concepts.json` y `sources.json` se conservan íntegros; solo se añaden entradas. Para `numbers-hundreds` se asigna `order: 31` en lugar del 29 derivado del inventario, ya ocupado por `age-numbers`; esto preserva los órdenes de B01 y evita colisión, sin alterar ID ni dependencias. La ordenación final del compilador sigue pendiente de comprobación. Se archivan los informes de B01 en `historial/B01/`, fuera del árbol de idioma.

### Fuentes y estándares

Se registran 23 nuevas referencias con fecha, alcance y evidencia en `sources.json`, conservando las 25 anteriores. Se contrastaron páginas de grammis/IDS sobre [modales](https://grammis.ids-mannheim.de/systematische-grammatik/380), [marco verbal](https://grammis.ids-mannheim.de/systematische-grammatik/1241), [posesivos](https://grammis.ids-mannheim.de/progr@mm/5308), [plural](https://grammis.ids-mannheim.de/progr@mm/4065), [negación](https://grammis.ids-mannheim.de/systematische-grammatik/788) y [formas de petición](https://grammis.ids-mannheim.de/systematische-grammatik/290), junto con los [objetivos A1 Goethe](https://www.goethe.de/ins/de/de/prf/gzsd1.cfm). Se usaron además extractos de páginas institucionales de gramática, preposiciones, interrogativos, coordinación, presente, flexión y práctica cotidiana. No se reproducen listas ni ejercicios oficiales, corpus, capturas, tablas o grabaciones. La consulta individual de diccionario de pronunciación y revisión humana sigue pendiente. No se afirma una licencia de redistribución de las fuentes externas. La tabla de correspondencia de `evidencia.md` es orientativa, no mapeo oficial exhaustivo. El inventario A1 del SDD (140 fichas) se ha redactado, pero el dominio A1, las destrezas productivas, comprensión auditiva, escritura libre, derechos y denominadores del MCER no quedan certificados.

### Estado de comprobación

Las comprobaciones independientes de contenido acumulado pasaron (67 533 aserciones). Se verificó además la conservación byte a byte de 1 945 de los 1 948 archivos de contenido de B01; los tres agregados restantes se ampliaron sin retirar sus registros. Se reconsultaron el esquema y los grupos/conceptos comunes del repositorio y se obtuvieron los mismos hashes de blob del registro anterior; la consulta de `de/profile.json` volvió a dar 404. Se toma el ZIP aportado como base autoritativa de esta entrega, sin suponer estado de integración en otras ramas. No se ejecutó el validador oficial ni el generador; tampoco pruebas de UI o de voz. Se mantienen las revisiones 1 y el estado `draft`, `audioIds: []` y `synthesis: null`. No se crean `standards.json`, `exercises.json` ni `publication.json` sin encargo específico ni evidencia necesaria. No se modifica software ni el repositorio. El bloque B03 está pendiente de autorización.


## Anexo — Cierre editorial de B03 (versión 0.4)

**Fecha:** 2026-12-12. **Estado:** redacción íntegra de B03; candidato acumulativo `draft`. Base exacta: `IDiom-de-B02.zip`. No se inicia B04. Se conservan los 339 IDs planificados, tipos, grupos, claves de concepto y dependencias del inventario. Se mantiene el perfil `de`, `Latn`, `ltr`, `de-DE`, IPA y locales `es`, `en`.

| Lote | Fichas | Alcance |
|---|---:|---|
| B03.01 | 20 | Fonética, ortografía, género, dativo, pronombres y determinantes. |
| B03.02 | 20 | Referencia y cuantificación, objetos, interrogación negativa, tiempo, medidas, declinación, comparación y régimen. |
| B03.03 | 20 | Espacio, dirección, tiempo, formación de palabras, léxico y actos cotidianos; diálogo de orientación. |
| B03.04 | 1 | Consulta ficticia y cita de seguimiento, con tareas de recepción y producción. |
| Total | 61 | Todas las fichas de B03 redactadas; 201 de 339 acumuladas. |

### Decisiones de contenido

Se añaden 599 expresiones y 143 ejemplos, 14 paradigmas, 61 conceptos propios, un grupo propio y 34 fuentes. Se reutilizan 17 expresiones anteriores sin modificación. Los paradigmas incorporan los casos nominativo, acusativo y dativo cuando corresponden; el genitivo se reserva a su bloque previsto. Los artículos indefinidos carecen de plural propio (celda nula); las construcciones con kein y posesivos sí tienen plural. Los adjetivos distinguen concordancia débil, mixta y fuerte; los ordinales incluyen 1–21 y 100 con el sustantivo Tag y las dos construcciones de referencia. La tabla de Wechselpräpositionen compara las nueve preposiciones en usos espaciales: posición vs destino, no movimiento vs inmovilidad; los complementos lexicalizados mantienen su régimen. Se distingue el dativo singular/plural y la alternancia de sufijos, con plurales léxicos de referencia. El contraste con español o inglés se localiza sin tratar las traducciones como equivalencias palabra por palabra. Las conversaciones son originales y las de salud no ofrecen diagnóstico ni recomendaciones clínicas. La escritura suiza sin ß se menciona como contraste; la variante de referencia sigue siendo de Alemania. La aspiración selectiva [ʰ] y las ayudas de pronunciación se explican sin atribuir grabación ni contorno melódico verificado. Las lecturas son transcripciones segmentales editoriales amplias, sujetas a cotejo individual.

### Orden, preservación y entrega

Se activa el grupo propio `word-formation` (`order: 21`) con su `word-formation-overview`. Su etiqueta UI se propone fuera del contenido. Se conserva el orden relativo de todos los grupos anteriores y se añaden únicamente conceptos y fuentes nuevos a las listas agregadas. Los 25 mapeos comunes, notas de mapeo, fichas, originales, ejemplos y localizaciones de B01–B02 no cambian byte por byte. De 4 201 archivos anteriores de contenido, 4 197 permanecen idénticos y 4 agregados (`profile.json`, `groups.json`, `concepts.json`, `sources.json`) se amplían. Se conservan los registros anteriores de dichos agregados. Los informes B02 se archivan en `historial/B02/` junto con los de B01.

### Evidencia, estándares y estado

Se contrastaron páginas de [grammis/IDS sobre flexión adjetival](https://grammis.ids-mannheim.de/progr%40mm/4067), [pronombres](https://grammis.ids-mannheim.de/progr%40mm/4062), [preposiciones alternantes](https://grammis.ids-mannheim.de/progr%40mm/6858), [régimen verbal](https://grammis.ids-mannheim.de/progr%40mm/6734), [negación en preguntas](https://grammis.ids-mannheim.de/progr%40mm/6859), reglas ortográficas del Rat, objetivos [Goethe A2](https://www.goethe.de/ins/de/es/prf/gzsd2.cfm), Atlas zur deutschen Alltagssprache y una referencia académica sobre fonética. La modalidad exacta de consulta (página, extracto indexado o resumen) figura por fuente. No se copian tablas, ejercicios oficiales, corpus ni audio. No se presupone permiso de redistribución. A2 inicial es una asignación editorial orientativa; B04 aún está pendiente y el dominio del MCER no está certificado.

La auditoría local pasó 113 615 aserciones, incluidas las de preservación, sin sustituir al validador oficial. Se comprobó de nuevo por lectura del repositorio el esquema v1 y los registros comunes: mismos hashes de blob que en B02. El perfil alemán sigue devolviendo 404 en la rama predeterminada consultada. No se verifican otras ramas ni el estado de integración posterior. No se ejecutó el validador oficial ni el generador, ni se efectuó revisión lingüística humana o pruebas de UI/audio. Todos los nuevos registros mantienen `draft`, revisión 1, `audioIds: []`, `synthesis: null`. No se generan ejercicios/estándares/publicación transversales sin evidencia y encargo; la tarea de recepción y producción está en la ficha de síntesis. B04 queda sin iniciar.
