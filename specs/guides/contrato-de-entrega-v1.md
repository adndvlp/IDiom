# Contrato de entrega de contenido v1

Cada colaboración entrega el SDD particular en `specs/languages/<id>/` y el contenido de su idioma en `content/languages/<id>/`. P01 valida el formato y las relaciones. P02 aporta los [registros y la trazabilidad del currículo común](../adrs/0003-curriculo-comun-y-orden.md). Los valores iniciales del sitio están en `content/manifest.json`.

## Archivos

Elige un solo perfil por idioma. Las [fichas compactas](idioma-en-markdown.md) pueden convivir con fichas en archivos separados dentro del mismo idioma. El lector valida los registros resultantes con el esquema v1 y rechaza identidades duplicadas.

| Ruta bajo `content/` | Datos |
| --- | --- |
| `manifest.json` | `schemaVersion: 1`, `locales` y, en el repositorio principal, `languagePolicy`. `es` encabeza la lista de locales y usa rutas sin prefijo. |
| `curriculum/groups.json`, `curriculum/concepts.json` | Arreglos de grupos y conceptos comunes. La clave de concepto es `groupId/conceptId`. |
| `locales/<locale>/ui.json` | Diccionario opcional de mensajes de interfaz. |
| `languages/<id>/idioma.md` o `languages/<id>/profile.json` | Perfil del idioma. El Markdown necesita `tag`, `groupOrder` y `availableLocales`. Admite fuentes en `sources`. |
| `languages/<id>/fichas/<group>/<card>.md` | Ficha con originales, traducciones y explicaciones. El nombre fija el ID. [Plantilla](plantilla-idioma/fichas/hello-world/saludo.md). |
| `languages/<id>/course.json`, `languages/<id>/lessons/<lesson>.md` | Curso por niveles. `course.json` fija niveles, unidades, orden de lecciones, hablantes y fichas retiradas. Cada lección reúne sus palabras, fichas, frases y diálogos en un archivo. Un idioma con curso deja vacío `groupOrder` y no usa `fichas/` ni `groups/`. [Contrato del curso](../core/course-contract-sdd.md). |
| `languages/<id>/{groups,concepts,mappings,sources,audio}.json` | Arreglos opcionales. Un grupo local tiene ID y orden. Un concepto local usa `languageId/groupId/conceptId`. Un mapeo declara su relación y las fichas que le corresponden. |
| `languages/<id>/groups/<group>/<card>.md` | Frontmatter YAML con metadatos de ficha. Escribe las explicaciones en su archivo localizado. |
| `languages/<id>/expressions/<id>.json`, `examples/<id>.json` | Un registro por archivo. Los ejemplos referencian expresiones por ID. |
| `languages/<id>/locales/<locale>/cards/<card>.md` | Frontmatter de localización y secciones de nivel 2. Se usan `Definición` o `Definition`, `Para recordar` o `Remember`, y `Nota` o `Note`. Cada `Nota` puede repetirse como sección independiente. |
| `languages/<id>/locales/<locale>/expressions/<id>.json`, `examples/<id>.json` | Traducción natural y glosas de la expresión. Localización opcional del título o la explicación de un ejemplo. |
| `languages/<id>/locales/<locale>/mapping-notes.json` | Diccionario opcional de notas de mapeo. Usa la clave declarada en `noteKey` en al menos un locale del perfil. |
| `languages/<id>/media/` | Recursos de audio identificados en `audio.json`, con extensión admitida, licencia, fuentes y SHA-256. |
| `languages/<id>/publication.json` | Selección de muestras de audio por función para verificar el candidato de publicación. |

El [JSON Schema](../../schemas/content-v1.schema.json) define los campos de cada tipo en `$defs`. Los [tipos de dominio](../../src/domain/content/types.mts) exponen el mismo contrato al código. Los nombres de archivo deben coincidir con los IDs del registro. Los campos de texto usan UTF-8 y Unicode NFC. La suma de segmentos preserva también los espacios y la puntuación. `lemmaId` referencia una ficha léxica del mismo idioma. Una glosa sin segmentos se declara `implicit`.

