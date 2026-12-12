# ADR 0009 · Traducción libre local por dirección acreditada

**Estado** Proveedor candidato, integración local implementada, publicación pendiente.  
**Fecha** 2026-12-12, hora de Ciudad de México.  
**Responsable de activación** Mantenimiento de IDiom previa comprobación de los informes técnicos y lingüísticos.

## Decisión

Integrar primero un adaptador para Chrome Translator API conforme al contrato `TranslationProvider`. Chrome entrega los recursos del modelo y ejecuta la traducción en el dispositivo. IDiom comprueba una dirección con `availability()`. Solo el botón «Permitir descarga y preparar» llama a `create()`, con la dirección y la señal de cancelación. Solo «Traducir» pasa el texto al objeto preparado. Abrir, cambiar dirección o escribir no crea sesiones. La salida se muestra como texto con el par, el motor y la versión del navegador. Cuando se documente un idioma intermedio se mostrará junto al par. [Documentación de Chrome](https://developer.chrome.com/docs/ai/translator-api), [especificación web](https://webmachinelearning.github.io/translation-api/).

La versión observable es la del navegador. El navegador administra la descarga, la caché y la actualización. La interfaz web no proporciona a IDiom una licencia, un hash o una versión del modelo para verificar su redistribución, ni permite atribuir el tamaño de la descarga a una revisión de pesos. IDiom no redistribuye el motor ni los pesos. El indicador de progreso usa los valores normalizados del navegador. La privacidad de Chrome permite que `availability()` señale descarga aunque haya recursos instalados para otro sitio. La descarga bajo demanda se distingue de la inferencia y debe medirse antes de habilitar el par. [Disponibilidad y descarga](https://developer.chrome.com/docs/ai/translator-api#model-download), [creación y cancelación](https://developer.mozilla.org/en-US/docs/Web/API/Translator/create_static).

## Alternativas

| Candidato | Integración observada en la documentación | Alcance de P08 |
| --- | --- | --- |
| Chrome Translator API | API de navegador con procesamiento local, recursos administrados por Chrome y detección por dirección | Adaptador sin incorporación de dependencias. Pendiente de versión, plataforma y dirección acreditadas. [API](https://developer.chrome.com/docs/ai/translator-api) |
| Bergamot y modelos de Mozilla | Motor y modelos publicados por separado. Firefox usa traducción local como función del navegador | Candidato para evaluar como runtime web. El Firefox de prueba no expuso `Translator`. Una incorporación de WASM requeriría seleccionar artefactos, comprobar licencia y medirlos. [Motor](https://github.com/browsermt/bergamot-translator), [modelos](https://github.com/mozilla/translations), [traducción de Firefox](https://support.mozilla.org/en-US/kb/website-translation) |
| Transformers.js | Motor Apache-2.0 con ejecución ONNX en navegador. La configuración permite seleccionar archivos locales | Candidato para evaluar con un modelo concreto, su licencia, tamaño, revisión y rendimiento. [Repositorio](https://github.com/huggingface/transformers.js), [carga de modelos](https://huggingface.co/docs/transformers.js/en/custom_usage) |
| Argos Translate | Motor Python para traducción local con paquetes de idioma propios | Útil como posible herramienta de desarrollo. Su ejecución distribuida como servicio requeriría una excepción D19 para IDiom. [Repositorio](https://github.com/argosopentech/argos-translate) |
| LibreTranslate | API autohospedada sobre Argos, presentada como aplicación AGPL-3.0 | Requiere un servicio de aplicación. Su uso remoto queda fuera del alcance estático acordado. [Repositorio](https://github.com/LibreTranslate/LibreTranslate) |

La comparación documental decide qué adaptador probar primero. La selección lingüística y la puntuación D19 esperan versiones y modelos reproducibles, mediciones y revisión del corpus. Para sustituir el motor se implementa otro `TranslationProvider` con sus propias reglas de acreditación.

## Registro y revisión

Cada entrada del [registro de publicación](../../config/translation-releases.mts) identifica una dirección BCP 47, versión completa de Chrome, plataforma, indicador móvil y un informe bajo `specs/verification/P08/`. La compilación rechaza entradas inválidas o duplicadas e informes ausentes o vacíos. La revisión del contenido del informe es responsabilidad de mantenimiento. En ejecución se confirma la versión exacta de Google Chrome mediante Client Hints y la disponibilidad del par. Una acreditación de escritorio no habilita móvil. Las actualizaciones del navegador requieren una comprobación nueva antes de ampliar el registro.

Cada informe debe incluir procedencia y licencia del corpus separado de desarrollo, evaluación lingüística por dirección, resultados críticos y nombres o referencias de las revisiones reales, además de las mediciones, licencia/condiciones del proveedor y limitaciones. Aplican la rúbrica, los umbrales y la prueba offline del [contrato](../core/language-services-sdd.md#42-prueba-técnica-obligatoria). Los informes deben especificar el hardware probado y el alcance de su extrapolación dentro de cada plataforma. Cuando el modelo administrado cambie y pueda detectarse o haya evidencia de regresión, mantenimiento retira la dirección y vuelve a verificarla. El resultado de P08 contiene un registro público vacío y una política sintética exclusiva del build de pruebas. [Evidencia de P08](../verification/P08-libre.md).
