import {resolve} from 'node:path';
import {parseArgs} from 'node:util';
import {compileContent} from '../../src/domain/content/generate.mts';
import {validateContent} from '../../src/domain/content/validate.mts';
import {readContent, verifyAudioFiles} from './input.mts';
import {writeContent} from './output.mts';

try {
  const {values, positionals} = parseArgs({
    allowPositionals: true,
    options: {
      input: {type: 'string', default: 'content'},
      output: {type: 'string', default: 'src/generated/content'},
      check: {type: 'boolean', default: false},
    },
  });
  const [command] = positionals;
  if (positionals.length !== 1 || !['validate', 'generate'].includes(command) || (values.check && command !== 'generate')) {
    throw new Error('Uso: content <validate|generate> [--input DIR] [--output DIR] [--check para generate]');
  }
  const input = resolve(values.input);
  const content = await readContent(input);
  if (command === 'validate') {
    validateContent(content);
    await verifyAudioFiles(input, content);
    console.log(`Contrato v${content.schemaVersion} válido. Idiomas: ${content.languages.length}.`);
  } else {
    const files = compileContent(content);
    await verifyAudioFiles(input, content);
    await writeContent(input, resolve(values.output), files, values.check);
    console.log(`${files.size} archivos de contenido ${values.check ? 'verificados' : 'generados'}.`);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
