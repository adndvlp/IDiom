# Avisos de terceros

El [inventario npm](specs/dependencies/npm-inventory.tsv) registra las versiones y licencias del lockfile, incluidas las transitivas y las de desarrollo. Las licencias y los avisos originales acompañan a sus paquetes npm. La minificación genera archivos `.LICENSE.txt` junto al JavaScript cuando identifica avisos que debe extraer.

| Componente | Versión | Licencia y fuente |
| --- | --- | --- |
| Docusaurus, preset clásico, tipos y alias de módulos | 3.10.2 | [MIT](https://github.com/meta/docusaurus/blob/v3.10.2/LICENSE) |
| React y React DOM | 19.3.1 | [MIT](https://github.com/facebook/react/blob/v19.3.1/LICENSE) |
| MDX React | 3.1.1 | [MIT](https://github.com/mdx-js/mdx/blob/3.1.1/license) |
| TypeScript | 7.0.2 | [Apache-2.0](https://github.com/microsoft/typescript-go/blob/main/LICENSE) |
| Playwright Test | 1.65.1 | [Apache-2.0](https://github.com/microsoft/playwright/blob/v1.65.1/LICENSE) |
| Tipos de Node y React | 26.6.6 y 19.3.0 | MIT en los paquetes instalados. [DefinitelyTyped](https://github.com/DefinitelyTyped/DefinitelyTyped) |
| Ajv | 8.20.0 | [MIT](https://github.com/ajv-validator/ajv/blob/v8.20.0/LICENSE) |
| js-yaml | 4.3.2 | [MIT](https://github.com/nodeca/js-yaml/blob/4.3.2/LICENSE) |
| mdast-util-from-markdown y tipos mdast | 2.1.0 y 4.0.4 | [MIT del parser](https://github.com/syntax-tree/mdast-util-from-markdown/blob/2.1.0/license), MIT en el paquete de tipos. |
| GitHub Actions checkout y setup-node | v6.0.2 y v6.4.0 | [MIT para checkout](https://github.com/actions/checkout/blob/v6.0.2/LICENSE.md), [MIT para setup-node](https://github.com/actions/setup-node/blob/v6.4.0/LICENSE) |
| GitHub Actions upload-pages-artifact y deploy-pages | v5.0.0 y v5.0.1 | MIT. [Upload Pages Artifact](https://github.com/actions/upload-pages-artifact/tree/v5.0.0#license), [Deploy Pages](https://github.com/actions/deploy-pages/tree/v5.0.1#license) |
| OSV-Scanner, herramienta externa de auditoría | v2.7.1 | [Apache-2.0](https://github.com/google/osv-scanner/blob/v2.7.1/LICENSE) |

El inventario resuelve tres paquetes antiguos cuya licencia no figura como campo SPDX en el lockfile. Se comprobaron el archivo `LICENSE` en `eval@0.1.8`, el campo `licenses` y el aviso de `format.js` en `format@0.2.2`, y el archivo `License` en `require-like@0.1.2`. Los tres identifican MIT.

La publicación exige confirmar los avisos y textos aplicables al artefacto final y guardar su SBOM. Puede generarse el inventario SPDX local mediante `npm sbom --sbom-format spdx --package-lock-only`. Los ejecutables de navegador de Playwright se instalan para pruebas y conservan sus propios avisos.

## Datos de planificación

Las estimaciones lingüísticas de `content/manifest.json` proceden de la sección mundial del CIA World Factbook, edición 2024 y estimaciones de 2022. El archivo histórico identifica los datos originales como de dominio público y la copia JSON consultada declara CC0 1.0. [Ficha archivada](https://www.thefactbook.org/world/2024), [licencia de la copia JSON](https://github.com/factbook/factbook.json/blob/master/LICENSE.md).