Un concepto puede declarar `aliases` como segmentos ASCII de su mismo grupo y namespace. Las referencias se normalizan a la identidad canónica y las colisiones se rechazan. Las fichas localizadas pueden declarar `aliases` como textos de búsqueda del locale. Una ficha publicada puede apuntar a varios conceptos y un concepto puede corresponder a varias fichas.

## Tablas de formas

Usa `paradigm` en el frontmatter de la ficha si necesitas una tabla. Declara `columnIds` en orden y `rows` como una lista de objetos con `id` y `cells`. Cada fila contiene una celda por columna. Cada celda referencia un ID de `expressionIds` de la misma ficha o usa `null` si la forma no se registró. Los IDs de fila son únicos y una expresión puede aparecer en varias celdas.

En el frontmatter de cada localización revisada incluye `paradigm.caption`, `paradigm.rowHeading`, `paradigm.columns` y `paradigm.rows`. Los últimos dos son diccionarios de etiquetas con exactamente los IDs declarados por la ficha. La revisión localizada sigue la revisión de la ficha. [Esquemas de la matriz y sus rótulos](../../schemas/content-v1.schema.json).

## Revisión y rutas

- Una ficha `reviewed` o `published`, y cada localización con uno de esos estados, lleva `review` con `reviewer`, `date` en formato `YYYY-MM-DD` y `evidence`. La revisión de una ficha documenta el original. La de su localización documenta la traducción y las ayudas de esa revisión. Una ficha publicada requiere fuentes y un ejemplo o `exampleException` justificado.
- Una expresión o un ejemplo sin `revision` usa la revisión `1`. Al cambiar el original, incrementa su revisión y actualiza las referencias de localización o audio. Una localización revisada usa el `sourceRevision` vigente. Un idioma publicado requiere fichas publicadas. Un grupo activo usa una ficha `overview` o justifica su excepción con `overviewException`.
- El sitio conservará `languageId/cardId` al mover una ficha. Registra sus grupos anteriores en `previousGroupIds` para generar redirects. Conserva la ficha retirada con `status: retired` para reservar su identidad y su ruta. `replacedBy` es opcional y apunta a otra ficha publicada o retirada del mismo idioma. Una ficha retirada sin reemplazo conserva su ruta de retiro.
- Una ficha publicada necesita al menos un locale con la ficha y todas sus expresiones revisadas. Otros locales reciben una entrada de fallback con los destinos disponibles. Las fichas en borrador y los IDs reservados `fixture-` quedan fuera de las salidas públicas.

## Markdown seguro

El cuerpo usa Markdown con párrafos, listas, citas, código, énfasis y enlaces. El HTML se conserva como texto. Para enlaces externos usa HTTP(S) con URL absoluta sin credenciales. Usa `card:languageId/cardId` como destino de un enlace para identificar una ficha. Una ficha pública enlaza a destinos publicados o retirados. Entrega imágenes y otros recursos por sus contratos de activos.

## Audio

Vincula cada audio a su expresión mediante `audioIds` y declara `textRevision`, SHA-256, licencia, fuentes y variante. Marca `verified` después de revisar la pronunciación para la revisión correspondiente. La compilación copia los recursos verificados referenciados por fichas publicadas y los sirve en una ruta con SHA-256 compartida por los locales.

Para una lectura ambigua puedes entregar audio revisado y usar `synthesis: null` para desactivar la voz del dispositivo. Si hay una variante textual para síntesis aprobada, indica `synthesis.text` y `synthesis.review` en la expresión. Usa la escritura original. Los campos de romanización y ayuda fonética se destinan a la lectura en pantalla.

## Validación en el repositorio

```sh
npm run content:validate
npm run content:generate
npm run content:generate -- --check
```

Para revisar una entrega incorporada en otra carpeta, pasa `--input <directorio>` con la misma estructura. `content:generate` acepta `--output <directorio>` para generar una vista aislada. Si la carpeta de salida ya existe debe pertenecer al generador. El código y las fuentes editoriales siguen siendo los archivos que se revisan en Git.

