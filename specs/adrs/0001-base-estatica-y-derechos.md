# ADR 0001 · Base estática y reutilización de AllDoc

**Fecha** 2026-12-11 · **Estado** aceptada para desarrollo P00. Licencia, registro de derechos y términos de contribución adoptados el 2026-12-21. La publicación espera la entrega revisada del piloto P11.

## Decisión

Implementar el esqueleto de IDiom con Docusaurus 3.10.2, React 19.3.1, TypeScript 7.0.2 y el soporte MDX oficial. Mantener de AllDoc las decisiones de producto sobre consulta estática y tema oscuro. Escribir para IDiom la configuración, la portada, los estilos y las pruebas. La selección inicial de versiones npm se basó en las resoluciones del commit auditado, depuradas con npm a partir del manifiesto de IDiom y ajustadas por avisos de seguridad.

AllDoc tenía el commit `849cc46cca4f9052a92cec28f3c40d86a575d504` disponible en el checkout vecino. El HEAD del checkout durante la primera inspección era `2f0c3b6a83052eec5d1673573be2f34e53dc9255`. La auditoría leyó el árbol del commit citado en el SDD. En ese árbol faltaba una licencia raíz y había avisos limitados a algunos recursos concretos. Según el [registro de derechos](../dependencies/distribution-rights.md) del 2026-12-21, AllDoc pertenece al mismo titular, que lo usó solo como base para planificar IDiom. IDiom no incorpora archivos ni recursos de AllDoc. [Repositorio AllDoc](https://github.com/adndvlp/AllDoc/tree/849cc46cca4f9052a92cec28f3c40d86a575d504), [licencias en GitHub](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).

| Referencia de AllDoc | Disposición en IDiom | Motivo |
| --- | --- | --- |
| `docusaurus.config.ts`, `package.json`, `package-lock.json`, `tsconfig.json` | Configuración y manifiesto propios. Se conservaron inicialmente las resoluciones compatibles de npm y sus licencias. | La configuración de AllDoc activa aislamientos, activos y previews de práctica. El SDD exige HTML estático y subruta. |
| `src/pages/index.tsx`, `src/css/custom.css`, `src/theme/Navbar/**`, `src/components/Icon/index.tsx` | Portada y CSS propios, encabezado del tema oficial. | La portada de AllDoc depende de áreas y catálogo técnicos. El encabezado base permite probar marca y locales. |
| `src/theme/DocSidebar/**`, `src/theme/DocBreadcrumbs/**`, `src/theme/Root.tsx`, `src/components/Catalog/**`, `PaletteSelector/**` | Referencias de comportamiento para P03–P05. | Deben consumir el contrato de IDiom y sus manifiestos. |
| `src/components/{SearchProvider,SearchDialog,PersonalLibraryProvider,FavoriteButton,PersonalShortcuts}/**`, `src/content/{catalog,concepts,areas,palettes,search-index}.ts` | Referencias de comportamiento para P03. | El índice y la persistencia de IDiom se basan en identidades propias. |
| `scripts/lib/course-notes.mjs`, `docs/**`, `src/content/notes/**` | Excluidos del esqueleto. | Transformación y materiales de tecnologías. P01 implementará el parser del contrato. |
| `src/practice/**`, `PracticeDock/**`, `PracticePanel/**`, `vendor/**`, `examples/**`, `benchmarks/**`, pruebas y scripts de práctica | Excluidos del esqueleto. | Los ejercicios lingüísticos y sus pruebas pertenecen a P09. |
| `static/**`, `.env.example`, historial e identidades de Git | Excluidos del traslado. | Mantener independientes los recursos, las configuraciones, los avisos y el historial. |

El commit auditado contiene 13 449 entradas de archivo con 531 601 351 bytes, medidos en Git sin aplicar compresión. `benchmarks/` ocupa 451 313 599 bytes, `src/` 9 593 785, `static/` 821 066 y `vendor/` 2 288 864. Su lockfile registra 1 398 ubicaciones de paquetes. El de IDiom registra 1 302. Se excluyeron CodeMirror, Lezer, IronCalc, Pyodide, SQLite WASM, WebR y dependencias exclusivas de los apuntes técnicos. Los tamaños de ambos proyectos se refieren a inventarios diferentes. La verificación P00 registra el tamaño distribuible de IDiom.

## Alternativas y mantenimiento

| Alternativa | Función y calidad | Tamaño | Mantenimiento y seguridad | Licencia y sustitución | Coste y datos | Adopción |
| --- | --- | --- | --- | --- | --- | --- |
| Docusaurus más tema clásico | SSR, i18n y MDX disponibles con la estructura preferida D02. | Medido para P00. | Versión estable, trabajo de auditoría registrado, actualizaciones controladas por lockfile. | MIT para Docusaurus. El dominio futuro vive fuera del framework. | Compilación local y lectura estática. | Repositorio público y adopción documentada en el escaparate del proyecto. |
| Starlight sobre Astro | Compilación estática, navegación e i18n documentadas. | Pendiente de medir en IDiom. | Proyecto público y releases oficiales. | MIT, con integración diferente de páginas y componentes. | Apto para hosting estático. | Documentación y escaparate oficiales. |
| HTML/CSS y scripts nativos | Viable para la portada y archivos estáticos. El equipo tendría que mantener la composición de rutas, metadatos e i18n. | Pendiente de medir un equivalente funcional. | Menos dependencias externas y más generación propia. | Código propio y APIs de plataforma. | Compilación y lectura locales. | APIs web publicadas y mantenidas. |

Docusaurus satisface el objetivo de P00 y permite mantener la arquitectura acordada en D02. La comparación se limita a capacidades observadas, ya que falta una medición equivalente de las otras opciones. No se ha puntuado la adopción ni usado estrellas como criterio. Se consultaron el 2026-12-11 las [versiones de Docusaurus](https://github.com/meta/docusaurus/releases/tag/v3.10.2), la [guía oficial de instalación](https://docusaurus.io/docs/installation), su [escaparate](https://docusaurus.io/showcase) y la [documentación de Starlight](https://starlight.astro.build/).

## Derechos y distribución

| Material | Evidencia y estado |
| --- | --- |
| Código original de IDiom | `PolyForm-Noncommercial-1.0.0`, adoptada el 2026-12-21 en `LICENSE`. Su texto admite usos institucionales expresos. |
| Documentos del ZIP | Especificación aportada por el titular para el proyecto, según el registro de derechos. |
| Fichas, localizaciones, estándares y audio futuros | Permisos y evidencia de revisión por entrega. El contenido original se distribuye bajo `CC-BY-NC-4.0`, con su texto en `licenses/`. |
| npm y acciones CI | Conservan sus licencias propias. Las versiones están fijadas y sus fuentes están en los avisos y el inventario. |
| Tipografía, iconos y otros activos | Se utilizan fuentes del sistema y los recursos incluidos en el tema de Docusaurus. Los únicos gráficos añadidos al repositorio en P00 son evidencias de prueba. |

IDiom adopta la política de uso no comercial: PolyForm Noncommercial 1.0.0 para el código y CC BY-NC 4.0 para el contenido original. Los textos provienen de la lista de licencias SPDX. El [registro de derechos](../dependencies/distribution-rights.md) recoge la titularidad y la licencia de cada material. Las aportaciones se distribuyen bajo las mismas licencias, según la [guía de contribución](../../CONTRIBUTING.md#licencia-de-las-aportaciones). `private: true` evita publicar el paquete en npm. [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/legalcode.es), [definición de Open Source de OSI](https://opensource.org/osd).
