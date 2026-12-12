import {resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {compileContent} from '../../src/domain/content/generate.mts';
import {readContent, verifyAudioFiles} from './input.mts';
import {assessPilot} from './publication.mts';

try {
  const {values} = parseArgs({options: {
    input: {type: 'string', default: 'content'},
    'if-published': {type: 'boolean'},
  }});
  const input = resolve(values.input);
  const content = await readContent(input);
  const files = compileContent(content);
  await verifyAudioFiles(input, content);
  const report = assessPilot(content, files);
  for (const {message} of report.issues) console.log(`- ${message}`);
  if (report.status === 'ready') {
    console.log(`Candidato P11 validado. Fichas bilingües: ${report.cards}. Archivos de muestra: ${report.audioSamples}.`);
  } else {
    console.log(report.status === 'pending' ? 'Piloto pendiente de entrega editorial.' : 'El candidato P11 tiene incidencias de publicación.');
    process.exitCode = report.status === 'pending' && values['if-published'] ? 0 : 1;
  }
  console.log(report.standards === 'registered' ? 'Registro de estándares disponible en el artefacto.'
    : 'Registro de estándar pendiente de verificación.');
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
