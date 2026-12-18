# ADR 0013 · Autoría de idiomas en Markdown

**Fecha** 2026-12-16 · **Estado** aceptada para P14.

El lector ya descubre idiomas por directorio. La entrega por registros separados exige coordinar varios archivos para una sola ficha. Una persona que redacta una explicación y un ejemplo necesita poder revisarlos juntos.

## Decisión

- Admitir `idioma.md` o `profile.json`, exactamente uno. El ID procede del directorio o del argumento de entrega. La etiqueta de estudio permite deducir escritura, dirección y nombre localizado con `Intl`. Prevalecen los valores explícitos del perfil y de la interfaz.
- Admitir `fichas/<grupo>/<id>.md` junto a los archivos v1. La ruta fija la identidad. Cada archivo reúne el original, un ejemplo opcional y explicaciones por locale. Los datos avanzados o compartidos siguen disponibles por referencia v1.
- Normalizar durante la lectura al mismo `LanguageBundle`. Mantener una única validación de relaciones, revisión, publicación y rutas. Las dos entradas conviven sin sobrescrituras. No se generan fuentes intermedias ni se selecciona código por idioma.
- Crear borradores por defecto. La revisión explícita de un bloque localizado abarca su explicación y las traducciones incluidas. La revisión del original es independiente. Una revisión exige su versión de origen. Las reglas de P11 y P12 siguen vigentes.

## Consecuencias

El sitio sigue siendo estático. Se conserva el esquema v1, con sus identidades y garantías. Los textos breves se conservan como una unidad sin inferir vocabulario ni pronunciación. Quien necesite lecturas, segmentos y glosas puede usar los campos v1 dentro de la ficha. Los registros compartidos entre fichas pueden seguir en archivos independientes. Cambiar un ID publicado exige conservar la compatibilidad prevista en v1.
