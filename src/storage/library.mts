import {applyLibraryChange, libraryName, validateLibrary} from './library-data.mts';
import {createSnapshotStore} from './snapshot.mts';
import type {LibraryChange, LibraryEntry} from './library-data.mts';

export function createLibrary() {
  return createSnapshotStore<LibraryEntry[], LibraryChange>({
    name: libraryName,
    key: 'library',
    empty: [],
    decode: validateLibrary,
    encode: (entries) => ({version: 1, entries}),
    apply: applyLibraryChange,
  });
}
