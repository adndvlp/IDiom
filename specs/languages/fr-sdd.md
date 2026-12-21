# IDiom — SDD de francés (fr)

**Versión:** 0.4 · **Fecha:** 2026-12-12 (Ciudad de México) · **Estado:** B1.1, B1.2 y B1.3 redactados completos (B1 íntegro), `draft`; restantes bloques planificados. **Ruta:** `specs/languages/fr/fr-sdd.md`.

**Alcance:** diseño completo del temario inicial ampliado pre-A1–C2 y desarrollo editorial de B1.1 y B1.2; no certificación de dominio. Responsable: chat especializado en francés. El mantenedor conserva la decisión de integración, publicación, licencias y cualquier modificación transversal. No se modifica software ni se incorporan archivos al repositorio en esta entrega.

## 1. Punto de partida, variante y fuentes

### 1.1 Perfil y objetivos

Francés, *français*, lengua romance de la familia indoeuropea; escritura latina, dirección izquierda a derecha. La morfología flexiva verbal, el género y número de nombres y adjetivos, los determinantes, los pronombres clíticos, la estructura de cláusulas y la distancia entre grafía y pronunciación requieren fichas propias. El orden declarativo no marcado es sujeto–verbo–complemento, con posición preverbal frecuente de clíticos; no es regla absoluta para toda oración. La lengua hablada presenta reducciones y variantes de registro que no equivalen a faltas de ortografía. [R3–R10]

**Decisión F-01 (propuesta):** francés contemporáneo de referencia de Francia, con pronunciación general cuidada `fr-FR`, vocabulario de alcance amplio y francés hablado cotidiano. No identificar esa variedad con todo el espacio francófono ni exigir acento nativo. Introducir en recepción variantes documentadas de Canadá, Bélgica, Suiza y otras regiones según avance el corpus, sin estereotipos; p. ej., *septante*, *nonante*, contrastes vocálicos y uso contextual de *tu/vous*. Una ficha puede presentar más de una realización aceptada. Si una variante altera el texto, crea una expresión separada; si solo afecta pronunciación, documenta el contexto de lectura y la voz. No fingir que una única voz representa todos los acentos. [R7, R9]

Público: lector hispanohablante o anglófono, inicialmente sin conocimientos de francés ni terminología lingüística formal. Consulta libre, no curso de acceso secuencial. En cada bloque se añaden ejemplos que recuperan los conceptos anteriores; el lector puede ir directamente a una ficha. El objetivo pre-A1–C2 es una planificación, no una afirmación de cobertura exhaustiva de cada descriptor ni de horas para alcanzar el nivel.

| Dato de perfil | Valor propuesto |
|---|---|
| `id` / `tag` | `fr` / `fr` |
| `script` / `direction` | `Latn` / `ltr` |
| `voiceLocales` | `["fr-FR"]` inicialmente; variantes adicionales solo tras revisión y evidencia |
| `defaultReadingSystems` | `["ipa"]` (AFI; confirmar presentación efectiva con P05) |
| `availableLocales` | `["es", "en"]` |
| `status` | `draft` hasta cumplir compuertas de revisión e integración |
| `groupOrder` | solo grupos con introducción real ya entregada, subsecuencia del orden de §2 |

El francés ya emplea escritura latina: no inventar una romanización. AFI es una transcripción de sonidos, no transliteración. La ayuda fonética adaptada a cada locale se mantiene separada, y se omite si perjudica la distinción fonológica. Las traducciones no alteran el original.

### 1.2 Base efectiva del proyecto

Consulta directa el 2026-12-12, mediante lectura de archivos adjuntos y GitHub `adndvlp/IDiom`, rama `main`. Los identificadores de blob permiten localizar la base, sin afirmar que la rama quede congelada durante el trabajo paralelo:

| Fuente interna | Evidencia / destino |
|---|---|
| `guia-integracion-contenido.md` (adjunta) | Contrato v1 sobre commit `1889955`: árbol, frontmatter, localizaciones, validación por idioma. |
| `specs/idiom-sdd.md` | SDD maestro 0.2, blob `a2b94f5efb1a523189e62351886c9b29320acfbe`; D05–D20, consulta, revisión, derechos y ampliación. |
| `specs/curriculum/master-curriculum.md` | blob `d1a06f3ef9325091d9b7db5cd91d53155c224e40`; conservar núcleo y ampliar por idioma. |
| `content/curriculum/groups.json` | blob `93a265df460cbf05a275bdd19ff2ca0485da9325`; 19 grupos comunes. |
| `content/curriculum/concepts.json` | blob `1b952cfc06b1945a602a133936888b4fbc6f2e60`; exactamente 25 conceptos registrados; los demás temas del currículo maestro son orientaciones, no claves registradas. |
| `content/manifest.json` | blob `968d1a16bd706979698b4768cd2a3790fc494891`; `fr` segundo en prioridades tras `zh-hans`; no modificar. |
| `schemas/content-v1.schema.json` | blob `43604b487800b032e6e47f841abba4c4600aa088`; consultadas definiciones del perfil, ficha, concepto, mapeo, expresión, lectura, segmento, fuentes y estándares. |
| `specs/guides/guia-sdd-idiomas.md`, `specs/guides/contrato-de-entrega-v1.md` | Ocho secciones obligatorias y frontera de trabajo; prevalece sobre guías de lenguajes de programación. |
| `specs/adrs/0003-curriculo-comun-y-orden.md`, `specs/adrs/0011-registro-de-estandares.md` | Identidad y mapeo; cobertura por edición y habilidad, inventarios completos o denominador indeterminado. |
| `specs/core/platform-sdd.md`, `specs/core/dependency-policy.md`, `specs/implementation-plan.md`, `CONTRIBUTING.md` | Navegación, render, licencias, flujo P12 y compuertas de publicación. |
| `specs/verification/P06-audio.md`, `P10-estandares.md`, `P13-cierre.md` (en `specs/verification/`) | Evidencia histórica de infraestructura con fixtures; no acredita audio francés, cobertura oficial ni publicación. |
| `src/domain/reading/annotations.mts` | Categorías de anotación implementadas, blob `db7008cd3c0de1d8fd36dae737dc556509ae87e5`. |
| `content/locales/es/ui.json`, `content/locales/en/ui.json` | Etiqueta `language.fr.label` ya existe: Francés / French. Todos los grupos comunes tienen etiqueta en es; no se solicitan grupos nuevos. |
| `content/languages/fr/profile.json` | Consulta a `main` devuelve 404; no hay perfil francés localizado. Reconfirmar directorio y ramas del mantenedor antes de altas. |
| `Idioma esquema.zip` | Inspeccionados README y los 25 archivos de fichas (incluidos siete verbos vacíos); metadatos de Obsidian/macOS excluidos. |
| Guías AllDoc y ZIP DSA | Referencias de método y estructura; no importar sus contratos de práctica, datasets, runtimes ni nombres de programación. El ZIP DSA se inspeccionó por inventario, no se leyó como corpus lingüístico. |

### 1.3 Transformación íntegra de la semilla

El README del ZIP propone combinar unidades ya conocidas y aumentar complejidad, con consulta de pronunciación y glosas. Se conserva la intención de repetición acumulativa, no la analogía literal de que todas las lenguas poseen las mismas categorías. Los textos ingleses son ilustrativos: `Us` y `Them` no son los sujetos de primera y tercera persona plural; `Im` debe escribirse `I'm`. Las siete fichas de verbos sin texto no se consideran lecciones ni evidencia lingüística. La tabla §3 traza los 25 archivos de entrada. Persona se mantiene y se anticipa *une* cuando haga falta: *Je suis une personne* es un ejemplo gramatical, aunque poco informativo como presentación natural; usar también *Je suis une personne calme* después de adjetivos. En profesiones, mostrar después *Je suis médecin* y explicar el artículo según construcción.

### 1.4 Criterios lingüísticos y decisiones de investigación

- Grafía: alfabeto de 26 letras, diacríticos, ligaduras `œ`, `æ` cuando correspondan, apóstrofos, guiones y normas de espaciado. NFC, no borrar acentos (`a/à`, `ou/où`, `du/dû`). Admitir rectificaciones de 1990 documentadas, sin mezclar variantes arbitrariamente. La novena edición del diccionario académico finalizó en 2024; la décima se publica progresivamente: se fija la novena como referencia reproducible y se anotan diferencias comprobadas, no se presenta una nueva edición en curso como terminada. [R3, R4]
- Pronunciación: enseñar grafema frente a fonema, oposiciones /i y u/, /e ɛ/, /o ɔ/, /ø œ/, nasales /ɑ̃ ɛ̃ ɔ̃ œ̃/ y consonantes /ʁ ʃ ʒ ɲ/; incluir /ə/, /j ɥ w/, sonoridad. En muchas variedades de Francia /œ̃/ y /ɛ̃/ confluyen y /ɑ/ se aproxima a /a/; no fijar un recuento universal de fonemas ni declarar incorrecta la conservación de contrastes. Distinguir liaison, enchaînement, elisión y schwa; *les amis* frente a *les héros*, *avec elle*, *l’hôtel* frente a *le haricot*. [R4–R7, R9]
- Morfosintaxis: sujetos normalmente expresos, salvo imperativo y otros contextos autorizados. *On* exige tercera singular, aun con referente plural; *vous* singular de cortesía o plural. No existe pronombre personal neutro equiparable en todos sus usos a *it/eso*; distinguir *ce/c’*, *ça*, *il* impersonal y nombres con género. Artículos definidos, indefinidos, partitivos y contracciones son funciones diferentes aunque compartan superficie. Negación usual *ne… pas*, reducción de *ne* en habla informal, *de/d’* con indefinidos/partitivos bajo negación en contextos apropiados, no regla ciega ante *être* o contraste. [R4, R8]
- Verbos: separar *être* y *avoir* léxicos de auxiliares; *être* no es equivalente exclusivo de «ser», y *avoir* expresa edad. Primer grupo regular en `-er` (excepto *aller*); segundo grupo en `-ir` con patrón de *finir*, no todos los `-ir`; tercero heterogéneo. *Passé composé* e *imparfait* contrastan según perspectiva aspectual, no duración fija. Auxiliar *être* con grupos específicos y pronominales, no todos los verbos de movimiento. Concordancia de participio depende de auxiliar, posición/función del complemento y casos particulares. No presentar *conditionnel* como modo inequívoco en toda tradición: declarar que se enseña por función y forma; gramáticas actuales pueden incluirlo dentro de indicativo. [R3, R8]
- Pragmática: distinguir formalidad, cortesía y canal; *Salut* no sustituye a *Bonjour* en todos los contextos. *J’aime* puede expresar gusto sin reproducir la sintaxis de «me gusta». *Je voudrais* puede aparecer como fórmula antes de estudiar condicional. Falsos amigos: *actuellement* = actualmente / currently, no *actually*; *attendre* = esperar / wait for, no «atender». Evitar traducciones palabra por palabra cuando no equivalen al significado.

**Jerarquía de evidencia:** usos comprobados en diccionario y gramática institucional; estudios descriptivos de variación y corpus; descriptores MCER y documentación de examinador; materiales FLE para situaciones y progresión; intuición editorial como hipótesis que requiere revisión. No extraer masivamente definiciones, listas, transcripciones o audio. Cada bloque añadirá consultas por entrada y localizador concretos. La investigación inicial respalda el diseño, no acredita todavía cada forma de las 269 fichas proyectadas.

## 2. Árbol, identidad y dependencias

### 2.1 Convenciones

Los 19 grupos son los comunes existentes; no crear `groups.json` francés en esta fase. El orden de catálogo propuesto adelanta determinantes a adjetivos, números y frases a conectores: facilita *une personne*, *22 ans*, negación y preguntas antes de combinaciones más largas. Dentro de un bloque, una forma anticipada puede enseñarse como fórmula con explicación mínima, sin convertir el concepto futuro en prerrequisito artificial. Las dependencias son pedagógicas y se materializan por ID de ficha; nunca bloquean lectura.

Identidad pública `fr/<cardId>`; ID único en el idioma. Todas las introducciones tienen ID `<groupId>-overview`, título localizado **Definición / Definition**, `kind: overview`. Se propone conservar los 25 IDs de conceptos de la semilla como IDs de sus respectivas fichas (namespace distinto). Los nuevos IDs son propuestas, no entradas preexistentes. Los títulos visibles no llevan números; el catálogo conserva las introducciones y conceptos propios conforme al orden que realmente permita el compilador. El esquema `card` no tiene campo `order`: no inventarlo. El orden de grupo se expresa en `profile.groupOrder`; para fichas, registrar el orden de conceptos propios y comprobar cómo el generador presenta sus enlaces y las introducciones. Si el orden fino no puede reflejarse, escalar como solicitud al mantenedor, no cambiar el esquema.

Cada fila del inventario tiene título es/en, bloque B1–B6, nivel de introducción orientativo, tipo del contrato y dependencias directas. Para las filas distintas de introducción se añade automáticamente la dependencia del overview de su grupo (ya incluida en la columna generada). Un `—` significa sin dependencia. Los niveles no son etiquetas oficiales por ficha. Una ficha de tema puede reunir un conjunto pequeño de palabras y generar fichas `lexeme` separadas cuando el uso requiera búsqueda independiente o `lemmaId`; las futuras altas tendrán IDs explícitos y registro de cambios. Una ficha `paradigm` puede contener solo un conjunto coherente de formas, no todas las conjugaciones posibles.

**Intención:** la columna C marca la clave común exacta; E designa intención propia propuesta `fr/<grupo>/<ficha>` (registrar en `concepts.json` al producir la ficha, con `order`, `kind`, `intent`, dependencias de conceptos válidas). Las introducciones no necesitan nuevo concepto; `conceptIds: []` es admisible. Las dependencias de conceptos propios derivan de las fichas asociadas, omitiendo overviews sin concepto, usando referencias comunes o locales según esta columna. No redefinir las 25 claves comunes ni sus prerequisitos. Para no generar ciclos se comprobará el grafo combinado. Para `direct` no hace falta nota, pero los contrastes se explican en la ficha; mapeo `functional` lleva nota bilingüe. Las fuentes de referencia por grupo indican qué consultar, no revisión individual realizada.

### 2.2 Inventario por grupos

#### Hola Mundo / Hello World — `hello-world`

Orden de grupo: 1. 11 fichas. Fuentes de trabajo: R3, R4, R11, R12.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `hello-world-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `greet-and-ask-wellbeing` | Saludar y preguntar cómo está alguien / Greet and ask how someone is | B1 · A1 | `expression` | `hello-world-overview` | C: `hello-world/greet-and-ask-wellbeing` |
| `reply-wellbeing` | Responder y devolver el saludo / Reply and return the greeting | B1 · A1 | `expression` | `hello-world-overview`, `greet-and-ask-wellbeing` | C: `hello-world/reply-wellbeing` |
| `ask-name` | Preguntar el nombre / Ask someone's name | B1 · A1 | `expression` | `hello-world-overview`, `greet-and-ask-wellbeing` | C: `hello-world/ask-name` |
| `give-name` | Presentarse por su nombre / Introduce oneself by name | B1 · A1 | `expression` | `hello-world-overview`, `ask-name` | C: `hello-world/give-name` |
| `ask-age` | Preguntar la edad / Ask someone's age | B1 · A1 | `expression` | `hello-world-overview`, `ask-name` | C: `hello-world/ask-age` |
| `give-age` | Decir la edad / Give one's age | B1 · A1 | `expression` | `hello-world-overview`, `ask-age` | C: `hello-world/give-age` |
| `ask-residence` | Preguntar dónde vive alguien / Ask where someone lives | B1 · A1 | `expression` | `hello-world-overview`, `ask-name` | C: `hello-world/ask-residence` |
| `give-residence` | Decir dónde se vive / Say where one lives | B1 · A1 | `expression` | `hello-world-overview`, `ask-residence` | C: `hello-world/give-residence` |
| `farewells` | Despedidas y hasta pronto / Farewells | B1 · A1 | `expression` | `hello-world-overview`, `greet-and-ask-wellbeing` | E |
| `introduce-others` | Presentar a otra persona / Introduce someone else | B2 · A1 | `expression` | `hello-world-overview`, `give-name`, `be-identity` | E |

#### Escritura y pronunciación / Writing and pronunciation — `script-sounds`

Orden de grupo: 2. 24 fichas. Fuentes de trabajo: R4–R7, R9, R10.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `script-sounds-overview` | Definición / Definition | B1 · pre-A1 | `overview` | — | — |
| `alphabet` | Alfabeto y deletreo / Alphabet and spelling aloud | B1 · pre-A1 | `script` | `script-sounds-overview` | E |
| `accents-cedilla` | Acentos, diéresis y cedilla / Accents, diaeresis and cedilla | B1 · pre-A1 | `script` | `script-sounds-overview`, `alphabet` | E |
| `ipa-basics` | Lectura del AFI / Reading IPA | B1 · pre-A1 | `sound` | `script-sounds-overview`, `alphabet` | E |
| `vowels-i-u-ou` | i, u y ou: /i y u/ / i, u and ou | B1 · A1 | `sound` | `script-sounds-overview`, `ipa-basics` | E |
| `mid-vowels` | Vocales medias /e ɛ o ɔ ø œ/ / Mid vowels | B1 · A1 | `sound` | `script-sounds-overview`, `ipa-basics` | E |
| `nasal-vowels` | Vocales nasales y contrastes orales / Nasal and oral vowel contrasts | B1 · A1 | `sound` | `script-sounds-overview`, `ipa-basics` | E |
| `consonants` | Consonantes y sonoridad / Consonants and voicing | B1 · A1 | `sound` | `script-sounds-overview`, `ipa-basics` | E |
| `french-r` | La r francesa / French r | B1 · A1 | `sound` | `script-sounds-overview`, `consonants` | E |
| `grapheme-clusters` | Grafías ou, eau, ai, ch, gn, ill / Common spelling clusters | B1 · A1 | `script` | `script-sounds-overview`, `alphabet`, `consonants` | E |
| `silent-endings` | Letras finales y terminaciones mudas / Silent final letters and endings | B1 · A1 | `sound` | `script-sounds-overview`, `grapheme-clusters` | E |
| `elision` | Elisión y apóstrofo / Elision and apostrophe | B1 · A1 | `rule` | `script-sounds-overview`, `alphabet` | E |
| `h-muet-aspire` | H muda y h aspirada / Mute and aspirated h | B1 · A1 | `sound` | `script-sounds-overview`, `elision` | E |
| `liaison-required` | Liaison obligatoria / Required liaison | B1 · A1 | `sound` | `script-sounds-overview`, `h-muet-aspire`, `silent-endings` | E |
| `liaison-forbidden` | Liaison prohibida / Forbidden liaison | B2 · A1 | `sound` | `script-sounds-overview`, `liaison-required` | E |
| `enchainement` | Encadenamiento consonántico / Consonant linking | B2 · A1 | `sound` | `script-sounds-overview`, `liaison-required` | E |
| `rhythm-intonation` | Grupos rítmicos y entonación / Rhythm and intonation | B2 · A1 | `sound` | `script-sounds-overview`, `ipa-basics` | E |
| `schwa` | E caduca y schwa / Schwa and mute e | B2 · A2 | `sound` | `script-sounds-overview`, `mid-vowels` | E |
| `semivowels` | Semivocales /j ɥ w/ / Glides | B2 · A2 | `sound` | `script-sounds-overview`, `vowels-i-u-ou` | E |
| `punctuation-typography` | Puntuación, espacios y mayúsculas / Punctuation and typography | B2 · A1 | `script` | `script-sounds-overview`, `alphabet` | E |
| `spelling-homophones` | Homófonos y ortografía gramatical / Homophones and grammatical spelling | B3 · A2 | `script` | `script-sounds-overview`, `silent-endings`, `have` | E |
| `liaison-variable` | Liaison variable y registro / Variable liaison and register | B4 · B1 | `sound` | `script-sounds-overview`, `liaison-forbidden`, `rhythm-intonation` | E |
| `orthographic-variants` | Grafías tradicionales y rectificadas / Traditional and reformed spellings | B4 · B1 | `script` | `script-sounds-overview`, `punctuation-typography` | E |
| `regional-phonology` | Variación de la pronunciación francófona / Francophone pronunciation variation | B5 · B2 | `sound` | `script-sounds-overview`, `nasal-vowels`, `schwa`, `liaison-variable` | E |

#### Pronombres / Pronouns — `pronouns`

Orden de grupo: 3. 20 fichas. Fuentes de trabajo: R3, R8, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `pronouns-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `subject-pronouns` | Paradigma de pronombres sujeto / Subject pronoun paradigm | B1 · A1 | `paradigm` | `pronouns-overview` | E |
| `first-person-singular` | Je y j’ / Je and j’ | B1 · A1 | `lexeme` | `pronouns-overview`, `subject-pronouns`, `elision` | C: `pronouns/first-person-singular` |
| `second-person-singular` | Tu y vous de cortesía / Tu and polite vous | B1 · A1 | `lexeme` | `pronouns-overview`, `subject-pronouns` | C: `pronouns/second-person-singular` |
| `third-person-masculine` | Il / Il | B1 · A1 | `lexeme` | `pronouns-overview`, `subject-pronouns` | C: `pronouns/third-person-masculine` |
| `third-person-feminine` | Elle / Elle | B1 · A1 | `lexeme` | `pronouns-overview`, `subject-pronouns` | C: `pronouns/third-person-feminine` |
| `third-person-neuter` | Ce, c’, ça e il impersonal / Ce, c’, ça and impersonal il | B1 · A1 | `rule` | `pronouns-overview`, `third-person-masculine`, `elision` | C: `pronouns/third-person-neuter` |
| `first-person-plural` | Nous y on / Nous and on | B1 · A1 | `rule` | `pronouns-overview`, `subject-pronouns` | C: `pronouns/first-person-plural` |
| `second-person-plural` | Vous plural / Plural vous | B1 · A1 | `lexeme` | `pronouns-overview`, `subject-pronouns` | C: `pronouns/second-person-plural` |
| `third-person-plural` | Ils y elles / Ils and elles | B1 · A1 | `rule` | `pronouns-overview`, `subject-pronouns` | C: `pronouns/third-person-plural` |
| `stressed-pronouns` | Moi, toi, lui, elle, soi… / Stressed pronouns | B2 · A1 | `paradigm` | `pronouns-overview`, `subject-pronouns` | E |
| `object-direct` | Me, te, le, la, les / Direct object pronouns | B3 · A2 | `paradigm` | `pronouns-overview`, `direct-object` | E |
| `object-indirect` | Lui, leur y otros indirectos / Indirect object pronouns | B3 · A2 | `paradigm` | `pronouns-overview`, `indirect-object` | E |
| `reflexive-pronouns` | Me, te, se, nous, vous / Reflexive pronouns | B2 · A1 | `paradigm` | `pronouns-overview`, `subject-pronouns` | E |
| `pronoun-y` | Y locativo y complemento / Y as place or complement | B3 · A2 | `rule` | `pronouns-overview`, `prepositions-place`, `indirect-object` | E |
| `pronoun-en` | En partitivo y complemento de / En as quantity or de-complement | B3 · A2 | `rule` | `pronouns-overview`, `partitive`, `indirect-object` | E |
| `clitic-order` | Orden de clíticos y negación / Clitic order and negation | B4 · B1 | `rule` | `pronouns-overview`, `object-direct`, `object-indirect`, `pronoun-y`, `pronoun-en` | E |
| `possessive-pronouns` | Le mien, la tienne… / Possessive pronouns | B4 · B1 | `paradigm` | `pronouns-overview`, `possessives` | E |
| `demonstrative-pronouns` | Celui, celle, ceux, celles / Demonstrative pronouns | B4 · B1 | `paradigm` | `pronouns-overview`, `demonstratives` | E |
| `indefinite-pronouns` | Chacun, quelqu’un, personne, tout / Indefinite pronouns | B4 · B1 | `rule` | `pronouns-overview`, `quantifiers` | E |

