# ADR 0007 · Audio local y activos verificados

**Estado** aceptada para P06 · **Fecha** 2026-12-11.

El generador valida el registro y comprueba el SHA-256 del archivo fuente. Los recursos verificados asociados a expresiones publicadas se escriben en la misma transacción que los manifiestos bajo `media/<idioma>/<sha256>.<ext>`. El build vuelve a comprobar esos bytes y emite una copia en la base del sitio. Los locales enlazan esa ruta compartida, que cambia cuando cambian los bytes. El navegador inicia la petición al activar el botón.

La reproducción prefiere archivos revisados compatibles con el navegador. Si el archivo falla, puede intentar una voz del sistema cuyo `localService` sea verdadero. La etiqueta exacta precede a las variantes declaradas por el perfil. La selección exige coincidencia de idioma y escritura y respeta cualquier región explícita del original. La interfaz distingue grabación revisada, síntesis revisada y voz sintética del dispositivo. [Enumeración de voces](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices), [voces locales](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService).

La síntesis usa el original o el texto alternativo revisado de `synthesis`. La expresión puede desactivarla con `synthesis: null`. Las preferencias guardan velocidad y voz por etiqueta del original. El cambio de ficha, el cierre o la siguiente reproducción cancelan la anterior. Se usan los eventos reales del navegador para indicar carga, reproducción y error. [Reproducción de medios](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/play), [velocidad de síntesis](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisUtterance/rate).

El sitio usa sus archivos estáticos y las capacidades ya disponibles en el dispositivo. La prueba técnica distribuye un tono PCM generado durante la prueba. La evidencia de pronunciación y los derechos de distribución de cada audio editorial se comprueban con la entrega externa.
