# P01 · Verificación del contrato de contenido

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `a868a273c9a8219f7c2019cab0b61b8b91a253d0` más los cambios de P01.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, TypeScript 7.0.2, Docusaurus 3.10.2 y Playwright 1.65.1.

El [contrato de entrega v1](../guides/contrato-de-entrega-v1.md) documenta los archivos que pueden entregar los chats de idiomas. Las decisiones de formatos y dependencias se registran en el [ADR 0002](../adrs/0002-compilacion-de-contenido.md).

## Evidencia

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/content.test.mjs` y `node --test tests/content-cli.test.mjs` antes de incorporar el contrato | Rojo por ausencia de módulos de dominio y del comando CLI. Al ampliar la matriz con el primer validador, quedaron dos comprobaciones en rojo. Aceptaba un subtag regional desconocido y un idioma marcado como publicado con solo borradores. |
| `npm ci --offline --cache <caché temporal> --no-audit --no-fund` | Instalación limpia con 1 283 paquetes locales. El lockfile conserva las 1 302 resoluciones de P00. |
| `npm run verify:dependencies`, `npm run typecheck`, `npm test` | Inventario verificado para 1 178 pares paquete/versión. Tipos correctos. 25 pruebas verdes, 21 de P01 y 4 de P00. |
| `npm run content:validate` | Contrato v1 válido sobre las fuentes de producción vacías. Cero idiomas. |
| `npm run content:generate` y `npm run content:generate -- --check` | Se generaron seis JSON de producción. Comparación idéntica en la repetición. La CLI detectó un manifiesto alterado en un fixture y conservó la última salida válida ante una entrada incorrecta. |
| Compilación puntual con `@mdx-js/mdx` 3.1.1 | El wrapper de prueba compiló. El import relativo resuelve el JSON generado del locale. |
| `npm run verify:static` | Dos builds, `/` y `/IDiom/`, con 10 pruebas de artefacto. Los 22 archivos por build son idénticos por SHA-256 al baseline de P00. El build ejecuta la generación de contenido antes de Docusaurus. |
| `npm run test:ui` | 30 de 30 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. 6 de 6 repeticiones adicionales del caso de navegación en WebKit. |

La primera regresión de navegador registró dos cancelaciones de recursos al usar Atrás en WebKit. La prueba identifica la cancelación del navegador y confirma una respuesta HTTP 200 para cada recurso cancelado.

Los casos de prueba cubren IDs repetidos, referencias inexistentes, ciclos, revisión obsoleta, NFC, segmentos exactos, glosas con varios segmentos e implícitas, tags, enlaces a borradores y Markdown convertido a nodos permitidos. La CLI comprueba identidades de archivo y hashes, rechaza directorios de salida ajenos y protege la última generación válida. El fixture comprueba también retiros, redirects por cambio de grupo y fallback de locale.

## Integraciones pendientes

Los datos sintéticos viven en `tests/fixtures/`. Las fuentes de producción solo declaran los registros vacíos del contrato. P02 recibirá el currículo común. Los SDD particulares y el contenido real llegarán desde los chats especializados. P03 y P05 consumirán las rutas y los wrappers. P06 integrará archivos de audio revisados. La prueba de SHA-256 comprueba integridad de bytes y la licencia declarada se valida como metadato. La evaluación de pronunciación, los permisos de distribución y la revisión humana de contenido requieren evidencia de las futuras entregas.
