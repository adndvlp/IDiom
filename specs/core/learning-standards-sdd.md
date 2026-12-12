# Aprendizaje opcional y estándares — P09/P10

## 1. Aprendizaje acumulativo

La ficha de Hola Mundo puede anticipar palabras y reglas aún no explicadas; incluir nota breve y enlazar la ficha posterior cuando se publique. Después, reutilizar pronombres en verbos, verbos en sustantivos, añadir adjetivos y adverbios, etc., conforme al ZIP inicial. No exigir un curso lineal, no ocultar materiales por progreso. Cada ejemplo declara prerequisitos y, cuando introduce anticipos, su función. El currículo permite rutas alternativas por idioma. Esta progresión no es repetición espaciada temporal.

## 2. Ejercicios

Módulo opcional, separado de lectura: tarjeta con revelar respuesta y autoevaluación; selección múltiple con distractores inequívocos; completar/ordenar frase cuando el contenido identifica alternativas; traducción guiada con respuestas aceptadas; comprensión auditiva con audio editorial revisado y alternativa accesible. No exigir micrófono. El traductor libre no evalúa respuestas. Todo ejercicio referencia cardId/expressionId y revisión; variantes válidas y explicación localizadas por editor. No usar textos generados sin revisión. Si falta ejercicio, no se marca ficha incompleta ni se penaliza al lector.

```ts
type Exercise = {id:string;cardId:string;revision:number;kind:'flashcard'|'choice'|'cloze'|'order'|'guided-translation'|'listening';
  locale:string; promptKey:string; acceptedAnswers:string[]; distractors?:string[];
  expressionIds:string[]; audioId?:string; feedbackKey:string; competencyIds:string[]};
type ReviewEvent = {id:string;cardId:string;exerciseId?:string;revision:number;locale:string;
  at:number;grade:'again'|'hard'|'good'|'easy';mode:'self'|'graded';correct?:boolean};
type ReviewState = {itemId:string;revision:number;dueAt:number;intervalDays:number;algorithm:string;lastEventId:string};
```

IDs de aprendizaje incluyen idioma y, en tareas dependientes de traducción, locale; no transferir automáticamente una evaluación entre lenguas de explicación. Revisiones de ejercicios incompatibles invalidan evidencia de dominio, sin borrar historial. Normalizar Unicode NFC, espacios exteriores y puntuación/case solo si tarea declara irrelevancia; no eliminar tonos/acentos si son objetivo. No declarar respuesta incorrecta si no puede evaluarse inequívocamente: ofrecer solución y autoevaluación. Mostrar feedback, explicación, repetir o saltar. No bloquear por nota. Preferir respuestas originales y variantes aceptadas; no comparar por traducción automática.

## 3. Repaso espaciado

Agenda opt-in local. Propuesta inicial simple y auditable `interval-v1` (no afirmar eficacia clínica ni algoritmo óptimo): first seen sin fecha; al responder again, due +10 min (intervalo días 0), hard max(1, round(prev*1.2)), good max(1, round(prev*2)), easy max(3, round(prev*3)), límite 365 días. Usar días de 86400s y timestamp UTC, presentación local; desempatar por ID. `prev=0` para primer repaso; again reinicia intervalo; usar hora del evento validada, no reloj dentro de función pura. Una segunda respuesta a un mismo evento se deduplica por ID. Si cambia algoritmo conservar eventos y versionar migración; evaluar FSRS/otra biblioteca cuando haya evidencia y licencias. No mezclar autoevaluación con comprobación de nivel. El usuario puede pausar, omitir, reprogramar o borrar historial; no notificaciones obligatorias. Pruebas reloj fijo, primer repaso, todas las calificaciones, DST, importación, evento duplicado, revisión obsoleta y cuota de almacenamiento.

## 4. Estándares y rigor

Registro separado de currículo. CEFR/MCER A1–C2 describe competencias comunicativas, no fija una lista universal de palabras o gramática para todo idioma. Para francés/alemán contrastar descriptores y objetivos de organismos de examen (France Éducation international DELF/DALF, Goethe-Institut); para ruso contrastar TORFL/TRKI y fuente oficial de versión; para mandarín, HSK y sus temarios. El sitio oficial de HSK describe evolución de seis niveles hacia tres etapas/nueve niveles; no mezclar ediciones ni anunciar una fecha de vigencia sin verificar al elaborar SDD específico. No establecer equivalencias HSK↔CEFR no sustentadas. Fuentes: [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages/home), [descriptores](https://www.coe.int/en/web/common-european-framework-reference-languages/the-cefr-descriptors), [HSK](https://www.chinesetest.cn/hsk). Los SDD particulares deben consultar ediciones, fecha de aplicación, requisitos y permisos de listas o materiales; aquí no se han auditado temarios completos.

```ts
type Standard = {id:string; languageId:string; edition:string; authority:string;
  sourceIds:string[]; effectiveFrom?:string; levels:string[]; status:'draft'|'verified'};
type Requirement = {id:string;standardId:string;edition:string;level:string;
  skill:'vocabulary'|'grammar'|'reading'|'listening'|'writing'|'speaking'|'interaction'|'script'|'other';
  sourceId:string; locator:string; description:string; cardIds:string[];
  exerciseIds:string[]; verification:'unmapped'|'partial'|'mapped'};
```

No distribuir listas oficiales sin permiso; usar referencias, descripciones propias y mapeos permitidos. Cada requisito tiene unidad y denominador justificado; si lista no existe o es incompleta, cobertura indeterminada. Contar requerimientos únicos, no sumar fichas repetidas. Mostrar por habilidad y nivel, no una nota global artificial. Separar: cobertura editorial de IDiom = requisitos mapeados completamente a contenido publicado y revisado / requisitos oficiales conocidos en versión; visto = requisito con contenido visitado (definir por completo o parcialmente); estudiado = usuario marca voluntariamente completado; evidencia = ejercicios revisados aprobados según rúbrica explícita, y solo para habilidades evaluadas. Una visita no demuestra dominio. No sumar autoevaluaciones como certificación ni decir «eres A1» por cubrir vocabulario. Mensaje: «Has consultado X de Y requisitos mapeados; la cobertura no acredita dominio ni certificación». Si faltan habilidades, evaluación parcial y ruta de práctica externa. Para indicar «si estudias hasta aquí» presentar mapa de fichas y brechas, sin promesa de aprobar examen. Cambio de edición conserva datos históricos y presenta correspondencias revisadas, no migración automática por número de nivel.

La implementación del registro por idioma y edición, el inventario auditado y la vista por habilidad se documentan en el [ADR 0011](../adrs/0011-registro-de-estandares.md).

## 5. Aceptación

Ejercicios no cargan al leer; ficha sin ejercicio es normal. Corrección acepta alternativas válidas, preserva contraste de tonos, feedback localizado y audio no disponible no penaliza. Repaso respeta zona y persistencia, tras cambio de idioma se separan agendas. Cobertura por nivel usa denominadores auditados; pruebas de mapeo parcial, requisito repetido, estándar incompleto, cambio de edición, audio ausente y usuario sin datos. Prueba visual de usuario sin progreso y opción de desactivar. No se han ejecutado pruebas ni validado los mapas oficiales.
