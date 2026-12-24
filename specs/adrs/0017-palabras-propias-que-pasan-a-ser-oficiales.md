# ADR 0017 · Palabras propias que pasan a ser oficiales

**Fecha** 2026-12-24 · **Estado** aceptada como detalle del encargo del titular: el temario oficial es un subconjunto del curso. Amplía el [ADR 0016](0016-curso-por-niveles-y-lecciones.md).

## Contexto

El curso añade palabras que un nivel necesita y su temario no trae. Se marcan con `+` y no cuentan en la cobertura. Al preparar HSK 3 aparecieron cuatro que sí son oficiales en ese nivel: 常, 留学生, 跳 y 新年, ya publicadas en HSK 1 y HSK 2.

Una palabra se define una sola vez. Sin otra regla, HSK 3 no podría declararse completo, o habría que mover la definición a una lección posterior y las frases anteriores que la usan dejarían de ser válidas.

## Decisión

1. **La palabra se queda donde está.** Conserva su fila con `+`, su lección, su identidad y todos sus enlaces.
2. **El nivel posterior la recoge.** En `course.json`, el nivel declara `adopts` con las palabras que hace suyas. Desde entonces cuentan en su cobertura.
3. **El nivel que la recoge la enseña en uso.** Al menos una frase de sus lecciones tiene que usarla, y como las demás oficiales, aparece en dos frases distintas del curso.
4. **La validación lo comprueba.** Rechaza una palabra que no esté marcada como propia, que no sea de un nivel anterior o que se recoja dos veces.

La lista es una regla de edición. No se publica ni cambia la página.

## Alternativas descartadas

- **Repetir la fila en la lección nueva.** La palabra aparecería como nueva dos veces, y dos definiciones pueden contradecirse.
- **Quitar el `+` en la lección anterior.** La palabra pasaría a contar en un nivel cuyo temario no la pide.
- **Descontarla del objetivo del nivel.** El curso diría que contiene 496 de 500 palabras aunque las enseñe todas.

## Consecuencias

- Antes de escribir un nivel se buscan en su lista las palabras propias de los anteriores.
- El límite de 20 palabras por lección cuenta solo las que la lección presenta. Una palabra recogida no suma carga.
- Un nivel solo recoge palabras cuya lectura y sentido coinciden con los oficiales. Si el temario pide otra palabra que se escribe igual, es una palabra nueva y lleva número.
