# P03 · Verificación de navegación y búsqueda

**Estado** `verified` en local · **Fecha** 2026-12-11, hora de Ciudad de México.

**Base IDiom** `89bf7be17ae07cf8a4d8330b44c3c65d16bfbc3a` más los cambios de P03.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

El encabezado, el catálogo, el sidebar y las rutas se generan a partir del manifiesto de contenido. La búsqueda usa índices estáticos por idioma y locale. La biblioteca conserva favoritos y las 30 lecturas más recientes por identidad de ficha. El [ADR 0004](../adrs/0004-navegacion-estatica-y-biblioteca.md) registra las decisiones de compilación, privacidad y persistencia.

Los recorridos de fichas usan un [fixture sintético](../../tests/fixtures/p03.mjs) con dos idiomas. La compilación genera `build-navigation/` con esos datos. Los artefactos de producción conservan el catálogo de prioridades planificadas y excluyen las rutas e índices de prueba. [Ficha sintética a 1280×800](P03/ficha-fixture.png), [búsqueda sintética a 360×800](P03/busqueda-fixture.png).

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/navigation.test.mjs` antes de implementar la navegación | Rojo. Faltaba el módulo que proyecta los artefactos generados en el catálogo y las rutas. |
| `npm run typecheck` y `npm test` | Tipos correctos y 37 pruebas verdes, incluidas 4 de P03. Cubren identidad de rutas, exclusión de borradores, búsqueda y su fallback de segmentación, y validación y fusión de la biblioteca. |
| `npm run content:generate -- --check` | 7 archivos generados verificados. |
| `npm run verify:dependencies` | 1 178 pares paquete/versión con licencia inventariada. El lockfile conserva las versiones de P02. |
| `npm run verify:static` | 2 compilaciones en `/` y `/IDiom/` y 10 pruebas de artefacto verdes, incluida la exclusión de datos sintéticos. |
| `npm run test:ui` | 54 de 54 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2, incluidas 24 pruebas P03. |

Las primeras pruebas de navegador detectaron una compilación incorrecta de los iterables de búsqueda y biblioteca. La conversión explícita con `Array.from` corrigió la salida del compilador. La prueba de artefacto detectó además datos sintéticos en el HTML de producción al alternar configuraciones con caché compartida. Se corrigió aislando la caché por origen de datos y ruta base. WebKit mostró que un clic puede abrir el diálogo sin enfocar el botón. Los diálogos recuerdan el botón que los abrió para devolverle el foco. En Firefox, `fill()` completa su propia composición. La prueba ahora emite la entrada intermedia de forma explícita y comprueba que Enter conserva el diálogo abierto.

Los recorridos incluyen URL directa y recarga, ancestros abiertos, equivalentes elegidos por el usuario, historial, canonical y alternates, rutas antiguas con JS desactivado y ausencia de borradores. La búsqueda comprueba CJK, tonos, cirílico y coincidencias aproximadas, filtro, teclado e IME. Las peticiones de red observadas se limitan a las rutas estáticas de índices para la búsqueda. La biblioteca se prueba con dos pestañas, cambio de locale, almacenamiento bloqueado, exportación e importación JSON y borrado selectivo.

## Tamaño y rendimiento

| Ruta de producción | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 166 605 B | 14 460 B |
| `/en/` | 164 868 B | 14 460 B |
| `/IDiom/` | 166 631 B | 14 460 B |
| `/IDiom/en/` | 164 886 B | 14 460 B |

Los tamaños corresponden a las referencias JS y CSS de cada HTML. El presupuesto de entrada es 300 KiB para JS y 100 KiB para CSS. Las pruebas de navegador verificaron que abrir el diálogo de búsqueda mantiene los índices sin cargar hasta introducir texto.

`npm run measure:static` ejecutó cinco visitas limpias a la portada `/IDiom/` con Chromium, perfil móvil de 360×800, CPU simulada a 4×, latencia de 150 ms, descarga de 1,6 Mb/s y caché desactivada. Las muestras de LCP fueron 1 416, 1 148, 1 168, 1 140 y 1 144 ms. La mediana fue **1 148 ms** y el CLS fue **0** en las cinco visitas.

## Dependencias pendientes

- La publicación real espera los paquetes editoriales externos, sus SDD particulares y las revisiones previstas. La compilación de producción contiene cero fichas publicadas.
- P04 amplía preferencias y reglas de selección de locale. P05 incorpora el render lingüístico anotado. P07 añade el panel contextual y su acceso desde el encabezado.
- Quedan por comprobar el zoom al 200 %, un lector de pantalla manual y el IME en dispositivos reales. Las pruebas de composición de P03 usan eventos controlados en el navegador.
