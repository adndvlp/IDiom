# Contrato de contenido e identidad — P01

## 1. Principios y propiedad

El currículo registra intenciones compartidas y familias lingüísticas; las fichas pertenecen a un idioma objetivo y variante. Las traducciones y glosas dependen del contexto y de la lengua de explicación; no se deduce una traducción exacta de un ID común. Un ID común no obliga a equivalencia morfológica. Los idiomas añaden extensiones con namespace propio. Los registros publicados no cambian de identidad al mover, renombrar, traducir o corregir una ficha. Las relaciones entre lenguas pueden ser 1:n, n:1 o ninguna. Distinguir concepto ausente como categoría, equivalente funcional, sin revisar y no aplicable. No hacer pasar una carencia editorial por ausencia lingüística.

Un idioma organizado como curso se escribe con el [contrato del curso](course-contract-sdd.md), que se compila a los registros de este contrato.

## 2. Esquema normativo conceptual (TypeScript)

```ts
type Id = string; // ASCII lowercase [a-z0-9]+(-[a-z0-9]+)* en segmentos
type LangTag = string; // BCP 47 canónico, validar con Intl + registro
type Locale = string;
type Status = 'draft'|'reviewed'|'published'|'retired';
type Kind = 'overview'|'lexeme'|'expression'|'rule'|'paradigm'|'script'|'sound'|'dialogue';
type Relation = 'direct'|'functional'|'partial'|'not-applicable';
interface LanguageProfile {
  id: Id; tag: LangTag; voiceLocales: LangTag[]; script: string;
  direction: 'ltr'|'rtl'; defaultReadingSystems: string[];
  status: Status; groupOrder: Id[]; availableLocales: Locale[];
}
interface UniversalConcept {
  id: Id; groupId: Id; prerequisites: Id[]; order: number;
  kind: Kind; intent: string; // internal, not a translation source
}
interface ConceptMapping {
  conceptId: Id; relation: Relation; cardIds: Id[];
  noteKey?: string; // required for partial/functional/not-applicable
}
interface Paradigm {
  columnIds: Id[];
  rows: {id: Id; cells: (Id | null)[]}[];
}
interface ParadigmLabels {
  caption: string; rowHeading: string;
  columns: Record<Id, string>; rows: Record<Id, string>;
}
interface Card {
  id: Id; languageId: Id; groupId: Id; kind: Kind; status: Status;
  conceptIds: Id[]; prerequisites: Id[]; expressionIds: Id[];
  exampleIds: Id[]; sourceIds: Id[]; revision: number;
  replacedBy?: Id; // retired only
  paradigm?: Paradigm;
}
interface Expression {
  id: Id; languageId: Id; text: string; lang: LangTag;
  readings: {system: string; value: string; segmentIds?: Id[]}[];
  segments: Segment[]; audioIds: Id[];
  synthesis?: {text: string; review: {reviewer: string; date: string; evidence: string}} | null;
  register?: 'neutral'|'formal'|'informal'|'other';
  sourceIds: Id[];
}
interface Segment {
  id: Id; text: string; // concatenate ALL segments in order including spaces/punctuation
  kind: 'word'|'morpheme'|'space'|'punctuation'|'other';
  pos?: string; features?: Record<string,string>; lemmaId?: Id;
  conceptIds?: Id[];
}
interface CardLocalization {
  cardId: Id; locale: Locale; title: string; definition: string;
  remember?: string; notes?: string[]; searchTerms: string[];
  status: Status; sourceRevision: number;
  paradigm?: ParadigmLabels;
}
interface ExpressionLocalization {
  expressionId: Id; locale: Locale; naturalTranslation: string;
  glosses: {segmentIds: Id[]; text: string; kind: 'meaning'|'function'|'implicit'}[];
  learnerReadings?: {segmentIds?: Id[]; text: string; note?: string}[];
  status: Status; sourceRevision: number;
}
interface Example {
  id: Id; expressionIds: Id[]; prerequisiteIds: Id[];
  sourceIds: Id[]; // localized title and explanatory prose separately
}
interface Source {
  id: Id; title: string; url?: string; author?: string;
  edition?: string; checkedAt: string; scope: string;
  license?: string; evidence: string;
}
interface AudioAsset {
  id: Id; expressionId: Id; lang: LangTag; textRevision: number;
  kind: 'recorded'|'generated'; path: string; sha256: string;
  voiceId: string; license: string; sourceIds: Id[];
  verified: boolean;
}
```

Identidad global de ficha = `languageId/cardId`, de concepto común = `groupId/conceptId`; referencias completas en manifiestos. IDs de fichas únicos por idioma (no dependen del grupo), de expresiones, ejemplos y recursos únicos por idioma; IDs de segmento únicos dentro de expresión. Si cambia sentido, crear nueva expresión o ficha; si cambia ortografía correcta sin cambiar sentido, incrementar revisión y revalidar audio, traducciones, ejercicios. Los redirects no reutilizan IDs retirados. `ConceptMapping` se almacena por idioma y concepto completo; los ejemplos y expresiones pueden reutilizarse en varias fichas sin copiar sus textos.

