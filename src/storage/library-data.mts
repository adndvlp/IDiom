import type {CardKey} from '../domain/content/types.mts';

export type LibrarySection = 'favorites' | 'recents';
export interface LibraryEntry {key: CardKey; favorite: boolean; visitedAt: number}
export type LibraryChange =
  | {kind: 'toggle'; key: CardKey}
  | {kind: 'visit'; key: CardKey; at: number}
  | {kind: 'reset'; section: LibrarySection}
  | {kind: 'import'; entries: LibraryEntry[]};

export const libraryName = 'idiom.library.v1';
const keyPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateLibrary(value: unknown): LibraryEntry[] {
  if (typeof value !== 'object' || value === null || !('version' in value) || value.version !== 1 ||
      !('entries' in value) || !Array.isArray(value.entries)) throw new Error('invalid library');
  const keys = new Set<string>();
  return value.entries.map((entry: unknown) => {
    if (typeof entry !== 'object' || entry === null || !('key' in entry) || typeof entry.key !== 'string' ||
        !keyPattern.test(entry.key) || keys.has(entry.key) || !('favorite' in entry) || typeof entry.favorite !== 'boolean' ||
        !('visitedAt' in entry) || typeof entry.visitedAt !== 'number' || !Number.isSafeInteger(entry.visitedAt) || entry.visitedAt < 0) {
      throw new Error('invalid library entry');
    }
    keys.add(entry.key);
    return {key: entry.key as CardKey, favorite: entry.favorite, visitedAt: entry.visitedAt};
  });
}

export function parseLibraryExport(text: string) {
  return validateLibrary(JSON.parse(text));
}

export function applyLibraryChange(entries: LibraryEntry[], change: LibraryChange): LibraryEntry[] {
  const byKey = new Map(entries.map((entry) => [entry.key, entry]));
  if (change.kind === 'reset') {
    for (const [key, entry] of byKey) {
      byKey.set(key, change.section === 'favorites' ? {...entry, favorite: false} : {...entry, visitedAt: 0});
    }
  } else if (change.kind === 'import') {
    for (const entry of change.entries) {
      const previous = byKey.get(entry.key);
      byKey.set(entry.key, {key: entry.key, favorite: entry.favorite || Boolean(previous?.favorite),
        visitedAt: Math.max(entry.visitedAt, previous?.visitedAt ?? 0)});
    }
  } else {
    const {key} = change;
    const previous = byKey.get(key) ?? {key, favorite: false, visitedAt: 0};
    byKey.set(key, change.kind === 'toggle' ? {...previous, favorite: !previous.favorite}
      : {...previous, visitedAt: Math.max(previous.visitedAt, change.at)});
  }
  return Array.from(byKey.values()).sort((a, b) => b.visitedAt - a.visitedAt || (a.key < b.key ? -1 : 1))
    .map((entry, index) => index < 30 ? entry : {...entry, visitedAt: 0})
    .filter(({favorite, visitedAt}) => favorite || visitedAt > 0);
}
