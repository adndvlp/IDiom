# IDiom — SDD de chino mandarín simplificado

**ID** `zh-hans` · **Versión** 0.2 · **Fecha** 2026-12-12 · **Estado** B01 integrado en `draft`. Publicación pendiente de revisión humana, derechos y audio.

**Ruta** `specs/languages/zh-hans-sdd.md`.

Codex desarrolla e integra los originales, las anotaciones y las localizaciones `es`/`en`. Las revisiones lingüísticas humanas y los permisos de publicación se acreditan en cada bloque.

## 1. Punto de partida y alcance

### 1.1 Perfil y variedad

Se enseña mandarín estándar contemporáneo (普通话 Pǔtōnghuà), con caracteres normativos de China continental, registro cotidiano neutro y progresión hacia escritura formal. No se equipara todo el chino (macrolengua) con mandarín, ni escritura simplificada con una variedad oral. Se documentarán diferencias regionales pertinentes sin mezclar pronunciaciones en la misma lectura; cantonés, taiwanés tradicional, chino clásico y dialectología quedan fuera del núcleo. El estudiante no necesita saber chino, lingüística, inglés ni programación. La consulta es libre y el orden solo pedagógico. [P1, P2, R1, R4, R7]

Perfil inicial de B00 en `content/languages/zh-hans/profile.json`, blob `3a96f9b0b6df88292a5179e688c25ce0011478a7`. El perfil integrado de B01 declara los cuatro grupos de §9.1.

```json
{"id":"zh-hans","tag":"zh-Hans","voiceLocales":["zh-CN"],"script":"Hans","direction":"ltr","defaultReadingSystems":["pinyin"],"status":"draft","groupOrder":[],"availableLocales":["es","en"]}
```

La etiqueta de voz no sustituye `lang: zh-Hans` del texto; la escritura tampoco implica que cualquier voz con etiqueta `zh` tenga la pronunciación pretendida. No añadir campos al perfil.

**Alcance de diseño:** catálogo inicial completo de consulta, desde fórmulas de supervivencia hasta estructuras avanzadas, discurso y géneros especializados; expansión léxica y de alfabetización en oleadas verificables. No afirmar que el inventario finito equivale al léxico entero, ni que cubre todos los requisitos HSK/GF. Las nuevas entradas léxicas y de caracteres se inventariarán por lote, sentido y nivel con permisos acreditados antes de añadirlas. No publicar huecos, listas ficticias ni niveles completados. La revisión de una ficha no acredita producción oral o escrita del alumno.

### 1.2 Base lingüística y decisiones de corrección

- Escritura morfosilábica: distinguir carácter 字, palabra 词, morfema y componente. Un carácter suele corresponder a una sílaba/morfema, pero no siempre a una palabra; 葡萄 no se glosa como dos palabras. No enseñar que todos son dibujos. Diferenciar componente gráfico, radical de índice, componente fonético y significado; no convertir caracteres tradicionales mecánicamente (发 puede corresponder a 發 o 髮). [R4, R5, R10]
- Fonología: inicial, final, tono; no todas las combinaciones son posibles. Contraste de aspiración (b/p, d/t, g/k, j/q, zh/ch, z/c), no oposición española de sonoridad; distinción j/q/x frente a zh/ch/sh y z/c/s, n/ng, ü/u. Cuatro tonos léxicos y sílabas de tono neutro; el tercero no realiza siempre curva descendente-ascendente completa. Enseñar percepción, articulación y habla enlazada. [R3, R7]
- Morfosintaxis predominantemente analítica: el verbo no flexiona por persona ni tiene paradigmas de tiempo como español/inglés. El orden SVO es punto de partida, no regla universal; hay tópico, elipsis contextual, serialización, complementos posverbales y modificadores prenominales. La temporalidad combina contexto, adverbios, aspecto y modalidad. [R8, R9]
- Pronombres: 我/你/他/她/它, 们 en usos específicos, no declinar por caso. 他 y 她 se pronuncian tā; la distinción escrita no es género gramatical de sustantivos. 它 se emplea para referentes no humanos, no toda función de «eso/it». 这/那 expresan referencia demostrativa; el sujeto puede omitirse. [R7, R8]
- No hay artículo definido/indefinido obligatorio ni concordancia nominal de género. Número + clasificador + nombre; la definitud depende también de contexto, demostrativos y estructura informativa. 个 no es comodín normativo para todos los nombres. Separar 二/两, clasificador y medida. [R8, R11]
- Ser/estar: 是 para identificación nominal, 在 para localización, 有 para posesión/existencia, predicados de cualidad sin copula obligatoria. 很 puede cumplir función discursiva y no traducirse siempre como «muy». No construir *我是很好. [R7, R8]
- Negación: 不 para numerosos estados, hábitos e intenciones; 没(有) para ausencia y eventos no realizados según contexto; distinguir 不了 de 没…了. 了 perfectivo no es pasado ni siempre culminación, 了 final marca situación nueva según contexto; 过 experiencia, 着 estado durativo, 在/正在 progresión. [R8, R9]
- La cortesía depende del contexto: 你好吗 puede sonar formularia; 你好 es saludo útil, no traducir todo saludo español literalmente. 您, 请, 不好意思, 麻烦, títulos y formas de tratamiento con notas de registro. No enseñar 吃了吗 como saludo universal. [R7; cotejo por corpus y revisor en bloque]

### 1.3 Material del propietario y fuentes del proyecto

| Entrada consultada | Uso y límite |
|---|---|
| `Idioma esquema.zip`: leídos README y 25 Markdown (8+8+8+1; siete vacíos) | Conservar todas las intenciones. No importar archivos Obsidian ni metadatos macOS. No son traducciones chinas. Corregir Us/Them en función sujeto, Im → I'm; evitar calco de conjugación o artículo. |
| `guia-integracion-contenido.md` adjunta, commit de referencia 1889955 | Contrato práctico, estados, rutas, audio y verificador; prevalece esquema vigente. |
| `specs/idiom-sdd.md` v0.2, blob `a2b94f5efb1a523189e62351886c9b29320acfbe` | D08–D12, D14, D17, D19–D20; original independiente de locale, consulta libre, no backend, sin certificación. |
| `specs/curriculum/master-curriculum.md` blob `d1a06f3ef9325091d9b7db5cd91d53155c224e40` | 19 grupos y 25 conceptos semilla; las ampliaciones del documento no son IDs comunes ya implementados. |
| `content/curriculum/groups.json` blob `93a265df460cbf05a275bdd19ff2ca0485da9325`; `concepts.json` blob `1b952cfc06b1945a602a133936888b4fbc6f2e60` | Claves registradas, dependencias y mapeo de §3; no duplicar ni modificar. |
| `content/manifest.json` blob `968d1a16bd706979698b4768cd2a3790fc494891` | schemaVersion 1, locales es/en, piloto prioritario. |
| `specs/guides/guia-sdd-idiomas.md`, `contrato-de-entrega-v1.md`, `schemas/content-v1.schema.json`, `src/domain/reading/annotations.mts` | Estructura de este SDD, campos admitidos, categorías reales de render; consulta directa mediante GitHub. |
| AllDoc, guías de apuntes y SDD Go/Ruby/SQL/Rust | Precedente de granularidad y evidencia; no trasladar formatos de código ni el contrato de práctica. ZIP DSA inspeccionado por inventario, no leído completo; no es fuente de lingüística. |

Derechos: redacción, traducción, análisis y ejemplos propios, no copia de cursos, diccionarios, tablas oficiales ni concordancias de corpus. La política CC BY-NC 4.0 es candidata en el SDD maestro; titularidad y licencia efectiva deben verificarse con el mantenedor. Una licencia pública de lectura no implica redistribución. Mantener atribución, versión, permiso concreto y evidencias por recurso; CC BY-NC-SA no se relicencia unilateralmente a CC BY-NC. Ningún tercero aporta material reproducido en esta propuesta.

## 2. Árbol, dependencias e inventario

La tabla de inventario siguiente es el alcance nominal de fichas para el plan, no un manifiesto activo ni fichas ya redactadas. Se emplean los 19 grupos comunes sin grupos nuevos; el orden local propuesto adelanta números, estructura y preguntas para combinar léxico. Cada grupo tiene una introducción única `<grupo>-overview` visible como Definición / Definition. Los títulos posteriores son borradores de trabajo, sin numeración visible. El ID de ficha es único en todo el idioma. Para todo concepto nuevo del inventario se propone la clave local `zh-hans/<grupo>/<id-de-ficha>` salvo las 25 intenciones mapeadas en §3; la intención del concepto local es el objetivo de la ficha expresado en su título. Los `overview` no necesitan concepto propio. Si una ficha posterior comparte intención con otra, revisar antes de registrar una extensión innecesaria. Los conceptos locales se declaran solo al producir su ficha, con `kind`, `order`, `intent`, `prerequisites` existentes y sin ciclos. No hay cambios a `content/curriculum/`.

Dependencias: cada fila indica prerrequisitos adicionales de ficha, además del `overview` de su grupo (excepto el propio overview). Son mínimos pedagógicos propuestos, no restricciones de acceso. Las fórmulas de Hola Mundo anticipan gramática con explicación autosuficiente; no dependen de fichas futuras. Los ejemplos del piloto no requieren que el alumno termine fonología. No se crean dependencias inversas por referencias de repaso. Los grupos se muestran en el orden aquí listado; las fichas se publican por bloque en el orden topológico de dependencias, no necesariamente por grupo completo.

**Totales de esta línea base:** 19 grupos y 305 fichas nominales (19 overview y 286 de desarrollo). Las ampliaciones por estándares no están incluidas en esta cifra.

### Hola Mundo — `hello-world`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `hello-world-overview` | Definición / Definition | `overview` | B01 | — |
| `hello` | Saludar: 你好 / 您好 | `expression` | B01 | — |
| `greet-and-ask-wellbeing` | Saludar y preguntar cómo estás: 你好，你好吗？ | `expression` | B01 | `hello` |
| `reply-wellbeing` | Responder y devolver la pregunta: 我很好，谢谢，你呢？ | `expression` | B01 | `greet-and-ask-wellbeing` |
| `ask-name` | Preguntar el nombre: 你叫什么名字？ | `expression` | B01 | `hello` |
| `give-name` | Presentarse: 我叫安德烈斯 | `expression` | B01 | `ask-name` |
| `ask-age` | Preguntar la edad: 你多大了？ | `expression` | B01 | `hello` |
| `give-age` | Decir la edad: 我二十二岁 | `expression` | B01 | `ask-age` |
| `ask-residence` | Preguntar dónde vive: 你住在哪儿？ | `expression` | B01 | `hello` |
| `give-residence` | Decir dónde vive: 我住在墨西哥 | `expression` | B01 | `ask-residence` |
| `goodbye` | Despedirse: 再见 / 回头见 | `expression` | B01 | `hello` |
| `introduce-other` | Presentar a otra persona: 这是… | `expression` | B02 | `be-identity`, `demonstratives` |

### Escritura y pronunciación — `script-sounds`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `script-sounds-overview` | Definición / Definition | `overview` | B01 | — |
| `pinyin` | Leer Hanyu Pinyin y sus límites | `sound` | B01 | — |
| `syllable-structure` | Iniciales, finales y estructura silábica | `sound` | B01 | `pinyin` |
| `lexical-tones` | Cuatro tonos: 妈 麻 马 骂 | `sound` | B01 | `syllable-structure` |
| `neutral-tone` | Tono neutro y ritmo: 妈妈 / 吗 | `sound` | B01 | `lexical-tones` |
| `third-tone-sandhi` | Tercer tono contextual: 你好 | `sound` | B01 | `lexical-tones` |
| `aspiration` | Contrastes b/p, d/t, g/k | `sound` | B02 | `syllable-structure` |
| `sibilants` | j/q/x, zh/ch/sh/r, z/c/s | `sound` | B02 | `aspiration` |
| `vowels-finals` | Vocales, diptongos y finales nasales | `sound` | B02 | `syllable-structure` |
| `umlaut` | ü frente a u, j/q/x/y | `sound` | B02 | `vowels-finals` |
| `pinyin-spelling` | y/w, iou/uei/uen, apóstrofo y marcas tonales | `sound` | B02 | `vowels-finals`, `umlaut` |
| `sandhi-yi-bu` | Cambios de 一 y 不 | `sound` | B02 | `lexical-tones` |
| `connected-tones` | Grupos de terceros tonos, tono neutro y prosodia | `sound` | B04 | `third-tone-sandhi`, `neutral-tone`, `sandhi-yi-bu` |
| `erhua` | Erización 儿化 y variación regional | `sound` | B04 | `vowels-finals` |
| `hanzi` | Carácter, sílaba, morfema y palabra | `script` | B02 | `pinyin` |
| `strokes` | Trazos básicos y orden de escritura | `script` | B02 | `hanzi` |
| `components` | Estructura, radicales y componentes | `script` | B02 | `strokes` |
| `semantic-phonetic` | Componentes semánticos y fonéticos; límites | `script` | B03 | `components` |
| `simplified-forms` | Simplificación, variantes y homografías | `script` | B03 | `hanzi` |
| `polyphonic-characters` | Polifonía: 行、长、还、了 | `sound` | B04 | `pinyin`, `hanzi` |
| `punctuation` | Puntuación china, espacios y dirección | `script` | B02 | `hanzi` |
| `word-segmentation` | Segmentación y escritura de palabras en pinyin | `script` | B03 | `hanzi`, `pinyin-spelling` |
| `ime` | Escribir con IME pinyin y seleccionar candidatos | `script` | B03 | `pinyin-spelling`, `hanzi` |
| `character-families` | Familias de caracteres de alta utilidad | `script` | B05 | `semantic-phonetic` |
| `reading-strategies` | Reconocer palabras nuevas en contexto | `script` | B07 | `word-segmentation`, `character-families` |
| `formal-reading` | Lectura de nombres, cifras, abreviaciones y textos formales | `script` | B09 | `reading-strategies`, `formal-register` |

### Pronombres — `pronouns`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `pronouns-overview` | Definición / Definition | `overview` | B02 | `hello-world-overview` |
| `first-person-singular` | Yo: 我 | `lexeme` | B02 | — |
| `second-person-singular` | Tú: 你; usted: 您 | `lexeme` | B02 | `first-person-singular` |
| `third-person-masculine` | Él: 他 | `lexeme` | B02 | `first-person-singular` |
| `third-person-feminine` | Ella: 她 | `lexeme` | B02 | `third-person-masculine` |
| `third-person-neuter` | Referencia no humana: 它 | `lexeme` | B02 | `third-person-masculine` |
| `first-person-plural` | Nosotros: 我们 / 咱们 | `lexeme` | B02 | `first-person-singular` |
| `second-person-plural` | Ustedes: 你们 | `lexeme` | B02 | `second-person-singular` |
| `third-person-plural` | Ellos/ellas: 他们 / 她们 / 它们 | `lexeme` | B02 | `third-person-feminine`, `third-person-neuter`, `first-person-plural` |
| `personal-pronoun-table` | Personas y número: tabla de pronombres | `paradigm` | B02 | `third-person-plural`, `second-person-plural` |
| `pronoun-subject-object` | Misma forma en sujeto y objeto | `rule` | B02 | `personal-pronoun-table`, `basic-svo` |
| `reflexive-self` | 自己: reflexivo e intensificador | `lexeme` | B04 | `pronoun-subject-object` |
| `indefinite-pronouns` | 大家、别人、有人、每个人 | `rule` | B04 | `person`, `each-every` |
| `reciprocal` | 互相 / 彼此 | `rule` | B06 | `pronoun-subject-object` |

