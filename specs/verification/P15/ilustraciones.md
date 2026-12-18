# P15 · Ilustraciones de la interfaz

El 17 de diciembre de 2026 se generaron ocho originales con la herramienta integrada de generación de imágenes de OpenAI. El paisaje diurno se usó como referencia para el nocturno y para la composición móvil. La noche móvil parte del día móvil. Las cuatro escenas del catálogo comparten la misma dirección gráfica. Son ilustraciones decorativas, sin texto lingüístico ni datos editoriales. El isotipo [del libro](../../../static/idiom.svg) y los [iconos en SVG](../../../src/components/Icon.tsx) se dibujaron en código para IDiom.

El sitio distribuye los WebP locales. Docusaurus calcula sus nombres con hash al compilar. La regeneración artística puede variar con cada ejecución. Las imágenes versionadas fijan el resultado. El proceso de compilación no ejecuta generación de imágenes ni necesita credenciales.

## Conversión para la web

Se usó `cwebp` 1.6.0 con `-mt -m 6` sobre los PNG originales, sin añadir paquetes al proyecto. El fondo panorámico se conserva a 2172 × 724 px con `-q 83`. La composición móvil usa `-q 84 -resize 1056 0`. Las escenas del catálogo usan `-q 80 -resize 712 0` y, para pantallas pequeñas, `-q 78 -resize 448 0`. Las dos resoluciones del catálogo se codificaron directamente desde los originales.

| Archivo final | SHA-256 |
|---|---|
| [day-mobile.webp](../../../src/artwork/day-mobile.webp) | `ce9b038d4c296f1bb6accf39d7b7d682ead1bf36bc748212782b1534db30ae9d` |
| [day.webp](../../../src/artwork/day.webp) | `30e222647040a7d4130ed1c022079aff2bec2cd8770ea4e842aebf0044bf4494` |
| [de-small.webp](../../../src/artwork/de-small.webp) | `119e1ae93012d91ba7fd88ff2b3c6d45719c6fbf3029b0c8b388437a62b9ed7d` |
| [de.webp](../../../src/artwork/de.webp) | `ac493e197708173b28ebdb8d38de9e6c356aa3480e2a9466cf47264b41fc1725` |
| [fr-small.webp](../../../src/artwork/fr-small.webp) | `ab9c6ada2c62b34a11b26e73c99e367621bf5b716990452c5a49c72e100f0574` |
| [fr.webp](../../../src/artwork/fr.webp) | `b86e1abc9489df611fb3a9db961123d663d8425727166cf7203293b87ffd20d5` |
| [night-mobile.webp](../../../src/artwork/night-mobile.webp) | `74771bd5effcd26c474a488ddb711ff1f2092d40d9b3cc988f5cd221ca8c8081` |
| [night.webp](../../../src/artwork/night.webp) | `c8372e0138b901f20771cfe92d0bca45d688c6761973467812bd13e63322e0f9` |
| [ru-small.webp](../../../src/artwork/ru-small.webp) | `5f4d3374ea082dc261fa188720defeb2d9a06a757ba56e85467806321195b898` |
| [ru.webp](../../../src/artwork/ru.webp) | `7862eb898fde6de8a0111cb48c84f18369ac77bbcfe9635f15e75699ac397325` |
| [zh-small.webp](../../../src/artwork/zh-small.webp) | `3ccd6558e02e60c50de27fe7a43e3c12fc58a2acdc28273ffaf1edb24349b07d` |
| [zh.webp](../../../src/artwork/zh.webp) | `acddfc1c0339c205083d0de9144c242f25863fb7f2b4d4a1214723e4e97115e3` |

## Instrucciones de generación

Se transcriben los textos que recibió la herramienta para cada original.

### day

