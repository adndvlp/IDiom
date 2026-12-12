# Currículo maestro — P02

No es un curso completo ni una matriz obligatoria de gramáticas idénticas. Es un registro común de intenciones comunicativas, familias de conocimiento, prerequisitos y orden por defecto. Los idiomas elaboran su secuencia específica y agregan extensiones. Claves de grupos permanentes; claves de conceptos únicas por grupo. Un mismo concepto puede tener varias fichas en el idioma, o una explicación de equivalente/ausencia de categoría. No publicar huecos como fichas vacías.

## Núcleo de origen: preservar el ZIP

| Grupo (clave) | Conceptos iniciales (clave) | Destino |
|---|---|---|
| Hola Mundo (`hello-world`) | `greet-and-ask-wellbeing`, `reply-wellbeing`, `ask-name`, `give-name`, `ask-age`, `give-age`, `ask-residence`, `give-residence` | Ocho intenciones; saludo independiente opcional `hello` para búsqueda y audio. Respetar variaciones de registro. |
| Pronombres (`pronouns`) | `first-person-singular`, `second-person-singular`, `third-person-masculine`, `third-person-feminine`, `third-person-neuter`, `first-person-plural`, `second-person-plural`, `third-person-plural` | Intenciones de referencia personal; no imponer género ni pronombre neutro a todos. Corregir `Us`/`Them` en inglés sujeto. |
| Verbos (`verbs`) | `be-identity`, `have`, `do-make`, `say`, `like`, `go`, `eat`, `drink` | Ocho fichas fuente; siete vacías requieren investigación. Separar existencia, estado, identidad o posesión si procede. |
| Sustantivos (`nouns`) | `person` | Combinación con pronombre/verbo y determinación cuando proceda; no forzar artículo en idiomas sin él. |

Cada grupo incorpora `overview`; nuevas fichas tendrán IDs propios y mapeo a las intenciones. No forzar una traducción de «ser» a un único verbo; separar copula nominal, predicado adjetival y existencia si lo requiere el idioma. Saludos se presentan desde el inicio aunque anticipen gramática. El alfabeto/sonidos pueden enseñarse en paralelo.

## Ampliación común propuesta

| Grupo | Conceptos semilla | Prerrequisitos orientativos |
|---|---|---|
| `script-sounds` Escritura y pronunciación | inventario de grafías, sílabas, acento, contrastes, tonos si aplican, puntuación, escritura de palabras | ninguno; paralelo a Hola Mundo |
| `adjectives` Adjetivos | tamaño, color, cualidad, concordancia y posición, comparación | nombres, verbos |
| `adverbs` Adverbios | tiempo, frecuencia, manera, intensidad | verbos |
| `determiners` Determinación | referencia definida/indefinida, demostración, posesión, cuantificación | nombres, pronombres |
| `adpositions` Relaciones | lugar, dirección, tiempo, compañía, origen/destino | nombres |
| `conjunctions` Conectores | y, o, pero, porque, subordinación | expresiones iniciales |
| `interjections` Interjecciones | reacción, cortesía, disculpa | saludos |
| `numbers-quantity` Números y cantidad | contar, ordinales, precio, edad, horas, fechas, clasificadores donde apliquen | ninguno o nombres |
| `sentences` Estructura de oraciones | orden básico, sujeto, predicado, complementos, omisión, concordancia | pronombres, verbos, nombres |
| `polarity-questions` Afirmación, negación e interrogación | sí/no, preguntas abiertas, negativas, respuestas breves | oraciones |
| `tense-aspect-mood` Tiempo, aspecto y modo | tiempo presente/pasado/futuro como intención, duración, completitud, deseo, posibilidad, imperativo | verbos, oraciones |
| `thematic-vocabulary` Vocabulario | familia, comida, casa, movilidad, trabajo, salud, lugares | progresivo |
| `daily-expressions` Expresiones cotidianas | pedir ayuda, comprar, direcciones, horarios, preferencias, cortesía | vocabulario, preguntas |
| `dialogues` Conversaciones | presentación, intercambio de información, situaciones, comprensión auditiva y escrita | conceptos que se utilicen |
| `advanced-constructions` Construcciones avanzadas | relativas, condiciones, voz, discurso referido, matices | según idioma |

Orden inicial por defecto: Hola Mundo → escritura/pronunciación (en paralelo) → pronombres → verbos → sustantivos → adjetivos → adverbios → determinantes → relaciones → conectores → interjecciones → números → oraciones → negación/preguntas → tiempo/aspecto/modo → vocabulario → expresiones → diálogos → avanzadas. Las fichas no llevan numeración visible. El perfil puede adelantar grupos o intercalar conceptos por necesidad pedagógica y justificarlo. Dependencias del núcleo y extensiones deben formar DAG, no bloquear acceso.

## Extensiones de ejemplo, no SDD completos

- Mandarín (`zh-hans`): pinyin, tonos, cambios tonales, caracteres/radicales, clasificadores, partículas aspectuales, orden y tópico. No imponer conjugación temporal ni artículo obligatorio.
- Francés (`fr`): vocales nasales, liaison, elisión, género y concordancia, pronombres de objeto, conjugaciones.
- Ruso (`ru`): cirílico, acento y reducción, casos, aspecto verbal, verbos de movimiento. No inventar artículos.
- Alemán (`de`): casos, género, orden verbal, verbos separables, declinaciones y composición nominal.
- Futuro portugués (`pt`): variantes regionales, nasalización, formas de tratamiento y conjugación.

## Política de incorporación

Dos listas independientes: idiomas estudiados y lenguas de explicación. Arranque propuesto: español/inglés como explicación; mandarín piloto, francés/ruso/alemán prioritarios por solicitud, sin pretender que ese sea un ranking mundial. Tras piloto, priorizar por hablantes totales L1+L2, fuente y año únicos, distinguir macrolenguas y variedades (chino vs mandarín, árabe estándar vs variedades, etc.). Fuente candidata [Ethnologue 200 2026](https://shop.ethnologue.com/products/2026-ethnologue-200), no se adquirió tabla completa. P02 debe seleccionar un inventario accesible/licenciado, registrar recuento, fecha y criterio de desempate; si la fuente es de pago o no autoriza redistribución, guardar solo decisiones justificadas y usar otra fuente pública. No inventar ranking ni recopilar cifras no verificadas. Prioridad personal explícita puede adelantar idiomas, identificada como excepción. Orden del header estable por manifiesto, no reordenado dinámicamente por popularidad.


La [implementación de P02](../adrs/0003-curriculo-comun-y-orden.md) fija la traza, las etiquetas de semilla y la fuente de estimaciones. El [registro de verificación](../verification/P02-curriculo.md) documenta las pruebas y las dependencias editoriales.
