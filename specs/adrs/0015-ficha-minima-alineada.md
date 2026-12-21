# ADR 0015 · Ficha mínima alineada por columnas

**Fecha** 2026-12-21 · **Estado** aceptada por el titular. Sustituye la parte de presentación del [ADR 0006](0006-render-anotado-y-paradigmas.md).

## Contexto

La ficha de P05 mostraba en cada página título, definición, controles de glosas y texto continuo, lecturas plegables, ayudas fonéticas, anotaciones, glosas en una lista aparte, ejemplos con título y explicación, recordatorio, notas y fuentes. En el celular ocupaba varias pantallas por expresión. El titular rechazó ese diseño. Pidió que cada expresión diga en grande su significado, y debajo el original, la lectura y la glosa, alineados por columnas, con un color por columna, todo centrado y sin más texto.

## Decisión

1. **Bloque por expresión.** Cada expresión es un bloque centrado con cuatro filas:
   - la traducción natural en grande;
   - los segmentos del original;
   - la lectura de cada segmento;
   - la glosa de cada segmento.

   Cada segmento ocupa una columna. Sus tres celdas comparten el centro y el color. Por ejemplo, 你 / nǐ / tú van en un color y 好 / hǎo / bien en otro.
2. **Colores.** Los colores se reparten por columna con la misma paleta de siete tonos de P05, que ya cumple contraste AA en los modos claro y oscuro. Una glosa que abarca varios segmentos los une en un mismo color. Si los segmentos son contiguos, la glosa ocupa todas sus columnas. Si no lo son, va bajo el primero. La puntuación no lleva color.
3. **Reparto en líneas.** En pantallas estrechas el bloque se reparte en varias líneas sin desalinear las filas. Las columnas unidas por una glosa no se separan. La puntuación va con su palabra, así que ninguna línea empieza con un signo de cierre.
4. **Sin más texto.** La ficha muestra solo los bloques de sus expresiones y de sus ejemplos, cada expresión una vez y en ese orden. Si la ficha tiene paradigma, se muestra después la tabla. Ya no se muestran:
   - la definición, el recordatorio, las notas y las fuentes;
   - los títulos y las explicaciones de los ejemplos;
   - el registro, las lecturas plegables, las ayudas fonéticas y las anotaciones gramaticales;
   - las glosas implícitas;
   - los controles de glosas y de texto continuo;
   - el botón de consulta contextual de cada expresión.

   La glosa tampoco se muestra cuando es una sola y repite la traducción. Las palabras sueltas, como 妈 «mamá», no dicen lo mismo dos veces.
5. **Lo que se conserva:**
   - El título de la ficha sigue siendo el `h1` de la página, para lectores de pantalla y la navegación por encabezados. Visualmente está oculto: el bloque es lo primero que se ve.
   - El botón de audio de cada bloque es solo un icono con nombre accesible. El estado se anuncia en una región oculta, salvo los errores, que sí se ven.
   - La velocidad, la voz del dispositivo y el aviso de voz en línea aparecen una sola vez al final de la ficha, y solo si hay audio que reproducir.
   - La consulta contextual se abre desde la cabecera, con la expresión de la ficha.
   - Los enlaces de la consulta a los ejemplos apuntan al bloque de la primera expresión del ejemplo, `#expression-…`.
6. **Contenido.** Las definiciones, notas, ejemplos y fuentes siguen en el repositorio, en el contrato v1 y en los datos compilados de cada ficha. La consulta contextual sigue mostrando los títulos de los ejemplos. Esta decisión cambia la presentación, no el contrato de contenido.

## Consecuencias

- Las fichas de pronunciación, como el cambio del tercer tono, dejan de mostrar su explicación. Lo que enseñan pasa a depender del contraste entre bloques y del audio.
- `AnnotatedExpression` queda solo en el panel de consulta contextual. La ficha usa `ExpressionBlock` y `alignExpression`.
- Prevalece sobre el apartado de render del [SDD de plataforma](../core/platform-sdd.md#5-render-lingüístico), sobre la parte de presentación del ADR 0006 y sobre D12 del SDD maestro en lo que se refiere al color por categoría gramatical dentro de la ficha. Los registros de verificación anteriores conservan su texto como evidencia fechada.