### Verbos — `verbs`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `verbs-overview` | Definición / Definition | `overview` | B02 | `pronouns-overview` |
| `be-identity` | Identificación nominal: 是 | `lexeme` | B02 | `first-person-singular` |
| `have` | Posesión: 有 | `lexeme` | B02 | `first-person-singular` |
| `do-make` | Hacer: 做 | `lexeme` | B02 | `first-person-singular` |
| `say` | Decir y hablar: 说 | `lexeme` | B02 | `first-person-singular` |
| `like` | Gustar: 喜欢 | `lexeme` | B02 | `first-person-singular` |
| `go` | Ir: 去 | `lexeme` | B02 | `first-person-singular` |
| `eat` | Comer: 吃 | `lexeme` | B02 | `first-person-singular` |
| `drink` | Beber: 喝 | `lexeme` | B02 | `first-person-singular` |
| `come` | Venir: 来 | `lexeme` | B02 | `go` |
| `live` | Vivir: 住 | `lexeme` | B02 | `give-residence` |
| `call-name` | Llamarse: 叫 | `lexeme` | B02 | `give-name` |
| `location-zai` | Estar en: 在 | `lexeme` | B02 | `be-identity` |
| `existence-you` | Existencia: 有 | `rule` | B02 | `have`, `location-zai` |
| `verb-invariance` | Verbo invariable por persona y tiempo | `rule` | B02 | `be-identity`, `personal-pronoun-table` |
| `see-look` | Ver y mirar: 看 / 看见 | `lexeme` | B03 | `basic-svo` |
| `listen-hear` | Escuchar: 听 / 听见 | `lexeme` | B03 | `basic-svo` |
| `ask-answer` | Preguntar y responder: 问 / 回答 | `lexeme` | B03 | `basic-svo` |
| `know` | Saber, conocer: 知道 / 认识 | `lexeme` | B03 | `basic-svo` |
| `study-work` | Aprender y trabajar: 学 / 学习 / 工作 | `lexeme` | B03 | `basic-svo` |
| `buy-sell` | Comprar y vender: 买 / 卖 | `lexeme` | B03 | `basic-svo` |
| `want-need` | Querer y necesitar: 想 / 要 / 需要 | `rule` | B03 | `basic-svo` |
| `give-take` | Dar, tomar: 给 / 拿 | `lexeme` | B03 | `basic-svo` |
| `separable-verbs` | Verbos separables: 见面、睡觉、帮忙 | `rule` | B04 | `basic-svo` |
| `verb-reduplication` | Atenuar o delimitar con AA / ABAB | `rule` | B05 | `separable-verbs` |
| `verb-complements-intro` | Verbo y complemento: mapa de patrones | `rule` | B05 | `basic-svo`, `aspect-le` |
| `word-formation-verbs` | Compuestos, transitividad y cambios de función | `rule` | B07 | `verb-complements-intro`, `word-segmentation` |

### Sustantivos — `nouns`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `nouns-overview` | Definición / Definition | `overview` | B02 | `verbs-overview` |
| `person` | Persona: 人 | `lexeme` | B02 | `be-identity` |
| `student` | Estudiante: 学生 | `lexeme` | B02 | `person` |
| `teacher` | Docente: 老师 | `lexeme` | B02 | `person` |
| `book` | Libro: 书 | `lexeme` | B02 | `person` |
| `water` | Agua: 水 | `lexeme` | B02 | `drink` |
| `food` | Comida: 饭 / 食物 | `lexeme` | B02 | `eat` |
| `school` | Escuela: 学校 | `lexeme` | B02 | `go` |
| `home` | Casa y hogar: 家 | `lexeme` | B02 | `live` |
| `name` | Nombre: 名字 / 姓 | `lexeme` | B02 | `call-name` |
| `noun-number` | Número sin flexión nominal obligatoria; 们 | `rule` | B03 | `person`, `personal-pronoun-table` |
| `noun-gender` | Ausencia de género gramatical y distinciones léxicas | `rule` | B03 | `person` |
| `noun-compounds` | Compuestos nominales, 名词短语 | `rule` | B04 | `noun-number`, `word-segmentation` |
| `proper-names` | Nombres propios, apellidos y tratamiento | `rule` | B03 | `name` |

### Números y cantidad — `numbers-quantity`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `numbers-quantity-overview` | Definición / Definition | `overview` | B02 | `nouns-overview` |
| `numbers-zero-ten` | Cero a diez: 零–十 | `paradigm` | B02 | — |
| `numbers-to-99` | Once a noventa y nueve | `rule` | B02 | `numbers-zero-ten` |
| `numbers-large` | 百、千、万、亿 y ceros internos | `rule` | B03 | `numbers-to-99` |
| `er-liang` | 二 frente a 两 | `rule` | B02 | `numbers-zero-ten` |
| `classifier-general` | Número + 个 + sustantivo | `rule` | B02 | `er-liang`, `person` |
| `classifier-book` | Clasificador 本 y libros | `lexeme` | B02 | `classifier-general`, `book` |
| `classifier-objects` | 张、件、条、只、辆、位 | `rule` | B03 | `classifier-general` |
| `measure-units` | 杯、瓶、碗、斤、公斤 | `rule` | B03 | `classifier-general`, `water` |
| `ordinal-numbers` | Ordinales con 第 | `rule` | B03 | `numbers-to-99` |
| `age-sui` | Edad con 岁 sin 有 obligatorio | `rule` | B02 | `numbers-to-99`, `give-age` |
| `money-price` | 元、块、角、毛、分 y precios | `rule` | B03 | `numbers-to-99` |
| `clock-time` | Horas, minutos y 半 / 刻 | `rule` | B03 | `numbers-to-99` |
| `dates-calendar` | Año, mes, día, semana y fecha | `rule` | B03 | `numbers-large` |
| `phone-digits` | Teléfonos, habitaciones, 幺 y dígitos | `rule` | B03 | `numbers-zero-ten` |
| `approximate-quantity` | 几、多、左右、上下 y aproximación | `rule` | B04 | `numbers-large`, `classifier-general` |
| `fraction-percent` | 分之, 百分之 y decimales | `rule` | B05 | `numbers-large` |
| `event-classifiers` | 次、遍、趟、下 | `rule` | B05 | `classifier-general`, `verb-complements-intro` |
| `quantity-contrast` | Conteo, medida y selección de clasificador | `rule` | B05 | `classifier-objects`, `measure-units`, `event-classifiers` |

### Estructura de oraciones — `sentences`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `sentences-overview` | Definición / Definition | `overview` | B02 | `verbs-overview`, `nouns-overview` |
| `basic-svo` | Sujeto + verbo + objeto | `rule` | B02 | `first-person-singular`, `eat`, `food` |
| `nominal-predicate` | Predicado nominal con 是 | `rule` | B02 | `be-identity`, `person` |
| `locative-predicate` | Sujeto + 在 + lugar | `rule` | B02 | `location-zai`, `school` |
| `existential-sentence` | Lugar + 有 + entidad | `rule` | B02 | `existence-you`, `home` |
| `adjectival-predicate` | Predicado de cualidad y 很 | `rule` | B03 | `quality-adjectives`, `basic-svo` |
| `time-place-order` | Orden de tiempo y lugar antes del verbo | `rule` | B03 | `basic-svo`, `clock-time`, `locative-predicate` |
| `subject-omission` | Sujeto u objeto omitido recuperable | `rule` | B03 | `basic-svo` |
| `noun-modifier-order` | Modificador antes de nombre | `rule` | B03 | `de-possession`, `quality-adjectives` |
| `serial-verbs` | Secuencia de verbos: 去买… | `rule` | B04 | `basic-svo`, `go`, `buy-sell` |
| `double-object` | Dar y enseñar: dos objetos | `rule` | B04 | `give-take`, `basic-svo` |
| `topic-comment` | Tópico y comentario; frente a sujeto | `rule` | B04 | `subject-omission`, `basic-svo` |
| `pivot-construction` | Construcción pivote: 请他来 / 让他去 | `rule` | B05 | `serial-verbs`, `double-object` |
| `sentence-information` | Tema, foco y orden marcado | `rule` | B07 | `topic-comment`, `pivot-construction` |

### Afirmación, negación e interrogación — `polarity-questions`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `polarity-questions-overview` | Definición / Definition | `overview` | B02 | `sentences-overview` |
| `question-ma` | Pregunta polar con 吗 | `rule` | B02 | `nominal-predicate` |
| `negation-bu` | Negación con 不 / 不是 | `rule` | B02 | `nominal-predicate`, `basic-svo` |
| `negation-mei` | Negación de 有 y hechos: 没(有) | `rule` | B02 | `have`, `basic-svo` |
| `answer-echo` | Respuesta breve repitiendo predicado | `rule` | B02 | `question-ma`, `negation-bu`, `negation-mei` |
| `question-ne` | 呢: devolver pregunta y contextualizar | `rule` | B02 | `reply-wellbeing`, `question-ma` |
| `question-words` | 谁、什么、哪、哪儿 / 哪里 | `rule` | B02 | `basic-svo`, `ask-residence` |
| `question-how` | 怎么、怎么样、为什么 | `rule` | B03 | `question-words` |
| `question-quantity` | 几、多少、多大 | `rule` | B03 | `question-words`, `age-sui` |
| `question-a-not-a` | A-not-A: 是不是 / 去不去 / 有没有 | `rule` | B03 | `negation-bu`, `negation-mei` |
| `question-alternative` | Alternativas con 还是 | `rule` | B03 | `question-ma`, `question-words` |
| `question-tags` | 对不对、是吗、好吗 | `rule` | B04 | `question-a-not-a` |
| `negation-scope` | Negación, alcance, 都不 y 不都 | `rule` | B05 | `negation-bu`, `all-adverb` |
| `indefinite-question-words` | Interrogativos con 都 / 也: 谁都、什么也不 | `rule` | B05 | `question-words`, `negation-scope` |
| `rhetorical-questions` | 反问: 难道…吗、不是…吗 | `rule` | B07 | `question-tags`, `negation-scope` |

### Adjetivos — `adjectives`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `adjectives-overview` | Definición / Definition | `overview` | B03 | `nouns-overview`, `sentences-overview` |
| `quality-adjectives` | Cualidad: 好、忙、累、难、容易 | `lexeme` | B03 | `person` |
| `size-adjectives` | Tamaño y longitud: 大、小、高、矮、长、短 | `lexeme` | B03 | `quality-adjectives` |
| `color-adjectives` | Colores: 红、白、黑、蓝、绿 | `lexeme` | B03 | `quality-adjectives` |
| `adjective-attributive` | Adjetivo atributivo con o sin 的 | `rule` | B03 | `quality-adjectives`, `book` |
| `degree-hen` | 很、太、真 y grado contextual | `rule` | B03 | `adjectival-predicate` |
| `comparison-bi` | Comparación: A 比 B + cualidad | `rule` | B04 | `adjectival-predicate` |
| `comparison-equal` | 跟…一样 / 没有…那么 | `rule` | B04 | `comparison-bi` |
| `superlative` | 最、更、越来越 | `rule` | B04 | `comparison-bi` |
| `adjective-reduplication` | Reduplicación adjetival AA / AABB | `rule` | B06 | `adjective-attributive` |
| `adjective-contrast` | Predicados, cualidades absolutas y restricciones | `rule` | B06 | `degree-hen`, `comparison-equal` |

### Adverbios — `adverbs`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `adverbs-overview` | Definición / Definition | `overview` | B03 | `verbs-overview`, `sentences-overview` |
| `time-adverbs` | 今天、昨天、明天 y adverbios temporales | `rule` | B03 | `time-place-order` |
| `frequency-adverbs` | 常常、总是、有时、很少 | `rule` | B03 | `basic-svo` |
| `manner-adverbs` | Adverbios de manera: 快、慢慢地 | `rule` | B04 | `basic-svo`, `adjective-attributive` |
| `all-adverb` | 都: alcance y posición | `rule` | B03 | `personal-pronoun-table`, `basic-svo` |
| `also-adverb` | 也、还: adición y continuidad | `rule` | B03 | `basic-svo` |
| `already-still` | 已经、还、仍然 | `rule` | B04 | `time-adverbs` |
| `again-adverbs` | 又 / 再 | `rule` | B04 | `time-adverbs` |
| `jiu-cai` | 就 / 才: expectativa, tiempo y cantidad | `rule` | B05 | `time-adverbs`, `numbers-to-99` |
| `only-even` | 只、仅、甚至、连…都 | `rule` | B06 | `all-adverb`, `negation-scope` |
| `stance-adverbs` | 大概、也许、果然、居然、竟然 | `rule` | B07 | `already-still` |

### Determinación — `determiners`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `determiners-overview` | Definición / Definition | `overview` | B02 | `nouns-overview`, `pronouns-overview` |
| `demonstratives` | 这、那 + clasificador; 这个 / 那个 | `rule` | B02 | `classifier-general` |
| `bare-noun-reference` | Nombre desnudo y referencia contextual; sin artículo | `rule` | B02 | `person`, `nominal-predicate` |
| `indefinite-one` | 一 + clasificador: referencia indefinida | `rule` | B02 | `classifier-general`, `bare-noun-reference` |
| `de-possession` | Posesión y relación con 的 | `rule` | B03 | `first-person-singular`, `book` |
| `possessive-omission` | Omisión de 的 en vínculos cercanos | `rule` | B04 | `de-possession` |
| `quantifier-some` | 一些、有些、几个 | `rule` | B03 | `classifier-general` |
| `each-every` | 每、各: distribución | `rule` | B03 | `classifier-general`, `all-adverb` |
| `de-nominalization` | 的 sin nombre explícito: 我的、红的 | `rule` | B04 | `de-possession`, `adjective-attributive` |
| `determiner-order` | Demostrativo, número, clasificador y modificador | `rule` | B04 | `demonstratives`, `de-possession`, `noun-modifier-order` |
| `reference-anaphora` | Definitud, anáfora y selección contextual | `rule` | B07 | `bare-noun-reference`, `topic-comment` |

### Relaciones — `adpositions`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `adpositions-overview` | Definición / Definition | `overview` | B03 | `sentences-overview` |
| `locative-coverb` | 在 + lugar + verbo | `rule` | B03 | `time-place-order` |
| `localizers` | 上、下、里、外、前、后、旁边 | `rule` | B03 | `locative-predicate` |
| `origin-destination` | 从…到… / 往 / 向 | `rule` | B03 | `go`, `come`, `locative-coverb` |
| `with-coverb` | 跟 / 和 como compañía | `rule` | B03 | `basic-svo` |
| `beneficiary-gei` | 给 + destinatario y benefactivo | `rule` | B04 | `give-take`, `double-object` |
| `about-dui` | 对 / 关于: objeto y tema | `rule` | B05 | `basic-svo`, `topic-comment` |
| `distance-li` | 离 y distancia | `rule` | B04 | `localizers`, `comparison-bi` |
| `purpose-wei` | 为 / 为了: finalidad | `rule` | B05 | `basic-svo` |
| `according-via` | 按照、根据、通过、由 | `rule` | B07 | `about-dui` |
| `coverb-order` | Distinción verbo/adposición y orden de constituyentes | `rule` | B06 | `origin-destination`, `beneficiary-gei` |

### Conectores — `conjunctions`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `conjunctions-overview` | Definición / Definition | `overview` | B03 | `sentences-overview` |
| `and-nouns` | 和、跟、与: coordinación nominal | `rule` | B03 | `basic-svo` |
| `or-choice` | 或者 / 或 frente a 还是 | `rule` | B03 | `question-alternative` |
| `contrast-but` | 但是、可是、不过 | `rule` | B03 | `basic-svo` |
| `cause-result` | 因为…所以… | `rule` | B04 | `basic-svo` |
| `condition-if` | 如果…就… | `rule` | B05 | `jiu-cai` |
| `concession` | 虽然…但是… / 尽管… | `rule` | B05 | `contrast-but` |
| `sequence-connectors` | 先…再…、然后、最后 | `rule` | B04 | `again-adverbs`, `serial-verbs` |
| `addition-connectors` | 而且、不但…而且… | `rule` | B05 | `and-nouns` |
| `condition-only` | 只要…就… / 只有…才… | `rule` | B06 | `condition-if`, `jiu-cai` |
| `alternative-concessive` | 无论…都… / 即使…也… | `rule` | B07 | `condition-only`, `indefinite-question-words` |
| `formal-connectors` | 因此、然而、此外、反之、从而 | `rule` | B08 | `cause-result`, `concession` |