```text
Use case: illustration-story. Create an original horizontal panoramic landscape illustration for the masthead of a beautifully crafted language atlas. Ultra-wide 3:1 aspect ratio, edge-to-edge art. Art direction: sophisticated contemporary Japanese travel print, clean graphic shapes with very subtle printed gouache grain, elegant layered atmospheric perspective, atmospheric and light. No words, no symbols, no type, no UI. Strong composition rule: the entire central 62 percent from the top to 76 percent height must be very pale blue sky fading into warm ivory near the horizon, almost empty, for type to be set later. Frame this luminous open space with sweeping, overlapping layers of misty periwinkle and cornflower-blue mountains entering from the left and right edges, diminishing into soft haze in the bottom middle. Distinct small groups of beautifully detailed dark ultramarine evergreen silhouettes in the two lower corners, little blue reflections on a calm lake along the bottom edge. Crisp wispy long warm white cloud ribbons ONLY towards the outer edges, sky light baby blue at top. An iconic colorful coral-red and warm orange striped hot-air balloon with a tiny dark suspended basket floating on the RIGHT at x=84%, y=40%, about 19% of image height, and a much smaller distant warm yellow balloon further to its left low. Tiny distant navy birds in a loose flock left of center at x=18%, y=38%. Warm morning light. Keep a quiet broad uncluttered light central sky and let the sides be highly detailed with beautiful blue silhouettes. Flat print, sophisticated composition, no blur, no vignette, no borders, no people, no buildings, no text, no logo, no watermark.
```

### night

```text
Use case: lighting-weather-time. Make the exact matching NIGHT version of this illustrated landscape. Same ultra-wide 3:1 panoramic format, identical framing, same positions, scale, recognizable shapes and handcrafted softly textured travel print style. Retain both hot air balloons and light them from within as warm glowing red-orange lanterns. Deep ink navy and indigo night sky in place of the pale blue, sparse beautiful tiny pinprick stars, a small very thin creamy crescent moon at the LEFT above the flock position. A few wispy muted-blue clouds only on the outer edges. Keep the central 62% of the sky smooth dark navy all the way down to the distant mountain layers for white type to be placed over it later. Layered luminous lapis blue mountain silhouettes and deep ink pine trees framing the sides. Suggest a few minute glowing windows nestled at the far edge of the lake, subtle blue rippling reflections. Tranquil, magical, sophisticated. Avoid bright light in the middle sky, no text or symbols, no added elements, no vignette or borders. Full-bleed panorama.
```

### day-mobile

```text
Use case: illustration-story. Make a NEW small-screen crop and re-composition of the same illustrated travel print. Render a landscape 4:3 aspect ratio image, fuller sky above, not a panoramic image. Keep same style, light palette, graphic depth, pristine baby-blue sky subtly fading toward creamy ivory and beautifully layered periwinkle mountain ranges at the bottom. Top 68 percent of the image is very pale blue sky, mostly empty with a few wispy white clouds at the top edges. Lower 32% holds the entire landscape. Tiny flock of distant navy birds down on the left near 77% height, a single small warm striped coral-orange hot air balloon fully visible DOWN NEAR THE LOWER RIGHT CORNER, center at 84% of width and 78% of height, size 13% of image height, just above the mountain ridges. This low position is important. Keep all the dark evergreens and mountain peaks within the bottom quarter, highest silhouettes at far left and right, dipping to form a valley towards the middle. A thin blue lake across the very bottom. The top two thirds are a calm area for type that will be added later, leave it empty. Edge to edge, no lettering, no frames or logos.
```

### night-mobile

```text
Use case: lighting-weather-time. Convert this SAME small-screen 4:3 landscape to a matching NIGHT version. Retain exact positions, framing and size, especially the tiny balloon DOWN AT THE BOTTOM RIGHT just above the mountains and the entire mountain landscape in the LOWEST quarter only. Dark deep ink navy sky above, sparse beautiful tiny pinprick stars, one small and very thin crescent moon glows pale gold LOW on the very left just above the flock at the SAME height as the balloon. The balloon glows warm orange from within. Luminous lapis blue peaks and midnight blue silhouettes, slight blue ripples with amber glint at bottom edge of lake. Same Japanese graphic travel print quality. Leave whole upper 70% of image dark navy space for type. No words, no letters, no frames.
```

### zh

```text
Use case: illustration-story. A single stunning horizontal 16:9, full-bleed landscape illustration for a collector's set of travel prints in a language atlas. Original art, contemporary Japanese woodblock-inspired travel poster, sophisticated bold graphic silhouettes and sweeping curves, selective intricate architectural detail with fine subtle textured screen-print grain and luminous atmospheric depth, painterly gouache clouds. Not photorealistic. Composed for a small wide crop, iconic and clearly legible even at thumbnail size. The important subject is entirely within the middle 80% width, between 13% and 88% height. China, in warm coral, amber and vermilion morning sunlight. A dramatic view along the Great Wall of China as it sweeps from the lower left in a beautiful S curve up to a prominent traditional watchtower with a dark Chinese tiled roof on the ridge at center-right. More tiny towers following the wall over receding hazy, layered indigo, red and burnt orange mountains. Deep navy framing pine branches and vivid red maple leaves in foreground. Warm peach sky with a small off-white rising disk of sun to the left and long elegant wisps of cream cloud. Exquisite, quiet and radiant. Make it a beautifully composed atmospheric scene filling the rectangular image right up to all four edges. No borders, no lettering, no characters, no logo, no UI, no watermark, no close-up people, no collage.
```

