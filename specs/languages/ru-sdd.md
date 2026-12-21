# IDiom — SDD particular de ruso

**Versión:** 0.4.0 · **Fecha:** 2026-12-12 (America/Mexico_City) · **Estado:** B01–B03 redactados íntegramente, `draft`; no publicación. B04–B12 permanecen planificados.  
**Idioma:** ruso (`ru`) · **Ruta de destino:** `specs/languages/ru/ru-sdd.md` · **Contrato:** contenido v1.  
**Responsabilidad:** originales rusos y localizaciones `es`/`en`; ningún cambio de software ni de contratos comunes.

## 1. Punto de partida, alcance y fuentes

### 1.1. Objetivo y variante

IDiom será un repertorio consultable y acumulativo de ruso como lengua extranjera. No presupone conocimientos de cirílico ni de lingüística. La secuencia sirve para aprender y recordar, sin bloquear el acceso directo a una ficha. Se enseña ruso estándar contemporáneo (русский литературный язык), con una pronunciación de referencia urbana estándar y variantes aceptadas cuando sean pertinentes; no se toma una realización regional como universal. Ruso es una lengua eslava oriental indoeuropea, de escritura cirílica, con flexión nominal, concordancia, conjugación y aspecto verbal. La distinción de consonantes duras/blandas, la posición léxica del acento y la reducción vocálica son esenciales [R01–R05].

El núcleo será funcional A1–B1, seguido por B2 y repertorios avanzados C1–C2. Los niveles aquí son objetivos de diseño, no cobertura certificada ni una lista cerrada de palabras de examen. El catálogo incluirá funciones comunicativas, léxico, morfología, sintaxis, ortografía, pronunciación, registro, comprensión de textos y conversaciones. No pretende enumerar todos los lemas de un diccionario, dialectos, ruso histórico o eslavo eclesiástico. Los bloques avanzados podrán ampliarse tras auditar los mínimos oficiales. La producción libre, la comprensión auditiva real y la competencia sociolingüística necesitan evidencia independiente.

| Campo de perfil | Propuesta |
|---|---|
| `id`, `tag` | `ru`, `ru` (BCP 47; escritura habitual cirílica) |
| `script`, `direction` | `Cyrl`, `ltr` |
| `voiceLocales` | `["ru-RU"]`; selección efectiva y disponibilidad a cargo de la plataforma |
| `defaultReadingSystems` | `["scientific-transliteration", "stress", "ipa"]` (nombres editoriales propuestos, cadenas admitidas por el esquema; confirmar UX con mantenedor) |
| `availableLocales` | `["es", "en"]` |
| `status` | `draft` |
| `groupOrder` | Orden final de §2; en cada entrega incluir únicamente grupos activos con overview real |

`lang` de las expresiones será `ru`. El código de voz no identifica una certificación dialectal. Español de explicación comprensible en México y en otros países, e inglés internacional natural. Se incluyen términos rusos cuando aportan autonomía al lector: падеж (caso / case), вид (aspecto / aspect), ударение (acento / stress). No se traduce automáticamente el original al cambiar el locale.

### 1.2. Base del proyecto efectivamente consultada

| Fuente | Evidencia y alcance | Decisión |
|---|---|---|
| `guia-integracion-contenido.md` (adjunta) | Completa, contrato v1 referenciado al commit `1889955`, §§1–7 | Rutas, identidad, estados, fuentes, revisiones, entrega acumulativa, comandos. |
| `specs/idiom-sdd.md` | GitHub, blob `a2b94f5efb1a523189e62351886c9b29320acfbe`; producto, decisiones, arquitectura, publicación y requisitos | D08–D20, consulta libre y corpus editorial separado. |
| `specs/curriculum/master-curriculum.md` | GitHub, blob `d1a06f3ef9325091d9b7db5cd91d53155c224e40`; núcleo y ampliación | 25 intenciones, 19 grupos comunes; ampliaciones por idioma. |
| `content/curriculum/groups.json` / `concepts.json` | GitHub, blobs `93a265df460cbf05a275bdd19ff2ca0485da9325` y `1b952cfc06b1945a602a133936888b4fbc6f2e60`; arreglos completos | IDs existentes, claves de conceptos y dependencias originales. Los otros grupos no tienen conceptos comunes registrados en esta copia. |
| `content/manifest.json` | GitHub, blob `968d1a16bd706979698b4768cd2a3790fc494891`; v1, es/en, prioridad piloto/fr/ru/de | No alterar prioridades ni locales transversales. |
| `schemas/content-v1.schema.json` | GitHub, blob `43604b487800b032e6e47f841abba4c4600aa088`; se inspeccionaron definiciones de perfil, ficha, expresión, segmento, lectura, fuente, concepto y mapeo | Prevalece sobre ejemplos de documentación. No añadir propiedades de planificación al contenido. |
| `specs/guides/guia-sdd-idiomas.md`, `contrato-de-entrega-v1.md` | GitHub, blobs `7301e98ed431fd926a964b3e4a751765ab8a8b92`, `72e37b705eda4f1364f8096d7f8183e46be3f89f`; guía completa y campos/rutas del contrato | Estructura de este SDD; revisión previa a integración. |
| `specs/core/{content-contract-sdd,language-services-sdd,learning-standards-sdd,platform-sdd,dependency-policy}.md` | GitHub: secciones de identidad, audio, estándares, navegación y derechos; lectura íntegra del SDD de aprendizaje, parcial de los demás | No introducir motor, evaluador, traducción remota ni cambios de interfaz. |
| `src/domain/reading/annotations.mts` | GitHub, blob `db7008cd3c0de1d8fd36dae737dc556509ae87e5`; categorías de render es/en | POS existentes; rasgos adicionales textuales y consistentes. |
| `content/languages/` y `content/languages/zh-hans/profile.json` | Listado de GitHub: solo `zh-hans`; `ru/profile.json` devolvió 404; perfil de piloto en draft | No se observó árbol ruso en la rama predeterminada consultada. Reconciliar con el HEAD vigente al comenzar B01. |
| `Idioma esquema.zip` | Leídos los 26 Markdown (README + 25 fichas; siete vacías), excluidos metadatos de macOS y Obsidian | Trazabilidad de §3; analogía acumulativa, no gramática universal. |
| Guías AllDoc y SDD de lenguajes; ZIP DSA | Guías adjuntas y listado de archivo DSA; precedente metodológico, no fuente lingüística | Fichas breves, claves estables y desarrollo por puntos. No trasladar contratos de programación ni datasets. |

Las lecturas GitHub fueron de la rama predeterminada, por archivo, no de un checkout atómico; los blobs identifican lo consultado. No se modificó el repositorio. El árbol de planificación es nuevo; no se afirma que esté integrado ni validado por Codex. Para revisión de cambios concurrentes se necesita un snapshot único antes de materializar B01.

### 1.3. Transformación del esquema de origen

- Paso 1: ocho intenciones exactas (saludo/bienestar, respuesta, nombre, edad, residencia) se enseñan primero como expresiones completas, distinguiendo trato formal e informal. Los casos y el verbo se explican de manera mínima al anticiparlos.
- Paso 2: ocho pronombres de sujeto; `мы` y `они` corresponden a *we/they*, no *us/them*. `оно` remite a un antecedente neutro; no es traducción de todo *it* o «eso». `вы` sirve tanto para plural como para tratamiento formal singular.
- Paso 3: `быть` no se conjuga como *be* en presente nominal habitual; se separan cópula cero, existencia y tiempo. Tener, hacer, decir, gustar, ir, comer y beber (siete archivos vacíos) reciben destinos explícitos. Se introduce la elección de aspecto y el régimen, sin forzar una palabra por cada verbo español.
- Paso 4: `человек` y plural `люди`; `Я человек.` es una combinación gramatical, pero una presentación con profesión suele ser más informativa. El ruso no necesita artículo indefinido; la determinación se estudia por contexto y recursos propios.

### 1.4. Criterios de exactitud y derechos

Norma y ortografía: Gramota y repertorios académicos; descripción: gramáticas universitarias y JIPA; uso contemporáneo: corpus НКРЯ; examen: centro autorizado y documentos normativos; marco general: Consejo de Europa. Las fuentes de §8 fueron consultadas con el alcance allí indicado, no todos sus capítulos ni todas sus ediciones. Los ejemplos de este SDD son originales de trabajo, no extractos de manuales. No se copian listas mínimas, ejercicios oficiales, diccionarios, audios ni concordancias de corpus. Acceso público no implica licencia. Política D19: CC BY-NC 4.0 es candidata para contenido de titularidad acreditada, no una licencia asumida para fuentes ajenas. Si no hay permiso explícito de redistribución, conservar solamente referencias, hechos lingüísticos y redacción propia. No scrape/crawl masivo de material protegido. Registrar permisos reales de cada audio y recursos derivados.

## 2. Temario e inventario editorial

### 2.1. Diseño y reglas de identidad

Se utilizan los 19 grupos comunes exactamente como están registrados. Se proponen tres grupos locales: `noun-cases`, `motion-verbs`, `word-formation`. Razón: los casos afectan varias categorías y requieren consulta transversal; los verbos de movimiento combinan dirección, transporte, prefijación y aspecto; la formación léxica no debe dispersarse en morfología flexiva. No se agregan a `content/curriculum/`. Solicitar únicamente etiquetas de interfaz `language.ru.label` (Ruso / Russian), `group.noun-cases.label`, `group.motion-verbs.label`, `group.word-formation.label` con los títulos de esta sección, comprobando antes las existentes.

En el orden final de consulta cada grupo empieza por **Definición / Definition** (`<grupo>-overview`), no por un ID repetido `definicion`. Todos los IDs de ficha son únicos en `ru`, y las rutas se generan. El orden pedagógico de entrega es por bloques B01–B11, no necesariamente el orden del menú. Las fichas de gramática y léxico pueden consultarse independientemente. No crear páginas vacías para material aún no entregado.

**Convención de inventario:** cada fila especifica ID estable propuesto, título de trabajo (las versiones inglesas se redactarán al producir cada ficha), `kind`, bloque, dependencias locales explícitas y concepto. Se distingue `overview`, `lexeme`, `expression`, `rule`, `paradigm`, `script`, `sound`, `dialogue`. Los IDs de concepto común de las 25 intenciones son exactos; las demás fichas de detalle reciben clave propia propuesta `ru/<grupo>/<id-ficha>`. Las introducciones no necesitan concepto artificial (`conceptIds: []`). Las claves de concepto propio se materializarán en `concepts.json` con intención, tipo, orden y dependencias de concepto (no de ficha). Los conceptos comunes conservan sus dependencias registradas. Para traducir dependencias locales a conceptos, omitir las introducciones sin concepto y conservar las dependencias conceptuales válidas; no modificar el DAG común. Las dependencias de ficha son IDs locales, no claves de concepto. Las de ejemplo se ajustan a las piezas usadas. La ficha overview es requisito de cada hoja del grupo, aunque no restricción de navegación. Las filas son propuestas de diseño, no un archivo de contenido ni un nuevo formato del compilador.


**Inventario:** 22 grupos (19 comunes y 3 propios), **434 fichas**, con 22 introducciones. 25 conceptos comunes y 387 conceptos de detalle propios propuestos. Las fichas adicionales que amplían una intención común (p. ej., `formal-vy`) conservan su concepto propio y pueden añadir el común.

| Orden del catálogo | Grupo | Tipo | Fichas | Primer bloque |
|---:|---|---|---:|---|
| 1 | `hello-world` — Hola Mundo / Hello World | común | 13 | B01 |
| 2 | `script-sounds` — Escritura y pronunciación / Script and pronunciation | común | 30 | B01 |
| 3 | `pronouns` — Pronombres / Pronouns | común | 24 | B02 |
| 4 | `verbs` — Verbos / Verbs | común | 30 | B02 |
| 5 | `nouns` — Sustantivos / Nouns | común | 16 | B02 |
| 6 | `noun-cases` — Casos y declinación / Cases and declension | propio | 27 | B03 |
| 7 | `adjectives` — Adjetivos / Adjectives | común | 19 | B03 |
| 8 | `adverbs` — Adverbios / Adverbs | común | 11 | B03 |
| 9 | `determiners` — Determinación / Determination | común | 12 | B03 |
| 10 | `adpositions` — Relaciones y preposiciones / Adpositions | común | 19 | B03 |
| 11 | `conjunctions` — Conectores / Conjunctions | común | 13 | B03 |
| 12 | `interjections` — Interjecciones y cortesía / Interjections and politeness | común | 6 | B01 |
| 13 | `numbers-quantity` — Números y cantidad / Numbers and quantity | común | 21 | B03 |
| 14 | `sentences` — Estructura de oraciones / Sentence structure | común | 15 | B02 |
| 15 | `polarity-questions` — Afirmación, negación y preguntas / Polarity and questions | común | 13 | B02 |
| 16 | `tense-aspect-mood` — Tiempo, aspecto y modo / Tense, aspect and mood | común | 22 | B05 |
| 17 | `motion-verbs` — Verbos de movimiento / Motion verbs | propio | 20 | B06 |
| 18 | `thematic-vocabulary` — Vocabulario temático / Thematic vocabulary | común | 31 | B03 |
| 19 | `daily-expressions` — Expresiones cotidianas / Daily expressions | común | 24 | B03 |
| 20 | `dialogues` — Conversaciones y textos / Dialogues and texts | común | 25 | B01 |
| 21 | `advanced-constructions` — Construcciones avanzadas / Advanced constructions | común | 29 | B08 |
| 22 | `word-formation` — Formación de palabras / Word formation | propio | 14 | B08 |

### 2.2. Árbol de fichas y dependencias

#### Hola Mundo / Hello World — `hello-world`

Base de contraste: R04/R05/R08. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/hello-world/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `hello-world-overview` | Definición / Definition | overview | B01 | — | — |
| `greet-and-ask-wellbeing` | Saludar y preguntar cómo estás | expression | B01 | `hello-world-overview` | **C** `hello-world/greet-and-ask-wellbeing` |
| `reply-wellbeing` | Responder sobre el bienestar | expression | B01 | `hello-world-overview`, `greet-and-ask-wellbeing` | **C** `hello-world/reply-wellbeing` |
| `ask-name` | Preguntar el nombre | expression | B01 | `hello-world-overview` | **C** `hello-world/ask-name` |
| `give-name` | Presentarse por el nombre | expression | B01 | `hello-world-overview`, `ask-name` | **C** `hello-world/give-name` |
| `ask-age` | Preguntar la edad | expression | B01 | `hello-world-overview` | **C** `hello-world/ask-age` |
| `give-age` | Dar la edad | expression | B01 | `hello-world-overview`, `ask-age` | **C** `hello-world/give-age` |
| `ask-residence` | Preguntar dónde vive alguien | expression | B01 | `hello-world-overview` | **C** `hello-world/ask-residence` |
| `give-residence` | Indicar residencia | expression | B01 | `hello-world-overview`, `ask-residence` | **C** `hello-world/give-residence` |
| `hello` | Hola y saludos según hora | expression | B01 | `hello-world-overview` | propio |
| `goodbye` | Despedirse | expression | B01 | `hello-world-overview` | propio |
| `thanks` | Agradecer | expression | B01 | `hello-world-overview` | propio |
| `introduce-others` | Presentar a otra persona | expression | B01 | `hello-world-overview`, `give-name` | propio |

#### Escritura y pronunciación / Script and pronunciation — `script-sounds`

Base de contraste: R01/R02/R03/R15. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/script-sounds/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `script-sounds-overview` | Definición / Definition | overview | B01 | — | — |
| `cyrillic-alphabet` | Las 33 letras | script | B01 | `script-sounds-overview` | propio |
| `lookalikes` | Letras parecidas a las latinas | script | B01 | `script-sounds-overview` | propio |
| `vowel-letters` | Diez grafías vocálicas | script | B01 | `script-sounds-overview` | propio |
| `consonant-letters` | Veintiuna grafías consonánticas | script | B01 | `script-sounds-overview` | propio |
| `soft-hard-sign` | Ь y Ъ | script | B01 | `script-sounds-overview` | propio |
| `yo-letter` | Е y Ё | script | B01 | `script-sounds-overview` | propio |
| `word-stress` | Acento léxico | sound | B01 | `script-sounds-overview`, `vowel-letters` | propio |
| `syllables` | Sílabas y división | sound | B01 | `script-sounds-overview`, `vowel-letters` | propio |
| `palatalization` | Consonantes duras y blandas | sound | B01 | `script-sounds-overview`, `consonant-letters` | propio |
| `vowel-y-i` | Ы e И | sound | B01 | `script-sounds-overview`, `palatalization`, `vowel-letters` | propio |
| `vowel-reduction` | Reducción de О y А y de vocales átonas tras blandas | sound | B01 | `script-sounds-overview`, `word-stress` | propio |
| `hushing-sounds` | Ж Ш Ч Щ | sound | B01 | `script-sounds-overview`, `consonant-letters` | propio |
| `affricates` | Ц y Ч | sound | B01 | `script-sounds-overview`, `consonant-letters` | propio |
| `velar-and-r` | Х y Р | sound | B01 | `script-sounds-overview`, `consonant-letters` | propio |
| `final-devoicing` | Ensordecimiento final | sound | B01 | `script-sounds-overview`, `consonant-letters` | propio |
| `voicing-assimilation` | Asimilación de sonoridad | sound | B01 | `script-sounds-overview`, `final-devoicing` | propio |
| `basic-intonation` | Entonación declarativa e interrogativa | sound | B01 | `script-sounds-overview` | propio |
| `romanization` | Transliteración científica | script | B01 | `script-sounds-overview`, `cyrillic-alphabet` | propio |
| `keyboard-handwriting` | Teclado y cursiva | script | B01 | `script-sounds-overview` | propio |
| `punctuation-basic` | Puntuación básica | script | B01 | `script-sounds-overview` | propio |
| `stress-mobility` | Acento móvil en flexión | sound | B06 | `script-sounds-overview`, `word-stress`, `palatalization` | propio |
| `consonant-clusters` | Grupos consonánticos y consonantes no pronunciadas | sound | B06 | `script-sounds-overview`, `word-stress`, `palatalization` | propio |
| `pronunciation-endings` | Pronunciación de -ого/-его y -тся/-ться | sound | B06 | `script-sounds-overview`, `word-stress`, `palatalization` | propio |
| `connected-speech` | Palabras fonéticas y ritmo | sound | B06 | `script-sounds-overview`, `word-stress`, `palatalization` | propio |
| `spelling-vowels` | ЖИ-ШИ, ЧА-ЩА, ЧУ-ЩУ y grafías tras Г К Х | rule | B10 | `script-sounds-overview`, `punctuation-basic` | propio |
| `spelling-prefixes` | Prefijos y grafías И/Ы | rule | B10 | `script-sounds-overview`, `punctuation-basic` | propio |
| `spelling-hyphen` | Guion, separación y escritura unida | rule | B10 | `script-sounds-overview`, `punctuation-basic` | propio |
| `punctuation-complex` | Comas, dos puntos, raya y citas | rule | B10 | `script-sounds-overview`, `punctuation-basic` | propio |
| `stress-variants` | Variantes ortoépicas y homógrafos | sound | B10 | `script-sounds-overview`, `punctuation-basic` | propio |

