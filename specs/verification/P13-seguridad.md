# P13 · Seguimiento de avisos de dependencias

**Fecha** 2026-12-12, Ciudad de México.  
**Estado** Auditoría revisada para el lockfile vigente.  
**Base IDiom** `11f1c70c7e41951f541099088be3350401dda568` más las correcciones de este seguimiento.

El SDD termina en P13. Este seguimiento resuelve el pendiente de seguridad del [cierre original](P13-cierre.md). Las resoluciones, los consumidores probados y las licencias figuran en el [ADR 0012](../adrs/0012-correcciones-transitivas-p13.md).

## Auditoría comparativa

Se ejecutó OSV-Scanner 2.7.1 en macOS 27.0.1 arm64 contra ambos lockfiles con la misma copia de la base pública de npm. El verificador comparó localmente las versiones con `--offline --no-resolve`. [Modo offline de OSV-Scanner](https://google.github.io/osv-scanner/usage/offline-mode/).

| Lockfile | Versiones examinadas | Resultado |
| --- | ---: | --- |
| P13, antes de las correcciones | 1 178 | Ocho avisos. Dos de severidad alta, cinco media y uno baja. Salida 1. |
| P13, con las cuatro correcciones instaladas | 1 177 | Cero avisos en la misma base. Salida 0. |

El [registro de auditoría](../dependencies/release-audit.json) identifica el lockfile revisado y el SHA-256 de la base de avisos. El informe JSON del escaneo final tuvo SHA-256 `54345d5194d238b6017d0f3181f392109ce35023cc6b4bdfa8c134943dcb578e`. El resultado corresponde a esa copia de la base. La auditoría se repite para cada release.

## Regresión

Entorno Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `npm ci --offline --no-audit --no-fund` | Instalación limpia de 1 282 entradas en macOS arm64 con los tarballs en caché. |
| Pruebas de compatibilidad de las transitivas | Selectores en Cheerio y `css-select` 4, optimización de un SVG sintético con SVGO, serialización de un objeto, generación de UUID v4 desde SockJS y minificación de una función con Terser. |
| `npm run verify:dependencies`, `npm run content:validate` y `npm run typecheck` | 1 177 versiones con licencias inventariadas, contrato editorial válido y tipos correctos. |
| `npm test` | 84 pruebas verdes. |
| `DOCUSAURUS_NO_PERSISTENT_CACHE=1 npm run verify:static` | Diez pruebas verdes. Artefactos bilingües de 26 archivos en raíz y `/IDiom/`. Presupuestos de JavaScript y CSS dentro de los límites de P13. |
| `npm run test:ui -- --reporter=dot` | 174 de 174 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. El artefacto sintético incluyó 44 páginas verificadas. |
| `npm run content:generate -- --check` | Siete archivos generados verificados. |
| `npm sbom --sbom-format spdx --package-lock-only` | SPDX 2.3 con 1 178 entradas incluido IDiom. |
| `npm run measure:static -- --check` | Cinco cargas móviles de Chromium en `/IDiom/`. LCP mediano de 1 256 ms y CLS mediano de 0. |
| `npm run verify:release` | Acepta la auditoría vigente. La salida 1 corresponde al piloto editorial, la licencia de distribución y el registro de derechos pendientes. |