Por defecto, `src/generated/content/` recibe `manifest.json` con rutas, catálogo, idiomas planificados y equivalentes publicados, `curriculum.json` con la traza, los estados de mapeo y las sugerencias de incorporación, `originals.json` con originales normalizados, JSON por locale, índices de búsqueda, wrappers MDX derivados y los archivos de audio publicables. Los wrappers referencian datos normalizados y están disponibles para los paquetes de navegación y render. El build de la portada verifica y regenera este directorio.

## Verificación del piloto P11

La entrega de mandarín usa el perfil `zh-hans`, la escritura simplificada `zh-Hans` y la variante de voz `zh-CN`. Todas las fichas publicadas del curso deben tener ficha y expresiones vigentes y revisadas en español e inglés. La revisión puede hacerse con IA y lo indica en `review.reviewer` ([ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md)). El equipo editorial entrega el SDD particular y el bloque coherente de consulta. El audio es la voz del dispositivo, sin archivos.

Las grabaciones son opcionales. Si la entrega las incluye, `publication.json` usa `version: 1` y contiene `audioSamples`. Su campo `expression` identifica un audio asociado a una expresión principal de una ficha publicada. `phrase` identifica `exampleId` y `audioId`, vinculados a una expresión del ejemplo publicado. `contrast` enumera los IDs de audio que cubren el contraste revisado. Todos los archivos deben estar declarados en `audio.json` y formar parte del contenido publicable. La revisión lingüística acredita qué expresión, frase y contraste representan las grabaciones.

`npm run verify:publication` comprueba la entrega sin escribir archivos. Usa `--delivery <directorio-del-idioma>` para comprobar la carpeta que contiene el perfil de `zh-hans`. El verificador combina la entrega en memoria con el currículo, los locales y los demás idiomas del contenido base y lee las muestras desde la carpeta entregada. `--input <directorio-content>` permite elegir otra copia del contenido base o comprobar un árbol completo ya integrado.

El comando comprueba las revisiones, la disponibilidad bilingüe, las proyecciones de rutas, los índices y la integridad del audio. Con el perfil en borrador devuelve el estado pendiente y un código de salida distinto de cero. En CI, `--if-published` permite el estado pendiente durante la preparación y valida el bloque cuando se publica el perfil.

El registro de estándar se incorpora mediante el contrato de P10. Si están pendientes la fuente o el permiso, la consulta conserva el aviso de cobertura pendiente. Ejercicios y traducción libre son capacidades independientes. [Verificación de P11](../verification/P11-piloto.md).

## Integración por bloques P12

Cada entrega comprende el árbol completo del idioma tal como quedaría con el bloque nuevo. Parte del directorio vigente del idioma y conserva sus fichas anteriores. El directorio de entrega contiene `idioma.md` o `profile.json` en su raíz. El SDD particular se entrega por separado bajo `specs/languages/<id>/`.

```sh
npm run content:verify-language -- <id> --delivery <directorio-del-idioma>
```

El verificador compone el candidato en memoria con el currículo, los locales y los demás idiomas del repositorio. Se puede elegir otra copia base con `--input <directorio-content>`. Comprueba el contrato común, las referencias, la integridad del audio, las rutas históricas y las revisiones de registros previamente publicados. El informe distingue los borradores y las fichas publicadas, las localizaciones vigentes y los locales con fallback, así como los audios verificados y las ediciones de estándares presentes en el candidato.

Para trasladar una ficha conserva su ID y declara el grupo anterior. En cada entrega posterior, una ficha retirada conserva su estado `retired` y su ruta histórica. Puedes usar `replacedBy` para enlazar una ficha con ID propio. Si cambias el texto, la anotación, las lecturas o la forma sintetizada de un original publicado, incrementa su revisión y actualiza las revisiones asociadas. Incorpora los bloques revisados dentro del directorio del idioma y conserva los cambios al currículo o a la plataforma como propuestas transversales.

Las entregas se pueden verificar mientras el piloto está pendiente. La comprobación del candidato público exige P11 verificado antes de incluir idiomas adicionales. Cada idioma avanza por sus propios bloques revisados. Las ediciones de estándares pendientes conservan el estado previsto por P10. [Verificación de P12](../verification/P12-idiomas.md).