#### Pronombres / Pronouns — `pronouns`

Base de contraste: R04/R05. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/pronouns/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `pronouns-overview` | Definición / Definition | overview | B02 | `hello-world-overview` | — |
| `first-person-singular` | Я | lexeme | B02 | `pronouns-overview` | **C** `pronouns/first-person-singular` |
| `second-person-singular` | Ты | lexeme | B02 | `pronouns-overview` | **C** `pronouns/second-person-singular` |
| `third-person-masculine` | Он | lexeme | B02 | `pronouns-overview` | **C** `pronouns/third-person-masculine` |
| `third-person-feminine` | Она | lexeme | B02 | `pronouns-overview` | **C** `pronouns/third-person-feminine` |
| `third-person-neuter` | Оно | lexeme | B02 | `pronouns-overview` | **C** `pronouns/third-person-neuter` |
| `first-person-plural` | Мы | lexeme | B02 | `pronouns-overview` | **C** `pronouns/first-person-plural` |
| `second-person-plural` | Вы | lexeme | B02 | `pronouns-overview` | **C** `pronouns/second-person-plural` |
| `third-person-plural` | Они | lexeme | B02 | `pronouns-overview` | **C** `pronouns/third-person-plural` |
| `personal-nominative` | Paradigma de sujeto | paradigm | B02 | `pronouns-overview`, `first-person-singular`, `second-person-singular`, `third-person-masculine`, `third-person-feminine`, `third-person-neuter`, `first-person-plural`, `second-person-plural`, `third-person-plural` | propio |
| `formal-vy` | Ты, вы y Вы | rule | B02 | `pronouns-overview`, `second-person-singular`, `second-person-plural` | propio |
| `personal-accusative` | Pronombres personales en acusativo | paradigm | B03 | `pronouns-overview`, `personal-nominative`, `accusative-case` | propio |
| `personal-genitive` | Pronombres personales en genitivo | paradigm | B04 | `pronouns-overview`, `personal-accusative`, `genitive-case`, `dative-case` | propio |
| `personal-dative` | Pronombres personales en dativo | paradigm | B04 | `pronouns-overview`, `personal-accusative`, `genitive-case`, `dative-case` | propio |
| `personal-prepositions` | Н- tras preposiciones | rule | B04 | `pronouns-overview`, `personal-accusative`, `genitive-case`, `dative-case` | propio |
| `reflexive-sebya` | Себя y sus formas | paradigm | B04 | `pronouns-overview`, `personal-accusative`, `genitive-case`, `dative-case` | propio |
| `interrogative-kto-chto` | Кто y что declinados | paradigm | B04 | `pronouns-overview`, `personal-accusative`, `genitive-case`, `dative-case` | propio |
| `personal-instrumental` | Pronombres personales en instrumental | paradigm | B05 | `pronouns-overview`, `personal-genitive`, `instrumental-case`, `prepositional-case` | propio |
| `personal-prepositional` | Pronombres personales en preposicional | paradigm | B05 | `pronouns-overview`, `personal-genitive`, `instrumental-case`, `prepositional-case` | propio |
| `personal-all-cases` | Tabla de los seis casos | paradigm | B05 | `pronouns-overview`, `personal-genitive`, `instrumental-case`, `prepositional-case`, `personal-instrumental`, `personal-prepositional`, `personal-dative`, `personal-accusative` | propio |
| `reciprocal-drug-druga` | Друг друга | paradigm | B08 | `pronouns-overview`, `reflexive-sebya`, `interrogative-kto-chto` | propio |
| `indefinite-pronouns` | Кто-то, кто-нибудь, кое-кто | rule | B08 | `pronouns-overview`, `reflexive-sebya`, `interrogative-kto-chto` | propio |
| `negative-pronouns` | Никто, ничто, некого | rule | B08 | `pronouns-overview`, `reflexive-sebya`, `interrogative-kto-chto` | propio |
| `relative-pronouns` | Который y relativos | rule | B08 | `pronouns-overview`, `reflexive-sebya`, `interrogative-kto-chto` | propio |

#### Verbos / Verbs — `verbs`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/verbs/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `verbs-overview` | Definición / Definition | overview | B02 | `personal-nominative` | — |
| `be-identity` | Identidad y cópula presente cero | expression | B02 | `verbs-overview`, `first-person-singular` | **C** `verbs/be-identity` |
| `byt` | Быть | lexeme | B02 | `verbs-overview`, `be-identity` | propio |
| `have` | У меня есть y posesión | expression | B02 | `verbs-overview` | **C** `verbs/have` |
| `do-make` | Делать / сделать | lexeme | B02 | `verbs-overview` | **C** `verbs/do-make` |
| `say` | Говорить / сказать | lexeme | B02 | `verbs-overview` | **C** `verbs/say` |
| `like` | Нравиться y любить | expression | B02 | `verbs-overview` | **C** `verbs/like` |
| `go` | Идти, ходить, ехать, ездить (introducción) | expression | B02 | `verbs-overview` | **C** `verbs/go` |
| `eat` | Есть / съесть | lexeme | B02 | `verbs-overview` | **C** `verbs/eat` |
| `drink` | Пить / выпить | lexeme | B02 | `verbs-overview` | **C** `verbs/drink` |
| `infinitives` | Infinitivos -ть, -ти, -чь | rule | B02 | `verbs-overview` | propio |
| `present-first` | Primera conjugación | paradigm | B02 | `verbs-overview`, `infinitives` | propio |
| `present-second` | Segunda conjugación | paradigm | B02 | `verbs-overview`, `infinitives` | propio |
| `present-irregular` | Хотеть, мочь, есть, дать | paradigm | B02 | `verbs-overview`, `present-first`, `present-second` | propio |
| `present-stem-changes` | Alternancias de raíz | rule | B02 | `verbs-overview`, `present-first`, `present-second` | propio |
| `live-study-work` | Жить, учиться, работать | lexeme | B02 | `verbs-overview`, `present-first`, `present-second` | propio |
| `know-understand` | Знать, понимать | lexeme | B02 | `verbs-overview` | propio |
| `read-write` | Читать, писать | lexeme | B02 | `verbs-overview` | propio |
| `verb-negation` | Не con verbos | rule | B02 | `verbs-overview` | propio |
| `transitive-intransitive` | Transitividad y objeto | rule | B03 | `verbs-overview`, `present-first`, `present-second`, `accusative-case` | propio |
| `verb-government` | Régimen verbal inicial | rule | B03 | `verbs-overview`, `present-first`, `present-second`, `accusative-case` | propio |
| `reflexive-verbs` | Verbos en -ся y -сь | rule | B05 | `verbs-overview`, `verb-government`, `personal-dative` | propio |
| `modals` | Мочь, хотеть, должен | lexeme | B05 | `verbs-overview`, `verb-government`, `personal-dative` | propio |
| `verbs-of-position` | Стоять, сидеть, лежать | lexeme | B05 | `verbs-overview`, `verb-government`, `personal-dative` | propio |
| `verbs-placement` | Ставить, класть, сажать | lexeme | B05 | `verbs-overview`, `verb-government`, `personal-dative` | propio |
| `government-advanced` | Régimen léxico y complementos | rule | B08 | `verbs-overview`, `aspect-pairs`, `reflexive-verbs` | propio |
| `impersonal-verbs` | Темнеет, хочется, не спится | rule | B08 | `verbs-overview`, `aspect-pairs`, `reflexive-verbs` | propio |
| `verb-classes` | Clases y alternancias | rule | B08 | `verbs-overview`, `aspect-pairs`, `reflexive-verbs` | propio |
| `defective-verbs` | Formas restringidas y evitación | rule | B08 | `verbs-overview`, `aspect-pairs`, `reflexive-verbs` | propio |
| `causative-verbs` | Causación léxica | rule | B08 | `verbs-overview`, `aspect-pairs`, `reflexive-verbs` | propio |

#### Sustantivos / Nouns — `nouns`

Base de contraste: R04/R05. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/nouns/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `nouns-overview` | Definición / Definition | overview | B02 | `be-identity` | — |
| `person` | Человек | lexeme | B02 | `nouns-overview`, `be-identity` | **C** `nouns/person` |
| `gender` | Masculino, femenino y neutro | rule | B02 | `nouns-overview` | propio |
| `gender-soft-sign` | Género de nombres en Ь | rule | B02 | `nouns-overview`, `gender` | propio |
| `plural-nominative` | Plural regular | paradigm | B02 | `nouns-overview`, `gender` | propio |
| `plural-irregular` | Люди, дети y otros plurales | paradigm | B02 | `nouns-overview`, `plural-nominative` | propio |
| `animate-inanimate` | Animacidad | rule | B02 | `nouns-overview` | propio |
| `names-patronymics` | Nombre y patronímico | rule | B02 | `nouns-overview` | propio |
| `noun-classes` | Clases de declinación | rule | B02 | `nouns-overview`, `gender` | propio |
| `indeclinable-nouns` | Кафе, метро, такси | rule | B02 | `nouns-overview` | propio |
| `singular-plural-only` | Nombres sin un número usual | rule | B02 | `nouns-overview` | propio |
| `irregular-nouns` | Путь, время, мать, дочь | paradigm | B05 | `nouns-overview`, `genitive-plural`, `gender` | propio |
| `common-gender` | Género común y nombres de profesiones | rule | B05 | `nouns-overview`, `genitive-plural`, `gender` | propio |
| `abstract-nouns` | Nombres abstractos y concretos | rule | B10 | `nouns-overview`, `noun-classes` | propio |
| `collective-nouns` | Colectivos | rule | B10 | `nouns-overview`, `noun-classes` | propio |
| `proper-name-declension` | Declinar nombres y apellidos | rule | B10 | `nouns-overview`, `noun-classes` | propio |

#### Casos y declinación / Cases and declension — `noun-cases`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/noun-cases/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `noun-cases-overview` | Definición / Definition | overview | B03 | `gender`, `plural-nominative`, `personal-nominative` | — |
| `nominative-case` | Nominativo: sujeto e identificación | rule | B03 | `noun-cases-overview` | propio |
| `accusative-case` | Acusativo: objeto directo | rule | B03 | `noun-cases-overview`, `nominative-case` | propio |
| `accusative-singular` | Acusativo singular | paradigm | B03 | `noun-cases-overview`, `accusative-case` | propio |
| `accusative-animacy` | Acusativo y animacidad | rule | B03 | `noun-cases-overview`, `accusative-singular`, `animate-inanimate` | propio |
| `accusative-plural` | Acusativo plural | paradigm | B03 | `noun-cases-overview`, `accusative-animacy`, `plural-nominative` | propio |
| `case-spelling` | Reglas ortográficas de desinencias | rule | B03 | `noun-cases-overview` | propio |
| `genitive-case` | Genitivo: posesión, ausencia y origen | rule | B04 | `noun-cases-overview`, `accusative-plural` | propio |
| `genitive-singular` | Genitivo singular | paradigm | B04 | `noun-cases-overview`, `accusative-plural`, `genitive-case` | propio |
| `genitive-plural` | Genitivo plural | paradigm | B04 | `noun-cases-overview`, `accusative-plural`, `genitive-singular` | propio |
| `genitive-negation` | Нет y genitivo | rule | B04 | `noun-cases-overview`, `accusative-plural`, `genitive-singular` | propio |
| `dative-case` | Dativo: destinatario y experimentante | rule | B04 | `noun-cases-overview`, `accusative-plural` | propio |
| `dative-singular` | Dativo singular | paradigm | B04 | `noun-cases-overview`, `accusative-plural`, `dative-case` | propio |
| `dative-plural` | Dativo plural | paradigm | B04 | `noun-cases-overview`, `accusative-plural`, `dative-singular` | propio |
| `prepositional-case` | Preposicional: lugar y tema | rule | B04 | `noun-cases-overview`, `accusative-plural` | propio |
| `prepositional-singular` | Preposicional singular | paradigm | B04 | `noun-cases-overview`, `accusative-plural`, `prepositional-case` | propio |
| `prepositional-plural` | Preposicional plural | paradigm | B04 | `noun-cases-overview`, `accusative-plural`, `prepositional-singular` | propio |
| `instrumental-case` | Instrumental: medio, compañía, predicado | rule | B05 | `noun-cases-overview`, `genitive-singular`, `dative-singular`, `prepositional-singular` | propio |
| `instrumental-singular` | Instrumental singular | paradigm | B05 | `noun-cases-overview`, `genitive-singular`, `dative-singular`, `prepositional-singular`, `instrumental-case` | propio |
| `instrumental-plural` | Instrumental plural | paradigm | B05 | `noun-cases-overview`, `genitive-singular`, `dative-singular`, `prepositional-singular`, `instrumental-singular` | propio |
| `declension-full` | Paradigmas nominales de seis casos | paradigm | B05 | `noun-cases-overview`, `genitive-singular`, `dative-singular`, `prepositional-singular`, `instrumental-plural`, `genitive-plural`, `dative-plural`, `prepositional-plural`, `accusative-plural` | propio |
| `case-syncretism` | Formas coincidentes | rule | B05 | `noun-cases-overview`, `genitive-singular`, `dative-singular`, `prepositional-singular`, `declension-full` | propio |
| `case-government` | Caso por función y régimen | rule | B05 | `noun-cases-overview`, `genitive-singular`, `dative-singular`, `prepositional-singular`, `declension-full` | propio |
| `locative-partitive` | Locativo en -у y partitivo | rule | B08 | `noun-cases-overview`, `declension-full`, `case-government` | propio |
| `genitive-under-negation` | Genitivo frente a acusativo en negación | rule | B08 | `noun-cases-overview`, `declension-full`, `case-government` | propio |
| `case-alternation` | Alternancia de casos y significado | rule | B08 | `noun-cases-overview`, `declension-full`, `case-government` | propio |
| `vocative-forms` | Vocativo residual y coloquial | rule | B08 | `noun-cases-overview`, `declension-full`, `case-government` | propio |

#### Adjetivos / Adjectives — `adjectives`

Base de contraste: R04/R05. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/adjectives/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `adjectives-overview` | Definición / Definition | overview | B03 | `gender` | — |
| `adjective-gender` | Concordancia de género y número | paradigm | B03 | `adjectives-overview` | propio |
| `adjective-hard-soft` | Terminaciones duras y blandas | paradigm | B03 | `adjectives-overview`, `adjective-gender` | propio |
| `colors` | Colores | lexeme | B03 | `adjectives-overview` | propio |
| `size` | Tamaño | lexeme | B03 | `adjectives-overview` | propio |
| `qualities` | Cualidades | lexeme | B03 | `adjectives-overview` | propio |
| `adjective-accusative` | Acusativo de adjetivos | paradigm | B03 | `adjectives-overview`, `adjective-gender`, `accusative-animacy`, `accusative-plural` | propio |
| `adjective-genitive` | Genitivo | paradigm | B04 | `adjectives-overview`, `adjective-gender`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `adjective-dative` | Dativo | paradigm | B04 | `adjectives-overview`, `adjective-gender`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `adjective-prepositional` | Preposicional | paradigm | B04 | `adjectives-overview`, `adjective-gender`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `adjective-instrumental` | Instrumental | paradigm | B05 | `adjectives-overview`, `instrumental-case`, `adjective-genitive` | propio |
| `adjective-declension` | Paradigma completo | paradigm | B05 | `adjectives-overview`, `instrumental-case`, `adjective-genitive`, `adjective-instrumental`, `adjective-dative`, `adjective-prepositional`, `adjective-accusative` | propio |
| `short-adjectives` | Formas cortas | rule | B05 | `adjectives-overview`, `instrumental-case`, `adjective-genitive` | propio |
| `comparatives` | Comparativos | rule | B05 | `adjectives-overview`, `instrumental-case`, `adjective-genitive` | propio |
| `superlatives` | Superlativos | rule | B05 | `adjectives-overview`, `instrumental-case`, `adjective-genitive`, `comparatives` | propio |
| `adjective-position` | Posición del adjetivo | rule | B05 | `adjectives-overview`, `instrumental-case`, `adjective-genitive` | propio |
| `relative-adjectives` | Adjetivos relacionales y cualitativos | rule | B09 | `adjectives-overview`, `short-adjectives`, `comparatives` | propio |
| `possessive-adjectives` | Adjetivos posesivos | rule | B09 | `adjectives-overview`, `short-adjectives`, `comparatives` | propio |
| `comparison-irregular` | Comparación irregular | paradigm | B09 | `adjectives-overview`, `short-adjectives`, `comparatives` | propio |

#### Adverbios / Adverbs — `adverbs`

