# ADR 0008 · Consulta contextual local

**Estado** aceptada para P07, ampliada en P18 con las particiones por nivel y en P20 con el formato compacto · **Fecha** 2026-12-11, ampliada el 2026-12-24 y el 2026-12-25.

La compilación genera, para cada locale de explicación, una partición estática por idioma estudiado o, si el idioma tiene curso, una por nivel publicado (`contextual/zh-hans/hsk-3.json`). El índice de navegación enumera las particiones de cada idioma en el orden de sus niveles. Cada registro identifica la expresión por `languageId/expressionId` y conserva las fichas y ejemplos publicados en los que aparece. Los enlaces apuntan a la expresión o al ejemplo y muestran la revisión de la ficha de origen. Si falta la localización vigente, se ofrece el destino disponible en otro locale.

La consulta del original usa coincidencia exacta tras normalizar a NFC y quitar espacios exteriores. Admite lecturas archivadas que abarquen toda la expresión. Las búsquedas por lectura y en lengua de explicación admiten diferencias de mayúsculas y conservan diacríticos. En la dirección de explicación se buscan traducciones naturales, títulos, alias y términos declarados. La interfaz identifica los resultados obtenidos por términos de ficha. La consulta conserva los sentidos distintos aunque compartan el original. [Normalización Unicode en JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize).

El panel abierto desde una ficha solicita solo la partición de su nivel. En cuanto se escribe una consulta, y siempre que se abre sin ficha, solicita las que falten del idioma y reúne por identidad las expresiones que están en varios niveles, con las referencias de todos. Cada partición se guarda en memoria durante la visita. La entrada se evalúa en el navegador y cambiar de idioma o cerrar el panel cancela la descarga anterior. Los enlaces de resultados se cargan al navegarlos. La pestaña Libre conserva un borrador en memoria y muestra el estado pendiente de P08.

El diálogo nativo se abre desde el encabezado o desde el control de una expresión. La tarjeta activa aporta el contexto al encabezado y un ejemplo aporta su identificador estable. Al cerrar se restaura el foco al control de apertura y la ficha conserva su desplazamiento. [Elemento dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog), [patrón de diálogo modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

Con HSK 1 y HSK 2 el índice único pesaba 3,2 MB, 0,34 MB comprimido, y crecía con cada nivel. Repartido, abrir una ficha de HSK 1 descarga 1,3 MB, 0,12 MB comprimido, y el peso ya no depende de cuántos niveles tenga el curso. Un índice por lección pesaría menos al abrir, pero obligaría a cientos de peticiones en cada búsqueda.

## Formato compacto

Con HSK 4 la partición de un nivel llegó a 8,7 MB, 1,11 MB comprimida: cada frase repetía entera la categoría, la lectura y la glosa de cada palabra, los datos del idioma y la dirección de su ficha. HSK 5 tiene más de la mitad de las lecciones de los cuatro niveles anteriores juntos.

`packCorpus` escribe una sola vez cada palabra con su lectura y su glosa, cada ficha y cada dato común, y deja una fila por expresión que apunta a ellos. `unpackCorpus` lo despliega al cargar, y la búsqueda y el panel trabajan con los mismos registros de antes. Al compilar se comprueba que cada fila se recupera idéntica. La expresión que no cabe en ese molde, como una con glosas que abarcan varios segmentos, viaja entera. Nada se pierde y ningún idioma necesita un caso propio.

| Partición en español | Antes | Compacta | Antes, con gzip | Compacta, con gzip |
| --- | ---: | ---: | ---: | ---: |
| HSK 1 | 1,22 MB | 0,28 MB | 118 KB | 54 KB |
| HSK 2 | 1,91 MB | 0,39 MB | 223 KB | 85 KB |
| HSK 3 | 4,04 MB | 0,72 MB | 496 KB | 182 KB |
| HSK 4 | 8,69 MB | 1,40 MB | 1 114 KB | 387 KB |

Con HSK 5 terminado, la partición más grande es la suya: 2,1 MB, 557 KB con gzip. Es la mitad de lo que descargaba HSK 4 antes de este cambio, con más lecciones.

El campo `format` identifica la forma. Un archivo con otra se rechaza y el panel ofrece reintentar, igual que si la descarga falla.
