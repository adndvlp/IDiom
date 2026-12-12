# ADR 0008 · Consulta contextual local

**Estado** aceptada para P07 · **Fecha** 2026-12-11.

La compilación genera una partición estática por idioma estudiado y locale de explicación. Cada registro identifica la expresión por `languageId/expressionId` y conserva las fichas y ejemplos publicados en los que aparece. Los enlaces apuntan a la expresión o al ejemplo y muestran la revisión de la ficha de origen. Si falta la localización vigente, se ofrece el destino disponible en otro locale.

La consulta del original usa coincidencia exacta tras normalizar a NFC y quitar espacios exteriores. Admite lecturas archivadas que abarquen toda la expresión. Las búsquedas por lectura y en lengua de explicación admiten diferencias de mayúsculas y conservan diacríticos. En la dirección de explicación se buscan traducciones naturales, títulos, alias y términos declarados. La interfaz identifica los resultados obtenidos por términos de ficha. La consulta conserva los sentidos distintos aunque compartan el original. [Normalización Unicode en JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize).

El panel solicita la partición por su ruta fija al abrirla y la guarda en memoria durante la visita. La entrada se evalúa en el navegador y cambiar de idioma o cerrar el panel cancela la descarga anterior. Los enlaces de resultados se cargan al navegarlos. La pestaña Libre conserva un borrador en memoria y muestra el estado pendiente de P08.

El diálogo nativo se abre desde el encabezado o desde el control de una expresión. La tarjeta activa aporta el contexto al encabezado y un ejemplo aporta su identificador estable. Al cerrar se restaura el foco al control de apertura y la ficha conserva su desplazamiento. [Elemento dialog](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog), [patrón de diálogo modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