Base de contraste: R04/R05. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/adverbs/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `adverbs-overview` | Definición / Definition | overview | B03 | `present-first` | — |
| `time-adverbs` | Сегодня, завтра, вчера | lexeme | B03 | `adverbs-overview` | propio |
| `frequency-adverbs` | Часто, редко, всегда | lexeme | B03 | `adverbs-overview` | propio |
| `manner-adverbs` | Хорошо, плохо, быстро | lexeme | B03 | `adverbs-overview` | propio |
| `degree-adverbs` | Очень, слишком, немного | lexeme | B03 | `adverbs-overview` | propio |
| `place-adverbs` | Здесь, там, дома | lexeme | B03 | `adverbs-overview` | propio |
| `adverb-comparison` | Comparativo adverbial | rule | B05 | `adverbs-overview`, `comparatives`, `manner-adverbs` | propio |
| `predicative-adverbs` | Можно, нельзя, надо | rule | B05 | `adverbs-overview`, `comparatives`, `manner-adverbs` | propio |
| `already-still` | Уже, ещё, пока | rule | B05 | `adverbs-overview`, `comparatives`, `manner-adverbs` | propio |
| `discourse-adverbs` | Вообще, именно, особенно | lexeme | B08 | `adverbs-overview`, `degree-adverbs` | propio |
| `adverb-formation` | Formación y ortografía de adverbios | rule | B08 | `adverbs-overview`, `degree-adverbs` | propio |

#### Determinación / Determination — `determiners`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/determiners/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `determiners-overview` | Definición / Definition | overview | B03 | `gender`, `personal-nominative` | — |
| `no-articles` | Referencia sin artículos | rule | B03 | `determiners-overview` | propio |
| `demonstratives` | Этот, тот | paradigm | B03 | `determiners-overview`, `adjective-gender` | propio |
| `possessives` | Мой, твой, наш, ваш, его, её, их | paradigm | B03 | `determiners-overview`, `adjective-gender` | propio |
| `which-what` | Какой y который | rule | B03 | `determiners-overview` | propio |
| `all-every` | Весь, каждый | rule | B03 | `determiners-overview` | propio |
| `reflexive-possessive` | Свой frente a его/её/их | rule | B05 | `determiners-overview`, `personal-all-cases`, `adjective-declension`, `possessives` | propio |
| `determiner-declension` | Declinación de demostrativos y posesivos | paradigm | B05 | `determiners-overview`, `personal-all-cases`, `adjective-declension`, `possessives` | propio |
| `one-some` | Один, какой-то, некоторый | rule | B05 | `determiners-overview`, `personal-all-cases`, `adjective-declension`, `possessives` | propio |
| `reference-context` | Referencia definida, indefinida y específica | rule | B08 | `determiners-overview`, `no-articles`, `one-some` | propio |
| `other-same` | Другой, иной, тот же | rule | B08 | `determiners-overview`, `no-articles`, `one-some` | propio |
| `any-russian` | Любой y всякий | rule | B08 | `determiners-overview`, `no-articles`, `one-some` | propio |

#### Relaciones y preposiciones / Adpositions — `adpositions`

Base de contraste: R04/R05. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/adpositions/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `adpositions-overview` | Definición / Definition | overview | B03 | `accusative-case` | — |
| `direction-v-na` | В/на + acusativo: destino | rule | B03 | `adpositions-overview`, `accusative-case` | propio |
| `time-accusative` | В + día y duración | rule | B03 | `adpositions-overview` | propio |
| `location-v-na` | В/на + preposicional: lugar | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `about-o` | О/об/обо + preposicional | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `origin-iz-s-ot` | Из/с/от + genitivo | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `possession-u` | У + genitivo | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `without-for` | Без, для, до + genitivo | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `towards-k` | К + dativo | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `po-dative` | По + dativo | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case` | propio |
| `where-to-from` | Где, куда, откуда | rule | B04 | `adpositions-overview`, `genitive-case`, `dative-case`, `prepositional-case`, `origin-iz-s-ot`, `direction-v-na`, `location-v-na` | propio |
| `with-s` | С + instrumental | rule | B05 | `adpositions-overview`, `instrumental-case`, `location-v-na` | propio |
| `above-below-between` | Над, под, между, перед, за | rule | B05 | `adpositions-overview`, `instrumental-case`, `location-v-na` | propio |
| `preposition-case-switch` | За, под, с y cambio de caso | rule | B05 | `adpositions-overview`, `instrumental-case`, `location-v-na` | propio |
| `time-prepositions` | Preposiciones de tiempo y plazo | rule | B05 | `adpositions-overview`, `instrumental-case`, `location-v-na` | propio |
| `preposition-variants` | В/во, с/со, к/ко | rule | B05 | `adpositions-overview`, `instrumental-case`, `location-v-na` | propio |
| `complex-prepositions` | В течение, благодаря, вопреки | rule | B09 | `adpositions-overview`, `case-alternation`, `time-prepositions` | propio |
| `prepositions-abstract` | Причина, propósito y concesión | rule | B09 | `adpositions-overview`, `case-alternation`, `time-prepositions` | propio |
| `po-advanced` | По y otros regímenes especiales | rule | B09 | `adpositions-overview`, `case-alternation`, `time-prepositions` | propio |

#### Conectores / Conjunctions — `conjunctions`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/conjunctions/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `conjunctions-overview` | Definición / Definition | overview | B03 | `be-identity` | — |
| `and-i` | И | rule | B03 | `conjunctions-overview` | propio |
| `and-but-a` | А y но | rule | B03 | `conjunctions-overview` | propio |
| `or-ili` | Или | rule | B03 | `conjunctions-overview` | propio |
| `because` | Потому что | rule | B03 | `conjunctions-overview` | propio |
| `that-chto` | Что | rule | B05 | `conjunctions-overview`, `past-tense`, `and-i` | propio |
| `when-kogda` | Когда | rule | B05 | `conjunctions-overview`, `past-tense`, `and-i` | propio |
| `if-esli` | Если | rule | B05 | `conjunctions-overview`, `past-tense`, `and-i` | propio |
| `so-poetomu` | Поэтому | rule | B05 | `conjunctions-overview`, `past-tense`, `and-i` | propio |
| `purpose-chtoby` | Чтобы | rule | B05 | `conjunctions-overview`, `past-tense`, `and-i` | propio |
| `concession` | Хотя, несмотря на то что | rule | B09 | `conjunctions-overview`, `conditionals`, `purpose-chtoby` | propio |
| `correlative` | Не только… но и, либо… либо | rule | B09 | `conjunctions-overview`, `conditionals`, `purpose-chtoby` | propio |
| `subordination-complex` | В то время как, поскольку, так что | rule | B09 | `conjunctions-overview`, `conditionals`, `purpose-chtoby` | propio |

#### Interjecciones y cortesía / Interjections and politeness — `interjections`

Base de contraste: R04/R07/R08. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/interjections/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `interjections-overview` | Definición / Definition | overview | B01 | `hello-world-overview` | — |
| `apology` | Извините / извини | expression | B01 | `interjections-overview` | propio |
| `please` | Пожалуйста | expression | B01 | `interjections-overview` | propio |
| `reactions` | Ой, ах, ура | expression | B01 | `interjections-overview` | propio |
| `attention` | Простите, можно? | expression | B01 | `interjections-overview` | propio |
| `colloquial-reactions` | Ну, ага, угу (contexto y registro) | expression | B08 | `interjections-overview`, `reactions` | propio |

#### Números y cantidad / Numbers and quantity — `numbers-quantity`

Base de contraste: R04/R05. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/numbers-quantity/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `numbers-quantity-overview` | Definición / Definition | overview | B03 | `gender`, `plural-nominative` | — |
| `numbers-zero-ten` | 0–10 | lexeme | B03 | `numbers-quantity-overview` | propio |
| `numbers-eleven-nineteen` | 11–19 | lexeme | B03 | `numbers-quantity-overview` | propio |
| `numbers-tens` | Decenas | lexeme | B03 | `numbers-quantity-overview` | propio |
| `numbers-hundreds` | Centenas y millares | lexeme | B03 | `numbers-quantity-overview` | propio |
| `phone-numbers` | Teléfonos y números de habitación | expression | B03 | `numbers-quantity-overview` | propio |
| `cardinal-gender` | Один, одна, одно, два, две | rule | B03 | `numbers-quantity-overview` | propio |
| `number-noun-agreement` | 1, 2–4, 5+ y 11–14 | rule | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten`, `cardinal-gender` | propio |
| `age-forms` | Год, года, лет | rule | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten`, `number-noun-agreement`, `personal-dative` | propio |
| `prices-money` | Precios y moneda | expression | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten` | propio |
| `quantity-words` | Много, мало, сколько | rule | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten` | propio |
| `ordinal-numbers` | Ordinales | paradigm | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten`, `adjective-gender` | propio |
| `dates` | Fechas y meses | expression | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten`, `ordinal-numbers` | propio |
| `clock-time` | Hora y horarios | expression | B04 | `numbers-quantity-overview`, `genitive-singular`, `genitive-plural`, `numbers-zero-ten`, `numbers-tens` | propio |
| `cardinal-declension` | Declinación de cardinales | paradigm | B07 | `numbers-quantity-overview`, `declension-full`, `number-noun-agreement` | propio |
| `collective-numerals` | Двое, трое | rule | B07 | `numbers-quantity-overview`, `declension-full`, `number-noun-agreement` | propio |
| `fractions-decimals` | Fracciones y decimales | rule | B07 | `numbers-quantity-overview`, `declension-full`, `number-noun-agreement` | propio |
| `measures` | Medidas, cantidades y unidades | rule | B07 | `numbers-quantity-overview`, `declension-full`, `number-noun-agreement` | propio |
| `approximation` | Cantidad aproximada | rule | B07 | `numbers-quantity-overview`, `declension-full`, `number-noun-agreement` | propio |
| `complex-numerals` | Numerales compuestos y concordancia | rule | B10 | `numbers-quantity-overview`, `cardinal-declension` | propio |
| `number-style` | Cifras y abreviaturas en textos formales | rule | B10 | `numbers-quantity-overview`, `cardinal-declension` | propio |

#### Estructura de oraciones / Sentence structure — `sentences`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/sentences/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `sentences-overview` | Definición / Definition | overview | B02 | `be-identity`, `personal-nominative` | — |
| `basic-word-order` | Orden SVO neutral | rule | B02 | `sentences-overview` | propio |
| `zero-copula` | Predicado nominal y adjetival sin cópula | rule | B02 | `sentences-overview` | propio |
| `subject-omission` | Sujeto explícito y omisión contextual | rule | B02 | `sentences-overview` | propio |
| `existential-sentences` | Existencia y posesión | rule | B02 | `sentences-overview` | propio |
| `predication` | Predicado y complemento | rule | B02 | `sentences-overview` | propio |
| `information-structure` | Tema, foco y orden | rule | B05 | `sentences-overview`, `case-government`, `adjective-position`, `basic-word-order` | propio |
| `subject-verb-agreement` | Concordancia verbal | rule | B05 | `sentences-overview`, `case-government`, `adjective-position`, `basic-word-order` | propio |
| `impersonal-sentences` | Мне холодно, здесь тихо | rule | B05 | `sentences-overview`, `case-government`, `adjective-position`, `basic-word-order` | propio |
| `one-member-sentences` | Oraciones de un miembro | rule | B05 | `sentences-overview`, `case-government`, `adjective-position`, `basic-word-order` | propio |
| `double-objects` | Objeto directo e indirecto | rule | B05 | `sentences-overview`, `case-government`, `adjective-position`, `basic-word-order` | propio |
| `complex-sentences` | Coordinación y subordinación | rule | B09 | `sentences-overview`, `information-structure`, `one-member-sentences` | propio |
| `ellipsis` | Elipsis y respuestas | rule | B09 | `sentences-overview`, `information-structure`, `one-member-sentences` | propio |
| `marked-word-order` | Orden expresivo | rule | B09 | `sentences-overview`, `information-structure`, `one-member-sentences` | propio |
| `predicative-instrumental` | Predicado en nominativo o instrumental | rule | B09 | `sentences-overview`, `information-structure`, `one-member-sentences` | propio |

#### Afirmación, negación y preguntas / Polarity and questions — `polarity-questions`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/polarity-questions/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `polarity-questions-overview` | Definición / Definition | overview | B02 | `basic-word-order` | — |
| `yes-no` | Да y нет | expression | B02 | `polarity-questions-overview` | propio |
| `questions-intonation` | Preguntas cerradas por entonación | rule | B02 | `polarity-questions-overview` | propio |
| `question-words` | Кто, что, где, куда, когда, почему, как | lexeme | B02 | `polarity-questions-overview` | propio |
| `negation-ne` | Не | rule | B02 | `polarity-questions-overview` | propio |
| `short-answers` | Respuestas breves y aclaración | expression | B02 | `polarity-questions-overview` | propio |
| `negative-existence` | Нет, не было, не будет | rule | B04 | `polarity-questions-overview`, `genitive-negation`, `question-words` | propio |
| `question-age-name` | Сколько лет y как зовут (análisis) | rule | B04 | `polarity-questions-overview`, `genitive-negation`, `question-words` | propio |
| `negative-concord` | Никто не, ничего не | rule | B04 | `polarity-questions-overview`, `genitive-negation`, `question-words`, `negation-ne` | propio |
| `question-li` | Partícula ли | rule | B08 | `polarity-questions-overview`, `negative-concord` | propio |
| `question-razve-neuzheli` | Разве y неужели | rule | B08 | `polarity-questions-overview`, `negative-concord` | propio |
| `contrastive-negation` | Не… а y ni… | rule | B08 | `polarity-questions-overview`, `negative-concord` | propio |
| `negative-scope` | Alcance de la negación | rule | B08 | `polarity-questions-overview`, `negative-concord` | propio |

#### Tiempo, aspecto y modo / Tense, aspect and mood — `tense-aspect-mood`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/tense-aspect-mood/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `tense-aspect-mood-overview` | Definición / Definition | overview | B05 | `present-first`, `present-second` | — |
| `present-tense` | Presente imperfectivo | rule | B05 | `tense-aspect-mood-overview` | propio |
| `past-tense` | Pasado: género y número | paradigm | B05 | `tense-aspect-mood-overview`, `present-first` | propio |
| `future-imperfective` | Буду + infinitivo | paradigm | B05 | `tense-aspect-mood-overview`, `byt`, `infinitives` | propio |
| `aspect-intro` | Aspecto imperfectivo y perfectivo | rule | B05 | `tense-aspect-mood-overview` | propio |
| `future-perfective` | Futuro simple perfectivo | paradigm | B05 | `tense-aspect-mood-overview`, `aspect-intro` | propio |
| `aspect-pairs` | Pares aspectuales | rule | B05 | `tense-aspect-mood-overview`, `aspect-intro` | propio |
| `aspect-process-result` | Proceso, resultado y totalidad | rule | B05 | `tense-aspect-mood-overview`, `aspect-pairs` | propio |
| `imperative` | Imperativo singular y plural | paradigm | B05 | `tense-aspect-mood-overview` | propio |
| `aspect-repetition` | Hábito, repetición y ocasión concreta | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative` | propio |
| `aspect-negation` | Aspecto con negación | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative`, `aspect-intro` | propio |
| `aspect-imperative` | Aspecto en peticiones y prohibiciones | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative`, `aspect-intro` | propio |
| `aspect-formation` | Prefijos, sufijos y pares no transparentes | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative` | propio |
| `aspect-biaspectual` | Verbos sin par y biaspectuales | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative` | propio |
| `aspect-general-factual` | Imperfectivo general-factual | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative` | propio |
| `aspect-future` | Elección de futuro | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative` | propio |
| `conditional-by` | Бы y subjuntivo funcional | rule | B06 | `tense-aspect-mood-overview`, `aspect-pairs`, `past-tense`, `imperative` | propio |
| `conditionals` | Condiciones reales e hipotéticas | rule | B09 | `tense-aspect-mood-overview`, `conditional-by`, `aspect-general-factual` | propio |
| `aspect-in-discourse` | Aspecto en narración y fondo | rule | B09 | `tense-aspect-mood-overview`, `conditional-by`, `aspect-general-factual` | propio |
| `actionality` | Inicio, duración limitada y repetición | rule | B09 | `tense-aspect-mood-overview`, `conditional-by`, `aspect-general-factual` | propio |
| `aspect-infinitive` | Aspecto en infinitivos regidos | rule | B09 | `tense-aspect-mood-overview`, `conditional-by`, `aspect-general-factual` | propio |
| `reported-temporality` | Tiempo relativo en discurso referido | rule | B09 | `tense-aspect-mood-overview`, `conditional-by`, `aspect-general-factual` | propio |

#### Verbos de movimiento / Motion verbs — `motion-verbs`

