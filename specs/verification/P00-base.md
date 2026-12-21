# P00 · Verificación de la base

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México

**Base IDiom** `7954de102d12ca5eb458aeee37d0a39252fe9e47` más los cambios de esta entrega, pendientes del commit del mantenedor.

**Base AllDoc auditada** `849cc46cca4f9052a92cec28f3c40d86a575d504`.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

El [ADR 0001](../adrs/0001-base-estatica-y-derechos.md) registra el inventario de AllDoc, la reconstrucción de la base y los derechos pendientes. El [inventario npm](../dependencies/npm-inventory.tsv) y los [avisos de terceros](../../THIRD_PARTY_NOTICES.md) identifican las dependencias y sus licencias.

## Pruebas

| Comando o comprobación | Resultado observado |
| --- | --- |
| `node --test tests/artifact.test.mjs` sobre la base inicial | Rojo, 2 fallos `ENOENT`. Faltaban los HTML de portada en `build/` y `build/en/`. |
| `npm ci --offline --cache <caché temporal> --no-audit --no-fund` con lockfile final | Instalación limpia, 1 283 paquetes instalados en macOS arm64. El lockfile contiene también alternativas de plataforma. |
| `npm run verify:dependencies` | 1 178 pares paquete/versión con licencia inventariada y resolución npm con integridad SHA-512. |
| `npm run typecheck` y `npm test` | Tipos correctos. 4 pruebas de configuración de origen y subruta. |
| `npm run verify:static` | 2 compilaciones de producción y 10 pruebas de artefacto. HTML prerenderizado, `lang`, canonicals y alternates en ambas bases, activos locales, archivos 404 y `.nojekyll`. |
| Repetición de `npm run verify:static` | Los 22 archivos por artefacto conservaron su SHA-256. |
| `npm run test:ui` | 30 de 30 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. Acceso directo a inglés, recarga, cambio de idioma y Atrás. Lectura con JavaScript desactivado, 404, recursos del mismo origen, ejecución sin errores de página y reflow en 360×800, 768×1024 y 1280×800. |
| `npm sbom --sbom-format spdx --package-lock-only` | SPDX 2.3 generado localmente, con 1 179 componentes incluidos IDiom y sus dependencias. |
| [Workflow CI](../../.github/workflows/ci.yml) | YAML comprobado localmente. Su primera ejecución en GitHub Actions queda pendiente del commit del mantenedor. |

