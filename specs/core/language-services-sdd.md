# Servicios lingüísticos — Audio P06 y traducción P07/P08

## 1. Interfaces y capacidades

```ts
type Capability = 'ready'|'download-required'|'unsupported'|'disabled'|'error';
type ProviderInfo = {id:string; version:string; mode:'local'|'remote'; license:string};
type TranslationRequest = {text:string; source:string; target:string; requestId:string};
type TranslationResult = {requestId:string; text:string; source:string; target:string;
  provider:ProviderInfo; pivot?:string; machine:true};
interface TranslationProvider {
  info: ProviderInfo;
  availability(source:string,target:string): Promise<Capability>;
  prepare(source:string,target:string,signal:AbortSignal,onProgress:(done:number,total?:number)=>void):Promise<void>;
  translate(req:TranslationRequest,signal:AbortSignal):Promise<TranslationResult>;
  dispose():Promise<void>;
}
interface SpeechProvider {
  info:ProviderInfo;
  availability(lang:string):Promise<Capability>;
  play(input:{expressionId:string;text:string;lang:string;rate:number;audioId?:string},signal:AbortSignal):Promise<void>;
  stop():void;
}
```

El registro de proveedores expone capacidades por idioma, locale, par, navegador y versión exacta; cada adaptador controla inicialización, errores, liberación y límites. No equiparar librería instalada con capacidad soportada. UI states in Spanish/English: idle, checking, download required, preparing (progress if known), ready, running/playing, success, cancelled, unsupported, error; map real errors, no fabricated progress. Request ID prevents late results overwriting newer ones. Cancel on new request and unmount; allow explicit retry, no automatic remote fallback.

## 2. Audio

Según el [ADR 0014](../adrs/0014-revision-con-ia-y-voz-del-dispositivo.md), la voz del dispositivo es el audio por defecto y las grabaciones son opcionales. Donde este apartado exige grabaciones o revisión de un hablante, prevalece el ADR.

Prioridad por expresión: archivo humano o generado con pronunciación revisada y texto/revisión exactos → voz local del dispositivo con tag adecuado → opción de voz remota identificada y consentida, si se habilita → estado no disponible. Para síntesis usar `speechSynthesis.getVoices()` y `voiceschanged`, seleccionar por tag/región, permitir elegir voz disponible, preferir `localService` y comprobarlo; no elegir una voz en idioma distinto. Si etiqueta/región no coincide, indicar variante o no habilitar. Voz del dispositivo no certifica pronunciación correcta; mostrar origen sintético y distinguir audio editorial revisado. Polifonía y lectura ambigua se resuelven mediante audio revisado o texto explícito de síntesis validado por editor (no mandar pinyin a voz de mandarín como si fuera Hanzi). No usar la traducción como texto hablado del objetivo.

Botón reproduce una sola expresión y segunda pulsación detiene; iniciar otra interrumpe anterior. Velocidades propuestas 0.75 y 1, rate real dependiente del motor; no garantizar preservación fonética a velocidad extrema. Sin autoplay, micrófono ni grabación inicial. Cancelar en cambio de idioma objetivo, página o cierre; mostrar estado cargando/reproduciendo/error. Verificar que clic y teclado activan, audio correcto, cambio de locale de explicación no altera voz, navegación cancela, ausencia de voz conserva lectura. Cache de audio con hash, licencia y revisión; lazy-load, no precargar todos. Si voz remota necesita enviar texto, informar antes de usar. Se prioriza grabación/archivo revisado para tonos, fonemas, pares mínimos y audios de evaluación. No extraer audio de Google Translate ni usar endpoints no documentados.