Base de contraste: R04/R05/R06. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/motion-verbs/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `motion-verbs-overview` | Definición / Definition | overview | B06 | `go`, `aspect-intro`, `direction-v-na`, `location-v-na` | — |
| `walk-idti-khodit` | Идти / ходить | paradigm | B06 | `motion-verbs-overview` | propio |
| `ride-ekhat-ezdit` | Ехать / ездить | paradigm | B06 | `motion-verbs-overview` | propio |
| `motion-directionality` | Dirección única frente a multidirección | rule | B06 | `motion-verbs-overview`, `walk-idti-khodit`, `ride-ekhat-ezdit` | propio |
| `motion-round-trip` | Ida y vuelta en pasado | rule | B06 | `motion-verbs-overview`, `motion-directionality`, `past-tense` | propio |
| `motion-foot-transport` | A pie frente a transporte | rule | B06 | `motion-verbs-overview` | propio |
| `motion-carry` | Нести/носить, вести/водить, везти/возить | paradigm | B06 | `motion-verbs-overview` | propio |
| `motion-other` | Бежать/бегать, лететь/летать, плыть/плавать | paradigm | B06 | `motion-verbs-overview` | propio |
| `motion-path` | Ruta, origen y destino | rule | B06 | `motion-verbs-overview` | propio |
| `motion-po` | Пойти, поехать y comienzo | rule | B06 | `motion-verbs-overview`, `motion-directionality` | propio |
| `motion-arrive-leave` | При- y у- | paradigm | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation` | propio |
| `motion-enter-exit` | В- y вы- | paradigm | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation` | propio |
| `motion-approach-depart` | Под- y от- | paradigm | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation` | propio |
| `motion-cross-pass` | Пере- y про- | paradigm | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation` | propio |
| `motion-reach-dropby` | До- y за- | paradigm | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation` | propio |
| `motion-around-return` | Об-, с-, раз- y возвратиться | paradigm | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation` | propio |
| `motion-prefixed-aspect` | Pares aspectuales prefijados | rule | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation`, `motion-arrive-leave`, `motion-enter-exit`, `motion-approach-depart`, `motion-cross-pass`, `motion-reach-dropby`, `motion-around-return` | propio |
| `motion-prefixed-government` | Régimen de trayectorias | rule | B07 | `motion-verbs-overview`, `motion-directionality`, `motion-po`, `aspect-formation`, `motion-prefixed-aspect` | propio |
| `motion-figurative` | Usos figurados y colocaciones | rule | B09 | `motion-verbs-overview`, `motion-prefixed-aspect` | propio |
| `motion-narrative` | Relato de trayectos con aspecto | dialogue | B09 | `motion-verbs-overview`, `motion-prefixed-aspect` | propio |

#### Vocabulario temático / Thematic vocabulary — `thematic-vocabulary`

Base de contraste: R07/R08; diccionario por lema pendiente. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/thematic-vocabulary/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `thematic-vocabulary-overview` | Definición / Definition | overview | B03 | `person` | — |
| `family` | Familia | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `professions` | Profesiones y estudio | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `countries-languages` | Países, nacionalidades e idiomas | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `food-drinks` | Comida y bebidas | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `home` | Casa y objetos | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `city` | Lugares de la ciudad | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `daily-routine` | Rutina diaria | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `days-months` | Días y meses | lexeme | B03 | `thematic-vocabulary-overview` | propio |
| `weather` | Tiempo atmosférico y estaciones | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `clothing` | Ropa y tallas | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `shopping` | Compras y productos | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `transport` | Transporte y viaje | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `health-body` | Cuerpo y salud | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `leisure` | Aficiones y deporte | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `technology` | Tecnología y comunicación | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `work-study` | Trabajo y universidad | lexeme | B05 | `thematic-vocabulary-overview`, `number-noun-agreement`, `location-v-na` | propio |
| `services` | Servicios y trámites cotidianos | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `housing` | Vivienda y alquiler | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `feelings` | Emociones y relaciones | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `environment` | Naturaleza y medio ambiente | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `news-media` | Noticias y medios | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `education` | Educación y aprendizaje | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `culture` | Cultura y arte | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `social-life` | Vida social y comunidad | lexeme | B07 | `thematic-vocabulary-overview`, `health-body`, `work-study` | propio |
| `economy` | Economía y consumo | lexeme | B10 | `thematic-vocabulary-overview`, `news-media`, `culture` | propio |
| `science` | Ciencia y tecnología | lexeme | B10 | `thematic-vocabulary-overview`, `news-media`, `culture` | propio |
| `abstract-argument` | Conceptos abstractos y argumentación | lexeme | B10 | `thematic-vocabulary-overview`, `news-media`, `culture` | propio |
| `professional-register` | Ámbitos profesionales | lexeme | B10 | `thematic-vocabulary-overview`, `news-media`, `culture` | propio |
| `literary-register` | Léxico literario y expresivo | lexeme | B10 | `thematic-vocabulary-overview`, `news-media`, `culture` | propio |
| `idioms` | Locuciones y colocaciones | lexeme | B10 | `thematic-vocabulary-overview`, `news-media`, `culture` | propio |

#### Expresiones cotidianas / Daily expressions — `daily-expressions`

Base de contraste: R04/R07/R08. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/daily-expressions/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `daily-expressions-overview` | Definición / Definition | overview | B03 | `hello`, `question-words` | — |
| `request-repeat` | No entiendo, repita por favor | expression | B03 | `daily-expressions-overview` | propio |
| `ask-help` | Pedir ayuda | expression | B03 | `daily-expressions-overview` | propio |
| `order-food` | Pedir comida | expression | B03 | `daily-expressions-overview`, `food-drinks` | propio |
| `ask-price` | Preguntar precio (bloque léxico) | expression | B03 | `daily-expressions-overview`, `numbers-zero-ten` | propio |
| `preferences` | Preferencias | expression | B03 | `daily-expressions-overview` | propio |
| `contact-details` | Intercambiar contacto | expression | B03 | `daily-expressions-overview` | propio |
| `ask-directions` | Orientación y direcciones | expression | B05 | `daily-expressions-overview`, `prices-money`, `clock-time`, `where-to-from`, `modals`, `city` | propio |
| `buying` | Comprar y pagar | expression | B05 | `daily-expressions-overview`, `prices-money`, `clock-time`, `where-to-from`, `modals`, `shopping` | propio |
| `appointments` | Concertar una cita | expression | B05 | `daily-expressions-overview`, `prices-money`, `clock-time`, `where-to-from`, `modals` | propio |
| `health-request` | Explicar malestar y pedir asistencia | expression | B05 | `daily-expressions-overview`, `prices-money`, `clock-time`, `where-to-from`, `modals`, `health-body` | propio |
| `travel-tickets` | Billetes y transporte | expression | B05 | `daily-expressions-overview`, `prices-money`, `clock-time`, `where-to-from`, `modals`, `transport` | propio |
| `invitations` | Invitar, aceptar, rechazar | expression | B05 | `daily-expressions-overview`, `prices-money`, `clock-time`, `where-to-from`, `modals` | propio |
| `hotel` | Alojamiento y problemas | expression | B07 | `daily-expressions-overview`, `invitations`, `conditional-by`, `motion-prefixed-aspect` | propio |
| `complaints` | Reclamar con cortesía | expression | B07 | `daily-expressions-overview`, `invitations`, `conditional-by`, `motion-prefixed-aspect` | propio |
| `phone-calls` | Conversación telefónica | expression | B07 | `daily-expressions-overview`, `invitations`, `conditional-by`, `motion-prefixed-aspect` | propio |
| `plans` | Proponer y negociar planes | expression | B07 | `daily-expressions-overview`, `invitations`, `conditional-by`, `motion-prefixed-aspect` | propio |
| `opinions` | Opinar y justificar | expression | B07 | `daily-expressions-overview`, `invitations`, `conditional-by`, `motion-prefixed-aspect` | propio |
| `messages` | Mensajes y correos informales | expression | B07 | `daily-expressions-overview`, `invitations`, `conditional-by`, `motion-prefixed-aspect` | propio |
| `formal-letter` | Correo y solicitud formal | expression | B10 | `daily-expressions-overview`, `opinions`, `professional-register` | propio |
| `discussion-turns` | Turnos, objeción y aclaración | expression | B10 | `daily-expressions-overview`, `opinions`, `professional-register` | propio |
| `hedging` | Mitigar y matizar afirmaciones | expression | B10 | `daily-expressions-overview`, `opinions`, `professional-register` | propio |
| `mediation-summary` | Resumir y explicar a otra persona | expression | B10 | `daily-expressions-overview`, `opinions`, `professional-register` | propio |
| `repair-misunderstanding` | Reformular y reparar malentendidos | expression | B10 | `daily-expressions-overview`, `opinions`, `professional-register` | propio |

#### Conversaciones y textos / Dialogues and texts — `dialogues`

Base de contraste: R07/R08/R11/R13. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/dialogues/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `dialogues-overview` | Definición / Definition | overview | B01 | `hello-world-overview` | — |
| `intro-dialogue` | Presentación completa | dialogue | B01 | `dialogues-overview`, `greet-and-ask-wellbeing`, `reply-wellbeing`, `ask-name`, `give-name`, `ask-age`, `give-age`, `ask-residence`, `give-residence`, `hello` | propio |
| `cafe-dialogue` | En una cafetería | dialogue | B03 | `dialogues-overview`, `order-food`, `preferences`, `ask-price` | propio |
| `classroom-dialogue` | En clase | dialogue | B03 | `dialogues-overview`, `order-food`, `preferences`, `ask-price` | propio |
| `family-intro` | Presentar a la familia | dialogue | B03 | `dialogues-overview`, `order-food`, `preferences`, `ask-price`, `family` | propio |
| `shop-dialogue` | En una tienda | dialogue | B05 | `dialogues-overview`, `buying`, `ask-directions`, `health-request`, `appointments` | propio |
| `directions-dialogue` | Preguntar cómo llegar | dialogue | B05 | `dialogues-overview`, `buying`, `ask-directions`, `health-request`, `appointments` | propio |
| `doctor-dialogue` | En consulta | dialogue | B05 | `dialogues-overview`, `buying`, `ask-directions`, `health-request`, `appointments` | propio |
| `day-description` | Describir una jornada | dialogue | B05 | `dialogues-overview`, `buying`, `ask-directions`, `health-request`, `appointments`, `daily-routine`, `past-tense` | propio |
| `short-message` | Leer y responder mensaje | dialogue | B05 | `dialogues-overview`, `buying`, `ask-directions`, `health-request`, `appointments` | propio |
| `travel-dialogue` | Viaje y hotel | dialogue | B07 | `dialogues-overview`, `hotel`, `plans`, `complaints`, `motion-prefixed-aspect` | propio |
| `past-story` | Narrar un acontecimiento | dialogue | B07 | `dialogues-overview`, `hotel`, `plans`, `complaints`, `motion-prefixed-aspect` | propio |
| `job-dialogue` | Entrevista laboral | dialogue | B07 | `dialogues-overview`, `hotel`, `plans`, `complaints`, `motion-prefixed-aspect` | propio |
| `problem-dialogue` | Resolver un problema | dialogue | B07 | `dialogues-overview`, `hotel`, `plans`, `complaints`, `motion-prefixed-aspect` | propio |
| `short-news` | Comprender una noticia breve | dialogue | B07 | `dialogues-overview`, `hotel`, `plans`, `complaints`, `motion-prefixed-aspect`, `news-media` | propio |
| `comparison-text` | Comparar opciones | dialogue | B07 | `dialogues-overview`, `hotel`, `plans`, `complaints`, `motion-prefixed-aspect` | propio |
| `formal-dialogue` | Trámite o reunión | dialogue | B10 | `dialogues-overview`, `formal-letter`, `discussion-turns`, `mediation-summary`, `complex-sentences` | propio |
| `argumentative-text` | Argumentar una opinión | dialogue | B10 | `dialogues-overview`, `formal-letter`, `discussion-turns`, `mediation-summary`, `complex-sentences` | propio |
| `report-summary` | Resumen de varias fuentes | dialogue | B10 | `dialogues-overview`, `formal-letter`, `discussion-turns`, `mediation-summary`, `complex-sentences` | propio |
| `lecture-notes` | Escuchar y sintetizar exposición | dialogue | B10 | `dialogues-overview`, `formal-letter`, `discussion-turns`, `mediation-summary`, `complex-sentences` | propio |
| `literary-reading` | Lectura literaria comentada | dialogue | B10 | `dialogues-overview`, `formal-letter`, `discussion-turns`, `mediation-summary`, `complex-sentences`, `literary-register` | propio |
| `debate-advanced` | Debate con réplicas | dialogue | B11 | `dialogues-overview`, `literary-reading`, `register-shifts`, `style-editing` | propio |
| `implicit-meaning-text` | Interpretación de ironía y presupuestos | dialogue | B11 | `dialogues-overview`, `literary-reading`, `register-shifts`, `style-editing` | propio |
| `advanced-mediation` | Mediación de textos complejos | dialogue | B11 | `dialogues-overview`, `literary-reading`, `register-shifts`, `style-editing`, `mediation-summary` | propio |
| `genre-rewrite` | Adaptación a destinatarios y géneros | dialogue | B11 | `dialogues-overview`, `literary-reading`, `register-shifts`, `style-editing` | propio |

#### Construcciones avanzadas / Advanced constructions — `advanced-constructions`

Base de contraste: R04/R05/R06/R07. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/advanced-constructions/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `advanced-constructions-overview` | Definición / Definition | overview | B08 | `case-government`, `aspect-pairs`, `information-structure` | — |
| `relative-clauses` | Relativas con который | rule | B08 | `advanced-constructions-overview`, `relative-pronouns` | propio |
| `complement-clauses` | Completivas con что y чтобы | rule | B08 | `advanced-constructions-overview` | propio |
| `passive-reflexive` | Pasiva en -ся | rule | B08 | `advanced-constructions-overview` | propio |
| `active-participles` | Participios activos | paradigm | B08 | `advanced-constructions-overview`, `aspect-pairs` | propio |
| `passive-participles` | Participios pasivos | paradigm | B08 | `advanced-constructions-overview`, `active-participles` | propio |
| `passive-participle` | Pasiva con participio breve | rule | B08 | `advanced-constructions-overview`, `passive-participles` | propio |
| `adverbial-participles` | Gerundios rusos y sujeto compartido | rule | B08 | `advanced-constructions-overview`, `aspect-pairs` | propio |
| `reported-speech` | Discurso directo e indirecto | rule | B08 | `advanced-constructions-overview` | propio |
| `impersonal-obligation` | Obligación y necesidad impersonal | rule | B08 | `advanced-constructions-overview` | propio |
| `participial-clauses` | Construcciones participiales y puntuación | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `concessive-clauses` | Concesión | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `purpose-clauses` | Finalidad | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `comparative-clauses` | Comparación compleja | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `infinitive-clauses` | Construcciones de infinitivo | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `nominalization` | Nominalización | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `particles-modal` | Же, ведь, даже, бы, уж | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `discourse-cohesion` | Cohesión y anáfora | rule | B09 | `advanced-constructions-overview`, `relative-clauses`, `adverbial-participles`, `conditionals` | propio |
| `register-shifts` | Registro coloquial, neutro, formal y especializado | rule | B10 | `advanced-constructions-overview`, `discourse-cohesion`, `marked-word-order`, `nominalization` | propio |
| `pragmatic-implicature` | Implicaturas y cortesía indirecta | rule | B10 | `advanced-constructions-overview`, `discourse-cohesion`, `marked-word-order`, `nominalization` | propio |
| `style-editing` | Revisión estilística | rule | B10 | `advanced-constructions-overview`, `discourse-cohesion`, `marked-word-order`, `nominalization`, `register-shifts` | propio |
| `complex-punctuation` | Puntuación de incisos y subordinadas | rule | B10 | `advanced-constructions-overview`, `discourse-cohesion`, `marked-word-order`, `nominalization` | propio |
| `argument-structure` | Argumentación y contraargumentación | rule | B10 | `advanced-constructions-overview`, `discourse-cohesion`, `marked-word-order`, `nominalization` | propio |
| `irony` | Ironía, humor y doble sentido | rule | B11 | `advanced-constructions-overview`, `register-shifts`, `pragmatic-implicature` | propio |
| `stylistic-synonymy` | Sinonimia y precisión léxica | rule | B11 | `advanced-constructions-overview`, `register-shifts`, `pragmatic-implicature` | propio |
| `expressive-syntax` | Sintaxis expresiva | rule | B11 | `advanced-constructions-overview`, `register-shifts`, `pragmatic-implicature` | propio |
| `genre-conventions` | Convenciones de género y audiencia | rule | B11 | `advanced-constructions-overview`, `register-shifts`, `pragmatic-implicature` | propio |
| `intertextuality` | Intertextualidad y referencias culturales | rule | B11 | `advanced-constructions-overview`, `register-shifts`, `pragmatic-implicature` | propio |
| `advanced-cohesion` | Cohesión a través de textos extensos | rule | B11 | `advanced-constructions-overview`, `register-shifts`, `pragmatic-implicature` | propio |

#### Formación de palabras / Word formation — `word-formation`

Base de contraste: R06/R07/R15. Concepto de cada hoja: común si se marca **C**; en otro caso `ru/word-formation/<id>` (propio); — para introducción.

| ID de ficha | Título / objeto | Tipo | Bloque | Prerrequisitos (IDs de ficha) | Concepto |
|---|---|---|---|---|---|
| `word-formation-overview` | Definición / Definition | overview | B08 | `noun-classes`, `aspect-formation` | — |
| `word-roots` | Raíz, prefijo, sufijo, desinencia | rule | B08 | `word-formation-overview` | propio |
| `word-families` | Familias léxicas | rule | B08 | `word-formation-overview`, `word-roots` | propio |
| `diminutives` | Diminutivos y registro | rule | B08 | `word-formation-overview`, `word-families` | propio |
| `noun-derivation` | Derivación nominal | rule | B08 | `word-formation-overview`, `word-roots` | propio |
| `adjective-derivation` | Derivación adjetival | rule | B08 | `word-formation-overview`, `word-roots` | propio |
| `verb-derivation` | Derivación verbal | rule | B08 | `word-formation-overview`, `word-roots` | propio |
| `compounds` | Composición | rule | B08 | `word-formation-overview` | propio |
| `productive-patterns` | Productividad y límites | rule | B10 | `word-formation-overview`, `word-families`, `adjective-derivation` | propio |
| `prefix-polysemy` | Polisemia de prefijos | rule | B10 | `word-formation-overview`, `word-families`, `adjective-derivation` | propio |
| `borrowings` | Préstamos y adaptación | rule | B10 | `word-formation-overview`, `word-families`, `adjective-derivation` | propio |
| `abbreviations` | Siglas y abreviaturas | rule | B10 | `word-formation-overview`, `word-families`, `adjective-derivation` | propio |
| `lexical-collocations` | Colocaciones y restricciones | rule | B10 | `word-formation-overview`, `word-families`, `adjective-derivation` | propio |
| `paronyms` | Parónimos y falsos amigos | rule | B10 | `word-formation-overview`, `word-families`, `adjective-derivation` | propio |

## 3. Mapeo del núcleo común y decisiones lingüísticas

Las 25 filas siguientes corresponden a `content/curriculum/concepts.json` y a las 25 fichas de origen. Todos los mapeos son propuestos, no publicados. `direct` indica correspondencia suficiente de intención, no equivalencia palabra por palabra; `functional` señala realización estructural distinta; `partial` se reserva a una cobertura incompleta de intención ya trabajada. Las notas `ru.mapping.<concepto>` deben existir en es/en para relaciones funcionales. En los bloques iniciales se declara un mapeo solo con las fichas efectivamente entregadas; se amplía después sin cambiar el concepto.

| Concepto común | Relación propuesta | Fichas locales iniciales | Original ilustrativo y motivo |
|---|---|---|---|
| `hello-world/greet-and-ask-wellbeing` | direct | `greet-and-ask-wellbeing` | Привет! Как дела? / Здравствуйте! Как у вас дела?; trato. |
| `hello-world/reply-wellbeing` | direct | `reply-wellbeing` | Хорошо, спасибо. А у тебя? / А у вас? |
| `hello-world/ask-name` | direct | `ask-name` | Как тебя зовут? / Как вас зовут?; literalmente construcción de llamar. |
| `hello-world/give-name` | direct | `give-name` | Меня зовут Анна. |
| `hello-world/ask-age` | direct | `ask-age` | Сколько тебе лет? / Сколько вам лет? |
| `hello-world/give-age` | direct | `give-age` | Мне двадцать два года. |
| `hello-world/ask-residence` | direct | `ask-residence` | Где ты живёшь? / Где вы живёте? |
| `hello-world/give-residence` | direct | `give-residence` | Я живу в Мексике. |
| `pronouns/first-person-singular` | direct | `first-person-singular` | я — yo / I |
| `pronouns/second-person-singular` | functional | `second-person-singular`, `formal-vy` | ты informal; вы formal; nota `ru.mapping.second-person-singular`. |
| `pronouns/third-person-masculine` | direct | `third-person-masculine` | он; persona o nombre masculino. |
| `pronouns/third-person-feminine` | direct | `third-person-feminine` | она; persona o nombre femenino. |
| `pronouns/third-person-neuter` | functional | `third-person-neuter` | оно para referente neutro; no equivale a esto/eso en general, que puede ser это. Nota `ru.mapping.third-person-neuter`. |
| `pronouns/first-person-plural` | direct | `first-person-plural` | мы — nosotros/as / we. |
| `pronouns/second-person-plural` | functional | `second-person-plural`, `formal-vy` | вы — ustedes/vosotros / you (plural), y también singular cortés. Nota `ru.mapping.second-person-plural`. |
| `pronouns/third-person-plural` | direct | `third-person-plural` | они — ellos/as / they; no marca género. |
| `verbs/be-identity` | functional | `be-identity`, `byt` | Я студент. — Soy estudiante / I am a student; cópula cero en presente nominal neutral; был/буду para pasado/futuro. Nota `ru.mapping.be-identity`. |
| `verbs/have` | functional | `have` | У меня есть книга. — Tengo un libro / I have a book; poseedor con у + GEN y entidad poseída; иметь existe, pero no es equivalente universal. Nota `ru.mapping.have`. |
| `verbs/do-make` | functional | `do-make` | делать / сделать; elección por aspecto y colocación. Nota `ru.mapping.do-make`. |
| `verbs/say` | functional | `say` | говорить / сказать; no confundir говорить con el perfecto en toda acepción ni con рассказывать. Nota `ru.mapping.say`. |
| `verbs/like` | functional | `like` | Мне нравится чай. / Я люблю чай. — Me gusta el té; experimentante DAT frente a sujeto NOM. Nota `ru.mapping.like`. |
| `verbs/go` | functional | `go` | идти/ходить, ехать/ездить; dirección y medio, ampliación B06–07. Nota `ru.mapping.go`. |
| `verbs/eat` | functional | `eat` | есть/съесть, comer; se distingue есть existencial por contexto; aspecto y régimen. Nota `ru.mapping.eat`. |
| `verbs/drink` | functional | `drink` | пить/выпить; beber, aspecto y colocación. Nota `ru.mapping.drink`. |
| `nouns/person` | direct | `person` | человек; plural люди; flexión y uso de человек en cantidades. |

Notas funcionales de entrega: en el locale inglés explicar el equivalente *you* y *it*, y en español «tú/usted/ustedes/vosotros», «ello/eso» según contexto; no copiar literalmente la nota española. `formal-vy` declara ambos conceptos de pronombres; `byt` declara también `verbs/be-identity`; las fichas ampliatorias relevantes pueden declarar el concepto común además de su concepto propio. El SDD no añade un concepto común de artículo: el registro real solo tiene 25. `no-articles` es concepto propio; si el mantenedor registra posteriormente una intención común de artículo gramatical, proponer `not-applicable` con nota y `cardIds: []` para esa categoría, pero `functional` para determinación como función. Nunca usar `not-applicable` para un tema sin redactar.

### 3.1. Precisiones que deben sobrevivir a la simplificación

| Área | Regla de control editorial y contraste |
|---|---|
| Cópula | `Я студент.` / `Она студентка.`; el pasado usa `был/была`, el futuro `буду/будет`; instrumental predicativo es frecuente y se enseña por contexto. `есть` puede expresar existencia; no insertar `есть` en toda identificación. |
| Posesión | `У меня есть книга.` / `У меня нет книги.` / `У меня большая семья.`; presencia de есть depende de lo que se afirma. No glosar `меня` como sujeto nominativo. |
| Casos | Seis casos generales; las formas secundarias de locativo/partitivo y vocativos no justifican imponer un séptimo paradigma universal. El caso no tiene una sola traducción. Acusativo animado: masculino singular y plural con forma de genitivo en los paradigmas pertinentes; no todo femenino singular cambia por animacidad. |
| Aspecto | Imperfectivo puede expresar hecho pasado acabado, hábito, proceso o repetición; perfectivo presenta un evento como totalidad, no siempre un resultado material. El perfectivo no tiene presente temporal habitual; su forma no pasada suele ser futura. No derivar el par por un prefijo automático ni confundir acción léxica con aspecto. |
| Movimiento | `Я иду в школу.` frente a `Я хожу в школу каждый день.`; ambos imperfectivos. `ехать/ездить` para transporte. `пойти` expresa inicio de marcha y no es mero pasado/perfectivo universal de ходить. Prefijos introducen trayectorias y relaciones aspectuales. |
| Concordancia | Adjetivos largos concuerdan género, número y caso; formas cortas tienen otro comportamiento. Pasado verbal marca género en singular, número en plural; presente marca persona/número. |
| Numerales | `один год`, `два года`, `пять лет`, `одиннадцать лет`, `двадцать один год`; explicar la regla nominativa/acusativa pertinente y los casos oblicuos por separado. |
| Negación | `Никто не пришёл.` con concordancia negativa; no se cancela como doble negación lógica. Genitivo de negación no obligatorio en todos los contextos. |
| Orden | SVO es un punto de partida neutral, no regla rígida; caso, foco, contexto y entonación condicionan alternativas. No invertir automáticamente sujeto y verbo para preguntas. |
| Registro | `Привет` informal; `Здравствуйте` cortés o plural. `Вы` mayúscula por convención de tratamiento singular en ciertos textos, no regla para todo plural ni toda conversación. |
| Falsos amigos | `магазин` tienda / store, no magazine; `фамилия` apellido / surname, no familia/family; `аккуратный` ordenado/cuidadoso según contexto. |

## 4. Contrato editorial y muestras de diseño

### 4.1. Árbol de entrega y fronteras

La primera entrega de contenido (no esta especificación) será un árbol completo en `content/languages/ru/` con `profile.json`, `sources.json`, `concepts.json` (extensiones), `mappings.json`, `groups.json` solo cuando haya grupos propios activos, originales de fichas, expresiones, ejemplos, y localizaciones `es` y `en`. Audio y media solo con archivos reales. No crear `publication.json` de mandarín para ruso. `standards.json` y `exercises.json` solo se materializan en un encargo explícito del mantenedor (la correspondencia de estándares se diseña aquí). No introducir una carpeta de planificación dentro del árbol del idioma. Rutas públicas `/apuntes/ru/<grupo>/<ficha>/` y `/en/apuntes/ru/<grupo>/<ficha>/`, con base del despliegue cuando corresponda. Enlaces internos `card:ru/<ficha>`. No escribir páginas MDX, sidebar, rutas o registros generados.

Cada original Markdown es solo frontmatter con `id`, `languageId`, `groupId`, `kind`, `status`, `conceptIds`, `prerequisites`, `expressionIds`, `exampleIds`, `sourceIds`, `revision`; `paradigm` cuando corresponda. Las localizaciones son Markdown con sus campos y secciones `## Definición`/`## Definition`, `## Para recordar`/`## Remember`, `## Nota`/`## Note` opcionales. Un ejemplo tiene objetivo concreto, expresiones ordenadas, prerrequisitos y fuentes; explicación o título localizado si es útil. Para fichas de escritura y sonido, una muestra de lectura o contraste reemplaza la oración artificial. Cada localización de expresión declara traducción natural y glosas, no confundir una traducción idiomática con el análisis. Cada ficha y todas las expresiones referidas deben tener localización en ambos idiomas para el candidato bilingüe de ruso (requisito editorial propio, aunque v1 permita publicación con uno). Sin traducción automática como evidencia.

