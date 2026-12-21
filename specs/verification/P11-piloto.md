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

## Compuerta sin grabaciones y aviso de revisión con IA

**Fecha** 2026-12-21. Base `1f08baa`. Entorno Linux x86_64, Node 26.13.1, npm 11.20.0, TypeScript 7.0.2, Docusaurus 3.10.2 y Playwright 1.65.1 con Chrome for Testing 158.0.8127.88.

El [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md) elimina el requisito de grabaciones y admite la revisión con IA. `assessPilot` deja de exigir `publication.json`. Si el archivo existe, sigue validando las muestras. El panel de disponibilidad añade el aviso de revisión con IA en `es` y `en`.

| Comprobación | Resultado observado |
| --- | --- |
| `node --test --test-name-pattern='sin grabaciones' tests/publication.test.mjs` | Rojo en la base: `Falta publication.json con las muestras de expresión, frase y contraste.` Verde con el cambio. |
| `node --test tests/publication.test.mjs` | 7 de 7. Las dos pruebas que exigían grabaciones ahora comprueban que el borrador no las pide y que las muestras declaradas se siguen validando. |
| `tests/ui/base.spec.ts`, consulta sin JavaScript | Rojo con el build anterior porque faltaba el aviso. Verde tras `npm run verify:static`. |
| `npm run typecheck` y `npm test` | Tipos correctos y 104 pruebas verdes. |
| `npm run verify:static` y `npm run verify:navigation` | Cinco pruebas de artefacto verdes por montaje y 44 páginas sintéticas verificadas. |
| `npx playwright test` en Chromium con un config temporal no versionado | 79 de 79. Firefox y WebKit no están instalados en el entorno y no se ejecutaron. |
| `npm run verify:publication` | Salida 1. Quedan el perfil y el bloque revisado; el audio ya no figura. |
| `npm run verify:release` | Salida 1 con el piloto P11 como único bloqueo. |

## Dependencias pendientes

- El [SDD particular](../languages/zh-hans-sdd.md) y las 22 fichas bilingües de mandarín están en el repositorio. El [registro de B01](P11-zh-hans-B01.md) documenta el borrador integrado y la revisión lingüística pendiente.
- Desde el 2026-12-21, el piloto no requiere grabaciones: suena la voz del dispositivo y la revisión puede hacerse con IA ([ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md)). Si se incluyen grabaciones, se siguen comprobando su integridad y su referencia.
- Registro mínimo de estándar cuando se disponga de fuente y permiso. La vista conserva el estado pendiente.
- Revisión del despliegue en P13. La licencia y el registro de derechos están formalizados desde el 2026-12-21.
