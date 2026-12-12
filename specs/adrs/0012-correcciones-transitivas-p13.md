# ADR 0012 · Correcciones de dependencias transitivas de P13

**Fecha** 2026-12-12 · **Estado** aceptada para el build de IDiom.

## Decisión

Fijar cuatro versiones transitivas con correcciones para los avisos registrados en P13. Las dependencias directas conservan sus versiones. El lockfile, el inventario de licencias y el registro de auditoría permiten reproducir y revisar la resolución.

| Dependencia | Resolución | Evidencia de compatibilidad y licencia |
| --- | --- | --- |
| `css-what` | 6.2.2 → 8.1.0 | La versión requiere Node 20.19 o superior. Con Node 26 se comprobaron las rutas de consumo de Cheerio, `css-select` 4 y SVGO. El paquete distribuye BSD-2-Clause. [Versión 8.1.0](https://github.com/fb55/css-what/releases/tag/v8.1.0) |
| `serialize-javascript` | 6.0.2 → 7.1.4 | Los consumidores de Webpack conservan la llamada CommonJS. La versión requiere Node 20 o superior, elimina la transitiva `randombytes` y distribuye BSD-3-Clause. [Versión 7.1.4](https://github.com/yahoo/serialize-javascript/releases/tag/v7.1.4) |
| `terser` | 5.51.2 → 5.51.4 | Parche dentro de la rama usada por el build. Se comprobaron la minificación y los artefactos de Docusaurus. El paquete distribuye BSD-2-Clause. [Cambios de 5.51.4](https://github.com/terser/terser/blob/v5.51.4/CHANGELOG.md) |
| `uuid` | 8.3.2 → 11.1.1 en `sockjs` | La rama 11 proporciona una entrada CommonJS. Se verificó `v4()` resolviendo desde SockJS. El paquete distribuye MIT. [Versión 11.1.1](https://github.com/uuidjs/uuid/releases/tag/v11.1.1) |

## Alternativas y mantenimiento

Las resoluciones anteriores conservaban los ocho avisos del escaneo de P13. Una actualización del framework habría ampliado el cambio a sus dependencias directas y requería comprobar si resolvía las cuatro transitivas. Los overrides preservan la arquitectura de build y dejan explícitas las versiones verificadas. El override de `uuid` se aplica a `sockjs`. Las otras tres resoluciones se comparten entre sus consumidores.

Los repositorios de las cuatro dependencias publican versiones y cambios. En la consulta del 2026-12-12 mostraban aproximadamente 255, 2 900, 9 400 y 15 400 estrellas, respectivamente. La compatibilidad observada, los textos de licencia y el escaneo comparativo determinaron la selección. [css-what](https://github.com/fb55/css-what), [serialize-javascript](https://github.com/yahoo/serialize-javascript), [Terser](https://github.com/terser/terser), [uuid](https://github.com/uuidjs/uuid).

Las herramientas se usan en compilación y desarrollo local. La instalación descarga paquetes públicos de npm y las pruebas del sitio usan hosting estático local. Los lectores siguen usando los artefactos estáticos sin cuentas ni claves. En la siguiente actualización de Docusaurus, revisar qué overrides pueden retirarse tras comprobar su resolución y repetir la auditoría. La evidencia de regresión y los hashes están en el [seguimiento de seguridad de P13](../verification/P13-seguridad.md).