### 4.2. Escritura, lecturas y pronunciación

**Original:** ortografía rusa moderna, Unicode NFC, sin acentos pedagógicos añadidos al `text` normal; escribir `ё` cuando corresponda (Gramota recomienda uso en materiales de enseñanza para extranjeros [R02]); nunca reemplazarla globalmente por `е` ni convertir cualquier е en ё. El estrés léxico se muestra en `readings` con `system: "stress"`, usando acento agudo U+0301 sobre vocal cuando haga falta; no duplicarlo en ё ordinaria tónica. Monosílabos pueden quedar sin marca; en homógrafos siempre indicar sentido y contexto. La entrada canónica puede contener grafía acentuada solo cuando el objeto de la ficha sea precisamente el signo y su representación; no usarla para texto de síntesis por defecto. Separar grafía, pronunciación y ayuda.

**Transliteración:** esquema científico de tradición eslavística (referencia [R01]; convención editorial explícita, no reivindica ISO 9 ni ALA-LC). Clave `scientific-transliteration`. Correspondencia minúscula propuesta:

| Cirílico | а | б | в | г | д | е | ё | ж | з | и | й |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Latino | a | b | v | g | d | e | ë | ž | z | i | j |
| Cirílico | к | л | м | н | о | п | р | с | т | у | ф |
| Latino | k | l | m | n | o | p | r | s | t | u | f |
| Cirílico | х | ц | ч | ш | щ | ъ | ы | ь | э | ю | я |
| Latino | x | c | č | š | šč | ʺ | y | ʹ | è | ju | ja |

Conservar mayúsculas y puntuación, p. ej. `Я живу в Мексике.` → `Ja živu v Meksike.`. Esta tabla es una convención propuesta con dígrafos, no garantiza inversión biunívoca de toda cadena y no sirve para pasaportes. No modifica nombres oficiales en documentos. ALA-LC existe para catalogación [R09]; no mezclar sus convenciones con esta. El acento es un sistema aparte; no escribir *malako* como transliteración de молоко. La representación fonética de ejemplo es [məlɐˈko]; lectura con acento молоко́. Las decisiones de identificación de sistema se validarán contra render y búsqueda antes del primer contenido.

**IPA:** `system: "ipa"`, notación fonética entre corchetes, nivel pedagógico consistente (sin falsa precisión de un hablante no grabado); usar barras solo si se ofrece análisis fonológico y se define su convención. No mezclar los análisis de cinco/seis fonemas vocálicos; enseñar seis cualidades vocálicas tónicas de referencia y explicar que el estatus fonémico de [ɨ] se analiza de maneras distintas. Mostrar [ʲ] para palatalización y distinguir [ʂ], [ʐ], [tɕ], [ɕː], [ts], [x], [ɨ]. No hacer equivaler automáticamente х a una jota española en todas las variedades, р a English r o щ a un grupo consonántico /ʃtʃ/. Anotar reducción contextual, ensordecimiento final, asimilaciones, acento móvil e intonación; no una lectura aislada para toda frase. IPA no implica grabación. [R01–R04]

**Ayudas localizadas:** `learnerReadings` en es/en, opcionales y claramente aproximadas. Para `молоко́`: es «ma-la-KÓ» (la vocal inicial se reduce; no tres vocales plenas), en «muh-luh-KOH» (no añadir diptongo inglés pleno). Preferir IPA y audio para sonidos sin equivalente, con instrucciones articulatorias. La ayuda no sustituye la escritura ni debe enviarse al sintetizador. No inventar que una aproximación representa exactamente una pronunciación. En niveles intermedios reducir gradualmente dependencia de romanización; dejarla disponible según preferencia del lector, no cambiar UI.

### 4.3. Segmentación y rasgos

Segmentar palabras ortográficas, espacios y puntuación en su orden exacto; solo separar morfemas si la ficha lo enseña. Identificadores de segmentos `s1`, `s2`, etc. estables dentro de revisión. Usar las categorías reconocidas por `annotations.mts`: `noun`, `proper-noun`, `pronoun`, `verb`, `auxiliary`, `adjective`, `adverb`, `determiner`, `article`, `adposition`, `conjunction`, `numeral`, `particle`, `interjection`, `unknown`. Ruso no usa categoría `article` por analogía. No anotar categorías en espacios/puntuación. Rasgos string propuestos, no nuevo enum del esquema:

| Clave | Valores de trabajo | Criterio |
|---|---|---|
| `case` | `nom`, `gen`, `dat`, `acc`, `ins`, `prep` | Solo cuando el caso se pueda resolver por contexto; `locative`, `partitive` como notas o extensiones documentadas si se necesitan. |
| `gender`, `number` | `masc`, `fem`, `neut`; `sg`, `pl` | Género solo donde aplica; `animacy: animate/inanimate` cuando pertinente. |
| `person` | `1`, `2`, `3` | No marcar persona en pasado por mera traducción. |
| `aspect`, `tense`, `mood` | `impf`, `pf`, `biaspectual`; `present`, `past`, `future`; `indicative`, `imperative`, `conditional` | Forma no pasada perfectiva: futuro en uso normal. |
| `verbForm`, `voice` | `finite`, `infinitive`, `participle`, `converb`; `active`, `passive` | No convertir -ся automáticamente en pasiva o reflexiva literal. |
| `politeness`, `degree` | `formal`, `informal`; `positive`, `comparative`, `superlative` | Según contexto, no forzar valores si no aportan. |

`lemmaId` solo apunta a ficha `lexeme` efectivamente existente y a un lema inequívoco; en tarjetas con conjuntos temáticos o pares de verbos no usarlo para atribuir una forma al lema incorrecto. No crear lemas falsos para satisfacer un campo opcional. Glosas `meaning`, `function`, `implicit`: la última con `segmentIds: []` cuando se explica un elemento ausente (cópula cero o artículo de traducción). No colorear una palabra rusa inexistente. Ejemplo: `Мне нравится чай.` → `Мне` (a mí, DAT), `нравится` (agrada, 3SG), `чай` (té, NOM sujeto); español «Me gusta el té», inglés «I like tea». El orden de las glosas no debe forzar el orden de la traducción. [R04–R06]

### 4.4. Muestras editoriales completas de diseño (no registros publicados)

Las muestras establecen nivel de granularidad, segmentación y traducciones. Se materializarán con revisión 1 y `draft`, y se completarán los archivos y fuentes durante sus respectivos bloques. No hay audio disponible ni revisión independiente. Las lecturas IPA son propuestas para cotejo con hablantes/lexicografía, no resultados observados. Los IDs de muestra son propuestas de producción, no fixtures ni archivos ya existentes.

**A. Ficha léxica `person` (B02).** Original principal `person-human`: `человек`, segmentación `s1: человек` (`word`, `noun`, `case: nom`, `gender: masc`, `number: sg`, `animacy: animate`), transliteración `čelovek`, acento `челове́к`, IPA `[tɕɪlɐˈvʲek]`. Traducciones es «persona», en «person»; glosa meaning del segmento, no traducir automáticamente por hombre/man. Ficha es: «Человек designa a una persona; es masculino gramatical, sin indicar necesariamente sexo.» / en: “Человек means a person; it is grammatically masculine without necessarily specifying sex.” Recordatorio: plural люди / plural люди. Nota: contador especial человек con numerales, anticipado en B04. Ejemplo `person-identity-example` usa `person-identity` (`Я человек.`); es «Soy una persona.» / en «I am a person.»; glosas Я = yo/I; человек = persona/person; implicit: «ser en presente; artículo en español» / “present-tense be; article in English.” Segmentos `Я` pronoun NOM 1SG, espacio, `человек` noun NOM M SG, punto; transliteración `Ja čelovek.`, lectura `Я челове́к.`. Prerrequisitos `first-person-singular`, `be-identity`; fuentes R04/R05, verificación léxica puntual en diccionario pendiente. En B02 el ejemplo se reutiliza al estudiar predicación.

**B. Regla y paradigma `personal-nominative` (B02).** Originales de forma, una expresión por celda; no almacenar strings sueltos en `paradigm.cells`. Rótulos bilingües exactos para `columnIds: [form]`, `rowHeading` Persona/Person y ocho `rows`.

| ID fila | Expresión/ID | Original y lectura | ES | EN |
|---|---|---|---|---|
| `first-sg` | `pronoun-ya` | я · ja | yo | I |
| `second-sg` | `pronoun-ty` | ты · ty | tú | you (informal singular) |
| `third-masc` | `pronoun-on` | он · on | él | he / it |
| `third-fem` | `pronoun-ona` | она́ · ona | ella | she / it |
| `third-neut` | `pronoun-ono` | оно́ · ono | ello; referente neutro | it (neuter antecedent) |
| `first-pl` | `pronoun-my` | мы · my | nosotros/as | we |
| `second-pl` | `pronoun-vy` | вы · vy | ustedes/vosotros; usted | you (plural or polite singular) |
| `third-pl` | `pronoun-oni` | они́ · oni | ellos/as | they |

