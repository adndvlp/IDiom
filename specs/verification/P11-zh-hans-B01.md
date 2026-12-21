# P11 · Integración del primer bloque de mandarín

**Fecha** 2026-12-12, Ciudad de México. **Base** `f0093b2`. **Estado** B01 integrado y validado en borrador.

El ZIP de entrada aportó 265 archivos de contenido. Se incorporaron 264 y se actualizó el perfil existente. La entrega contiene 22 fichas, 43 expresiones y 22 ejemplos, cada uno con localización en español e inglés. Incluye ocho mapeos al currículo común y cuatro grupos con ficha introductoria. [Inventario B01](../languages/zh-hans-sdd.md#91-inventario-materializado).

Se aclaró la diferencia entre la vocal `ü` y las marcas de tono, y se precisó quién pregunta y quién responde en el diálogo extendido de ambos locales. Se corrigió la referencia sobre el cambio contextual del tercer tono y se añadió una fuente sobre la ortografía de pinyin. El cotejo se usó para redactar las explicaciones. [GB/T 16159-2012](https://www.htu.edu.cn/yw/2018/1008/c14252a129573/page.htm), [guía de pinyin de The Open University](https://www.open.edu/openlearn/mod/oucontent/view.php?id=108700&section=1.3), [explicación de sandhi de David K. Jordan](https://pages.ucsd.edu/~dkjordan/chin/chin/pinyin3.html).

## Comprobaciones

Entorno macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, TypeScript 7.0.2 y Playwright 1.65.1.

| Comprobación | Resultado observado |
| --- | --- |
| `npm run content:verify-language -- zh-hans --delivery <directorio>` | Pasó con el ZIP extraído y con la carpeta integrada. Detectó 22 fichas en `draft`. |
| `npm run content:validate` | Contrato v1 válido. |
| Comprobación local del inventario mediante el lector y el compilador | 22 IDs coinciden con el SDD. Hay una localización de la revisión correspondiente por registro y locale. Las 43 expresiones tienen lectura completa, pinyin y glosas por segmento léxico. |
| `npm run typecheck` y `npm test` | Tipos correctos y 92 pruebas verdes. |
| `npm run verify:static`, `npm run content:generate -- --check` y `npm run verify:navigation` | Diez pruebas de artefacto pasaron en raíz y `/IDiom/`. Siete archivos generados vigentes y 44 páginas de prueba verificadas. |
| `npm exec -- playwright test tests/ui/pilot.spec.ts --reporter=dot` | Nueve pruebas del piloto técnico con datos sintéticos en Chromium, Firefox y WebKit. |
| HTTP en hosting local | Doce respuestas 404 confirmaron que el índice del idioma, la ficha `hello` y la partición de búsqueda de B01 están fuera de los builds públicos de raíz y `/IDiom/` en ambos locales. |
| `npm run verify:publication` y `npm run verify:publication -- --if-published` | Piloto pendiente. Salida 1 en modo estricto y 0 en modo de CI. |

## Pendientes de publicación

El piloto requiere una revisión humana de los originales y de ambas localizaciones y la acreditación de derechos. Las seis muestras de audio previstas corresponden al saludo `ni-hao`, la frase `residence-mexico` del ejemplo `intro-full` y el contraste `tone-ma1` a `tone-ma4`. Quedan pendientes los archivos autorizados, la revisión auditiva y la selección de muestras en `publication.json`. El render público de B01 se comprobará sobre el candidato aprobado. [Condiciones de P11](P11-piloto.md#dependencias-pendientes).

## Actualización del 2026-12-21

El [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md) sustituye la revisión humana por la revisión con IA y elimina el requisito de grabaciones. El párrafo anterior queda superado. Las seis muestras ya no son obligatorias. La voz del dispositivo lee las fichas y `publication.json` es opcional. La [revisión con IA de B01](P11-revision-ia-B01.md) corrigió tres puntos y dejó las 22 fichas publicadas en el candidato.