#### Verbos / Verbs — `verbs`

Orden de grupo: 4. 21 fichas. Fuentes de trabajo: R3, R8, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `verbs-overview` | Definición / Definition | B1 · A1 | `overview` | `subject-pronouns` | — |
| `be-identity` | Être: identidad y conjugación / Être: identity and conjugation | B1 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | C: `verbs/be-identity` |
| `have` | Avoir / Avoir | B1 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | C: `verbs/have` |
| `do-make` | Faire / Faire | B1 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | C: `verbs/do-make` |
| `say` | Dire / Dire | B1 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | C: `verbs/say` |
| `like` | Aimer, aimer bien, adorer / Aimer, aimer bien, adorer | B1 · A1 | `lexeme` | `verbs-overview`, `subject-pronouns` | C: `verbs/like` |
| `go` | Aller / Aller | B1 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | C: `verbs/go` |
| `eat` | Manger / Manger | B1 · A1 | `lexeme` | `verbs-overview`, `subject-pronouns` | C: `verbs/eat` |
| `drink` | Boire / Boire | B1 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | C: `verbs/drink` |
| `regular-er` | Presente de verbos en -er / Regular -er present | B2 · A1 | `paradigm` | `verbs-overview`, `subject-pronouns` | E |
| `regular-ir` | Finir y segundo grupo / Finir and second group | B2 · A1 | `paradigm` | `verbs-overview`, `regular-er` | E |
| `re-irregular` | Vendre y modelos del tercer grupo / Vendre and third-group patterns | B2 · A1 | `paradigm` | `verbs-overview`, `regular-er` | E |
| `pronominal-verbs` | S’appeler, se lever y verbos pronominales / Pronominal verbs | B2 · A1 | `rule` | `verbs-overview`, `reflexive-pronouns`, `regular-er` | E |
| `verb-spelling` | Alternancias de radical y grafía / Stem and spelling alternations | B2 · A2 | `rule` | `verbs-overview`, `regular-er` | E |
| `modal-verbs` | Pouvoir, vouloir, devoir / Pouvoir, vouloir, devoir | B2 · A1 | `paradigm` | `verbs-overview`, `regular-er` | E |
| `movement-verbs` | Venir, partir, arriver, sortir / Movement verbs | B2 · A1 | `paradigm` | `verbs-overview`, `go` | E |
| `common-irregulars` | Prendre, mettre, voir, savoir, connaître / Common irregular verbs | B3 · A2 | `paradigm` | `verbs-overview`, `re-irregular` | E |
| `verb-complements` | Infinitivo con à, de o sin preposición / Infinitive complement patterns | B3 · A2 | `rule` | `verbs-overview`, `modal-verbs`, `prepositions-core` | E |
| `impersonal-verbs` | Il faut, il pleut, il y a / Impersonal constructions | B2 · A1 | `rule` | `verbs-overview`, `third-person-neuter`, `have` | E |
| `verb-valency` | Transitividad y cambios de régimen / Verb valency | B4 · B1 | `rule` | `verbs-overview`, `direct-object`, `indirect-object`, `verb-complements` | E |
| `causative-verbs` | Faire y laisser + infinitivo / Causative and permissive verbs | B5 · B2 | `rule` | `verbs-overview`, `verb-valency` | E |

#### Sustantivos / Nouns — `nouns`

Orden de grupo: 5. 10 fichas. Fuentes de trabajo: R3, R8.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `nouns-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `person` | Personne como sustantivo / Personne as a noun | B1 · A1 | `lexeme` | `nouns-overview`, `be-identity` | C: `nouns/person` |
| `noun-gender` | Género léxico y artículo / Lexical gender and article | B1 · A1 | `rule` | `nouns-overview`, `person` | E |
| `noun-plural` | Plural regular y marcas no pronunciadas / Regular plural and silent markers | B2 · A1 | `rule` | `nouns-overview`, `noun-gender` | E |
| `irregular-plurals` | Plurales en -aux, -eux, -oux / Irregular plurals | B3 · A2 | `rule` | `nouns-overview`, `noun-plural` | E |
| `people-occupations` | Nombres de personas y profesiones / People and occupations | B2 · A1 | `lexeme` | `nouns-overview`, `noun-gender` | E |
| `proper-nouns` | Nombres propios y topónimos / Proper nouns and place names | B2 · A1 | `rule` | `nouns-overview`, `noun-gender` | E |
| `count-mass-nouns` | Contables y no contables / Count and mass nouns | B2 · A1 | `rule` | `nouns-overview`, `noun-plural` | E |
| `compound-nouns` | Compuestos y plural / Compound nouns and plural | B4 · B1 | `rule` | `nouns-overview`, `irregular-plurals` | E |
| `nominalization` | Nominalización y familias léxicas / Nominalization and word families | B5 · B2 | `rule` | `nouns-overview`, `compound-nouns`, `verb-valency` | E |

#### Determinantes / Determiners — `determiners`

Orden de grupo: 6. 12 fichas. Fuentes de trabajo: R3, R8.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `determiners-overview` | Definición / Definition | B1 · A1 | `overview` | `noun-gender` | — |
| `indefinite-articles` | Un, une, des / Indefinite articles | B1 · A1 | `paradigm` | `determiners-overview`, `noun-gender` | E |
| `definite-articles` | Le, la, l’, les / Definite articles | B1 · A1 | `paradigm` | `determiners-overview`, `noun-gender`, `elision` | E |
| `article-omission` | Profesiones, usos sin artículo / Zero article and professions | B2 · A1 | `rule` | `determiners-overview`, `definite-articles`, `people-occupations` | E |
| `partitive` | Du, de la, de l’, des / Partitive articles | B2 · A1 | `paradigm` | `determiners-overview`, `count-mass-nouns`, `definite-articles` | E |
| `contracted-articles` | Au, aux, du, des / Contracted articles | B2 · A1 | `paradigm` | `determiners-overview`, `definite-articles` | E |
| `possessives` | Mon, ma, mes y demás posesivos / Possessive determiners | B2 · A1 | `paradigm` | `determiners-overview`, `noun-gender`, `subject-pronouns` | E |
| `demonstratives` | Ce, cet, cette, ces / Demonstrative determiners | B2 · A1 | `paradigm` | `determiners-overview`, `noun-gender`, `h-muet-aspire` | E |
| `interrogative-determiners` | Quel, quelle, quels, quelles / Interrogative determiners | B2 · A1 | `paradigm` | `determiners-overview`, `noun-gender` | E |
| `negative-de` | De y d’ tras negación / De and d’ after negation | B2 · A2 | `rule` | `determiners-overview`, `partitive`, `negation-basic` | E |
| `quantifiers` | Chaque, tout, plusieurs, quelques / Quantifying determiners | B3 · A2 | `rule` | `determiners-overview`, `noun-plural` | E |
| `article-before-adjective` | Des frente a de ante adjetivo / Des versus de before adjectives | B4 · B1 | `rule` | `determiners-overview`, `adjective-position`, `indefinite-articles` | E |

#### Adjetivos / Adjectives — `adjectives`

Orden de grupo: 7. 10 fichas. Fuentes de trabajo: R3, R8.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `adjectives-overview` | Definición / Definition | B2 · A1 | `overview` | `noun-gender` | — |
| `adjective-gender` | Femenino y formas irregulares / Feminine and irregular forms | B2 · A1 | `rule` | `adjectives-overview`, `noun-gender` | E |
| `adjective-number` | Concordancia en plural / Plural agreement | B2 · A1 | `rule` | `adjectives-overview`, `adjective-gender`, `noun-plural` | E |
| `adjective-position` | Posición antes o después del nombre / Adjective placement | B2 · A1 | `rule` | `adjectives-overview`, `adjective-gender` | E |
| `colors` | Colores y concordancia / Colours and agreement | B2 · A1 | `lexeme` | `adjectives-overview`, `adjective-number` | E |
| `size-quality` | Tamaño, edad y cualidades / Size, age and qualities | B2 · A1 | `lexeme` | `adjectives-overview`, `adjective-position` | E |
| `adjective-predicate` | Adjetivo como atributo de être / Predicative adjectives | B2 · A1 | `rule` | `adjectives-overview`, `adjective-gender`, `be-identity` | E |
| `comparison` | Plus, moins, aussi… que / Adjective comparison | B3 · A2 | `rule` | `adjectives-overview`, `adjective-position` | E |
| `superlative` | Superlativo relativo y meilleur / Superlatives and meilleur | B3 · A2 | `rule` | `adjectives-overview`, `comparison`, `definite-articles` | E |
| `adjective-meaning-position` | Cambio de sentido por posición / Meaning and adjective position | B4 · B1 | `rule` | `adjectives-overview`, `adjective-position` | E |

#### Adverbios / Adverbs — `adverbs`

Orden de grupo: 8. 10 fichas. Fuentes de trabajo: R3, R8.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `adverbs-overview` | Definición / Definition | B2 · A1 | `overview` | `regular-er` | — |
| `frequency` | Toujours, souvent, parfois, jamais / Frequency adverbs | B2 · A1 | `lexeme` | `adverbs-overview`, `regular-er` | E |
| `time-adverbs` | Aujourd’hui, demain, hier, déjà / Time adverbs | B2 · A1 | `lexeme` | `adverbs-overview`, `regular-er` | E |
| `place-adverbs` | Ici, là, ailleurs / Place adverbs | B2 · A1 | `lexeme` | `adverbs-overview`, `regular-er` | E |
| `manner-adverbs` | Bien, mal y -ment / Manner and -ment | B2 · A1 | `rule` | `adverbs-overview`, `adjective-gender` | E |
| `intensity-adverbs` | Très, trop, assez, peu / Degree adverbs | B2 · A1 | `rule` | `adverbs-overview`, `adjective-predicate` | E |
| `adverb-placement` | Posición en tiempos simples y compuestos / Adverb placement | B3 · A2 | `rule` | `adverbs-overview`, `passe-compose`, `frequency` | E |
| `adverb-comparison` | Mieux, moins bien, le mieux / Adverb comparison | B3 · A2 | `rule` | `adverbs-overview`, `manner-adverbs`, `comparison` | E |
| `modal-adverbs` | Peut-être, sans doute, probablement / Modal adverbs | B4 · B1 | `rule` | `adverbs-overview`, `manner-adverbs` | E |
| `stance-adverbs` | Certes, pourtant, vraisemblablement / Stance and discourse adverbs | B5 · B2 | `rule` | `adverbs-overview`, `modal-adverbs` | E |

#### Preposiciones / Prepositions — `adpositions`

Orden de grupo: 9. 8 fichas. Fuentes de trabajo: R3, R8.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `adpositions-overview` | Definición / Definition | B2 · A1 | `overview` | `noun-gender` | — |
| `prepositions-core` | À y de: relaciones básicas / À and de | B2 · A1 | `rule` | `adpositions-overview`, `contracted-articles` | E |
| `prepositions-place` | Dans, sur, sous, devant, derrière / Place prepositions | B2 · A1 | `rule` | `adpositions-overview`, `definite-articles` | E |
| `geographical-prepositions` | À, en, au, aux, de y países / Places and countries | B2 · A1 | `rule` | `adpositions-overview`, `prepositions-core`, `proper-nouns` | E |
| `movement-prepositions` | Vers, chez, jusqu’à, depuis / Movement and destination | B2 · A1 | `rule` | `adpositions-overview`, `prepositions-place` | E |
| `prepositions-time` | À, en, dans, pendant, depuis / Time prepositions | B3 · A2 | `rule` | `adpositions-overview`, `time-adverbs` | E |
| `means-company` | Avec, sans, par, en / Means and company | B2 · A1 | `rule` | `adpositions-overview`, `prepositions-core` | E |
| `complex-prepositions` | À cause de, grâce à, malgré / Complex prepositions | B4 · B1 | `rule` | `adpositions-overview`, `prepositions-core` | E |

#### Números y cantidad / Numbers and quantity — `numbers-quantity`

Orden de grupo: 10. 12 fichas. Fuentes de trabajo: R3, R9, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `numbers-quantity-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `numbers-0-20` | Números de 0 a 20 / Numbers 0 to 20 | B1 · A1 | `lexeme` | `numbers-quantity-overview` | E |
| `numbers-21-69` | Decenas hasta 69 / Numbers 21 to 69 | B1 · A1 | `rule` | `numbers-quantity-overview`, `numbers-0-20` | E |
| `numbers-70-99` | Soixante-dix, quatre-vingts y variantes / Numbers 70 to 99 | B1 · A1 | `rule` | `numbers-quantity-overview`, `numbers-21-69` | E |
| `hundreds-thousands` | Centenas, miles y millones / Hundreds, thousands, millions | B2 · A1 | `rule` | `numbers-quantity-overview`, `numbers-70-99` | E |
| `ordinals` | Premier, deuxième… / Ordinal numbers | B2 · A1 | `rule` | `numbers-quantity-overview`, `numbers-21-69` | E |
| `age-numbers` | Edad, teléfono y datos personales / Age and personal numbers | B1 · A1 | `expression` | `numbers-quantity-overview`, `numbers-21-69`, `give-age`, `have` | E |
| `clock-time` | Hora y horarios / Telling time | B2 · A1 | `expression` | `numbers-quantity-overview`, `numbers-70-99` | E |
| `dates-calendar` | Fechas y calendario / Dates and calendar | B2 · A1 | `expression` | `numbers-quantity-overview`, `ordinals` | E |
| `price-money` | Precios, euros y otras monedas / Prices and currencies | B2 · A1 | `expression` | `numbers-quantity-overview`, `hundreds-thousands` | E |
| `quantity-units` | Cantidad, medidas y de / Quantities and measures | B3 · A2 | `rule` | `numbers-quantity-overview`, `partitive`, `hundreds-thousands` | E |
| `fractions-percentages` | Fracciones, decimales y porcentajes / Fractions, decimals and percentages | B4 · B1 | `rule` | `numbers-quantity-overview`, `quantity-units` | E |

#### Estructura de oraciones / Sentence structure — `sentences`

