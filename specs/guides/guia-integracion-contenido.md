# Guía de integración de contenido de idiomas para IDiom

**Para redactar una sola ficha o iniciar un idioma**, usa la [guía breve de Markdown](idioma-en-markdown.md) y la [plantilla](plantilla-idioma/). Esta guía extensa describe las entregas completas con registros separados.

**Destinatarios** Chats especializados de ChatGPT y responsables de integrar sus entregas.  
**Formato** Contrato de contenido v1 de IDiom, comprobado sobre el commit `1889955`.

Cada chat entrega el SDD particular y los archivos fuente del bloque editorial solicitado. El mantenedor verifica la entrega contra el currículo y el contenido vigente antes de incorporarla. Esta guía describe formatos y comprobaciones del repositorio. El idioma, su temario, el orden pedagógico y los contenidos concretos se desarrollan en los chats especializados.

## 1. Instrucción para el chat especializado

> Eres responsable editorial de **[idioma e ID]** para IDiom. Prepara **[bloque solicitado]** con el SDD particular, los originales del idioma y las explicaciones en español e inglés. Trabaja a partir del perfil, el currículo común y el directorio vigente que te entreguen. Usa los IDs registrados y conserva los originales, las revisiones y las rutas anteriores. Distingue la escritura original, la romanización, la ayuda fonética localizada, la glosa y la traducción natural.
>
> Devuelve el árbol completo del idioma tras integrar el bloque y el SDD en su ruta separada. Incluye la lista de altas, modificaciones, traslados y retiros. Registra las fuentes consultadas, el alcance de los permisos, las revisiones reales y los pendientes. Marca como `draft` el trabajo pendiente de revisión. Registra por separado las solicitudes de cambio al currículo común, la interfaz o el esquema.
>
> Entrega archivos Markdown y JSON completos en sus rutas exactas. Incorpora los binarios de audio únicamente cuando estén disponibles con procedencia y licencia documentadas. Si puedes ejecutar el verificador, adjunta el comando y su salida. Si trabajas solo en el chat, entrega un bloque por archivo, precedido de su ruta, y registra la validación técnica como pendiente.

Adjunta al chat esta guía, el encargo del bloque y el árbol vigente de `content/languages/<id>/` si ya existe. Para resolver campos y referencias, adjunta [el esquema v1](../../schemas/content-v1.schema.json), [el manifiesto](../../content/manifest.json), [los grupos](../../content/curriculum/groups.json) y [los conceptos](../../content/curriculum/concepts.json) del repositorio. El [SDD maestro](../idiom-sdd.md), el [currículo maestro](../curriculum/master-curriculum.md) y la [guía para el SDD particular](guia-sdd-idiomas.md) dan el contexto editorial. Ante una duda de formato, prevalecen el esquema y los resultados del validador sobre los ejemplos ilustrativos.

## 2. Entrega y responsabilidades

```text
entrega/
├── specs/languages/<id>/<id>-sdd.md
└── content/languages/<id>/
    ├── profile.json
    ├── groups.json                         # Grupos propios, opcional
    ├── concepts.json                       # Conceptos propios, opcional
    ├── mappings.json                       # Mapeos, opcional
    ├── sources.json                        # Fuentes citadas
    ├── audio.json                          # Metadatos de audio, si hay archivos
    ├── publication.json                    # Selección de muestras del candidato de mandarín
    ├── groups/<grupo>/<ficha>.md           # Original de la ficha, solo frontmatter
    ├── expressions/<expresion>.json        # Una expresión por archivo
    ├── examples/<ejemplo>.json             # Un ejemplo por archivo
    ├── locales/<locale>/
    │   ├── cards/<ficha>.md                 # Título, explicación y términos de búsqueda
    │   ├── expressions/<expresion>.json    # Traducción natural y glosas
    │   ├── examples/<ejemplo>.json         # Título o explicación del ejemplo, opcional
    │   └── mapping-notes.json              # Notas de mapeo, opcional
    └── media/<archivo>                     # Binarios declarados en audio.json
```

