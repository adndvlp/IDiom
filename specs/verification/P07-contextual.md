# P07 · Verificación de consulta contextual

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `9329f9f89803e49426c55d8cfa106635a80fa661` más los cambios de P07.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

El panel permite consultar un original, una lectura completa o un término localizado desde el encabezado, una ficha o un ejemplo. Muestra sentidos distintos, glosas disponibles, ejemplos y vínculos a las fichas revisadas. El [ADR 0008](../adrs/0008-consulta-contextual-local.md) detalla las reglas de coincidencia, la trazabilidad y el ciclo de vida de las particiones.

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/contextual.test.mjs` sobre P06 | Rojo. Faltaba el módulo de consulta contextual. |
| `npm exec -- playwright test tests/ui/contextual.spec.ts --project=chromium --grep 'sitio sin fichas' --timeout=6000` sobre P06 | Rojo. La portada todavía carecía del acceso al panel. |
| `npm run typecheck` y `npm test` | Tipos correctos y 53 pruebas verdes, incluidas tres de P07. |
| `npm run verify:dependencies` | 1 178 versiones con licencia inventariada. Se conservó el lockfile. |
| `npm run content:generate -- --check` | Siete archivos de contenido verificados. |
| `npm run verify:static` | Builds `es/en` en `/` y `/IDiom/` con diez pruebas de artefacto verdes. |
| `npm run verify:navigation` y `npm exec -- playwright test --reporter=dot` | 111 de 111 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2, incluidas 18 pruebas P07. |

Los recorridos verifican originales CJK con varios sentidos, lecturas en NFC, dirección inversa, ausencia de glosa, texto fuera del corpus, fallback de locale y enlaces con revisión. La partición se solicita por una ruta fija y la búsqueda sigue funcionando con la red desactivada tras cargarla. Otro caso retiene una respuesta y verifica que cambiar de idioma cancela su solicitud. Las pruebas de interfaz también verifican el borrador libre en memoria, teclado, foco y desplazamiento independiente del panel. [Fixture P07](../../tests/fixtures/p07.mjs).

## Artefactos

| Ruta de producción | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 173 897 B | 15 822 B |
| `/en/` | 172 081 B | 15 822 B |
| `/IDiom/` | 173 924 B | 15 822 B |
| `/IDiom/en/` | 172 101 B | 15 822 B |

El artefacto de pruebas contiene seis particiones sintéticas de corpus, con 13 780 bytes en total. La de mayor tamaño tiene 5 602 bytes. Se descarga por idioma estudiado y locale después de abrir el panel. [Coincidencias de prueba](P07/coincidencias-fixture.png), [consulta sin coincidencias a 360×800](P07/fuera-del-corpus-movil.png).

`npm run measure:static` midió cinco visitas a `/IDiom/` con Chromium y el perfil móvil de P06. Los LCP fueron 1 360, 1 224, 1 228, 1 228 y 1 216 ms. La mediana fue **1 228 ms** y el CLS fue **0** en las cinco visitas.

## Dependencias pendientes

- La cobertura real espera fichas y localizaciones revisadas de las entregas editoriales externas. La compilación pública mantiene el aviso de corpus vacío.
- P08 incorpora la traducción libre cuando se acredite un motor. La pestaña Libre ofrece un borrador local durante la visita.
- Queda pendiente la revisión manual con lector de pantalla y zoom nativo. Se comprobaron recorridos de teclado y reflow en navegador.