Candidatos: Web Speech API (sin API key de IDiom, voces variables y algunas remotas); Piper GPL-3.0-or-later como herramienta de generación fuera del navegador, no meter runtime Python en la app. Cada voz y cadena de datos tiene licencia independiente, comprobar permiso de uso y redistribución de audio generado. Grabación humana con permiso verificable. Probar mínimo una expresión, una frase y un contraste por lengua; revisión de hablante competente, dialecto, inteligibilidad, naturalidad, acento/tono. Automatización valida archivo y eventos; no prueba calidad de la voz. Si no hay voz revisada o compatible, desactivar audio con explicación y ofrecer transcripción; no publicar como «pronunciación verificada».

## 3. Traductor contextual

Funciona totalmente con corpus editorial. Desde ficha abre expresión activa, selección de variantes, traducción natural, glosas, lecturas, ejemplos relacionados y enlaces a fichas por IDs. Búsqueda por expresión exacta, términos en lengua de explicación y romanización. Entrada opcional de texto para encontrar coincidencias del corpus; mostrar todas las coincidencias de sentidos, no inventar traducción para texto desconocido. Cambiar dirección muestra equivalentes editoriales cuando existen; no invertir una glosa automáticamente. Si falta traducción/localización, mostrar estado y ofrecer otra lengua o pasar explícitamente al traductor libre. Borrador libre no se reemplaza sin acción. Toda traducción contextual es trazable a ficha y revisión; no llama proveedor externo. Probar coincidencias exactas, ambigüedad, frase fuera de corpus, cambio de locale, clic a ficha, segmentación CJK y ausencia de glosa.

## 4. Traductor libre

Funciona como el editor libre de AllDoc: entrada multilínea de cualquier texto (incluido texto no estudiado), selectores origen/destino independientes, intercambio de lenguas mediante acción explícita, copiar salida, escuchar si voz disponible, limpiar, cancelar. Por defecto origen lengua de explicación y destino idioma estudiado; después preservar selección manual hasta cambio explícito de contexto. Detección automática solo si acreditada; selección manual siempre disponible. Botón Traducir explícito; sin enviar al escribir. Texto vacío no dispara. Limitar inicialmente a 2000 puntos de código, sin truncado silencioso; mostrar límite y permitir editar. Salida es texto no confiable, renderizar escapado, nunca ejecutarla ni convertirla en ficha. Label «Traducción automática», motor, variante, par, pivot si existe y advertencia de errores. Resultado vinculado a texto, dirección y request ID, al editar queda obsoleto con aviso. Error/cancelación conserva texto. No ofrecer calidad de traducción humana ni análisis gramatical verificado del texto libre. Si se propone anotación automática posterior, etiquetarla y separarla de corpus.

### 4.1 Orden de evaluación