La raíz que recibe el verificador de un idioma es la carpeta que contiene `profile.json`. La entrega representa el **árbol completo resultante de ese idioma**, incluidos los archivos vigentes que el bloque conserva. Omite carpetas y archivos opcionales sin contenido. Mantén el SDD, el resumen de cambios, las evidencias y los informes fuera del árbol de contenido. El lector rechaza los archivos ajenos al contrato dentro de la carpeta del idioma.

El SDD particular registra variante, escritura, criterios editoriales, orden propuesto, mapeo al currículo común, bloques, fuentes y pendientes. La explicación de cada ficha va en sus localizaciones. Los cambios a `content/manifest.json`, `content/curriculum/`, `content/locales/`, el esquema y la plataforma se proponen por separado al mantenedor. Si faltan etiquetas de interfaz para un idioma o grupo nuevo, indica las claves `language.<id>.label` o `group.<id>.label` y sus textos en español e inglés en esa propuesta. Los archivos generados pertenecen al compilador.

## 3. Identidad, estados y currículo

### Identidad del idioma y de las fichas

- Usa IDs ASCII en minúscula con guiones. El patrón de nombres es `^[a-z0-9]+(?:-[a-z0-9]+)*$`. El nombre del directorio o archivo debe coincidir con el ID declarado en el registro. El prefijo `fixture-` está reservado a pruebas.
- La identidad pública de una ficha es `<idioma>/<ficha>`. El ID de ficha es único en todo el idioma, aunque haya varios grupos. Los IDs de expresiones, ejemplos, fuentes y audio se resuelven en sus colecciones del mismo idioma. Las localizaciones conservan el ID del original y se distinguen por `locale`.
- `profile.json` requiere `id`, `tag`, `script`, `direction`, `voiceLocales`, `defaultReadingSystems`, `status`, `groupOrder` y `availableLocales`. Usa etiquetas BCP 47 canónicas para `tag`, `voiceLocales` y los locales. `script` es un código de escritura de cuatro letras y `direction` es `ltr` o `rtl`.
- El perfil del piloto usa ID `zh-hans`, etiqueta `zh-Hans`, escritura `Hans` y variante de voz `zh-CN`. Las lenguas de explicación disponibles en el sitio son `es` y `en`. `availableLocales` declara cuáles incluye el perfil.

### Revisión y rutas

| Estado | Uso editorial |
| --- | --- |
| `draft` | Trabajo en preparación. Es el estado para borradores, traducciones pendientes y muestras técnicas. |
| `reviewed` | Contenido con revisión documentada. Las localizaciones con este estado cuentan como revisadas cuando corresponden a la versión vigente. |
| `published` | Candidato público a integrar por el mantenedor. Una ficha necesita este estado y un perfil publicado para generar su entrada pública. |
| `retired` | Retiro con identidad conservada. El compilador mantiene la ruta histórica y puede enlazar el reemplazo. |

Las fichas y localizaciones con estado `reviewed` o `published` llevan `review` con `reviewer`, `date` de calendario en formato `YYYY-MM-DD` y `evidence`. Usa exclusivamente revisiones que ya ocurrieron. La revisión de la ficha cubre el original. La de cada localización cubre su explicación, traducción y anotaciones.

Las fichas declaran `revision` a partir de `1`. Las expresiones y ejemplos usan `1` si omiten ese campo. Si cambia un original publicado, incrementa su revisión y revisa sus dependencias. Esto incluye cambios en texto, idioma, segmentos, lecturas o texto de síntesis de una expresión, en las expresiones de un ejemplo o en el tipo, las expresiones, los ejemplos o el paradigma de una ficha. Una localización revisada usa `sourceRevision` igual a su original inmediato. Actualiza revisiones vinculadas después de comprobar los cambios. Un borrador puede conservar una revisión anterior mientras está pendiente.

