# P15 · Interfaz de consulta

**Fecha** 2026-12-17, Ciudad de México.

**Base local** `f110b1454165b04e2d8bb7632821a54c944de47c` con el trabajo de autoría de P14 presente en el árbol.

## Recorrido y capturas

La portada usa un atlas ilustrado para identificar los idiomas. La cabecera ofrece el idioma de explicación y el cambio de tema. La primera visita sigue la apariencia del dispositivo. La elección manual se recuerda en el navegador si admite almacenamiento local. Las acciones principales llevan texto y en móvil quedan al pie de la pantalla.

| Vista | Evidencia de Playwright |
|---|---|
| Portada en Chromium, 1 440 × 900 | [Antes](P15/antes.webp) · [Día](P15/portada-clara.webp) · [Noche](P15/portada-oscura.webp) |
| Pantalla panorámica en Chromium, 2 560 × 1 080 | [Encuadre nocturno](P15/panoramica.webp) |
| Móvil en Chromium | [Día, 360 × 800](P15/movil-claro.webp) · [Noche, 390 × 844](P15/movil-oscuro.webp) · [Lista](P15/lista.webp) |
| Interacción táctil en WebKit, iPhone 13 emulado | [Detalle de francés](P15/detalle-idioma.webp) · [Favorito de muestra](P15/muestra-biblioteca.webp) |
| Consulta en WebKit, 360 × 800 | [Selección de idiomas](P15/consulta.webp) |
| Búsqueda de muestra en WebKit, 390 × 844 | [Resultados para «ni hao»](P15/muestra-busqueda.webp) |
| Lectura de muestra en Chromium | [Escritorio](P15/muestra-ficha.webp) · [Móvil](P15/muestra-ficha-oscura.webp) |
| Ejercicio de muestra en Firefox, 360 × 800 | [Práctica voluntaria](P15/muestra-practica.webp) |

La compilación pública sigue sin fichas publicadas. Mientras se preparan los cuatro idiomas, el buscador filtra por nombre, escritura nativa o código. «frances», «Deutsch» y «chino» son ejemplos verificados. Cada idioma abre sus datos y estado sin generar enlaces a material inédito.

Cuando el manifiesto ofrece fichas, el campo abre la búsqueda local. La ficha muestra primero la expresión y su traducción, con glosas y ayudas opcionales. En escritorio se puede cambiar de ficha desde el índice lateral. En móvil, **Ver grupos** lleva al índice y permite volver a la lectura. Se revisaron también la biblioteca, la consulta contextual, la práctica, la cobertura de estándares y la recuperación desde un error 404.

Las capturas de búsqueda, lectura, favoritos y práctica usan exclusivamente el contenido sintético de `build-navigation`. El archivo de la portada anterior se tomó antes de reemplazar la interfaz. Las dos vistas táctiles proceden de una comprobación adicional con emulación móvil. Para reproducir el resto de vistas tras compilar ambos artefactos, ejecuta los tres comandos siguientes.

```sh
node scripts/capture-interface.mjs chromium
node scripts/capture-interface.mjs firefox
node scripts/capture-interface.mjs webkit
```

El script sirve `build/` en la raíz y el catálogo sintético bajo `/IDiom/` en un puerto local efímero. Escribe 13 PNG por motor en `tmp/gui-evidence/<motor>/`. Se comprueba la respuesta, el tema, la hidratación, el ancho del documento y la ausencia de excepciones de página. La selección anterior se conserva en WebP sin pérdida.

## Pruebas que guiaron el cambio

- `node --test tests/localization.test.mjs` rechazó inicialmente la preferencia clara. Tras ampliar la validación pasaron los cinco casos.
- Los primeros cinco casos de `npx playwright test tests/ui/interface.spec.ts --project=chromium --reporter=dot` fallaron en la interfaz anterior. Cubrían el tema, el almacenamiento bloqueado, el filtro, la búsqueda con fichas y el índice móvil.
- Las capturas y las pruebas siguientes mostraron la última tarjeta detrás de la barra inferior a 360 × 800, texto recortado en los selectores a 320 px y acciones inertes sin JavaScript. Se ajustó la composición móvil, se apilaron los idiomas de traducción y se conservaron los enlaces de lectura en HTML. También se probó cerrar menús al tocar fuera, recuperar el foco y limpiar el filtro.
- Una corrida de la suite completa terminó con 236 de 237 casos. WebKit medía la barra antes de terminar el cambio a inglés. La prueba espera el idioma, la hidratación y la visibilidad de ambos controles antes de medir. `npx playwright test tests/ui/accessibility.spec.ts --grep 'menús de idioma' --project=webkit --repeat-each=6 --reporter=dot` pasó 12 de 12.
- En WebKit la prueba de altura de los selectores de traducción recibió 22 px frente al mínimo de 44 px. El ajuste conserva el elemento nativo y respeta los colores forzados del sistema. Tras el cambio, los dos selectores midieron 45,6 px en los tres motores a 360 × 800. La prueba en `tests/ui/interface.spec.ts` también verifica el ancho disponible a 320 px.
- En la captura a 2 560 × 1 080 se deformaba el globo. La comprobación de proporciones falló con el tamaño de fondo `100% 125%`. Para pantallas panorámicas se centró la escena, conservando su proporción original y espacio para el catálogo.

