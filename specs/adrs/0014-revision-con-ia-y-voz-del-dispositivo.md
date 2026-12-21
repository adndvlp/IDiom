# ADR 0014 · Revisión con IA y voz del dispositivo

**Fecha** 2026-12-21 · **Estado** aceptada por el titular.

## Contexto

Para publicar, el diseño exigía una revisión lingüística humana de cada ficha. Para el audio, el piloto P11 exigía tres grabaciones revisadas: una expresión, una frase y un contraste. El titular considera que la revisión humana es demasiado cara cuando existe la IA. También aclara que el audio previsto es síntesis de voz, como la de los traductores en línea o la de macOS, siempre que el sitio siga sin backend y alojado en GitHub Pages.

## Decisión

1. **Revisión con IA.** Una ficha, una expresión o una localización pueden pasar a `reviewed` o `published` con una revisión hecha con IA. `review.reviewer` lo indica de forma explícita, por ejemplo «Revisión con IA». `review.evidence` apunta al informe de revisión con las correcciones y las dudas abiertas. La revisión humana sigue siendo posible y se registra de la misma forma. Ningún registro afirma una revisión humana que no ocurrió.
2. **Aviso visible.** El panel de disponibilidad de la portada informa en español y en inglés de que las fichas y sus traducciones se redactan y revisan con IA y pueden contener errores.
3. **Voz del dispositivo.** El audio por defecto es la síntesis del navegador (`speechSynthesis`), que ya existe desde P06. No requiere backend ni archivos. P11 deja de exigir grabaciones. `publication.json` y `audio.json` son opcionales y, si existen, se validan como antes. La interfaz sigue indicando «Voz sintética del dispositivo», y esa voz no certifica la pronunciación.
4. **Voces en línea con consentimiento.** Las voces locales (`localService` verdadero) tienen prioridad. Si una expresión no tiene voz local, la ficha ofrece «Usar voz en línea» con el aviso de que el texto se envía al proveedor de la voz, como prevé el [contrato de servicios](../core/language-services-sdd.md#2-audio). La aceptación se guarda solo en el navegador y la interfaz indica «Voz en línea del navegador». Sin aceptación, no se usa ninguna voz en línea.

## Consecuencias

- P11 se cierra con un bloque revisado en `es` y `en` y el perfil publicado. Las condiciones de `verify:publication` no incluyen audio.
- En un dispositivo sin voz local para el idioma, la ficha ofrece la voz en línea si el navegador la tiene. Si tampoco hay voz en línea, se lee sin audio y la interfaz lo indica.
- Esta decisión prevalece sobre las referencias a revisión humana obligatoria y a grabaciones obligatorias del SDD maestro, del plan, del contrato de servicios, del contrato de entrega y de los SDD particulares. Los registros de verificación anteriores conservan su texto como evidencia fechada.
- La regla de AGENTS.md de no publicar sin comprobación lingüística y de localización se cumple con la revisión con IA. No se declara que un audio sea correcto.