Al mover una ficha, conserva su ID y agrega el grupo anterior a `previousGroupIds`, junto con los que ya estaban registrados. Al retirarla, conserva el archivo, sus rutas históricas y su estado `retired` en las entregas posteriores. Si declaras `replacedBy`, usa el ID de otra ficha publicada o retirada del mismo idioma. Conserva los registros históricos y evita cadenas cíclicas. El compilador obtiene las rutas a partir del grupo, el idioma y el locale.

Con montaje en raíz, la ruta de consulta es `/apuntes/<idioma>/<grupo>/<ficha>/` en español y `/en/apuntes/<idioma>/<grupo>/<ficha>/` en inglés. Para enlazar desde el contenido usa la identidad `card:idioma/ficha` que conserva su referencia cuando la ficha cambia de grupo.

### Grupos, conceptos y mapeos

- Usa los grupos comunes que correspondan. Cada grupo activo de una ficha debe figurar en `profile.groupOrder`. Cada grupo de ese orden requiere una ficha `overview` activa o una excepción registrada en el grupo. Si el grupo tiene fichas publicadas, su introducción también debe estar publicada, salvo excepción. Declara grupos propios en `groups.json` con `id`, `order` entero y, cuando proceda, `overviewException`. Respeta los IDs de los grupos comunes.
- Referencia conceptos comunes como `grupo/concepto`. Los conceptos propios se declaran en `concepts.json` con `id`, `groupId`, `prerequisites`, `order`, `kind` e `intent`. Su clave es `idioma/grupo/concepto`. `aliases` es opcional, dentro del mismo grupo y espacio de IDs. Usa la clave canónica en las entregas nuevas.
- Las dependencias de conceptos usan claves de concepto. `prerequisites` de una ficha y `prerequisiteIds` de un ejemplo usan IDs locales de ficha. Cada referencia debe existir. Las dependencias de conceptos y fichas deben ser acíclicas.
- Un registro de `mappings.json` lleva `conceptId`, `relation`, `cardIds` y, cuando proceda, `noteKey`. Cada ficha referida declara el concepto en `conceptIds`. Usa `direct`, `functional`, `partial` o `not-applicable`. La ausencia lingüística documentada usa `not-applicable` y `cardIds: []`. Las demás relaciones requieren al menos una ficha. `functional`, `partial` y `not-applicable` requieren `noteKey`. Declara el texto de esa clave en `locales/<locale>/mapping-notes.json` en al menos un locale del perfil. Si una intención todavía está pendiente de trabajo, conserva el mapeo pendiente dejando la entrada sin declarar.

## 4. Formato de fichas, expresiones y ejemplos

| Archivo | Campos y uso |
| --- | --- |
| `groups/<grupo>/<ficha>.md` | Frontmatter YAML delimitado por `---`. Requiere `id`, `languageId`, `groupId`, `kind`, `status`, `conceptIds`, `prerequisites`, `expressionIds`, `exampleIds`, `sourceIds` y `revision`. El cuerpo se deja vacío. Los valores de `kind` son `overview`, `lexeme`, `expression`, `rule`, `paradigm`, `script`, `sound` y `dialogue`. |
| `expressions/<id>.json` | Requiere `id`, `languageId`, `text`, `lang`, `readings`, `segments`, `audioIds` y `sourceIds`. `lang` debe ser compatible con el idioma y la escritura del perfil. `register` es opcional y usa `neutral`, `formal`, `informal` u `other`. |
| `examples/<id>.json` | Requiere `id`, `expressionIds` con al menos una expresión, `prerequisiteIds` y `sourceIds`. El orden de `expressionIds` preserva la secuencia del ejemplo. Añade el título o la explicación en las localizaciones. |
| `locales/<locale>/cards/<id>.md` | Frontmatter con `cardId`, `locale`, `title`, `status`, `sourceRevision` y `searchTerms`. `aliases` es opcional para términos alternativos de búsqueda. En el cuerpo, usa `## Definición` o `## Definition` una vez. Puedes añadir `## Para recordar` o `## Remember` una vez y `## Nota` o `## Note` repetidas. Cada sección tiene contenido. |
| `locales/<locale>/expressions/<id>.json` | Requiere `expressionId`, `locale`, `status`, `sourceRevision`, `naturalTranslation` y `glosses`. `learnerReadings` es opcional. |
| `locales/<locale>/examples/<id>.json` | Si se entrega, requiere `exampleId`, `locale`, `status`, `sourceRevision` y al menos uno entre `title` y `explanation`. |