### fr

```text
Use case: illustration-story. A single stunning horizontal 16:9, full-bleed landscape illustration for a collector's set of travel prints in a language atlas. Original art, contemporary Japanese woodblock-inspired travel poster, sophisticated bold graphic silhouettes and sweeping curves, selective intricate architectural detail with fine subtle textured screen-print grain and luminous atmospheric depth, painterly gouache clouds. Not photorealistic. Composed for a small wide crop, iconic and clearly legible even at thumbnail size. The important subject is entirely within the middle 80% width, between 13% and 88% height. France, Paris viewed across the Seine in afternoon light under a beautiful light cerulean blue sky with gentle long cream clouds and several small soaring birds. A graceful recognizable deep blue Eiffel Tower just right of center, the tip well inside the frame. Long river and an elegant arched stone bridge, the warm cream limestone Haussmann buildings and zinc blue rooftops catching sunlight. Rich ultramarine shadows, fresh sky blues, bright ivory and warm pale apricot. A few pops of coral pink foliage on delicate branches frame the top left and right edges, and stately dark blue trees by the river. Poetic, luminous and serene. Make it a beautifully composed atmospheric scene filling the rectangular image right up to all four edges. No borders, no lettering, no characters, no logo, no UI, no watermark, no close-up people, no collage.
```

### ru

```text
Use case: illustration-story. A single stunning horizontal 16:9, full-bleed landscape illustration for a collector's set of travel prints in a language atlas. Original art, contemporary Japanese woodblock-inspired travel poster, sophisticated bold graphic silhouettes and sweeping curves, selective intricate architectural detail with fine subtle textured screen-print grain and luminous atmospheric depth, painterly gouache clouds. Not photorealistic. Composed for a small wide crop, iconic and clearly legible even at thumbnail size. The important subject is entirely within the middle 80% width, between 13% and 88% height. Russia, Moscow in twilight winter light in vibrant violet, lavender, rose, dusky purple, icy periwinkle and deep plum. The magnificent Saint Basil's cathedral with its distinctly ornate patterned colorful onion domes and spires dusted with snow, glowing amber windows in center-right, a few smaller towers and a hazy skyline to the left in the distance. Snow covered rooflines with warm amber light in the foreground. Dark plum tree branches frame the far edges. Luminous lavender sky streaked with warm pastel pink clouds, very few tiny pale falling snowflakes. Strong exquisite silhouettes. A poetic quiet winter evening. Make it a beautifully composed atmospheric scene filling the rectangular image right up to all four edges. No borders, no lettering, no characters, no logo, no UI, no watermark, no close-up people, no collage.
```

### de

```text
Use case: illustration-story. A single stunning horizontal 16:9, full-bleed landscape illustration for a collector's set of travel prints in a language atlas. Original art, contemporary Japanese woodblock-inspired travel poster, sophisticated bold graphic silhouettes and sweeping curves, selective intricate architectural detail with fine subtle textured screen-print grain and luminous atmospheric depth, painterly gouache clouds. Not photorealistic. Composed for a small wide crop, iconic and clearly legible even at thumbnail size. The important subject is entirely within the middle 80% width, between 13% and 88% height. Germany, the iconic white towers of Neuschwanstein castle in the Bavarian Alps on the side of a forested ridge rising from the lower right. Castle just right of center, entire silhouette clear including all the spires. Alpine vista with receding layers of mountain peaks with lingering snow, a small turquoise blue lake in the valley in the distance and emerald and viridian pine forests. Luminous seafoam and turquoise sky with elegant cream clouds, warm sunlight falling on the castle and some treetops. Deep dark blue-green evergreen silhouettes in foreground frame the outer edges, a few hints of golden yellow foliage. Quiet and magical, early fall. Make it a beautifully composed atmospheric scene filling the rectangular image right up to all four edges. No borders, no lettering, no characters, no logo, no UI, no watermark, no close-up people, no collage.
```
