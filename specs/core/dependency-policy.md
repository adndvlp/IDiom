# Política transversal de tecnologías, licencias y proveedores — D19

## 1. Requisitos y prioridades

IDiom se publica para uso gratuito sin cuentas o claves del usuario. El núcleo debe operar sin llamadas de pago, sin servicio remoto imprescindible y sin credenciales. Priorizar APIs nativas cuando sean adecuadas y verificables, librerías abiertas que funcionen localmente, y distribución estática de activos mediante CDN cuando sea necesaria. Servicios autohospedados o externos de cómputo solo se evalúan como excepciones separadas tras probar que no existe solución local aceptable. Un servicio gratis hoy no garantiza gratuidad, disponibilidad ni derechos de distribución mañana. No basarse en endpoints no oficiales, scraping de servicios comerciales o evasión de cuotas. Cloudflare/GitHub pueden requerir cuentas del mantenedor para desplegar; no del lector. Un proveedor que solo funciona mediante cuenta o clave del operador requiere ADR y consentimiento del propietario, nunca condición de lectura.

Priorizar MIT, BSD, Apache-2.0, ISC y equivalentes compatibles. MPL, LGPL, GPL, AGPL pueden ser admisibles si se comprueban obligaciones, enlaces, distribución, modificaciones y acceso por red. No equiparar copyleft a prohibición comercial. OSI excluye restricciones de campo de uso; recursos NC/research-only/source-available no son open source OSI aunque se vean o descarguen gratis. Se admiten excepcionalmente recursos no comerciales si derechos explícitos permiten el uso actual y la redistribución que se planea, identificados, desacoplados, con alternativa y aprobación de excepción antes de distribuir. No declarar paquete completo MIT si contiene recursos con otras condiciones. No usar licencia ausente/desconocida, ni inferir derechos por estar en GitHub. La política reserva al titular la posibilidad de autorizar explotación comercial futura, sujeta a los derechos y licencias aplicables; no se implementa monetización ni se presume permiso comercial para terceros.

Licencia propia: política obligatoria de no explotación comercial por terceros, con acceso, copia, modificación y distribución no comercial permitidos. Se propone PolyForm-Noncommercial-1.0.0 para software de titularidad acreditada y CC-BY-NC-4.0 para contenido original (no para código). PolyForm contempla permisos expresos para ciertas instituciones, incluidas educativas, sin depender de su financiación; si esa excepción contradice la intención del titular, revisar con asesoría jurídica antes de elegir el texto definitivo. El proyecto es source-available, no open source OSI. No se emite LICENSE automáticamente sin validar derechos, contribuciones de AllDoc y compatibilidad; no se relicencia código ajeno ni se restringen los permisos de sus licencias originales. Definir términos de contribución y permisos para futuras licencias comerciales del titular sin presumir cesiones de derechos. P00 puede comenzar sin publicar código hasta resolver esta comprobación. La raíz AllDoc consultada no mostraba LICENSE; repositorio público no basta para relicenciar. Registrar componentes originales, de terceros, marcas, fuentes tipográficas, iconos, diccionarios, listas de examen, audio, modelos, tokenizadores y datasets. Licencia de motor ≠ licencia de pesos ≠ licencia de corpus ≠ permiso de redistribuir archivos generados. Verificar cada versión y recurso. Si no hay permiso, sustituir o no distribuir. Mantener `LICENSE`, `THIRD_PARTY_NOTICES.md`, `licenses/`, registro de dependencias y SBOM al publicar; reservar excepciones en manifiesto y documentación visible. No ofrecer asesoría jurídica concluyente: dudas legales se documentan y escalan.

## 1.1. Hosting estático y CDN

El resultado del build debe ser utilizable en GitHub Pages, bajo raíz y subruta de proyecto, sin API de aplicación, proxy, funciones serverless, base de datos remota ni cabeceras personalizadas obligatorias. Cloudflare Pages es alternativa estática, no dependencia. Priorizar empaquetado local y activos propios; si tamaño o transferencia lo justifican, usar CDN de archivos versionados, públicos, con permisos de redistribución, hashes, CORS/MIME y sin cuenta/key del lector. Verificar disponibilidad y modo degradado. GitHub Pages documenta sitio publicado de hasta 1 GB y límite blando de 100 GB/mes; revisar condiciones al desplegar, en especial si el producto se monetizara. Dependencias de cómputo remoto requieren ADR, evidencia de alternativas descartadas, coste, privacidad, mantenimiento y aprobación expresa; no basta con que sean gratuitas.

