# ADR 0016 · Curso por niveles y lecciones

**Fecha** 2026-12-23 · **Estado** aceptada por el titular en su encargo; los detalles son propuesta del SDD. Amplía el contrato v1 y cambia dos puntos del [ADR 0015](0015-ficha-minima-alineada.md).

## Contexto

El contenido se organizaba por categoría gramatical: pronombres, verbos, sustantivos. Cada ficha buscaba sus ejemplos por su cuenta. El resultado no enseñaba en orden y repetía frases. En mandarín, «你呢？» aparecía en 17 fichas, «我是学生。» en 12 y «我叫安德烈斯。» en 11. Nada en el contrato lo impedía.

El titular pidió un recurso que sirva como curso de cero a experto en escuelas, universidades y estudio propio, basado en los temarios oficiales, y validarlo primero con HSK 1. No aprueba seguir con otros idiomas hasta corregir el contrato.

## Decisión

1. **Nivel, unidad, lección y ficha.** Un idioma puede declarar un curso. El curso tiene niveles tomados de un temario oficial, cada nivel tiene unidades y cada unidad, lecciones. La lección ocupa el lugar del grupo en rutas y navegación. Una lección contiene fichas de palabras, de gramática y de diálogo, en el orden en que se estudian.
2. **Una sola fuente por lección.** Cada lección es un archivo Markdown con tablas que una persona puede leer y editar. Cada palabra se define una vez, en la lección que la presenta. Las frases se escriben separando las palabras. La lectura y las glosas de cada frase salen de esas definiciones.
3. **Reglas pedagógicas que se comprueban solas.** La validación rechaza:
   - una frase que usa una palabra que aún no se ha enseñado;
   - una frase repetida en otra ficha;
   - una palabra nueva que su lección no usa;
   - una lección con demasiadas palabras nuevas;
   - un nivel que se declara completo sin contener todas las palabras y caracteres de su temario oficial. El curso puede llevar más, marcado como añadido.
4. **Explicación breve en gramática y pronunciación.** El ADR 0015 quitó todo el texto de las fichas. Una ficha de palabras o de diálogo sigue así. Una ficha de gramática, de sonidos o de escritura muestra su título y una explicación de una o dos frases, porque sin ella el alumno no puede deducir cuándo usar 了 o un clasificador.
5. **Diálogos con hablantes.** Una ficha de diálogo muestra quién dice cada línea y admite una línea repetida.
6. **Práctica derivada de la lección.** Los ejercicios se generan al compilar a partir de las palabras y frases revisadas. Siguen siendo opcionales.
7. **El curso no bloquea.** Se puede abrir cualquier lección en cualquier orden. No hay examen de acceso ni registro.
8. **Los demás idiomas esperan.** Los borradores de francés, ruso y alemán siguen siendo válidos con el formato anterior y no se publican. Migrarán a este contrato cuando el titular apruebe el resultado de HSK 1.

## Alternativas descartadas

- **Mantener los grupos gramaticales y ordenar mejor las fichas.** No evita la repetición ni garantiza que el alumno conozca las palabras de cada ejemplo.
- **Una página larga por lección.** Obliga a cambiar una interfaz que el titular ya aprobó y complica volver a una ficha concreta.
- **Publicar la lista oficial de palabras en el repositorio para comprobar la cobertura.** No hay permiso acreditado. La huella de la lista da la misma garantía.

## Consecuencias

- Las 22 fichas publicadas conservan su dirección. Las que siguen vigentes cambian de grupo y las demás redirigen a la ficha que las sustituye.
- Los borradores de mandarín de los bloques B02 y B03 se retiran del repositorio. Su contenido útil pasa a las lecciones y el resto queda en el historial de Git.
- El [contrato del curso](../core/course-contract-sdd.md) describe el formato y las reglas.
