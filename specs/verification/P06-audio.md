# P06 · Verificación de audio

**Estado de infraestructura** `verified` en local · **Validación editorial** pendiente · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `88bb20a03d8dbf4338881b80c14203a505cadcb0` más los cambios de P06.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

La interfaz puede reproducir archivos verificados por expresión y ejemplo o usar una voz local compatible. Incluye estados de carga, reproducción, error y ausencia de audio. Conserva la velocidad y la voz elegida al cambiar el idioma de explicación. El [ADR 0007](../adrs/0007-audio-local-y-activos-verificados.md) documenta la selección, las rutas y la distribución.

El fixture genera un WAV PCM de tres segundos y 48 044 bytes en cada corrida. Las pruebas reproducen ese archivo con el elemento de audio nativo y usan voces controladas para probar la selección y los errores. El tono acredita la transferencia y reproducción de archivos. La revisión de pronunciación se registra con las entregas editoriales. [Fixture de audio](../../tests/fixtures/p06.mjs).

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/audio.test.mjs` sobre P05 | Rojo inicial. Faltaban los módulos de selección de voces y control de reproducción. |
| `npm run typecheck` y `npm test` | Tipos correctos y 50 pruebas verdes, incluidas 5 de P06. |
| `npm run verify:dependencies` | 1 178 versiones con licencia inventariada. Se conservó el lockfile. |
| `npm run content:validate` y `npm run content:generate -- --check` | Contrato v1 válido y siete archivos de producción verificados. |
| `npm run verify:static` | Builds de producción `es/en` en `/` y `/IDiom/`, con diez pruebas de artefacto verdes. |
| `npm run verify:navigation` y `npm exec -- playwright test --reporter=dot` | 93 de 93 en Chromium, Firefox y WebKit, incluidas 12 pruebas de P06. |

La primera matriz de audio reprodujo el WAV y detectó que los tres motores restablecían `playbackRate` a `1` al cargar la fuente. El reproductor fija también `defaultPlaybackRate`. La ejecución final comprobó `0.75`, la detención, el reinicio y el final natural. La cancelación interna escucha los cambios de ruta desde que cambia la URL, incluso durante la carga del destino.

El WAV se descarga al activar el botón desde la ficha inglesa y se sirve desde `/IDiom/media/`. La prueba de publicación verifica que el SHA-256 de la salida corresponda a los bytes, detecta modificaciones e impide copiar recursos sin verificar. También se comprueban voces locales compatibles, variantes rechazadas, `voiceschanged`, error y reintento, preferencias, cancelación al cambiar de ficha y desactivación por expresión.

## Artefactos

| Ruta de producción | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 168 412 B | 15 300 B |
| `/en/` | 166 599 B | 15 300 B |
| `/IDiom/` | 168 438 B | 15 300 B |
| `/IDiom/en/` | 166 620 B | 15 300 B |

La compilación de producción sigue sin fichas ni audios editoriales publicados. El WAV queda en el artefacto aislado `build-navigation/`.

`npm run measure:static` midió cinco visitas a `/IDiom/` con Chromium y el perfil móvil de P05. Los LCP fueron 1 244, 1 176, 1 180, 1 196 y 1 184 ms. La mediana fue **1 184 ms** y el CLS fue **0** en las cinco visitas.

[Captura del WAV de prueba en reproducción a 360×800](P06/audio-fixture-movil.png).

## Sondeo de voz instalada

Se ejecutó la síntesis del dispositivo con la expresión sintética en la misma Mac, en los navegadores de Playwright sin interfaz gráfica. El sondeo observó los eventos del sintetizador con volumen cero o bajo. Sirve como prueba de ejecución, con la revisión acústica pendiente.

| Navegador | Voces locales enumeradas | Eventos observados |
| --- | ---: | --- |
| Chromium 159.0.8154.6 | 180 | Inicio y fin con voz compatible. |
| Firefox 159.0 | 53 | Inicio y fin con voz compatible. |
| WebKit 27.2 | 70 | El primer intento sin volumen quedó sin eventos. En la repetición, con hidratación confirmada y volumen `0.01`, emitió inicio y fin en `zh-CN` y el control volvió al estado inactivo. |

## Dependencias pendientes

- La validación lingüística del piloto espera archivos y fichas con revisión, licencia y evidencia de hablante competente. Quedan pendientes las muestras editoriales de expresión, frase y contraste por idioma.
- Quedan pendientes Safari en iOS y un dispositivo Android real. Las pruebas de navegador automatizadas verifican el entorno local de escritorio.