### Interjecciones y cortesía — `interjections`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `interjections-overview` | Definición / Definition | `overview` | B01 | `hello-world-overview` |
| `thanks` | Agradecer: 谢谢 / 不客气 | `expression` | B01 | `hello` |
| `apology` | Disculparse: 对不起 / 没关系 | `expression` | B01 | `hello` |
| `please` | Pedir con 请 / 麻烦 | `expression` | B03 | `basic-svo` |
| `attention` | Llamar la atención: 喂、哎、您好 | `expression` | B03 | `hello` |
| `reaction` | Reacciones: 哦、啊、嗯、哇 | `expression` | B04 | `neutral-tone` |
| `repair-conversation` | 听不懂、请再说一遍 | `expression` | B05 | `event-classifiers`, `possible-complements` |
| `politeness-register` | Mitigación, títulos, turnos y cortesía contextual | `rule` | B06 | `please`, `proper-names` |

### Tiempo, aspecto y modalidad — `tense-aspect-mood`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `tense-aspect-mood-overview` | Definición / Definition | `overview` | B03 | `sentences-overview`, `verbs-overview` |
| `time-reference` | Tiempo sin conjugación: 昨天、现在、明天 | `rule` | B03 | `time-adverbs`, `verb-invariance` |
| `aspect-le` | 了 perfectivo | `rule` | B04 | `time-reference`, `negation-mei` |
| `sentence-le` | 了 final: situación nueva | `rule` | B04 | `aspect-le` |
| `aspect-guo` | 过: experiencia | `rule` | B04 | `aspect-le` |
| `progressive-zai` | 在 / 正在: progreso | `rule` | B04 | `time-reference`, `location-zai` |
| `aspect-zhe` | 着: estado durativo | `rule` | B04 | `progressive-zai` |
| `aspect-contrast` | Contraste 了 / 过 / 着 / 在 y ausencia de marca | `rule` | B05 | `sentence-le`, `aspect-guo`, `aspect-zhe` |
| `future-intention` | 要、会、打算、快…了 | `rule` | B04 | `time-reference`, `want-need`, `sentence-le` |
| `modal-ability` | 会、能、可以: habilidad, posibilidad, permiso | `rule` | B04 | `want-need` |
| `modal-obligation` | 应该、得、必须、需要 | `rule` | B04 | `modal-ability` |
| `imperative` | Imperativo, 别 / 不要 y solicitudes | `rule` | B04 | `negation-bu`, `please` |
| `sentence-particles` | 吧、啊、呢、嘛: modalidad y actitud | `rule` | B05 | `question-ne`, `imperative` |
| `result-complements` | Complementos resultativos: 完、好、到、懂、见 | `rule` | B05 | `verb-complements-intro`, `aspect-le` |
| `possible-complements` | V 得 / 不 + resultado: 看得懂 / 看不懂 | `rule` | B05 | `result-complements`, `modal-ability` |
| `directional-complements` | 来、去、上、下、进、出、回、过 + dirección | `rule` | B05 | `serial-verbs`, `come`, `go` |
| `degree-complements` | V + 得 + grado/manera | `rule` | B05 | `degree-hen`, `manner-adverbs` |
| `duration-frequency` | Duración y frecuencia; posición de objeto | `rule` | B05 | `event-classifiers`, `aspect-le`, `separable-verbs` |
| `aspect-negation` | Negar aspecto y resultado; todavía no: 还没 | `rule` | B05 | `aspect-contrast`, `possible-complements` |
| `modality-inference` | Probabilidad, evidencialidad léxica y deducción | `rule` | B07 | `modal-ability`, `stance-adverbs` |

### Vocabulario temático — `thematic-vocabulary`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `thematic-vocabulary-overview` | Definición / Definition | `overview` | B03 | `nouns-overview` |
| `family` | Familia, parentesco y relaciones | `expression` | B03 | `person`, `de-possession` |
| `nationalities-languages` | Países, nacionalidades e idiomas | `expression` | B03 | `be-identity`, `give-residence` |
| `occupations` | Profesiones y estudios | `expression` | B03 | `student`, `teacher`, `be-identity` |
| `food-drinks` | Alimentos, bebidas y sabores | `expression` | B03 | `eat`, `drink`, `measure-units` |
| `house-furniture` | Vivienda, muebles y objetos | `expression` | B04 | `home`, `localizers` |
| `places-city` | Lugares y servicios urbanos | `expression` | B04 | `school`, `locative-coverb` |
| `transport` | Transporte, rutas y billetes | `expression` | B04 | `go`, `origin-destination` |
| `clothing` | Ropa, talla y colores | `expression` | B04 | `color-adjectives`, `classifier-objects` |
| `weather-seasons` | Clima y estaciones | `expression` | B04 | `time-adverbs`, `quality-adjectives` |
| `body-health` | Cuerpo, síntomas y atención sanitaria | `expression` | B05 | `quality-adjectives`, `modal-ability` |
| `hobbies-sports` | Aficiones y deporte | `expression` | B04 | `like`, `frequency-adverbs` |
| `shopping` | Compras, precios, pagos y devoluciones | `expression` | B04 | `buy-sell`, `money-price` |
| `work-office` | Trabajo, oficina y reuniones | `expression` | B05 | `study-work`, `clock-time` |
| `education` | Aprendizaje, asignaturas y evaluaciones | `expression` | B05 | `study-work`, `modal-obligation` |
| `technology` | Dispositivos, mensajes y soporte digital | `expression` | B06 | `ime`, `work-office` |
| `travel-lodging` | Viajes, reservas y alojamiento | `expression` | B05 | `transport`, `dates-calendar` |
| `emotions` | Emociones y relaciones sociales | `expression` | B06 | `quality-adjectives`, `degree-complements` |
| `culture-media` | Cultura, medios y ocio | `expression` | B07 | `hobbies-sports`, `reading-strategies` |
| `public-services` | Trámites, documentación y servicios | `expression` | B07 | `places-city`, `formal-register` |
| `environment` | Naturaleza, ambiente y sostenibilidad | `expression` | B08 | `weather-seasons`, `formal-connectors` |
| `economy-business` | Economía, empresas y datos | `expression` | B08 | `work-office`, `fraction-percent` |
| `science-technology` | Ciencia y tecnología: exposición | `expression` | B09 | `technology`, `formal-connectors` |
| `society` | Sociedad, educación y asuntos públicos | `expression` | B09 | `public-services`, `formal-connectors` |
| `abstract-vocabulary` | Abstracción, evaluación y argumentación | `expression` | B09 | `stance-adverbs`, `formal-connectors` |

### Expresiones cotidianas — `daily-expressions`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `daily-expressions-overview` | Definición / Definition | `overview` | B03 | `hello-world-overview`, `polarity-questions-overview` |
| `ask-help` | Pedir ayuda y repetición básica | `expression` | B03 | `question-how`, `please` |
| `order-food` | Pedir comida y bebidas | `expression` | B04 | `food-drinks`, `want-need` |
| `ask-price` | Preguntar precio y cantidad | `expression` | B03 | `money-price`, `question-quantity` |
| `shopping-payment` | Elegir, pagar y pedir recibo | `expression` | B04 | `shopping`, `ask-price` |
| `ask-directions` | Pedir y comprender direcciones | `expression` | B04 | `places-city`, `origin-destination` |
| `schedule-appointment` | Concertar hora y cita | `expression` | B04 | `clock-time`, `dates-calendar`, `future-intention` |
| `preferences` | Expresar gustos y preferencias | `expression` | B04 | `like`, `hobbies-sports`, `comparison-bi` |
| `invitations` | Invitar, aceptar y rechazar con cortesía | `expression` | B04 | `modal-ability`, `imperative` |
| `travel-booking` | Reservar y cambiar un viaje | `expression` | B05 | `travel-lodging`, `future-intention` |
| `medical-visit` | Describir síntomas y pedir atención | `expression` | B05 | `body-health`, `aspect-zhe` |
| `emergency-help` | Pedir ayuda urgente y dar ubicación | `expression` | B05 | `body-health`, `ask-directions` |
| `phone-messages` | Llamadas y mensajes breves | `expression` | B06 | `phone-digits`, `technology` |
| `work-requests` | Solicitudes profesionales y coordinación | `expression` | B06 | `work-office`, `politeness-register` |
| `explain-problem` | Explicar incidencia, causa y solución | `expression` | B06 | `result-complements`, `cause-result` |
| `opinion-agreement` | Opinar, acordar y discrepar | `expression` | B07 | `stance-adverbs`, `concession` |
| `formal-correspondence` | Solicitudes, correo y comunicación formal | `expression` | B08 | `formal-register`, `work-requests` |

### Conversaciones y textos — `dialogues`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `dialogues-overview` | Definición / Definition | `overview` | B01 | `hello-world-overview` |
| `intro-dialogue` | Presentación: saludo, nombre, edad, residencia | `dialogue` | B01 | `give-name`, `give-age`, `give-residence`, `reply-wellbeing`, `goodbye` |
| `classroom-dialogue` | En clase: nombres, objetos y preguntas | `dialogue` | B03 | `student`, `teacher`, `question-words`, `classifier-book` |
| `cafe-dialogue` | En una cafetería | `dialogue` | B04 | `order-food`, `ask-price` |
| `family-dialogue` | Presentar a la familia | `dialogue` | B04 | `family`, `introduce-other` |
| `city-dialogue` | Cómo llegar a la estación | `dialogue` | B04 | `ask-directions`, `transport` |
| `shopping-dialogue` | Comprar y devolver un artículo | `dialogue` | B04 | `shopping-payment`, `clothing` |
| `weekend-dialogue` | Planes, citas y aficiones | `dialogue` | B04 | `schedule-appointment`, `preferences`, `invitations` |
| `travel-dialogue` | Hotel y transporte | `dialogue` | B05 | `travel-booking`, `repair-conversation` |
| `health-dialogue` | Consulta médica y síntomas | `dialogue` | B05 | `medical-visit` |
| `past-experience-dialogue` | Contar una experiencia | `dialogue` | B05 | `aspect-contrast`, `duration-frequency` |
| `work-dialogue` | Reunión y seguimiento de tareas | `dialogue` | B06 | `work-requests`, `explain-problem` |
| `reading-narrative` | Relato: secuencia, aspecto y perspectiva | `dialogue` | B07 | `aspect-contrast`, `sequence-connectors`, `topic-comment` |
| `reading-instructions` | Instrucciones y anuncios públicos | `dialogue` | B07 | `public-services`, `imperative` |
| `interview-dialogue` | Entrevista, aclaración y reformulación | `dialogue` | B08 | `opinion-agreement`, `reported-speech` |
| `formal-text` | Correo, informe y resumen | `dialogue` | B08 | `formal-correspondence`, `formal-connectors` |
| `argumentative-text` | Artículo de opinión y debate | `dialogue` | B09 | `abstract-vocabulary`, `argumentation` |
| `mediation-dialogue` | Mediación: resumir y transmitir información | `dialogue` | B09 | `formal-text`, `reported-speech` |

### Construcciones avanzadas — `advanced-constructions`

| ID de ficha | Título / alcance | Tipo | Bloque | Prerrequisitos adicionales |
|---|---|---|---|---|
| `advanced-constructions-overview` | Definición / Definition | `overview` | B05 | `sentences-overview`, `tense-aspect-mood-overview` |
| `ba-construction` | 把: disposición y efecto sobre objeto | `rule` | B05 | `result-complements`, `determiner-order` |
| `bei-construction` | 被: pasiva y agente opcional | `rule` | B05 | `result-complements`, `topic-comment` |
| `relative-clauses` | Relativas prenominales con 的 | `rule` | B06 | `noun-modifier-order`, `subject-omission` |
| `structural-de` | 的、地、得: contraste de funciones | `rule` | B06 | `de-possession`, `manner-adverbs`, `degree-complements` |
| `shi-de-focus` | 是…的: foco de circunstancias y otros usos | `rule` | B06 | `aspect-le`, `nominal-predicate` |
| `existential-presentation` | Oraciones presentativas y existenciales con 着 | `rule` | B06 | `existential-sentence`, `aspect-zhe` |
| `causatives` | 让、叫、使、令 y causación | `rule` | B06 | `pivot-construction` |
| `comparative-correlative` | 越…越… / 越来越 | `rule` | B06 | `comparison-bi`, `superlative` |
| `emphatic-focus` | 连…都/也、就是、才是 | `rule` | B06 | `only-even`, `shi-de-focus` |
| `reported-speech` | Discurso directo e indirecto, perspectiva | `rule` | B07 | `say`, `topic-comment` |
| `complex-conditions` | Condiciones contrafactuales y concesivas | `rule` | B07 | `condition-only`, `alternative-concessive` |
| `complex-complements` | Complementos direccionales figurados y polisemia | `rule` | B07 | `directional-complements`, `possible-complements` |
| `formal-register` | Registro formal: 书面语 y elecciones léxicas | `rule` | B07 | `politeness-register`, `word-formation-verbs` |
| `nominalization-advanced` | Nominalización, 所 y expresiones condensadas | `rule` | B08 | `relative-clauses`, `de-nominalization`, `formal-register` |
| `written-structures` | 对于、以…为…、由…构成 | `rule` | B08 | `according-via`, `formal-register` |
| `idioms-chengyu` | 成语: uso contextual, restricciones y registro | `expression` | B08 | `formal-register`, `word-segmentation` |
| `argumentation` | Organizar argumento, evidencia, objeción y conclusión | `rule` | B08 | `formal-connectors`, `opinion-agreement` |
| `stylistic-variation` | Colocaciones, ironía, implicaturas y registro | `rule` | B09 | `idioms-chengyu`, `argumentation` |
| `translation-mediation` | Reformulación, mediación y falsos equivalentes ES/EN | `rule` | B09 | `reported-speech`, `argumentation` |

### 2.1 Recuento por bloque

| Bloque | Fichas nuevas | Acumulado |
|---|---:|---:|
| B01 | 22 | 22 |
| B02 | 70 | 92 |
| B03 | 67 | 159 |
| B04 | 53 | 212 |
| B05 | 37 | 249 |
| B06 | 20 | 269 |
| B07 | 18 | 287 |
| B08 | 10 | 297 |
| B09 | 8 | 305 |

## 3. Mapeo al currículo común: las 25 intenciones originales

Esta matriz es propuesta de diseño, no `mappings.json` cargable todavía. La ficha homónima tiene `conceptIds` con la clave común exacta indicada. El compilador recibirá solo mapeos de fichas existentes. Los 25 conceptos ya tienen dependencias registradas en el currículo, que no se alteran. Los mapeos funcionales/parciales requieren `noteKey` con textos es/en. Se propone `map-<id-de-concepto>` para esas notas. Los títulos en español no son traducciones obligatorias del original chino. Los ejemplos son propios.

