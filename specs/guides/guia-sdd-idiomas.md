# Guía para redactar el SDD de un idioma

## Prompt reutilizable para chats especializados

> Desarrolla el SDD de [idioma] para IDiom, no implementes software. Lee el SDD maestro, contrato de contenido, currículo común, plataforma, servicios lingüísticos, estándares y política de dependencias. Conserva las decisiones acordadas; no rediseñes infraestructura. Consulta fuentes lingüísticas primarias, gramáticas/diccionarios autorizados, instituciones de examen y materiales del propietario. Distingue fuentes consultadas, propuesta y pendientes. Registra variante, sistema de escritura, pronunciación, cobertura de español/inglés, fuentes y derechos. Entrega un Markdown `specs/languages/<id>/<id>-sdd.md`, con temario concreto, mapeo de las 25 intenciones originales, extensiones, dependencias, estándares por edición, ejemplos y plan de bloques con pruebas. No produzcas un curso completo todavía. No inventes datos oficiales ni resultados de audio. Si un requisito no encaja, propón ADR con caso y alternativa, no cambies el contrato de otros idiomas.

## Estructura obligatoria

1. Punto de partida: idioma, variedad, escritura, perfiles, público, fuentes y qué parte se leyó; criterios de corrección y derechos.
2. Árbol: grupos y fichas con claves, orden, prerequisitos, bloque de publicación, intención común o extensión y justificación. Primera ficha Definición salvo excepción justificada. No dejar las siete fichas vacías del esquema sin destino.
3. Mapeo: cada intención común `direct/functional/partial/not-applicable`, fichas asociadas, diferencias por lengua; ausencia de contenido no es ausencia lingüística. Diferenciar sujeto y objeto; comparar forma y función, no imponer morfología del español.
4. Contrato editorial: ejemplo completo de vocabulario, regla/tabla y conversación, texto segmentado, glosas, traducción natural es/en, romanización, notas y fuentes. Contrastar registros, ambigüedad y variantes. Declara ejemplos que anticipan conceptos.
5. Audio: tags y variedades, sonidos difíciles, casos de ambigüedad, corpus para revisión y candidatos según contrato; no sustituir por voz del idioma incorrecto.
6. Estándares: autoridad, edición, fecha, requisitos por competencia, fuentes y permisos; mapeo verificable por bloque, brechas y denominadores. CEFR no es vocabulario universal; no equiparar HSK con CEFR sin evidencia.
7. Entregas: bloques pequeños revisables, prerequisitos, fichas mínimas, tests de schema, UI, revisión lingüística, localización, audio y cobertura. Indicar estados reales.
8. Decisiones pendientes y fuentes. Cada fuente incluye URL, fecha, alcance, edición y licencia/permiso si se extraen datos; no afirmar lectura completa de material inaccesible.

## Fronteras de trabajo paralelo

Un chat es dueño de `specs/languages/<id>/` y `content/languages/<id>/`; no cambia `content/curriculum/`, componentes ni schemas comunes. Proponer cambios transversales en ADR separado. Los locales de UI pertenecen al paquete plataforma; los locales del contenido al idioma. En revisión, validar namespace, IDs, dependencias, mapeos y fuentes. No copiar texto de cursos, listas protegidas ni audio no autorizado. El mantenedor integra cuando el validador está operativo; no se publican placeholders. Para futuros idiomas, usar fuente única de recuento L1+L2 y priorización registrada; no cambiar orden publicado sin decisión.