Cada original conserva grafía sin acento (`она`, `оно`, `они`) y el acento en una lectura. Cada forma es un segmento `word` con `pos: pronoun`, `case: nom`, persona y número, género solo en tercera singular; glosa meaning localizada. Los valores IPA de palabra aislada se contrastarán con R01: [ja], [tɨ], [on], [ɐˈna], [ɐˈno], [mɨ], [vɨ], [ɐˈnʲi]. En `вы` registrar número morfológico plural y explicar referencia singular cortés, no mezclar rasgos. Definición es «El nominativo identifica normalmente al sujeto. El ruso distingue tres géneros en tercera persona singular.»; en “Nominative forms typically identify the subject. Russian distinguishes three genders in the third-person singular.” Recordatorio: la forma plural no marca género / plural forms do not mark gender. Ejemplo `pronoun-work-example`, `Я работаю. Мы работаем.` como dos expresiones; es «Trabajo. Trabajamos.»; en «I work. We work.»; glosas `Я` yo/I, `работаю` trabajo/work (1SG), `Мы` nosotros/we, `работаем` trabajamos/work (1PL). Lecturas `Ja rabotaju.` y `My rabotaem.`, acento `Я рабо́таю. Мы рабо́таем.`; verbos introducidos como anticipo de conjugación o enlace cuando `live-study-work` esté presente. No introducir dependencia cíclica: el paradigma se explica antes de la conjugación y los ejemplos ampliados pueden declarar ésta como prerrequisito propio tras publicación. R04/R05.

**C. Conversación `intro-dialogue` (B01).** Registros neutro-informal consistentes, interlocutores A/B descritos en título/explicación del ejemplo, nunca en el texto de síntesis. Orden de expresiones para `intro-dialogue-example`:

| ID | Original, lectura con acento y transliteración | ES natural | EN natural |
|---|---|---|---|
| `intro-hello` | Привет! Как тебя зовут? / Приве́т! Как тебя́ зову́т? / Privet! Kak tebja zovut? | ¡Hola! ¿Cómo te llamas? | Hi! What's your name? |
| `intro-name` | Меня зовут Анна. А тебя? / Меня́ зову́т А́нна. А тебя́? / Menja zovut Anna. A tebja? | Me llamo Anna. ¿Y tú? | My name is Anna. And you? |
| `intro-answer` | Меня зовут Максим. / Меня́ зову́т Макси́м. / Menja zovut Maksim. | Me llamo Maksim. | My name is Maksim. |

Segmentos y glosas de cada turno (cada espacio y signo es un segmento separado, sin glosa; las palabras siguientes dan `pos`, rasgo útil y glosa es/en):

- `intro-hello`: `Привет` interjection, hola/hi; `Как` adverb, cómo/how; `тебя` pronoun ACC 2SG, a ti/you (object); `зовут` verb present 3PL impf, llaman/call. Signos `!`, espacio, dos espacios interiores y `?` se conservan en su posición. Glosa implícita: sujeto humano inespecífico no expresado / unspecified human subject omitted.
- `intro-name`: `Меня` pronoun ACC 1SG, a mí/me; `зовут` verb present 3PL, llaman/call; `Анна` proper-noun NOM, Anna/Anna; `А` conjunction, y/and; `тебя` pronoun ACC, a ti/you. La pregunta elíptica recupera cómo te llaman / what they call you. Separar punto, espacios y signo final.
- `intro-answer`: `Меня` pronoun ACC, a mí/me; `зовут` verb present 3PL, llaman/call; `Максим` proper-noun NOM, Maksim/Maksim. Separar espacios y punto. Variantes formales posteriores `Как вас зовут?`, no combinar con `А тебя?` sin cambio de contexto explícito.

Ficha es «Intercambia el nombre sin traducir palabra por palabra la fórmula меня зовут.»; en “Exchange names using the conventional меня зовут pattern rather than translating word for word.” Nota: el objeto en acusativo y el sujeto indefinido se anticipan, no requieren haber estudiado casos. Ejemplo depende de `ask-name`, `give-name` y `hello`; ampliación posterior añade edad, residencia y bienestar. Se mantiene la conversación completa como conjunto de turnos; IPA de frase y grabación a revisar según entonación, no inferidas de cada token. Fuentes R04/R05/R07 (modelos propios, no citas de corpus).

### 4.5. Muestra literal del contrato v1

Ejemplo de formato de A; no copiar al repositorio sin sus archivos relacionados. No se entrega este fragmento como árbol validado.

`content/languages/ru/groups/nouns/person.md`

```yaml
---
id: person
languageId: ru
groupId: nouns
kind: lexeme
status: draft
conceptIds: [nouns/person]
prerequisites: [nouns-overview, be-identity]
expressionIds: [person-human]
exampleIds: [person-identity-example]
sourceIds: [cornell-grammar, bucknell-grammar]
revision: 1
---
```

`content/languages/ru/expressions/person-human.json`

```json
{
  "id": "person-human",
  "languageId": "ru",
  "text": "человек",
  "lang": "ru",
  "readings": [
    {"system": "scientific-transliteration", "value": "čelovek"},
    {"system": "stress", "value": "челове́к"},
    {"system": "ipa", "value": "[tɕɪlɐˈvʲek]"}
  ],
  "segments": [{"id": "s1", "text": "человек", "kind": "word", "pos": "noun", "features": {"case": "nom", "gender": "masc", "number": "sg", "animacy": "animate"}, "lemmaId": "person"}],
  "audioIds": [],
  "sourceIds": ["cornell-grammar", "bucknell-grammar"],
  "revision": 1,
  "synthesis": null
}
```

`content/languages/ru/locales/es/expressions/person-human.json`

```json
{"expressionId":"person-human","locale":"es","status":"draft","sourceRevision":1,"naturalTranslation":"persona","glosses":[{"segmentIds":["s1"],"text":"persona","kind":"meaning"}]}
```

`content/languages/ru/locales/en/expressions/person-human.json`

```json
{"expressionId":"person-human","locale":"en","status":"draft","sourceRevision":1,"naturalTranslation":"person","glosses":[{"segmentIds":["s1"],"text":"person","kind":"meaning"}]}
```

`content/languages/ru/examples/person-identity-example.json`

```json
{"id":"person-identity-example","expressionIds":["person-identity"],"prerequisiteIds":["first-person-singular","be-identity"],"sourceIds":["cornell-grammar","bucknell-grammar"],"revision":1}
```

`content/languages/ru/locales/es/cards/person.md`

```markdown
---
cardId: person
locale: es
title: Persona — человек
status: draft
sourceRevision: 1
searchTerms: [persona, ser humano, человек, люди, chelovek]
---
## Definición
Человек designa a una persona. Su género gramatical es masculino, sin indicar necesariamente sexo.

## Para recordar
El plural habitual es люди.

## Nota
En algunas expresiones de cantidad se conserva человек, como пять человек.
```

`content/languages/ru/locales/en/cards/person.md`

```markdown
---
cardId: person
locale: en
title: Person — человек
status: draft
sourceRevision: 1
searchTerms: [person, human, people, человек, люди, chelovek]
---
## Definition
Человек means a person. It is grammatically masculine without necessarily specifying sex.

## Remember
The usual plural is люди.

## Note
Some quantity expressions retain человек, as in пять человек.
```

El resto de los registros del ejemplo se materializa a partir de A cuando se desarrolle B02 (incluidos `person-identity` y ambos locales); no afirmar que siete fragmentos aislados forman una entrega verificable. Para `paradigm` de B, usar las ocho expresiones del cuadro y etiquetas exactas en `locales/*/cards/personal-nominative.md`; para C, `examples/intro-dialogue-example.json` enumera los tres IDs en orden y cada uno tiene localizaciones propias. Todas las expresiones contienen `sourceIds`, `segments`, `readings`, `audioIds` y `lang`; `register` solo si aporta, `synthesis: null` mientras haya ambigüedad no revisada.

### 4.6. Acumulación, volumen y búsqueda

Cada ficha de regla: al menos dos contrastes propios (forma correcta, variante/contexto; error explicado cuando aporte); cada ficha léxica: lema y al menos un ejemplo contextual, con género, flexión o aspecto relevante. Las fichas temáticas tienen conjuntos de 12–25 unidades iniciales según tema; subdividir cuando exceda legibilidad, conservar ID existente y añadir extensiones. No usar el número de unidades como mínimo oficial. En cada bloque revisar cobertura de léxico receptivo/productivo, separar lema, forma y acepción. Los pares aspectuales y verbos de movimiento deben mostrar contextos con cambios de interpretación, no una columna de traducción aislada. Conversaciones cortas B01–05, textos de 80–180 palabras B06–07, textos más extensos y diversos B08–11 según objetivo; no copiar textos protegidos. Conservar temas y personas ficticias (Anna, Maksim, María, un estudiante, una ciudad, una cafetería) para reutilizar léxico sin depender de una historia obligatoria. Alternar nombre, persona, género, número y registro, no encerrar el femenino en profesiones estereotipadas.

Cadena acumulativa de ejemplo: `Привет!` → `Я Анна.` → `Я студентка.` → `Я читаю книгу.` → `Я читаю интересную книгу.` → `У меня нет книги.` → `Вчера я читала книгу.` → `Вчера я прочитала книгу.` → `Я еду в библиотеку.` → `Я приехала в библиотеку.` → `Книга, которую я прочитала, интересная.`. Cada ficha añade una operación lingüística y explica las novedades. Si hay un anticipo (edad, posesión, caso, conjugación, negación), nota mínima localizada; no depender de una ficha futura ni enlazar públicamente a un borrador. Ejemplos de consulta avanzada comparten conceptos, no duplican definiciones. Revisión espaciada temporal es otra función, no esta progresión.

Búsqueda incluye títulos, términos rusos en cirílico, formas frecuentes, transliteraciones con y sin diacríticos como alias explícitos (`čelovek`, `chelovek`), términos es/en (`acusativo`, `accusative`, `винительный падеж`), y variantes ё/е de búsqueda si no cambian el sentido. No normalizar automáticamente homógrafos como `все` y `всё` ni borrar acentos cuando el ejercicio los evalúa. La traducción natural no es glosa ni identificación de morfema. Si hay opciones válidas se documenta contexto. No atribuir a la interfaz funciones de búsqueda o traducción aún no comprobadas.

## 5. Audio, pronunciación y accesibilidad

Audio preferido: grabación original autorizada de hablante competente de la variedad de referencia, con revisión de texto, acento, variante, velocidad y sentido; después archivos generados con motor/voz/licencia comprobados, luego voz local del dispositivo según capacidades reales. No mezclar audio de variedades no señaladas ni una voz española/inglesa leyendo cirílico. Se deja `audioIds: []` cuando no se entregue archivo; `synthesis: null` para homógrafos sin resolución acreditada (`за́мок` castillo / castle, `замо́к` cerradura / lock; `му́ка` tormento / torment, `мука́` harina / flour), letras aisladas, contrastes cuya síntesis sea inadecuada. Para los demás, valorar texto original o versión de síntesis rusa explícita revisada conforme al contrato; no forzar el acento con un carácter que el motor ignore. `review` solo tras prueba real, nunca inventar persona/fecha/evidencia. El audio no depende del locale de explicación.

| Familia de prueba | Muestras propuestas | Aceptación lingüística |
|---|---|---|
| Expresión principal | Привет!, Здравствуйте!, человек | Identidad léxica, acento y registro adecuados. |
| Frase | Меня зовут Анна. / Мне двадцать два года. | Ritmo, acento de palabras y entonación natural; no deletreo de abreviaturas. |
| Contrastes | был/бил; угол/уголь; лук/люк; шить/щит; год/года | Discriminación relevante; los dos primeros contrastan vocal o palatalización, otros ilustran contrastes y ensordecimiento. No llamar par mínimo a los que difieran en varios rasgos. |
| Homógrafos | замок, мука con acento y sentido separados | Una lectura por sentido, no voz incorrecta ni traducción como síntesis. |
| Frase conectada | Где вы живёте? / Как тебя зовут? | Pregunta, coarticulación y cortesía coherentes. |
| Aspecto y casos | читать/прочитать; в школе/в школу; Я иду/Я хожу | Cada archivo reproduce solo su expresión, sin intercalar comentarios. |

Para audio generado, registrar motor, versión, voz, condiciones de licencia del motor/modelo/voz y permiso explícito de redistribuir resultado. Web Speech no garantiza voz local ni disponibilidad; Piper es solo candidato de producción del maestro, no una aprobación de sus modelos rusos. Corpus de habla НКРЯ y JIPA sirven para cotejar, no extraer clips [R01/R07]. Archivos reales `media/<id>.<ext>` y `audio.json` con `id`, `expressionId`, `lang`, `textRevision`, `kind`, `path`, `sha256`, `voiceId`, `license`, `sourceIds`, `verified`; comprobar referencia inversa y hash. No entregar archivos ficticios. Verificar reproducción/stop, no autoplay, ausencia de voz, cambio es/en, lectura de etiquetas accesibles y dirección ltr; estas pruebas de UI son criterios para Codex, no cambios de este chat. Sin micrófono ni evaluación automática de pronunciación; comprensión auditiva requiere audio revisado.

## 6. Estándares y cobertura de dominio

### 6.1. Autoridades y ediciones

TORFL/ТРКИ: sistema estatal ruso de evaluación de ruso como lengua extranjera. Centro de Tomsk publica la Orden n.º 255 de 01-04-2014 (registro de Justicia n.º 32701 de 17-06-2014), y reglamento institucional de 31-03-2026. SPbPU describe seis niveles generales y cinco subpruebas. La norma incluye también una variante A1 para trabajadores migrantes distinta de la escala general; no incorporarla como séptimo grado del itinerario. El CEFR/MCER del Consejo de Europa, Companion Volume 2020, aporta descriptores comunicativos actualizados (incluida mediación). [R10–R14] La referencia editorial TORFL es la Orden 255 de 2014 y documentación institucional accesible; no se ha auditado todavía la vigencia jurídica completa, los mínimos léxicos/gramaticales oficiales por edición ni todos los modelos de prueba. Por tanto no declarar `verified`, cobertura total, porcentajes de dominio ni fechas de aplicación no contrastadas. El registro se completará por nivel y habilidad con localizadores y permisos, tras encargo explícito; no usar un manual comercial como lista oficial.

| Nivel CEFR / TORFL general | Bloques objetivo (no equivalencia exhaustiva) | Vocabulario y gramática | Comprensión / producción e interacción |
|---|---|---|---|
| Pre-A1 preparatorio (no nivel TORFL) | B01 | Cirílico, sonidos, fórmulas y nombres | Leer letras, comprender y repetir saludo y presentación con apoyo. |
| A1 / ТЭУ (elemental) | B01–B04 + selección inicial B05 | Referencia personal, presente, casos frecuentes, número, preguntas, léxico cotidiano | Entender mensajes cortos, presentarse, pedir información básica; escritura y habla guiadas. |
| A2 / ТБУ (básico) | B05–B06 | Casos generales, aspecto inicial, pasado/futuro, movimiento simple, servicios | Conversación sobre rutina, compra, orientación; escribir mensaje y comprender anuncios. |
| B1 / ТРКИ-I | B07–B08 | Aspecto en contexto, trayectorias, subordinación, régimen, derivación | Narrar, explicar opinión, resolver problemas, leer noticias y producir textos conectados. |
| B2 / ТРКИ-II | B09 | Subordinación, voz, aspecto discursivo, registros y colocaciones | Argumentar, sintetizar información, interpretar texto y audio más extensos. |
| C1 / ТРКИ-III | B10 | Léxico especializado, precisión, cohesión y matices | Adaptarse a interlocutores y géneros, exponer, reformular e interpretar implícitos. |
| C2 / ТРКИ-IV | B11 y ampliaciones tras auditoría | Variación estilística, sinonimia, usos marcados y convenciones discursivas | Comprender y reformular textos complejos, argumentar con precisión y flexibilidad. No equiparar con «ser nativo». |

Esta tabla es asignación pedagógica del SDD, no transcripción de una lista de examen. SPbPU identifica las cinco subpruebas: léxico/gramática, lectura, audición, escritura y oralidad. IDiom añade la dimensión de interacción y mediación como CEFR, sin afirmar que sean subpruebas TORFL independientes. Las metas de pronunciación, ortografía y léxico apoyan estas competencias. No prometer preparación suficiente con fichas solas. R10–R14.

### 6.2. Correspondencia verificable y denominadores

Para cada requisito oficial se registrarán edición, autoridad, fuente, localizador exacto (apartado/página/descriptor), nivel, habilidad, descripción propia, unidad del requisito y fichas/ejercicios realmente existentes. Los IDs de requisitos y el `standards.json` se ajustarán al esquema v1 y al ADR de estándares cuando se encargue ese archivo. No añadir campos de nivel a fichas o perfil. Estados de correspondencia `unmapped`/`partial`/`mapped` conforme a implementación; solo contar mapeo completo cuando contenido esté publicado y localizado, revisado y cubra la unidad. En un nivel sin inventario oficial exhaustivo, denominador indeterminado; no dividir por 434 fichas ni por una cifra genérica de vocabulario. Contar cada requisito una sola vez y por edición/habilidad, no sumar variantes ni traducciones. Separar cobertura editorial de consulta, estudio autodeclarado y evidencia de desempeño. Si el inventario está incompleto, informar recuento parcial y brecha sin porcentaje engañoso.

