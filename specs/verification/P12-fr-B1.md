# P12 · Francés B1 · Bloques B1.1 a B1.3

**Fecha** 2026-12-21, Ciudad de México. **Base** `d7f7af1`. **Estado** Integrado y validado en borrador.

La entrega [`IDiom-fr-B1.3.zip`](../languages/IDiom-fr-B1.3.zip) contiene el árbol acumulado de francés tras B1.1, B1.2 y B1.3. Se incorporaron sus 2 193 archivos en `content/languages/fr/` sin cambios. El árbol tiene 63 fichas, 491 expresiones y 175 ejemplos, con localización en español e inglés de cada registro. Incluye 27 conceptos propios, 25 mapeos al currículo común, 66 fuentes y 11 grupos comunes. El [SDD particular](../languages/fr-sdd.md) pasa de la versión 0.1 a la 0.4. Sigue en la ruta plana de los demás SDD, como el de mandarín.

El perfil declara la etiqueta `fr`, la escritura `Latn`, la voz `fr-FR` y la lectura `ipa`. Todo el contenido está en `draft` con revisión 1. No hay audio, `publication.json`, ejercicios ni estándares. El informe de la entrega declara que no se modifican archivos transversales.

## Comprobaciones

Entorno Linux x86_64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `sha256sum -c inventario-sha256.txt` sobre el ZIP extraído | Inventario de la entrega coincidente. |
| `npm run content:verify-language -- fr --delivery <ZIP extraído>` y sobre `content/languages/fr` | Salida 0. Perfil en `draft`, 63 borradores, 0 fichas vigentes por locale y 0 audios. |
| `npm run content:validate` y `npm run content:generate -- --check` | Contrato v1 válido con 4 idiomas y siete archivos generados vigentes. |
| `npm run verify:publication -- --if-published` | Salida 0 con el piloto de mandarín pendiente. |

La regresión común de los tres idiomas está en el [registro de alemán](P12-de-B03.md#regresión-común).

## Pendientes de publicación

Según el informe de la entrega, las comprobaciones del chat editorial eran locales y no usaron el verificador oficial. Faltan la revisión independiente de los originales, el AFI, las traducciones y las glosas. También faltan la verificación acústica, los derechos del audio y las condiciones de P11 para publicar idiomas adicionales. Las 206 fichas restantes del temario siguen planificadas.
