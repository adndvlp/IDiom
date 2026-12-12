# P10 · Verificación del registro y la cobertura de estándares

**Estado** Infraestructura verificada en local. Publicación de ediciones oficiales pendiente.  
**Fecha** 2026-12-12, hora de Ciudad de México.  
**Base IDiom** `335a245f08c027d3c5f1d7b15f167a24233bb6d4` más los cambios de P10.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

El validador incorpora registros por idioma y edición. La vista en español e inglés distingue requisitos mapeados, parciales y pendientes, e identifica los inventarios sin denominador acreditado. El progreso opcional distingue consultas, marcas de estudio y ejercicios aprobados. [ADR 0011](../adrs/0011-registro-de-estandares.md), [fixture P10](../../tests/fixtures/p10.mjs).

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/standards.test.mjs` sobre P09 | Rojo. Faltaban el cálculo de cobertura, el almacenamiento de estudio y el registro editorial. |
| `npm run typecheck` y `npm test` | Tipos correctos y 69 pruebas verdes. Incluyen cinco de estándares y una de lectura editorial por CLI. |
| `npm run verify:dependencies` | 1 178 versiones inventariadas. |
| `npm run content:generate -- --check` | Siete artefactos editoriales verificados. |
| `npm run verify:static` | Builds estáticos `es/en` en raíz y `/IDiom/` con diez pruebas de artefacto verdes. |
| `npm run verify:navigation` | Builds de fixtures `es/en` en `/IDiom/`. |
| `npm exec -- playwright test --reporter=dot` | 168 de 168 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2, incluidas las 15 ejecuciones de cobertura de P10. |

Los casos de contrato verifican los localizadores duplicados, denominadores inconsistentes, fuentes sin respaldo y referencias ausentes o de otra edición. Los recorridos de navegador comprueban la carga a petición, el reintento, las brechas por locale, las marcas locales y la evidencia recibida de P09. El intento corregido y aceptado aparece en su habilidad y locale. La alternativa de transcripción conserva la autoevaluación.

## Artefactos

| Ruta | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 182 235 B | 16 276 B |
| `/en/` | 180 413 B | 16 276 B |
| `/IDiom/` | 182 259 B | 16 276 B |
| `/IDiom/en/` | 180 435 B | 16 276 B |

La compilación de prueba genera 6 550 B de JSON de estándares repartidos entre es y en. La compilación pública carece de estas particiones. [Cobertura sintética sin progreso a 768×1024](P10/cobertura-sintetica.png), [estado pendiente a 360×800](P10/cobertura-pendiente-movil.png).

`npm run measure:static` midió cinco visitas a `/IDiom/` en el perfil móvil reproducible de Chromium. Los LCP fueron 1 572, 1 268, 1 772, 1 316 y 1 300 ms. La mediana fue **1 316 ms** y el CLS fue **0** en las cinco visitas.

## Regresión de citas duplicadas

Sobre `4b9e9de`, una edición podía sumar dos requisitos que citaban el mismo documento y localizador mediante IDs de fuente distintos. La regresión usa un host en mayúsculas, el puerto HTTPS explícito y espacios exteriores en el localizador para reproducir el doble conteo. La validación comprueba la cita normalizada dentro de cada edición. La prueba admite el mismo localizador en documentos distintos y comprueba el inventario publicado. [Prueba de estándares](../../tests/standards.test.mjs).

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/standards.test.mjs` | Rojo en la base porque aceptaba la cita duplicada. Seis pruebas verdes con el cambio. |
| `npm run typecheck` y `npm test` | Tipos correctos y 90 pruebas verdes. |
| `npm run verify:static` y `npm run verify:navigation` | Builds `es/en` en raíz y `/IDiom/`, diez pruebas de artefacto verdes y 44 páginas sintéticas verificadas. |
| `npm exec -- playwright test tests/ui/standards.spec.ts --reporter=dot` | 15 de 15 en Chromium, Firefox y WebKit. |

## Dependencias pendientes

- Las fuentes oficiales, permisos de uso, descripciones originales, denominadores auditados y correspondencias de cada edición serán entregados y revisados externamente. El artefacto público carece de inventarios oficiales y de porcentajes de cobertura.
- La evidencia de habilidades depende de ejercicios y audio editoriales revisados en la ficha y locale disponibles. Quedan pendientes los recorridos manuales con lector de pantalla y zoom nativo.