| Habilidad y muestra de objetivo | Fichas candidatas | Evidencia futura y brecha |
|---|---|---|
| Escritura A1: reconocer cirílico y redactar presentación breve | `cyrillic-alphabet`, `give-name`, `give-age`, `give-residence` | Tarea inédita con identificación de grafías y mensaje propio; una ficha leída no prueba escritura. |
| Léxico/gramática A2: expresar posesión, destino y tiempo | `have`, `genitive-negation`, `direction-v-na`, `past-tense`, `aspect-intro` | Elección de formas en contexto y respuestas alternativas revisadas. |
| Lectura B1: extraer información de narración/noticia | `past-story`, `short-news`, `motion-prefixed-aspect` | Texto original nuevo y preguntas verificables; registrar dificultad y longitud. |
| Audición B1/B2: identificar tema y datos relevantes | `travel-dialogue`, `lecture-notes` | Audio humano o generado revisado, preguntas sin texto visible en la tarea; adaptación accesible sin falsear evaluación. |
| Escritura B2/C1: justificar y resumir | `argumentative-text`, `report-summary`, `formal-letter` | Rúbrica de contenido, coherencia, gramática y registro; evaluación humana/autoestudio separado. |
| Oralidad e interacción C1/C2 | `discussion-turns`, `debate-advanced`, `genre-rewrite` | Interacción real con interlocutor y rúbrica; sin micrófono inicial, esta habilidad no se certifica. |
| Mediación CEFR 2020 | `mediation-summary`, `advanced-mediation` | Explicar información a otro destinatario; no confundir con traducción literal ni atribuir requisito TORFL sin fuente. |

No se copiarán pruebas completas de centros examinadores; diseñar tareas originales con objetivos comparables y permisos claros. La correspondencia oficial detallada de gramática/lexis se desglosa en B12 (cierre), con auditoría temprana por nivel desde B01. Si los documentos oficiales no autorizan redistribución, conservar solo referencia y paráfrasis permitida. Los bloques avanzados son un inventario inicial ampliable, no garantizan C2.

## 7. Secuencia de entregas, revisión y aceptación

### 7.1. Plan por bloques

Los números son internos, no títulos visibles. B00 es este SDD; B01–B11 producen contenido completo, no placeholders, en sublotes por grupo (aprox. 10–20 fichas por revisión cuando el tamaño lo requiera). B12 audita el conjunto y propone expansiones concretas de cobertura. Dependencias de bloques se acumulan; dependencias específicas del inventario gobiernan el orden dentro de cada bloque. No iniciar el siguiente sin las referencias que necesita. Las revisiones lingüísticas pueden coexistir con generación de borradores de otros grupos. Los recuentos son fichas de diseño (incluidos overview), no lemas, expresiones ni ejemplos.


| Bloque | Entrega y foco | Fichas nuevas | Acumulado | Nivel orientativo | Dependencias |
|---|---|---:|---:|---|---|
| B00 | SDD, inventario y diseño | 0 | 0 | — | Fuentes del proyecto |
| B01 | Arranque y escritura, presentaciones y cortesía | 41 | 41 | Pre-A1/A1 | B00; dependencias de §2 |
| B02 | Pronombres, verbos y sustantivos; núcleo de oración | 53 | 94 | A1 | B01; dependencias de §2 |
| B03 | Acusativo, género, plural, números y comunicación inicial | 63 | 157 | A1 | B02; dependencias de §2 |
| B04 | Genitivo, dativo y preposicional, cantidad y régimen | 36 | 193 | A1/A2 | B03; dependencias de §2 |
| B05 | Instrumental, seis casos, tiempo, aspecto inicial y vida diaria | 70 | 263 | A1/A2 | B04; dependencias de §2 |
| B06 | Aspecto contrastivo, movimiento sin prefijos, fonética conectada | 22 | 285 | A2/B1 | B05; dependencias de §2 |
| B07 | Movimiento prefijado, narración, servicios y numerales oblicuos | 33 | 318 | B1 | B06; dependencias de §2 |
| B08 | Sintaxis avanzada inicial, derivación, pronombres y régimen | 41 | 359 | B1/B2 | B07; dependencias de §2 |
| B09 | Subordinación compleja, aspecto discursivo y foco | 28 | 387 | B2 | B08; dependencias de §2 |
| B10 | Precisión, ortografía, registro, vocabulario especializado y géneros | 37 | 424 | C1 | B09; dependencias de §2 |
| B11 | Matices, recursos retóricos y mediación avanzada | 10 | 434 | C2 (objetivo) | B10; dependencias de §2 |
| B12 | Auditoría final y brechas oficiales, nuevas fichas si la auditoría las exige | por decidir | 434 (base) | A1–C2 | B01–B11 |

### 7.2. Criterios de cierre por bloque

| Bloque | Prueba lingüística discriminante | Evidencia mínima de cierre (no ejecutada aún) |
|---|---|---|
| B01 | Lectura de las 33 letras y contraste duro/blando; presentación formal/informal; edad y nombre sin calco español/inglés | Fichas de overview, 8 intenciones de saludo, expresiones es/en, primera conversación y lecturas. Revisar cada homógrafo, acento y tratamiento. Audio solo si verificado. |
| B02 | Pronombres nominativos, cópula cero, existencia/posesión, 8 verbos de origen y persona; presente 1SG/1PL | Las 25 intenciones ya tienen candidato y las notas de mapeo en ambos locales; contrastes de persona y género; no imponer artículos. |
| B03 | Acusativo animado e inanimado, concordancia adjetival, destino, números iniciales y primeras transacciones | Probar formas de nombres y adjetivos; no confundir dirección con lugar. Diálogos breves con léxico y preguntas ya disponibles. |
| B04 | Genitivo de ausencia, dativo de edad/gusto, preposicional de lugar y числительные | Paradigmas contrastados en singular/plural; 1, 2–4, 5+, 11–14 y compuestos; régimen de preposiciones, fechas y horas. |
| B05 | Instrumental, pronombres de seis casos, presente/pasado/futuro, introducción del aspecto | Cierre de paradigmas: celdas y rótulos es/en; pasado con género, futuro sin falso presente perfectivo; tareas de compra, direcciones y salud. |
| B06 | Ida/hábito, a pie/transporte, trayectos sin prefijo; aspecto en negación y repetición | Contrastes de movimiento ambos imperfectivos; comprobar acento móvil y lecturas de frases; textos breves de narración. |
| B07 | Trayectorias prefijadas, pares, relato pasado y cantidad en casos oblicuos | Comprobar régimen y diferencias de prefijos; textos sobre viaje/servicios/trabajo; situaciones con más de una respuesta válida. |
| B08 | Subordinación inicial, participios, -ся, indefinidos y derivación | Revisión de formas posibles vs imposibles; sujeto compartido de gerundio, concordancia negativa y régimen; no presentar todo sufijo como productivo. |
| B09 | Cadenas de subordinación, aspecto discursivo y orden informativo | Contrastes de registros y análisis de texto; ejercicio de identificación de fondo/eventos; alternativas de traducción. |
| B10 | Ortografía avanzada, géneros, colocaciones y precisión léxica | Textos originales formales y especializados, tareas de síntesis, revisión de falsos amigos y normas; evidencia separada de audio. |
| B11 | Ironía, implícitos, adecuación a audiencia, cohesión extensa | Texto complejo y paráfrasis propia, revisión por hablante competente y editor; documentar habilidades no evaluables en la plataforma. |
| B12 | Revisión de cobertura de las 25 intenciones y estándares por edición y habilidad | Auditoría de inventario/omisiones, informe de brechas, licencias, revisiones, estados y recuentos reales; no declarar dominio. |

### 7.3. Validaciones técnicas/editoriales y traza

1. Antes de cada lote: obtener snapshot del repositorio y comparar IDs, grupos, conceptos, versiones y contenido de `ru`; registrar fecha, commit y diferencias. Si una clave ya existe, reutilizarla o proponer migración explícita, no reasignarla silenciosamente. No bloquear una ficha por un tema futuro: usar anticipo breve. Asegurar que todos los prerrequisitos y las referencias existen en el árbol acumulado y que el DAG no tiene ciclos. No incluir grupos activos sin overview.
2. Preparar fuentes completas con `checkedAt`, `scope`, `evidence`, autor/edición/URL/licencia si acreditados. Para cada regla revisar una fuente normativa/descriptiva y el contexto de uso; corpus solo como consulta. Revisar traducción española e inglesa de forma independiente (no traducir la traducción), glosas y ayudas, registro, naturalidad y género. Los nombres de persona son ficticios. Registrar autoría y permiso; si la revisión no ocurrió, conservar `draft`.
3. Verificar UTF-8/NFC; concatenación exacta de segmentos, IDs únicos, glosas con referencias válidas, `lemmaId` léxico, anotaciones compatibles, ejemplos con al menos una expresión, orden de turnos, paradigmas rectangulares y celdas con IDs propios, etiquetas exactas de filas/columnas. Comprobar fuentes y revisiones de todas las expresiones referenciadas. Rechazar marcadores provisionales, campos extra y copias de fuentes protegidas. Si cambia un original publicado, incrementar `revision`, revisar localizaciones con `sourceRevision` vigente y audio `textRevision`; registrar rutas anteriores en `previousGroupIds` al mover, `retired` al retirar. La proyección pública no debe enlazar borradores.
4. Ejecutar en una copia del repo con `.node-version`, desde la raíz (comandos previstos, no ejecutados aquí):

```sh
npm run content:verify-language -- ru --delivery /ruta/entrega/content/languages/ru
npm run content:validate -- --input /ruta/candidato/content
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada --check
npm run verify:publication -- --input /ruta/candidato/content
```

El último comando concierne al piloto mandarín y a la habilitación pública; no inventar publicación rusa sin ese requisito. `--if-published` es solo la excepción descrita para el piloto en preparación. Validación del idioma no equivale a publicación. Registrar comando exacto, entorno, fecha, salida y código de retorno; si falla infraestructura, distinguir de error editorial. Las pruebas funcionales del mantenedor deben comprobar rutas directas es/en, ancestros de menú, búsqueda en cirílico y transliteración, identidad de favoritos/recientes, cambio de locale, anotaciones accesibles, reflow móvil, audio ausente y revisado y no regresión de otros idiomas; probar datos reales, no simular audio. TDD de plataforma corresponde a Codex.

5. Devolver ZIP o árbol completo `entrega/content/languages/ru/` más SDD en `entrega/specs/languages/ru/ru-sdd.md`, informe de cambios y evidencia fuera del árbol del idioma. En el informe enumerar altas, modificaciones, traslados, retiros, referencias pendientes, licencias y fuentes, estado real y propuestas transversales separadas. Entrega bilingüe mínima de cada lote: originales y sus dos locales completos; no publicar grupos vacíos. `reviewed`/`published` exigen `review` real (quién, cuándo, evidencia); la decisión de publicación es del mantenedor. No fabricar una revisión independiente ni el resultado de un validador.

## 8. Decisiones pendientes, referencias y control de alcance

### 8.1. Decisiones abiertas y bloqueos

| Punto | Evidencia que lo resuelve | Impacto |
|---|---|---|
| Snapshot de contenido y orden | HEAD único de Codex al iniciar B01, comparado con blobs de §1 | Reconciliar cualquier árbol ruso que aparezca y los IDs comunes; no se modificó repositorio. |
| Lecturas y render | Prueba con `scientific-transliteration`, `stress`, `ipa`, cirílico y combinantes; acuerdo con mantenedor de presentación | Confirmar nombres de sistemas, no modificar esquema. Las glosas y notas se conservan aunque una lectura no se muestre. |
| Derechos de fuentes y audio | Permisos expresos por recurso, atribución y licencias compatibles | No distribuir extractos/audio hasta confirmar. Contenido propio con titularidad/condiciones formalizadas por D19. |
| Revisión lingüística es/en | Cotejo de cada ficha con fuentes y hablante competente; revisión real de ambos locales | Todas las muestras actuales son draft. No inventar revisión. |
| TORFL y CEFR | Obtener texto normativo y mínimos por edición, comprobar vigencia y modelos por nivel; registrar localizadores y derechos | No calcular cobertura oficial ni reclamar C2; denominadores pendientes. |
| Lexicografía | Seleccionar diccionario normativo de formas, estrés y régimen; registrar consultas por ficha, contrastar frecuencia con corpus | Necesario al producir B01/B02, no afirmar que se verificaron todos los lemas. |
| Validación del contenido | Repo completo y Node fijado, verificador v1 y snapshot | Sin ejecución del verificador oficial en B00; solo auditoría estructural de este inventario. |
| Publicación/estándares/ejercicios | Piloto mandarín acreditado, autorización del mantenedor para registros de estándares y ejercicios | No escribir esos archivos ni modificar contratos comunes en este encargo. |

Propuestas al mantenedor (no cambios implementados): etiquetas es/en de idioma y tres grupos locales indicadas en §2; confirmar identificación de sistemas de lectura; confirmar tratamiento de búsqueda ё/е y acentos sin colapsar sentidos; confirmar el uso de `features` propuesto con UI accesible y si un orden editorial de fichas ya existe en el generador. El esquema v1 no tiene un campo `order` en ficha, por tanto no se añadirá; el inventario y el orden de conceptos son la fuente de diseño, no una garantía de orden de UI sin verificación. Si una necesidad no encaja, proponer ADR con caso concreto, sin crear contrato paralelo. `standards.json` y `exercises.json` son futuras extensiones autorizadas, no compromiso de esta entrega.

### 8.2. Referencias externas, alcance y uso

Fecha de consulta de todas las fuentes accesibles: 2026-12-12. Los IDs entre paréntesis son propuestas para `sources.json` en los bloques que realmente las utilicen. Para cada registro de fuente, `scope` delimitará qué regla respalda y `evidence` el apartado realmente visto; `license` se omitirá si no se acredita, y se anotará que solo se usa como referencia. Ninguna fuente fue copiada como material de curso.