| Concepto común | Ficha principal | Relación | Original modelo y criterio |
|---|---|---|---|
| `hello-world/greet-and-ask-wellbeing` | `greet-and-ask-wellbeing` | direct | 你好，你好吗？ Nǐ hǎo, nǐ hǎo ma?; enseñar fórmula y alternativas de contexto. |
| `hello-world/reply-wellbeing` | `reply-wellbeing` | direct | 我很好，谢谢，你呢？ Wǒ hěn hǎo, xièxie, nǐ ne?; no imponer copula. |
| `hello-world/ask-name` | `ask-name` | direct | 你叫什么名字？ Nǐ jiào shénme míngzi?; interrogativo in situ. |
| `hello-world/give-name` | `give-name` | direct | 我叫安德烈斯。 Wǒ jiào Āndélièsī.; nombre ficticio, transliteración de Andrés como ejemplo, no nombre oficial de una persona. |
| `hello-world/ask-age` | `ask-age` | direct | 你多大了？ Nǐ duō dà le?; distinguir registro y pregunta a menores 几岁. |
| `hello-world/give-age` | `give-age` | direct | 我二十二岁。 Wǒ èrshí'èr suì.; edad sin verbo tener. |
| `hello-world/ask-residence` | `ask-residence` | direct | 你住在哪儿？ Nǐ zhù zài nǎr?; variante 哪里. |
| `hello-world/give-residence` | `give-residence` | direct | 我住在墨西哥。 Wǒ zhù zài Mòxīgē.; distinguir residencia de origen. |
| `pronouns/first-person-singular` | `first-person-singular` | direct | 我 wǒ; sujeto/objeto, no caso flexivo. |
| `pronouns/second-person-singular` | `second-person-singular` | direct | 你 nǐ / 您 nín; tratamiento contextual. |
| `pronouns/third-person-masculine` | `third-person-masculine` | functional | 他 tā; distinción de grafía, no género contrastado en la pronunciación. |
| `pronouns/third-person-feminine` | `third-person-feminine` | functional | 她 tā; igual sonido que 他. |
| `pronouns/third-person-neuter` | `third-person-neuter`, `demonstratives` | partial | 它 tā, 这 zhè / 那 nà; referente no humano vs referencia demostrativa o a situación. No equiparar a it expletivo. |
| `pronouns/first-person-plural` | `first-person-plural` | direct | 我们 wǒmen; 咱们 zánmen típicamente inclusivo, nosotros excluyente/inclusivo según contexto. |
| `pronouns/second-person-plural` | `second-person-plural` | direct | 你们 nǐmen. |
| `pronouns/third-person-plural` | `third-person-plural` | direct | 他们 tāmen, 她们 tāmen, 它们 tāmen; no Them como sujeto inglés. |
| `verbs/be-identity` | `be-identity` | direct | 是 shì; identidad nominal, no generalizar a estados, localización o existencia. |
| `verbs/have` | `have` | direct | 有 yǒu; posesión, negar con 没有. |
| `verbs/do-make` | `do-make` | direct | 做 zuò; no todo hacer/ make se traduce así. Colocaciones. |
| `verbs/say` | `say` | direct | 说 shuō; distinguir 告诉 gàosu en ampliación. |
| `verbs/like` | `like` | direct | 喜欢 xǐhuan; experimentante sujeto, a diferencia del patrón español me gusta. |
| `verbs/go` | `go` | direct | 去 qù; dirección y deíxis. |
| `verbs/eat` | `eat` | direct | 吃 chī; distinguir 饭 como arroz cocido/comida en contexto. |
| `verbs/drink` | `drink` | direct | 喝 hē. |
| `nouns/person` | `person` | direct | 人 rén; 个 / 位 cuando se cuantifica según registro; no artículo obligatorio. |

Notas para `mapping-notes.json` (propuestas):

| noteKey | es | en |
|---|---|---|
| `map-third-person-masculine` | 他 expresa referencia masculina o genérica en ciertos contextos escritos; su lectura no distingue género. | 他 marks masculine or sometimes generic reference in writing; its spoken form does not distinguish gender. |
| `map-third-person-feminine` | 她 distingue referencia femenina por escrito, pero es homófona de 他. | 她 distinguishes feminine reference in writing but is homophonous with 他. |
| `map-third-person-neuter` | 它 refiere a entidades no humanas; 这 y 那 son demostrativos. No hay correspondencia única con ello, eso o el it impersonal. | 它 refers to non-human entities; 这 and 那 are demonstratives. There is no single counterpart of it in all its uses, including dummy it. |

`demonstratives` conserva su concepto local y añade `pronouns/third-person-neuter` a `conceptIds`. El ejemplo se incorpora al mapeo parcial al existir ambas fichas. Las intenciones de artículos/conjugación no se registran como `not-applicable` en una clave común inexistente. Si se incorporan al currículo común en el futuro, proponer mapeo funcional de referencia/tiempo o ausencia de morfología, según la intención concreta. No usar `not-applicable` como sinónimo de «pendiente».

## 4. Contrato editorial particular

### 4.1 Criterios de escritura, lectura y anotación

- `text`: caracteres simplificados normativos, UTF-8 NFC, puntuación china de ancho completo donde corresponda, sin espacios artificiales entre palabras. En nombres, cifras, palabras extranjeras o textos mixtos respetar el original. Los segmentos concatenan exactamente `text`; no reordenarlos para calcar español. El ejemplo continuo se conserva aunque se muestre alineado. Las formas negativas intencionalmente incorrectas se explican en notas localizadas como tales y no se indexan como equivalentes válidos.
- `readings` con `system: pinyin`: ortografía de palabra, diacríticos tonales, mayúsculas de inicio y nombre propio, apóstrofo delimitador ante a/o/e donde corresponda (Xī'ān, èrshí'èr). El neutro no lleva marca. Aplicar GB/T 16159-2012; no separar sistemáticamente carácter por carácter. Las lecturas segmentadas usan `segmentIds` para la alineación; las palabras complejas pueden cubrir varios segmentos morfémicos sin introducir espacios falsos. Se propone como política didáctica conservar tonos léxicos en la lectura principal (nǐ hǎo, yī, bù), enseñar realización contextual en nota o `learnerReadings`, sin confundir forma de cita y habla. Antes de publicar verificar casos permitidos por la norma, en particular 一/不, palabras lexicalizadas y neutralización. No añadir sistema al perfil sin necesidad y revisión.
- Fonética: usar IPA selectiva como explicación cuando haga falta (p. ej. j/q = [tɕ]/[tɕʰ], zh/ch = [ʈʂ]/[ʈʂʰ], ü = [y]); no imponer una transcripción fonética estrecha única para todos los hablantes. Tono 1 alto, 2 ascendente, 3 bajo con contorno dependiente de contexto, 4 descendente, neutro dependiente del entorno. Los pares mínimamente contrastivos deben ser léxicos reales, no sílabas inventadas. No representar el tercer tono como un acento de intensidad español.
- `learnerReadings`: ayuda localizada opcional, no traducción ni sustituto de pinyin. En español indicar posición articulatoria, aspiración y tono; en inglés una comparación articulatoria adecuada al lector. No convertir q en k o ch española ni j en jota. Evitar falsa precisión de una transcripción por oído; admitir que una aproximación no reproduce el sonido. Para 你好, nota es «el primer tercer tono se realiza como ascendente ante el segundo tercer tono; no acentuar como español»; en «the first third tone rises before another third tone». Solo incluir ayudas que faciliten sin inducir error. Si no se acredita, omitir el campo.
- Anotación `pos`: categorías reconocidas por el render: noun, proper-noun, pronoun, verb, auxiliary, adjective, adverb, determiner, article, adposition, conjunction, numeral, particle, interjection, unknown. Usar análisis por contexto (给 verbo o coverbo/adposición, 在 locativo o marcador progresivo, 和 conjunción o compañía, 好 cualidad o complemento). No forzar `article` en 一 o 个. Para clasificador, categoría aún no reconocida, propuesta `pos: classifier` (el render actual retorna `unknown`); explicitar la función en glosa y nota, no colorearlo como sustantivo por conveniencia. Si el mantenedor prefiere no usar categorías sin etiqueta, omitir `pos` y usar `features: {"function":"classifier"}`; no cambio de esquema. Para funciones de 的/地/得 o 了 marcar `particle` y distinguir `features.function` mediante valores ASCII coherentes.
- `features`: diccionario de cadenas; ejemplos `person: first`, `number: plural`, `aspect: perfective`, `function: classifier`, `function: question-particle`. No atribuir caso, género, tiempo flexivo o concordancia que no existe. `lemmaId` apunta a ficha `lexeme` existente, no a cualquier regla ni a palabra sin ficha. Añadir `conceptIds` solo para claves reales en el lote. Si no existe el lema, omitir la referencia hasta añadirlo y respetar revisiones. Puntuación sin `pos`.
- `glosses`: separar significado léxico (`meaning`), función (`function`) e implícito (`implicit`, `segmentIds: []`). Pueden abarcar más de un segmento; no asignar una palabra española inventada a cada Hanzi. Ejemplo 吗 = partícula de pregunta polar, no «qué»; 的 = marca de relación/modificación, no siempre «de»; 了 = aspecto o cambio según el contexto, no marcador de pasado universal. Usar glosa didáctica en lenguaje llano y, cuando ayude, abreviaturas CL, Q, PFV, EXP explicadas en ambos locales. Inspiración Leipzig [R12], no afirmar cumplimiento mecánico de un formato interlineal académico.
- `naturalTranslation` es/en idiomática, sin trasladar orden chino ni reproducir glosa. Mantener registro, deixis, contexto y ambigüedad; usar español internacional comprensible en México y otros países, inglés internacional. Cuando no existe equivalente directo, explicar con nota, no inventar traducción exacta. Incluir variantes válidas en la explicación cuando sean relevantes, no una lista de opciones separadas por barras en un único sentido. Traducción editorial no procede del traductor libre de la aplicación.
- Una expresión = texto + lectura/sentido contextual. Si dos lecturas homógrafas son sentidos distintos, IDs distintos (行 xíng / háng). Si una forma coincide y el sentido/registro son iguales, reutilizar ID. `register` solo los cuatro valores v1; diferencias más finas en nota. Los ejemplos son ordenados por `expressionIds`, no guardar etiquetas de hablante dentro de `text` si no se pronuncian. Describir turnos A/B en explicación localizada. No crear campos propios para vocabulario, frecuencia, HSK, trazo, IPA o variante regional.

### 4.2 Anatomía y progresión

Original de ficha: solo YAML frontmatter, con `id`, `languageId`, `groupId`, `kind`, `status`, `conceptIds`, `prerequisites`, `expressionIds`, `exampleIds`, `sourceIds`, `revision`. Si existe una matriz, `paradigm` según esquema. Localización: frontmatter `cardId`, `locale`, `title`, `status`, `sourceRevision`, `searchTerms`, opcional `aliases`; cuerpo `## Definición` / `## Definition` una vez; `## Para recordar` / `## Remember` y `## Nota` / `## Note` cuando aportan valor. Sin HTML, MDX ni código ejecutable. En una ficha léxica, forma, sentido y registro más un ejemplo natural; en regla, patrón y contraste con restricciones; en sonido, articulación y pares; en script, forma y procedimiento; en diálogo, secuencia de turnos y objetivo comunicativo.

Cada ficha tendrá 1–3 expresiones principales típicamente; las familias temáticas y paradigmas pueden tener más si forman unidad de consulta. Priorizar 1–3 ejemplos por ficha, cortos y acumulativos; en diálogo básico 4–12 turnos, avanzado textos segmentados por enunciados. Las cifras son presupuestos editoriales, no límites del esquema. Fichas de consulta y unidades léxicas se distinguen: una familia de diez palabras no equivale a diez requisitos de dominio hasta que cada entrada se mapee y revise. Evitar listas enciclopédicas; desdoblar polisemia, colocaciones y patrones independientemente consultables. Los nombres ficticios, horas, precios y lugares del hilo de ejemplos se fijan por situación, no se usan datos del usuario. Andrés, Li Ming y Wang Fang son personajes de ejemplo; México, Beijing y Shanghai son referencias geográficas reales, no inferencias sobre el lector.

Ejemplo de progresión acumulativa propuesta (cada línea reusa las anteriores, con anticipos expresos): 我 → 我是学生。 → 我有两本书。 → 我在学校看书。 → 我昨天买了两本书。 → 这是我昨天买的书。 → 我把书放在桌子上了。 Las traducciones respectivas se producen por registro, no por concatenación automática. Antes de usar vocabulario no enseñado, introducirlo en la misma ficha con glosa y nota breve, o declarar el prerrequisito existente. No enlazar desde una ficha pública a borradores. Un enlace interno es `card:zh-hans/<id>`.

### 4.3 Tres muestras lingüísticas de diseño (`draft`)

No son una entrega de bloque ni revisión certificada. Las tablas documentan las expresiones a materializar en los archivos JSON; la muestra literal de §4.4 comprueba la forma esperada. La conversación final del piloto incluirá las ocho intenciones de origen y fórmulas de cortesía, no solo un intercambio aislado.

**A. Léxico — `nouns/person` (`lexeme`)**

- ES, Definición: 人 (rén) designa a una persona o a personas; el nombre por sí solo no marca género ni número. Para recordar: no añadas un artículo como si fuera español; la cuantificación se construye con clasificador cuando corresponde.
- EN, Definition: 人 (rén) means a person or people; the noun itself does not mark gender or number. Remember: use a classifier with a numeral where required, rather than treating it as an article.
- Original principal: 人 · rén · segmento s1 人 (`noun`); glosa ES persona/gente; EN person/people. Traducción natural principal ES persona; EN person.
- Ejemplo: 三个人。 Sān ge rén. Segmentos 三 (numeral), 个 (classifier; neutro frecuente en habla), 人 (noun), 。 (punctuation); glosas ES tres / CL de persona / persona, EN three / person classifier / person. ES «Tres personas.» EN «Three people.» Nota: anticipa 三 y 个, sin exigir conocer toda la serie de números. Se puede explicar en la misma ficha; no añadir dependencia circular con `classifier-general`. Referencias R7, R8, R11. Ayuda opcional sobre r y segundo tono, no «ren» con sonido español como lectura exacta.

**B. Regla — `numbers-quantity/classifier-general` (`rule`)**

- ES, Definición: al contar personas, se coloca un clasificador entre el número y 人. 个 es muy frecuente, pero no sustituye a todos los clasificadores. Para recordar: número + clasificador + nombre; el clasificador no es artículo.
- EN, Definition: when counting people, a classifier goes between the numeral and 人. 个 is common but does not replace every classifier. Remember: numeral + classifier + noun; a classifier is not an article.
- Ejemplo principal 两个人 (liǎng ge rén). Segmentos s1 两 (`numeral`), s2 个 (`classifier`), s3 人 (`noun`, `lemmaId: person`). Glosas ES dos / clasificador / persona; EN two / classifier / person. Traducciones «Dos personas» / «Two people». Variante 三个人 reutiliza A; contraste 两本书 (liǎng běn shū) «dos libros» / «two books» se anticipa aquí solo en nota hasta publicar `classifier-book`. No presentar 二个人 como equivalente básico estándar. Referencias R7, R11. Prerrequisitos `numbers-quantity-overview`, `er-liang`, `person`. Si se usa 本 en el ejemplo, explicarlo localmente o reservarlo al cierre B02.

**C. Conversación — `dialogues/intro-dialogue` (`dialogue`)**

ES, Definición: en una presentación informal entre adultos se saludan, preguntan nombre, edad si es pertinente y residencia. No es obligatorio preguntar la edad en una conversación real. EN, Definition: adults meeting informally can greet each other and ask about names, age when appropriate, and residence. Asking about age is optional and context-sensitive. ES, Para recordar: responde con el patrón de la pregunta y cambia el dato. EN, Remember: reuse the question pattern and change the information. Las expresiones de la conversación referencian originales de las fichas de Hola Mundo.

| Turno | Original y pinyin de cita | Segmentos léxicos / glosas ES | Glosses EN | Traducción ES / EN |
|---|---|---|---|---|
| A | 你好，你好吗？ · Nǐ hǎo, nǐ hǎo ma? | 你/好/，/你/好/吗/？: tú, bien, tú, bien, Q | you, well, you, well, Q | Hola, ¿cómo estás? / Hi, how are you? |
| B | 我很好，谢谢，你呢？ · Wǒ hěn hǎo, xièxie, nǐ ne? | 我/很/好/，/谢谢/，/你/呢/？: yo, grado, bien, gracias, tú, partícula de retorno | I, degree, well, thanks, you, return-question particle | Bien, gracias, ¿y tú? / Fine, thanks, and you? |
| A | 我也很好。 · Wǒ yě hěn hǎo. | 我/也/很/好/。: yo, también, grado, bien | I, also, degree, well | Yo también estoy bien. / I'm fine too. |
| A | 你叫什么名字？ · Nǐ jiào shénme míngzi? | 你/叫/什么/名字/？: tú, llamarse, qué, nombre | you, be called, what, name | ¿Cómo te llamas? / What's your name? |
| B | 我叫安德烈斯。 · Wǒ jiào Āndélièsī. | 我/叫/安德烈斯/。: yo, llamarse, Andrés | I, be called, Andrés | Me llamo Andrés. / My name is Andrés. |
| A | 你多大了？ · Nǐ duō dà le? | 你/多/大/了/？: tú, cuánto, grande, partícula final | you, how, old, sentence particle | ¿Cuántos años tienes? / How old are you? |
| B | 我二十二岁。 · Wǒ èrshí'èr suì. | 我/二十二/岁/。: yo, veintidós, años de edad | I, twenty-two, years of age | Tengo 22 años. / I'm 22 years old. |
| A | 你住在哪儿？ · Nǐ zhù zài nǎr? | 你/住/在/哪儿/？: tú, vivir, en, dónde | you, live, at, where | ¿Dónde vives? / Where do you live? |
| B | 我住在墨西哥。 · Wǒ zhù zài Mòxīgē. | 我/住/在/墨西哥/。: yo, vivir, en, México | I, live, in, Mexico | Vivo en México. / I live in Mexico. |
| A | 再见！ · Zàijiàn! | 再见/！: adiós | goodbye | ¡Hasta luego! / Goodbye! |
| B | 回头见！ · Huítóu jiàn! | 回头见/！: hasta luego | see you later | ¡Nos vemos! / See you later! |

