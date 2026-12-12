# IDiom — Entrada para Codex

**Versión documental:** 0.2 · 2026-12-11. Alcance de producto acordado; diseño técnico inicial para implementación incremental. No se ha implementado software. Esta versión sustituye v0.1: incorpora la política de uso no comercial por terceros y la compatibilidad obligatoria con GitHub Pages sin backend; no requiere otra fase de aprobación del diseño general. P00 comprueba derechos y licencia antes de publicar y el hosting estático antes de integrar servicios.

Copia `specs/` y, tras revisar las instrucciones que ya existan, `AGENTS.md` al repositorio [IDiom](https://github.com/adndvlp/IDiom). Conserva este documento como guía de entrada. No reemplaces archivos ajenos ni el historial Git. Base: [AllDoc](https://github.com/adndvlp/AllDoc), commit observado `849cc46cca4f9052a92cec28f3c40d86a575d504`; comprueba el commit disponible antes de copiar. No copies `.git`, secretos, binarios, contenido técnico ni dependencias completas. La propiedad y permisos de redistribución del código original y recursos deben acreditarse antes de publicar; no se observó LICENSE en la raíz de AllDoc.

## Orden normativo
1. `specs/idiom-sdd.md`: alcance, decisiones y arquitectura.
2. `specs/core/content-contract-sdd.md` y `specs/curriculum/master-curriculum.md`: identidades, modelo y currículo.
3. `specs/core/platform-sdd.md`, `specs/core/language-services-sdd.md`, `specs/core/learning-standards-sdd.md`: contratos funcionales.
4. `specs/core/dependency-policy.md`: política de selección obligatoria; aplica a todo paquete.
5. `specs/implementation-plan.md`: orden, pruebas y evidencia.
6. `specs/guides/guia-sdd-idiomas.md`, `specs/guides/guia-contenido-idiomas.md`: trabajo paralelo.

El maestro prevalece en alcance; los contratos especializados concretan sus detalles y no pueden contradecirlo. Si hay conflicto normativo, registra una decisión de arquitectura (ADR) antes de implementar el comportamiento afectado. Una propuesta técnica pendiente de prueba no es una capacidad publicada. No hay SDD particulares de idioma en esta entrega: su elaboración queda delegada. El piloto mínimo del contrato no equivale a un curso completo.

## Prompt para iniciar Codex

> Lee AGENTS.md, specs/idiom-sdd.md y todos los contratos enumerados en LEER-ANTES-CODEX.md. Implementa exclusivamente P00. Audita el commit de AllDoc, derechos, módulos reutilizables, dependencias, configuración y tamaño de base; documenta qué se conserva y elimina. Empieza con pruebas que fallen por la condición funcional prevista, realiza la adaptación mínima del esqueleto de IDiom y registra evidencia real. Acredita build estático en raíz y subruta de GitHub Pages sin backend; no añadas cómputo remoto sin evidencia de inviabilidad local y aprobación expresa, ni servicios con credenciales obligatorias, no publiques contenido sin revisión y no inventes resultados. Continúa con los siguientes paquetes solo cuando se solicite y se satisfagan sus dependencias. Si un proveedor falla, no bloquees el catálogo ni la consulta; deja la capacidad deshabilitada con motivo y evidencia. No reabras decisiones de producto ya acordadas sin un conflicto verificable.