| Ref / ID propuesto | Autoridad, edición, URL | Alcance consultado y permiso |
|---|---|---|
| R01 `jipa-russian` | Yanushevskaya y Bunčić, *Russian*, Journal of the International Phonetic Association, 45(2), publicación online 20-07-2015, [DOI 10.1017/S0025100314000395](https://www.cambridge.org/core/journals/journal-of-the-international-phonetic-association/article/russian/55589EC639ADEF1764B5ECD0B76970FA) | Introducción, apartados de consonantes y convenciones IPA; vocales/acento como contraste a revisar por ficha; descripción de una variedad de referencia, no toda Rusia. Citar y redactar propio, sin reproducir cuadros o grabación. |
| R02 `gramota-yo` | Gramota, *Правила русской орфографии и пунктуации*, manual académico, [uso de ё](https://gramota.ru/biblioteka/spravochniki/pravila-russkoy-orfografii-i-punktuatsii/upotreblenie-bukvy-e-v-tekstakh-raznogo-naznacheniya) | Regla específica de uso en textos de aprendizaje; no se auditó edición completa. Sin permiso de copia acreditado. |
| R03 `gramota-stress` | Gramota, *Русский орфографический словарь*, [Ударение. Произношение](https://gramota.ru/biblioteka/slovari/russkij-orfograficheskij-slovar/udarenie-proiznoshenie), y [Словарь русских словесных ударений](https://gramota.ru/biblioteka/slovari/russkoe-slovesnoe-udarenie/udareniya) | Convenciones de acento y ё; consulta parcial de páginas explicativas, no entradas de cada lema. Sin redistribución de diccionario. |
| R04 `cornell-grammar` | Cornell, *Beginning Russian Grammar*, [índice](https://russian.cornell.edu/grammar/toc.htm), [introducción](https://russian.cornell.edu/grammar/intro.htm), segunda edición de 1991, adaptación web Slava Paperno | Índice de progresión, casos, aspecto, movimiento, conjugación y tratamiento; gramática didáctica, no norma exclusiva. La introducción autoriza enlazar, no se deduce permiso de reproducir. |
| R05 `bucknell-grammar` | Bucknell University, [An On-line Russian Reference Grammar](https://www.departments.bucknell.edu/russian/language/index.htm) | Índice de categorías, casos, pronombres, verbos, aspecto, movimiento, preposiciones, participios. Cotejo puntual por capítulo pendiente. Referencia sin copia. |
| R06 `rusgram-project` | HSE School of Linguistics, [Русская корпусная грамматика](https://ling.hse.ru/Projects_RusLang_RusGram), y [proyectos asociados НКРЯ](https://ruscorpora.ru/page/corpora-projects) | Presentación institucional del método corpus-based; artículos específicos de [Rusgram](http://rusgram.ru) pendientes de consulta individual. Sin licencia de reproducción acreditada. |
| R07 `rnc` | Russian National Corpus, [portal](https://ruscorpora.ru/en/), [corpus hablado](https://ruscorpora.ru/en/corpus/spoken) | Existencia y alcance de corpus, útiles para uso y registro; no se hicieron extracciones o cálculos de frecuencia. No distribuir concordancias o audio. |
| R08 `arizona-russian` | University of Arizona, CERCLL, [Beginner’s Russian](https://oer.cercll.arizona.edu/llccommons/by-textbook/beginners-russian/), índice por manual de Kudyma, Miller y Kagan | Progresión de fonética, tratamiento, casos, preposiciones y presente; se consultó índice, no se importaron actividades. Verificar licencia por actividad si se reutiliza. |
| R09 `loc-romanization` | Library of Congress y American Library Association, [ALA-LC Romanization Tables](https://www.loc.gov/catdir/cpso/roman.html), ruso 2012 | Existencia de sistema bibliográfico alternativo; tabla rusa no auditada, no se adopta ni se atribuye equivalencia a nuestro esquema. |
| R10 `torfl-order-255` | Ministerio de Educación y Ciencia, Orden 255 del 01-04-2014, registro 32701; [registro de normativa de TSU](https://torfl.ido.tsu.ru/about/doc/), [ficha legal](https://www.consultant.ru/document/cons_doc_LAW_164437/2ff7a8c72de3994f30496a0ccbb1ddafdaddf518/) | Identificación del acto, fuente institucional y fecha. Intento de abrir PDF TSU falló; texto completo y vigencia no auditados. No copiar apéndice ni afirmar requisitos individuales exactos. |
| R11 `spbpu-torfl` | Peter the Great St. Petersburg Polytechnic University, [Testing Center](https://english.spbstu.ru/education/programs/short-term-programs/russian-language-studies/testing-center-russian-as-foreign-language/) | Página consultada: seis niveles generales A1–C2 y cinco subpruebas. Usar como descripción institucional, no copiar pruebas. |
| R12 `ugr-torfl` | Universidad de Granada, Centro de Culturas Eslavas, [Examen TRKI-TORFL](https://cceslavas.ugr.es/en/node/787) | Descripción de niveles y subpruebas, enlaces a modelos SPbU; ejemplos no descargados. Página con fechas históricas: no utilizar sus precios, horarios ni requisitos administrativos como actuales. |
| R13 `cefr-2020` | Consejo de Europa, [CEFR Descriptors](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors), Companion Volume 2020 | Página institucional consultada: actualización de descriptores y mediación. No inventariados todos los descriptores, no copiar escalas completas. |
| R14 `torfl-levels-2014` | Garant / ConsultorPlus, [referencia al apéndice de Orden 255](https://base.garant.ru/70679090/53f89421bbdaf741eb2d1ecc4ddb4c33/), [resumen de niveles](https://www.consultant.ru/document/cons_doc_LAW_164875/ac0775344ac0713ac1286aea4436276bd0645d73/) | Resultado indexado sobre niveles y variante migratoria; apertura del apéndice falló. Fuente auxiliar no sustituye texto normativo completo. |
| R15 `gramota-orthography` | Gramota, [manual de ortografía y puntuación](https://gramota.ru/biblioteka/spravochniki/pravila-russkoy-orfografii-i-punktuatsii) | Índice y reglas de vocales átonas; capítulos avanzados se revisarán al producir B10. Sin copia de manual. |

**Investigación adicional priorizada:** B01 consultas de acentuación y ortoepía por palabra, R01 y R02; B02–05 capítulos de flexión y régimen de R04/R05 y artículos de Rusgram; B06–07 aspecto y movimiento con concordancias de corpus (registrar consulta y fecha, ejemplos propios); B08–11 gramática avanzada, colocaciones y registro con revisión de fuentes; cada nivel TORFL obtener mínimos y modelos oficiales y verificar licencias, no solo manuales de preparación. Los recursos de dominio público/licencias abiertas pueden añadirse únicamente tras confirmar titularidad y edición. No se presupone cobertura exhaustiva de cada fuente ni una revisión humana externa.

### 8.3. Registro de cambios de esta entrega

- Alta: `specs/languages/ru/ru-sdd.md` (propuesta de especificación única). El árbol de contenido no se modifica en B00; no hay `profile.json` integrado, fichas reales, audio, traducciones publicadas ni archivos de estándares. Las muestras de §4 no son un bundle.
- Modificaciones, traslados y retiros de originales existentes: ninguno observado ni realizado.
- Validación realizada: lectura de ZIP y registros GitHub; recuento, patrón de IDs, unicidad de fichas, dependencias existentes en inventario, DAG, orden de bloque, correspondencia de los 25 IDs comunes y presencia de overview por grupo. La evidencia de auditoría interna aparece a continuación. No se ejecutó `content:verify-language` ni la UI, porque B00 no entrega un árbol de contenido y no se dispone de checkout ejecutable. Tampoco se han validado audio, cobertura oficial exhaustiva o revisión humana independiente.


**Resultado de comprobación interna de B00:** 22 grupos, 434 fichas, 25/25 conceptos del núcleo con destino, 434 IDs de ficha únicos; 1181 aristas de prerrequisito válidas; cero referencias inexistentes, cero ciclos (ordenación topológica completa), cero dependencias a bloque posterior, una introducción por grupo. Recuento por bloque: B01=41, B02=53, B03=63, B04=36, B05=70, B06=22, B07=33, B08=41, B09=28, B10=37, B11=10. No constituye validación de contenido v1 ni auditoría lingüística.


## 9. Registro de entrega B01 — 2026-12-12

**Estado editorial:** 41/41 fichas redactadas en español e inglés; 0 revisadas por tercero, 0 publicadas. La totalidad de B01 se entrega como originales de contenido, no muestras. El inventario de §2, las claves, los tipos y los prerrequisitos se conservan; B02 y posteriores no se materializan. Los cuatro grupos activos son `hello-world`, `script-sounds`, `interjections` y `dialogues`. La referencia §8.3 corresponde al histórico B00, no a esta nueva entrega.

**Base:** HEAD de GitHub `002108fa8e18dd04b798be9b08dd8b0989533d77`, consultado por identificador de commit. En `content/languages/` solo figuraba `zh-hans`. Los blobs de currículo y esquema permanecían iguales a los de §1.2; no existe material ruso previo que conservar o migrar en ese snapshot.

**Materialización:** 41 fichas, 157 expresiones originales (incluidas las 33 letras y pares homógrafos separados), 89 ejemplos, 21 fuentes, 29 conceptos propios y 8 mapeos directos comunes. 574 localizaciones (82 fichas, 314 expresiones, 178 ejemplos), 865 archivos de contenido. Los registros iniciales llevan revisión 1 y no llevan `review` inventado.

**Decisiones concretas de B01:** las grafías aisladas llevan `kind: other` en segmentos y AFI del nombre de la letra, no de sus valores contextuales; un paradigma de 33 filas en `cyrillic-alphabet` mantiene el tipo `script` del inventario, con mayúsculas como rótulos y minúsculas como expresiones. Las glosas de expresiones compuestas pueden solaparse para mostrar la función idiomática sin perder glosas por palabra. No se asignan `lemmaId` a tarjetas inexistentes de B02. Las ayudas localizadas son selectivas; AFI y transliteración están presentes en todas las expresiones, y el acento está separado en las expresiones de palabras y frases. Las transcripciones representan una lectura pedagógica, no un audio validado; no se publican archivos de audio ni se autoriza síntesis de borradores (`synthesis: null`). El ejemplo `intro-dialogue-example` conserva los tres turnos y los IDs de §4.4; se añaden otros dos intercambios, uno informal y otro cortés, con preguntas de edad y residencia. Las estructuras futuras aparecen como anticipos explicados, no como dependencias hacia fichas no entregadas. No hay cambios a UI, currículo transversal, manifiesto, contratos o código.

**Investigación:** el registro real de 21 fuentes está en `content/languages/ru/sources.json`. Se incorporaron consultas de Cornell sobre trato, dativo de edad, genitivo tras numerales y ubicación con в/во, además de las consultas de fonética, ё, acento, homógrafos, cortesía y puntuación. Los extractos de Gramota sobre `здравствуйте` y `пожалуйста` se recuperaron vía búsqueda, pero la apertura directa posterior falló; tampoco se pudieron abrir directamente las entradas de otros lemas ni el PDF del currículo ONU. No se registran como consultados íntegramente. Se conservan las fuentes como referencias, sin reproducir materiales ajenos ni afirmar permisos. Las palabras de contraste y los ejemplos conversacionales fueron redactados para IDiom. La revisión independiente de ortoepía, gramática y adecuación de traducción permanece pendiente, no la redacción.

**Cobertura:** B01 aporta preparación de escritura, fonología y funciones de interacción personal de arranque A1; los cinco dominios TORFL no quedan acreditados. No hay denominador oficial auditado, ni resultados de comprensión auditiva o expresión oral. No se materializan `standards.json`, `exercises.json` ni `publication.json`; no forman parte del encargo B01.

**Evidencia técnica:** comprobación local de tipos de registro mediante un subconjunto transcrito de las definiciones JSON Schema v1 consultadas, lectura UTF-8/NFC, metadatos YAML, integridad de IDs, referencias y dependencias, segmentos, glosas, localizaciones y paradigma. El verificador oficial `npm run content:verify-language -- ru --delivery /ruta/entrega/content/languages/ru` queda pendiente por falta de checkout ejecutable y DNS de GitHub no disponible en el contenedor. La comprobación local no equivale al parser oficial, `content:validate`, `content:generate` o pruebas de interfaz. Véase `informe-b01.md` y `evidencia-validacion-b01.json` en la raíz de la entrega.

**Cierre de alcance:** B01 redactado y comprobado internamente. Detener aquí hasta autorización expresa para B02.


## 10. Registro de entrega B02 — 2026-12-12

**Estado:** 53/53 fichas nuevas de B02 redactadas, 94/434 acumuladas. Ninguna revisión humana independiente ni publicación se acredita. B03 y siguientes no se materializan. Se conserva el inventario de §2 y todo original/localización de B01 sin modificación. B02 añade `pronouns` (11), `verbs` (19), `nouns` (11), `sentences` (6) y `polarity-questions` (6). El orden del perfil sigue el SDD, con nueve grupos activos y sus introducciones.

**Base:** ZIP B01 recibido, y snapshot HEAD `f0093b24153dae63e6943a16ed3d3569e8918597` consultado vía GitHub. Solo `zh-hans` figuraba en `content/languages`. Currículo y schema v1 conservan los blobs `93a265df460cbf05a275bdd19ff2ca0485da9325` (grupos), `1b952cfc06b1945a602a133936888b4fbc6f2e60` (conceptos), `43604b487800b032e6e47f841abba4c4600aa088` (schema). Se consultaron también `validate.mts` y `curriculum.mts`. Sin cambios transversales.

**Contenido nuevo:** 53 fichas, 272 expresiones, 116 ejemplos, 882 localizaciones, 31 conceptos propios, 17 mapeos y 20 registros de fuentes. Se añaden seis paradigmas (pronombres nominativos, dos conjugaciones, formas irregulares no pasadas, plurales regulares e irregulares) y once notas de mapeo funcional ES/EN. Acumulado: 94 fichas, 429 expresiones, 205 ejemplos, 1456 localizaciones, 60 conceptos propios, 41 fuentes, 25 mapeos comunes (14 directos, 11 funcionales), 2190 archivos bajo `content/languages/ru`.

**Decisiones editoriales:** los ocho pronombres de origen se distinguen por persona, número, género y tratamiento; `вы` formal singular conserva concordancia verbal plural, `оно` es neutro gramatical y no un equivalente indiscriminado de it. La identidad nominal en presente suele carecer de cópula visible; la existencia y posesión se distinguen de identidad y del homógrafo есть (comer). Se introducen los ocho verbos de origen con aspecto, régimen y diferencias de movimiento, no equivalencias universales palabra por palabra. La clasificación nominal tradicional de tres declinaciones se distingue de clasificaciones pedagógicas alternativas; animacidad y género no se deducen mecánicamente del significado. Se anticipan acusativo, genitivo, dativo y locativo como formas contextualizadas, sin dependencias a fichas futuras. El ejemplo escrito de Вы mayúscula se interpreta como correspondencia a una sola persona. Se conservan los IDs anteriores; algunas grafías reaparecen como registros con diferente función pedagógica, análisis flexivo, sentido o referencia (por ejemplo, есть, я, стол, метро), no como una sustitución de B01. `lemmaId` se usa solo cuando existe ficha léxica adecuada; los lemas individuales no materializados se describen en `features`. Las transcripciones AFI son pedagógicas, con acentos léxicos y variantes contextuales, sin medición acústica ni transcripción prosódica completa. Audio y síntesis revisada no se incorporan.

**Fuentes:** se incorporan consultas de Cornell (declinación, patronímicos, movimiento), Между нами (pronombres, predicación, conjugación, plural, posesión, interrogación, aspecto), Gramota (normas y consultas) y TUFS (expresión de gustos). `sources.json` distingue páginas HTML recuperadas de extractos indexados y de consultas que no pudieron abrirse íntegramente. No se copian tablas, diálogos, ejercicios ni audio de terceros; no se presume licencia de redistribución. Véase el informe B02.

**Cobertura:** A1 orientativo, lectura y escritura de frases simples, léxico y gramática básica, interacción introductoria. No existe un inventario oficial exhaustivo con denominador revisado ni evidencia de comprensión auditiva/producción oral real; no se genera `standards.json` ni se atribuye nivel certificado. Los 25 conceptos de origen tienen destino editorial en borrador, no cobertura pública. La revisión individual de acentuación, ortoepía, anotación y adecuación de ES/EN continúa como pendiente de publicación.

**Validación:** 2311 registros comprobados por un subconjunto transcrito del schema v1, 2190 archivos NFC/UTF-8, 144 aristas de prerrequisito de ficha, DAG de 94 fichas y 85 conceptos, 1296 segmentos y 1652 glosas localizadas. Referencias y localizaciones completas; 861 archivos previos de contenido idénticos byte a byte y cuatro agregados ampliados conservando las entradas anteriores. No se ejecutó el verificador oficial (falló la resolución DNS al intentar acceder al repositorio por Git); registrar resultado cuando el mantenedor pueda ejecutar `npm run content:verify-language -- ru --delivery /ruta/content/languages/ru`. No se acredita UI ni publicación. Cierre: B02 solamente; detenerse hasta autorización de B03.


## 11. Registro de entrega B03 — 2026-12-12

**Estado:** 63/63 fichas de B03 redactadas; 157/434 acumuladas (36,18 % del inventario, no de competencia). Sin revisión humana independiente ni publicación. No se materializa B04 ni posteriores. Se conserva §2 y los originales, ejemplos y localizaciones de B01/B02, sin cambios de ID, revisión, rutas ni retiros. Se mantienen los 25 mapeos comunes y las notas funcionales de B02.

**Base:** ZIP B02 y snapshot HEAD `f0093b24153dae63e6943a16ed3d3569e8918597`, consultado vía conector GitHub; blobs de schema v1 `43604b487800b032e6e47f841abba4c4600aa088`, currículo de grupos `93a265df460cbf05a275bdd19ff2ca0485da9325` y conceptos `1b952cfc06b1945a602a133936888b4fbc6f2e60`; `validate.mts` `5c3a13d501adc1997e354e83f1522e91177d8050`; contrato de entrega `f7ef27cf66b5c01bfd9535b880ea86446116dcd1`. Sin modificación de contratos o software.

**Altas:** 63 fichas, 383 expresiones, 139 ejemplos, 1170 localizaciones ES/EN, 54 conceptos locales, 16 registros de fuentes y ocho paradigmas. Se referencian además 33 expresiones previas directamente. Grupos con altas: `pronouns` 1, `verbs` 2, `noun-cases` 7, `adjectives` 7, `adverbs` 6, `determiners` 6, `adpositions` 3, `conjunctions` 5, `numbers-quantity` 7, `thematic-vocabulary` 9, `daily-expressions` 7, `dialogues` 3. Nueve grupos nuevos activos (18 en total); `noun-cases` es propio y usa `groups.json` con `order: 20` (primer entero posterior a los 19 grupos comunes), mientras `profile.groupOrder` reproduce el orden de catálogo previsto en §2 para los grupos ya activos. Propuesta al mantenedor: `group.noun-cases.label` = «Casos y declinación» / «Cases and declension»; no se editan los mensajes UI comunes. Las propuestas de los demás grupos propios se mantienen para sus bloques.

**Decisiones lingüísticas:** acusativo de sustantivos, pronombres y adjetivos, distinción de animacidad y coincidencias formales, concordancia de género y número, demostrativos y posesivos nominativos, adverbios, destino y tiempo, coordinación y causa. Los cardinales incluyen 0–19, decenas y centenas hasta 900, millares y composición, género de uno y dos y lectura de códigos. Se amplía vocabulario temático y fórmulas cotidianas, con secuencias de cafetería, aula y familia. Los otros casos que aparecen en pedidos, posesión, cuantificación y contacto son fórmulas de anticipación; su análisis sistemático no se acredita antes de B04–B05. Se conservan dependencias de ficha del inventario y los ejemplos se vinculan a ellas; las formas nuevas dentro de B03 pueden presentarse como contrastes o anticipaciones contextualizadas en fichas introductorias. No se introducen dependencias a bloques futuros. Se mantienen grafías coincidentes como registros separados cuando tienen distinta función (его acusativo/posesivo, новый nominativo/acusativo) y `lemmaId` solo cuando existe ficha léxica individual adecuada. Los nuevos registros de expresión llevan prefijo `b03-`; para lemas agrupados se usa `features.lemma` cuando procede, sin inventar fichas fuera del inventario. IPA analítico por palabras, no transcripción prosódica o grabación revisada; se documentan límites de reducción, asimilación y entonación. Ejemplos y precios ficticios, sin datos personales reales.

**Fuentes:** ampliación en `sources.json`: Между нами (usos de caso, acusativo, formas y demostrativos, destino, coordinación, números de teléfono, alcance curricular, glosario, tablas de declinación) y Грамота.ру (animacidad, numerales y ortografía). La evidencia distingue HTML recuperado de extractos indexados y aperturas bloqueadas. No se atribuyen licencias no constatadas ni se copian materiales didácticos, audios o exámenes. Se mantiene `draft` para revisión léxica, ortoépica, pedagógica y de derechos. Referencia orientativa A1; no constituye denominador ni cobertura certificada TORFL.

**Validación local:** 4137 registros comprobados contra definiciones pertinentes transcritas del schema v1, 3946 archivos UTF-8/NFC y claves únicas; 245 aristas de ficha, DAG de 157 fichas y 139 conceptos (incluidos los comunes), 2355 segmentos, 3024 glosas localizadas. Sin referencias ausentes, ciclos o locales faltantes en las comprobaciones ejecutadas. 2187 archivos anteriores del contenido idénticos byte a byte; tres agregados ampliados preservando datos anteriores. El ZIP pasó pruebas de CRC y SHA-256. Verificador oficial no ejecutado: el acceso directo Git falló por DNS; pendiente `npm run content:verify-language -- ru --delivery /ruta/content/languages/ru`. No se acredita publicación, prueba de UI, audio verificado ni revisión independiente. Detener tras B03 hasta autorización de B04.
