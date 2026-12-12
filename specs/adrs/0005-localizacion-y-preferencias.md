# ADR 0005 · Localización y preferencias

**Estado** aceptada para P04 · **Fecha** 2026-12-11.

Docusaurus genera el HTML en `es` y `en`. El build comprueba que el orden predeterminado del manifiesto, los locales configurados y los mensajes propios tengan cobertura coherente. Las etiquetas del catálogo y los textos revisados se leen de los paquetes compilados de cada locale. La ficha conserva su `CardKey` y los fragmentos originales conservan su `lang` y `dir`. [Internacionalización de Docusaurus](https://docusaurus.io/docs/i18n/introduction).

El selector usa destinos del manifiesto para fichas, grupos y portadas de idioma. Una ficha sin localización vigente enlaza a la página que explica su disponibilidad. Sus destinos vigentes conservan la identidad y pueden guardar el locale al activarlos. Los enlaces son navegables como HTML estático, incluso por teclado y con JavaScript desactivado. Los parámetros y el fragmento de la página acompañan el cambio de locale.

Al entrar por la portada genérica se aplica una elección explícita de la URL, después la preferencia local, después el primer idioma compatible del navegador y, finalmente, español. Elegir la portada española usa `?lang=es` para distinguir esa navegación aunque falle el almacenamiento. El cliente consume el parámetro y marca la entrada de historial como resuelta para conservarla al recargar o volver. Las rutas profundas y la portada `/en/` tienen un locale explícito. [Idiomas preferidos del navegador](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/languages).

`idiom.preferences.v1` conserva por origen las preferencias validadas independientemente. Los valores admitidos son un locale activo, la paleta `dark`, velocidad `0.75` o `1` y un booleano `showGlosses`. El selector actualiza el locale y conserva los demás campos válidos. Los controles de glosas y audio se integrarán con sus paquetes. La navegación sigue disponible cuando falla `localStorage`. [Almacenamiento local](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage).
