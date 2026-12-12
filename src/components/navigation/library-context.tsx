import {createContext, useContext, useEffect, useState, useSyncExternalStore} from 'react';
import type {ReactNode} from 'react';
import {createLibrary} from '../../storage/library.mts';

const LibraryContext = createContext<ReturnType<typeof createLibrary> | null>(null);

export function LibraryProvider({children}: {children: ReactNode}) {
  const [library] = useState(createLibrary);
  useEffect(() => library.start(), [library]);
  return <LibraryContext.Provider value={library}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const library = useContext(LibraryContext);
  if (!library) throw new Error('LibraryProvider missing');
  const {data: entries, status} = useSyncExternalStore(library.subscribe, library.getSnapshot, library.getServerSnapshot);
  return {entries, status, change: library.change};
}
