# P11 · Integración técnica del piloto de mandarín

**Estado** Integración técnica verificada en local. Publicación `blocked` por la entrega editorial externa.  
**Fecha** 2026-12-12, hora de Ciudad de México.  
**Base IDiom** `3ff1b34c2ea39382e8e03fcc20827ad4b51095d7` más los cambios de P11.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Verificación de la entrega

La comprobación `npm run verify:publication` valida el perfil `zh-hans`, la revisión vigente de las fichas y sus expresiones en `es/en`, los ejemplos y las muestras de audio referenciadas. Reutiliza el compilador para verificar las rutas en raíz y `/IDiom/`, las particiones de búsqueda y consulta contextual y los enlaces de audio compartidos entre locales. El verificador de archivos comprueba los SHA-256. El comando es de solo lectura y el resultado certifica estas comprobaciones técnicas del candidato.

El bloque inicial y la selección de muestras se documentan en el [contrato de entrega](../guides/contrato-de-entrega-v1.md#verificación-del-piloto-p11). `publication.json` identifica expresión, frase y contraste sin fijar el número de fichas ni el temario. La CI ejecuta el modo `--if-published`. El borrador y el trabajo independiente conservan su verificación normal. La falta de una edición de estándar verificada se informa como pendiente y conserva el estado de cobertura de P10.

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/publication.test.mjs` sobre P10 | Rojo. Faltaba el verificador de candidato P11. |
| `npm run verify:publication` con el repositorio actual | Salida 1. Perfil en borrador, bloque bilingüe y selección de audio pendientes. |
| `npm run verify:publication -- --if-published` | Salida 0 con diagnóstico pendiente. |
| `node --test tests/publication.test.mjs` | Cinco casos verdes. Incluyen un candidato aislado, fallback rechazado para el piloto, muestra no revisada, rutas o índices ausentes y SHA-256 alterado. |
| `npm run typecheck` y `npm test` | Tipos correctos y 74 pruebas verdes. |
| `npm run verify:dependencies` y `npm run content:generate -- --check` | 1 178 versiones inventariadas y siete archivos de contenido verificados. |
| `npm run verify:static` | Compilaciones `es/en` en raíz y `/IDiom/` con diez pruebas de artefacto verdes. |
| `npm run verify:navigation` | Compilación de consulta sintética `es/en` en `/IDiom/`. |
| `npm exec -- playwright test tests/ui/pilot.spec.ts --reporter=dot` | Seis de seis en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |
| `npm exec -- playwright test --reporter=dot` | 174 de 174 en los tres navegadores. |

Las pruebas usan un [candidato sintético en directorios temporales](../../tests/fixtures/p11.mjs) y el artefacto de pruebas de navegación. Los WAV sintéticos comprueban reproducción e integridad de archivos. La consulta de navegador recorre búsqueda, cambio de locale, recarga, reproducción a petición y referencias del panel contextual. La ficha sintética y sus particiones devuelven 404 en ambos locales de las dos compilaciones públicas. [Consulta sintética a 768×1024](P11/consulta-bilingue-fixture.png).

El primer recorrido detectó que el HTML bilingüe omitía los enlaces `hreflang`. Se emitieron los enlaces alternativos como hijos directos de `Head` y se confirmaron las dos referencias recíprocas en el HTML prerenderizado y en el navegador.

## Artefactos estáticos

| Ruta | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 182 235 B | 16 276 B |
| `/en/` | 180 413 B | 16 276 B |
| `/IDiom/` | 182 259 B | 16 276 B |
| `/IDiom/en/` | 180 435 B | 16 276 B |

`npm run measure:static` midió cinco visitas a `/IDiom/` en el perfil móvil reproducible de Chromium. Los LCP fueron 1 704, 1 244, 1 256, 1 256 y 1 280 ms. La mediana fue **1 256 ms** y el CLS fue **0** en las cinco visitas. La medición corresponde a la portada actual con el perfil en borrador.

## Verificación de una carpeta de entrega

Sobre `6507ef1`, la CLI de publicación requería un árbol completo de contenido. `--delivery` permite comprobar una carpeta `zh-hans` junto con el currículo, los locales y los demás idiomas del contenido base. El candidato se compone en memoria. La prueba usa un perfil base en borrador y una entrega sintética externa. Comprueba el informe bilingüe, el rechazo de un archivo con SHA-256 distinto y la conservación del perfil base. [Guía de integración](../guides/guia-integracion-contenido.md#7-validación-y-devolución-al-mantenedor).

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/publication.test.mjs` | La nueva prueba, ejecutada con `--test-name-pattern='carpeta de entrega'`, falló en la base por la opción desconocida. Seis pruebas verdes con el cambio. |
| `npm run verify:publication` y `npm run verify:publication -- --if-published` | El repositorio indica piloto pendiente. Salidas 1 y 0, respectivamente. |
| `npm run typecheck` y `npm test` | Tipos correctos y 91 pruebas verdes. |
| `npm run verify:static` y `npm run verify:navigation` | Builds `es/en` en raíz y `/IDiom/`, diez pruebas de artefacto verdes y 44 páginas sintéticas verificadas. |
| `npm exec -- playwright test tests/ui/pilot.spec.ts --reporter=dot` | Nueve recorridos verdes en Chromium, Firefox y WebKit. |

## Dependencias pendientes

- El [SDD particular de mandarín](../languages/zh-hans-sdd.md) está en el repositorio. Falta el bloque inicial revisado en español e inglés, con fuentes, mapeos, ejemplos y evidencia lingüística.
- Muestras autorizadas de expresión, frase y contraste, con revisión de pronunciación, variante e inteligibilidad. La comprobación automática evalúa la integridad y la referencia de cada recurso.
- Registro mínimo de estándar cuando se disponga de fuente y permiso. La vista conserva el estado pendiente.
- Formalización de los derechos y licencia propia registrados en [P00](P00-base.md#seguridad-y-autorización-de-publicación) y revisión del despliegue en P13. El repositorio conserva únicamente el perfil en borrador y la publicación real espera la entrega externa.
