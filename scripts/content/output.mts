import {lstat, mkdir, mkdtemp, readFile, readdir, realpath, rename, rm, writeFile} from 'node:fs/promises';
import {basename, dirname, isAbsolute, join, relative, sep} from 'node:path';
import {ContentError} from '../../src/domain/content/schema.mts';

const marker = '.idiom-generated';
const signature = 'IDiom content v1\n';

function absent(error: unknown): boolean {
  return (error as NodeJS.ErrnoException).code === 'ENOENT';
}

function contains(parent: string, child: string): boolean {
  const path = relative(parent, child);
  return path !== '..' && !path.startsWith(`..${sep}`) && !isAbsolute(path);
}

async function canonicalPath(path: string): Promise<string> {
  try {
    return await realpath(path);
  } catch (error) {
    const parent = dirname(path);
    if (!absent(error) || parent === path) throw error;
    return join(await canonicalPath(parent), basename(path));
  }
}

async function managedDirectory(path: string): Promise<boolean> {
  try {
    const stats = await lstat(path);
    if (!stats.isDirectory()) throw new Error('el destino debe ser un directorio regular');
  } catch (error) {
    if (absent(error)) return false;
    throw new ContentError('output', path, `directorio de salida inválido: ${String(error)}`);
  }
  try {
    const markerFile = join(path, marker);
    if ((await lstat(markerFile)).isFile() && (await readFile(markerFile, 'utf8')) === signature) return true;
  } catch (error) {
    if (!absent(error)) throw error;
  }
  throw new ContentError('output', path, 'el directorio de salida existente no pertenece al generador de IDiom');
}

type GeneratedFiles = ReadonlyMap<string, string | Buffer>;

async function matches(path: string, files: GeneratedFiles): Promise<boolean> {
  const found = new Set<string>();
  async function walk(folder: string, prefix: string): Promise<boolean> {
    for (const entry of await readdir(folder, {withFileTypes: true})) {
      const filename = join(folder, entry.name);
      const key = prefix + entry.name;
      if (entry.isDirectory()) {
        if (!await walk(filename, `${key}/`)) return false;
        continue;
      }
      const expected = files.get(key);
      if (!entry.isFile() || expected === undefined) return false;
      if (!(typeof expected === 'string' ? Buffer.from(expected) : expected).equals(await readFile(filename))) return false;
      found.add(key);
    }
    return true;
  }
  return await walk(path, '') && found.size === files.size;
}

export async function writeContent(input: string, output: string, generated: GeneratedFiles, check: boolean) {
  const source = await realpath(input);
  if (contains(input, output) || contains(output, input)) {
    throw new ContentError('output', output, 'las rutas de entrada y salida deben estar separadas');
  }
  const directory = await canonicalPath(dirname(output));
  const destination = join(directory, basename(output));
  if (contains(source, destination) || contains(destination, source)) {
    throw new ContentError('output', output, 'las rutas de entrada y salida deben estar separadas');
  }
  const files = new Map([...generated, [marker, signature]]);
  if (check) {
    if (await managedDirectory(destination) && await matches(destination, files)) return;
    throw new ContentError('output', output, 'la salida generada está ausente o desactualizada');
  }

  await mkdir(directory, {recursive: true});
  const lock = `${destination}.lock`;
  try {
    await mkdir(lock);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'EEXIST') throw error;
    throw new ContentError('output', output, 'hay otra generación en curso para esta salida');
  }

  let preserveBackup = false;
  try {
    const hasPrevious = await managedDirectory(destination);
    if (hasPrevious && await matches(destination, files)) return;

    const staging = await mkdtemp(join(lock, 'staging-'));
    for (const [name, text] of files) {
      const file = join(staging, name);
      await mkdir(dirname(file), {recursive: true});
      await writeFile(file, text);
    }
    const backup = join(lock, 'previous');
    if (hasPrevious) await rename(destination, backup);
    try {
      await rename(staging, destination);
    } catch (error) {
      if (hasPrevious) {
        try {
          await rename(backup, destination);
        } catch {
          preserveBackup = true;
          throw new ContentError('output', output, `no se pudo restaurar la salida anterior, conservada en ${backup}`);
        }
      }
      throw error;
    }
  } finally {
    if (!preserveBackup) await rm(lock, {recursive: true, force: true});
  }
}
