# Instrucciones del proyecto IDiom

- Lee `specs/idiom-sdd.md`, el contrato del módulo y `specs/implementation-plan.md` antes de cambiar código. Aplica `specs/core/dependency-policy.md` a cada incorporación.
- El sitio de consulta es gratuito, estático y usable sin registro, credenciales ni evaluación. Los ejercicios y servicios auxiliares no condicionan la lectura. GitHub Pages es objetivo obligatorio de compatibilidad: sin backend, proxy ni funciones serverless requeridas; CDN estático solo justificado. Toda excepción de cómputo remoto requiere ADR y aprobación expresa. Código propio de uso no comercial por terceros; conservar licencias ajenas y formalizar licencia en P00 antes de publicar.
- Identidades y rutas estables; el idioma de explicación no forma parte de la identidad lingüística. No duplicar contenido ni editar generados a mano.
- TDD: prueba roja por comportamiento, cambio mínimo, verde, tipos, build y regresión relevante. Registra versiones, comandos, resultados, capturas si procede y limitaciones en `specs/verification/Pxx-*.md`.
- No incorporar modelos, voces, fuentes ni corpus con licencia desconocida. No incluir secretos, endpoints no autorizados, scraping de traductores comerciales ni texto de usuario en logs. No enviar texto fuera del dispositivo sin consentimiento informado.
- Trabajos por paquete; los chats de idiomas modifican solo su directorio y proponen cambios transversales como solicitudes, no alteran el contrato por su cuenta. No publicar fichas sin comprobación lingüística y de localización.
- No declarar que una prueba se ejecutó, que un audio es correcto, ni que un nivel oficial se alcanza si no hay evidencia. Mantén documentación, código y manifiestos sincronizados.

<!-- codebase-memory-mcp:start -->
## Codebase Knowledge Graph (codebase-memory-mcp)

Prefer MCP graph tools over grep/glob/file-search for code discovery. Run `index_repository` first when the project is absent from the index.

1. `search_graph` to find definitions
2. `trace_path` to trace callers and callees
3. `get_code_snippet` to read a specific definition
4. `query_graph` to query relationships
5. `get_architecture` for a project overview

Fall back to text or file search for literals, configuration, non-code files or insufficient graph results.
<!-- codebase-memory-mcp:end -->
