import {createRequire} from 'node:module';
import {ContentError} from '../../src/domain/content/schema.mts';

const {load, JSON_SCHEMA} = createRequire(import.meta.url)('js-yaml') as {
  load(source: string, options: {schema: unknown; maxDepth: number}): unknown;
  JSON_SCHEMA: unknown;
};

export function frontmatter(input: string, location: string) {
  const match = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(input);
  if (!match) throw new ContentError('frontmatter', location, 'se requiere frontmatter delimitado por ---');
  try {
    const metadata = load(match[1], {schema: JSON_SCHEMA, maxDepth: 12});
    if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) {
      throw new Error('se requiere un mapa YAML');
    }
    // YAML anchors share objects by reference. Reject them before schema validation.
    const objects = new WeakSet<object>();
    function check(value: unknown) {
      if (value === null || typeof value !== 'object') return;
      if (objects.has(value)) throw new Error('las referencias YAML compartidas no se admiten');
      objects.add(value);
      Object.values(value).forEach(check);
    }
    check(metadata);
    return {metadata, body: input.slice(match[0].length)};
  } catch (error) {
    throw new ContentError('frontmatter', location, error instanceof Error ? error.message : String(error));
  }
}