Orden de grupo: 11. 9 fichas. Fuentes de trabajo: R3, R8, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `sentences-overview` | Definición / Definition | B1 · A1 | `overview` | `subject-pronouns` | — |
| `basic-svo` | Sujeto, verbo y complemento / Subject, verb and complement | B1 · A1 | `rule` | `sentences-overview`, `be-identity`, `person` | E |
| `subject-obligation` | Sujeto explícito e imperativo / Overt subjects and imperatives | B2 · A1 | `rule` | `sentences-overview`, `basic-svo` | E |
| `nominal-predicate` | C’est frente a il est / C’est versus il est | B2 · A1 | `rule` | `sentences-overview`, `be-identity`, `third-person-neuter`, `article-omission` | E |
| `existence-location` | Il y a, être y localización / Existence and location | B2 · A1 | `rule` | `sentences-overview`, `impersonal-verbs`, `prepositions-place` | E |
| `direct-object` | Complemento directo (COD/CD) / Direct object | B2 · A1 | `rule` | `sentences-overview`, `basic-svo`, `regular-er` | E |
| `indirect-object` | Complemento indirecto (COI/CI) / Indirect object | B2 · A2 | `rule` | `sentences-overview`, `direct-object`, `prepositions-core` | E |
| `agreement-subject-verb` | Concordancia sujeto-verbo / Subject-verb agreement | B2 · A1 | `rule` | `sentences-overview`, `basic-svo`, `regular-er` | E |
| `sentence-expansion` | Expansión de la oración / Sentence expansion | B2 · A1 | `rule` | `sentences-overview`, `adjective-position`, `prepositions-place`, `direct-object` | E |

#### Negación e interrogación / Negation and questions — `polarity-questions`

Orden de grupo: 12. 10 fichas. Fuentes de trabajo: R4, R8, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `polarity-questions-overview` | Definición / Definition | B2 · A1 | `overview` | `basic-svo` | — |
| `negation-basic` | Ne… pas y negación oral / Ne… pas and spoken negation | B2 · A1 | `rule` | `polarity-questions-overview`, `basic-svo`, `elision` | E |
| `yes-no-questions` | Entonación, est-ce que e inversión / Yes-no question patterns | B2 · A1 | `rule` | `polarity-questions-overview`, `basic-svo` | E |
| `question-words` | Qui, que, quoi, où, quand, comment / Question words | B2 · A1 | `rule` | `polarity-questions-overview`, `yes-no-questions` | E |
| `why-how-much` | Pourquoi, combien y quel / Why, how much and which | B2 · A1 | `rule` | `polarity-questions-overview`, `question-words`, `interrogative-determiners` | E |
| `answers-oui-non-si` | Oui, non y si / Oui, non and si | B2 · A1 | `expression` | `polarity-questions-overview`, `negation-basic`, `yes-no-questions` | E |
| `negation-extended` | Ne… plus, jamais, rien, personne / Extended negation | B3 · A2 | `rule` | `polarity-questions-overview`, `negation-basic` | E |
| `restriction-ne-que` | Ne… que / Restriction with ne… que | B4 · B1 | `rule` | `polarity-questions-overview`, `negation-extended` | E |
| `inversion-complex` | Inversión compleja y -t- eufónica / Complex inversion and linking t | B4 · B1 | `rule` | `polarity-questions-overview`, `yes-no-questions` | E |
| `indirect-questions` | Preguntas indirectas / Indirect questions | B4 · B1 | `rule` | `polarity-questions-overview`, `question-words`, `reported-speech` | E |

#### Conectores / Connectors — `conjunctions`

Orden de grupo: 13. 8 fichas. Fuentes de trabajo: R3, R8, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `conjunctions-overview` | Definición / Definition | B2 · A1 | `overview` | `basic-svo` | — |
| `coordination` | Et, ou, mais, donc, ni / Coordination | B2 · A1 | `rule` | `conjunctions-overview`, `basic-svo` | E |
| `cause` | Parce que, car, puisque / Cause and explanation | B2 · A2 | `rule` | `conjunctions-overview`, `coordination` | E |
| `sequence-connectors` | Puis, ensuite, enfin / Sequencing | B2 · A1 | `rule` | `conjunctions-overview`, `coordination` | E |
| `time-subordination` | Quand, lorsque, pendant que / Time clauses | B3 · A2 | `rule` | `conjunctions-overview`, `sequence-connectors` | E |
| `purpose-result` | Pour que, afin que, si bien que / Purpose and result | B4 · B1 | `rule` | `conjunctions-overview`, `subjunctive-present`, `cause` | E |
| `concession` | Bien que, même si, quoique / Concession | B5 · B2 | `rule` | `conjunctions-overview`, `purpose-result`, `subjunctive-present` | E |
| `argument-connectors` | En revanche, néanmoins, par conséquent / Argumentative connectors | B5 · B2 | `rule` | `conjunctions-overview`, `concession` | E |

#### Interjecciones y cortesía / Interjections and politeness — `interjections`

Orden de grupo: 14. 5 fichas. Fuentes de trabajo: R3, R9, R12.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `interjections-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `thanks-please` | Merci, s’il vous plaît y de rien / Thanks and please | B1 · A1 | `expression` | `interjections-overview`, `greet-and-ask-wellbeing` | E |
| `apologies` | Pardon, excusez-moi, désolé / Apologies | B1 · A1 | `expression` | `interjections-overview`, `greet-and-ask-wellbeing` | E |
| `reactions` | Ah, oh, tiens, bof / Reactions | B3 · A2 | `expression` | `interjections-overview`, `thanks-please` | E |
| `turn-taking` | Alors, eh bien, bon, d’accord / Turn-taking markers | B4 · B1 | `expression` | `interjections-overview`, `reactions` | E |

#### Tiempo, aspecto y modo / Tense, aspect and mood — `tense-aspect-mood`

Orden de grupo: 15. 24 fichas. Fuentes de trabajo: R3, R8, R11.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `tense-aspect-mood-overview` | Definición / Definition | B2 · A1 | `overview` | `regular-er` | — |
| `present-uses` | Presente: hábitos y actualidad / Present time and habits | B2 · A1 | `rule` | `tense-aspect-mood-overview`, `regular-er` | E |
| `near-future` | Aller + infinitivo / Near future | B2 · A1 | `rule` | `tense-aspect-mood-overview`, `go`, `regular-er` | E |
| `recent-past` | Venir de + infinitivo / Recent past | B3 · A2 | `rule` | `tense-aspect-mood-overview`, `movement-verbs`, `prepositions-core` | E |
| `progressive` | Être en train de / Ongoing action | B3 · A2 | `rule` | `tense-aspect-mood-overview`, `be-identity`, `prepositions-core` | E |
| `imperative` | Imperativo afirmativo y negativo / Imperative | B2 · A1 | `paradigm` | `tense-aspect-mood-overview`, `regular-er`, `negation-basic` | E |
| `passe-compose` | Passé composé con avoir / Passé composé with avoir | B3 · A2 | `paradigm` | `tense-aspect-mood-overview`, `have`, `regular-er` | E |
| `passe-compose-etre` | Passé composé con être / Passé composé with être | B3 · A2 | `paradigm` | `tense-aspect-mood-overview`, `passe-compose`, `be-identity`, `movement-verbs` | E |
| `imparfait` | Imparfait: hábito y trasfondo / Imparfait | B3 · A2 | `paradigm` | `tense-aspect-mood-overview`, `present-uses` | E |
| `past-contrast` | Passé composé frente a imparfait / Past tense contrast | B3 · A2 | `rule` | `tense-aspect-mood-overview`, `passe-compose`, `imparfait` | E |
| `future-simple` | Futur simple / Simple future | B3 · A2 | `paradigm` | `tense-aspect-mood-overview`, `near-future`, `regular-er` | E |
| `conditional-politeness` | Je voudrais, pourriez-vous… / Polite conditional | B3 · A2 | `expression` | `tense-aspect-mood-overview`, `modal-verbs`, `yes-no-questions` | E |
| `conditional-present` | Conditionnel présent: hipótesis y distancia / Present conditional | B4 · B1 | `paradigm` | `tense-aspect-mood-overview`, `future-simple`, `imparfait` | E |
| `plus-que-parfait` | Plus-que-parfait / Pluperfect | B4 · B1 | `paradigm` | `tense-aspect-mood-overview`, `imparfait`, `passe-compose` | E |
| `subjunctive-present` | Subjonctif présent y desencadenantes / Present subjunctive | B4 · B1 | `paradigm` | `tense-aspect-mood-overview`, `modal-verbs`, `present-uses` | E |
| `infinitive-participles` | Infinitivo y participios / Infinitive and participles | B4 · B1 | `rule` | `tense-aspect-mood-overview`, `passe-compose`, `verb-complements` | E |
| `gerund` | Gérondif y participe présent / Gerund and present participle | B4 · B1 | `rule` | `tense-aspect-mood-overview`, `infinitive-participles` | E |
| `past-participle-agreement` | Concordancia con avoir y COD antepuesto / Past participle agreement with avoir | B4 · B1 | `rule` | `tense-aspect-mood-overview`, `passe-compose`, `object-direct` | E |
| `reflexive-past` | Pasado pronominal y concordancia / Pronominal past agreement | B4 · B1 | `rule` | `tense-aspect-mood-overview`, `passe-compose-etre`, `pronominal-verbs`, `object-direct` | E |
| `future-perfect` | Futur antérieur / Future perfect | B5 · B2 | `paradigm` | `tense-aspect-mood-overview`, `future-simple`, `passe-compose` | E |
| `conditional-past` | Conditionnel passé / Past conditional | B5 · B2 | `paradigm` | `tense-aspect-mood-overview`, `conditional-present`, `plus-que-parfait` | E |
| `subjunctive-past` | Subjonctif passé / Past subjunctive | B5 · B2 | `paradigm` | `tense-aspect-mood-overview`, `subjunctive-present`, `passe-compose` | E |
| `passe-simple` | Passé simple en textos narrativos / Passé simple in narrative | B5 · B2 | `paradigm` | `tense-aspect-mood-overview`, `past-contrast` | E |
| `literary-tenses` | Passé antérieur y subjuntivos literarios / Literary tenses | B6 · C1 | `rule` | `tense-aspect-mood-overview`, `passe-simple`, `subjunctive-past` | E |

#### Vocabulario temático / Thematic vocabulary — `thematic-vocabulary`

Orden de grupo: 16. 24 fichas. Fuentes de trabajo: R3, R9, R11, R12.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `thematic-vocabulary-overview` | Definición / Definition | B2 · A1 | `overview` | `noun-gender` | — |
| `family` | Familia y relaciones / Family and relationships | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `possessives` | E |
| `food-drinks` | Comidas y bebidas / Food and drink | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `eat`, `drink`, `partitive` | E |
| `home` | Casa y muebles / Home and furniture | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `prepositions-place` | E |
| `city-transport` | Ciudad y transporte / City and transport | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `movement-prepositions` | E |
| `work-study` | Trabajo y estudios / Work and studies | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `people-occupations` | E |
| `weather-seasons` | Clima y estaciones / Weather and seasons | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `impersonal-verbs` | E |
| `routine-leisure` | Rutina y ocio / Routine and leisure | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `pronominal-verbs`, `frequency` | E |
| `clothes-shopping` | Ropa, tamaños y compras / Clothes and shopping | B2 · A1 | `lexeme` | `thematic-vocabulary-overview`, `colors`, `price-money` | E |
| `body-health` | Cuerpo y salud / Body and health | B3 · A2 | `lexeme` | `thematic-vocabulary-overview`, `possessives` | E |
| `travel-accommodation` | Viajes y alojamiento / Travel and accommodation | B3 · A2 | `lexeme` | `thematic-vocabulary-overview`, `city-transport` | E |
| `services-admin` | Servicios y trámites / Services and administration | B3 · A2 | `lexeme` | `thematic-vocabulary-overview`, `work-study` | E |
| `technology-media` | Tecnología y medios / Technology and media | B3 · A2 | `lexeme` | `thematic-vocabulary-overview`, `work-study` | E |
| `feelings-opinions` | Sentimientos y opiniones / Feelings and opinions | B3 · A2 | `lexeme` | `thematic-vocabulary-overview`, `adjective-predicate` | E |
| `education-employment` | Educación y empleo / Education and employment | B4 · B1 | `lexeme` | `thematic-vocabulary-overview`, `work-study` | E |
| `society-environment` | Sociedad y medio ambiente / Society and environment | B4 · B1 | `lexeme` | `thematic-vocabulary-overview`, `feelings-opinions` | E |
| `culture-arts` | Cultura y artes / Culture and arts | B4 · B1 | `lexeme` | `thematic-vocabulary-overview`, `feelings-opinions` | E |
| `economy-business` | Economía, empresa y finanzas cotidianas / Economy and business | B5 · B2 | `lexeme` | `thematic-vocabulary-overview`, `education-employment` | E |
| `science-technology` | Ciencia y tecnología / Science and technology | B5 · B2 | `lexeme` | `thematic-vocabulary-overview`, `technology-media` | E |
| `institutions-public-debate` | Instituciones y debate público / Institutions and public debate | B5 · B2 | `lexeme` | `thematic-vocabulary-overview`, `society-environment` | E |
| `abstract-lexicon` | Léxico abstracto y matices / Abstract vocabulary and nuance | B6 · C1 | `lexeme` | `thematic-vocabulary-overview`, `nominalization`, `feelings-opinions` | E |
| `idioms-collocations` | Colocaciones y expresiones idiomáticas / Collocations and idioms | B6 · C1 | `expression` | `thematic-vocabulary-overview`, `abstract-lexicon` | E |
| `false-friends` | Falsos amigos ES/EN–FR / False friends ES/EN–FR | B3 · A2 | `lexeme` | `thematic-vocabulary-overview`, `work-study` | E |
| `francophone-lexicon` | Variantes léxicas francófonas / Francophone lexical variation | B5 · B2 | `lexeme` | `thematic-vocabulary-overview`, `regional-phonology`, `food-drinks` | E |

#### Expresiones cotidianas / Everyday expressions — `daily-expressions`

Orden de grupo: 17. 17 fichas. Fuentes de trabajo: R9, R11, R12.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `daily-expressions-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `repair-communication` | No entiendo, repita y deletree / Ask for repetition or spelling | B1 · A1 | `expression` | `daily-expressions-overview`, `greet-and-ask-wellbeing`, `alphabet` | E |
| `request-help` | Pedir ayuda y permiso / Ask for help and permission | B2 · A1 | `expression` | `daily-expressions-overview`, `modal-verbs`, `thanks-please` | E |
| `ordering-food` | Pedir comida y bebida / Order food and drink | B2 · A1 | `expression` | `daily-expressions-overview`, `food-drinks`, `thanks-please` | E |
| `asking-directions` | Pedir y dar direcciones / Ask for and give directions | B2 · A1 | `expression` | `daily-expressions-overview`, `city-transport`, `imperative` | E |
| `shopping` | Comprar y preguntar el precio / Shop and ask prices | B2 · A1 | `expression` | `daily-expressions-overview`, `clothes-shopping`, `why-how-much` | E |
| `scheduling` | Concertar citas y horarios / Arrange times and appointments | B2 · A1 | `expression` | `daily-expressions-overview`, `clock-time`, `dates-calendar` | E |
| `preferences-invitations` | Preferencias, invitaciones y respuestas / Preferences and invitations | B2 · A1 | `expression` | `daily-expressions-overview`, `like`, `near-future` | E |
| `health-request` | Describir síntomas y pedir atención / Describe symptoms and seek care | B3 · A2 | `expression` | `daily-expressions-overview`, `body-health`, `have` | E |
| `travel-problems` | Resolver problemas de viaje / Handle travel problems | B3 · A2 | `expression` | `daily-expressions-overview`, `travel-accommodation`, `passe-compose` | E |
| `message-email` | Mensajes y correos breves / Short messages and emails | B3 · A2 | `expression` | `daily-expressions-overview`, `scheduling`, `past-contrast` | E |
| `complaints` | Reclamaciones y soluciones / Complaints and solutions | B4 · B1 | `expression` | `daily-expressions-overview`, `conditional-present`, `travel-problems` | E |
| `opinion-discussion` | Opinar y justificar / Give and justify opinions | B4 · B1 | `expression` | `daily-expressions-overview`, `cause`, `feelings-opinions` | E |
| `formal-correspondence` | Correspondencia formal / Formal correspondence | B5 · B2 | `expression` | `daily-expressions-overview`, `message-email`, `complaints` | E |
| `negotiation` | Negociar, conceder y discrepar / Negotiate, concede and disagree | B5 · B2 | `expression` | `daily-expressions-overview`, `argument-connectors`, `opinion-discussion` | E |
| `mediation-paraphrase` | Reformular y explicar a terceros / Paraphrase and mediate | B5 · B2 | `expression` | `daily-expressions-overview`, `reported-speech`, `opinion-discussion` | E |
| `register-shift` | Adaptar registro a interlocutor y género / Adapt register and genre | B6 · C1 | `rule` | `daily-expressions-overview`, `formal-correspondence`, `negotiation` | E |

#### Conversaciones y textos / Conversations and texts — `dialogues`

Orden de grupo: 18. 16 fichas. Fuentes de trabajo: R9, R11–R13.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `dialogues-overview` | Definición / Definition | B1 · A1 | `overview` | — | — |
| `intro-dialogue` | Primer encuentro / First meeting | B1 · A1 | `dialogue` | `dialogues-overview`, `greet-and-ask-wellbeing`, `reply-wellbeing`, `ask-name`, `give-name`, `ask-age`, `give-age`, `ask-residence`, `give-residence` | E |
| `cafe-dialogue` | En el café / At the café | B2 · A1 | `dialogue` | `dialogues-overview`, `ordering-food`, `price-money` | E |
| `station-dialogue` | En la estación / At the station | B2 · A1 | `dialogue` | `dialogues-overview`, `asking-directions`, `clock-time` | E |
| `routine-dialogue` | Planes y rutina / Plans and routine | B2 · A1 | `dialogue` | `dialogues-overview`, `preferences-invitations`, `routine-leisure` | E |
| `hotel-dialogue` | Reserva y problema de alojamiento / Hotel booking and problem | B3 · A2 | `dialogue` | `dialogues-overview`, `travel-problems`, `conditional-politeness` | E |
| `health-dialogue` | Consulta y farmacia / Health consultation and pharmacy | B3 · A2 | `dialogue` | `dialogues-overview`, `health-request` | E |
| `past-story` | Contar un fin de semana / Narrate a weekend | B3 · A2 | `dialogue` | `dialogues-overview`, `past-contrast`, `sequence-connectors` | E |
| `work-dialogue` | Entrevista y reunión de trabajo / Job interview and meeting | B4 · B1 | `dialogue` | `dialogues-overview`, `education-employment`, `conditional-present` | E |
| `news-summary` | Noticia y resumen / News and summary | B4 · B1 | `dialogue` | `dialogues-overview`, `reported-speech`, `technology-media` | E |
| `debate-dialogue` | Debate con argumentos y concesiones / Debate with arguments and concessions | B5 · B2 | `dialogue` | `dialogues-overview`, `negotiation`, `concession` | E |
| `formal-report` | Informe comparativo y recomendación / Comparative report and recommendation | B5 · B2 | `dialogue` | `dialogues-overview`, `formal-correspondence`, `argument-connectors` | E |
| `source-synthesis` | Síntesis de fuentes y mediación / Source synthesis and mediation | B6 · C1 | `dialogue` | `dialogues-overview`, `mediation-paraphrase`, `register-shift` | E |
| `literary-reading` | Lectura literaria e interpretación / Literary reading and interpretation | B6 · C1 | `dialogue` | `dialogues-overview`, `literary-tenses`, `abstract-lexicon` | E |
| `complex-debate` | Debate complejo e implicaturas / Complex debate and implicatures | B6 · C2 | `dialogue` | `dialogues-overview`, `implicit-meaning`, `source-synthesis` | E |
| `multi-genre-rewrite` | Reescritura multigénero y precisión / Multi-genre rewriting and precision | B6 · C2 | `dialogue` | `dialogues-overview`, `register-shift`, `complex-debate` | E |

