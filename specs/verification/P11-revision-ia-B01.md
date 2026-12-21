# P11 · Revisión con IA del bloque B01 de mandarín

**Fecha** 2026-12-21, hora de Ciudad de México. **Base** `12bf94b`. **Estado** B01 revisado con IA y publicado en el candidato.

Este informe es la evidencia a la que apuntan los registros `review` del bloque, según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md). La revisión la hizo un asistente de IA, no una persona. No acredita una revisión humana, la calidad de una voz ni un nivel oficial.

## Alcance

Las 22 fichas de B01 de los grupos `hello-world`, `script-sounds`, `interjections` y `dialogues`, según el [inventario del SDD](../languages/zh-hans-sdd.md#91-inventario-materializado). Se revisaron sus 44 localizaciones, las 43 expresiones que usan sus fichas y ejemplos con sus 86 localizaciones, y los 22 ejemplos con sus 44 localizaciones.

Para cada registro se comprobó lo siguiente:

- el texto en caracteres simplificados y la segmentación;
- el pinyin de cita y por segmento, incluidas las marcas de tono, el tono neutro y el apóstrofo;
- las glosas, las ayudas fonéticas y las traducciones naturales en español y en inglés;
- las explicaciones de cada ficha y la coherencia de los turnos de los diálogos.

## Resultado

El contenido es correcto y coherente. No se encontraron errores en el chino, el pinyin ni las traducciones. Las afirmaciones gramaticales y fonéticas coinciden con las descripciones habituales del mandarín estándar. Entre ellas están el cambio del tercer tono, el cambio de 不 ante cuarto tono, el tono neutro, la ortografía de ü y la colocación de las marcas de tono.

Se corrigieron tres puntos:

| Registro | Cambio |
| --- | --- |
| `tone-ma1` a `tone-ma4` | Se quitó `synthesis: null`. El contraste de tonos ahora puede sonar con la voz del dispositivo. Los cuatro caracteres no tienen lecturas alternativas. |
| Ficha `lexical-tones`, `es` y `en` | La nota ya no pide audio verificado. Indica que la voz sintética sirve de apoyo y no certifica la pronunciación. |
| Ficha `pinyin`, `es` y `en` | Se unieron dos secciones «Nota» duplicadas en una sola. |

La glosa sin segmentos de `age-22` es intencional y no requiere cambio. Es de tipo `implicit` y explica que el chino no usa un verbo equivalente a «tener».

## Estados aplicados

Las 22 fichas pasan a `published` y sus localizaciones, las de sus expresiones y las de sus ejemplos pasan a `reviewed`. Cada registro lleva `review` con `reviewer: Revisión con IA`, la fecha 2026-12-21 y este archivo como evidencia. El perfil `zh-hans` pasa a `published`. Las fichas de B02 y B03 siguen en borrador.

## Límites

La revisión no incluye escucha. La voz depende del dispositivo y del navegador. El registro de estándar sigue pendiente, así que la cobertura se muestra como pendiente y sin cifras.
