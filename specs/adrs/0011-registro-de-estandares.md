# ADR 0011 · Registro de estándares y cobertura por edición

**Estado** Infraestructura implementada. Publicación oficial pendiente de insumos editoriales.  
**Fecha** 2026-12-12, hora de Ciudad de México.

## Entrada y revisión

Cada idioma puede incluir `content/languages/<id>/standards.json`. La versión 1 del registro contiene ediciones identificadas por idioma, ID de marco y slug de edición. El contrato define autoridad, fuentes, niveles, requisitos, mapeos y correspondencias explícitas entre ediciones. Las fuentes son registros `Source` del idioma. Se utiliza un localizador preciso por requisito y sus descripciones propias se proporcionan por lengua de explicación. [Esquema de entrada](../../schemas/content-v1.schema.json), [fixture sintético](../../tests/fixtures/p10.mjs).

Las ediciones verificadas requieren fuentes enlazadas, evidencia de revisión y respaldo para el uso de las referencias y descripciones. El equipo editorial comprueba el alcance de esa autorización. Una fuente o permiso pendiente se registra como borrador. La edición queda fuera del artefacto público hasta que se pueda verificar. Se pueden declarar enlaces revisados de práctica externa mediante `practiceSourceIds`.

Cada grupo de nivel y habilidad declara una unidad. Para mostrar su denominador el editor adjunta `sourceId`, `locator`, `count` y revisión del inventario completo. El total declarado debe coincidir con los requisitos únicos del grupo, incluidos los que todavía carecen de mapeo. Dentro de una edición, el contrato exige IDs únicos y comprueba cada cita por URL normalizada y localizador sin espacios exteriores. Las fuentes sin URL en borradores se identifican por `sourceId`. Si falta el inventario completo, la cobertura se muestra como indeterminada. La compilación publica las correspondencias entre ediciones verificadas con la fuente y el tipo de relación.

## Proyección y progreso

El sitio calcula la cobertura de cada nivel y habilidad con los requisitos completamente mapeados y todas sus fichas publicadas y revisadas en el locale activo. Si solo hay parte de las fichas o el mapeo editorial es parcial, la vista señala la brecha. Si ninguna ficha está disponible en ese locale, el requisito queda sin mapeo disponible. El panel se abre desde el índice del idioma y pide su archivo a demanda. Un idioma publicado sin ediciones verificadas muestra el estado pendiente. El artefacto estático conserva la lectura y los enlaces a ficha independientemente de la cobertura.

El progreso personal se puede mostrar u ocultar. «Consultado» requiere al menos una ficha vinculada en las visitas recientes de la biblioteca. «Estudiado» es una marca voluntaria, guardada en `idiom.standards.v1` con identidad por idioma, marco, edición, requisito y locale. Las distintas ediciones conservan sus marcas. Las correspondencias permanecen como referencias editoriales. La biblioteca y el repaso conservan sus bases independientes.

La rúbrica `all` o `any` define qué ejercicios debe aprobar la persona. Estos deben estar vinculados explícitamente al requisito, pertenecer a las fichas del mapeo y declarar la competencia pertinente. La evidencia usa intentos corregidos y aceptados de P09 en la revisión vigente y el mismo locale. Interpretar un evento para otra edición exige un mapeo explícito a ese ejercicio. En escucha solo se admite el modo corregido de un ejercicio con audio revisado. Las tareas de habla e interacción quedan sin evidencia con las modalidades actuales. Las marcas, visitas y aprobaciones se muestran por separado y la vista evita atribuir dominio o certificación. [Evidencia P10](../verification/P10-estandares.md).
