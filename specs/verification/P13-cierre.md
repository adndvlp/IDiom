# P13 · Cierre de entrega

**Estado** Infraestructura verificada en local. La revisión de publicación pasa desde el 2026-12-21.  
**Fecha** 2026-12-12, Ciudad de México.  
**Base IDiom** `e6c9b5be6c66abbfab732a824f231df4574f706f` más los cambios de P13.

## Artefacto y publicación

Cada locale emite `navigation/capabilities.json` y muestra la disponibilidad en la portada. El manifiesto v1 deriva fichas vigentes, fallbacks, audio revisado y particiones de consulta, práctica y estándares de las proyecciones compiladas. La traducción libre enumera direcciones acreditadas por plataforma y versión. En el catálogo actual las direcciones y los idiomas publicados están vacíos.

`verify:artifact` compara índices y hashes de audio con la proyección, exige HTML y metadatos de cada ruta pública y comprueba el destino de las referencias locales y los recursos declarados en HTML. Se comprueban la marca `.nojekyll`, el HTML de error y el tamaño máximo de 1 GB. El verificador rechaza enlaces simbólicos y duros, archivos ocultos inesperados y archivos sin referencia en las particiones de navegación, fichas y medios. [Límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [formato del artefacto de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages#configuring-the-upload-pages-artifact-action).

El workflow existente conserva la verificación de borradores. Desde el 2026-12-21 publica con cada push a `main` en cuanto pasa `verify:release`. Si quedan pendientes, la CI sigue en verde sin publicar, y la ejecución manual exige la revisión completa. Tras la compuerta de P11, derechos y auditoría, ejecuta las pruebas, incorpora licencia, avisos y SBOM y sube `build-pages`. La operación de despliegue tiene permisos de Pages y OIDC en su propio job. Las acciones de empaquetado y despliegue quedan fijadas a commits de GitHub. Se usa la subruta `/IDiom/` del proyecto. [Upload v5.0.0](https://github.com/actions/upload-pages-artifact/releases/tag/v5.0.0), [Deploy v5.0.1](https://github.com/actions/deploy-pages/releases/tag/v5.0.1).

## Inventario y seguridad

`verify:dependencies` verificó 1 178 versiones con licencias inventariadas. El comando de SBOM produjo un documento SPDX 2.3 con 1 179 entradas, incluido el proyecto.

OSV-Scanner 2.7.1 examinó las 1 178 dependencias detectadas en el lockfile usando la base pública de npm, descargada por GET. La ejecución del escáner con `--offline --no-resolve` usó solamente el archivo local y la copia de avisos. [Versión del escáner](https://github.com/google/osv-scanner/releases/tag/v2.7.1), [modo offline](https://google.github.io/osv-scanner/usage/offline-mode/). El lockfile original tenía SHA-256 `740fbc07eb15e1137a89aa595ed44dfbc31f4f306bfcec99a5eecf213fa59534`. El SHA-256 del ejecutable macOS arm64 fue `b22c02877a811c8f78956e8643efa554932b7378f590d13f8e97d4e9448a29f3` y coincidió con la suma publicada.

La base reportó **ocho avisos** sobre cuatro versiones, con dos de severidad alta, cinco media y uno baja. `npm ls --omit=dev` situó `serialize-javascript` en plugins de empaquetado y minificación, y `uuid` en SockJS del servidor de desarrollo. El [seguimiento de seguridad](P13-seguridad.md) registra las correcciones y el escaneo del lockfile posterior.

| Dependencia | Avisos y puntuación OSV | Versión con correcciones indicada por OSV |
| --- | --- | --- |
| `serialize-javascript@6.0.2` | GHSA-5c6j-r48x-rmvq (8.1), GHSA-qj8w-gfj5-8c6v (5.9), GHSA-m5mm-p8h7-m29v (2.1) | 7.1.3 |
| `uuid@8.3.2` | GHSA-w5hq-g745-h8pq (7.5) | 11.1.1 para la rama 11 |
| `css-what@6.2.2` | GHSA-2xp8-p559-r942, GHSA-4x64-245j-54h4 y GHSA-9j36-46c5-8qff (5.3 cada uno) | 8.1.0 |
| `terser@5.51.2` | GHSA-6jpm-p5cq-9q44 (5.3) | 5.51.3 para la rama 5 |

## Reconciliación D01–D20

| Decisión | Evidencia y pendientes |
| --- | --- |
| D01–D04 | [Base](P00-base.md), [navegación](P03-navegacion.md) y artefactos P13 en raíz y `/IDiom/`. El [registro de derechos](../dependencies/distribution-rights.md) cubre AllDoc. Falta la prueba en el dominio desplegado. |
| D05–D08 | [Currículo](P02-curriculo.md), [localización](P04-localizacion.md), [piloto](P11-piloto.md) e [integración](P12-idiomas.md). Francés, ruso y alemán están integrados en borrador. El catálogo público espera la entrega revisada del piloto. |
| D09–D12 | [Render](P05-render.md) y [audio](P06-audio.md), localización versionada y validación de medios. Continúan pendientes las revisiones lingüísticas y de pronunciación de los recursos reales. |
| D13 | [Consulta contextual](P07-contextual.md) y [traducción libre](P08-libre.md). El manifiesto expone cero direcciones acreditadas. |
| D14–D17 | [Navegación](P03-navegacion.md), [ejercicios](P09-ejercicios.md) y [estándares](P10-estandares.md). Biblioteca y progreso locales, uso sin cuenta y práctica opcional. |
| D18–D19 | CI, revisión de licencias y auditoría local de P13, con [procedimiento de contribución](../../CONTRIBUTING.md). Desde el 2026-12-21, las licencias están en `LICENSE` y `licenses/` y la titularidad en el [registro de derechos](../dependencies/distribution-rights.md). Las aportaciones entran bajo las mismas licencias. |
| D20 | [Estándares](P10-estandares.md) y [piloto](P11-piloto.md). Implementación verificada con datos sintéticos. Registro oficial y permisos pendientes del contenido real. |
| D21 | [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md), aviso de revisión con IA en el panel de disponibilidad y [revisión con IA de B01](P11-revision-ia-B01.md). |

## Pruebas

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/release.test.mjs` antes de implementar las comprobaciones | Rojo por módulos de verificación ausentes. La regresión de privacidad también falló antes de añadir el rechazo de archivos ocultos. |
| `npm run typecheck` y `npm test` | Tipos correctos y 84 pruebas verdes. Incluye cierre con una entrega aislada, alteración de audio, pérdida de rutas o índices y rechazo de recursos HTML externos. |
| `npm run content:validate` y `npm run content:generate -- --check` | Contrato v1 válido y siete archivos generados vigentes. |
| `npm run verify:static` | Diez pruebas verdes y artefactos de 26 archivos en raíz y `/IDiom/`. Presupuesto por portada de hasta 182 613 bytes gzip de JS y 16 276 bytes gzip de CSS observados. |
| `npm run verify:navigation` | 44 páginas verificadas y 141 archivos en el artefacto bilingüe con fixtures, incluidas rutas profundas, fallbacks, traslados, retiros e índices por locale. |
| `npm run test:ui -- --reporter=dot` | 174 de 174 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2 con hosting estático local. |
| `npm run verify:publication -- --if-published` | Borrador admitido en CI con piloto pendiente. |
| `npm run verify:release` | Bloqueo esperado por el piloto, la licencia, el registro de derechos y la revisión de auditoría. |
| `npm run measure:static -- --check` | Cinco cargas móviles de Chromium en `/IDiom/`. LCP mediano de 1 244 ms y CLS mediano de 0. |

En la primera pasada, WebKit mostró un fallo intermitente al pulsar un enlace de equivalencias. La prueba pasó a activar ese enlace con teclado, conservando las comprobaciones de destino e historial. El recorrido ajustado pasó cinco repeticiones en WebKit.

El [seguimiento de accesibilidad](P13-accesibilidad.md) registra las correcciones de menús y controles de audio y la verificación con zoom nativo al 200 % en Chromium.

## Revisión del 2026-12-21

Base `d7f7af1` con la integración en borrador de francés, ruso y alemán. Entorno Linux x86_64, Node 26.13.1 y npm 11.20.0.

| Comprobación | Resultado observado |
| --- | --- |
| `npm run verify:release` | Salida 1 con un único bloqueo: «Falta verificar la entrega editorial del piloto P11.» La licencia, los textos de terceros, el registro de derechos y la auditoría del lockfile vigente ya no aparecen como pendientes. |
| SHA-256 de `package-lock.json` | `d9e77f5eac2e918fc8557a2b8284b63481d999235b83fc23bf58fa789f9474d7`, igual al de `release-audit.json`, revisado y con cero críticos sin mitigar. |

La [regresión de la integración](P12-de-B03.md#regresión-común) recoge el resto de comprobaciones. Con la CI actual, cuando el piloto pase la compuerta, el siguiente push a `main` publicará el sitio.

Tras la [revisión con IA de B01](P11-revision-ia-B01.md), `npm run verify:release` termina con salida 0: «Revisión de publicación completa.» En local también pasan `measure:static -- --check` y `verify:artifact` sobre `build-pages`. Las cifras están en el [registro del piloto](P11-piloto.md#publicación-de-b01-y-voces-en-línea).

## Dependencias pendientes

- Los estándares y las ampliaciones requieren sus propios recursos externos. El piloto P11 ya no está pendiente.
- Los permisos de cada entrega editorial y de las grabaciones opcionales se acreditan por recurso. Los términos de contribución están en la [guía de contribución](../../CONTRIBUTING.md#licencia-de-las-aportaciones).
- Ejecución del workflow en GitHub y comprobación de las rutas y los recursos desde el dominio publicado. La [verificación HTTP de continuación](P13-hosting.md) está disponible para ese artefacto.