Guarda los textos en **UTF-8 y Unicode NFC**. Usa únicamente los campos admitidos por el esquema. Para los campos de lista obligatorios sin datos que lo permitan, usa `[]`. Los IDs se comparan exactamente. En YAML, escribe los valores ambiguos entre comillas y entrega claves únicas, sin referencias compartidas mediante anclas.

### Original y anotación

1. Conserva `text` en la escritura del idioma. La concatenación de `segments[].text` debe ser idéntica, incluidos espacios, saltos y puntuación. Cada segmento tiene `id`, `text` y `kind` igual a `word`, `morpheme`, `space`, `punctuation` u `other`.
2. Para anotar, usa `pos` y, si aporta información, `features` como diccionario de textos. `lemmaId` referencia una ficha `lexeme` del mismo idioma. `conceptIds` de segmento usa claves de concepto válidas. El render asigna colores a partir de las categorías que reconoce. [Categorías del render](../../src/domain/reading/annotations.mts).
3. En `readings`, registra `system` y `value`. Puedes vincular la lectura a segmentos mediante `segmentIds`. La romanización del original se comparte entre locales. Para ayudas de pronunciación adaptadas al español o inglés, usa `learnerReadings` de la localización con `text` y, si procede, `note` y `segmentIds`.
4. Escribe la traducción natural en `naturalTranslation`. Cada glosa declara `segmentIds`, `text` y `kind` con valor `meaning`, `function` o `implicit`. Pueden compartir segmentos o abarcar varios. Reserva `segmentIds: []` para una glosa `implicit`.

### Explicaciones y tablas

El primer encabezado de nivel 2 inicia el cuerpo localizado. Usa Markdown con párrafos, listas, citas, encabezados subordinados, énfasis, código y enlaces. Para una referencia interna usa `[texto](card:idioma/ficha)`. Los destinos de una explicación pública deben estar publicados o retirados. Los enlaces externos usan URL HTTP(S) absoluta sin credenciales. El compilador trata el HTML como texto. Mantén las imágenes, los scripts y el MDX fuera de estas fuentes.

Para una tabla de formas, declara `paradigm` en el frontmatter original. Incluye `columnIds` y `rows`. Cada fila lleva `id` y `cells` con una entrada por columna. Cada celda usa un ID de `expressionIds` de la ficha o `null`. En el frontmatter de cada localización revisada incluye `paradigm.caption`, `rowHeading`, `columns` y `rows`. Los diccionarios de rótulos deben cubrir exactamente los IDs del original.

## 5. Fuentes, audio y candidato público

En `sources.json` entrega un arreglo. Cada fuente requiere `id`, `title`, `checkedAt`, `scope` y `evidence`. Según corresponda, registra `url` absoluta HTTP(S), `author`, `edition` y `license`. Indica qué parte consultaste y qué material puedes usar o redistribuir. Para una fuente pendiente, deja constancia en el SDD o en el resumen de revisión. Conserva como borrador el contenido que depende de ella.

