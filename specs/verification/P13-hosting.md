# P13 · Verificación HTTP del artefacto servido

**Fecha** 2026-12-12, Ciudad de México.  
**Base IDiom** `c6480bb5d6c574c9163a3e10df1c42e8b1ff6e9a` más los cambios de esta verificación.  
**Estado** Verificada en hosting estático local. Comprobación del dominio publicado pendiente.

`verify:artifact -- --served-origin <origen>` ejecuta la verificación del artefacto local y usa sus rutas y recursos como referencia para las solicitudes HTTP. El código verifica las portadas, una ficha por locale si ya está disponible, sus scripts y hojas de estilo, los índices de fichas y capacidades y una muestra del audio publicado si existe. Comprueba que las respuestas correctas tengan HTTP 200, MIME compatible y bytes idénticos a los archivos del build. Las rutas inexistentes de prueba deben devolver HTTP 404 en ambos locales. Las solicitudes se limitan al origen indicado y se comprueba la respuesta directa de cada ruta.

La prueba del catálogo actual cubre las portadas y sus recursos. El fixture ya existente de P10 aporta rutas profundas y audio sintético para ejercitar esas comprobaciones. El [procedimiento de publicación](../../CONTRIBUTING.md#comprobación-de-hosting) conserva el recorrido de navegador para recarga y cambio de locale en el dominio desplegado.

## Evidencia

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| Prueba de rutas profundas con modo HTTP antes de la implementación | Rojo. El verificador omitía la comprobación de las respuestas servidas. |
| `npm run typecheck` y `npm test` | Tipos correctos y 84 pruebas verdes. Se detectan MIME incorrecto, redirección, índice obsoleto y una ruta inexistente que devuelve HTTP 200. |
| `npm run verify:static` | Diez pruebas verdes para raíz y `/IDiom/`. |
| CLI con `--served-origin` en loopback | 14 respuestas HTTP verificadas por montaje, 28 en total para el artefacto público en preparación. |
| `npm run test:ui -- --reporter=dot` | 177 de 177 en Chromium, Firefox y WebKit. Las tres nuevas ejecuciones verificaron por HTTP el artefacto bilingüe sintético con rutas profundas y audio. |

La publicación requiere el piloto editorial P11 y los permisos de distribución. La verificación del dominio público queda para el artefacto resultante de esa release.
