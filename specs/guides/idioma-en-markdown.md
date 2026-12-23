# Un idioma en dos archivos Markdown

Esta guía sirve para fichas sueltas. Un curso por niveles, como el de mandarín, se escribe con `course.json` y un archivo por lección, según el [contrato del curso](../core/course-contract-sdd.md).

Para empezar, copia la [plantilla](plantilla-idioma/). Contiene un borrador de portugués para practicar el formato. Puedes verificarlo desde la raíz de IDiom sin incorporarlo al catálogo.

```sh
npm run content:verify-language -- pt --delivery specs/guides/plantilla-idioma
```

El resultado esperado es **una ficha en borrador y cero publicadas**. Para empezar un idioma nuevo, copia la plantilla a una carpeta libre. Sustituye `pt` por el ID que elijas, en minúsculas, con números o guiones si hacen falta.

```sh
test ! -e content/languages/pt && cp -R specs/guides/plantilla-idioma content/languages/pt
```

1. En [`idioma.md`](plantilla-idioma/idioma.md), indica `tag`, la variante que se aprende, `groupOrder`, los [grupos](../../content/curriculum/groups.json) que usarás en orden, y `availableLocales`, los idiomas en que explicarás las fichas. Hoy puedes usar `es` y `en`. La escritura y dirección se deducen de la etiqueta. Puedes precisar `script` y `direction`.
2. En [`fichas/hello-world/saludo.md`](plantilla-idioma/fichas/hello-world/saludo.md), cambia el original, el ejemplo y las explicaciones. Conserva un `kind: overview` como introducción de cada grupo. Al abrir otro grupo común, añádelo a `groupOrder`.
3. Ejecuta `npm run content:validate`. La carpeta ya determina el idioma. El catálogo, la búsqueda y las rutas se preparan en el proceso habitual cuando haya fichas publicables.

## Añadir una ficha

Guarda un archivo nuevo en `fichas/<grupo>/<id>.md`, incluso si el idioma usa `profile.json`. Por ejemplo, `fichas/hello-world/despedida.md` puede empezar solo en español.

```markdown
---
kind: expression
prerequisites: [saludo]
expression: "Até amanhã!"
example: "Até amanhã, Ana!"
locales:
  es:
    title: Despedirse hasta mañana
    translation: "¡Hasta mañana!"
    example: "¡Hasta mañana, Ana!"
---

## es

Termina la clase y mañana volverás a ver a Ana. Dile **Até amanhã!** al salir.

Prueba a despedirte de otra persona cambiando el nombre del ejemplo.
```

- Elige `kind` entre `overview`, `lexeme`, `expression`, `rule`, `paradigm`, `script`, `sound` y `dialogue`. `prerequisites` es opcional y usa IDs de fichas del mismo idioma.
- Por cada entrada de `locales` escribe `title` y un encabezado como `## es`. Si incluyes `expression`, tradúcela en `translation`. Si incluyes `example`, tradúcelo en `example`. Puedes omitir cada pareja entera. También caben `remember`, `notes` y `searchTerms` en cada idioma de explicación.
- Mantén estables el directorio del idioma y el nombre del archivo. La identidad del ejemplo anterior es `pt/despedida`. El título traducido puede cambiar. Al mover una ficha publicada conserva su ID y registra `previousGroupIds`.

## Instrucción corta para un modelo

> Escribe solo el Markdown de `fichas/<grupo>/<id>.md` siguiendo el ejemplo adjunto. Enseña <tema> en <idioma> desde cero. Da una situación concreta, un ejemplo y una práctica breve. Explica en <es, en o ambos>. Usa solo estas fichas como conocimientos previos <IDs>. Omite los campos de estado y revisión. Deja las dudas fuera del archivo y conserva los IDs existentes.

Para una ficha corriente basta con enviar el ejemplo, el encargo y los IDs pertinentes. El responsable del idioma integra el archivo en la carpeta vigente y conserva el SDD particular para la entrega editorial.

## Cuando necesites más detalle

`expression` y `example` también aceptan un objeto de expresión v1 con `text` y opciones como `readings`, `segments`, `register` o `audioIds`. En cada locale, `translation` y `example` admiten `naturalTranslation`, `glosses` y `learnerReadings`. Por ejemplo, estas son dos partes de la ficha de saludo.

```yaml
expression:
  text: "Olá!"
  segments:
    - {id: saludo, text: "Olá", kind: word}
    - {id: fin, text: "!", kind: punctuation}
```

```yaml
# Dentro de locales.es
translation:
  naturalTranslation: "¡Hola!"
  glosses:
    - {segmentIds: [saludo], kind: meaning, text: hola}
```

Sin segmentos se conserva el texto completo en `full`. La expresión recibe el ID `<id>-text`. El ejemplo y su expresión reciben `<id>-example` en sus respectivas colecciones. Para reutilizar varias expresiones o ejemplos usa `expressionIds` en lugar de `expression` o `exampleIds` en lugar de `example` y conserva sus registros v1. Los IDs duplicados se rechazan.

## Revisión editorial

El perfil, la ficha y cada explicación empiezan en `draft`. La ficha parte de `revision: 1`. Puedes declarar `sources` en `idioma.md` como lista de fuentes v1 y citar sus IDs con `sourceIds` en la ficha. Los originales incluidos comparten la revisión y las fuentes de la ficha.

Una revisión lingüística documenta el original y el ejemplo. Cada bloque localizado revisado necesita `status`, `sourceRevision` y su propio `review` con evidencia que abarque también sus traducciones. Si cambia el original, incrementa `revision` y vuelve a revisar los bloques antes de actualizar `sourceRevision`. Para integrar una entrega completa sigue el [contrato v1](contrato-de-entrega-v1.md#revisión-y-rutas). La validación técnica deja pendiente la comprobación lingüística.
