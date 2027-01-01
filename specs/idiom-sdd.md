# IDiom — SDD maestro

**Versión:** 0.3 · **Fecha:** 2026-12-23 · **Estado:** diseño para implementación incremental; producto acordado en conversación, detalles técnicos propuestos y sujetos a pruebas. **Repositorio:** `adndvlp/IDiom`.

## 1. Producto y alcance

IDiom aplica la metodología de consulta de AllDoc a idiomas naturales: aprender una expresión, recordar su estructura, escucharla, estudiar sus variantes y combinarla progresivamente con otras. No presupone conocimientos de lingüística formal ni obliga a completar un curso. La consulta libre es la función principal. El aprendizaje acumulativo forma parte del contenido; los ejercicios, tarjetas, comprensión auditiva y repaso espaciado son opcionales. No hay examen de acceso, bloqueo de fichas, rachas obligatorias ni penalizaciones.

Desde el 2026-12-23 cada idioma se organiza como un curso de cero a experto, basado en temarios oficiales y útil en clase o para estudio propio (D22). El curso propone un orden; la consulta sigue siendo libre.

La navegación principal es idioma estudiado → nivel → unidad → lección → ficha. Un idioma sin curso conserva idioma → grupo → ficha y no se publica. Se admiten conceptos compartidos y estructuras específicas. Un selector global de lengua de explicación (llamada «lengua materna» en la interfaz, aunque el usuario puede elegir cualquier idioma que comprenda) cambia interfaz, títulos, definiciones, traducciones, glosas y ayudas fonéticas, sin alterar la expresión estudiada. El panel contextual permite consultar expresiones anotadas y también introducir texto libre como en el editor de AllDoc. Audio por expresión y ejemplo.

## 2. Decisiones y límites

| ID | Decisión | Estado |
|---|---|---|
| D01 | Reutilizar código adecuado de AllDoc en repositorio independiente | Acordado; auditoría de derechos y código P00 |
| D02 | Docusaurus/React/TypeScript/MDX, sitio estático | Base preferida; verificar build |
| D03 | Modo oscuro, navegación, paletas, búsqueda, favoritos y recientes | Base a adaptar; no copiar runtime |
| D04 | GitHub Pages como objetivo de compatibilidad obligatorio; Cloudflare Pages u otro hosting estático como alternativa; cero backend de aplicación obligatorio | Acordado; comprobar build y rutas en P00/P13 |
| D05 | Prioridades personales mandarín, francés, ruso, alemán; ampliación por hablantes totales | Acordado en sustancia; orden exacto documentado P02 |
| D06 | Piloto mandarín simplificado `zh-Hans`, voz `zh-CN`; francés, ruso y alemán después | Propuesta de validación técnica, no compromiso editorial completo |
| D07 | Localizaciones `es`, `en` al inicio; extensibles por número de hablantes | Propuesta inicial coherente con lo acordado |
| D08 | Currículo común por intención y conceptos; extensiones y orden local | Acordado |
| D09 | Traducciones editoriales versionadas, sin traducción automática en lectura | Acordado |
| D10 | Audio por voz del dispositivo (síntesis del navegador, sin backend); grabaciones revisadas opcionales; sin micrófono inicial | Acordado; [ADR 0014](adrs/0014-revision-con-ia-y-voz-del-dispositivo.md) |
| D11 | Romanización y notación estándar; ayuda fonética localizada independiente | Acordado |
| D12 | Anotación gramatical editorial, colores consistentes y etiquetas accesibles | Acordado; en la ficha, un color por columna alineada desde el 2026-12-21 ([ADR 0015](adrs/0015-ficha-minima-alineada.md)) |
| D13 | Traductor contextual y libre, desacoplados | Acordado; proveedor por validar |
| D14 | Aprendizaje acumulativo y repaso espaciado opcional | Acordado |
| D15 | Preferencias, favoritos, recientes y progreso local | Propuesta técnica |
| D16 | Sin cuentas ni credenciales obligatorias | Acordado |
| D17 | Ejercicios independientes de publicación editorial | Acordado |
| D18 | TDD, SDD, entregas y auditoría | Acordado |
| D19 | Código fuente disponible, gratuito y sin explotación comercial por terceros; preferencia por dependencias permisivas, sin claves y evaluadas por calidad | Acordado; PolyForm Noncommercial 1.0.0 para código propio y CC BY-NC 4.0 para contenido propio, adoptadas el 2026-12-21 con su [registro de derechos](dependencies/distribution-rights.md); las aportaciones entran bajo las mismas licencias |
| D20 | Marcos oficiales versionados, cobertura y progreso sin atribuir certificación | Acordado |
| D21 | Revisión lingüística con IA admitida para publicar, declarada en el sitio; la revisión humana es opcional | Acordado el 2026-12-21; [ADR 0014](adrs/0014-revision-con-ia-y-voz-del-dispositivo.md) |
| D22 | Curso por niveles, unidades y lecciones según temarios oficiales, con vocabulario controlado y sin frases repetidas; se valida con HSK 1 antes de seguir con otros idiomas. Cada nivel siguiente parte del anterior ya cotejado | Encargado el 2026-12-23, HSK 2 el mismo día y HSK 3 y HSK 4 el 2026-12-24, HSK 5 el 2026-12-25 y HSK 6 el 2027-01-01; [ADR 0016](adrs/0016-curso-por-niveles-y-lecciones.md), [contrato](core/course-contract-sdd.md) y [referencia HSK](curriculum/hsk-2025.md) |