Si la entrega incluye audio, coloca cada binario en `media/` y agrega su registro en `audio.json`. Usa los campos `id`, `expressionId`, `lang`, `textRevision`, `kind` (`recorded` o `generated`), `path`, `sha256`, `voiceId`, `license`, `sourceIds` y `verified`. Los formatos admitidos son `mp3`, `ogg`, `opus`, `wav`, `m4a` y `webm`. Usa nombres de archivo en minúsculas con el patrón de ID y rutas relativas a la carpeta del idioma, como `media/muestra.wav`.

- Agrega el ID del audio en `audioIds` de la expresión. El registro de audio debe referirse a esa misma expresión. Incluye al menos una fuente y la licencia concreta del archivo. Registra la variante, la procedencia de la grabación o la voz usada y el permiso de distribución.
- Calcula SHA-256 sobre los bytes finales, en 64 caracteres hexadecimales minúsculos. En macOS puedes usar `shasum -a 256 <archivo>`. Cada audio declarado debe entregarse como archivo regular con el hash correcto. Marca `verified: true` solo con revisión real, variante compatible y `textRevision` vigente.
- Para que la síntesis del dispositivo use una variante textual revisada, añade `synthesis: {text, review}` a la expresión con escritura original. Usa `synthesis: null` cuando deba quedar desactivada para esa expresión. Mantén la romanización y la ayuda fonética en sus campos de lectura.

### Candidato de integración

Una ficha pública requiere perfil y ficha en `published`, revisión, fuentes, un ejemplo o `exampleException` justificado y al menos un locale vigente. Para que una ficha se lea en un locale, se necesita su localización vigente y revisada y la de **todas** las expresiones que usa, tanto las principales como las de los ejemplos. El título o explicación localizado del ejemplo es opcional. El compilador muestra un aviso de localización pendiente en los locales restantes. Los enlaces y referencias de consulta se derivan del contenido vigente.

Para el piloto `zh-hans`, entrega todas las fichas públicas del bloque y sus expresiones revisadas en `es` y `en`. Su `publication.json` declara `version: 1` y `audioSamples` con `expression` (ID de audio de una expresión principal), `phrase` (objeto con `exampleId` y `audioId` de una expresión del ejemplo) y `contrast` (arreglo no vacío de IDs de audio distintos entre sí). Las muestras corresponden a fichas públicas y se entregan con revisión y archivos verificables. Su función lingüística se documenta en la evidencia editorial.

`exercises.json` y `standards.json` son extensiones reconocidas por el lector. Prepara esos archivos solo si el mantenedor los incluye en el encargo. El bloque editorial base puede omitirlos. La traducción libre se habilita por dirección y por entorno desde el registro de la plataforma. Las traducciones naturales editoriales se entregan en sus archivos de localización.

## 6. Ejemplo técnico mínimo en borrador

Este árbol usa registros sintéticos para probar el formato. Los ocho archivos se verificaron con `content:verify-language`, `content:validate` y `content:generate` en una copia aislada. Conserva el prefijo de prueba y el estado `draft`.

### `profile.json`

```json
{
  "id": "zh-hans",
  "tag": "zh-Hans",
  "voiceLocales": ["zh-CN"],
  "script": "Hans",
  "direction": "ltr",
  "defaultReadingSystems": ["pinyin"],
  "status": "draft",
  "groupOrder": ["hello-world"],
  "availableLocales": ["es", "en"]
}
```

### `groups/hello-world/fixture-intro.md`

```markdown
---
id: fixture-intro
languageId: zh-hans
groupId: hello-world
kind: overview
status: draft
conceptIds: []
prerequisites: []
expressionIds: [fixture-texto]
exampleIds: [fixture-ejemplo]
sourceIds: []
revision: 1
---
```

### `expressions/fixture-texto.json`

```json
{
  "id": "fixture-texto",
  "languageId": "zh-hans",
  "text": "甲。",
  "lang": "zh-Hans",
  "revision": 1,
  "readings": [],
  "segments": [
    {"id": "s1", "text": "甲", "kind": "word"},
    {"id": "s2", "text": "。", "kind": "punctuation"}
  ],
  "audioIds": [],
  "synthesis": null,
  "sourceIds": []
}
```

