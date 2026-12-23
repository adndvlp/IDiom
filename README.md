# IDiom

Sitio estático de consulta de idiomas. La interfaz incluye portada, catálogo, fichas anotadas, audio bajo demanda, consulta contextual, búsqueda local y biblioteca personal. El catálogo publica los idiomas con fichas revisadas cuando se integran sus paquetes editoriales.

## Desarrollo

Usa Node.js según `.node-version` y npm 11.

```sh
npm ci --no-audit
npm start
```

`npm start -- --locale en` inicia la vista en inglés.

El servidor de desarrollo sirve un locale por sesión. El cambio de idioma de explicación y la preferencia de entrada se prueban con los artefactos estáticos que incluyen `es` y `en`.

La interfaz sigue el tema del dispositivo hasta que eliges modo claro u oscuro en la cabecera. Con `Ctrl K` o `⌘ K` puedes buscar fichas. Mientras el catálogo está en preparación, el atajo permite filtrar los idiomas por su nombre o su escritura nativa.

## Integración de contenido

Para empezar un idioma, copia la [plantilla de dos archivos Markdown](specs/guides/plantilla-idioma/). Añade las siguientes fichas con un archivo por tema en `fichas/<grupo>/<id>.md`. La [guía breve](specs/guides/idioma-en-markdown.md) incluye una instrucción para modelos y un ejemplo para verificar en local.

El mandarín es un curso por niveles: `content/languages/zh-hans/course.json` ordena las unidades y cada lección está en `content/languages/zh-hans/lessons/<lección>.md`. La validación rechaza frases con palabras que aún no se han enseñado, frases repetidas y palabras sin uso. El formato y las reglas están en el [contrato del curso](specs/core/course-contract-sdd.md), y el temario, en la [referencia HSK](specs/curriculum/hsk-2025.md).

Los paquetes editoriales siguen el [contrato de entrega v1](specs/guides/contrato-de-entrega-v1.md). El [currículo común](specs/curriculum/master-curriculum.md) fija las 25 claves que usarán esas entregas. La validación y compilación trabajan sobre Markdown y JSON en `content/`.

```sh
npm run content:validate
npm run content:generate
npm run content:generate -- --check
```

## Compilación y verificación

```sh
npm run verify:dependencies
npm run typecheck
npm test
npm run verify:static
npm exec -- playwright install --only-shell chromium firefox webkit
npm run test:ui
```

`npm run build` genera `build/`. La variable `IDIOM_BASE_URL` selecciona la ruta de montaje y `IDIOM_SITE_URL` establece el origen de URLs canónicas y del sitemap. Los valores predeterminados son `/` y `https://adndvlp.github.io`.

`verify:static` compila y comprueba dos artefactos, en `build/` para raíz y `build-pages/` para `/IDiom/`. Cada uno incluye `en/`, HTML de error y `.nojekyll`. Cada locale publica `navigation/capabilities.json` con las funciones disponibles en su artefacto. `verify:navigation` genera `build-navigation/` con fichas sintéticas aisladas para probar rutas, búsqueda y almacenamiento. `test:ui` genera ese tercer artefacto y sirve los tres en loopback. En un runner Linux nuevo, usa también `--with-deps` al instalar los navegadores.

Después de esas pruebas, `node scripts/capture-interface.mjs chromium` guarda capturas en `tmp/gui-evidence/chromium/`. También admite `firefox` y `webkit`. La [revisión visual](specs/verification/P15-interfaz.md) distingue las portadas públicas de las fichas sintéticas.

`npm run verify:publication` comprueba un candidato editorial de P11. Acepta `-- --input <directorio>` para una entrega aislada. La CI usa `--if-published` para comprobar el candidato cuando el perfil pasa a publicado. [Contrato de entrega](specs/guides/contrato-de-entrega-v1.md#verificación-del-piloto-p11).

`npm run content:verify-language -- <idioma> --delivery <directorio>` valida una entrega de idioma contra el contenido base en memoria. Informa las fichas vigentes por locale, las localizaciones pendientes, el audio verificable y las ediciones registradas. La verificación de publicación comprueba el candidato de P11 antes de ampliar el catálogo. [Integración por bloques](specs/guides/contrato-de-entrega-v1.md#integración-por-bloques-p12).

`npm run verify:release` comprueba el piloto, los derechos y la auditoría antes de publicar. El [procedimiento de contribución y publicación](CONTRIBUTING.md) documenta las verificaciones de cada release y el [cierre P13](specs/verification/P13-cierre.md) registra las pruebas y los pendientes actuales.

`npm run measure:translation -- --input <archivo>` mide una dirección de traducción libre con muestras de desarrollo externas. El [banco de medición de P08](specs/verification/P08-benchmark.md) describe la entrada, la preparación de recursos y los resultados del informe.

El [SDD maestro](specs/idiom-sdd.md) y el [plan de implementación](specs/implementation-plan.md) definen la arquitectura. Las verificaciones registran las pruebas y pendientes de la [base](specs/verification/P00-base.md), el [contrato](specs/verification/P01-contrato.md), el [currículo](specs/verification/P02-curriculo.md), la [navegación](specs/verification/P03-navegacion.md), la [localización](specs/verification/P04-localizacion.md), el [render lingüístico](specs/verification/P05-render.md), el [audio](specs/verification/P06-audio.md) y la [consulta contextual](specs/verification/P07-contextual.md).