Fuera del mínimo: reconocimiento de voz, evaluación automática de acento, conversación generativa, sincronización multiusuario, cursos oficiales certificados, cobros, publicidad y backend obligatorio. El traductor libre y el repaso son compromisos funcionales, no bloquean las entregas de consulta. No se anuncia una función no acreditada.

## 3. Inventario de fuentes y transformación

- `Idioma esquema.zip`: 25 fichas distribuidas en cuatro pasos (8 saludos/presentación, 8 pronombres, 8 verbos — siete vacías — y Persona). El README explica la analogía con programación y el aprendizaje acumulativo. La primera ficha pide colores gramaticales, pronunciación arriba, glosa abajo y traductor. Ser reutiliza pronombres; Persona introduce artículo necesario antes de su grupo. Se conservan estas intenciones y se revisan errores (`Us`/`Them` no son pronombres sujeto en los ejemplos ingleses; `Im` debe ser `I'm`). Los ejemplos ingleses ilustran la idea, no son traducciones aprobadas ni una lección de mandarín.
- `guia-apuntes-herramientas.md`, `guia-sdd-lenguajes.md`: claves estables, grupos colapsables, Markdown fuente, fichas breves, progresión, generación y TDD. SQL/Rust: identidad y variantes, navegación. Go/Ruby: inventario, alcance, dependencias y evidencia. NumPy/SciPy: granularidad editorial, ejemplos autocontenidos; no importar datasets. El ZIP DSA aporta el precedente de maestro, contratos, paquetes y auditoría.
- `Repo-base.txt`, `repo-objetivo.txt`: enlaces a AllDoc e IDiom. Mediante GitHub se observó AllDoc en `main`, commit `849cc46cca4f9052a92cec28f3c40d86a575d504`, y el objetivo con `.gitignore` y README vacío. Configuración de AllDoc: Docusaurus con `es` único, tema oscuro, `navbar.items=[]` y navegación propia; `src/content/` contiene catálogo, conceptos, áreas, índices, paletas; `src/theme/` personaliza navbar, sidebar y breadcrumbs; componentes de biblioteca personal, búsqueda y práctica; `scripts/lib/course-notes.mjs` presente. No se ejecutó el código ni se certificó compatibilidad. No se observó LICENSE raíz: verificar autorización y recursos de terceros.

## 4. Arquitectura lógica

```text
Fuentes Markdown + registros JSON por idioma/localización + fuentes/licencias
     → parser/validación/generación determinista en build
     → manifiestos de catálogo, rutas, fichas, búsqueda y cobertura por locale
     → Docusaurus (HTML estático + React hidratado)
          ├─ navegación/biblioteca personal (estado local)
          ├─ render lingüístico anotado y audio (adaptadores)
          ├─ traductor contextual (índice editorial)
          ├─ traductor libre (worker/adaptador bajo demanda)
          └─ aprendizaje opcional (eventos y agenda local)
```

No mantener backend de aplicación para ninguna función del alcance base. El build puede usar Node y herramientas CI, pero en producción solo se sirven archivos estáticos. Toda excepción (incluso una API externa de inferencia) requiere evidencia de inviabilidad local, ADR y aprobación expresa del propietario; no bloquea lectura ni publicación de otras funciones. CDN únicamente para distribución estática de activos cuando se justifique; no sustituye este requisito. No ejecutar código arbitrario. El worker de inferencia procesa texto como dato, no programas del usuario. Los adaptadores no modifican contenido editorial. El catálogo no importa servicios de inferencia ni modelos. Compartir tipos de dominio, no acoplar componentes a un proveedor.

### 4.1 Propiedad del código propuesto