### `examples/fixture-ejemplo.json`

```json
{
  "id": "fixture-ejemplo",
  "expressionIds": ["fixture-texto"],
  "prerequisiteIds": [],
  "sourceIds": [],
  "revision": 1
}
```

### `locales/es/cards/fixture-intro.md`

```markdown
---
cardId: fixture-intro
locale: es
status: draft
sourceRevision: 1
title: Muestra técnica
searchTerms: [muestra]
---
## Definición

Registro sintético para comprobar la integración.
```

### `locales/en/cards/fixture-intro.md`

```markdown
---
cardId: fixture-intro
locale: en
status: draft
sourceRevision: 1
title: Technical sample
searchTerms: [sample]
---
## Definition

Synthetic record for checking integration.
```

### `locales/es/expressions/fixture-texto.json`

```json
{
  "expressionId": "fixture-texto",
  "locale": "es",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Etiqueta sintética de prueba.",
  "glosses": []
}
```

### `locales/en/expressions/fixture-texto.json`

```json
{
  "expressionId": "fixture-texto",
  "locale": "en",
  "status": "draft",
  "sourceRevision": 1,
  "naturalTranslation": "Synthetic test label.",
  "glosses": []
}
```

## 7. Validación y devolución al mantenedor

Desde la raíz del repositorio, usa la versión de Node de `.node-version`. El primer comando verifica un bloque aislado junto al currículo, los locales y los demás idiomas vigentes, sin escribir la entrega en el proyecto. Sustituye el ID y la ruta por los del bloque.

```sh
npm run content:verify-language -- zh-hans --delivery /ruta/entrega/content/languages/zh-hans
```

El informe indica estado del perfil, fichas publicadas, revisadas, en borrador y retiradas, localizaciones vigentes y pendientes, audios verificados en la proyección pública y ediciones de estándares registradas. Si el idioma ya existía, también comprueba el historial de rutas y las revisiones de los originales publicados. Para comparar con otra copia del contenido base, añade `--input /ruta/copia-content`.

Para ejecutar la comprobación de publicación del piloto sobre la misma carpeta del idioma, usa este comando.

```sh
npm run verify:publication -- --delivery /ruta/entrega/content/languages/zh-hans
```

Cuando el mantenedor incorpore el candidato a una copia con el árbol completo de `content/`, puede validar, generar y comprobar ese artefacto. Usa rutas separadas para fuentes y salida. El generador reconoce sus propias carpetas a través de un marcador.

```sh
npm run content:validate -- --input /ruta/candidato/content
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada
npm run content:generate -- --input /ruta/candidato/content --output /ruta/vista-generada --check
npm run verify:publication -- --input /ruta/candidato/content
```

`verify:publication` comprueba el candidato de mandarín con las fichas bilingües y, si existen, las muestras de audio. Un piloto en `draft` devuelve el estado pendiente. `--if-published` permite ese estado durante la preparación mientras el catálogo carece de otros idiomas publicados. Para ampliar el catálogo público se requiere el piloto validado. [Contrato de entrega v1](contrato-de-entrega-v1.md).

Antes de devolver un bloque, comprueba estos puntos.

- Entrega el árbol completo del idioma, el SDD separado y un resumen de altas, cambios, traslados y retiros.
- Revisa IDs de archivo, referencias, orden de grupos y fichas introductorias antes de ejecutar el verificador.
- Comprueba que cada original publicado tenga fuentes, un ejemplo o una excepción y sus localizaciones vigentes. Conserva el bloque en borrador cuando falten revisiones.
- Comprueba los hashes de los audios y adjunta la procedencia y las condiciones de distribución reales.
- Indica los comandos ejecutados, su salida, los pendientes editoriales y los cambios transversales que debe decidir el mantenedor. La validación técnica se registra junto a las revisiones lingüísticas y de derechos.