En la implementación de C: pronombres `pronoun`, 好 `adjective`, 很/也/多 (en esta función) `adverb`, 叫/住 `verb`, 在 `adposition`, 名字 `noun`, 什么/哪儿 `pronoun`, 岁 unidad de edad (glosa función, clasificación revisada), 二十二 `numeral`, 安德烈斯 y 墨西哥 `proper-noun`, 吗/呢/了 `particle`, 谢谢/再见 fórmulas con categoría según análisis de uso; las puntuaciones se mantienen sin glosa. Ejemplo con `expressionIds` en orden; los cierres distintos son variantes naturales ya previstas en `goodbye`. Anticipos B02/B03: 是/叫, preguntas, números, tiempo y lugar, negación no necesaria. El revisor comprobará lectura contextual (你好 con sandhi), nombres, la naturalidad de 多大了, pausas y elección de registro. Referencias R7, R8. No audio ni revisión ficticia.

### 4.4 Muestra literal del formato de v1

Extracto documental de A, no copiarlo aisladamente como árbol publicable. Las referencias de prerrequisitos y grupo requieren el bloque real. La redacción y la fuente son demostrativas; `draft` y ausencia de `review` son intencionales. Los registros de locales de ejemplo son opcionales pero se muestran. Ruta base `content/languages/zh-hans/`.

**`groups/nouns/person.md`**

```markdown
---
id: person
languageId: zh-hans
groupId: nouns
kind: lexeme
status: draft
conceptIds: [nouns/person]
prerequisites: [nouns-overview, be-identity]
expressionIds: [ren-person]
exampleIds: [person-count-three]
sourceIds: [mit-wheatley-2011, cambridge-classifiers-2016]
revision: 1
---
```

**`locales/es/cards/person.md`**

```markdown
---
cardId: person
locale: es
title: "Persona: 人"
status: draft
sourceRevision: 1
searchTerms: ["persona", "gente", "rén", "人"]
---

## Definición

人 (rén) designa a una persona o a personas; por sí solo no marca género ni número.

## Para recordar

No añadas un artículo automáticamente.

## Nota

En el ejemplo, 三 significa tres y 个 es el clasificador. Se anticipa el conteo sin exigir conocer todo el grupo.
```

**`locales/en/cards/person.md`**

```markdown
---
cardId: person
locale: en
title: "Person: 人"
status: draft
sourceRevision: 1
searchTerms: ["person", "people", "rén", "人"]
---

## Definition

人 (rén) means a person or people; the noun itself does not mark gender or number.

## Remember

Do not automatically add an article.

## Note

In the example, 三 means three and 个 is the classifier. Counting is introduced before its full explanation.
```

**`expressions/ren-person.json`**

```json
{
  "id": "ren-person",
  "languageId": "zh-hans",
  "text": "人",
  "lang": "zh-Hans",
  "revision": 1,
  "readings": [
    {
      "system": "pinyin",
      "value": "rén"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "人",
      "kind": "word",
      "pos": "noun",
      "lemmaId": "person"
    }
  ],
  "audioIds": [],
  "synthesis": null,
  "sourceIds": [
    "mit-wheatley-2011",
    "cambridge-classifiers-2016"
  ],
  "register": "neutral"
}
```

**`locales/es/expressions/ren-person.json`**

```json
{
  "expressionId": "ren-person",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Persona",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "persona",
      "kind": "meaning"
    }
  ]
}
```

**`locales/en/expressions/ren-person.json`**

```json
{
  "expressionId": "ren-person",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Person",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "person",
      "kind": "meaning"
    }
  ]
}
```

**`expressions/san-ge-ren.json`**

```json
{
  "id": "san-ge-ren",
  "languageId": "zh-hans",
  "text": "三个人。",
  "lang": "zh-Hans",
  "revision": 1,
  "readings": [
    {
      "system": "pinyin",
      "value": "Sān ge rén."
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "三",
      "kind": "word",
      "pos": "numeral"
    },
    {
      "id": "s2",
      "text": "个",
      "kind": "word",
      "pos": "classifier",
      "features": {
        "function": "classifier"
      }
    },
    {
      "id": "s3",
      "text": "人",
      "kind": "word",
      "pos": "noun",
      "lemmaId": "person"
    },
    {
      "id": "s4",
      "text": "。",
      "kind": "punctuation"
    }
  ],
  "audioIds": [],
  "synthesis": null,
  "sourceIds": [
    "mit-wheatley-2011",
    "cambridge-classifiers-2016"
  ],
  "register": "neutral"
}
```

**`locales/es/expressions/san-ge-ren.json`**

```json
{
  "expressionId": "san-ge-ren",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Tres personas.",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "tres",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s2"
      ],
      "text": "clasificador",
      "kind": "function"
    },
    {
      "segmentIds": [
        "s3"
      ],
      "text": "persona",
      "kind": "meaning"
    }
  ]
}
```

**`locales/en/expressions/san-ge-ren.json`**

```json
{
  "expressionId": "san-ge-ren",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Three people.",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "three",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s2"
      ],
      "text": "classifier",
      "kind": "function"
    },
    {
      "segmentIds": [
        "s3"
      ],
      "text": "person",
      "kind": "meaning"
    }
  ]
}
```

**`examples/person-count-three.json`**

```json
{
  "id": "person-count-three",
  "expressionIds": [
    "san-ge-ren"
  ],
  "prerequisiteIds": [],
  "sourceIds": [
    "mit-wheatley-2011",
    "cambridge-classifiers-2016"
  ],
  "revision": 1
}
```

**`locales/es/examples/person-count-three.json`**

```json
{
  "exampleId": "person-count-three",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "title": "Contar tres personas"
}
```

**`locales/en/examples/person-count-three.json`**

```json
{
  "exampleId": "person-count-three",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "title": "Count three people"
}
```

**`mappings.json (entrada ilustrativa del arreglo)`**

```json
[
  {
    "conceptId": "nouns/person",
    "relation": "direct",
    "cardIds": [
      "person"
    ]
  }
]
```

**`sources.json (fragmento)`**

```json
[
  {
    "id": "mit-wheatley-2011",
    "title": "Learning Chinese: A Foundation Course in Mandarin",
    "author": "Julian K. Wheatley / MIT OpenCourseWare",
    "url": "https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/",
    "edition": "2011 OCW",
    "checkedAt": "2026-12-12",
    "scope": "Índice de Parte I; pronombres, nombres y modificación, cantidades; no descarga ni reproducción de capítulos o audios.",
    "evidence": "Índice de Parte I y ficha del curso consultados; ejemplos originales de IDiom.",
    "license": "CC BY-NC-SA 4.0 en general, con excepciones por recurso; solo consulta."
  },
  {
    "id": "cambridge-classifiers-2016",
    "title": "Classifiers — A Reference Grammar of Chinese",
    "url": "https://www.cambridge.org/core/books/abs/reference-grammar-of-chinese/classifiers/8612AD1692A82231F47229F4A20E80C2",
    "edition": "2016",
    "checkedAt": "2026-12-12",
    "scope": "Resumen del capítulo sobre clasificadores y palabras de medida.",
    "evidence": "Resumen editorial consultado; no se accedió al capítulo íntegro. No se reproduce texto."
  }
]
```

En el lote definitivo se usarán lecturas alineadas cuando aporten valor; por ejemplo, `segmentIds: ["s2"]` para ge en san-ge-ren y una lectura para la expresión completa si la representación real no duplica rótulos. No se afirma haber pasado el validador. El clasificador usa categoría no reconocida de forma deliberada para discutir el fallback; el esquema permite IDs de categoría, pero se comprobará el comportamiento real antes de publicar.

## 5. Audio, pronunciación y corpus de revisión

Se aplica P06 y el contrato de entrega v1. El audio no es una transcripción aproximada ni un resultado simulado. Se prioriza grabación propia de hablante competente en la variedad estándar, con consentimiento y permiso explícito de distribución del archivo, o síntesis generada con licencia verificable de motor, voz/pesos y salida, revisión humana y trazabilidad. Si no se consigue, no se crea registro ni hash ficticio. El dispositivo puede ofrecer voz `zh-CN` cuando la plataforma acredite su disponibilidad; no equivale a una grabación editorial verificada. No se llama automáticamente a proveedores externos ni se registra voz de usuario. No se evalúa pronunciación mediante micrófono en este alcance.

### 5.1 Corpus de aceptación editorial, no archivos existentes

| Familia | Muestras propuestas | Qué revisar |
|---|---|---|
| Expresión principal piloto | 你好 (nǐ hǎo) en `hello` | Realización de los dos terceros tonos en saludo, naturalidad, audibilidad. |
| Frase de ejemplo piloto | 你叫什么名字？ o 我住在墨西哥。 en `intro-dialogue` | Lectura completa, pausas, neutralización de 名字, contorno interrogativo sin borrar tonos. |
| Contraste piloto | 妈 mā / 麻 má / 马 mǎ / 骂 mà en `lexical-tones` | Cuatro archivos separados, misma variedad y voz comparable, sin verbalizar números de tono; separar grabación en aislamiento y habla contextual. |
| Tono neutro | 妈 mā / 妈妈 māma / 吗 ma en contexto | Duración, relación con tono anterior, homografía/polisemia. |
| Aspiración | 八 bā / 趴 pā; 刀 dāo / 掏 tāo; 哥 gē / 科 kē | Oposición de aspiración, no traducir como sonoridad española. |
| Sibilantes | 鸡 jī / 七 qī / 西 xī; 知 zhī / 吃 chī / 诗 shī; 资 zī / 疵 cī / 思 sī | Contrastes de lugar y aspiración; sílabas en contexto natural. |
| Vocales y nasales | 路 lù / 绿 lǜ; 班 bān / 帮 bāng | Redondeamiento y nasal final. |
| Sandhi | 你好; 一个 yī ge (realización contextual a comprobar según tono y acento de 个), 一天 yī tiān, 不是 bù shì, 不好 bù hǎo | Distinguir norma escrita, forma léxica y realización efectiva; no convertir regla aproximada en etiqueta absoluta. |
| Polifonía | 银行 yínháng / 行走 xíngzǒu; 了解 liǎojiě / 吃了 chī le; 长大 zhǎngdà / 很长 hěn cháng | Original aislado ambiguo se desactiva para síntesis si no hay lectura garantizada; contexto y audio revisado. |
| Variación | 哪儿 nǎr / 哪里 nǎlǐ; 一点儿 yīdiǎnr / 一点 yīdiǎn | No asumir que 儿化 es obligatoria en todo el mandarín estándar. |
| Discurso | Contrastes aspectuales, peticiones, relato, entrevista, lectura formal | Variedad, velocidad natural, prosodia, continuidad y registro. |

Para una frase con varias sílabas de tercer tono la frontera prosódica importa; no aplicar una sustitución automática de todos los terceros tonos. Una palabra puede tener lecturas alternativas aceptadas por diccionario, pero la expresión necesita una lectura contextual concreta. En una entrada de grafía aislada ambigua se usa `synthesis: null`; si hay una forma de texto sintetizado revisada, `synthesis: {text, review}` con Hanzi y evidencia real. No enviar pinyin a una voz que espera caracteres chinos. La revisión distingue voz local del dispositivo de audio fijo.

### 5.2 Entrega y criterios de aceptación de audio

- `audio.json`: ID, `expressionId`, `lang: zh-CN` (sujeto a comprobación de compatibilidad v1), `textRevision`, `kind: recorded|generated`, `path: media/<id>.<ext>`, `sha256` real, `voiceId` (identificador estable no invasivo), `license`, `sourceIds` y `verified`. Original referencia ID en `audioIds`. Binario regular y hash coincidente. Formatos según guía: mp3, ogg, opus, wav, m4a, webm. Sin metadatos sensibles; no incluir grabaciones de terceros sin derechos.
- Revisar por oído contra texto y pinyin: tonos, iniciales/finales, neutralización, sandhi, polifonía, ritmo, ausencia de palabras extra o truncadas, ruido/distorsión, variante, nivel de escucha comparable. Registrar fecha, revisor, método y archivo exacto. Una segunda escucha contrasta material difícil; revisar todos los audios de contraste y de conversación, no muestreo para aprobar la publicación. Si falla, sustituir grabación o dejar `verified:false`; no elegir TTS de otra lengua. Conservar copia maestra de la grabación fuera del árbol cuando proceda; no distribuir derechos que no se tengan.
- El piloto B01 requiere `publication.json` version 1: `audioSamples.expression` referencia un audio de expresión principal, `phrase` un `{exampleId,audioId}` de un ejemplo público, y `contrast` un arreglo de IDs de audio distintos. Objetivo: al menos seis recursos (una principal, una frase y cuatro del contraste), revisados y asociados a sus fichas publicadas; estos roles pueden reutilizar expresiones conforme al contrato, no fingir activos distintos. Los IDs concretos se fijarán al crear los registros. No entregar `publication.json` vacío ni audios ficticios.
- P06 prevé velocidades 0.75 y 1, interrupción, no autoplay; el equipo de plataforma verifica controles. Este chat entrega evidencia lingüística y de derechos; no implementa adaptadores, ni afirma disponer de voces o benchmarks. MIT OCW tiene audios publicados pero no se importarán: licencia general BY-NC-SA y excepciones por recurso; la escucha de audios concretos y permiso están pendientes [R7, R14].

## 6. Estándares de dominio y correspondencia

### 6.1 Autoridades y versiones — no son intercambiables

**Referencia curricular primaria:** GF 0025-2021, 国际中文教育中文水平等级标准, Ministerio de Educación y Comisión Estatal de Lengua y Escritura de China, publicado en marzo de 2021, en vigor desde el 1 de julio de 2021. Describe dominio del chino como segunda lengua: tres etapas (inicial, intermedia, avanzada), nueve niveles; cuatro dimensiones cuantitativas (sílabas, caracteres, vocabulario, gramática), tareas y habilidades. Traducción se incorpora a partir de etapa intermedia en las descripciones; no imponer traducción al alumno inicial. [R1, R2]

**Examen prioritario:** HSK 3.0, temario oficial 2025-11 (portada indica aplicación 2026-07). A la fecha de este SDD, 12 de diciembre de 2026, CTI anunció el lanzamiento mundial del nuevo examen para el **13 de diciembre de 2026**; distingue esa fecha de las pruebas piloto y de la aplicación indicada en la portada del temario. No afirmar que ya sucedió ni que todos los centros y modalidades cambiaron el mismo día sin confirmación. El temario define tareas, temas, vocabulario, caracteres y gramática. Se consultaron la portada textual, índice y sección de tareas del nivel inicial, no la totalidad de las listas; los requisitos específicos de examen y calendarios se cotejarán en cada bloque. [R6a–R6c]

**Histórico:** HSK anterior de seis niveles, identificado separadamente como HSK 2.0 en el plan editorial. La información anterior del organizador fija objetivos de vocabulario de 150, 300, 600, 1200, 2500, 5000 o más palabras para 1–6; no usar como cifras de HSK 3.0 ni denominador comprobado de cada lista. HSKK y nuevos exámenes orales se distinguen por versión y competencia; no equiparar una ficha leída a una prueba oral aprobada. [R6d, R6c]

**Marco complementario:** MCER/CEFR Companion Volume 2020, Consejo de Europa, Pre-A1 y A1–C2 según escalas relevantes. Útil para descriptores de recepción, producción, interacción y mediación, no lista universal de palabras. No se establece tabla de equivalencia HSK↔MCER, incluso si materiales promocionales históricos la presentan; requiere evidencia independiente por edición, nivel, habilidad y propósito. [R13, P7]

