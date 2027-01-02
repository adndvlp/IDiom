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

## Índice lateral y buscador

Antes de escribir HSK 6 se tomaron las dos medidas que este ADR había dejado pendientes, el 2027-01-01:

- **El índice lateral lleva solo las lecciones de la unidad abierta.** Las demás unidades del nivel muestran su nombre y se despliegan al pulsarlo, sin pedir nada más al servidor. Sin JavaScript se ve la unidad abierta, y el nombre del idioma lleva al índice completo.
- **El índice de búsqueda no repite lo que ya dice.** Una frase se guarda con su texto, su lectura entera y su traducción. Antes llevaba además cada palabra con su lectura, su glosa y su categoría, que ya están en la ficha de esa palabra. El nombre y la dirección de cada lección se escriben una vez, no en cada ficha.

Medido con HSK 1 a HSK 5:

| | Antes | Después |
| --- | ---: | ---: |
| Sitio completo | 375 MB | 272 MB |
| Página del curso, media sin comprimir | 46,5 KB | 30,1 KB |
| Ficha de HSK 5, media sin comprimir | 59 KB | 35 KB |
| Índice de búsqueda en español | 4,3 MB | 2,2 MB |
| Índice de búsqueda en español, con gzip | 1,4 MB | 0,9 MB |

Buscar una palabra lleva primero a su ficha. Buscar por una glosa que no esté en la traducción ya no encuentra las frases que la usan, pero sí la palabra. La prueba de peso exige que cada lección nombre solo las de su unidad y que el índice no pase de 1,4 MB comprimido.

## Cuánto cabe

La fila sin medir supone lo que ocupa el sitio con HSK 6, unos 50 KB por página contando todo, y entre 0,9 y 1,3 páginas por palabra, que es lo que dieron HSK 6 y HSK 5 entre los dos idiomas de explicación:

| Alcance | Páginas | Peso |
| --- | ---: | ---: |
| Hasta HSK 5 | 5 962 | 272 MB, medido |
| Hasta HSK 6 | 7 522 | 382 MB, medido |
| Hasta HSK 7–9 | entre 12 500 y 14 800 | entre 630 y 740 MB, estimado |

El curso entero cabe en GitHub Pages. Varios idiomas completos no caben en el mismo sitio. Con HSK 6 el índice de búsqueda en español pesa 1,4 MB comprimido, justo en el límite de la prueba. Antes de escribir HSK 7–9 hay que repartirlo por nivel.

Compilar los dos idiomas de explicación con HSK 6 llega a 5,3 GB de memoria, y Node solo usa 4 GB si no se le dice otra cosa en las máquinas de GitHub Actions, que tienen 16. `npm run build` le permite hasta 8 GB. HSK 7–9 puede no caber: antes habrá que compilar cada idioma en su propio proceso.

Repartir los idiomas en varios sitios queda para cuando haya un segundo curso completo.

## Alternativas descartadas

- **Dejar de generar HTML por ficha.** Ahorraría casi todo el peso, pero las fichas dejarían de leerse sin JavaScript y de aparecer en buscadores.
- **Juntar las fichas de una lección en una página.** Cambiaría cientos de direcciones publicadas y la ficha es la unidad de consulta del proyecto.
- **Subir el límite de la entrada.** Haría más lenta la primera visita con cada nivel nuevo.

## Consecuencias

- Cambiar de ficha descarga un archivo pequeño en vez de un fragmento de JavaScript.
- La versión del contenido va en la dirección de cada petición, así que una visita nunca recibe de la caché del navegador los datos de una publicación anterior.
- Al actualizar Docusaurus hay que compilar para comprobar que las listas conservan su forma.
