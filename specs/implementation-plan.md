# Plan incremental de implementación y aceptación

Estado inicial del SDD v0.2: ninguna implementación ni prueba ejecutada. El avance se registra en las verificaciones de [P00](verification/P00-base.md), [P01](verification/P01-contrato.md), [P02](verification/P02-curriculo.md), [P03](verification/P03-navegacion.md), [P04](verification/P04-localizacion.md), [P05](verification/P05-render.md), [P06](verification/P06-audio.md) y [P07](verification/P07-contextual.md). Cada paquete se abre con alcance y dependencias, inventario, prueba roja y cierre verificable. La aprobación de producto no autoriza cambios masivos ni certifica proveedores. Paquetes de consulta no dependen de motores opcionales.

| Paquete | Dependencias | Entregable | Prueba roja y cierre |
|---|---|---|---|
| P00 Base | — | Auditoría de AllDoc, derechos, esqueleto IDiom, scripts, CI, ADR de reutilización y licencia | Prueba de portada/header IDiom y build limpio falla en base; verde sin imports/assets de runtime, registro de derechos, tamaños y licencia no comercial candidata; build estático en raíz y subruta de GitHub Pages sin backend ni cabeceras especiales obligatorias. Si derecho de copia no se acredita, reconstruir pieza sin copiar. |
| P01 Contrato | P00 | Tipos, esquemas, validador, parser, generador | Fixtures inválidos fallan; generación determinista, referencias y revisiones válidas, Markdown seguro. |
| P02 Currículo | P01 | Manifiestos de grupos, conceptos, perfil piloto, localizaciones de semilla y política de orden de idiomas | Inventario incompleto/ciclo/mapeo inválido falla; 25 intenciones trazadas, extensiones, alias, estado publicado separado. |
| P03 Navegación | P01,P02 | Header, catálogo, sidebar, rutas, favoritos, recientes y búsqueda | Ruta directa no abre ancestros o duplica ID; verde con navegación y búsqueda multiescritura, persistencia y redirects. |
| P04 Localización | P01–P03 | UI es/en, build por locale y selector | Cambiar locale pierde concepto, original o preferencias; verde con ruta explícita, fallback, historial y SSR. |
| P05 Render | P01,P02,P04 | Ficha, anotaciones, glosas, ejemplos y paradigmas | Segmentos no conservan texto o color inaccesible; verde con wrap, glosas n:m, idiomas/RTL fixture, prueba visual. |
| P06 Audio | P05 | Adaptador voz/archivo y UI | Falta de voz o cambios de contexto dejan reproducción inconsistente; verde con fallbacks y audio real revisado para muestra, evidencia por dispositivo. |
| P07 Contextual | P03–P05 | Panel contextual, búsqueda y referencias al corpus | Texto fuera de corpus se presenta como traducido; verde con ausencia explícita y navegación, no network. |
| P08 Libre | P07, política D19 | Probes, ADR de motor, interfaz y pares acreditados | Entrada editada no produce traducción real o carga modelo en portada; verde con benchmark, cancelación, error, red bloqueada tras carga y pares publicados. Si no pasa, documentar bloqueo y desactivar por capacidad. |
| P09 Ejercicios | P05,P06 para listening | Ejercicios voluntarios, agenda y persistencia | Normalización borra contraste, agenda no respeta reloj, o consulta bloqueada; verde con fixtures, accesibilidad y aislamiento de datos. |
| P10 Estándares | P01,P02; P09 para evidencia evaluada | Registro por edición, mapeo, vista de cobertura y brechas | Doble conteo, falsa certificación o denominador inventado; verde con fuentes, requisitos y cobertura distinguida de dominio. |
| P11 Piloto publicado | P03–P07, P10 registro mínimo | Mandarín: bloque inicial de consulta revisado en es/en, ejemplos de tipos y audio representativo | Ficha sin fuente/localización o ruta rota; verde con verificación lingüística, publicación real y recorrido de usuario. P08/P09 pueden seguir sin bloquearlo. |
| P12 Idiomas | P01,P02; publicación tras P11 | SDD particulares y contenido por bloques (fr/ru/de, ampliaciones) | Contrato divergente o contenido incompleto público; verde con integración sin cambios del núcleo salvo ADR, evidencia lingüística y estándares por idioma. |
| P13 Cierre | P11, paquetes realmente publicados | Auditoría y despliegue, documentación de contribución | Build/rutas/privacidad/licencias fallan; verde con CI, revisión de dependencias y licencias, manifest de capacidades y limitaciones visibles, prueba del artefacto en hosting estático compatible con GitHub Pages, rutas profundas y assets en ambos locales. Repetir cierre por release. |

P08 y P09 no están cancelados: son entregas acordadas que pueden avanzar en paralelo, con gates independientes. P10 puede publicar cobertura sin evaluación; P11 requiere el registro mínimo de estándar (si fuente/permiso faltan, solo mostrar pendiente, no números). Chats editoriales P12 pueden redactar desde P01/P02; integración al sitio espera contratos y validador. P00 debe fijar herramientas reales y comandos; los siguientes son contratos de CLI propuestos: `npm ci`, `npm run content:validate`, `npm run content:generate`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:ui`, `npm run verify:publication`. CI falla ante links rotos, artefactos desactualizados, activos sin licencia, rutas duplicadas, dependencias desconocidas o regresiones. Pruebas del adaptador con mocks no prueban motor; ejecutar pruebas reales separadas y registrar los casos no ejecutados.

## Matriz transversal

| Familia | Casos obligatorios |
|---|---|
| Contenido | Unicode NFC, segmentación, glosa múltiple, enlaces, DAG, IDs retirados, localización obsoleta, fuente/licencia, regeneración limpia |
| Navegación | Home/idioma/grupo/ficha, URL profunda, recarga, atrás/adelante, cambio locale, cambio idioma, búsqueda por script, alias/diacríticos, sin borradores |
| UI | 360×800, 768×1024, 1280×800 y zoom 200%; teclado/IME, contraste, screen reader manual, audio con foco, scroll de panel, ausencia de footer si se conserva diseño |
| Servicios | Ausencia de voz, velocidad, locale objetivo, error de descarga, cancelación, dirección, par no soportado, sin red tras preparar, datos no enviados por defecto |
| Persistencia | Datos corruptos, cuota, migración, dos pestañas, export/import, borrado selectivo, modo memoria, sin cruce AllDoc |
| Aprendizaje | Saltar, desactivar, respuestas alternativas, acentos, tiempo fijo, revisión incompatible, cobertura parcial, sin certificación |
| Seguridad/entrega | Markdown malicioso, URLs/path, CSP, claves ausentes, activos hash, dependencias y licencias, bundle y LCP, build estático es/en |

Mínimo Chromium/Firefox/WebKit automatizado para recorridos aplicables; comprobar Safari/iOS y Android reales para voz/modelos cuando se disponga, registrar ausencias. No declarar soporte de plataforma sin prueba. Evidencia por paquete: fecha, commit, versión herramientas, fuentes, comandos, prueba roja y verde, conteo real, capturas/rutas si UI, resultados de benchmark, casos excluidos y motivos, riesgos, ADR, estado `planned|in-progress|blocked|verified|released`. TDD no obliga fingir un rojo si una prueba de caracterización ya pasa; distinguir regresión existente de prueba nueva. P13 reconcilia requisitos D01–D20, capacidades, revisión y manifiestos; no reabre decisiones acordadas salvo conflicto verificable.
