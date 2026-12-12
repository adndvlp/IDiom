import {readFile} from 'node:fs/promises';

const lock = JSON.parse(await readFile(new URL('../package-lock.json', import.meta.url), 'utf8'));
const inventoryFile = new URL('../specs/dependencies/npm-inventory.tsv', import.meta.url);

const licenses = new Set([
  '0BSD', 'Apache-2.0', 'BlueOak-1.0.0', 'BSD-2-Clause', 'BSD-3-Clause',
  'CC-BY-4.0', 'CC0-1.0', 'ISC', 'MIT', 'MIT-0', 'Python-2.0',
  '(BSD-2-Clause OR MIT OR Apache-2.0)', '(MIT OR CC0-1.0)', '(WTFPL OR MIT)',
]);

// Older packages use a bundled LICENSE file or a legacy licenses array.
const legacyLicenses = {
  'eval@0.1.8': 'MIT',
  'format@0.2.2': 'MIT',
  'require-like@0.1.2': 'MIT',
};

const current = new Set();
for (const [path, entry] of Object.entries(lock.packages)) {
  if (path === '') continue;

  const name = entry.name ?? path.split('node_modules/').at(-1);
  const id = `${name}@${entry.version}`;
  const license = entry.license ?? legacyLicenses[id];
  if (!path.startsWith('node_modules/') || !entry.version ||
      !entry.resolved?.startsWith('https://registry.npmjs.org/') ||
      !entry.integrity?.startsWith('sha512-')) {
    throw new Error(`Dependencia sin resolución npm con integridad SHA-512: ${path}`);
  }
  if (!licenses.has(license)) throw new Error(`Licencia sin registrar: ${id} (${license ?? 'ausente'})`);
  current.add(`${id}\t${license}`);
}

if (process.argv.includes('--print')) {
  process.stdout.write(`${[...current].sort().join('\n')}\n`);
} else {
  const inventory = new Set((await readFile(inventoryFile, 'utf8')).trimEnd().split('\n'));
  const added = [...current.difference(inventory)];
  const removed = [...inventory.difference(current)];
  if (added.length || removed.length) {
    throw new Error([
      'El lockfile cambió frente al inventario. Registra la revisión de versiones y licencias.',
      ...added.map((line) => `+ ${line}`),
      ...removed.map((line) => `- ${line}`),
    ].join('\n'));
  }
  console.log(`${current.size} versiones de dependencias con licencia inventariada.`);
}