| Alternativa | Evidencia documental | Riesgo y tratamiento |
|---|---|---|
| Translator API del navegador | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Translator), disponibilidad limitada | Probar capability y par, coste de descarga; no único proveedor; implementación nativa no necesariamente abierta |
| Bergamot + modelos Mozilla | [motor MPL-2.0](https://github.com/browsermt/bergamot-translator), [modelos Mozilla MPL-2.0](https://github.com/mozilla/translations), uso Firefox | Prioridad de prueba local; cobertura por dirección y artefactos, no suponer API accesible del Firefox integrado |
| Transformers.js | [Apache-2.0](https://github.com/huggingface/transformers.js), [pipeline translation](https://huggingface.co/docs/transformers.js/en/pipelines) | Motor navegador ONNX; seleccionar modelo concreto por licencia, tamaño, calidad, soporte WASM/WebGPU, no descargar en lectura |
| Argos Translate | [MIT/CC0](https://github.com/argosopentech/argos-translate), Python local | Candidato para herramientas de desarrollo; servicio autohospedado solo como excepción aprobada; no afirmar ejecución navegador; revisar modelos y preparación offline |
| LibreTranslate | [AGPL-3.0](https://github.com/LibreTranslate/LibreTranslate) | Servidor autohospedado fuera del alcance base, solo excepción aprobada; coste, mantenimiento y obligaciones AGPL; no depender de instancia pública gratuita, clave ni cuota |

No se acredita ganador, ni par soportado por IDiom, ni licencia de todos los modelos. Web-native y motores locales se comparan antes de introducir servidor. Evitar modelos gated o APIs con cuenta/key; no usar recursos de licencia desconocida. Revisar estrellas/actividad/issues/descargas y comunidad (incl. Reddit cuando exista evidencia), adopción institucional y reproducibilidad conforme política. No decidir por estrellas solas.

### 4.2 Prueba técnica obligatoria

Crear corpus propio, al menos 30 frases por dirección de `es`/`en` con cada uno de `zh-Hans`, `fr`, `ru`, `de` cuando sus pares se habiliten. Incluir saludos, registro, negación, pregunta, tiempo/aspecto, género, nombres, números, caracteres no latinos, frases ambiguas y más largas. Revisión ciega de dos hablantes competentes cuando sea posible; rubrica 0–2 significado, fluidez, gramática y registro; 0 significa incorrecto, 1 parcialmente adecuado, 2 adecuado. Gate propuesto: media ≥1.5 por dimensión, ≥90% preservación del sentido esencial y cero inversiones de negación/números en conjunto crítico; ajustar corpus/umbral por ADR antes de prueba, no después de ver ganador. Documentar desacuerdos, no inventar evaluadores. Un solo revisor se registra como evidencia provisional. Métricas automáticas como complemento, no único criterio. Corpus de aceptación y corpus de desarrollo separados.

Prueba real: ejecutar entrada arbitraria distinta del corpus; editar y comprobar traducción diferente; cambiar dirección; cancelar solicitud; descargas bajo demanda con tamaño real y consentimiento; después de preparar recursos locales, bloquear red y repetir. Registrar CPU/memoria/dispositivo/navegador, tiempo frío y caliente, p50/p95 de 10 ejecuciones, exactitud por dirección. Umbrales de partida: modelo por par ≤150 MiB descargados, memoria pico ≤512 MiB donde medible, p95 caliente ≤5 s escritorio y ≤10 s móvil para 100 caracteres, timeout 30 s; si no se cumple, no activar en dispositivo afectado hasta ADR y nueva prueba. Si no es medible registrar proxy y limitación, no inventar. No cargar modelos al navegar. WebGPU opcional; fallback WASM solo si pasa. Candidatos locales pueden usar worker cancelable (terminar worker si no soporta abort) y cache por hash, gestionar cuotas/evicción. No exigir cabeceras de aislamiento ni configuración de servidor no disponible en GitHub Pages para el alcance base; un motor que las exija no pasa el gate estático hasta acreditar alternativa compatible.  Verificar CORS, MIME, CSP y licencias de activos. GitHub Pages exige un sitio publicado de hasta 1 GB y tiene límite blando de transferencia de 100 GB/mes; usar CDN estático únicamente si se justifica conforme D19. Cloudflare Pages documenta límite de activo individual de 25 MiB: verificar vigente, alojar en origen estático permitido sin key de usuario, fragmentar solo si el loader lo soporta o elegir alternativa. No prometer coste cero de almacenamiento/transferencia.

Los pares no acreditados aparecen «no disponible» o no seleccionables con razón. Si ninguno pasa, publicar contextual y dejar libre como candidato pendiente; nunca simular traducción ni redirigir de forma silenciosa. Backend remoto queda fuera del alcance base; solo puede proponerse como excepción con evidencia de inviabilidad local, ADR de privacidad, coste, seguridad, cumplimiento y permiso explícito del propietario; sin claves en frontend ni cuentas obligatorias. Enviar solo texto y dirección, no favoritos ni progreso; sin logs de contenido, no prometer políticas de terceros no verificadas.

## 5. Referencias verificadas documentalmente 2026-12-11

- https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis/getVoices ; https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService
- https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md ; https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/COMMERCIAL_USE.md
- https://developers.cloudflare.com/pages/platform/limits/
- Candidatos enlazados en tabla. Se comprobó documentación, no ejecutó benchmark ni auditó pesos/voz concretos.
