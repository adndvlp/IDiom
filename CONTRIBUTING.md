# Contribución y publicación

## Cambios de plataforma

Usa la versión de Node de `.node-version` y ejecuta `npm ci --no-audit`. Implementa el comportamiento y sus pruebas según el [SDD maestro](specs/idiom-sdd.md) y registra la evidencia en `specs/verification/`. Si el cambio modifica el lockfile, revisa las versiones, licencias y obligaciones según [D19](specs/core/dependency-policy.md). Reporta problemas de seguridad al mantenedor. Omite credenciales y texto de usuarios en los informes.

## Entregas editoriales

Cada idioma entrega su SDD particular y sus fuentes según el [contrato de integración](specs/guides/contrato-de-entrega-v1.md). Conserva las claves publicadas y los historiales de rutas al cambiar, trasladar o retirar una ficha. Valida cada entrega aislada con `npm run content:verify-language -- <idioma> --delivery <directorio>`. Documenta revisiones, procedencia y permisos de cada recurso en las fuentes. La compilación deriva los índices y el manifiesto de esas fuentes.

## Verificación de una release

1. Comprueba el candidato editorial mediante `npm run verify:publication`. Registra el alcance de la release y los permisos del código propio, aportaciones, fuentes, contenido y activos en `specs/dependencies/distribution-rights.md`. Incorpora la licencia autorizada a `LICENSE` y `package.json`, y los textos aplicables a `licenses/` y `THIRD_PARTY_NOTICES.md`. La compuerta comprueba su presencia. La revisión de titularidad y permisos corresponde al mantenedor.
2. Ejecuta `npm run verify:dependencies` y repite la auditoría de seguridad del lockfile. Vincula el informe de la release y el SHA-256 del lockfile en `specs/dependencies/release-audit.json`. Usa `status: "reviewed"` al concluir la revisión de los hallazgos y registra las mitigaciones y el número de avisos críticos sin mitigar en `unmitigatedCritical`. La compuerta exige cero. Conserva el informe, la versión del escáner, la fecha y el hash de la base de avisos utilizada.
3. Ejecuta `npm run verify:release`, `npm run typecheck`, `npm test`, `npm run verify:static`, `npm run test:ui` y `npm run measure:static -- --check`. Revisa `navigation/capabilities.json` en `es` y `en`. El manifiesto v1 refleja fichas vigentes, fallbacks y particiones publicadas en ese locale. La voz depende del dispositivo y la traducción libre depende de las direcciones acreditadas y del entorno del navegador.
4. En el repositorio de destino, selecciona GitHub Actions como origen de Pages. Ejecuta manualmente **Verificación de IDiom** sobre `main`. El workflow aplica las compuertas, incorpora licencias y la SBOM SPDX a `build-pages/release/` y publica el artefacto de `/IDiom/`. El contenido público y su build no requieren credenciales del lector. [Workflows personalizados de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
5. Registra la URL de despliegue y verifica desde ella la portada, una ruta profunda por locale al abrirla directamente y recargar, los recursos de cada locale, el audio común y una ruta inexistente. Comprueba el cambio de lengua entre fichas revisadas y las solicitudes del navegador durante esos recorridos. Conserva el resultado junto al commit y el informe de release.

### Auditoría local de dependencias

Usa la versión de OSV-Scanner registrada en la evidencia y verifica su SHA-256 con el archivo de sumas de esa versión. El comando descarga la base pública completa de avisos de npm y el escáner la compara con `package-lock.json` en modo offline. [Versiones de OSV-Scanner](https://github.com/google/osv-scanner/releases), [modo offline](https://google.github.io/osv-scanner/usage/offline-mode/).

```sh
audit_dir=$(mktemp -d)
mkdir -p "$audit_dir/osv-scalibr/npm"
curl --fail --silent --show-error --location \
  https://storage.googleapis.com/osv-vulnerabilities/npm/all.zip \
  --output "$audit_dir/osv-scalibr/npm/all.zip"
shasum -a 256 package-lock.json "$audit_dir/osv-scalibr/npm/all.zip"
OSV_SCANNER_LOCAL_DB_CACHE_DIRECTORY="$audit_dir" osv-scanner scan source \
  --offline --no-resolve -L package-lock.json --format json \
  --output-file "$audit_dir/report.json"
```

Una salida 1 indica hallazgos y requiere revisar el informe. Si falla la descarga, la carga de la base o el análisis, registra la auditoría como pendiente. El informe incluye herramientas de compilación y de desarrollo. Evalúa por separado la exposición del build y la del contenido estático.