#### Construcciones avanzadas / Advanced constructions — `advanced-constructions`

Orden de grupo: 19. 18 fichas. Fuentes de trabajo: R3, R8, R11–R13.

| ID | Título es / en | Bloque · nivel | Tipo | Prerrequisitos | Intención |
|---|---|---|---|---|---|
| `advanced-constructions-overview` | Definición / Definition | B3 · A2 | `overview` | `basic-svo` | — |
| `relative-simple` | Qui, que, où / Basic relative clauses | B3 · A2 | `rule` | `advanced-constructions-overview`, `direct-object`, `question-words` | E |
| `relative-dont` | Dont y ce dont / Dont and ce dont | B4 · B1 | `rule` | `advanced-constructions-overview`, `relative-simple`, `indirect-object` | E |
| `relative-compound` | Lequel, auquel, duquel / Compound relative pronouns | B4 · B1 | `rule` | `advanced-constructions-overview`, `relative-dont`, `contracted-articles` | E |
| `condition-real` | Si + presente y consecuencia / Real conditions | B3 · A2 | `rule` | `advanced-constructions-overview`, `future-simple`, `near-future` | E |
| `condition-hypothetical` | Si + imparfait y conditionnel / Hypothetical conditions | B4 · B1 | `rule` | `advanced-constructions-overview`, `condition-real`, `conditional-present` | E |
| `reported-speech` | Discurso directo e indirecto / Reported speech | B4 · B1 | `rule` | `advanced-constructions-overview`, `past-contrast`, `coordination` | E |
| `passive-voice` | Voz pasiva y agente / Passive voice | B4 · B1 | `rule` | `advanced-constructions-overview`, `passe-compose-etre`, `direct-object` | E |
| `focus-clefts` | C’est… qui/que, ce qui… / Clefts and focus | B4 · B1 | `rule` | `advanced-constructions-overview`, `relative-simple`, `nominal-predicate` | E |
| `condition-counterfactual` | Si + plus-que-parfait y condicional pasado / Counterfactual conditions | B5 · B2 | `rule` | `advanced-constructions-overview`, `condition-hypothetical`, `conditional-past` | E |
| `reported-sequence` | Concordancia de tiempos y deixis / Sequence of tenses and deixis | B5 · B2 | `rule` | `advanced-constructions-overview`, `reported-speech`, `plus-que-parfait` | E |
| `subjunctive-indicative` | Indicativo o subjuntivo según sentido / Mood contrasts | B5 · B2 | `rule` | `advanced-constructions-overview`, `subjunctive-present`, `concession` | E |
| `ne-expletive` | Ne expletivo y registro / Expletive ne and register | B6 · C1 | `rule` | `advanced-constructions-overview`, `subjunctive-indicative`, `negation-extended` | E |
| `participle-special-cases` | Casos especiales del participio pasado / Special past participle cases | B5 · B2 | `rule` | `advanced-constructions-overview`, `past-participle-agreement`, `reflexive-past` | E |
| `nominal-style` | Estilo nominal y densidad informativa / Nominal style and information density | B6 · C1 | `rule` | `advanced-constructions-overview`, `nominalization`, `formal-report` | E |
| `cohesion-reference` | Anáfora, catáfora y cohesión / Reference and cohesion | B5 · B2 | `rule` | `advanced-constructions-overview`, `relative-compound`, `clitic-order` | E |
| `implicit-meaning` | Implicaturas, ironía y atenuación / Implicature, irony and mitigation | B6 · C2 | `rule` | `advanced-constructions-overview`, `stance-adverbs`, `register-shift` | E |
| `rhetorical-structures` | Retórica, énfasis y matización / Rhetoric, emphasis and nuance | B6 · C2 | `rule` | `advanced-constructions-overview`, `implicit-meaning`, `nominal-style` | E |

### 2.3 Recuento y secuencia ejecutable de edición

| Bloque | Fichas nuevas | Acumuladas |
|---|---:|---:|
| B1 | 63 | 63 |
| B2 | 91 | 154 |
| B3 | 41 | 195 |
| B4 | 38 | 233 |
| B5 | 24 | 257 |
| B6 | 12 | 269 |
| Total | 269 | 269 |

Desglose: 19 introducciones, 250 fichas de contenido; 25 fichas asociadas al núcleo y 225 extensiones propuestas. Las dependencias se pueden ordenar topológicamente. Para paquetes pequeños, dentro de cada bloque se usa la siguiente secuencia concreta; cada subentrega añade sus fichas a las anteriores y conserva el árbol íntegro. Esta secuencia es editorial, no navegación obligatoria.

- **B1.1 (21 fichas):** `hello-world-overview`, `greet-and-ask-wellbeing`, `reply-wellbeing`, `ask-name`, `give-name`, `ask-age`, `give-age`, `ask-residence`, `give-residence`, `farewells`, `script-sounds-overview`, `alphabet`, `accents-cedilla`, `ipa-basics`, `vowels-i-u-ou`, `mid-vowels`, `nasal-vowels`, `consonants`, `french-r`, `grapheme-clusters`, `silent-endings`.
- **B1.2 (21 fichas):** `elision`, `h-muet-aspire`, `liaison-required`, `pronouns-overview`, `subject-pronouns`, `first-person-singular`, `second-person-singular`, `third-person-masculine`, `third-person-feminine`, `third-person-neuter`, `first-person-plural`, `second-person-plural`, `third-person-plural`, `verbs-overview`, `be-identity`, `have`, `do-make`, `say`, `like`, `go`, `eat`.
- **B1.3 (21 fichas):** `drink`, `nouns-overview`, `person`, `noun-gender`, `determiners-overview`, `indefinite-articles`, `definite-articles`, `numbers-quantity-overview`, `numbers-0-20`, `numbers-21-69`, `numbers-70-99`, `age-numbers`, `sentences-overview`, `basic-svo`, `interjections-overview`, `thanks-please`, `apologies`, `daily-expressions-overview`, `repair-communication`, `dialogues-overview`, `intro-dialogue`.
- **B2.1 (18 fichas):** `introduce-others`, `liaison-forbidden`, `enchainement`, `rhythm-intonation`, `schwa`, `semivowels`, `punctuation-typography`, `stressed-pronouns`, `reflexive-pronouns`, `regular-er`, `regular-ir`, `re-irregular`, `pronominal-verbs`, `verb-spelling`, `modal-verbs`, `movement-verbs`, `impersonal-verbs`, `noun-plural`.
- **B2.2 (18 fichas):** `people-occupations`, `proper-nouns`, `count-mass-nouns`, `article-omission`, `partitive`, `contracted-articles`, `possessives`, `demonstratives`, `interrogative-determiners`, `adjectives-overview`, `adjective-gender`, `adjective-number`, `adjective-position`, `colors`, `size-quality`, `adjective-predicate`, `adverbs-overview`, `frequency`.
- **B2.3 (18 fichas):** `time-adverbs`, `place-adverbs`, `manner-adverbs`, `intensity-adverbs`, `adpositions-overview`, `prepositions-core`, `prepositions-place`, `geographical-prepositions`, `movement-prepositions`, `means-company`, `hundreds-thousands`, `ordinals`, `clock-time`, `dates-calendar`, `price-money`, `subject-obligation`, `nominal-predicate`, `existence-location`.
- **B2.4 (18 fichas):** `direct-object`, `indirect-object`, `agreement-subject-verb`, `sentence-expansion`, `polarity-questions-overview`, `negation-basic`, `negative-de`, `yes-no-questions`, `question-words`, `why-how-much`, `answers-oui-non-si`, `conjunctions-overview`, `coordination`, `cause`, `sequence-connectors`, `tense-aspect-mood-overview`, `present-uses`, `near-future`.
- **B2.5 (19 fichas):** `imperative`, `thematic-vocabulary-overview`, `family`, `food-drinks`, `home`, `city-transport`, `work-study`, `weather-seasons`, `routine-leisure`, `clothes-shopping`, `request-help`, `ordering-food`, `asking-directions`, `shopping`, `scheduling`, `preferences-invitations`, `cafe-dialogue`, `station-dialogue`, `routine-dialogue`.
- **B3.1 (20 fichas):** `spelling-homophones`, `object-direct`, `object-indirect`, `pronoun-y`, `pronoun-en`, `common-irregulars`, `verb-complements`, `irregular-plurals`, `quantifiers`, `comparison`, `superlative`, `adverb-comparison`, `prepositions-time`, `quantity-units`, `negation-extended`, `time-subordination`, `reactions`, `recent-past`, `progressive`, `passe-compose`.
- **B3.2 (21 fichas):** `adverb-placement`, `passe-compose-etre`, `imparfait`, `past-contrast`, `future-simple`, `conditional-politeness`, `body-health`, `travel-accommodation`, `services-admin`, `technology-media`, `feelings-opinions`, `false-friends`, `health-request`, `travel-problems`, `message-email`, `hotel-dialogue`, `health-dialogue`, `past-story`, `advanced-constructions-overview`, `relative-simple`, `condition-real`.
- **B4.1 (19 fichas):** `liaison-variable`, `orthographic-variants`, `clitic-order`, `possessive-pronouns`, `demonstrative-pronouns`, `indefinite-pronouns`, `verb-valency`, `compound-nouns`, `article-before-adjective`, `adjective-meaning-position`, `modal-adverbs`, `complex-prepositions`, `fractions-percentages`, `restriction-ne-que`, `inversion-complex`, `turn-taking`, `conditional-present`, `plus-que-parfait`, `subjunctive-present`.
- **B4.2 (19 fichas):** `purpose-result`, `infinitive-participles`, `gerund`, `past-participle-agreement`, `reflexive-past`, `education-employment`, `society-environment`, `culture-arts`, `complaints`, `opinion-discussion`, `work-dialogue`, `relative-dont`, `relative-compound`, `condition-hypothetical`, `reported-speech`, `indirect-questions`, `news-summary`, `passive-voice`, `focus-clefts`.
- **B5.1 (12 fichas):** `regional-phonology`, `causative-verbs`, `nominalization`, `stance-adverbs`, `concession`, `argument-connectors`, `future-perfect`, `conditional-past`, `subjunctive-past`, `passe-simple`, `economy-business`, `science-technology`.
- **B5.2 (12 fichas):** `institutions-public-debate`, `francophone-lexicon`, `formal-correspondence`, `negotiation`, `mediation-paraphrase`, `debate-dialogue`, `formal-report`, `condition-counterfactual`, `reported-sequence`, `subjunctive-indicative`, `participle-special-cases`, `cohesion-reference`.
- **B6.1 (12 fichas):** `literary-tenses`, `abstract-lexicon`, `idioms-collocations`, `register-shift`, `source-synthesis`, `literary-reading`, `ne-expletive`, `nominal-style`, `implicit-meaning`, `complex-debate`, `multi-genre-rewrite`, `rhetorical-structures`.

## 3. Mapeo completo de las 25 intenciones comunes

Las claves que siguen son las del registro vigente, no nombres aproximados. Para cada fila, la ficha es `fr/<ID>` y su `conceptIds` contendrá la clave de la primera columna. Se materializará el mapeo solo cuando exista la ficha; no cargar `mappings.json` con referencias a futuras fichas. Los ejemplos son originales de diseño y se revisarán antes de publicar. El término *direct* se refiere a la intención compartida, no a identidad de traducción palabra por palabra.

| Concepto común | Ficha ID | Relación | Realización y contraste es/en |
|---|---|---|---|
| `hello-world/greet-and-ask-wellbeing` | `greet-and-ask-wellbeing` | direct | *Bonjour, comment allez-vous ?* / *Salut, ça va ?*; distinguir tratamiento. |
| `hello-world/reply-wellbeing` | `reply-wellbeing` | direct | *Ça va bien, merci. Et vous ?*; no asumir pronombre de objeto equivalente. |
| `hello-world/ask-name` | `ask-name` | direct | *Comment vous appelez-vous ?* / *Tu t’appelles comment ?*; verbo pronominal. |
| `hello-world/give-name` | `give-name` | direct | *Je m’appelle André.*; natural «Me llamo…» / «My name is…». |
| `hello-world/ask-age` | `ask-age` | direct | *Quel âge avez-vous ?*; edad con *avoir*. |
| `hello-world/give-age` | `give-age` | direct | *J’ai vingt-deux ans.*; «Tengo 22 años» / «I’m 22 years old». |
| `hello-world/ask-residence` | `ask-residence` | direct | *Où habitez-vous ?* / *Tu habites où ?*. |
| `hello-world/give-residence` | `give-residence` | direct | *J’habite au Mexique.*; *à Mexico* para la ciudad. |
| `pronouns/first-person-singular` | `first-person-singular` | direct | *je/j’* sujeto; *moi/me* son formas de otras funciones. |
| `pronouns/second-person-singular` | `second-person-singular` | direct | *tu*, *vous* cortés; concordancia formal con 2PL. |
| `pronouns/third-person-masculine` | `third-person-masculine` | direct | *il*; puede referir a un nombre masculino no humano. |
| `pronouns/third-person-feminine` | `third-person-feminine` | direct | *elle*; también para nombres femeninos no humanos. |
| `pronouns/third-person-neuter` | `third-person-neuter` | functional | *ce/c’*, *ça*, *il* impersonal; sin paradigma personal neutro análogo a *it*. |
| `pronouns/first-person-plural` | `first-person-plural` | functional | *nous* y *on* con referente inclusivo, pero concordancia verbal de *on* en 3SG. |
| `pronouns/second-person-plural` | `second-person-plural` | direct | *vous*; distinguir plural de singular cortés mediante contexto. |
| `pronouns/third-person-plural` | `third-person-plural` | direct | *ils/elles* sujetos; no *eux/les* como sujetos clíticos. |
| `verbs/be-identity` | `be-identity` | direct | *être*: *je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont*. No confundir identidad, estado y existencia. |
| `verbs/have` | `have` | direct | *avoir*: *j’ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont*. Posesión, edad y auxiliar según contexto. |
| `verbs/do-make` | `do-make` | direct | *faire*: *je fais, tu fais, il fait, nous faisons, vous faites, ils font*. No cubrir todos los sentidos de do/make. |
| `verbs/say` | `say` | direct | *dire*: *je dis, tu dis, il dit, nous disons, vous dites, ils disent*. *Dire à* y complementos después. |
| `verbs/like` | `like` | functional | *J’aime le thé.* sujeto experimentante; *aimer bien*, *plaire à* (ampliación, no calco). |
| `verbs/go` | `go` | direct | *aller*: *je vais, tu vas, il va, nous allons, vous allez, ils vont*. Destino, salud y futuro próximo en contextos distintos. |
| `verbs/eat` | `eat` | direct | *manger*: *je mange, nous mangeons*; explicar grafía y partitivo en B2. |
| `verbs/drink` | `drink` | direct | *boire*: *je bois, tu bois, il boit, nous buvons, vous buvez, ils boivent*. |
| `nouns/person` | `person` | direct | *une personne* (género femenino léxico, independientemente del sexo del referente). Distinguir pronombre negativo posterior. |

Para las tres relaciones `functional`, usar `noteKey` = `fr.pronouns.neuter`, `fr.pronouns.first-plural`, `fr.verbs.like`. Textos propuestos en `locales/es/mapping-notes.json` y `locales/en/mapping-notes.json` (al integrar las fichas):

| Clave | es | en |
|---|---|---|
| `fr.pronouns.neuter` | No hay un pronombre personal neutro único; la construcción determina si corresponde ce, ça, il impersonal u otra forma. | No single neuter personal pronoun covers all uses of English it; the construction determines whether ce, ça, impersonal il or another form is appropriate. |
| `fr.pronouns.first-plural` | Nous es primera persona plural; on puede tener ese referente, pero el verbo va en tercera singular. | Nous is first-person plural; on can refer to we, but takes a third-person singular verb. |
| `fr.verbs.like` | Aimer normalmente construye el experimentante como sujeto; no copia la sintaxis española de gustar. Plaire sigue otro patrón. | Aimer typically makes the experiencer the subject; it does not reproduce Spanish gustar syntax. Plaire follows a different pattern. |

Las 25 intenciones quedan con destino, incluidas las siete vacías. No se declara `not-applicable` en la semilla francesa: la tercera persona neutra dispone de equivalentes funcionales. Los temas comunes futuros que carecen de concepto registrado quedan como extensiones locales o propuesta transversal, nunca como claves comunes inventadas. Ejemplo de registro (al materializar B1): `{"conceptId":"pronouns/third-person-neuter","relation":"functional","cardIds":["third-person-neuter"],"noteKey":"fr.pronouns.neuter"}`. Para `direct`, omitir `noteKey`. Si una ampliación local cambia de namespace en el futuro, conservar identidad de fichas y migrar solo con decisión del mantenedor.

## 4. Contrato editorial, anotaciones y muestras

### 4.1 Archivos, estilo y granularidad

Cada subentrega contiene el SDD actualizado por separado, el árbol resultante completo de `content/languages/fr/`, resumen de altas/modificaciones/traslados/retiros y evidencia fuera del árbol. No insertar `README`, inventario de planificación, anexos o fuentes generadas dentro del directorio del idioma. No duplicar originales por locale. Estructura:

```text
specs/languages/fr/fr-sdd.md
content/languages/fr/
  profile.json
  concepts.json                     # extensiones incorporadas
  mappings.json                     # mapeos existentes, no futuros
  sources.json
  groups/<grupo>/<ficha>.md          # frontmatter únicamente
  expressions/<id>.json
  examples/<id>.json
  locales/es/cards/<id>.md
  locales/es/expressions/<id>.json
  locales/es/examples/<id>.json      # si hay título/explicación
  locales/es/mapping-notes.json      # si hay notas
  locales/en/…                      # estructura equivalente
  audio.json, media/<archivo>        # únicamente si hay audio real
```

No crear `publication.json` de mandarín para francés, ni `exercises.json` o `standards.json` hasta encargo específico. Los estándares quedan descritos en este SDD. Los originales usan claves del contrato, sin `level`, `block`, `order`, `romanization` ni `translations` inventados en la ficha. `profile.groupOrder` activa un grupo solo junto a una introducción activa. Para un concepto propio, usar `id`, `groupId`, `prerequisites`, `order`, `kind`, `intent` y, si necesario, `aliases`; no reutilizar una clave común como local con significado distinto. `mappings.json` usa las cuatro relaciones autorizadas y notas obligatorias salvo `direct`. No enviar ni editar `content/manifest.json`, `content/curriculum/`, `content/locales/`, `schemas/`, `src/` ni `src/generated/`.

