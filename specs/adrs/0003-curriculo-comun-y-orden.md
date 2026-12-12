# ADR 0003 · Currículo común y orden de idiomas

**Estado** aceptada para P02 · **Fecha** 2026-12-11.

## Identidad y semilla

Las 25 intenciones del núcleo se fijan por grupo, paso y posición en [`origin-v0.2.json`](../../content/curriculum/origin-v0.2.json). Las definiciones estructurales en `groups.json` y `concepts.json` se validan frente a esa traza. La referencia es la tabla del SDD v0.2. El ZIP pedagógico citado allí queda como fuente indirecta de la traza. Los 19 grupos organizan el espacio para incorporar entregas. Los conceptos de las ampliaciones y los programas específicos siguen a cargo de las entregas externas.

El perfil técnico `zh-hans` queda en borrador con `zh-Hans`, escritura `Hans`, voz candidata `zh-CN`, pinyin y locales de explicación `es` y `en`. `groupOrder` enumera grupos activos con estructura editorial. El perfil en borrador tiene esa lista vacía hasta la integración de fichas. Las traducciones iniciales de los nombres de grupos e idiomas son etiquetas de interfaz.

El alias de un concepto comparte su namespace. La validación resuelve alias a la clave canónica antes de comprobar referencias, duplicados y ciclos. Las equivalencias que apuntan a fichas públicas se publican en `manifest.json`; los estados de mapeo se consultan en `curriculum.json`. Una ausencia explícita de categoría necesita una nota localizada. Una intención sin mapeo queda `pending`.

## Orden y procedencia de las estimaciones

El manifiesto fuente fija la prioridad de estudio inicial `zh-hans`, `fr`, `ru`, `de`. El primer idioma es el piloto y los otros tres responden a la prioridad solicitada. El orden de explicación procede por separado de `locales`. El manifiesto generado expone `languageOrder` para los idiomas con fichas publicadas y `plannedLanguages` para las prioridades pendientes. Los idiomas publicados sin posición explícita quedan al final, por ID. La portada se mantiene disponible durante la preparación del piloto.

Para priorizar incorporaciones posteriores se usa el campo **Languages** de **World** en la edición **2024** del CIA World Factbook archivado. Registra diez porcentajes estimados de población mundial que habla cada idioma como L1 o L2, con año de estimación **2022**. El JSON del proyecto conserva el porcentaje y su unidad. El campo de población total de esa edición corresponde a 2024, por lo que queda pendiente un recuento absoluto comparable con la misma fecha. El archivo histórico identifica los datos como de dominio público y la copia JSON que corrobora el campo se distribuye bajo `CC0-1.0`. Se consultó el 2026-12-11. [Ficha mundial archivada](https://www.thefactbook.org/world/2024), [archivo y derechos declarados](https://www.thefactbook.org/), [copia JSON](https://raw.githubusercontent.com/factbook/factbook.json/master/world/xx.json), [licencia del repositorio JSON](https://github.com/factbook/factbook.json/blob/master/LICENSE.md).

Las sugerencias se ordenan por estimación descendente y, en empate, por código ISO 639-3 ascendente. Una prioridad fija queda fuera de las sugerencias adicionales. Los códigos agrupan el alcance del dato demográfico. `cmn` representa el mandarín de la fuente y queda sin asociación automática a la variante escrita `zh-hans`. `ara` figura como macrolengua y queda pendiente de un dato comparable para la variedad que se decida integrar. Los casos sin medición quedan pendientes. Cambiar la estimación modifica las sugerencias. El orden público se decide en el manifiesto fuente y se conserva durante el build. [RFC 5646 y macrolenguas](https://www.rfc-editor.org/rfc/rfc5646.html).

Ethnologue 200 de 2026 aporta L1+L2 y sus términos restringen la redistribución del conjunto comercial. Se conserva la referencia, sin conservar sus cifras. CLDR 49 documenta estimaciones de población funcional y alfabetizada por territorio. Ese alcance difiere del orden por hablantes previsto por D05. El Factbook es un inventario parcial, histórico y accesible. Ampliar el alcance exige documentar otro inventario único con licencia y un año comparable antes de cambiar el criterio de incorporación. [Condiciones de Ethnologue 200](https://shop.ethnologue.com/products/2026-ethnologue-200), [metodología de CLDR](https://www.unicode.org/reports/tr35/tr35-78/tr35-info.html).

La compilación usa Node e infraestructura P01. La instantánea se lee localmente y no añade paquetes npm ni servicios externos al build o a la lectura.
