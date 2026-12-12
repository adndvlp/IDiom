# ADR 0002 · Compilación local del contrato editorial v1

**Fecha** 2026-12-11 · **Estado** aceptada para P01.

Se mantiene el layout Markdown y JSON acordado. Un manifiesto declara la versión del contrato y los locales. El JSON Schema valida formas locales y el código resuelve identidades, grafos, estados, revisiones, Unicode, grupos de introducción y archivos de audio. La compilación convierte el Markdown a un AST permitido y genera wrappers MDX propios que referencian JSON. La publicación del contenido usa la decisión de enrutamiento del manifiesto. [Contrato de entrega v1](../guides/contrato-de-entrega-v1.md).

Los revisores declaran evidencia estructurada en la fuente. Una revisión de expresión o ejemplo omitida conserva compatibilidad con las muestras previas y equivale a la revisión 1. Una ficha publicada exige al menos un locale completo y vigente. La salida marca explícitamente el fallback para los demás locales. Esta regla hace compatibles el requisito de revisión de P01 y la localización parcial prevista en P04. Se conservan identidades retiradas y se registran los grupos anteriores en los cambios de ruta. El historial de IDs depende de conservar los registros retirados en Git.

## Dependencias de compilación

| Paquete | Versión y licencia | Decisión |
| --- | --- | --- |
| Ajv | 8.20.0, MIT | Valida JSON Schema draft-07 con propiedades propias. Se reutiliza la versión resuelta para P00. [Release](https://github.com/ajv-validator/ajv/releases/tag/v8.20.0), [dialectos admitidos](https://ajv.js.org/json-schema.html). |
| js-yaml | 4.3.2, MIT | Lee frontmatter YAML con el esquema JSON y límite de anidamiento. P01 comprueba la forma y rechaza referencias compartidas. [Versión y documentación](https://github.com/nodeca/js-yaml/tree/4.3.2). |
| mdast-util-from-markdown y @types/mdast | 2.1.0 y 4.0.4, MIT | Interpreta Markdown común sin habilitar MDX. La conversión propia admite un conjunto explícito de nodos. Los tipos documentan el AST interpretado. [Parser](https://github.com/syntax-tree/mdast-util-from-markdown/tree/2.1.0), [fuente de tipos](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/mdast). |

Se promovieron cuatro dependencias ya fijadas en el árbol npm. Los registros resolubles, integridades y el inventario de licencias se mantuvieron sin cambios. `Intl` comprueba etiquetas canónicas y el registro ICU de los subtags de idioma, escritura y región. Los paquetes se ejecutan localmente en compilación o comprobación. Consumen los archivos del repositorio y no requieren cuenta, API ni destinos de red. [Intl.getCanonicalLocales](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales).

| Alternativa | Función | Tamaño y rendimiento | Mantenimiento y sustitución |
| --- | --- | --- | --- |
| Reusar las versiones del lockfile | JSON Schema, frontmatter YAML y AST Markdown comprobados por fixtures. | Aumento de paquetes resueltos de cero. El navegador sigue sirviendo el artefacto P00. | MIT y APIs de paquetes documentadas. Al migrar se mantiene el corpus de pruebas y el formato de salida. |
| Validar y parsear íntegramente con código propio | `JSON.parse` cubre lectura JSON. Harían falta un evaluador de JSON Schema y gramáticas de Markdown y YAML. | Sin medición equivalente. | Implica mantener tres parsers o limitar los formatos del SDD. |
| Añadir YAML alternativo y un compilador MDX como parser editorial | YAML dispone de un parser estándar. Usar el compilador MDX directamente habilita un lenguaje ejecutable en el límite editorial. | Sin medición equivalente. | Requeriría un filtro adicional de sintaxis y revisión de otro árbol de dependencias. [YAML](https://eemeli.org/yaml/), [seguridad de MDX](https://mdxjs.com/docs/using-mdx/#security). |

La decisión conserva formatos del SDD y el árbol ya instalado. Se comprobó el comportamiento con los fixtures P01 y se registró la procedencia de las versiones. Las métricas de adopción y los benchmarks comparables siguen sin medir. La revisión de seguridad del lockfile completo para publicación sigue registrada en P00. El mantenedor del núcleo revisará versiones, licencias y regresiones al actualizar estas herramientas.