Cada definición localizada: 1–3 frases directas que explican cuándo usar la forma; una regla recuperable y una nota solo si resuelve una diferencia. `## Definición`/`## Definition`, `## Para recordar`/`## Remember`, `## Nota`/`## Note` son encabezados exactos; títulos y términos de búsqueda en frontmatter. Por defecto 1–3 ejemplos cortos por ficha, más si contrasta reglas o formas; paradigmas completos para el alcance declarado, dos o más turnos en diálogos. Para una regla productiva, mínimo un ejemplo normal y uno contrastivo si una confusión habitual cambia significado. Los ejemplos incorrectos solo en nota contrastiva claramente marcada, no como forma practicable o reproducible por audio. Incluir género/número de sustantivos, transitividad y régimen de verbos, forma y registro, plurales irregulares y pronunciación. En grupos temáticos, una ficha representa una familia de alta utilidad; subdividir por intención y uso, no generar listas infinitas. Como meta editorial revisable (no listas oficiales): B1 100–200 unidades léxicas y expresiones distintas, B2 unas 400–700 acumuladas, B3 900–1500, B4 1800–3000, B5 3000–4500 y B6 ampliar según corpus y necesidades. Contar lemas/sentidos únicos por separado de formas y expresiones; no igualar número de palabras a nivel MCER. Una cifra objetivo no es prueba de cobertura, y los rangos pueden ajustarse por bloque. Las fichas de léxico podrán subdividirse sin romper identidades existentes.

### 4.2 Convenciones de representación

| Capa | Decisión editorial | Ejemplo |
|---|---|---|
| Original `text` | Francés estándar escrito, NFC; apóstrofo tipográfico U+2019; espaciado francés de forma consistente, preferir espacio estrecho inseparable U+202F antes de `; ? !` y espacio inseparable U+00A0 antes de `:` según convención editorial de Francia. No reescribir citas o variantes autorizadas. | `J’ai vingt-deux ans.` |
| `segments` | Concatenación exacta; espacios y signos como segmentos independientes. Contracciones y elisiones se explican sin insertar grafías ausentes; `J’` (pronoun), `ai` (verb) pueden separarse sin espacio. `vingt-deux` se mantiene como numeral unitario salvo análisis interno necesario. | `J’` + `ai` + espacio + `vingt-deux` + espacio + `ans` + `.` |
| `readings` | `system: ipa`, valor entre `/…/` para transcripción fonémica amplia; `[ … ]` solo para realización fonética explícita. Una lectura de frase completa permite liaison y ritmo; `segmentIds` solo si la correspondencia es fiel. No juntar lecturas incompatibles en una sola cadena. | `/ʒe vɛ̃døzɑ̃/` (lectura ligada de la frase) |
| `learnerReadings` | Texto y nota localizada optativos; no forzar aproximación española/inglesa de /y/, /ʁ/, nasales o schwa. Describir gesto articulatorio; conservar AFI aparte. No usar esta ayuda para TTS. | ES: para /y/, lengua de «i» y labios de «u»; EN: say “ee” while rounding the lips. |
| `glosses` | `meaning`, `function`, `implicit`; cubrir segmentos relevantes, no glosar espacios ni puntuación; glosas multipalabra cuando no hay 1:1; `segmentIds: []` exclusivamente para significado implícito real. | `J’ai` = «yo tengo» / «I have»; `ans` = años / years; natural EN usa «old». |
| `naturalTranslation` | Traducción idiomática independiente, en es neutro comprensible en México, en inglés internacional; variantes regionales en nota. No copiar glosa. | «Tengo veintidós años» / «I’m twenty-two years old». |
| `pos` | Categorías existentes: noun, proper-noun, pronoun, verb, auxiliary, adjective, adverb, determiner, article, adposition, conjunction, numeral, particle, interjection, unknown. No añadir colores. | *ai* es `verb` en edad y `auxiliary` en *j’ai mangé*. |
| `features` | Diccionario de textos: usar claves editoriales consistentes como `gender`, `number`, `person`, `tense`, `mood`, `role`, `verbForm`; valores ASCII (`feminine`, `singular`, `1`, `present`, `indicative`, `subject`, `finite`). No prometer traducción UI de estos valores; explicar el análisis en notas es/en. | `{"person":"1","number":"singular","tense":"present"}` |
| `lemmaId` | Solo ficha `lexeme` existente y sentido correspondiente; no referir a paradigma ni concepto. Omitir si todavía no hay ficha léxica. | `personne` → `person`. |

Para contracción `au` usar un segmento `article` o `other` en función analítica justificada; preferencia editorial: `kind: word`, `pos: adposition`, `features: {"contraction":"a-le"}`, glosa de la unidad «a + el» / «to + the». Para `du` partitivo, `pos: article`; no duplicar segmento por dos categorías. Para `ne… pas`, segmentos no contiguos en glosa `function`. Para *personne* como pronombre negativo no aplicar `lemmaId: person` del nombre. Los pronombres sujeto no se eliminan de las glosas aunque se omitan de la traducción natural española. En *il pleut*, `il` glosa de función impersonal, no «él» referencial. En *vous* marcar persona gramatical 2 y plural morfológico; indicar referente singular formal cuando proceda. En *on*, concordancia verbal singular y referente en nota. No asignar género femenino a hablante por *une personne*.

Búsqueda: texto original con apóstrofo y acentos, título y alias es/en, términos `être/etre`, `j’ai/j'ai`, *est-ce que*, `passé composé/passe compose`, glosas; conservar formas exactas y permitir búsqueda aproximada sin que *a/à* se conviertan en respuesta ortográfica equivalente. Los enlaces entre fichas son `card:fr/<id>`, no rutas manuales. Rutas en raíz: `/apuntes/fr/nouns/person/`, `/en/apuntes/fr/nouns/person/`; en Pages prefijo `/IDiom/`. El render, selector y motor contextual son de Codex. Las traducciones editoriales no dependen de P08 ni de un servicio externo.

### 4.3 Muestras de contrato: léxico, paradigma y conversación

Los siguientes registros son ejemplos de diseño completos **para los archivos mostrados**, no una entrega del directorio completo: usan los IDs de planificación y referencian las introducciones y fichas que existirán en B1. No crear archivos vacíos para completar referencias. Estado `draft`, revisión 1, sin revisión humana ni audio; se usan fuentes de consulta y redacción propia. Se muestran las rutas relativas a `content/languages/fr/`. Los ejemplos y textos localizados de ejemplo son originales. No se deben incorporar aislados sin completar las dependencias y ejecutar el validador.

**`sources.json`**

```json
[
  {
    "id": "academy-personne",
    "title": "Dictionnaire de l’Académie française — personne",
    "checkedAt": "2026-12-12",
    "scope": "Género y uso nominal.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://www.dictionnaire-academie.fr/article/A9P1711",
    "edition": "9e édition (2024)"
  },
  {
    "id": "oqlf-indefinite",
    "title": "OQLF — déterminant indéfini",
    "checkedAt": "2026-12-12",
    "scope": "Formas un, une, des.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26559619/determinant-indefini",
    "edition": "GDT, página viva"
  },
  {
    "id": "academy-bonjour",
    "title": "Dictionnaire de l’Académie française — bonjour",
    "checkedAt": "2026-12-12",
    "scope": "Uso como saludo.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://dictionnaire-academie.fr/article/A9B1554",
    "edition": "9e édition (2024)"
  },
  {
    "id": "academy-aller",
    "title": "Dictionnaire de l’Académie française — aller",
    "checkedAt": "2026-12-12",
    "scope": "Conjugación y fórmulas de bienestar.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://www.dictionnaire-academie.fr/article/A9A1226",
    "edition": "9e édition (2024)"
  },
  {
    "id": "academy-ca",
    "title": "Dictionnaire de l’Académie française — ça",
    "checkedAt": "2026-12-12",
    "scope": "Pronombre y fórmulas coloquiales.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://www.dictionnaire-academie.fr/article/A9C0002",
    "edition": "9e édition (2024)"
  },
  {
    "id": "fei-a1",
    "title": "France Éducation international — DELF A1",
    "checkedAt": "2026-12-12",
    "scope": "Intenciones de presentación e interacción inicial.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a1?langue=en",
    "edition": "Página viva"
  },
  {
    "id": "oqlf-vowels",
    "title": "OQLF — les traits articulatoires des voyelles",
    "checkedAt": "2026-12-12",
    "scope": "Distinciones de vocales orales y nasales; notación de referencia, no audio.",
    "evidence": "Consulta de entrada o página indexada; paráfrasis y ejemplos propios, sin redistribución del texto ni audio.",
    "url": "https://vitrinelinguistique.oqlf.gouv.qc.ca/22133/la-prononciation/notions-de-base-en-phonetique/les-traits-articulatoires-des-voyelles",
    "edition": "BDL, página viva"
  }
]
```

#### Muestra A — sustantivo y oración acumulativa

**`groups/nouns/person.md`**

```markdown
---
id: person
languageId: fr
groupId: nouns
kind: lexeme
status: draft
conceptIds: [nouns/person]
prerequisites: [nouns-overview, be-identity]
expressionIds: [personne-noun]
exampleIds: [person-identity-example]
sourceIds: [academy-personne, oqlf-indefinite]
revision: 1
---

```

**`locales/es/cards/person.md`**

```markdown
---
cardId: person
locale: es
title: Personne como sustantivo
status: draft
sourceRevision: 1
searchTerms: [persona, personne, une personne, género]
---
## Definición

Personne designa a una persona. Como sustantivo, es femenino aunque el referente sea un hombre.

## Para recordar

Aprende el nombre junto con une: une personne.

## Nota

Une se anticipa aquí como artículo indefinido; se desarrolla en la ficha de artículos. Personne como pronombre negativo es otro uso.
```

**`locales/en/cards/person.md`**

```markdown
---
cardId: person
locale: en
title: Personne as a noun
status: draft
sourceRevision: 1
searchTerms: [person, personne, une personne, gender]
---
## Definition

Personne denotes a person. As a noun it is grammatically feminine even when it refers to a man.

## Remember

Learn the noun with une: une personne.

## Note

Une is introduced here as a chunk; indefinite articles are explained separately. The negative pronoun personne is a different use.
```

**`expressions/personne-noun.json`**

```json
{
  "id": "personne-noun",
  "languageId": "fr",
  "text": "personne",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/pɛʁsɔn/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "personne",
      "kind": "word",
      "pos": "noun",
      "features": {
        "gender": "feminine",
        "number": "singular"
      },
      "lemmaId": "person"
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "academy-personne"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/personne-noun.json`**

