# P14 · Autoría de idiomas en Markdown

**Fecha** 2026-12-16, Ciudad de México. Base local `f110b14`. Node 26.13.1, npm 11.20.0, TypeScript 7.0.2, Docusaurus 3.10.2 y Playwright 1.65.1.

## Alcance y criterio

El directorio de mandarín de la base contenía 146 fichas en borrador y 2 022 archivos versionados entre originales, traducciones y demás registros. La [plantilla](../guides/plantilla-idioma/) inicia otro idioma con dos archivos. La [ADR 0013](../adrs/0013-autoria-markdown.md) conserva el esquema v1. P14 modifica la lectura editorial y el nombre de idiomas sin etiqueta de interfaz. Conserva el sitio estático, los paquetes existentes y el proceso de publicación.

## Pruebas en una copia aislada

Las seis pruebas iniciales fallaron al buscar `profile.json`. La comprobación de glosas detectó que el lector todavía rechazaba `expression` y la de perfil ausente exigió indicar los dos formatos. Durante la regresión se corrigió el formato de ruta de los errores de la CLI.

| Comando | Resultado |
|---|---|
| `node --test tests/content-markdown.test.mjs` | 10 de 10. Incluye equivalencia exacta del contenido generado en ambos formatos, colisiones, registros mixtos, RTL, glosas, búsqueda y revisión obsoleta. |
| `npm run content:verify-language -- pt --delivery specs/guides/plantilla-idioma` | 1 borrador, 0 publicadas. |
| `npm run content:validate`, `npm run content:generate` y `npm run content:generate -- --check` | 1 idioma de base válido y 7 archivos verificados. |
| `npm run typecheck` y `npm test` | Tipos correctos y 102 pruebas superadas. |
| `npm run verify:static` | 5 pruebas de artefacto por montaje, en `/` y `/IDiom/`, con `es` y `en`. |
| `npm run verify:navigation` | 44 páginas y 141 archivos de navegación sintética verificados. |
| `npx playwright test --reporter=dot --max-failures=2` | 198 de 198 en Chromium, Firefox y WebKit. Se repitió con acceso al servidor local tras un bloqueo de puerto en el entorno aislado. |
| `npm run verify:dependencies` | 1 177 versiones inventariadas. D19 sin altas ni cambios de dependencias, licencias, servicios ni lockfile. |

También se incorporaron en memoria la plantilla y la segunda ficha de la [guía breve](../guides/idioma-en-markdown.md) junto a la base de mandarín. Las dos fichas quedaron en borrador y ambas navegaciones conservaron la misma salida. Se comprobó el ejemplo de segmentos y glosas de la guía.

En otra carpeta temporal se convirtió el perfil de mandarín a `idioma.md`. Se reunieron las 146 fichas y sus 292 explicaciones por ID, conservando las expresiones y ejemplos como referencias v1. Al releer el paquete y ordenar fichas y localizaciones por sus claves, los registros coincidieron con la base. La salida completa de `compileContent` fue idéntica. El ensayo dejó intactos los archivos editoriales del repositorio.

## Límites

Los estados de publicación de prueba se simularon en memoria. Las pruebas técnicas no certifican el portugués del ejemplo. `npm run verify:publication -- --if-published` informó que el piloto de mandarín sigue pendiente de perfil publicado, bloque revisado y selección de audio. El registro del estándar sigue pendiente de verificación. Se conserva la condición de P11 para la publicación de idiomas adicionales.