Normas de escritura, pinyin y Unicode (R3–R5, R10) son autoridades de forma, no marcos de certificación. El putonghua para hablantes nativos y exámenes de enseñanza escolar no sustituyen HSK o GF como marco de L2. YCT, BCT u otros certificados podrán evaluarse en un encargo específico, no duplicar automáticamente listas en esta entrega.

### 6.2 Indicadores cuantitativos de referencia GF 0025-2021

Cifras acumuladas de la tabla normativa de §2.7, páginas impresas 1–2. No se han recontado las listas. Los niveles 7–9 tienen un único conjunto cuantitativo avanzado; no inventar desgloses. Se presentan como hechos numéricos para dimensionar el trabajo, no como extracto reutilizable del léxico o autorización de redistribución. [R2]

| Nivel GF | Sílabas | Caracteres de reconocimiento | Palabras | Puntos de gramática |
|---|---:|---:|---:|---:|
| 1 | 269 | 300 | 500 | 48 |
| 2 | 468 | 600 | 1 272 | 129 |
| 3 | 608 | 900 | 2 245 | 210 |
| 4 | 724 | 1 200 | 3 245 | 286 |
| 5 | 822 | 1 500 | 4 316 | 357 |
| 6 | 908 | 1 800 | 5 456 | 424 |
| 7–9 (conjunto) | 1 110 | 3 000 | 11 092 | 572 |

Reconocimiento y escritura manual no son la misma habilidad. La sección §3.1 distingue, por ejemplo, 100/200/300 caracteres de escritura manual en niveles 1/2/3; verificar resto de niveles y la lista de escritura cuando se prepare ese lote. GF también contiene criterios cualitativos y de velocidad/longitud para comprensión y producción; no usar recuento de palabras como sustituto de ellos. Los tamaños de diálogos se escogen didácticamente y se comparan después con requisitos concretos.

### 6.3 Mapeo orientativo por bloques y verificación granular

| Bloques | Áreas de dominio buscadas (no asignación acreditada de nivel) | Brechas antes de afirmar cobertura |
|---|---|---|
| B01 | Iniciación, información personal, lectura/escucha de fórmulas; HSK 3 nivel 1, tareas personales | Identificación auditiva, otras tareas y listas de nivel 1; producción no medida. |
| B02–B03 | Bases de gramática, sonido y escritura; información personal, cifras, objetos, familia, horarios; GF/HSK iniciales | Léxico y caracteres exhaustivos del nivel, comprensión de señales, formularios, escritura manual y tareas diversas. |
| B04–B05 | Interacciones cotidianas, aspecto, clasificadores, viajes y salud; puente hacia etapa intermedia | Control de formas en discurso, velocidad y extensión, comprensión y expresión fuera de frases preparadas. |
| B06–B07 | Construcciones complejas, narración, interacción laboral, lectura funcional; objetivos intermedios | Géneros, cobertura léxica, escritura prolongada, traducción/mediación real y rúbricas. |
| B08–B09 | Discurso formal, argumentación, abstracción, lectura/escucha de textos complejos; objetivos avanzados | Léxico especializado amplio, textos auténticos licenciados, interacción no guionizada, producción escrita y oral avanzada. |
| E01–E07 | Auditoría granular GF y HSK 3.0 por edición y tramo 1, 2, 3, 4, 5, 6, 7–9 | Revisión exhaustiva de entradas, derechos y denominadores; no prometer equivalencia o completitud con 305 fichas. |

Muestras de correspondencia trazable a fuentes consultadas; los localizadores se refieren a secciones impresas y el texto de requisito es redacción propia. No se ha cotejado aún la totalidad de cada requisito ni publicado sus fichas; por tanto son candidatos parciales, no `mapped`:

| Marco y localizador | Habilidad / intención | Fichas propuestas | Evidencia pendiente |
|---|---|---|---|
| GF 0025-2021 §3.1.1, habla | speaking: intercambio básico sobre datos personales | `ask-name`, `give-name`, `ask-age`, `give-age`, `intro-dialogue` | Producción oral con rúbrica, cobertura de otros temas. |
| GF §3.1.1, escritura | writing/script: trazos y datos personales básicos | `strokes`, `hanzi`, `give-name`, `give-age` | Listado de escritura, copia y producción manual observada; no inferir de IME. |
| GF §3.1.2, tareas y comprensión | listening/interaction: intercambio en comida y compra | `cafe-dialogue`, `shopping-dialogue`, `ask-price`, `order-food` | Audio revisado, tareas completas, variación no memorizada. |
| GF apéndice A, A.2.1.9, 二32 | grammar: uso experiencial de 过 | `aspect-guo`, `aspect-contrast` | Revisar alcance exacto y restricciones, ejemplos afirmativo/negativo, fuente y derechos. |
| GF apéndice A, A.2.1.7.3, 二26 | grammar: 给 introduce destinatario | `beneficiary-gei` | Contrastar función verbal/adposicional; ejemplos propios. |
| HSK 3 temario 2025-11, p.1, nivel 1, tarea 1 | listening: comprender preguntas simples sobre datos personales | `intro-dialogue`, `ask-name`, `ask-age`, `nationalities-languages` | Audio y variedad de preguntas; resto del descriptor. |
| HSK 3, p.1, nivel 1, tarea 1 | interaction/speaking: solicitar y proporcionar datos personales | `intro-dialogue`, `give-name`, `give-age`, `occupations`, `family` | Interacción observable, variantes y rúbrica. |
| HSK 3, p.1, nivel 1, tarea 1 | reading: identificar datos personales en materiales breves | `reading-instructions`, `give-name` | Preparar ficha específica de formularios y tarjetas; no se cubre aún. |
| HSK 3, pp.1–2, nivel 1, tareas 2–4 | interaction: fecha, hora, objetos, cantidad y clima | `clock-time`, `dates-calendar`, `classifier-general`, `weather-seasons` | Desglosar por habilidad y subrequisito con localizador inequívoco. |
| MCER 2020, escalas de interacción y mediación | Objetivos funcionales para consultas e intercambio de información | `intro-dialogue`, `interview-dialogue`, `mediation-dialogue` | Localizar descriptores autorizados, revisar nivel por competencia; sin correspondencia HSK. |

### 6.4 Registro v1 y cobertura

El esquema real `$defs.standardsRegistry` exige `version:1`, `editions`. Cada edición usa `id`, `edition`, `title`, `authority`, `status: draft|verified`, `sourceIds`, `levels`, `scopes`, `requirements`; campos opcionales `effectiveFrom`, `reuseEvidence`, `review`, `practiceSourceIds`, `correspondences`. Propuesta de identidades independientes: `gf-0025-2021`, `hsk-3-2025-11`, `hsk-2-legacy`, `cefr-2020` (IDs propuestos, cotejar ADR/validador antes del registro). No añadir campos a otros objetos. Para cada edición se registrarán niveles tal como el contrato permita (`1` a `9` y alcance avanzado agrupado documentado, o clave `7-9` cuando la fuente publica un único conjunto; no dividir cifras). Cotejar claves y reglas de scopes con Codex. No emitir `standards.json` en el bloque base hasta el encargo de la extensión y evidencias de reutilización; el usuario ya solicita correspondencia de estándares en el diseño, no una publicación prematura.

- `standardScope`: nivel, habilidad y unidad (`descriptor`, `entry`, `task`, `requirement`); el denominador, si auditado, requiere `sourceId`, `locator`, `count`, `review`. Las cuatro dimensiones GF no coinciden exactamente con los valores de `standardSkill`: sílabas/sonido se proponen en `other` con unidad `entry`, caracteres en `script`, vocabulario en `vocabulary`, gramática en `grammar`, traducción en `other` con descriptor y localizador; si ambos `other` generan colisión para nivel/unidad, separar por unidad conforme a esquema y elevar ADR si todavía no distingue. No inventar una categoría transversal. Reconocimiento y escritura se contabilizan por su alcance, sin doble conteo.
- `standardRequirement`: `id`, `level`, `skill`, `sourceId`, `locator`, `descriptions` por locale, `verification: unmapped|partial|mapped`, `cardIds`, `exerciseIds` y rúbrica `all|any` cuando corresponda. Usar paráfrasis propia de tareas, no copiar descriptor oficial o lista protegida. Crear identificador estable por requisito autorizado y preservar el localizador (edición, sección, número de entrada, página). Las referencias se incorporan solo cuando las fichas existen. Mantener `unmapped` para brecha conocida, `partial` para alcance incompleto. `mapped` exige cobertura editorial comprobada, no solo tema parecido. La revisión real de edición y permiso preceden `verified`; si no hay denominador válido no se calcula porcentaje.
- Cobertura por habilidad y nivel = requisitos únicos completamente mapeados a contenido publicado y revisado / denominador auditado de la misma edición, nivel, habilidad y unidad. No contar dos veces por tener dos locales o varios ejemplos. Distinguir requisitos vistos, estudiados voluntariamente y demostrados en ejercicios evaluables; no certificar dominio, no sumar cobertura de texto con audio ni escritura manual por visita. `correspondences` entre ediciones únicamente con fuente y revisión, relación equivalent/partial. No transferir nivel por similitud de números.
- P09: ejercicios opcionales de reconocimiento de tonos, lectura, glosa, completar classifier/aspecto, ordenar oración, traducción guiada y comprensión de audio; `exercises.json` solo en encargo específico. Distractores inequívocos, respuestas alternativas revisadas (p. ej., 哪儿/哪里 si la tarea admite ambas), NFC, no eliminar diacríticos si se evalúa tono, no exigir micrófono. Producción abierta y escritura manual: práctica sugerida y autoevaluación, no nota automática. No usar traducción libre como evaluador. Repetición acumulativa en ejemplos no equivale a programación de repaso espaciado.

## 7. Secuencia de entregas editoriales y pruebas

B00 = este diseño, sin cambios en contenido. B01–B09 = 305 fichas nominales, desarrolladas y entregadas progresivamente. Las tablas de §2 identifican cada ficha y dependencia. Los bloques grandes B02–B05 se dividen en paquetes pequeños de 10–25 fichas, en orden topológico; la dependencia de cualquier ficha puede exigir intercalar grupos. Si se desdobla una ficha, revisar inventario y totales en una nueva revisión del SDD antes de integrar, no cambiar IDs publicados. B01 es candidato público solo cuando todas sus fichas, dos locales y audio cumplan P11.

| Bloque | Entrega y criterio de cierre | Depende de |
|---|---|---|
| B00 | SDD, inventario, mapeo de 25, muestras, plan de fuentes y riesgos; aprobación editorial del alcance, sin publicar. | Proyecto vigente, ZIP y fuentes. |
| B01 | 22 fichas: Hola Mundo inicial, pinyin/tonos, cortesía y conversación. Completar las ocho intenciones, contraste auditivo y muestras P11. | B00; derechos/revisión/audio para publicar. |
| B02 | 70: pronombres, verbos, nombres, números, estructura, preguntas, determinación y escritura básica. Subpaquetes B02a pronombres y verbos/nombres; B02b números, clasificadores y frases; B02c preguntas/determinación; B02d fonología y escritura restante. Ordenar dentro por DAG; no exigir cerrar grupo antes de otro. | B01 o sus fichas ya elaboradas. |
| B03 | 67: cualidades, tiempo, cantidad, posesión, relaciones, conectores, ampliación léxica, tareas diarias y aula. B03a sintaxis/lexicón, B03b adjetivos/adverbios, B03c cifras/relaciones/conectores, B03d tareas/textos; intercalar según requisitos. | B02. |
| B04 | 53: aspecto, modales, comparación, tópico/serial, tareas sociales y diálogos. B04a gramática, B04b léxico, B04c diálogos, subdividir si excede tamaño. | B03. |
| B05 | 37: complementos, aspecto contrastivo, 把/被, viajes, salud, cuantificación y tareas de mayor extensión. B05a complementos/construcciones, B05b ámbitos aplicados, B05c diálogos. | B04. |
| B06 | 20: relativas, foco, construcción de discurso, cortesía profesional y trabajo. | B05. |
| B07 | 18: discurso referido, registros, lectura narrativa y funcional, matices y opiniones. | B06. |
| B08 | 10: conectores formales, argumentación, entrevista, informe/correo, economía y ambiente. | B07. |
| B09 | 8: lengua abstracta, ciencia/sociedad, estilo, mediación y textos argumentativos. Auditoría de cobertura editorial de la línea base. | B08. |
| E01–E07 | Expansión de estándares por tramo: GF 1→2→3→4→5→6→7–9, en paralelo con HSK 3.0 según sus propios requisitos; identificadores por entrada/sentido y competencias, evidencia y permisos. | Cada lote parte de base vigente y fuentes autorizadas. |
| Cierre | Auditoría lingüística, traducciones, rutas, derechos, audio, estándares, brechas y registro de cambios. No declarar «todo el mandarín» ni certificación. | Alcance acordado y lotes completados. |

**Estrategia de expansión**: registrar requerimientos por edición y alcance, cotejar cada entrada de modo autorizado, deduplicar forma/sentido y reutilizar expresiones, añadir fichas léxicas independientes cuando se consulten de forma autónoma, completar ejemplos de uso y contrastes. Cada oleada incluye sublotes de aproximadamente 50–100 entradas léxicas y 30–50 caracteres, con reglas y tareas en paquetes separados de 10–25 fichas. Las cifras son de trabajo, no denominadores oficiales ni cantidades mínimas de publicación. Primero priorizar faltantes del tramo inicial y reusar todas las fichas de B01–B03; E01 puede empezar antes de B09. Mantener registro de no incluidos y por qué (derechos, revisión, no equivalencia, necesidad de medios). HSK 3 y GF 2021 pueden diferir en selección/orden; no unir por número de nivel. La cobertura plena de las 11 092 palabras/3 000 caracteres/572 puntos de GF exigiría expansión sustancial, no una sola ficha temática por categoría. Cada lote actualiza el SDD y entrega árbol completo vigente; alcance final del registro oficial queda condicionado a disponibilidad de fuente y derechos.

### 7.1 Gate editorial por bloque

| Control | Fallo a detectar / criterio de aceptación | Evidencia |
|---|---|---|
| Identidad y estructura | ID duplicado, nombre no coincide, grupo sin overview, dependencia inexistente/cíclica, orden inválido | Informe de verificador y revisión de DAG. |
| Contrato | Campo no admitido, Markdown original con cuerpo, NFC/UTF-8 inválido, concat de segmentos diferente, glosa/lectura a segmento ausente | `content:verify-language` y `content:validate` contra currículo vigente. |
| Original | Error de Hanzi, pinyin, tono neutro, polisemia, registro, orden, clasificador, gramática | Revisión de hablante competente y contraste fuente/diccionario/corpus de casos dudosos. Cada original y expresión contextual vigente. |
| Acumulación | Nuevo elemento sin explicación o prerequisito; enlace a borrador | Revisión de ejemplos por bloque, seguimiento de términos nuevos y anticipos explícitos. |
| Localización | Traducción literal antinatural, glosa falsa, es/en incompletos, sourceRevision obsoleta | Revisión independiente de ambos locales y del original; notas, evidencia y fecha reales. |
| Audio | Etiqueta/lectura errónea, licencia/hash/revisión faltantes o muestra no proyectada | Inspección de cada muestra, manifiesto y P11. |
| Estándares | Mapeo no acreditado, listas copiadas sin permiso, denominador no auditado, falsa equivalencia | Informe de localizadores, permisos, requisito y estado, brechas por habilidad/edición. |
| Proyección/UI (Codex) | Enlace profundo, cambio de locale, búsqueda por caracteres/pinyin/glosa, ancho reducido o audio defectuoso | Pruebas UI de plataforma, no tareas de implementación editorial. Casos sugeridos: 你好 / nǐ hǎo / ni hao / hola / hello, colisión de tā, IME, copiar Hanzi exactos, glosa de classifier con fallback, mismo ID al cambiar locale. |
| Regresión | Cambio de texto publicado sin incremento de revisión; pérdida de ruta al trasladar; duplicación de ejemplo | Comparación con base vigente, historial, generación determinista y `--check`. |