Las pruebas de navegador sirvieron archivos desde `127.0.0.1`, con montaje en raíz y en `/IDiom/`. El servidor de pruebas devuelve archivos e índices de directorio y un 404 HTTP para rutas inexistentes. El artefacto de publicación es ese conjunto de archivos. La verificación en GitHub Pages real corresponde a P13. [Configuración oficial de despliegue de Docusaurus](https://docusaurus.io/docs/deployment), [límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits).

En la primera ejecución de navegador con loopback disponible, Firefox canceló un script al usar Atrás (`NS_BINDING_ABORTED`). La traza confirmó que el archivo compilado existía. La prueba distingue estas cancelaciones de errores HTTP y fallos de recursos. La ejecución final pasó en los tres navegadores.

Node emitió un aviso experimental sobre el almacenamiento local durante SSR. Los cuatro HTML principales se generaron y la lectura también pasó con JavaScript desactivado. Quedan para los paquetes de interfaz completos la revisión manual con lector de pantalla, el zoom al 200 % y las pruebas en dispositivos reales.

## Tamaño y rendimiento

| Ruta | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 152 403 B | 12 950 B |
| `/en/` | 150 655 B | 12 950 B |
| `/IDiom/` | 152 431 B | 12 950 B |
| `/IDiom/en/` | 150 677 B | 12 950 B |

El conteo gzip suma JS y CSS enlazados en cada HTML y excluye la inicialización en línea. El presupuesto P00 es 300 KiB para JS y 100 KiB para CSS. El artefacto de raíz pesa 1 121 110 B sin compresión. El de proyecto pesa 1 121 466 B sin compresión.

`npm run measure:static` midió cinco visitas limpias a `/IDiom/` con Chromium, perfil móvil de 360×800, CPU simulada a 4×, latencia de 150 ms, descarga de 1,6 Mb/s, subida de 0,75 Mb/s y caché desactivada. El servidor local entrega archivos sin compresión HTTP. Las muestras de LCP fueron 1 448, 1 132, 1 080, 1 072 y 1 080 ms. La mediana fue **1 080 ms** y el CLS fue **0** en cada corrida. Es una medición sintética de la portada base. [Captura de la portada móvil](P00/portada-es-360.png), [LCP](https://web.dev/articles/lcp), [CLS](https://web.dev/articles/cls).

## Seguridad y autorización de publicación

La auditoría npm del lockfile inicial reportó 39 entradas, de las cuales 17 se clasificaron como críticas, 3 como altas y 19 como moderadas, incluidas las dependencias afectadas por propagación. Se fijaron versiones corregidas y el lockfile actualizado pasó instalación, tipos, build y pruebas de navegador. Los avisos concretos se contrastaron con las versiones resueltas.

| Dependencia | Cambio | Evidencia |
| --- | --- | --- |
| `cross-spawn` | 7.0.6 → 7.1.2 | [Aviso crítico](https://github.com/advisories/GHSA-ghv9-86vm-4v8m), [versión 7.1.2](https://github.com/moxystudio/node-cross-spawn/releases/tag/v7.1.2) |
| `tinypool` | 1.1.1 → 2.1.2 | [Versión 2.1.2](https://github.com/tinylibs/tinypool/releases/tag/v2.1.2). La generación P00 usa el ejecutor directo de Docusaurus. |
| `websocket-driver` | 0.7.5 → 0.8.3 | [Versión 0.8.3](https://github.com/faye/websocket-driver-node/releases/tag/0.8.3). Incluye la actualización transitiva de `websocket-extensions` a 0.3.0. |
| `http-proxy-middleware` | 2.0.11 → 2.0.12 | [Aviso y versiones afectadas](https://github.com/advisories/GHSA-hvp5-3mrg-q5hg) |

La revisión automática de permisos rechazó repetir la auditoría contra el registro npm porque enviaría el inventario de paquetes y versiones del proyecto a ese servicio externo. Falta auditar el lockfile final y resolver los avisos restantes, entre ellos los iniciales sobre `css-what`, `serialize-javascript`, `terser` y `uuid`. Los recursos del sitio se verificaron sin servidor de aplicación. La CI verifica las resoluciones, licencias y artefactos sin publicar. Se requiere formalizar derechos y licencia propia, completar la revisión de dependencias y conservar los avisos aplicables antes de publicar.

Actualización del 2026-12-21: la licencia propia y el [registro de derechos](../dependencies/distribution-rights.md) están formalizados, como recoge el [ADR 0001](../adrs/0001-base-estatica-y-derechos.md). La auditoría del lockfile vigente está en el [seguimiento de seguridad](P13-seguridad.md).

## Dependencias editoriales

| Paquete | Entrada pendiente |
| --- | --- |
| P01 | Independiente del material editorial. El contrato se puede verificar con fixtures mínimos. |
| P02–P05 | La integración real necesita perfiles de idioma, mapeos, fichas y localizaciones revisadas. Los contratos y renderizadores se pueden probar con fixtures. |
| P06–P07 | Audio revisado por variante y registros editoriales trazables para acreditar pronunciación y consulta contextual. |
| P08 | Corpus de evaluación con derechos y revisión humana. Capacidad pendiente por par y dispositivo. |
| P09–P10 | Ejercicios y rúbricas revisados para la evaluación. Fuentes, ediciones y permisos para la cobertura de estándares. |
| P11–P13 | Bloque piloto y ampliaciones entregados por los chats de idioma, revisión lingüística y de localización, derechos, registro mínimo de estándares y artefacto apto para publicación. |

La portada usa únicamente textos de interfaz. Los SDD particulares y el material lingüístico se incorporarán desde las entregas externas.
