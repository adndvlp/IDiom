# Guía editorial y formato de contenido

Para empezar con dos archivos y mantener juntas las traducciones de cada ficha, consulta [Un idioma en dos archivos Markdown](idioma-en-markdown.md).

Finalidad: encontrar un concepto, entenderlo en pocas líneas, escucharlo y ver cómo se usa en una expresión concreta. Escribir para consulta, no capítulos largos. Explicaciones en la lengua seleccionada, texto original intacto; significados naturales, no traducir palabra por palabra como sustituto. Registro, dialecto, género y formalidad donde cambien uso. Ejemplos originales y contextualizados, con notas breves de errores habituales y prerequisitos, reutilizar conceptos anteriores. No introducir construcciones incorrectas para evitar anticipar gramática.

## Ejemplo del formato v1

Sigue el [contrato de entrega v1](contrato-de-entrega-v1.md) para preparar y verificar los archivos.

El curso de mandarín usa el formato de lecciones del [contrato del curso](../core/course-contract-sdd.md). El ejemplo siguiente explica el formato de archivos separados.

Ejemplo ilustrativo `zh-hans` / saludo simple; no es una ficha publicada, ni revisión lingüística independiente. El autor debe aportar fuentes concretas, revisión y archivos localizados antes de publicar.

Ruta `content/languages/zh-hans/groups/hello-world/hello.md`:

```markdown
---
id: hello
languageId: zh-hans
groupId: hello-world
kind: expression
status: draft
conceptIds: [hello-world/hello]
prerequisites: []
expressionIds: [hello-neutral]
exampleIds: []
sourceIds: []
revision: 1
---
```

El concepto `hello-world/hello` debe existir en el registro del P02 antes de integrar la muestra (es ampliación opcional del núcleo). Un ejemplo vacío se admite en borrador; una ficha publicada necesita ejemplo o justificación y fuentes. Texto de `expressions/hello-neutral.json`:

```json
{
  "id": "hello-neutral",
  "languageId": "zh-hans",
  "text": "你好",
  "lang": "zh-Hans",
  "readings": [{"system":"pinyin","value":"nǐ hǎo"}],
  "segments": [
    {"id":"s1","text":"你","kind":"word","pos":"pronoun"},
    {"id":"s2","text":"好","kind":"word","pos":"adjective"}
  ],
  "audioIds": [],
  "register": "neutral",
  "sourceIds": []
}
```

`locales/es/cards/hello.md`:

```markdown
---
cardId: hello
locale: es
title: Hola
status: draft
sourceRevision: 1
searchTerms: [hola, saludo, ni hao]
---
## Definición
Saludo de uso general.
## Para recordar
Aprende la expresión como una unidad; la traducción natural no es la suma literal de las palabras.
## Nota
La pronunciación en habla conectada puede diferir de los tonos léxicos escritos; explicar con una fuente y audio revisado.
```

`locales/en/cards/hello.md` sigue los mismos campos, título Hello, definición A general greeting, recordatorio y nota localizados; el autor lo entregará completo. Localización de la expresión `locales/es/expressions/hello-neutral.json`:

```json
{
  "expressionId":"hello-neutral", "locale":"es", "naturalTranslation":"Hola",
  "glosses":[{"segmentIds":["s1"],"text":"tú","kind":"meaning"},{"segmentIds":["s2"],"text":"bien / bueno","kind":"meaning"}],
  "status":"draft", "sourceRevision":1
}
```

El archivo en inglés usa `locale: en`, traducción natural Hello y glosas you / good or well. No copies una aproximación fonética española al inglés. P01 transforma el cuerpo Markdown en `CardLocalization` y JSON en los demás tipos. No infieras significados de encabezados ni colores. Claves estables ASCII. Añade un ejemplo en `examples/` con título localizado, IDs de expresiones, fuentes y prerrequisitos (si no procede un ejemplo independiente, justifica). Un paradigma se representa como filas de persona/número/forma/contexto, no como código; si falta una categoría, explica su equivalente funcional. Un diálogo ordena turnos, hablantes e IDs de expresiones, sin alineación forzada.

## Review checklist before delivery

- Verify native spelling, grammar, sense, usage and variety against sources; log reviewer and date. Correct subject pronouns vs object and apostrophes in original seed; no silent reproduction of mistakes. Do not mark automatic translation as reviewed.
- Every card, expression, example and asset has stable ID; segment concatenation equals original; glosas reference valid segments; translation natural localized; search includes original script and standard romanization when appropriate.
- All groups have overview or justified exception, dependencies exist, routes not duplicated, examples reuse prior concepts where reasonable. Anticipated concepts noted and linked when published.
- Audio is generated or recorded with legal provenance and review; distinguish synthetic voice and asset; no simulated playback. Guide adapted to locale is approximate and optional, not a substitute for IPA/standard romanization or audio.
- Localizations refer to exact revision, standards refer to exact edition, evidence scoped to competency; do not claim a level based on visits.
- Each source has actual consulted scope and license/permissions where necessary. No copying material without rights. Validate schema, regenerate, review preview on mobile/desktop, then mark reviewed/published only with evidence.

Entrega por bloques en rutas propias; contenido Markdown y JSON, sin editar generados ni componentes. Un paquete de contenido puede tener muchas fichas, pero se integra bajo un único contrato.