## 3. Fuente editorial y compilación

La [entrada compacta en Markdown](../guides/idioma-en-markdown.md) de P14 permite elegir `idioma.md` como perfil y escribir fichas completas en `fichas/<grupo>/<id>.md`. El lector normaliza ambas formas de autoría a `LanguageBundle` antes de validar. Los consumidores comparten esquema, identidades, rutas y condiciones de publicación. Véase la [ADR 0013](../adrs/0013-autoria-markdown.md).

Propuesta de layout versionado: `content/curriculum/{groups,concepts}.json`, `content/languages/<id>/profile.json`, `mappings.json`, `groups/<group>/<card>.md`, `expressions/<id>.json`, `examples/<id>.json`, `sources.json`, `audio.json`, `exercises.json` y `standards.json` opcionales; `content/locales/<locale>/ui.json`, `content/languages/<id>/locales/<locale>/cards/<card>.md`, `expressions/<id>.json`, `examples/<id>.json`. Grupos y ejemplos se ordenan por manifiesto, no por nombre de archivo. Markdown de ficha base contiene frontmatter de metadatos y referencias, sin copiar registros; Markdown localizado contiene campos delimitados (Definición, Para recordar, Nota) y título/frontmatter. No aceptar MDX ejecutable de contribuyentes como datos; Markdown sanitizado con lista permitida. Las guías detallan ejemplo. P01 define JSON Schema equivalente y parser; `npm run content:validate` y `content:generate` serán scripts obligatorios. IDs de prueba con namespace `fixture-` excluidos de producción.

Pipeline: parse UTF-8 → validar esquema → resolver referencias y DAG → revisar cobertura/localizaciones/estados → emitir AST o JSON normalizado, wrappers MDX, índices y manifiestos. Salida determinista (orden estable, sin timestamps dinámicos), no generar si hay error. Comprobar que volver a generar no produce diff. Escapar HTML, rechazar paths absolutos y traversal, validar URLs permitidas, hashes y extensiones. No incluir tokens personales ni texto ingresado por el usuario.

## 4. Categorías y anotaciones

Registro semántico común inicial: noun, proper-noun, pronoun, verb, auxiliary, adjective, adverb, determiner, article, adposition, conjunction, numeral, particle, interjection, unknown. Rasgos gramaticales extensibles (persona, número, género, caso, aspecto, tiempo, modo); no imponer los valores de español a otras lenguas. La categoría de una palabra depende del contexto. Mantener color común por categoría, más etiqueta/leyenda accesible; extensiones de categoría requieren propuesta y fallback neutro. No colorear puntuación como palabra.

Preservar `expression.text` exacto y segmentación editorial: concatenar segmentos incluyendo espacios/puntuación. Una glosa puede abarcar varios segmentos o ninguno si explica algo implícito; no falsificar equivalencia. Sin glosa mostrar nada, no una traducción inventada. Render agrupaciones sin alterar orden ni texto copiable. Chino y otras escrituras sin espacios se anotan explícitamente. Romanización por sistema y región; IPA/ayudas localizadas no son equivalentes. No reproducir la transcripción en lugar del texto objetivo salvo disambiguación editorial explícita validada en audio.

`synthesis: null` desactiva la voz del dispositivo para una expresión y admite archivos revisados. El objeto `synthesis` permite un texto de síntesis en la escritura del original con evidencia de revisión. Cuando se omite el campo, la voz del dispositivo recibe `expression.text`. El audio verificado debe corresponder a la revisión y a la variante de la expresión.

Una ficha puede definir una matriz de formas mediante `paradigm`. Los IDs de columna determinan el orden de cada fila. Las celdas usan IDs de `expressionIds` de la ficha o `null` para indicar que no se registró una forma. Las localizaciones revisadas incluyen el título, el encabezado de fila y las etiquetas de todas las filas y columnas. Las fichas sin matriz se siguen compilando con la representación lineal de expresiones.

## 5. Validación y publicación

Cada grupo tiene ficha introductoria tipo overview (Definición), excepto un grupo que documente una justificación explícita de presentación diferente. Toda ficha publicada requiere fuentes, explicación breve, al menos un ejemplo o justificación por tipo, revisión del texto original y localización por idioma disponible. Relaciones y prerequisitos existentes, acíclicos; el orden recomendado permite ejemplos que anticipen elementos con nota y enlace, no exige dominar todo antes. Un borrador nunca entra en búsqueda ni navegación pública. Localización obsoleta no aparece como revisada; se puede conservar una versión anterior con etiqueta o fallback explícito según plataforma. Retiro mantiene enlaces por redirect o página de explicación. Comparar IDs, duplicados, texto de segmentos, glosas, locale, audio revision y cobertura.

Pruebas rojas mínimas: IDs repetidos, dangling reference, ciclo, segmento truncado, glosa fuera de expresión, texto revisado con traducción antigua, recurso sin licencia, intento de publicar borrador y generación no determinista; verde tras corregir cada fixture. Validación automática no sustituye revisión humana lingüística. Evidencia de revisores, fecha, fuentes, variedad y casos problemáticos.