## Entorno y comprobaciones

macOS 27.0.1 arm64, Node 26.13.1, npm 11.20.0, Docusaurus 3.10.2, React 19.3.1, TypeScript 7.0.2, Playwright 1.65.1, Chromium 159.0.8154.6, Firefox 159.0 y WebKit 27.2.

| Comando | Resultado |
|---|---|
| `npm test` y `npm run typecheck` | 103 de 103 pruebas. Tipos correctos. |
| `npm run content:validate` y `npm run content:generate -- --check` | Un idioma de base válido y siete archivos generados verificados. |
| `npm run verify:dependencies` | 1 177 versiones inventariadas. Se conservaron los paquetes, el archivo de bloqueo y las licencias. |
| `npm run verify:static` | Diez pruebas de artefacto superadas. Cuatro páginas y 52 archivos por montaje en `/` y `/IDiom/`, con español e inglés. |
| `npm run verify:navigation` | 44 páginas y 167 archivos sintéticos verificados. |
| `npx playwright test --reporter=dot` | 237 de 237 en los tres motores. Incluye las 13 pruebas nuevas de interfaz por motor. |
| `npm start -- --host 127.0.0.1 --port 3187 --no-open` | Recorrido en Chromium con cambio de tema, búsqueda por teclado, detalle de idioma, recarga y consulta libre. |
| `npm run verify:publication -- --if-published` | El piloto de mandarín sigue pendiente de perfil publicado, bloque revisado en ambos idiomas, muestras de audio y verificación del estándar. |

### Accesibilidad y tamaños

Se comprobó el acceso por teclado, el retorno del foco desde paneles, el salto al contenido, la entrada con composición, el uso con almacenamiento bloqueado y la lectura sin JavaScript. Se midió el contraste de las siete familias gramaticales y de los colores de texto y acento contra la superficie de la ficha. Alcanzaron al menos 4,5 a 1 en ambas apariencias.

Como comprobación adicional con Playwright se recorrieron 11 rutas en 55 anchos entre 320 y 2 560 px en cada motor. Se incluyeron portadas en ambos idiomas, grupos, fichas, texto de derecha a izquierda y página de error. Las 605 combinaciones por motor mantuvieron el ancho del documento y la separación de los controles medidos.

Con los perfiles táctiles de Pixel 7 en Chromium y de iPhone 13 en WebKit se probó cambiar el tema, buscar «frances», abrir el detalle, limpiar la consulta y pasar a lista. En el catálogo sintético se buscó «ni hao», se abrió una ficha, se guardó en favoritos y se verificó en la biblioteca. Se escribió un borrador de prueba en la consulta libre. En los dos recorridos se interceptaron las solicitudes de red y no apareció ninguna a otro origen.

Para el zoom nativo se instaló Chrome for Testing con `npx playwright install chromium --no-shell`. En un perfil temporal de Chromium, una extensión local aplicó `chrome.tabs.setZoom` al 200 %. El factor de píxeles pasó de 1 a 2. En siete rutas, las ventanas de 1 280 y 640 px quedaron en 640 y 320 px CSS sin desplazamiento horizontal. Se verificaron los menús con Enter y Escape, el salto a grupos y la apertura de la consulta libre. El zoom nativo de Firefox y Safari queda pendiente.

### Rendimiento

Una primera medición de la portada ilustrada dio 2 536 ms de LCP, por encima del presupuesto de 2 500 ms. Se ajustaron las miniaturas, se prepararon composiciones móviles y se adelantó la carga del paisaje según el tema del sistema. El tema de Docusaurus conserva sus componentes y usa una base CSS local en lugar de la hoja completa de Infima. El máximo entre las cuatro portadas es de 185 723 bytes de JavaScript y 13 051 bytes de CSS con gzip, según las referencias del HTML.

`npm run measure:static -- --check` pasó en `/IDiom/`. La mediana de LCP fue de **1 220 ms** y la de CLS de **0**. Las cinco muestras de LCP fueron 1 424, 1 220, 1 228, 1 200 y 1 204 ms. Todas registraron CLS cero. Se usó un Pixel 7 emulado en Chromium a 360 × 800, sin caché, con CPU ralentizada 4 veces, latencia de 150 ms y descarga de 200 000 bytes/s en el servidor local. Los tiempos pueden variar según el dispositivo y la red.

### Recursos y límites

Se documentan las [ocho ilustraciones, su conversión y las huellas de los archivos](P15/ilustraciones.md). Las imágenes, el símbolo y los iconos se sirven localmente. La interfaz usa fuentes del sistema. D19 queda sin nuevas dependencias de aplicación ni servicios remotos. SHA-256 de `package-lock.json` `d9e77f5eac2e918fc8557a2b8284b63481d999235b83fc23bf58fa789f9474d7`.

Se verificó en local. Quedan fuera la publicación, la revisión lingüística y del audio real, la evaluación de traducción libre, las pruebas manuales con lectores de pantalla y los dispositivos físicos. Estas comprobaciones técnicas tampoco miden retención ni la curva de aprendizaje con usuarios.
