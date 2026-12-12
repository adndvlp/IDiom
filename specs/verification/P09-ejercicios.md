# P09 · Verificación de ejercicios y repaso local

**Estado** Infraestructura de práctica y repaso verificada en local. Publicación editorial pendiente.  
**Fecha** 2026-12-12, hora de Ciudad de México.  
**Base IDiom** `1cd341b8988e561ab0591b3189d411e8a760a091` más los cambios de P09.

**Entorno** macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

## Alcance

El panel en español e inglés carga los ejercicios después de abrir la práctica. Los registros requieren ficha y expresiones vigentes, consigna y feedback localizados, y revisión editorial. El repaso es optativo y el historial se conserva en la base local de aprendizaje. El [ADR 0010](../adrs/0010-ejercicios-y-repaso-local.md) describe los contratos y las reglas de publicación. El escenario de prueba usa seis ejercicios sintéticos en español y uno en inglés con un WAV sintético de P06. [Fixture P09](../../tests/fixtures/p09.mjs).

## Pruebas

| Comprobación | Resultado observado |
| --- | --- |
| `node --test tests/learning.test.mjs` sobre P08 | Rojo. Faltaban el corrector y el algoritmo de agenda. Al añadirlos, la prueba de compilación siguió roja hasta incorporar el contrato editorial. |
| `npm run typecheck` y `npm test` | Tipos correctos y 63 pruebas verdes. Incluyen cinco pruebas de aprendizaje y la entrada editorial por CLI. |
| `npm run verify:dependencies` | 1 178 versiones de dependencias con licencia inventariada. |
| `npm run content:generate -- --check` | Siete artefactos editoriales verificados. |
| `npm run verify:static` | Builds estáticos `es/en` en raíz y `/IDiom/`, con diez pruebas de artefacto verdes. |
| `npm run verify:navigation` | Builds de fixtures `es/en` en `/IDiom/`. |
| `npm exec -- playwright test tests/ui/practice.spec.ts --reporter=dot` | 21 de 21 en Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2. |
| `npm exec -- playwright test --reporter=dot` | 153 de 153 en los tres navegadores, incluida la comprobación del horario de repaso al cruzar el cambio de hora en `America/New_York`. |

Los recorridos cubren seis modalidades, alternativas NFC, contraste de tonos, teclado, composición con IME, foco, carga a petición, audio ausente, transcripción, opt-in, cambio de locale, horarios UTC, revisiones obsoletas, pausa, posposición, omisión, importación idempotente y borrado selectivo. Dos pestañas guardan ambas calificaciones y se verifica el contenido del respaldo. La simulación de cuota deja el repaso en memoria y permite que favoritos siga persistiendo. [Práctica sintética a 360×800](P09/practica-sintetica-movil.png), [agenda sin progreso a 360×800](P09/agenda-sin-progreso.png).

## Artefactos estáticos

| Ruta | JS inicial gzip | CSS inicial gzip |
| --- | ---: | ---: |
| `/` | 181 056 B | 16 100 B |
| `/en/` | 179 235 B | 16 100 B |
| `/IDiom/` | 181 079 B | 16 100 B |
| `/IDiom/en/` | 179 255 B | 16 100 B |

La compilación de prueba genera cuatro archivos JSON de práctica y agenda, con 3 408 B en total. La compilación pública carece de esas particiones mientras estén pendientes los ejercicios revisados.

`npm run measure:static` midió cinco visitas a `/IDiom/` en el perfil móvil reproducible de Chromium. Los LCP fueron 1 336, 1 224, 1 240, 1 260 y 1 260 ms. La mediana fue **1 260 ms** y el CLS fue **0** en las cinco visitas.

## Dependencias pendientes

- Los ejercicios públicos esperan archivos editoriales externos por idioma y locale, revisión de alternativas, consignas y explicaciones. La escucha pública requiere recursos reales licenciados y revisados para las expresiones vinculadas.
- Los IDs de competencias quedan listos para el registro de P10. La agenda usa calificaciones de repaso, y distingue la autoevaluación de los intentos corregidos.
- Queda pendiente el recorrido manual con lector de pantalla y zoom nativo, y la reproducción de audio editorial real en Android e iOS.
