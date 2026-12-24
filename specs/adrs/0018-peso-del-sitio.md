# ADR 0018 · Peso del sitio y páginas que piden sus propios datos

**Fecha** 2026-12-24 · **Estado** aceptada como detalle del encargo del titular: el curso crece hasta el nivel experto en un sitio estático gratuito. Amplía el [ADR 0004](0004-navegacion-estatica-y-biblioteca.md) y el [ADR 0008](0008-consulta-contextual-local.md).

## Contexto

GitHub Pages admite un sitio publicado de hasta 1 GB, corta un despliegue a los 10 minutos y recomienda no pasar de 100 GB de transferencia al mes. [Límites de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), consultados el 2026-12-24.

Con tres niveles el sitio ocupaba 155 MB para 1 916 páginas, unos 81 KB por página contando todo. Dos causas no tenían que ver con lo que se enseña:

- **Iconos.** Una ficha lleva unos 90. Cada uno repetía en el HTML sus atributos de trazo, y los bloques de lectura repetían en `style` una rejilla que casi siempre es la misma.
- **Lista de direcciones.** Docusaurus pone cada página en tres listas del JavaScript de entrada, unos 81 bytes por página ya comprimidos. Con HSK 3 la entrada pesaba 267 KB. Con HSK 4 pasaría el límite de 300 KiB que el proyecto se puso, y seguiría creciendo con cada nivel aunque solo se abra una ficha.

## Decisión

1. **El aspecto común vive en la hoja de estilos.** El HTML de un icono lleva su trazado y nada más. Un bloque de lectura solo declara su rejilla cuando no es la habitual. Las dos flechas que cada lección lleva en el índice lateral son máscaras de la hoja de estilos y no están en el HTML.
2. **El navegador tiene una sola ruta para el contenido.** Al compilar se quitan las páginas de `apuntes/` de las tres listas. La ruta única pide `page.json`, que está junto al HTML de cada página, y el índice de su idioma, que se guarda durante la visita. El HTML de cada página se sigue generando entero en el servidor y se lee sin JavaScript.
3. **Las direcciones no cambian.** Ninguna página se mueve. Las que no existen conservan el aviso 404.
4. **La compilación se detiene si la sustitución no es exacta.** El número de páginas retiradas tiene que coincidir con el de páginas de contenido. Un cambio de Docusaurus en la forma de sus listas falla antes de publicar.
5. **El peso se prueba.** `tests/artifact/peso.test.mjs` exige que la entrada no nombre fichas, que cada página tenga sus datos al lado, que el sitio no pase de 800 MB y que una ficha del curso no pase de 48 KB de media.

`npm start` mantiene las rutas de Docusaurus.

## Resultado

Medido en la compilación para `/IDiom/` con el contenido de HSK 1 a HSK 3:

| | Antes | Después |
| --- | ---: | ---: |
| Sitio completo | 155 MB | 120 MB |
| Página del curso, media sin comprimir | 59 KB | 42 KB |
| JavaScript de entrada en español, con gzip | 267 KB | 189 KB |
| Archivos de JavaScript | 1 934 | 18 |

Con HSK 4 la página media del curso pasó de 48 KB y la prueba de peso detuvo la publicación. La causa era el índice lateral, que nombra las 52 lecciones del nivel y repetía dos iconos por cada una. Al llevarlos a la hoja de estilos, medido con HSK 1 a HSK 4:

| | Con los iconos en el HTML | Con las flechas en la hoja de estilos |
| --- | ---: | ---: |
| Ficha de HSK 4, media sin comprimir | 60 KB | 45 KB |
| Ficha de HSK 3, media sin comprimir | 46 KB | 36 KB |

## Cuánto cabe

Las filas sin medir suponen unos 61 KB por página contando todo, que es lo que ocupa el sitio con HSK 4, y casi dos páginas por palabra entre los dos idiomas de explicación:

| Alcance | Páginas | Peso estimado |
| --- | ---: | ---: |
| Hasta HSK 3 | 1 916 | 120 MB, medido antes de aligerar el índice |
| Hasta HSK 4 | 3 850 | 237 MB, medido |
| Hasta HSK 6 | 10 400 | 630 MB |
| Hasta HSK 7–9 | 21 200 | 1,3 GB |

El curso cabe hasta HSK 6 junto con lo publicado. HSK 7–9 no, ni tampoco varios idiomas completos en el mismo sitio. Antes de llegar ahí hay que medir otra vez y elegir entre estas medidas, por orden de coste: reducir el índice lateral a la unidad abierta, compactar la consulta contextual y repartir los idiomas en varios sitios.

## Alternativas descartadas

- **Dejar de generar HTML por ficha.** Ahorraría casi todo el peso, pero las fichas dejarían de leerse sin JavaScript y de aparecer en buscadores.
- **Juntar las fichas de una lección en una página.** Cambiaría cientos de direcciones publicadas y la ficha es la unidad de consulta del proyecto.
- **Subir el límite de la entrada.** Haría más lenta la primera visita con cada nivel nuevo.

## Consecuencias

- Cambiar de ficha descarga un archivo pequeño en vez de un fragmento de JavaScript.
- La versión del contenido va en la dirección de cada petición, así que una visita nunca recibe de la caché del navegador los datos de una publicación anterior.
- Al actualizar Docusaurus hay que compilar para comprobar que las listas conservan su forma.