El flujo de revisión humana debe registrar revisor real, cualificación/alcance, fecha, revisión y evidencia de correcciones. El trabajo asistido por IA no recibe revisión ficticia ni se declara aprobado. Cuando hay duda se entrega `draft`, no `reviewed` o `published`. No cambiar el perfil a `published` para sortear pruebas. Para revisión es/en incluir significado, pragmática, naturalidad, anotaciones, ayudas y lecturas. Los ejemplos anticipados requieren nota breve incluso si el contrato admite dependencia omitida. Las fuentes de corpus solo sustentan juicio, no se extraen concordancias como contenido propio.

### 7.2 Árbol de entrega y validación

En cada bloque, tomar `content/languages/zh-hans/` vigente antes de empezar, conservar todo lo que no cambia y adjuntar SDD separado, lista de altas, modificaciones, traslados y retiros, fuentes, comprobaciones y pendientes fuera del árbol. Para B00 solo se entrega este SDD: no activar `groupOrder`, crear placeholders ni escribir registros de contenido. Para B01, se espera `profile.json` con `groupOrder` de grupos activos que tienen introducción (sin activar los otros), `concepts.json` local según lo materializado, `mappings.json` de intenciones presentes, `sources.json`, `groups/<grupo>/<id>.md`, `expressions/<id>.json`, `examples/<id>.json`, y localizaciones es/en; `audio.json`, `media/` y `publication.json` solo con recursos y revisiones reales. Omitir archivos/carpetas opcionales vacíos. Todos los grupos previstos son comunes, por lo que no se requiere `groups.json` local en esta propuesta. No entregar `content/manifest.json`, locales UI, currículo, esquemas ni artefactos generados.

Rutas de ficha por ejemplo, con montaje raíz: `/apuntes/zh-hans/nouns/person/` y `/en/apuntes/zh-hans/nouns/person/`. Identidad `zh-hans/person`; al mover grupo se añade `previousGroupIds` sin cambiar ID. `retired` conserva el original y puede enlazar `replacedBy` existente. Revisar versiones de ficha, expresión y ejemplo; cambios de original publicado incrementan `revision`, actualizan localizaciones con `sourceRevision`, audio con `textRevision`, ejercicios y estándares asociados. El perfil conserva los mismos campos y IDs; `groupOrder` solo refleja grupos efectivamente activos en el orden local acordado. La guía y el validador prevalecen sobre la muestra de diseño.

Comandos del mantenedor, desde raíz del repositorio, Node de `.node-version` (leído: `26.13.1`):

```sh
npm run content:verify-language -- zh-hans --delivery /ruta/entrega/content/languages/zh-hans
npm run content:validate -- --input /ruta/candidato/content
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada --check
npm run verify:publication -- --input /ruta/candidato/content
```

El primero acepta `--input /ruta/copia-content` para elegir la base. La publicación requiere revisión bilingüe, audio y todas las condiciones P11. CI usa `--if-published` para admitir bloques en preparación. Para cada bloque se registra el comando, el código de salida, el commit base y la evidencia. La sección 8 conserva el resultado histórico de B00. Las comprobaciones de B01 están en el [registro de integración](../verification/P11-zh-hans-B01.md).

## 8. Decisiones, pendientes y bibliografía

### 8.1 Decisiones adoptadas como propuesta

| Decisión | Motivo y responsable de cierre |
|---|---|
| 19 grupos comunes, orden local, 305 fichas nominales en B01–B09 | Conservar identidad y extensibilidad; la matriz y orden son decisiones editoriales de este chat, no un catálogo oficial aprobado. Mantenedor revisa y acepta alcance. |
| Nombres de fichas en ASCII inglés, títulos bilingües y Hanzi cuando aporten | Coherencia con claves comunes existentes; los nuevos IDs todavía no están registrados. |
| B01 con 22 fichas y corpus mínimo de seis audios | Piloto coherente con P11, no bloquea redacción de otros lotes. Derechos y revisión de archivos pendientes. |
| Pinyin de cita como principal; realización en ayudas/notas | Evitar confusión con sandhi y búsqueda; confirmar GB/T 16159 íntegro y criterios locales de neutralización antes de publicar. |
| Clasificadores `pos: classifier` con fallback neutral | Categoría no reconocida actualmente; propuesta transversal separada abajo; comprobar validador y render sin cambiar el esquema. |
| GF 2021 como referencia de aprendizaje; HSK 3.0 por edición como examen, HSK 2 histórico y MCER complementario | Separar estándares de enseñanza y evaluación; actualización del lanzamiento tras fecha efectiva y verificación por centro. |
| Expansión léxica/caracteres por E01–E07 | La línea base no es el inventario completo de requisitos oficiales. Cerrar fuentes, permisos, recuentos y revisión antes de prometer cobertura. |

### 8.2 Solicitudes transversales separadas (no cambios realizados)

- **ADR propuesta ZH-01 — categoría de clasificador.** Caso: 两个人 / 两本书; el render actual no tiene `classifier`, devuelve `unknown`. Alternativa provisional: glosa funcional y `features.function=classifier` con categoría no reconocida o sin `pos`. Proponer a Codex etiqueta común ES «Clasificador», EN «Classifier» y tratamiento accesible coherente solo si se acepta transversalmente. No se necesita cambiar el JSON Schema de segmento para escribir un ID válido. La publicación puede proceder con fallback documentado si la revisión lo acepta.
- **ADR propuesta ZH-02 — granularidad de estándares.** Sílabas, escritura manual y mediación/traducción requieren distinguir alcances. Usar valores actuales y unidades permitidas, sin colisionar. Solo elevar cambio si la verificación real demuestra una limitación; no cambiar `standardSkill` ni el contrato desde este chat.
- **Etiquetas UI:** ningún grupo propio nuevo. Se conservan las 19 claves comunes y `language.zh-hans.label`; comprobar traducciones vigentes antes de solicitar cambios; no escribir archivos UI. Si falta alguna, ES «Chino mandarín (simplificado)», EN «Mandarin Chinese (Simplified)» como propuesta, no sustitución automática.

### 8.3 Evidencia de esta entrega y bloqueos

- Leído ZIP: 25 fichas y README; siete archivos de verbos vacíos; 19 grupos, 25 conceptos reales del currículo; directorio actual del idioma contiene un solo perfil en borrador. Se recuperaron SDD maestro, guía particular, contrato v1, JSON Schema y campos pertinentes, anotaciones del render y documentos de P01/P09/P10/P06/plataforma/política D19. Lectura de P06 fue documental y parcial en el resultado; no se evaluaron proveedores. Se consultó la rama predeterminada sin congelar un commit global, por lo que se registran blobs conocidos; revalidar con commit del mantenedor al incorporar.
- Inventario: 305 IDs de ficha únicos, 19 overview, referencias de prerequisitos existentes en el inventario, dependencias acíclicas y ninguna dependencia hacia bloque posterior. Comprobación local mediante lectura de tabla estructurada (Python, auxiliar de autoría, no software de IDiom). No equivale a `content:verify-language`.
- Altas: solo `specs/languages/zh-hans/zh-hans-sdd.md` propuesta de creación. Modificaciones, traslados, retiros de contenido existente: ninguno. No se crearon JSON de contenido ni audios, ni se modificó el repositorio remoto. Muestras documentales son `draft`.
- Pendientes: lectura completa de norma GB/T y anexos de estándares, contraste lexicográfico por ficha y búsqueda de corpus por usos dudosos, verificación de la edición efectiva de HSK tras lanzamiento, revisión lingüística y de traducción humana, derechos de distribución, audios y hashes, validación oficial del árbol futuro, cobertura por habilidad. No se acredita que la investigación inicial sea exhaustiva por entrada ni que los 305 temas constituyan un curso certificado. La investigación exhaustiva de cada tema se realizará en el bloque correspondiente.
- Se intentaron capturas de la portada del temario HSK y la página de GF en PDF mediante herramienta web; ambas devolvieron recurso no accesible para captura. Se consultó la extracción textual y los anuncios oficiales HTML; no se afirma inspección visual ni recuento integral. Revisar originales descargados y paginación al registrar requisitos.

### 8.4 Fuentes del proyecto

Consultadas el 2026-12-12. Las rutas relativas son del repositorio, no del ZIP de esta entrega.

