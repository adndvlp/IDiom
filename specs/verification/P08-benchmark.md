# P08 · Banco de medición de traducción local

**Fecha** 2026-12-12, Ciudad de México.  
**Base IDiom** `b2e24ddda5aa802e93a904f390ecd3f6740bc0ac` más los cambios de este banco de medición.  
**Estado** Flujo técnico verificado con un traductor simulado. Medición nativa y acreditación de direcciones pendientes.

## Entrada de desarrollo

`npm run measure:translation -- --input <archivo>` lee un JSON de desarrollo para una dirección. Los campos son `version` con valor `1`, `source` y `target` con etiquetas BCP 47 canónicas distintas, y `text` y `editedText` con 100 puntos de código cada uno y contenido distinto. Las dos muestras sirven para medir latencia y comprobar el cambio de entrada. El corpus de aceptación y la revisión lingüística siguen el [contrato de P08](../core/language-services-sdd.md#42-prueba-técnica-obligatoria).

El comando abre Chrome con un perfil temporal y usa el adaptador del sitio desde loopback. Si Chrome indica que los recursos requieren descarga, el comando registra el bloqueo y termina con salida 1. `--allow-download` autoriza expresamente esa preparación en el navegador mediante un clic. El informe registra el tiempo inicial y el progreso normalizado cuando Chrome lo proporciona. El tamaño real de los recursos y la memoria pico del modelo se registran como desconocidos hasta medirlos por separado. [Disponibilidad y descarga en Chrome](https://developer.chrome.com/docs/ai/translator-api#model-download).

## Mediciones e informe

- En cada una de diez sesiones nuevas, la medición fría incluye la preparación con los recursos ya disponibles y la primera traducción. La medición caliente repite la operación en esa misma sesión. Se registran p50 y p95 por rango más próximo, y se comprueba el límite de 30 s por operación.
- Con el contexto de navegador offline, el banco repite las traducciones, compara en memoria un resultado editado y verifica la cancelación de una solicitud en curso. El p95 caliente se compara con el umbral de P08. El informe conserva el entorno, los tiempos y los resultados de comprobación. El texto y las traducciones permanecen en memoria.
- El modo offline de Playwright emula el corte de red del contexto. La acreditación requiere comprobar las conexiones del motor nativo con el dispositivo desconectado y completar las pruebas de calidad y licencias de la dirección. [Emulación offline de Playwright](https://playwright.dev/docs/api/class-browsercontext#browser-context-set-offline).

## Evidencia

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/translation-benchmark.test.mjs` antes de la implementación | Rojo por módulo de medición ausente. |
| `npm run typecheck` y `npm test` | Tipos correctos y 87 pruebas verdes. Se verificaron entrada, percentiles, liberación de sesiones y ausencia de texto en el resultado. |
| `npm run verify:static` y `npm run verify:navigation` | Diez comprobaciones estáticas verdes en raíz y `/IDiom/`. Artefacto bilingüe sintético de 44 páginas verificadas. |
| `npm exec -- playwright test tests/ui/free-translation.spec.ts tests/ui/translation-benchmark.spec.ts --reporter=dot` | Treinta pruebas verdes en Chromium, Firefox y WebKit, incluidas nueve del banco de medición con un traductor simulado. Se verificaron el bloqueo sin consentimiento, la activación por clic, las diez sesiones offline y la omisión del texto en los errores del proveedor. |
| `npm run measure:translation` con entrada sintética en Chrome 158.0.8127.108 | `es → zh-Hans` devolvió `download-required`. Con la configuración predeterminada, la preparación quedó bloqueada y el proceso terminó con salida 1. |

El [registro público de direcciones](../../config/translation-releases.mts) conserva su estado pendiente. La disponibilidad informada por Chrome y las pruebas del banco con un doble quedan registradas como evidencia técnica de sus respectivos entornos.
