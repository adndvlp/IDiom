# P09 · Compatibilidad de las revisiones de ejercicios

**Fecha** 2026-12-12, Ciudad de México.  
**Base IDiom** `1889955` más la validación de revisiones de ejercicios.

Antes de este cambio, `content:verify-language` aceptaba cambiar las respuestas válidas o sustituir el audio de escucha de un ejercicio publicado conservando su revisión. Las calificaciones previas podían aparecer en la agenda con esa misma identidad.

La comprobación compara los ejercicios proyectados en la versión base con los registros de la entrega. La identidad es la misma que usa el repaso e incluye idioma, ficha, ejercicio y locale. Un cambio en la consigna, el modo de evaluación, las soluciones o distractores efectivos, las fichas de ordenamiento, las referencias versionadas, las competencias o el audio requiere incrementar la revisión. Para la escucha se compara el SHA-256 y la variante del archivo asociado. Una edición de feedback, una nueva constancia de revisión o espacios exteriores en una respuesta que el corrector normaliza permiten conservar la revisión.

La nueva revisión excluye las calificaciones anteriores de la agenda activa y conserva sus eventos en el historial. Los ejercicios que aún están en borrador en el contenido base se pueden editar durante la preparación. [Contrato de P09](../adrs/0010-ejercicios-y-repaso-local.md).

## Evidencia

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0 y Docusaurus 3.10.2.

| Comprobación | Resultado observado |
| --- | --- |
| Regresiones de corrección y escucha sobre la base | Dos fallos esperados. El verificador aceptaba los cambios con la misma revisión. |
| `node --test tests/expansion.test.mjs tests/learning.test.mjs tests/standards.test.mjs` | 18 pruebas verdes en la primera integración. La regresión comprueba el aislamiento por locale y que la agenda omite las calificaciones de la revisión anterior. |
| `content:verify-language` con una entrega aislada | Rechazó el cambio de respuestas con revisión 1. Aceptó la misma entrega en revisión 2. |
| `npm run typecheck`, `npm test` y `npm run content:generate -- --check` | Tipos correctos, 89 pruebas verdes y siete archivos generados verificados. |
| `npm run verify:static` y `npm run verify:navigation` | Diez comprobaciones de artefacto verdes en raíz y `/IDiom/` y 44 páginas verificadas en el artefacto bilingüe sintético. |
| `npm exec -- playwright test tests/ui/practice.spec.ts tests/ui/standards.spec.ts --reporter=dot` | 36 de 36 en Chromium, Firefox y WebKit. |

La publicación de ejercicios sigue pendiente de las entregas editoriales revisadas y de los recursos de audio autorizados.