- **P1** `specs/idiom-sdd.md` v0.2 — decisiones del producto y responsabilidades. [Repositorio](https://github.com/adndvlp/IDiom).
- **P2** `specs/curriculum/master-curriculum.md`, `content/curriculum/groups.json`, `content/curriculum/concepts.json` — intenciones y claves registradas, orden, extensiones.
- **P3** `guia-integracion-contenido.md` adjunta (referencia 1889955), `specs/guides/guia-sdd-idiomas.md`, `specs/guides/contrato-de-entrega-v1.md` — forma de entrega, revisiones, verificador y P11.
- **P4** `schemas/content-v1.schema.json`, `specs/core/content-contract-sdd.md`, `src/domain/reading/annotations.mts` — campos y categorías admitidas, identidad y glosas.
- **P5** `specs/core/platform-sdd.md`, `specs/core/language-services-sdd.md` — separación de locales, búsqueda y audio; no se interviene en la plataforma.
- **P6** `specs/core/dependency-policy.md` — restricciones de derechos y activos, fuente única de política.
- **P7** `specs/core/learning-standards-sdd.md` — ejercicios, repaso y cobertura por edición.
- **P8** `Idioma esquema.zip` — material del propietario, ocho + ocho + ocho + una ficha. Redacción propia; no se deduce permiso general para contenido de terceros.

### 8.5 Fuentes lingüísticas y de estándares consultadas

Todas consultadas el 2026-12-12. «Consulta» significa lo descrito, no acceso al contenido completo del libro o autorización de redistribución. IDs propuestos para `sources.json` en los lotes, no registro activo. Cada ficha citará las fuentes concretas que la sustentan; no asignar la bibliografía entera a todas las fichas.

| ID | Fuente, edición y alcance realmente consultado | Aplicación y derechos |
|---|---|---|
| R1 `moe-gf-announcement` | Ministerio de Educación de China, [anuncio GF 0025-2021](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/t20210329_523304.html), 2021-03-29; [preguntas y respuestas institucionales](https://www.moe.gov.cn/jyb_xwfb/s271/202104/t20210402_524194.html). HTML: estructura, autoridad y vigencia. | Marco primario; hechos y referencias, no reproducción de listas. |
| R2 `gf-0025-2021-source` | [GF 0025-2021, PDF de referencia](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202103/W020210329527301787356.pdf), extracción §2.7 y §3.1–3.2 inicial, ejemplos de apéndice A.2.1.7 y A.2.1.9; no lectura exhaustiva. | Niveles, métricas y requisitos; permiso de listas y ejemplos no acreditado. PDF indica material de referencia; no redistribuir. |
| R3 `pinyin-gbt-16159-2012` | SAMR/SAC, [GB/T 16159-2012](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=5645BD8DB9D8D73053AD3A2397E15E74), publicada 2012-06-29, vigente 2012-10-01; [anuncio MOE](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/201207/t20120717_139437.html). Ficha y categorías de reglas; texto íntegro no accesible en visor. | Ortografía de pinyin; consulta, sin copiar norma. Lectura de reglas precisas pendiente. |
| R4 `hanzi-norm-2013` | MOE/Consejo de Estado, [通用规范汉字表](https://www.moe.gov.cn/jyb_xwfb/moe_2082/siju/yywzxxgls/ztzl_yywzgfbz/201306/t20130601_186002.html), 2013; [anuncio explicativo](https://www.moe.gov.cn/jyb_xwfb/s271/202009/t20200915_488073.html); total y niveles de la tabla, sin lectura de cada grafía. [Resumen oficial de lengua](https://www.moe.gov.cn/jyb_xxgk/xxgk/neirong/fenlei/sxml_zwgk/yuyanwenzi/202610/t20261023_1455676.html). | Variedad y ortografía normativa; no redistribuir listas completas sin derechos. |
| R5 `hanzi-strokes-gf-0023-2020` | MOE, [anuncio de vigencia GF 0023-2020](https://www.moe.gov.cn/jyb_xwfb/gzdt_gzdt/s5987/202102/t20210226_515113.html), en vigor 2021-03-01; [entrada oficial](https://hudong.moe.gov.cn/jyb_xwfb/moe_2082/siju/yywzxxgls/ztzl_yywzgfbz/202103/t20210318_520473.html). | Orden de trazos; consultar caracteres individualmente; no copiar diagramas. |
| R6a `hsk-3-syllabus-2025-11` | Center for Language Education and Cooperation / CTI, [temario HSK 1–9](https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf), 2025-11; portada textual, índice y tareas iniciales, fechas 2026-07. | Estructura de mapeos HSK 3.0; permiso de reproducción no acreditado. |
| R6b `hsk-3-launch-2026` | CTI, [anuncio oficial en inglés](https://old.chinesetest.cn/gonewcontent.do?flag=kdnew&id=51336883), lanzamiento anunciado 2026-12-13; [segunda prueba piloto](https://admin.chinesetest.cn/gonewcontent.do?id=51236758), fecha anunciada 2026-09-20. | Diferenciar temario, piloto y examen; no afirmar resultados de evento futuro. |
| R6c `hsk-official-overview` | CTI, [HSK oficial](https://www.chinesetest.cn/HSK?lang=en), resumen de examen, habilidades y componentes; [HSKK](https://www.chinesetest.cn/HSKK?lang=en), portal de examen oral. | Autoridad de examen, remitir a materiales oficiales, no replicar simulacros. |
| R6d `hsk-legacy-overview` | CTI, [descripción histórica](https://admin.chinesetest.cn/gonewcontent.do?flag=kdnew&id=677484), niveles y tabla histórica de vocabulario. | HSK 2.0 como referencia histórica; no aceptar equivalencia MCER sin evidencia. |
| R7 `mit-wheatley-2011` | Julian K. Wheatley, MIT OCW [Learning Chinese: A Foundation Course in Mandarin](https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/), 2011; índice [Parte I](https://www.ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/pages/online-textbook/part-i-introduction-units-1-4-character-lessons-1-3/) y [Parte II](https://ocw.mit.edu/courses/res-21g-003-learning-chinese-a-foundation-course-in-mandarin-spring-2011/pages/online-textbook/part-ii-units-5-7-character-lessons-4-6/). Índices y descripción, no lectura íntegra ni escucha de audios. | Secuencia fonética, fórmulas, pronombres, predicados, cantidades y caracteres. CC BY-NC-SA 4.0 general, excepciones por recurso; solo consulta, sin importar texto/audio. |
| R8 `cambridge-reference-grammar-2016` | Chu-Ren Huang y Dingxu Shi (eds.), Cambridge UP, [A Reference Grammar of Chinese](https://www.cambridge.org/core/books/reference-grammar-of-chinese/CAA5F468D2F9C97B08E0FF3FB84E3CE3), 2016, índice y resúmenes; [Chinese syntax I](https://benjamins.com/catalog/scld.16.c5), resumen académico complementario. | Contraste lingüístico, estructura y cobertura temática; acceso parcial, material protegido, no reproducir. |
| R9 `cambridge-aspect-2016` | Sze-Wing Tang, [Aspectual system](https://www.cambridge.org/core/books/abs/reference-grammar-of-chinese/aspectual-system/921D0DF2AB7AB27A2A34510A1C080327), 2016, resumen; [negación](https://www.cambridge.org/core/books/abs/reference-grammar-of-chinese/negation/C213325ABF5FEDDD2C75CF1C202D0692), índice/resumen disponible. | Aspecto vs tiempo, contraste de partículas y negación; capítulos completos pendientes. |
| R10 `unicode-unihan-uax38` | Unicode Consortium, [UAX #38 Unihan](https://www.unicode.org/standard/reports/tr38/), documentación consultada sobre lecturas y variantes; [condiciones Unicode](https://www.unicode.org/copyright.html). | Apoyo de caracteres, no diccionario contextual ni conversor infalible. Unicode License v3 generalmente para datos/software salvo restricciones; fijar versión y archivo/aviso antes de incorporar. |
| R11 `cambridge-classifiers-2016` | Cambridge UP, [Classifiers](https://www.cambridge.org/core/books/abs/reference-grammar-of-chinese/classifiers/8612AD1692A82231F47229F4A20E80C2), 2016, resumen; clasificación y combinación con nombre. | Reglas de cantidad, ejemplos propios, sin reproducción de texto. |
| R12 `leipzig-glossing-rules` | Max Planck Institute / Universidad de Leipzig, [Leipzig Glossing Rules](https://www.eva.mpg.de/lingua/resources/glossing-rules.php), revisión 2008, página actualizada 2015-05-31; reglas introductorias y alineación. | Inspiración de glosa, no copiar tablas o ejemplos. |
| R13 `cefr-companion-2020` | Consejo de Europa, [Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-companion-volume-and-its-language-versions), 2020; [escalas y descriptores](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors). | Competencias funcionales, no equivalencia automática; permisos de reproducción de descriptores pendientes. |
| R14 `mit-ocw-terms` | MIT OCW [Privacy and Terms of Use](https://ocw.mit.edu/pages/privacy-and-terms-of-use/), términos generales consultados. | CC BY-NC-SA 4.0 y condiciones específicas; no redistribuir material o audio de MIT bajo otra licencia. |
| R15 `pku-ccl-2026` | Peking University, [introducción al corpus CCL](https://cclcorpus.pku.edu.cn/CCLCorpus_Introduction.html) y [anuncio de edición 2026](https://ccl.pku.edu.cn/news/535/detail), 2026-10-22. | Corpus moderno y de aprendientes como candidato de contraste de colocaciones, uso y errores; sin consultas de concordancias ni derechos de exportación acreditados. |

### 8.6 Fuentes por completar antes de cada lote

- Diccionarios normativos `现代汉语词典` y `现代汉语规范词典`, edición, autoridad y entradas concretas; acceso bibliográfico o licenciado pendiente. No atribuirles todavía definiciones o lecturas específicas. Usar también recursos institucionales con entrada verificable y edición identificada; contrastar polisemia, tonos neutros, escritura, registro y ejemplos.
- Corpus CCL y BCC (Beijing Language and Culture University) como herramientas de uso; BCC identificado en guía institucional de Penn State (https://sites.psu.edu/calpercorpusportal/resources/resource-guide-fo-chinese/english/), acceso directo y licencia pendientes. Consultar distribuciones por registro y variedad, no solo recuentos brutos; documentar consulta exacta y criterios, redactar ejemplos nuevos. No hacer scraping masivo de diccionarios ni exámenes.
- B02d registra GB/T 15834-2011 y el esquema original de Hanyu Pinyin. B03a registra GB/T 28039-2011 para el orden y la escritura en pinyin de los nombres han. Para los lotes de pronunciación y ortografía fina quedan pendientes las referencias sobre lecturas alternativas y otros tipos de nombres. Para los lotes avanzados, consultar y registrar las secciones pertinentes de gramáticas completas y de materiales institucionales.
- Evidencia lingüística por lote: contrastar al menos una fuente autorizada de regla/forma y una evidencia independiente pertinente cuando el caso sea dudoso; revisión de habla natural, corpus y ejemplos por lector competente. Verificar todas las traducciones y toda la pronunciación antes de publicar. La consulta inicial delimita el plan, no sustituye esa investigación exhaustiva por ficha.

**Cierre B00 (histórico):** diseño y muestra documental listos para revisión. El perfil original se conservó sin fichas en B00. Véase el cierre editorial B01 a continuación.

## 9. Entrega editorial B01 — 2026-12-12

**Estado** Las 22 fichas previstas y sus localizaciones están integradas en `draft` con revisión inicial 1. El alcance nominal continúa en la secuencia de §7.

### 9.1 Inventario materializado

- 22 originales Markdown, 44 fichas localizadas (`es`/`en`), 43 expresiones JSON y 86 localizaciones de expresión, 22 ejemplos y 44 localizaciones de ejemplo, 10 conceptos propios, 8 mapeos directos al currículo común y 20 fuentes. Cada ficha incluye ejemplos y expresiones con ambos locales. Los cuatro grupos del bloque tienen `overview`.
- El borrador del ZIP `IDiom-zh-hans-B01.zip` se integró en `content/languages/zh-hans/` sobre el perfil inicial. La integración aclaró las marcas de tono y la escritura de `ü`, precisó los turnos del diálogo extendido y corrigió el enlace de la fuente sobre sandhi.
- Cambio del perfil: exclusivamente `groupOrder` = `hello-world`, `script-sounds`, `interjections`, `dialogues`. Todas las otras propiedades se conservan. No se crea `groups.json`; los cuatro grupos son comunes. `hello` y `goodbye` usan conceptos locales con orden 0 y 9 en su grupo para encuadrar los ocho conceptos semilla comunes (1–8). Otros conceptos propios usan el orden del inventario dentro de su grupo.
- Redacción propia: fórmulas convencionales, nombres ficticios y escenarios nuevos. No se importó ningún corpus, diálogo, ejercicio, tabla oficial, imagen ni audio de terceros. El README del ZIP de origen y las ocho intenciones de Paso 1 se preservan; las otras 17 intenciones esperan el lote previsto en el SDD. Los mapeos que aún no tienen fichas no se declaran. El detalle de fuentes consultadas en B01 reside en `sources.json`.
- Decisiones lingüísticas: pinyin de cita más alineaciones por segmento; primera lectura sin `segmentIds` y lecturas alineadas con `segmentIds`. Se mantiene ortografía de palabra: `Huítóu jiàn` (MIT, unidad 1 §1.9.3; corrige la muestra preliminar unida). En `bù kèqi` se conserva bù según GB/T 16159-2012, y el cambio a bú se explica aparte. Las lecturas neutras se eligen por contexto; no se exige un contorno fijo. No se inventan lemas aún inexistentes ni categorías transversales nuevas. Los ejemplos anticipan 我/你, 叫, números, 在, 很, 吗, 呢 y 了 con notas breves, sin referencias a fichas futuras. Se conserva la identidad de cada ficha del inventario.

### 9.2 Estándares y evidencia B01

La propuesta editorial identifica afinidad temática entre la tarea inicial de información personal del temario HSK 3.0 de 2025-11 y las fichas `ask-name`, `give-name`, `ask-age`, `give-age` e `intro-dialogue`. El bloque introduce la lectura de preguntas y respuestas. El cotejo granular, la revisión de permisos y el inventario por edición siguen pendientes de §6.

### 9.3 Audio, derechos, comprobaciones y cierre

El corpus mínimo P11 propuesto se identifica en el informe adjunto: `ni-hao`, `residence-mexico` del ejemplo `intro-full` y `tone-ma1`–`tone-ma4`. Son IDs de expresiones, no de audio. No se dispone de grabaciones autorizadas ni evaluación auditiva competente. Todas las expresiones mantienen `audioIds: []`; cuatro contrastes aislados tienen `synthesis: null` para evitar presentar la voz automática como referencia del contraste. En las demás, la síntesis del dispositivo queda sujeta a disponibilidad y reglas de plataforma; no se declara síntesis validada. No se incluyen `audio.json`, `publication.json` ni `media/` ficticios. La licencia del contenido propio sigue sujeta a la decisión del titular; no se trasladan licencias de terceros a la obra nueva.

La validación del repositorio y los pendientes constan en el [registro de integración](../verification/P11-zh-hans-B01.md). La revisión humana del original y las traducciones, la acreditación de derechos y las muestras P11 siguen pendientes. El archivo `informe-b01.md` del ZIP conserva la evidencia del borrador anterior a la integración.

## 10. Entrega editorial B02a

B02a integra 25 de las 70 fichas previstas para B02. El catálogo de mandarín reúne 47 fichas en borrador. Se añadieron los grupos de pronombres, verbos y sustantivos al perfil, cada uno con ficha introductoria.

| Grupo | Fichas de B02a |
|---|---|
| Pronombres (10) | `pronouns-overview`, `first-person-singular`, `second-person-singular`, `third-person-masculine`, `third-person-feminine`, `third-person-neuter`, `first-person-plural`, `second-person-plural`, `third-person-plural`, `personal-pronoun-table` |
| Verbos (13) | `verbs-overview`, `be-identity`, `have`, `do-make`, `say`, `like`, `go`, `eat`, `drink`, `come`, `live`, `call-name`, `location-zai` |
| Sustantivos (2) | `nouns-overview`, `person` |

Las 25 intenciones del currículo común ya tienen mapeo editorial en el borrador. Los mapeos de 他 y 她 son funcionales. El de 它 es parcial y se ampliará con `demonstratives` cuando se integre esa ficha. La tabla reúne 12 formas de pronombre y los ejemplos aprovechan los saludos, nombres y respuestas de B01.

Las próximas entregas completan los sustantivos pendientes junto con los números, clasificadores y estructuras que los necesitan. `pronoun-subject-object` se desarrolla cuando esté disponible `basic-svo`. La publicación de estos borradores requiere revisión lingüística y localizada, y el piloto conserva sus condiciones de salida. [Registro de B02a](../verification/P12-zh-hans-B02a.md).

## 11. Entrega editorial B02b

B02b integra 23 fichas. Con B02a están redactadas 48 de las 70 previstas para B02. El perfil acumula 70 fichas en borrador desde B01 e incorpora los grupos `numbers-quantity` y `sentences`, cada uno con su introducción.

| Grupo | Fichas de B02b |
| --- | --- |
| Sustantivos (8) | `student`, `teacher`, `book`, `water`, `food`, `school`, `home`, `name` |
| Números y cantidad (7) | `numbers-quantity-overview`, `numbers-zero-ten`, `numbers-to-99`, `er-liang`, `classifier-general`, `classifier-book`, `age-sui` |
| Estructura de oraciones (5) | `sentences-overview`, `basic-svo`, `nominal-predicate`, `locative-predicate`, `existential-sentence` |
| Verbos (2) | `existence-you`, `verb-invariance` |
| Pronombres (1) | `pronoun-subject-object` |

Las fichas reutilizan expresiones de presentación, edad, residencia y posesión. Los ejemplos nuevos distinguen el conteo con 个 y 本, los papeles de sujeto y objeto, y la ubicación con 在 frente a la existencia con 有. El grupo de cantidad incorpora una tabla de cero a diez con sus lecturas. [Registro de B02b](../verification/P12-zh-hans-B02b.md).

## 12. Entrega editorial B02c

B02c integra 12 fichas. B02 alcanza 60 de sus 70 fichas previstas y el perfil de mandarín reúne 82 fichas en borrador desde B01. Se incorporan los grupos `polarity-questions` y `determiners`, cada uno con su introducción.

| Grupo | Fichas de B02c |
| --- | --- |
| Afirmación, negación e interrogación (7) | `polarity-questions-overview`, `question-ma`, `negation-bu`, `negation-mei`, `answer-echo`, `question-ne`, `question-words` |
| Determinación (4) | `determiners-overview`, `demonstratives`, `bare-noun-reference`, `indefinite-one` |
| Hola Mundo (1) | `introduce-other` |

Las preguntas de sí o no y las respuestas breves reutilizan expresiones de identidad y posesión. Los ejemplos contrastan el hábito negado con 不 y un hecho que no ocurrió con 没. La ficha de 这 y 那 amplía el mapeo parcial de `pronouns/third-person-neuter` junto con la ficha de 它. Para cerrar B02 quedan las diez fichas de escritura y pronunciación de B02d. [Registro de B02c](../verification/P12-zh-hans-B02c.md).

## 13. Entrega editorial B02d

B02d incorpora diez fichas en español e inglés al grupo `script-sounds`. El inventario B02 queda completo con 70 de 70 fichas y el perfil de mandarín acumula 92 borradores con B01.

| Alcance | Fichas de B02d |
| --- | --- |
| Pronunciación y pinyin (6) | `aspiration`, `sibilants`, `vowels-finals`, `umlaut`, `pinyin-spelling`, `sandhi-yi-bu` |
| Escritura (4) | `hanzi`, `strokes`, `components`, `punctuation` |

Se añaden contrastes de aspiración, grupos de sibilantes, finales nasales y vocales redondeadas. Los ejemplos de 一 y 不 conservan el pinyin de cita e incluyen ayudas localizadas del tono en habla. Las fichas de escritura presentan la relación entre carácter y palabra, el orden de cuatro caracteres, sus componentes y signos de puntuación en contexto. La revisión lingüística bilingüe, los derechos y las muestras de audio del piloto P11 siguen pendientes. [Registro de B02d](../verification/P12-zh-hans-B02d.md).

## 14. Entrega editorial B03a

B03a abre el bloque con 17 de las 67 fichas previstas. El perfil de mandarín acumula 109 borradores desde B01. La entrega reúne ocho fichas de verbos, cinco de sintaxis y sustantivos y cuatro de escritura.

| Grupo | Fichas de B03a |
| --- | --- |
| Escritura y pronunciación (4) | `semantic-phonetic`, `simplified-forms`, `word-segmentation`, `ime` |
| Verbos (8) | `see-look`, `listen-hear`, `ask-answer`, `know`, `study-work`, `buy-sell`, `want-need`, `give-take` |
| Sustantivos (3) | `noun-number`, `noun-gender`, `proper-names` |
| Estructura de oraciones (1) | `subject-omission` |
| Determinación (1) | `de-possession` |

La segmentación y el teclado pinyin reutilizan formas de B01 y B02. Los ejemplos sobre el libro introducen el objeto implícito y la posesión con 的, y el nombre 陈雨禾 ilustra el orden y la capitalización en pinyin. El trabajo sobre cualidades y orden de modificadores continúa en B03b. [Registro de B03a](../verification/P12-zh-hans-B03a.md).

## 15. Entrega editorial B03b

B03b incorpora 17 fichas en español e inglés. B03 reúne 34 de sus 67 fichas previstas y el perfil de mandarín acumula 126 borradores. Se añaden las introducciones de adjetivos, adverbios y tiempo, aspecto y modalidad.

| Grupo | Fichas de B03b |
| --- | --- |
| Adjetivos (6) | `adjectives-overview`, `quality-adjectives`, `size-adjectives`, `color-adjectives`, `adjective-attributive`, `degree-hen` |
| Adverbios (5) | `adverbs-overview`, `time-adverbs`, `frequency-adverbs`, `all-adverb`, `also-adverb` |
| Estructura de oraciones (3) | `adjectival-predicate`, `time-place-order`, `noun-modifier-order` |
| Números y cantidad (1) | `clock-time` |
| Tiempo, aspecto y modalidad (2) | `tense-aspect-mood-overview`, `time-reference` |

`clock-time` se adelanta a B03b porque `time-place-order` la requiere antes de `time-adverbs` y `time-reference`. Los ejemplos reutilizan los libros, la escuela y el té de los bloques anteriores para practicar la descripción, la frecuencia, el alcance de 都 y el orden de tiempo y lugar. [Registro de B03b](../verification/P12-zh-hans-B03b.md).

## 16. Entrega editorial B03c

B03c incorpora 20 fichas en español e inglés. El bloque B03 reúne 54 de 67 fichas y el perfil de mandarín acumula 146 borradores. Se añaden al perfil los grupos `adpositions` y `conjunctions`, cada uno con su introducción.

| Grupo | Fichas de B03c |
| --- | --- |
| Números y cantidad (7) | `numbers-large`, `classifier-objects`, `measure-units`, `ordinal-numbers`, `money-price`, `dates-calendar`, `phone-digits` |
| Afirmación, negación e interrogación (2) | `question-quantity`, `question-alternative` |
| Determinación (2) | `quantifier-some`, `each-every` |
| Relaciones (5) | `adpositions-overview`, `locative-coverb`, `localizers`, `origin-destination`, `with-coverb` |
| Conectores (4) | `conjunctions-overview`, `and-nouns`, `or-choice`, `contrast-but` |

Las preguntas de cantidad se incorporan junto con los clasificadores y los precios. `question-alternative` se incorpora como prerrequisito de `or-choice`. Los ejemplos distinguen cantidades y secuencias de dígitos, cuentan con recipientes y medidas de peso y reutilizan expresiones de la escuela para explicar ubicación, dirección y compañía. [Registro de B03c](../verification/P12-zh-hans-B03c.md).
