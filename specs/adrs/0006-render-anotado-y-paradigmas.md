# ADR 0006 · Render anotado y paradigmas

**Estado** aceptada para P05 · **Fecha** 2026-12-11. El [ADR 0015](0015-ficha-minima-alineada.md) sustituye desde el 2026-12-21 la presentación de la ficha: segunda y tercera secciones y controles de lectura. La proyección y los paradigmas siguen vigentes.

Cada ruta de ficha recibe los originales y el paquete revisado de su locale durante la compilación. La proyección conserva un registro por expresión y enlaza las referencias de ficha y ejemplo por ID. La definición, las notas, el recordatorio y las explicaciones usan el AST permitido del parser de P01. El HTML de la ruta contiene el contenido de lectura y las tablas.

El texto original ocupa una sola línea lógica compuesta por los segmentos en su orden editorial. Los colores se aplican a segmentos con categoría. Puntuación y espacios heredan el color del texto y las categorías fuera del registro tienen presentación neutra. Las etiquetas, rasgos y lemas se pueden consultar con un control de despliegue junto a cada expresión. Las glosas citan sus segmentos originales y muestran la discontinuidad cuando omiten segmentos. Las glosas implícitas y las traducciones naturales tienen rótulos propios. [Uso del color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html), [Aislamiento bidi](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/bdi).

El control de texto continuo oculta anotaciones y ayudas conservando el original y su traducción. El control de glosas conserva la elección en `idiom.preferences.v1` con los demás campos validados. La primera vista estática expone la lectura y sus controles nativos. La preferencia se aplica tras la hidratación.

Los paradigmas opcionales amplían v1 con una matriz que referencia expresiones de la misma ficha y rótulos separados por locale. Reutilizan los controles de revisión de la ficha y sus expresiones. Las tablas tienen título y cabeceras de fila y columna. Un contenedor enfocable permite desplazar una tabla ancha mientras el resto de la ficha fluye. [Tablas con título](https://www.w3.org/WAI/tutorials/tables/caption-summary/), [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).
