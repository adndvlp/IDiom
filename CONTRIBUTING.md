# Contribución y publicación

## Licencia de las aportaciones

Al enviar una aportación, aceptas que se distribuya bajo las mismas licencias que el resto de IDiom. El código queda bajo [PolyForm Noncommercial 1.0.0](LICENSE) y el contenido bajo [CC BY-NC 4.0](licenses/CC-BY-NC-4.0.txt). Ninguna de las dos permite el uso comercial. Envía solo material propio o con un permiso compatible, e indica su fuente y su licencia.

## Cambios de plataforma

Usa la versión de Node de `.node-version` y ejecuta `npm ci --no-audit`. Implementa el comportamiento y sus pruebas según el [SDD maestro](specs/idiom-sdd.md) y registra la evidencia en `specs/verification/`. Si el cambio modifica el lockfile, revisa las versiones, licencias y obligaciones según [D19](specs/core/dependency-policy.md). Reporta problemas de seguridad al mantenedor. Omite credenciales y texto de usuarios en los informes.

## Entregas editoriales

Cada idioma entrega su SDD particular y sus fuentes según el [contrato de integración](specs/guides/contrato-de-entrega-v1.md). Conserva las claves publicadas y los historiales de rutas al cambiar, trasladar o retirar una ficha. Valida cada entrega aislada con `npm run content:verify-language -- <idioma> --delivery <directorio>`. Documenta revisiones, procedencia y permisos de cada recurso en las fuentes. La compilación deriva los índices y el manifiesto de esas fuentes.

## Verificación de una release

1. Comprueba el candidato editorial mediante `npm run verify:publication`. Registra el alcance de la release y los permisos del código propio, aportaciones, fuentes, contenido y activos en `specs/dependencies/distribution-rights.md`. Incorpora la licencia autorizada a `LICENSE` y `package.json`, y los textos aplicables a `licenses/` y `THIRD_PARTY_NOTICES.md`. La compuerta comprueba su presencia. La revisión de titularidad y permisos corresponde al mantenedor.
2. Ejecuta `npm run verify:dependencies` y repite la auditoría de seguridad del lockfile. Vincula el informe de la release y el SHA-256 del lockfile en `specs/dependencies/release-audit.json`. Usa `status: "reviewed"` al concluir la revisión de los hallazgos y registra las mitigaciones y el número de avisos críticos sin mitigar en `unmitigatedCritical`. La compuerta exige cero. Conserva el informe, la versión del escáner, la fecha y el hash de la base de avisos utilizada.
3. Ejecuta `npm run verify:release`, `npm run typecheck`, `npm test`, `npm run verify:static`, `npm run test:ui` y `npm run measure:static -- --check`. Revisa `navigation/capabilities.json` en `es` y `en`. El manifiesto v1 refleja fichas vigentes, fallbacks y particiones publicadas en ese locale. La voz depende del dispositivo y la traducción libre depende de las direcciones acreditadas y del entorno del navegador.
4. En el repositorio de destino, selecciona GitHub Actions como origen de Pages. Cada push a `main` ejecuta **Verificación de IDiom** y publica en cuanto pasa `verify:release`. Si quedan pendientes, la CI termina en verde sin publicar. La ejecución manual sobre `main` exige la revisión completa. El workflow aplica las compuertas, incorpora licencias y la SBOM SPDX a `build-pages/release/` y publica el artefacto de `/IDiom/`. El contenido público y su build no requieren credenciales del lector. [Workflows personalizados de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
5. Registra la URL de despliegue y compara las respuestas HTTP con el artefacto publicado mediante la comprobación de hosting. Abre y recarga una ficha de cada locale en el navegador. Comprueba el cambio de lengua entre fichas revisadas y las solicitudes del navegador durante esos recorridos. Conserva el resultado junto al commit y el informe de release.

### Comprobación de hosting

Usa el artefacto subido por el workflow y el contenido generado del mismo commit. Indica el directorio del artefacto en `IDIOM_OUTPUT_DIR` y el montaje en `IDIOM_BASE_URL`. El argumento `--served-origin` recibe únicamente el origen HTTP(S). `IDIOM_SITE_URL` conserva el origen canónico con el que se compiló ese artefacto.

```sh
IDIOM_OUTPUT_DIR=build-pages IDIOM_BASE_URL=/IDiom/ \
  npm run verify:artifact -- --served-origin https://adndvlp.github.io
```

El comando exige HTTP 200, MIME compatible y bytes idénticos para las portadas, una ficha disponible por locale, sus scripts y hojas de estilo, los índices de fichas y capacidades y una muestra de audio cuando existe. En cada locale también comprueba un archivo de cada función que tenga un índice propio en el build, como búsqueda, consulta contextual, ejercicios, repaso y estándares. Una ruta inexistente en cada locale debe devolver HTTP 404. La misma comprobación sirve para una vista previa local. [Páginas de error en GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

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