```json
{
  "expressionId": "personne-noun",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "persona",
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

**`locales/en/expressions/personne-noun.json`**

```json
{
  "expressionId": "personne-noun",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "person",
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

**`expressions/je-suis-une-personne.json`**

```json
{
  "id": "je-suis-une-personne",
  "languageId": "fr",
  "text": "Je suis une personne.",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/ʒə sɥi yn pɛʁsɔn/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "Je",
      "kind": "word",
      "pos": "pronoun",
      "features": {
        "person": "1",
        "number": "singular",
        "role": "subject"
      },
      "lemmaId": "first-person-singular"
    },
    {
      "id": "s2",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s3",
      "text": "suis",
      "kind": "word",
      "pos": "verb",
      "features": {
        "person": "1",
        "number": "singular",
        "tense": "present",
        "mood": "indicative"
      }
    },
    {
      "id": "s4",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s5",
      "text": "une",
      "kind": "word",
      "pos": "article",
      "features": {
        "gender": "feminine",
        "number": "singular"
      }
    },
    {
      "id": "s6",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s7",
      "text": "personne",
      "kind": "word",
      "pos": "noun",
      "features": {
        "gender": "feminine",
        "number": "singular"
      },
      "lemmaId": "person"
    },
    {
      "id": "s8",
      "text": ".",
      "kind": "punctuation"
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "academy-personne",
    "oqlf-indefinite"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/je-suis-une-personne.json`**

```json
{
  "expressionId": "je-suis-une-personne",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Soy una persona.",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "yo",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s3"
      ],
      "text": "soy",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s5"
      ],
      "text": "una",
      "kind": "function"
    },
    {
      "segmentIds": [
        "s7"
      ],
      "text": "persona",
      "kind": "meaning"
    }
  ],
  "learnerReadings": [
    {
      "text": "Para une, pronuncia /y/ con la lengua de i y los labios redondeados.",
      "segmentIds": [
        "s5"
      ]
    }
  ]
}
```

**`locales/en/expressions/je-suis-une-personne.json`**

```json
{
  "expressionId": "je-suis-une-personne",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "I am a person.",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "I",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s3"
      ],
      "text": "am",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s5"
      ],
      "text": "a",
      "kind": "function"
    },
    {
      "segmentIds": [
        "s7"
      ],
      "text": "person",
      "kind": "meaning"
    }
  ],
  "learnerReadings": [
    {
      "text": "For une, hold the tongue position of “ee” and round the lips.",
      "segmentIds": [
        "s5"
      ]
    }
  ]
}
```

**`examples/person-identity-example.json`**

```json
{
  "id": "person-identity-example",
  "expressionIds": [
    "je-suis-une-personne"
  ],
  "prerequisiteIds": [
    "be-identity",
    "first-person-singular"
  ],
  "sourceIds": [
    "academy-personne",
    "oqlf-indefinite"
  ],
  "revision": 1
}
```

**`locales/es/examples/person-identity-example.json`**

```json
{
  "exampleId": "person-identity-example",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "title": "Combinar pronombre, verbo y nombre",
  "explanation": "Une anticipa el artículo; no cambia según la identidad de quien habla."
}
```

**`locales/en/examples/person-identity-example.json`**

```json
{
  "exampleId": "person-identity-example",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "title": "Combine a pronoun, verb and noun",
  "explanation": "Une previews the article; it does not change with the speaker’s identity."
}
```

#### Muestra B — paradigma de artículos indefinidos

**`groups/determiners/indefinite-articles.md`**

```markdown
---
id: indefinite-articles
languageId: fr
groupId: determiners
kind: paradigm
status: draft
conceptIds: [fr/determiners/indefinite-articles]
prerequisites: [determiners-overview, noun-gender]
expressionIds: [article-un, article-une, article-des]
exampleIds: [person-identity-example]
sourceIds: [oqlf-indefinite, oqlf-vowels]
revision: 1
paradigm:
  columnIds: [singular, plural]
  rows:
  - id: masculine
    cells: [article-un, article-des]
  - id: feminine
    cells: [article-une, article-des]
---

```

**`locales/es/cards/indefinite-articles.md`**

```markdown
---
cardId: indefinite-articles
locale: es
title: Un, une, des
status: draft
sourceRevision: 1
searchTerms: [artículos indefinidos, un, une, des]
paradigm:
  caption: Artículos indefinidos
  rowHeading: Género
  columns: {singular: Singular, plural: Plural}
  rows: {masculine: Masculino, feminine: Femenino}
---
## Definición

El artículo indefinido introduce un nombre sin identificarlo como conocido. Un es masculino singular, une femenino singular y des plural.

## Para recordar

Aprende un o une con cada nombre; des sirve para ambos géneros.

## Nota

La pronunciación de un puede coincidir con in en muchas variedades de Francia; no es una falta.
```

**`locales/en/cards/indefinite-articles.md`**

```markdown
---
cardId: indefinite-articles
locale: en
title: Un, une, des
status: draft
sourceRevision: 1
searchTerms: [indefinite articles, un, une, des]
paradigm:
  caption: Indefinite articles
  rowHeading: Gender
  columns: {singular: Singular, plural: Plural}
  rows: {masculine: Masculine, feminine: Feminine}
---
## Definition

An indefinite article introduces a noun without identifying its referent as already known. Un is masculine singular, une feminine singular and des plural.

## Remember

Learn un or une with each noun; des is shared by both genders.

## Note

The pronunciation of un may merge with in in many French varieties; this is not an error.
```

**`expressions/article-un.json`**

```json
{
  "id": "article-un",
  "languageId": "fr",
  "text": "un",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/œ̃/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "un",
      "kind": "word",
      "pos": "article",
      "features": {
        "number": "singular",
        "gender": "masculine"
      }
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "oqlf-indefinite",
    "oqlf-vowels"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/article-un.json`**

```json
{
  "expressionId": "article-un",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "un",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "un",
      "kind": "function"
    }
  ]
}
```

**`locales/en/expressions/article-un.json`**

```json
{
  "expressionId": "article-un",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "a",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "a",
      "kind": "function"
    }
  ]
}
```

**`expressions/article-une.json`**

```json
{
  "id": "article-une",
  "languageId": "fr",
  "text": "une",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/yn/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "une",
      "kind": "word",
      "pos": "article",
      "features": {
        "number": "singular",
        "gender": "feminine"
      }
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "oqlf-indefinite",
    "oqlf-vowels"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/article-une.json`**

```json
{
  "expressionId": "article-une",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "una",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "una",
      "kind": "function"
    }
  ]
}
```

**`locales/en/expressions/article-une.json`**

```json
{
  "expressionId": "article-une",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "a",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "a",
      "kind": "function"
    }
  ]
}
```

**`expressions/article-des.json`**

```json
{
  "id": "article-des",
  "languageId": "fr",
  "text": "des",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/de/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "des",
      "kind": "word",
      "pos": "article",
      "features": {
        "number": "plural"
      }
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "oqlf-indefinite",
    "oqlf-vowels"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/article-des.json`**

```json
{
  "expressionId": "article-des",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "unos/unas",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "unos/unas",
      "kind": "function"
    }
  ]
}
```

**`locales/en/expressions/article-des.json`**

```json
{
  "expressionId": "article-des",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "some",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "some",
      "kind": "function"
    }
  ]
}
```

Nota editorial del paradigma: se reutiliza un ID en dos celdas del plural. La misma forma oral puede corresponder a artículos con funciones distintas; el `des` de este registro es indefinido. Se ampliarán los ejemplos con nombre masculino y plural, y liaison cuando corresponda.

#### Muestra C — conversación breve

**`groups/dialogues/intro-dialogue.md`**

```markdown
---
id: intro-dialogue
languageId: fr
groupId: dialogues
kind: dialogue
status: draft
conceptIds: [fr/dialogues/intro-dialogue]
prerequisites: [dialogues-overview, greet-and-ask-wellbeing, reply-wellbeing, ask-name, give-name, ask-age, give-age, ask-residence,
  give-residence]
expressionIds: [bonjour-ca-va, ca-va-bien-merci]
exampleIds: [greeting-dialogue-example]
sourceIds: [academy-bonjour, academy-aller, academy-ca, fei-a1]
revision: 1
---

```

**`locales/es/cards/intro-dialogue.md`**

```markdown
---
cardId: intro-dialogue
locale: es
title: Primer encuentro
status: draft
sourceRevision: 1
searchTerms: [saludo, conversación, ça va, bonjour]
---
## Definición

En un encuentro cotidiano puedes saludar y preguntar por el bienestar. La respuesta breve confirma cómo estás y agradece.

## Para recordar

Bonjour abre la conversación; ça va es una fórmula habitual de la lengua hablada.

## Nota

Esta muestra solo contiene el intercambio de saludo. La ficha de B1 ampliará nombre, edad y residencia con los ocho conceptos del ZIP.
```

**`locales/en/cards/intro-dialogue.md`**

```markdown
---
cardId: intro-dialogue
locale: en
title: First meeting
status: draft
sourceRevision: 1
searchTerms: [greeting, conversation, ça va, bonjour]
---
## Definition

In an everyday encounter, you can greet someone and ask how they are. A short reply answers and expresses thanks.

## Remember

Bonjour opens the conversation; ça va is common in speech.

## Note

This sample covers only the greeting exchange. The B1 delivery will add name, age and residence using the eight source intentions.
```

**`expressions/bonjour-ca-va.json`**

```json
{
  "id": "bonjour-ca-va",
  "languageId": "fr",
  "text": "Bonjour, ça va ?",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/bɔ̃ʒuʁ sa va/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "Bonjour",
      "kind": "word",
      "pos": "interjection"
    },
    {
      "id": "s2",
      "text": ",",
      "kind": "punctuation"
    },
    {
      "id": "s3",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s4",
      "text": "ça",
      "kind": "word",
      "pos": "pronoun"
    },
    {
      "id": "s5",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s6",
      "text": "va",
      "kind": "word",
      "pos": "verb",
      "features": {
        "person": "3",
        "number": "singular",
        "tense": "present"
      }
    },
    {
      "id": "s7",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s8",
      "text": "?",
      "kind": "punctuation"
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "academy-bonjour",
    "academy-aller",
    "academy-ca",
    "fei-a1"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/bonjour-ca-va.json`**

```json
{
  "expressionId": "bonjour-ca-va",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Hola, ¿cómo estás?",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "hola",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s4",
        "s6"
      ],
      "text": "cómo va",
      "kind": "meaning"
    }
  ]
}
```

**`locales/en/expressions/bonjour-ca-va.json`**

```json
{
  "expressionId": "bonjour-ca-va",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Hello, how are you?",
  "glosses": [
    {
      "segmentIds": [
        "s1"
      ],
      "text": "hello",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s4",
        "s6"
      ],
      "text": "how’s it going",
      "kind": "meaning"
    }
  ]
}
```

**`expressions/ca-va-bien-merci.json`**

```json
{
  "id": "ca-va-bien-merci",
  "languageId": "fr",
  "text": "Ça va bien, merci.",
  "lang": "fr",
  "revision": 1,
  "readings": [
    {
      "system": "ipa",
      "value": "/sa va bjɛ̃ mɛʁsi/"
    }
  ],
  "segments": [
    {
      "id": "s1",
      "text": "Ça",
      "kind": "word",
      "pos": "pronoun"
    },
    {
      "id": "s2",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s3",
      "text": "va",
      "kind": "word",
      "pos": "verb"
    },
    {
      "id": "s4",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s5",
      "text": "bien",
      "kind": "word",
      "pos": "adverb"
    },
    {
      "id": "s6",
      "text": ",",
      "kind": "punctuation"
    },
    {
      "id": "s7",
      "text": " ",
      "kind": "space"
    },
    {
      "id": "s8",
      "text": "merci",
      "kind": "word",
      "pos": "interjection"
    },
    {
      "id": "s9",
      "text": ".",
      "kind": "punctuation"
    }
  ],
  "audioIds": [],
  "sourceIds": [
    "academy-bonjour",
    "academy-aller",
    "academy-ca",
    "fei-a1"
  ],
  "register": "neutral",
  "synthesis": null
}
```

**`locales/es/expressions/ca-va-bien-merci.json`**

```json
{
  "expressionId": "ca-va-bien-merci",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Estoy bien, gracias.",
  "glosses": [
    {
      "segmentIds": [
        "s1",
        "s3"
      ],
      "text": "va",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s5"
      ],
      "text": "bien",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s8"
      ],
      "text": "gracias",
      "kind": "meaning"
    }
  ]
}
```

**`locales/en/expressions/ca-va-bien-merci.json`**

```json
{
  "expressionId": "ca-va-bien-merci",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "I’m fine, thank you.",
  "glosses": [
    {
      "segmentIds": [
        "s1",
        "s3"
      ],
      "text": "it’s going",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s5"
      ],
      "text": "well",
      "kind": "meaning"
    },
    {
      "segmentIds": [
        "s8"
      ],
      "text": "thank you",
      "kind": "meaning"
    }
  ]
}
```

**`examples/greeting-dialogue-example.json`**

```json
{
  "id": "greeting-dialogue-example",
  "expressionIds": [
    "bonjour-ca-va",
    "ca-va-bien-merci"
  ],
  "prerequisiteIds": [
    "greet-and-ask-wellbeing",
    "reply-wellbeing"
  ],
  "sourceIds": [
    "academy-bonjour",
    "academy-aller",
    "academy-ca",
    "fei-a1"
  ],
  "revision": 1
}
```

**`locales/es/examples/greeting-dialogue-example.json`**

```json
{
  "exampleId": "greeting-dialogue-example",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "title": "Saludar y responder",
  "explanation": "A pregunta; B responde. La gramática completa puede consultarse después."
}
```

**`locales/en/examples/greeting-dialogue-example.json`**

```json
{
  "exampleId": "greeting-dialogue-example",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "title": "Greet and reply",
  "explanation": "A asks; B replies. The underlying grammar can be studied later."
}
```

#### Conceptos y mapeos de las muestras

Los siguientes registros son fragmentos completos del alcance ilustrado, no sustituyen a los registros del idioma completo. No activar un grupo sin su overview.

**`concepts.json`**

```json
[
  {
    "id": "indefinite-articles",
    "groupId": "determiners",
    "prerequisites": [
      "fr/nouns/noun-gender"
    ],
    "order": 1,
    "kind": "paradigm",
    "intent": "Introduce an unidentified referent with un, une or des."
  },
  {
    "id": "intro-dialogue",
    "groupId": "dialogues",
    "prerequisites": [
      "hello-world/greet-and-ask-wellbeing",
      "hello-world/reply-wellbeing",
      "hello-world/ask-name",
      "hello-world/give-name",
      "hello-world/ask-age",
      "hello-world/give-age",
      "hello-world/ask-residence",
      "hello-world/give-residence"
    ],
    "order": 1,
    "kind": "dialogue",
    "intent": "Exchange greetings and basic personal information."
  }
]
```

**`mappings.json`**

```json
[
  {
    "conceptId": "nouns/person",
    "relation": "direct",
    "cardIds": [
      "person"
    ]
  },
  {
    "conceptId": "fr/determiners/indefinite-articles",
    "relation": "direct",
    "cardIds": [
      "indefinite-articles"
    ]
  },
  {
    "conceptId": "fr/dialogues/intro-dialogue",
    "relation": "direct",
    "cardIds": [
      "intro-dialogue"
    ]
  }
]
```

Comprobaciones realizadas en la muestra documental: reconstrucción exacta del texto por segmentos, referencias de glosas y ayudas a segmentos existentes, revisiones coincidentes de expresiones y traducciones. No se ejecutó `content:verify-language`; la muestra es parcial por diseño, no un paquete válido para integrar. La revisión de pronunciación y naturalidad permanece pendiente.

### 4.4 Progresión de ejemplos acumulativos

Corpus editorial propio con personajes ficticios y escenarios reutilizables (Camille, André, Léa, Samir; ciudad de México y Lyon; café, estación, hogar y lugar de trabajo). Sin datos personales reales. Los contextos permiten variar género, número, registro y relación interpersonal sin enseñar traducciones mecánicas. Los ejemplos de cada ficha son comprensibles por sí mismos; no dependen del estado del panel ni del orden de visita. El ejemplo introduce como máximo un objetivo gramatical principal; un elemento anticipado se glosa y explica brevemente y se añade enlace cuando el destino exista y sea publicable.

| Etapa | Original propuesto | Traducción natural es / en | Recuperación y novedad |
|---|---|---|---|
| B1 | Je suis une personne. | Soy una persona. / I am a person. | Pronombre + être + sustantivo; artículo anticipado. |
| B1 | J’ai vingt-deux ans. | Tengo veintidós años. / I’m twenty-two years old. | Je/j’, avoir, número; edad como fórmula. |
| B2 | J’aime le café, mais je bois du thé. | Me gusta el café, pero bebo té. / I like coffee, but I drink tea. | Verbos B1; determinación, contraste y partitivo. |
| B2 | Je ne bois pas de café. | No bebo café. / I don’t drink coffee. | Negación, de bajo negación. |
| B3 | Hier, j’ai acheté du pain. | Ayer compré pan. / Yesterday I bought some bread. | Pasado compuesto y partitivo. |
| B3 | Quand j’étais petit, je buvais du lait. | De pequeño, bebía leche. / When I was little, I used to drink milk. | Imparfait habitual; género del hablante explícito en ejemplo. |
| B4 | Le livre dont je t’ai parlé est ici. | El libro del que te hablé está aquí. / The book I told you about is here. | Régimen parler de, clítico indirecto y relativo. |
| B5 | Si j’avais eu le temps, je serais venu. | Si hubiera tenido tiempo, habría venido. / If I had had time, I would have come. | Condición contrafáctica y auxiliares; hablante masculino en esta forma. |
| B6 | Il convient de distinguer ce que l’on sait de ce que l’on suppose. | Conviene distinguir lo que se sabe de lo que se supone. / We should distinguish what is known from what is assumed. | Registro, impersonal, relativas sin antecedente explícito; discurso argumentativo. |

Repetir por recuperación activa, no repetir sin propósito la misma frase. B1 ofrece intercambio completo de saludo, nombre, edad y residencia; B2 añade pedir, pagar, llegar y describir; B3 integra relato, problema y respuesta; B4 expone opinión y justificación; B5 contrasta argumentos, registro, mediación; B6 sintetiza y reescribe géneros y voces. Para vocabulario, elegir colocaciones y marcos sintácticos por frecuencia funcional y utilidad, no por extracción de listas. Antes de publicar un ejemplo, comprobar que cada ID de `prerequisiteIds` existe, que los conceptos usados ya aparecieron o están explícitamente anticipados y que ninguna referencia publicada apunta a un borrador.

## 5. Pronunciación, audio y control de variantes

La propuesta se apoya en P06 y fuentes fonéticas R5–R10. Priorizar inteligibilidad, contrastes y prosodia de frase. Cada ficha de sonido tendrá objetivo articulatorio, pares/series contrastivas, grafía, AFI, ejemplo de frase y nota de variación; audio solo cuando exista archivo real revisado. La lectura AFI no certifica la voz del dispositivo.

| Familia / caso | Originales de control propuestos | Evidencia lingüística que se debe obtener |
|---|---|---|
| /i y u/ | *si* /si/, *su* /sy/, *sous* /su/ | Diferencia de redondeamiento y lugar de articulación. |
| Nasales | *beau* /bo/ – *bon* /bɔ̃/; *pain* /pɛ̃/, *pan* /pɑ̃/, *pont* /pɔ̃/; *brin/brun* | Nasalidad sin añadir [n] automáticamente; documentar si se conserva /œ̃/ o converge con /ɛ̃/. |
| Vocales medias | *pré* /pʁe/ – *près* /pʁɛ/; *jeûne* /ʒøn/ – *jeune* /ʒœn/ | No afirmar que toda variedad conserva contrastes idénticos. |
| Sonoridad y consonantes | *poisson* /pwasɔ̃/ – *poison* /pwazɔ̃/; *chou* /ʃu/, *joue* /ʒu/; *agneau* /aɲo/ | Articulación, /ʁ/ no necesariamente vibrante española; variantes aceptadas. |
| Elisión / h | *l’hôtel* vs *le haricot* | Tipo léxico de h y ausencia habitual de [h] fonética; ausencia de elisión con h aspirada. |
| Liaison | *les amis* /lezami/; *les héros* /leeʁo/; *et elle* /eɛl/; *ils ont* /ilzɔ̃/ vs *ils sont* /ilsɔ̃/ | Contextos esperados, prohibidos y variables; distinguir encadenamiento en *avec elle*. |
| Ritmo y schwa | *Je te le donne.*; *Je ne sais pas.* / forma hablada *Je sais pas.* | Grupo rítmico, reducción dependiente de estilo y contexto; no transcribir todas las realizaciones como única correcta. |
| Flexión escrita | *je parle*, *tu parles*, *ils parlent* | Formas distintas con verbo homófono; no usar escucha sola para evaluar ortografía si es ambigua. |
| Homógrafos | *les fils électriques* /fil/ frente a *mon fils* /fis/; *nous portions* /pɔʁtjɔ̃/ frente a *des portions* /pɔʁsjɔ̃/ | Resolver por contexto; no reproducir una lectura no acreditada. |
| Números | *six* aislado, *six livres*, *six ans* | Cambio contextual, /sis/, /si/, /siz/; unidades y horarios. |
| Registro y región | *Bonjour, comment allez-vous ?*, *Salut, ça va ?*, *soixante-dix/septante* | Etiquetar variante, relación entre hablantes y contexto real; no confundir diferencia de registro con error. |

Los ejemplos de AFI de esta tabla son propuestas amplias, no transcripciones acústicas verificadas. Al grabar, conservar el texto, registrar variante efectiva, lectura de referencia y cualquier diferencia aceptada. No combinar en la misma muestra de contraste dos voces con distinta variante si la comparación busca aislar un fonema. Propuesta de corpus B1 para auditoría: una palabra (*une*), una frase (*J’ai vingt-deux ans.*), los contrastes *si/su/sous*, *beau/bon* y *les amis/les héros*, y los turnos de saludo. B2 añade números en contexto, ritmo, elisión y negación oral; B3–B6 incorporan narraciones, intervenciones espontáneas o guionadas con permisos, distintos registros y variantes. Las grabaciones editadas deberán preservar naturalidad; no generar formas falsas para satisfacer una prueba.

**Orden de candidatos:** (1) grabaciones propias de hablantes francófonos competentes con autorización explícita de distribución, edición y reutilización según política; (2) archivos de terceros solo con licencia individual compatible, atribución, variante, revisión y consentimiento cuando aplique; (3) voz local compatible `fr-FR` para lectura orientativa y textos no ambiguos, no distribuida como binario si no se acredita derecho de salida; (4) síntesis generada como archivo solo tras autorizar motor, modelo, voces, condiciones del resultado y revisión acústica. PFC e IPFC sirven para contrastar variación, no para importar sus grabaciones sin permiso. Material audiovisual de TV5MONDE o FEI puede enlazarse si es público; no reempaquetar pistas.

No se ha grabado ni escuchado ninguna muestra en esta fase. `audioIds: []`, sin `audio.json` ni binarios. Para ejemplos dudosos o no revisados usar `synthesis: null` en el borrador. Cuando el original no requiera variante especial, confirmar el comportamiento normal del contrato P06 y revisar la voz del dispositivo; si se usa una variante textual para desambiguación, `synthesis.text` en francés original y `synthesis.review` real, no AFI ni grafías para un sintetizador extranjero. Audio revisado: `id`, `expressionId`, `lang`, `textRevision`, `kind`, `path`, `sha256`, `voiceId`, `license`, `sourceIds`, `verified`. No marcar `verified: true` sin escuchar bytes finales con revisor competente, verificar permiso y concordancia de revisión. El archivo puede tener el tag `fr-FR`; el original conserva `lang: fr`. No usar otra lengua si no hay voz francesa. P06 decide fallbacks y control; no se declara disponibilidad de voces ni compatibilidad de dispositivos sin prueba. Si se añade `fr-CA`, validar sus muestras y localización de variantes, sin duplicar identidad pública del idioma.

## 6. Estándares y cobertura por edición

### 6.1 Autoridad y ediciones de referencia

**Marco principal:** Consejo de Europa, Marco Común Europeo de Referencia para las Lenguas (MCER / CEFR / CECRL), edición original 2001 como antecedente; **Companion Volume 2020** como referencia de descriptores vigente para el diseño (traducción francesa publicada en 2021). Incorpora pre-A1, amplía mediación, interacción en línea y competencia fonológica, entre otras escalas. A1–C2 son niveles comunes; pre-A1 es un tramo inicial añadido, no diploma DELF. [R1, R2]

**Certificaciones externas:** France Éducation international, organismo encargado de diplomas del Ministerio francés de Educación Nacional. DELF tout public A1, A2, B1, B2; DALF C1 y C2. DELF/DALF son diplomas externos y sus criterios no equivalen a un listado obligatorio de vocabulario; DILF A1.1 y TCF son referencias distintas y no se homologan automáticamente al pre-A1. La documentación de DELF evalúa comprensión oral/escrita y producción oral/escrita; el DALF C2 contempla tareas integradas (comprensión y producción oral y escrita, según documentación a fijar por edición). No copiar examen, plantilla de evaluación, ni afirmar elegibilidad migratoria/universitaria. Consultar guías del candidato por nivel y fecha; las versiones web actuales son fuentes orientativas, no edición oficial congelada de un examen. [R11, R12]

**Referencia pedagógica específica de francés:** *Inventaire linguistique des contenus clés des niveaux du CECRL* alojado por FEI; material de orientación, no MCER mismo ni prueba exhaustiva de C2. La apertura directa del documento devolvió una pantalla de seguridad; se localizaron fragmentos indexados (situaciones de comprensión, anexos y organización), pero no se leyó el PDF completo ni se certifica edición. No atribuirle la distribución de cada ficha hasta consultar una copia íntegra autorizada. Usar además gramática universitaria de UT Austin como control de familias de conceptos [R14]. La asignación de cada ficha a B1–B6 en §2 es criterio editorial propio.

### 6.2 Matriz de objetivos pedagógicos por competencia

Las siguientes formulaciones son objetivos originales es/en resumidos para planificar, no transcripciones de descriptores oficiales ni IDs de requisitos. Cada objetivo se contrasta con la fuente por habilidad y localizador cuando se abra el encargo de estándares; `standards.json` queda ausente hasta autorización expresa. La matriz señala las fichas/paquetes que suministrarán evidencia potencial. En escucha se necesita audio revisado; en habla/interacción solo guiones y autoevaluación de referencia en la plataforma actual, no pruebas automáticas de desempeño.

| Nivel / etapa | Comprensión oral (listening) | Comprensión escrita (reading) | Producción oral / interacción (speaking) | Producción escrita (writing) | Mediación y dimensión fonológica | Fichas principales |
|---|---|---|---|---|---|---|
| pre-A1 / B1 | Reconocer saludos y números familiares con apoyo. | Identificar letras, nombres y signos. | Repetir fórmulas simples y dar datos básicos con ayuda. | Copiar y escribir datos personales. | Contrastar sonidos; pedir repetición. | `alphabet`, `ipa-basics`, `numbers-0-20`, `repair-communication`. |
| A1 / B1–B2 | Entender intercambios breves sobre información personal, precios y horarios. | Leer formularios, carteles y mensajes cortos. | Saludar, presentarse, comprar y pedir indicaciones con apoyo. | Rellenar datos y redactar mensajes sencillos. | Transmitir un dato sencillo; inteligibilidad inicial y cortesía. | `intro-dialogue`, `scheduling`, `cafe-dialogue`, `station-dialogue`, `basic-svo`. |
| A2 / B3 | Extraer información principal en conversaciones cotidianas claras. | Leer avisos, mensajes, reservas e instrucciones habituales. | Mantener intercambios rutinarios; narrar experiencias simples. | Redactar notas y relatos breves. | Explicar información concreta a otra persona, usar estrategias de reparación. | `hotel-dialogue`, `health-dialogue`, `past-story`, `message-email`, `past-contrast`. |
| B1 / B4 | Seguir ideas principales de conversaciones claras y relatos de interés. | Comprender textos habituales de trabajo, estudio y noticias accesibles. | Sostener una conversación sobre experiencias y expresar razones. | Escribir textos conectados, explicar hechos y opiniones. | Resumir ideas principales; adaptar pronunciación y registro para ser comprendido. | `work-dialogue`, `news-summary`, `opinion-discussion`, `reported-speech`, `relative-dont`. |
| B2 / B5 | Seguir discursos más extensos y argumentación con complejidad creciente. | Leer artículos, informes y argumentos con perspectiva. | Defender una posición, responder objeciones y negociar. | Redactar informes y textos argumentativos estructurados. | Reformular argumentos y facilitar comprensión; reconocer acentos y registros. | `debate-dialogue`, `formal-report`, `negotiation`, `mediation-paraphrase`, `regional-phonology`. |
| C1 / B6 | Interpretar discursos largos, matices y parte de lo implícito. | Leer textos complejos de diversos géneros. | Expresarse de manera flexible y precisa en ámbitos formales e informales. | Sintetizar fuentes y producir textos complejos coherentes. | Facilitar discusión y reformular conceptos, adaptar estilo y prosodia. | `source-synthesis`, `literary-reading`, `abstract-lexicon`, `register-shift`, `nominal-style`. |
| C2 / B6 | Interpretar discursos complejos con variedad de registros y matices. | Comprender textos de alta complejidad e inferencias. | Participar con precisión y matización en situaciones exigentes. | Reescribir, argumentar y sintetizar con control estilístico y precisión. | Transmitir significados sutiles y resolver ambigüedad; no exigir imitación nativa. | `complex-debate`, `multi-genre-rewrite`, `implicit-meaning`, `rhetorical-structures`. |

**Brechas que persisten incluso con el inventario redactado:** escucha auténtica extensa y rápida con ruido o acentos diversos; interacción oral espontánea; escritura abierta con evaluación cualitativa; mediación intercultural real; variedad de géneros especializados y contextos no previstos. C1/C2 necesitan corpus de textos más extensos y evidencia auténtica adicional; 12 fichas B6 son núcleos organizadores de esa ampliación, no suficientes por sí solas para acreditar dominio. No confundir una ficha de conjugación con un requisito completo de competencia. Propuesta de ampliaciones posteriores: nuevos textos, más diálogos y fichas de vocabulario/colocaciones según la auditoría de requisitos. No generar placeholders.

### 6.3 Registro oficial P10, cuando sea encargado

1. Fijar edición `cefr` / `2020` (slug propuesto, confirmar con registro vigente), título, autoridad, `levels`, fuentes y estado `draft` hasta revisión y permiso. Registrar edición de 2001 separada únicamente si es necesario; no fusionar escalas ni declarar equivalencias sin correspondencia explícita y revisada. DELF/DALF son referencias de práctica/examen por edición, no otro MCER inventado. Si se registra una edición de examen, delimitar sus requisitos por documento y fecha.
2. Obtener fuente íntegra y condiciones de uso, identificar escala, nivel, capítulo/página/tabla/índice y URL; `sourceIds`, `reuseEvidence`, `review` solo con evidencia real. Formular descripciones originales bilingües; no reproducir tablas oficiales completas sin permiso escrito cuando aplique. Registrar `practiceSourceIds` solo con enlaces autorizados y pertinentes.
3. Para cada requisito verificable, asignar ID estable, `level`, `skill` del enum exacto del esquema, `sourceId`, `locator`, `descriptions` es/en, `verification` = `unmapped`, `partial` o `mapped`, `cardIds` y `exerciseIds` existentes; `rubric` según ejercicios reales. Ejemplo de intención de mapeo: intercambio básico de datos personales (referencia FEI A1 y escala MCER de interacción/conversación por fijar) → `intro-dialogue`, `ask-name`, `give-name`, `ask-age`, `give-age`, `ask-residence`, `give-residence`; estado actual editorial pendiente, no marcar `mapped` sin validar requisito y publicaciones.
4. Unidad y denominador por nivel/habilidad según alcance exacto y todos los requisitos únicos de ese alcance. Incluir los no mapeados. Fuente, localizador, `count` y revisión completos o denominador indeterminado. No dividir fichas para aumentar el porcentaje ni usar 269 como denominador de CEFR. Una ficha puede participar en varios requisitos legítimos sin duplicar el requisito. Las ediciones verificadas requieren revisión y evidencia de reutilización.
5. La plataforma calcula cobertura con requisitos completamente mapeados cuyas fichas estén publicadas/revisadas para el locale activo, según ADR 0011; distinguir parcial, pendiente e indeterminado. Progreso personal: consultado, estudiado, ejercicio aprobado y dominio no son lo mismo. Una actividad de escucha solo aporta evidencia corregida si usa audio revisado y ejercicio compatible; no se acredita habla ni interacción con las modalidades actuales. No transformar este diseño en certificación ni dar porcentajes oficiales hasta disponer del inventario acreditado.

## 7. Plan de desarrollo editorial, aceptación y entregas

Los subpaquetes exactos de §2.3 forman la secuencia de trabajo. Los bloques siguientes expresan las capacidades que deben alcanzarse al cerrarlos; no deben convertirse en promesas de publicación antes de validar. Los niveles son orientación y pueden solaparse. B0 corresponde al SDD actual, sin altas de contenido. Las subentregas parciales son borradores; primera publicación coherente candidata al terminar B1 completo, si P11 y derechos están resueltos. No esperar C2 para publicar B1. Cada subentrega parte del último árbol integrado, conserva revisiones e IDs y envía el árbol completo.

| Punto / bloque | Dependencias | Alcance y prueba editorial mínima de cierre |
|---|---|---|
| B0 · diseño | SDD maestro, currículo, esquema y fuentes | 269 IDs únicos, 19 introducciones, 25 intenciones trazadas, grafo acíclico, planificación y tres muestras. Resultado: comprobaciones documentales de §8; no aprobación editorial. |
| B1 · primera comunicación y fundamentos (63) | B0; cotejar árbol actual y permisos | Ocho intenciones de saludo/presentación; alfabeto y contrastes, sujetos, ocho verbos, persona, artículos iniciales, números, SVO, cortesía y diálogo inicial. Probar *je/j’*, *tu/vous*, *on*, edad con avoir, género de personne, liaison de *les amis*, pregunta/respuesta y traducción es/en de todos los usos. Confirmar formas de cada persona y audio mínimo propuesto si hay activos. |
| B2 · A1 amplio y transición A2 (91) | B1 | Presente regular e irregular, determinantes y adjetivos, preposiciones, cantidad, negación, interrogación, imperativo y futuro próximo; vocabulario y situaciones cotidianas. Probar *au/à la/aux*, *du/de la*, *pas de*, *je suis médecin*, *c’est un médecin*, *elles sont…*, *vous* singular, precios, horas y diálogo del café/estación. |
| B3 · autonomía rutinaria A2 (41) | B2 | Pasado, futuro simple, imperfecto, relativos básicos, clíticos, en/y, verbos de régimen; correo, hotel y salud. Contrastar aspecto con dos narraciones, *Je le vois/Je lui parle*, *J’en veux/J’y vais*, registro escrito/oral y concordancia básica. |
| B4 · B1 independiente (38) | B3 | Condicional, subjuntivo presente, pluscuamperfecto, relativo dont/lequel, clíticos, pasiva, participio, estilo de reporte y opinión. Probar *Je les lui donne*, *les lettres que j’ai écrites*, *elles se sont lavé les mains*, *si j’avais…*, discurso referido y conectores en un texto. |
| B5 · B2 argumentación (24) | B4 | Concesión y discurso complejo, tiempos compuestos, concordancia especial, condición irreal, léxico temático y mediación, variación regional. Contrastar *bien que/même si*, indicativo/subjuntivo, hipótesis pasada, reporte y debate con dos posiciones. |
| B6 · C1–C2 ampliación avanzada (12) | B5 | Estilo, registro, tiempos literarios receptivos, ne expletivo, nominalización, implicaturas, corpus avanzado. Verificar textos de varias fuentes y géneros, paráfrasis sin alterar intención, precisión y matices. Registrar nuevas fichas/corpus que revele auditoría; no afirmar C2 alcanzado. |
| B7 · auditoría de cobertura y mantenimiento | B1–B6, puede iniciar paralelo tras B1 | Cotejo exhaustivo de inventarios de fuentes y requisitos MCER con permisos, detectar huecos, actualizar SDD y altas justificadas, registro estándar si encargado. Cierre de derechos y revisiones por locale. No se contabiliza como fichas nuevas predeterminadas. |

### 7.1 Checklist de aceptación por cada subentrega

| Puerta | Casos de fallo que deben detectarse | Cierre / evidencia requerida |
|---|---|---|
| Estructura v1 | ID duplicado, ID de fichero distinto, UTF-8/NFC inválido, YAML con cuerpo en original, campo desconocido, grupo sin overview, concepto inexistente o dependencia cíclica | `content:verify-language` contra copia base exacta; inventario de archivos y conteo real por estado; resolver todas las referencias. |
| Mapeo | Concepto común recreado, `functional` sin nota, `not-applicable` por contenido pendiente, enlace a ficha no entregada | 25 intenciones preservadas conforme al avance, notas es/en, concepto local con namespace correcto, prueba de equivalencias. |
| Lingüística | Forma errónea, acuerdo impropio, ejemplo antinatural, falsa regla absoluta, registro ausente, falsa homofonía | Revisión competente del francés por ficha, formas/contrastes cotejados con localizador; informe de correcciones. |
| Localización es/en | Falta traducción de una expresión del ejemplo; glosa tomada por traducción natural; localización de revisión antigua | Revisor de cada locale; `sourceRevision` vigente; definición, búsqueda, glosas y notas coherentes; 100% de fichas/expresiones del bloque candidato en ambos locales. |
| Pronunciación | AFI inexacto; h aspirada tratada como /h/ obligatoria; nasal con n añadida; voz incorrecta; audio de otra revisión; hash falso | Revisión de pronunciación, variante y licencia; audio real escuchado y hash de bytes; `verified` solo si acreditado. Si no hay audio, declarar ausencia y mantener texto/AFI revisables. |
| Navegación y render | URL directa rota; Definición no inicial; búsqueda no encuentra acentos/apóstrofos; cambio de locale altera original; glosas n:m cortadas | Mantenedor/Codex verifica rutas y selector es/en en raíz y `/IDiom/`, alias `être/etre`, `j’ai/j'ai`, búsqueda sin borradores, color y etiquetas, tablas y reflow a 200%, teclado y lector de pantalla cuando disponible. No modificar UI aquí. |
| Derechos | Fuente solo consultada presentada como licenciada, archivo de audio sin permiso, descriptor oficial copiado | Registro por activo y edición, evidencia del permiso y atribución; resolver antes de release. |
| Cobertura | Se atribuye nivel completo a un conjunto de fichas, denominador artificial, ejercicio no acreditado | Matriz actualizada, brechas por nivel/habilidad, registro P10 solo tras encargo, permisos y revisión. |
| Historial | Se cambia texto sin incremento de revisión, se borra ruta antigua, se retira sin conservar ID | Comparar con base; conservar `previousGroupIds` y `retired`, actualizar localizaciones y audio cuando corresponda, registrar cambios. |

### 7.2 Flujo de verificación y comandos para el mantenedor

La guía de integración exige la versión Node de `.node-version`; ejecutar sobre copia aislada y no cambiar los contratos. Comandos de referencia (no ejecutados en esta fase):

```sh
npm run content:verify-language -- fr --delivery /ruta/entrega/content/languages/fr
npm run content:validate -- --input /ruta/candidato/content
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada --check
npm run verify:publication -- --input /ruta/candidato/content
```

Para comparar con copia base usar `--input /ruta/copia-content` según CLI. `verify:publication` es compuerta del piloto mandarín y ampliación del catálogo, no certificado de francés. Con piloto `draft` queda pendiente; `--if-published` permite preparación sin catálogo publicado. El mantenedor ejecuta `verify:release`, tipos, pruebas, builds estáticos y UI según P13. Conservar el comando literal, salida, fecha, commit, versión Node, lista de fallos y correcciones. Registrar si alguna comprobación no fue posible; no inventar verde ni declarar que las pruebas históricas P06/P10/P13 corresponden al francés.

### 7.3 Formato de entrega futura y revisión

Cada subentrega incluirá (fuera de `content/languages/fr/`): `fr-sdd.md` actualizado, informe de revisión por bloque, lista de cambios (altas, modificaciones, traslados, retiros), evidencia técnica y lingüística, y solicitudes transversales separadas si procede. La evidencia contiene fuente por regla/lexema, localizador, fecha, alcance de licencia, revisión del original y de cada locale, audio si existe. Estado `draft` por defecto; `reviewed` y `published` solo con `review.reviewer`, `date` y `evidence` reales. La publicación se decide por ficha y perfil; el grupo publicado incluye su introducción publicada. Si falta revisión inglesa o española, no proponer el bloque como bilingüe completo. El mantenedor conserva la revisión de titularidad y permisos; no fijar licencia por inferencia. No crear corpus de audio ficticio ni marcar voz revisada por una inspección de AFI.

## 8. Fuentes, decisiones pendientes y evidencia actual

### 8.1 Fuentes externas consultadas el 2026-12-12

Los IDs R son referencias documentales del SDD; las fuentes efectivamente usadas por una ficha se registran con ID ASCII propio en `sources.json`, URL exacta, alcance y evidencia. Consulta pública no equivale a autorización de redistribución. Los resúmenes del SDD son propios; no se importaron artículos, tablas, audios ni listas. Cuando el acceso consistió en resultados indexados, se indica; las reglas finas se cotejarán al redactar los bloques. En fuentes vivas sin edición numerada, registrar fecha y localizador concreto por ficha.

| Ref. | Fuente, edición y cobertura efectiva | Derechos / uso previsto |
|---|---|---|
| R1 | Consejo de Europa, [CEFR Companion Volume (2020)](https://book.coe.int/en/education-and-modern-languages/8152-common-european-framework-of-reference-for-languages-learning-teaching-assessment-companion-volume.html), [historia y edición francesa 2021](https://www.coe.int/en/web/common-european-framework-reference-languages/history), [escalas de niveles](https://www.coe.int/en/web/common-european-framework-reference-languages/level-descriptions), [competencia fonológica](https://www.coe.int/en/web/common-european-framework-reference-languages/phonological-competence), [buscador de descriptores](https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors-search). Consultadas referencias web y descripción de edición, no inventario exhaustivo por nivel. | Solo referencia y formulación propia. Inventario y traducción de descriptores requieren aclarar permiso, ver R2. |
| R2 | Consejo de Europa, [Copyright, licensing & permissions](https://www.coe.int/en/web/portal/copyright-licensing-permissions) y [Rights and permissions](https://book.coe.int/en/content/10-rights-and-permissions). Condiciones de reproducción y traducción. | Solicitar autorización escrita para reutilización de publicaciones cuando corresponda; no asumir que la licencia no comercial propia autoriza copiar. |
| R3 | Académie française, [Dictionnaire, 9e édition (1992–2024)](https://www.dictionnaire-academie.fr/9e_edition), [10e édition en curso](https://www.dictionnaire-academie.fr/10e_edition.html), [personne](https://www.dictionnaire-academie.fr/article/A9P1711), [aller](https://www.dictionnaire-academie.fr/article/A9A1226), [bonjour](https://dictionnaire-academie.fr/article/A9B1554), [ça](https://www.dictionnaire-academie.fr/article/A9C0002). Entradas indexadas y páginas de edición; género, acepciones, conjugación. | Consultar reglas, lemas y hechos; no reproducir definiciones ni ejemplos editoriales ajenos. No licencia de extracción acreditada. |
| R4 | Académie française, [Questions de langue](https://www.academie-francaise.fr/questions-de-langue), [h aspirada y elisión](https://www.academie-francaise.fr/lharceleur-ou-le-harceleur), [t eufónica](https://www.academie-francaise.fr/y-til), [ça va, uso oral](https://www.dictionnaire-academie.fr/article/DNP1001). Páginas vivas consultadas por resultados indexados. | Referencia, ejemplos propios; no copia de artículos. |
| R5 | International Phonetic Association, [IPA Chart](https://www.internationalphoneticassociation.org/content/chart), revisión de referencia 2015/2005, reemisiones anuales desde 2025; [Full IPA Chart](https://www.internationalphoneticassociation.org/content/full-ipa-chart). | Carta CC BY-SA 3.0 según página de la IPA; no se incorpora imagen ni carta derivada. Si se incorporara, mantener licencia, atribución y compatibilidad, sin relicenciarla NC. Transcripciones propias. |
| R6 | OQLF, Vitrine linguistique / BDL, [rasgos articulatorios de las vocales](https://vitrinelinguistique.oqlf.gouv.qc.ca/22133/la-prononciation/notions-de-base-en-phonetique/les-traits-articulatoires-des-voyelles), [vocales del francés y convención quebequense](https://vitrinelinguistique.oqlf.gouv.qc.ca/22205/la-prononciation/notions-de-base-en-phonetique/les-voyelles-phonetiques), [i, ou, u](https://vitrinelinguistique.oqlf.gouv.qc.ca/24527/la-prononciation/prononciation-de-certaines-lettres/prononciation-des-voyelles-phonetiques-i-ou-et-u). Páginas indexadas; no imponer la transcripción de Quebec como única de Francia. | Consulta y redacción propia; no distribución de grabaciones o fichas sin comprobar términos. |
| R7 | OQLF, GDT, [liaison obligatoire](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26574270/liaison-obligatoire), [interdite](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26574272/liaison-interdite), [facultative](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26574271/liaison-facultative). Resultados indexados. | Referencia de clasificación, no copia de definiciones. |
| R8 | OQLF, [determinantes](https://vitrinelinguistique.oqlf.gouv.qc.ca/24332/la-grammaire/la-grammaire-actuelle/les-classes-de-mots-et-les-groupes/les-determinants), [indefinido](https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26559619/determinant-indefini), [de tras negación](https://vitrinelinguistique.oqlf.gouv.qc.ca/23514/la-grammaire/les-determinants/determinants-indefinis/de-dans-une-phrase-negative), [participe passé con avoir](https://vitrinelinguistique.oqlf.gouv.qc.ca/21546/la-grammaire/le-verbe/accord-du-participe-passe/avec-lauxiliaire-avoir/accord-du-participe-passe-employe-avec-lauxiliaire-avoir), [verbos ocasionalmente pronominales](https://vitrinelinguistique.oqlf.gouv.qc.ca/22942/la-grammaire/le-verbe/accord-du-participe-passe/avec-lauxiliaire-etre/accord-du-participe-passe-des-verbes-occasionnellement-pronominaux), [condicional pasado](https://vitrinelinguistique.oqlf.gouv.qc.ca/index.php?id=24141). Páginas vivas, resultados indexados. | Contraste de gramática normativa y terminología; ejemplos propios. No se importan tablas. |
| R9 | [FLORAL-PFC / Phonologie du français contemporain](https://www.projet-pfc.net/); Durand, Laks, Lyche, [French Phonology from a Corpus Perspective (2013)](https://doi.org/10.1093/oxfordhb/9780199571932.013.015), resumen; [IPFC](https://cblle.tufs.ac.jp/ipfc/index35.html). Variación, liaison, schwa y metodología de corpus; no se consultaron grabaciones. | Referencia descriptiva; verificar licencia/consentimiento por archivo y artículo; no reutilizar corpus por acceso abierto aparente. |
| R10 | Université de Sherbrooke, Usito, [La prononciation du français québécois](https://sanction.usito.usherbrooke.ca/articles/th%C3%A9matiques/dumas_1), [AFI](https://examen-francais-quebec.usito.usherbrooke.ca/articles/annexes/alphabetPhon%C3%A9tiqueInternational). Fragmentos indexados, contraste regional. | Consulta de variación; no importar entradas ni audio. |
| R11 | France Éducation international, [Inventaire linguistique des contenus clés des niveaux du CECRL](https://www.france-education-international.fr/document/cecrl). Solo fragmentos de índice y situaciones; acceso directo bloqueado por seguridad. Edición y contenido íntegro pendientes. | Referencia candidata, no extracción ni tabla reproducida. No basar cobertura oficial en este material incompleto. |
| R12 | France Éducation international, [diplomas y tests](https://www.france-education-international.fr/hub/diplomes-tests?langue=fr), [DELF tout public](https://www.france-education-international.fr/es/diplome/delf-tout-public?langue=en), [nivel A1](https://www.france-education-international.fr/diplome/delf-tout-public/niveau-a1?langue=en), [nivel B2](https://www.france-education-international.fr/en/diplome/delf-tout-public/niveau-b2). Páginas y resultados web; diplomas y competencias generales, no exámenes completos. | Enlaces y resúmenes originales; permisos de materiales de examen y manuales no acreditados. No usar material reservado a examinadores. |
| R13 | TV5MONDE, [ayudas de gramática/pronunciación](https://apprendre.tv5monde.com/fr/aides/aides-en-video), [ejercicios](https://apprendre.tv5monde.com/fr/collection-all). Índice y ejemplos de familias temáticas. RFI Français facile: acceso directo bloqueado por robots, no usado como evidencia de corpus. | Inspiración de situaciones y práctica externa, no redistribuir vídeo, transcripción o ejercicios. |
| R14 | University of Texas at Austin, [Tex’s French Grammar](https://www.laits.utexas.edu/tex/), [índice de gramática](https://www.laits.utexas.edu/tex/gr/index.html), [artículos definidos](https://www.laits.utexas.edu/tex/gr/det2.html), [indefinidos](https://www.laits.utexas.edu/tex/gr/det4.html), [COERLL](https://coerll.utexas.edu/coerll/oer/texs-french-grammar/). Consulta de índice y entradas indexadas para contrastar granularidad. No se revisó toda la gramática. | Aunque se presenta como recurso educativo abierto, confirmar licencia concreta del recurso y sus versiones/activos antes de redistribuir; no copiar contenido en esta entrega. |

### 8.2 Decisiones abiertas y bloqueos

| ID | Pendiente o decisión propuesta | Resolución y efecto |
|---|---|---|
| F-01 | `fr-FR` como variedad base; AFI `ipa`; ayudas articulatorias opcionales | Propuesta editorial, no restricción a otras variedades. Confirmar visualización P05 de `ipa` y voz local P06 antes de publicar. |
| F-02 | Perfil `fr` no localizado en main; orden pedagógico propio de 19 grupos y 269 fichas iniciales | Releer árbol vigente y confirmar con mantenedor antes de B1. Si aparece contenido previo, reconciliar identidades en lugar de sobrescribir. |
| F-03 | Orden interno de fichas e introducciones | `card` no admite campo `order`. Verificar el generador; si no refleja orden pedagógico, presentar ADR separado con ejemplo y alternativas, no editar contrato. |
| F-04 | Convención de apóstrofos, espacios inseparables, features y etiquetas AFI | Validar con render, búsqueda y normalización NFC. Si se detecta pérdida de contraste o accesibilidad, solicitud transversal independiente. |
| F-05 | Pronunciación, naturalidad y traducciones aún no revisadas por personas competentes | Mantener `draft`; revisión real del francés, es y en por bloque. No se cuenta este SDD como revisión independiente. |
| F-06 | Sin grabaciones ni permiso/voz acústicamente comprobada | No adjuntar binarios ni marcar verificaciones; obtener permiso, revisión y hashes. Priorizar contrastes de §5. |
| F-07 | Inventario íntegro MCER 2020 y documento FEI de contenidos no consultados en su totalidad; derechos de descriptores pendientes | Obtener copias autorizadas, localizadores, permiso e inventario completo. No generar `standards.json` sin encargo y no mostrar porcentaje. |
| F-08 | Licencia del contenido propio, autorización de contribuciones y release | La política D19 propone CC BY-NC 4.0 para contenido original; no afirmar licencia definitiva. P13 documenta que faltan derechos/registro de distribución; `LICENSE` y `specs/dependencies/distribution-rights.md` no se localizaron en `main`. Mantenedor resuelve. |
| F-09 | P11 mandarín y P13 publicación | P12 permite verificar borradores en paralelo, pero no publicar francés antes de compuertas de piloto, derechos y release. |
| F-10 | Validación del directorio real | Sin copia de trabajo completa ni paquete editorial B1, no se ejecutó CLI ni UI; se consultaron ficheros exactos vía conector. El SDD solo planifica y ejemplifica. |
| F-11 | Granularidad del léxico, corpus C1/C2 y cobertura de registros | Meta de fichas organizadoras inicial, ampliable. Auditar brechas por nivel, no convertir las 269 fichas en límite de completitud lingüística ni en promesa de dominio. |

Solicitudes transversales actuales: ninguna modificación de contrato. Si F-03 o F-04 fallan en la comprobación real, emitir propuesta al mantenedor con caso mínimo, impacto y alternativa compatible. No hay etiquetas nuevas requeridas: `language.fr.label` ya está registrada en es/en, los grupos son comunes. Para la ampliación de conceptos que sea útil a otros idiomas, proponer promoción separadamente; los nuevos conceptos permanecen en namespace `fr` hasta decisión.

### 8.3 Evidencia de esta entrega B0

- Lectura de los 25 archivos originales y README del ZIP; siete verbos vacíos identificados, 25 destinos de mapeo registrados en §3. Se inspeccionó la base GitHub por rutas, incluido esquema, currículo, perfil piloto, plataforma y verificaciones citadas. La ruta correcta de la guía particular se encontró en `specs/guides/guia-sdd-idiomas.md` después de una búsqueda inicial fallida en `specs/languages/`.
- Recuento estructural del inventario: 19 grupos, 269 IDs de ficha (63 + 91 + 41 + 38 + 24 + 12), 25 claves comunes, 225 extensiones propias, 19 introducciones. Prueba documental de patrón ASCII, unicidad global, existencia de dependencias, ausencia de dependencias hacia un bloque posterior, grafo acíclico y secuencia topológica de subentregas. La prueba opera sobre el inventario del SDD, no sobre archivos editoriales completos ni sobre el validador v1.
- Muestras documentales: 39 registros ilustrados; siete originales de expresión, sus localizaciones y glosas verificadas en cuanto a reconstrucción exacta de segmentos, referencias a segmentos y coincidencia de revisiones. Las referencias hacia otras fichas del plan no se materializan en esta fase. No se afirma conformidad integral de un paquete de integración.
- No se ejecutaron pruebas de UI, audio, revisiones humanas, estándares completos ni compilador oficial `content:verify-language`. No se creó perfil efectivo, ninguna ficha pública ni archivos de contenido; no se modificó GitHub. Estado real: SDD 0.1 en propuesta, preparado para revisión de B0.

**Registro de cambios B0:** alta propuesta del archivo `specs/languages/fr/fr-sdd.md`; 269 altas planificadas, 0 altas reales en `content/languages/fr/`, 0 modificaciones, 0 traslados, 0 retiros. Próximo bloque definido: B1.1 (ver secuencia exacta en §2.3), con comprobación del árbol vigente antes de materializar originales y localizaciones. El cierre de B1 se evalúa con los criterios de §7, no por el mero número de archivos.


## 9. Actualización de la entrega B1.1 — 2026-12-12

**Estado editorial:** redacción de B1.1 completa; `draft` para perfil, fichas y localizaciones, sin revisión independiente ni autorización de publicación. Se preservan el inventario B0, el orden, las claves y los prerrequisitos de las 269 fichas previstas. Solo se materializa B1.1; las 248 fichas restantes son planificación, no archivos vacíos. La siguiente subentrega B1.2 no se ha iniciado.

### 9.1 Árbol efectivo y decisiones del bloque

- Perfil `fr`, `Latn`, `ltr`, `fr-FR`, `ipa`, `es/en`; `groupOrder` activa únicamente `hello-world` y `script-sounds`, con una introducción cada uno. No se modifica ningún grupo común ni el manifiesto.
- 21 fichas (10 de Hola Mundo, 11 de escritura y pronunciación), 144 expresiones con AFI y segmentación exacta, 62 ejemplos (incluido un intercambio acumulativo de nueve turnos), 42 localizaciones de ficha, 288 de expresión y 124 de ejemplo. Todos los registros originales de ficha/expresión/ejemplo tienen revisión 1; todas las localizaciones `sourceRevision: 1` y estado `draft`.
- Se materializan ocho mapeos directos de las intenciones comunes `hello-world/*` y 11 conceptos propios (despedidas y diez fichas no introductorias de escritura/pronunciación). Las otras 17 intenciones comunes quedan pendientes de su bloque, sin mapeo declarado ni `not-applicable`. Los conceptos propios se enlazan desde `conceptIds` sin duplicar mapeos comunes. No se crean grupos propios.
- El alfabeto incluye los 26 nombres de letra con AFI, además de cinco fórmulas de deletreo con diacríticos. En los pares `brin/brun` se mantiene una lectura contrastiva con /œ̃/ y se explica su convergencia regional con /ɛ̃/. Los ejemplos de edad conservan /z/ de enlace en `vingt-deux ans` y /t/ en `vingt ans`; los usos se anticipan sin incorporar las fichas B1.2. Se ofrece ayuda articulatoria localizada cuando es útil, no transcripción aproximada engañosa.
- En los ejemplos se reciclan André, Camille, Léa y Samir, el número veintidós y el contraste `à Mexico`/`au Mexique`; las fórmulas anticipan pronombres, avoir, s’appeler, habiter, artículo y enlace. Las explicaciones y glosas indican sus funciones sin introducir nuevos prerrequisitos no materializados. `Salut !` tiene dos IDs para los dos sentidos de saludo/despedida, no una traducción única forzada.
- `sourceIds` documenta el alcance de las referencias, no certificación de todos los valores AFI. Se consultaron 23 fuentes registradas en `sources.json` (TV5MONDE, OQLF, University of Texas at Austin, FLORAL-PFC, FEI y Busuu como contraste secundario de nombres de letra). Los textos, pares seleccionados, traducciones y explicaciones son redacción propia; no se incorpora una tabla ajena, audio ni examen. La licencia final y los permisos de distribución siguen sujetos a la política D19. No se declara `license` en una fuente si no se ha acreditado.
- No se declaran `audio.json`, `media/`, `standards.json`, `exercises.json` ni `publication.json`. `audioIds: []` y `synthesis: null` en todos los originales del borrador, de modo que no se anuncie una pronunciación sintética sin revisión. El AFI es una transcripción amplia de referencia, no una grabación verificada. No se atribuye dominio ni certificación A1; el mapeo orientativo a presentación y comprensión de fórmulas se apoya en FEI A1.

### 9.2 Evidencia efectiva y limitaciones

Reconsulta del repositorio `adndvlp/IDiom` en `main`: `content/languages/fr/profile.json` devolvió 404. Los blobs del esquema (`43604b487800b032e6e47f841abba4c4600aa088`), currículo común (`1b952cfc06b1945a602a133936888b4fbc6f2e60`) y grupos (`93a265df460cbf05a275bdd19ff2ca0485da9325`) coinciden con la base de B0. Se inspeccionó también `src/domain/content/validate.mts` (`5c3a13d501adc1997e354e83f1522e91177d8050`). No se obtuvo una copia ejecutable del repositorio: `git ls-remote https://github.com/adndvlp/IDiom.git HEAD` falló por resolución DNS en el contenedor. No se ejecutó `npm run content:verify-language` ni se verificó generación, UI, voz o release.

Se ejecutaron comprobaciones locales de estructura con Python y jsonschema sobre subesquemas manualmente cotejados con el esquema v1 consultado, además de verificación de relaciones y texto. El detalle y la salida se entregan en `informe-b1-1.md` fuera del árbol lingüístico. No equivalen al verificador oficial. No hay registros `review` inventados, ni audio validado, ni licencia final acreditada. El mantenedor debe ejecutar la validación oficial sobre la base vigente y conservar los borradores hasta revisar las dos localizaciones, los originales, el AFI y los derechos. La compuerta pública P11 sigue siendo independiente.

**Registro de cambios:** alta de `content/languages/fr/` con 685 archivos de fuente y actualización de este SDD de 0.1 a 0.2. Ningún registro previo de contenido francés modificado, trasladado o retirado. No se modificó el repositorio. Sin solicitudes de cambio transversal. B1.2 solo podrá iniciarse bajo encargo posterior y a partir del árbol vigente reconciliado con el mantenedor.


## 10. Actualización de la entrega B1.2 — 2026-12-12

La sección 9 conserva el estado histórico de B1.1. Esta sección lo sucede; no sustituye el inventario ni el plan original. B1.2 está redactado íntegramente y permanece `draft`. No se inicia B1.3.

### 10.1 Árbol efectivo

- 42 de 269 fichas redactadas (42 de 63 en B1): 21 anteriores y 21 nuevas según §2.3. Grupos activos: `hello-world`, `script-sounds`, `pronouns`, `verbs`. No se crean grupos propios.
- 303 expresiones, 117 ejemplos, 84 localizaciones de ficha, 606 de expresión y 234 de ejemplo. Se añaden 159 expresiones y 55 ejemplos, con texto original, segmentación, categoría y rasgos cuando corresponden, AFI, glosas y traducción natural es/en. Las 42 fichas mantienen revisión 1. Todo B1.1 se preserva sin cambios individuales: 681 archivos idénticos; los cuatro JSON compartidos se amplían sin eliminar sus registros anteriores.
- 23 de las 25 intenciones comunes ya tienen ficha y mapeo (20 directos y 3 funcionales). Se incorporan `fr.pronouns.neuter`, `fr.pronouns.first-plural`, `fr.verbs.like` con notas bilingües, tal como §3. Quedan `verbs/drink` y `nouns/person` para B1.3. Los conceptos locales son 15, cuatro altas (`elision`, `h-muet-aspire`, `liaison-required`, `subject-pronouns`).
- Seis paradigmas con nueve filas y rótulos es/en: pronombres sujeto y presente de être, avoir, faire, dire, aller. Aimer/adorer y manger incluyen las nueve formas con sujeto como expresiones principales, respetando el tipo `lexeme`. El pronombre on mantiene 3SG aun con referente de primera plural; vous cortés conserva concordancia de segunda plural. Se distinguen il referencial e impersonal, ce/c’ y ça, y el sujeto experimentante de aimer. Los ejemplos de saludos, edad y residencia de B1.1 se reutilizan. Elisión y liaison se distinguen; la h aspirada no requiere pronunciación /h/. Se anticipan determinación, concordancia, infinitivo y futuro próximo sin crear fichas posteriores.
- Se añaden 19 fuentes (42 acumuladas), con evidencia y alcance individual en `sources.json`: OQLF, Universidad de Texas en Austin, TLFi/CNRTL y Le Robert; FEI A1 se reutiliza como orientación. Las páginas de être, aller, dire y on se abrieron; las otras fuentes nuevas se contrastaron mediante resultados indexados. Las reglas, selecciones de formas, traducciones y ejemplos son de redacción propia. No se atribuyen permisos de redistribución ni revisiones humanas inexistentes.
- AFI amplio fr-FR, sin romanización duplicada, sin audio: `synthesis: null`, `audioIds: []`. No se producen recursos protegidos, `standards.json` ni inventarios oficiales. La licencia y cobertura oficial por competencia siguen pendientes.

### 10.2 Evidencia y siguientes pasos

Se verificó localmente el árbol de 1 392 archivos y 1 467 registros mediante subesquemas cotejados manualmente, comprobaciones de relaciones, DAG, Unicode, glosas, rótulos, preservación exacta de B1.1 y referencias. Se reconsultó el esquema y currículo común en `main`; los blobs son los mismos registrados en §9.2; perfil `fr` todavía devolvió 404. No se ejecutó `content:verify-language` oficial: falta copia ejecutable del repositorio en el contenedor. La salida local, los cambios y la lista de altas se detallan en `informe-b1-2.md`. Mantener `draft` hasta la revisión de originales, AFI y localizaciones, la validación oficial y los derechos. No se ha modificado software, contratos transversales ni el repositorio. Próxima subentrega: B1.3, 21 fichas, solo bajo autorización posterior.


## 11. Actualización de la entrega B1.3 — 2026-12-12

La sección 10 conserva el estado histórico de B1.2. Esta actualización lo sucede sin sustituir el inventario ni el plan original. **B1.3 está redactado íntegramente y cierra B1 (63/63 fichas), en estado `draft`.** No se inicia B2.1.

### 11.1 Árbol efectivo

- 63 fichas, 491 expresiones, 175 ejemplos, 126 fichas localizadas, 982 expresiones localizadas, 350 ejemplos localizados; 27 conceptos propios y 66 fuentes.
- Los 25 conceptos comunes tienen mapeo: 22 directos y 3 funcionales anteriores. Se añaden `verbs/drink` y `nouns/person`, ambos directos. Doce conceptos propios nuevos. No equivale a cobertura del MCER A1 completo.
- `profile.groupOrder`: `hello-world`, `script-sounds`, `pronouns`, `verbs`, `nouns`, `determiners`, `numbers-quantity`, `sentences`, `interjections`, `daily-expressions`, `dialogues`; todos tienen introducción activa. Tres paradigmas nuevos (boire, indefinidos, definidos), nueve acumulados.
- 100 cardinales de 0 a 99, tres variantes regionales de recepción, contraste de números ante nombre, edades, dictado parcial ficticio; selección coherente de grafía tradicional, con nota de validez de las rectificaciones de 1990. Se amplía la introducción A1 mediante dos diálogos originales, con tratamiento de usted y familiar. Las fórmulas complejas se presentan como unidades contextualizadas, sin adelantar fichas B2.
- 1 388 archivos individuales anteriores idénticos byte a byte y cuatro JSON compartidos ampliados sin perder datos. Se mantiene revisión 1 y estado `draft`; ninguna revisión o licencia inventada.

### 11.2 Evidencia y próximos pasos

Se reconsultaron en `main` el esquema y los catálogos comunes: mismos blobs que §9.2 y §10.2; el perfil francés todavía devuelve 404. Se cotejaron las 21 fichas nuevas con las dependencias del SDD, se verificó la totalidad del inventario numérico y se ejecutaron comprobaciones locales sobre 2 193 archivos y 2 306 registros mediante subesquemas cotejados manualmente, no el verificador oficial. Fuentes nuevas registradas con alcance y evidencia en `sources.json`, incluidos OQLF, Académie française, University of Texas at Austin, FEI, TV5MONDE, Le Robert y una consulta pedagógica suplementaria de dictado telefónico. La revisión lingüística independiente, exactitud acústica, permisos de publicación y prueba oficial de integración continúan pendientes. Véase `informe-b1-3.md`. No se modifica software, arquitectura, contratos transversales ni repositorio. Siguiente subentrega: B2.1, solo por autorización posterior.