## 2. Procedimiento obligatorio antes de añadir o actualizar

1. Definir problema, requisitos, alternativas nativas y si hace falta una dependencia. Para utilidades pequeñas preferir implementación propia simple y probada si no implica rehacer un problema complejo.
2. Investigar opciones estables y comparables; documentación oficial, GitHub (estrellas, contributors, fecha release, issues abiertos y respuesta, seguridad, licencia), descargas y adopción institucional, debates Reddit/foros si relevantes, informes/benchmarks reproducibles. Registrar fecha y URLs, versiones y contexto; no inventar reseñas ni confundir estrellas con calidad. Si una fuente no es accesible o no tiene discusión pertinente, indicar ausencia. No usar popularidad sola ni asumir proyecto abandonado por pocas releases.
3. Gate: licencia compatible y verificable, derechos de distribución, soporte del entorno, seguridad, mantenimiento razonable, sin cuenta/key obligatoria, coste del núcleo aceptable, no telemetría sin permiso, capacidad reproducible. Si falla, rechazar o documentar excepción aprobada. Revisar transitivas y activos. Vulnerabilidades críticas sin mitigación bloquean distribución.
4. Comparar candidatos que pasan gates con escala 0–5 por criterio; pesos iniciales: calidad funcional/lingüística 35%, rendimiento/tamaño 20%, mantenimiento/seguridad 15%, licencia/sustituibilidad 15%, coste/privacidad/independencia 10%, reputación/adopción 5%. Justificar puntuaciones con evidencia; desconocido no se puntúa como cero ni se oculta, se marca pendiente y se evita declarar ganador si cambia la decisión. Ponderaciones ajustables por ADR antes de evaluación. Preferir opción más simple si calidad equivalente. En traducción/audio, aplicar pruebas específicas y revisión humana.
5. Registrar ADR: decisión, alternativas, motivo, versiones, evidencia, licencias SPDX y URLs exactas, modalidad local/remota, datos enviados, credenciales, costes/limitaciones, mantenimiento, plan de reemplazo, pruebas y responsable. Fijar lockfile, hash de pesos/activos, conservar avisos y revisar al actualizar. CI detecta dependencias nuevas o licencia no inventariada; uso de scanner no reemplaza inspección legal.

## 3. Registro de evaluación (plantilla)

```yaml
id: dep-<name>
feature: <package>
status: candidate # accepted | rejected | exception | retired
version: pending
repository: <url>
licenseSpdx: pending
licenseEvidence: <url>
assetLicenses: []
transitiveReview: pending
redistribution: pending
requiresUserAccount: false
requiresUserApiKey: false
requiresOperatorCredentials: pending
cost: pending
processing: local # remote | hybrid
networkDestinations: []
reputationEvidence: [] # dated URLs, metric and limitations
securityEvidence: []
benchmarkEvidence: []
score: pending
replacement: pending
adr: pending
```

La plantilla es ejemplo documental, no registro aprobado. `pending` no equivale a false/0. Evaluaciones de base Docusaurus, React, TypeScript, MDX, herramientas de test y dependencias copiadas se registran P00; no migrar versiones solo por novedad. Candidatos de traducción/audio en `language-services-sdd.md` son shortlist documental, no comparativa terminada. No se encontraron en la búsqueda inicial referencias de Reddit suficientemente específicas para certificar calidad por par; verificar al ejecutar comparación. No se midieron estrellas ni se auditó licencias transitivas; hacerlo en cada ADR.

## 4. Seguridad, privacidad y entrega

CSP y permisos mínimos; descargas de modelo explícitas, versiones fijas, hash verificado, dominios permitidos y sin ejecución de código de usuario. Sin claves en cliente; CI y hosting usan secretos del operador solo cuando sean necesarios. Consentimiento antes de transferencia externa de texto; no telemetría ni logging de texto libre. Sanitizar Markdown, entradas e importaciones, dependencias y modelos de fuentes controladas. Revisión de actualizaciones y vulnerabilidades al publicar; establecer proceso de reporte. Reproducibilidad: build y contenido sin acceso a APIs de pago, assets reproducibles o descargables bajo licencia. No declarar 100% offline en primera visita; acreditar después de caché cuando corresponda.

## Referencias

[Open Source Definition](https://opensource.org/osd), [OSI FAQ](https://opensource.org/faq), [SPDX](https://spdx.org/licenses/), [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits). Consulta documental inicial 2026-12-11. Los permisos efectivos se acreditan sobre versiones y archivos concretos.
