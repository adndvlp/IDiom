import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {extname, join} from 'node:path';
import {audioMimeTypes} from '../../src/domain/audio/assets.mts';

const alternativeTypes: Record<string, readonly string[]> = {
  '.js': ['text/javascript', 'application/javascript'],
  '.mjs': ['text/javascript', 'application/javascript'],
  '.wav': ['audio/wav', 'audio/x-wav', 'audio/wave', 'audio/vnd.wave'],
  '.m4a': ['audio/mp4', 'audio/x-m4a'],
  '.ogg': ['audio/ogg', 'application/ogg'],
  '.opus': ['audio/ogg', 'application/ogg', 'audio/opus'],
  '.webm': ['audio/webm', 'video/webm'],
};
const mimeTypes: Record<string, string> = {'.html': 'text/html', '.json': 'application/json', '.css': 'text/css'};

export async function verifyHostedArtifact(origin: string, directory: string, targets: ReadonlyMap<string, string>,
  missing: readonly string[], request: typeof fetch) {
  const expectedOrigin = new URL(origin).origin;
  async function get(path: string, status: number, types: readonly string[], expected?: Buffer) {
    const url = new URL(path, expectedOrigin);
    assert.equal(url.origin, expectedOrigin, `Destino externo: ${path}`);
    let response: Response;
    try {
      response = await request(url, {redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(10_000)});
    } catch (error) {
      throw new Error(`${path}: error al solicitar el recurso servido`, {cause: error});
    }
    try {
      assert.equal(response.status, status, `${path}: se esperaba HTTP ${status}, se recibió ${response.status}`);
      const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() ?? '';
      assert.ok(types.includes(type), `${path}: MIME ${type || 'ausente'}, se esperaba ${types.join(' o ')}`);
      if (expected) {
        const bytes = Buffer.from(await response.arrayBuffer());
        assert.ok(expected.equals(bytes), `${path}: la respuesta difiere del artefacto local`);
      }
    } finally {
      if (!response.bodyUsed) await response.body?.cancel();
    }
  }

  for (const [path, file] of targets) {
    const extension = extname(file);
    const type = mimeTypes[extension] ?? audioMimeTypes[extension.slice(1)];
    const types = alternativeTypes[extension] ?? (type ? [type] : undefined);
    assert.ok(types, `${path}: extensión sin MIME registrado`);
    await get(path, 200, types, await readFile(join(directory, file)));
  }
  for (const path of missing) await get(path, 404, ['text/html']);
  return targets.size + missing.length;
}
