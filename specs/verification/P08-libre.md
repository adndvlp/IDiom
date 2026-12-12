# P08 · Verificación de traducción libre

**Estado** Infraestructura verificada en local. Publicación de pares `blocked`.  
**Fecha** 2026-12-12, hora de Ciudad de México.  
**Base IDiom** `fd7ce3c97c13dfc4962e172076bc36d15ee6bb07` más los cambios de P08.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Sondas nativas

Se ejecutó `node scripts/probe-translation.mjs <navegador>` en perfiles temporales y un origen de loopback, sin introducir texto ni iniciar la preparación. Las 16 direcciones corresponden a `es` y `en` con `zh-Hans`, `fr`, `ru` y `de`, en ambos sentidos.

| Navegador | Resultado observado |
| --- | --- |
| Google Chrome 158.0.8127.108 | Expuso la API en contexto seguro y devolvió `downloadable` para las 16 direcciones. Client Hints informaron Google Chrome 158.0.8127.108, macOS, escritorio. |
| Chromium headless 159.0.8154.6 | Expuso la API. Las 16 consultas agotaron el límite de 5 s de la sonda. |
| Firefox 159.0 y WebKit 27.2 de Playwright | `globalThis.Translator` no estaba expuesto. |

El [ADR 0009](../adrs/0009-traduccion-libre-local.md) describe el adaptador seleccionado para evaluación y el registro público por dirección. Estos estados de API documentan la capacidad reportada en un entorno concreto. Falta la prueba del modelo local por dirección.

## Pruebas automatizadas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/translation.test.mjs` sobre P07 | Rojo. Faltaban los módulos del registro y del adaptador nativo. |
| `npm run typecheck` y `npm test` | Tipos correctos y 57 pruebas verdes, incluidas cuatro de P08. |
| `npm run verify:dependencies` | 1 178 versiones inventariadas. Se conservó el lockfile. |
| `npm run content:generate -- --check` | Siete artefactos de contenido verificados. |
| `npm run verify:static` | Builds `es/en` en raíz y `/IDiom/`, con diez pruebas de artefacto verdes. |
| `npm run verify:navigation` | Build estático de fixtures `es/en` en `/IDiom/`. |
| `npm exec -- playwright test --reporter=dot` | 131 de 132. Un caso de P08 cerró la página de Firefox al usar el despacho genérico de composición de Playwright. |
| `npm exec -- playwright test tests/ui/free-translation.spec.ts --reporter=dot` | 21 de 21 con el evento `CompositionEvent` explícito, incluidas las tres ejecuciones del caso corregido. Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |

El panel parte del idioma de explicación y toma el idioma estudiado de la ficha o página de idioma. El texto se mantiene en memoria al cambiar de pestaña y cerrar el panel. Los recorridos con dobles de navegador verifican que solo las acciones explícitas preparan y traducen, que se conserva el borrador ante errores, que se descartan respuestas tardías y que la salida se escapa. La repetición con las solicitudes de página bloqueadas por Playwright comprueba que el panel y el adaptador simulado no realizan solicitudes. La voz usa el adaptador local de P06 y solo se ofrece si hay una voz compatible.

La primera prueba de interfaz detectó un fallo de hidratación en Chromium. La transformación del build convertía la expansión de `Set` en una concatenación que pasaba el objeto a `Intl.DisplayNames`. La conversión explícita con `Array.from` conserva la lista de etiquetas.

## Artefactos estáticos

| Ruta | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 179 623 B | 15 866 B |
| `/en/` | 177 802 B | 15 866 B |
| `/IDiom/` | 179 649 B | 15 866 B |
| `/IDiom/en/` | 177 824 B | 15 866 B |

En el artefacto público, el registro de acreditaciones está vacío, por lo que elegir un par no activa el adaptador. [Captura del estado público a 360×800](P08/par-pendiente-movil.png).

`npm run measure:static` midió cinco visitas a `/IDiom/` con el perfil móvil reproducible de Chromium. Los LCP fueron 1 300, 1 220, 1 208, 1 212 y 1 208 ms. La mediana fue **1 212 ms** y el CLS fue **0** en las cinco visitas.

## Dependencias pendientes

- El corpus de aceptación con 30 frases por dirección, derechos de uso y revisión lingüística externa. Ninguna dirección pública se acredita con el corpus sintético.
- Descarga de recursos reales con consentimiento, verificación de licencia y limitaciones, inferencia offline con recursos preparados, memoria, tamaño y p50/p95 en diez ejecuciones frías y calientes por entorno. El [banco de medición de P08](P08-benchmark.md) prepara el recorrido y sus informes. Se mantienen los umbrales del contrato.
- Pruebas en hardware Android y iOS y revisión manual con lector de pantalla y zoom nativo. Las pruebas de viewport no acreditan motores móviles.
