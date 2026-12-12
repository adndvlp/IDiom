import {applyLibraryChange, libraryName, validateLibrary} from './library-data.mts';
import type {LibraryChange, LibraryEntry} from './library-data.mts';

const storeName = 'snapshots';

function openLibrary(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(libraryName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('library blocked'));
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
  });
}

function transact(database: IDBDatabase, change?: LibraryChange): Promise<LibraryEntry[]> {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, change ? 'readwrite' : 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get('library');
    let entries: LibraryEntry[] = [];
    transaction.oncomplete = () => resolve(entries);
    transaction.onabort = () => reject(transaction.error);
    transaction.onerror = () => reject(transaction.error);
    request.onsuccess = () => {
      try {
        entries = request.result === undefined ? [] : validateLibrary(request.result);
        if (change) {
          entries = applyLibraryChange(entries, change);
          store.put({version: 1, entries}, 'library');
        }
      } catch (error) {
        reject(error);
        transaction.abort();
      }
    };
  });
}

type Snapshot = {entries: LibraryEntry[]; status: 'loading' | 'ready' | 'memory'};
const initial: Snapshot = {entries: [], status: 'loading'};

export function createLibrary() {
  let snapshot = initial;
  let database: Promise<IDBDatabase> | undefined;
  let queue = Promise.resolve();
  let channel: BroadcastChannel | undefined;
  const listeners = new Set<() => void>();

  function enqueue(change?: LibraryChange) {
    queue = queue.then(async () => {
      if (snapshot.status !== 'memory') {
        try {
          database ??= openLibrary();
          const entries = await transact(await database, change);
          snapshot = {entries, status: 'ready'};
        } catch {
          snapshot = {entries: snapshot.entries, status: 'memory'};
        }
      }
      if (change && snapshot.status === 'memory') snapshot = {...snapshot, entries: applyLibraryChange(snapshot.entries, change)};
      for (const listener of listeners) listener();
      if (change && snapshot.status === 'ready') channel?.postMessage('updated');
    });
    return queue;
  }

  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {listeners.delete(listener);};
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    change: (operation: LibraryChange) => enqueue(operation),
    start() {
      const refresh = () => {void enqueue();};
      try {
        channel = new BroadcastChannel(libraryName);
        channel.onmessage = refresh;
      } catch { /* Refresh on focus when messaging is unavailable. */ }
      window.addEventListener('focus', refresh);
      refresh();
      return () => {
        window.removeEventListener('focus', refresh);
        channel?.close();
        channel = undefined;
      };
    },
  };
}
