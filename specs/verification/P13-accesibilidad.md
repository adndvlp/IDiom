# P13 · Accesibilidad al ampliar la interfaz

**Fecha** 2026-12-12, Ciudad de México.  
**Base IDiom** `c68b004bc1342e77a8992de84dbb8f8a71c7bf52` más las correcciones de este seguimiento.  
**Estado** Zoom nativo verificado en Chromium. Revisión manual con lector de pantalla pendiente.

Este seguimiento cubre el zoom al 200 % y los recorridos de teclado de la matriz transversal. Reutiliza el catálogo y las fichas sintéticas de `build-navigation`. La tabla de paradigmas conserva su desplazamiento dentro de su contenedor. [Ampliación de texto](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [redistribución del contenido](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html).

## Correcciones observadas

- A 320 píxeles CSS, el menú **Idiomas** se superponía al botón de búsqueda. El ajuste del espacio de la barra mantiene separados los controles en español e inglés.
- Los nombres largos de las voces locales ampliaban el documento hasta 331 píxeles en una ventana de 320. El selector conserva el ancho de la ficha y mantiene las etiquetas completas de las opciones de voz.
- **Idiomas** quedaba abierto con Escape. Ambos menús de idioma ahora se cierran al mover el foco a otro control y lo devuelven al encabezado del menú cuando se pulsa Escape. [Patrón de menú desplegable de navegación](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/).

## Verificación

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0 y Playwright 1.65.1.

Chrome for Testing 159.0.8154.6 se ejecutó con un perfil temporal. Una extensión de prueba fijó el zoom del navegador con `tabs.setZoom(tabId, 2)`. El factor de píxeles del dispositivo se duplicó. La ventana de 1 280 pasó a 640 píxeles CSS y la de 640 pasó a 320. A 320 píxeles CSS, las portadas y fichas de ambos locales mantuvieron un ancho de 320 y cada control de la barra conservó su espacio. Se usaron Tab, Enter y Escape en los menús, el cambio de idioma y los paneles de consulta, práctica y cobertura. [API de zoom de Chromium](https://developer.chrome.com/docs/extensions/reference/api/tabs#method-setZoom).

| Comprobación | Resultado observado |
| --- | --- |
| `npm exec -- playwright test tests/ui/accessibility.spec.ts --project=chromium --reporter=dot` antes de corregir | Tres casos fallaron. Escape dejó abierto el menú en ambos anchos y la ficha tuvo desplazamiento horizontal a 320. |
| `npm run typecheck` y `npm test` | Tipos correctos y 84 pruebas verdes. |
| `npm run verify:static` | Diez pruebas verdes en raíz y `/IDiom/`. Los presupuestos de archivos de entrada de P13 se mantuvieron. |
| `npm run verify:navigation` | Artefacto bilingüe sintético de 44 páginas verificadas. |
| `npm exec -- playwright test --reporter=dot` | 189 de 189 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |

Los casos automatizados usan ventanas de 640 y 320 píxeles CSS en los tres motores de Playwright. Verifican nombres y roles accesibles, cambios de foco y conservación del ancho. También queda pendiente la comprobación del zoom nativo en Firefox y Safari, y la revisión con tecnologías de asistencia en escritorio y dispositivos móviles.
