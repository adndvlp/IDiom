import {readFile} from 'node:fs/promises';
import {arch, availableParallelism, cpus, platform, release, totalmem} from 'node:os';
import {parseArgs} from 'node:util';
import {chromium} from '@playwright/test';
import {benchmarkInBrowser} from './benchmark-browser.mts';
import {translationBenchmarkInput} from './benchmark.mts';

const {values} = parseArgs({options: {
  input: {type: 'string'},
  'allow-download': {type: 'boolean', default: false},
}});
if (!values.input) throw new Error('Indica el archivo de muestras de desarrollo con --input.');
let raw: unknown;
try {
  raw = JSON.parse(await readFile(values.input, 'utf8'));
} catch {
  throw new Error('No se pudo leer el archivo JSON de muestras de desarrollo.');
}
const input = translationBenchmarkInput(raw);
const browser = await chromium.launch({channel: 'chrome'});
try {
  const context = await browser.newContext({serviceWorkers: 'block'});
  const result = await benchmarkInBrowser(context, input, values['allow-download']);
  console.log(JSON.stringify({
    machine: {
      platform: platform(), release: release(), arch: arch(),
      cpu: cpus()[0]?.model ?? null, cores: availableParallelism(), memoryBytes: totalmem(),
    },
    ...result,
  }, null, 2));
  if (result.status !== 'measured' || !result.withinWarmLimit || !result.metrics.editedOutputChanged ||
      !result.metrics.cancellationObserved || result.blockedOfflineRequests > 0) process.exitCode = 1;
} finally {
  await browser.close();
}
