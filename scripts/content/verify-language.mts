import {resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {readContent, readLanguage, verifyLanguageAudioFiles} from './input.mts';
import {assessLanguageDelivery} from './language-delivery.mts';

try {
  const {values, positionals} = parseArgs({allowPositionals: true, options: {
    input: {type: 'string', default: 'content'},
    delivery: {type: 'string'},
  }});
  const [languageId] = positionals;
  if (positionals.length !== 1 || !values.delivery) {
    throw new Error('Uso: content:verify-language -- <idioma> --delivery <directorio> [--input <contenido base>]');
  }
  const directory = resolve(values.delivery);
  const [base, delivery] = await Promise.all([readContent(resolve(values.input)), readLanguage(directory, languageId)]);
  const report = assessLanguageDelivery(base, languageId, delivery);
  await verifyLanguageAudioFiles(directory, delivery);
  const {cards} = report;
  console.log(`Entrega ${report.languageId} verificada en local. Estado del perfil: ${report.profileStatus}.`);
  console.log(`Fichas publicadas: ${cards.published}. Revisadas: ${cards.reviewed}. Borradores: ${cards.draft}. Retiradas: ${cards.retired}.`);
  for (const {locale, reviewed, fallback} of report.locales) {
    console.log(`${locale}: ${reviewed} fichas vigentes, ${fallback} pendientes de localización.`);
  }
  console.log(`Audios verificados en la proyección pública: ${report.verifiedAudio}. Ediciones de estándares registradas: ${report.standards}.`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