| Ruta | Responsabilidad |
|---|---|
| `src/domain/` | Tipos, identidad, validación, reglas puras |
| `content/curriculum/`, `content/languages/`, `content/locales/` | Fuentes estructuradas y Markdown |
| `scripts/content/`, `src/generated/` | Compilación editorial e índices; no editar generados |
| `docs/` | Páginas MDX generadas, wrappers mínimos |
| `src/components/`, `src/theme/` | UI adaptada y componentes lingüísticos |
| `src/services/audio/`, `src/services/translation/` | Interfaces y adaptadores |
| `src/learning/`, `src/storage/` | Ejercicios, agenda, datos locales |
| `static/media/`, manifiestos de modelos | Recursos licenciados, versionados y con hash |
| `tests/`, `specs/verification/` | Pruebas y evidencia |

Rutas propuestas, confirmar con P00. `specs/` solo diseño y guías; `content/` fuente de publicación. Los esquemas de los contratos se implementan como tipos y validadores de runtime antes de aceptar contenido independiente. No duplicar el currículo a mano en sidebars o índices.

## 5. Publicación y alcance por etapas

A: esqueleto, contrato, currículo, interfaz `es/en`, piloto pequeño que atraviese todos los tipos y estados; B: consulta real, búsqueda, audio y traductor contextual; C: traductor libre acreditado por pares y dispositivos; D: ejercicios, repasos y cobertura de niveles; E: incorporación progresiva de los cuatro idiomas y demás según demanda y hablantes. C y D pueden avanzar en paralelo con B y con los contenidos particulares. C no bloquea B. Ver plan para dependencias exactas.

Publicar un idioma significa ofrecer al menos un bloque editorial coherente y revisado, no mostrar una lista de miles de fichas vacías. El piloto técnico usa fixtures marcados; solo contenido revisado llega al catálogo público. Mostrar cobertura parcial y versión. Ningún idioma depende de que otro esté completo. Se permite abrir una ruta de una ficha publicada sin prerequisitos.

## 6. Requisitos no funcionales

- Accesibilidad WCAG 2.2 AA como objetivo verificable: teclado, contraste, lectores de pantalla, reflow y zoom; colores no son única señal; idiomas y dirección del texto explícitos. Escritorio, móvil y tableta; Chromium, Firefox, WebKit, pruebas reales de voz en dispositivos disponibles.
- Lectura y navegación no cargan modelos, motores de audio externos ni recursos pesados. Sin telemetría externa por defecto. Texto libre no sale del dispositivo sin autorización por operación/configuración explícita. Ninguna clave en cliente, repositorio o logs.
- Generación reproducible con versiones estables compatibles y lockfile; checksums de activos; CI prueba tipos, contenido, rutas, build, privacidad, dependencias y UI. Despliegue estático, sin costes recurrentes obligatorios de API; hosting y distribución pueden tener costes o límites.
- Persistencia local resiliente; almacenamiento no disponible no impide consulta. Exportación/importación de progreso y favoritos opcionales, datos validados; reset explícito. No prometer sincronía entre dispositivos.
- Presupuesto inicial a verificar P00: JS de primera visita ≤ 300 KiB gzip de aplicación, CSS ≤ 100 KiB gzip, excluyendo navegador y fuentes; medir baseline y documentar ADR si el límite es inviable. LCP objetivo ≤2.5 s en perfil móvil reproducible (mediana de 5 corridas), CLS ≤0.1. No certificar métricas sin medir. Modelos fuera del presupuesto de lectura, con límites separados.

## 7. Riesgos y decisiones pendientes de evidencia

Excepciones institucionales de la política no comercial (licencias, titularidad y términos de contribución registrados el 2026-12-21); reutilización autorizada de terceros; cobertura y calidad por par de traducción; voces/archivos por variante; costes y límites de hosting de modelos; fuentes oficiales y permisos de listas de estándares; fuentes de población lingüística; prueba del selector con rutas estáticas; calidad de corpus y traducciones. Estos son gates por capacidad, no una nueva ronda de aprobación del producto. Las decisiones de implementación que cambien alcance o introduzcan excepciones de licencia/coste requieren ADR y, si implican compromisos nuevos, aprobación explícita.

## 8. Referencias de diseño

- [AllDoc](https://github.com/adndvlp/AllDoc), [IDiom](https://github.com/adndvlp/IDiom), [configuración AllDoc](https://github.com/adndvlp/AllDoc/blob/main/docusaurus.config.ts).
- [Docusaurus i18n](https://docusaurus.io/docs/i18n/introduction), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- Los contratos subordinados contienen fuentes específicas; consulta fechada el 2026-12-11 para las referencias de candidatos revisadas. No se han probado librerías ni modelos ni auditado exhaustivamente sus licencias.
