# ADR 0010 · Ejercicios editoriales y repaso local

**Estado** Implementado. Publicación de ejercicios pendiente de contenido externo revisado.  
**Fecha** 2026-12-12, hora de Ciudad de México.

## Entrada editorial

Cada idioma puede proporcionar `content/languages/<id>/exercises.json`, un arreglo validado por el [esquema de contenido](../../schemas/content-v1.schema.json). Cada registro define `id`, `locale`, `cardId`, `cardRevision`, `revision` y `expressionRefs` con pares `id` y `revision`. Las variantes de locale de un mismo ID apuntan a la misma ficha. Los registros revisados requieren evidencia editorial y vigencia de las revisiones. Los publicables requieren una ficha publicada disponible en ese locale. Corresponde incrementar `revision` cuando un cambio haga incompatible la evidencia de intentos previos.

El verificador de entregas por idioma coteja los ejercicios publicados con la versión base por ficha, ID y locale. Una corrección, consigna, referencia de expresión, competencia o muestra de escucha incompatible requiere una revisión superior. Las correcciones de feedback y de metadatos de revisión pueden conservar la revisión del ejercicio. [Verificación de revisiones P09](../verification/P09-revisiones.md).

`prompt` y `feedback` son texto plano del locale. `acceptedAnswers` declara las soluciones. `answerIn` permite declarar el idioma de explicación cuando corresponda, con el idioma estudiado como predeterminado. La selección múltiple exige `distractors` distinguibles según la normalización configurada. El ordenamiento usa `tokens` y `acceptedOrders` con índices a partir de cero. Cada secuencia válida utiliza todas las fichas una sola vez, incluso cuando varias tengan el mismo texto. `separator` admite espacio o cadena vacía. `competencyIds` queda disponible para el registro de competencias de P10. [Fixture sintético](../../tests/fixtures/p09.mjs).

La corrección aplica NFC y recorta espacios exteriores. El editor puede declarar `normalization.ignoreCase` o `normalization.ignorePunctuation`. Se conservan tonos, acentos y espacios interiores. Las respuestas ambiguas pueden declararse `assessment: 'self'`, y las tarjetas requieren ese modo. La comprensión auditiva exige un `audioId` editorial verificado para una expresión y revisión del ejercicio. Escuchar el recurso completo habilita la corrección configurada. La transcripción accesible habilita autoevaluación.

## Entrega y agenda

Docusaurus sirve el detalle de práctica por ficha y locale y un índice de agenda por idioma y locale. La ficha contiene una señal de disponibilidad. El panel, datos y audio se cargan a petición. La agenda sigue accesible desde el índice de un idioma publicado cuando su catálogo de ejercicios queda vacío. Un enlace de la agenda abre directamente el ejercicio en la ficha.

La agenda usa el algoritmo `interval-v1` del [contrato de aprendizaje](../core/learning-standards-sdd.md). Cada evento conserva la identidad canónica de ficha, ejercicio, locale y revisión, fecha UTC, calificación y modalidad. Los intentos corregidos conservan el valor booleano de coincidencia. Los eventos de revisiones anteriores siguen en el respaldo y quedan fuera de la agenda vigente. El orden usa fecha y un desempate por ID. Posponer añade un día desde la fecha programada o la actual, la que sea posterior. Omitir en la agenda se aplica a la sesión abierta.

Se reutilizan las transacciones y el canal de actualización de la biblioteca para una base IndexedDB independiente, `idiom.review.v1`. El aprendizaje inicia cuando el usuario abre la función. Guardar calificaciones requiere activar el repaso y elegir una calificación. El respaldo completo puede exportarse o importarse. Importar fusiona por ID de evento y conserva la configuración de activación del navegador. Borrar se confirma y afecta al idioma y al locale seleccionados. Se guardan metadatos de evaluación y agenda. El texto escrito queda en el componente de la sesión. Con IndexedDB indisponible o sin cuota se conserva el estado en memoria y se muestra el aviso correspondiente.

El algoritmo inicial es auditable con reloj fijo y reutiliza infraestructura existente. Las bibliotecas de repaso o servicios sincronizados quedan fuera del alcance de esta entrega. [Verificación de P09](../verification/P09-ejercicios.md).
