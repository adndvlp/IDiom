import {resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {compileContent} from '../../src/domain/content/generate.mts';
import {isFixture} from '../../src/domain/content/relations.mts';
import {readContent, readLanguage, verifyAudioFiles, verifyLanguageAudioFiles} from './input.mts';
import {assessPilot, pilotId} from './publication.mts';

try {
  const {values} = parseArgs({options: {
    input: {type: 'string', default: 'content'},
    delivery: {type: 'string'},
    'if-published': {type: 'boolean'},
  }});
  const input = resolve(values.input);
  const base = await readContent(input);
  const directory = values.delivery === undefined ? undefined : resolve(values.delivery);
  const delivery = directory && await readLanguage(directory, pilotId);
  const local = delivery ? {...base, languages: base.languages.filter(({profile}) => profile.id !== pilotId)} : base;
  const content = delivery ? {...local, languages: [...local.languages, delivery]} : local;
  const files = compileContent(content);
  await verifyAudioFiles(input, local);
  if (directory && delivery) await verifyLanguageAudioFiles(directory, delivery);
  const report = assessPilot(content, files);
  for (const {message} of report.issues) console.log(`- ${message}`);
  if (report.status === 'ready') {
    console.log(`Candidato P11 validado. Fichas bilingües: ${report.cards}. Archivos de muestra: ${report.audioSamples}.`);
  } else {
    console.log(report.status === 'pending' ? 'Piloto pendiente de entrega editorial.' : 'El candidato P11 tiene incidencias de publicación.');
    const expansion = content.languages.filter(({profile}) =>
      profile.status === 'published' && profile.id !== pilotId && !isFixture(profile.id));
    if (report.status === 'pending' && expansion.length) {
      console.error(`La publicación de ${expansion.map(({profile}) => profile.id).join(', ')} requiere el piloto P11 verificado.`);
    }
    process.exitCode = report.status === 'pending' && values['if-published'] && !expansion.length ? 0 : 1;
  }
  console.log(report.standards === 'registered' ? 'Registro de estándares disponible en el artefacto.'
    : 'Registro de estándar pendiente de verificación.');
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
