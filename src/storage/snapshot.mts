type Status = 'loading' | 'ready' | 'memory';
const storeName = 'snapshots';

interface SnapshotOptions<Data, Change> {
  name: string;
  key: string;
  empty: Data;
  decode: (value: unknown) => Data;
  encode: (data: Data) => unknown;
  apply: (data: Data, change: Change) => Data;
}

function openDatabase(name: string): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(name, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onblocked = () => reject(new Error('snapshot blocked'));
    request.onsuccess = () => {
      const database = request.result;
      database.onversionchange = () => database.close();
      resolve(database);
    };
  });
}

function transact<Data, Change>(database: IDBDatabase, options: SnapshotOptions<Data, Change>, change?: Change): Promise<Data> {
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, change === undefined ? 'readonly' : 'readwrite');
    const store = transaction.objectStore(storeName);
    const request = store.get(options.key);
    let data = options.empty;
    transaction.oncomplete = () => resolve(data);
    transaction.onabort = () => reject(transaction.error);
    transaction.onerror = () => reject(transaction.error);
    request.onsuccess = () => {
      try {
        data = request.result === undefined ? options.empty : options.decode(request.result);
        if (change !== undefined) {
          data = options.apply(data, change);
          store.put(options.encode(data), options.key);
        }
      } catch (error) {
        reject(error);
        transaction.abort();
      }
    };
  });
}

export function createSnapshotStore<Data, Change>(options: SnapshotOptions<Data, Change>) {
  const initial: {data: Data; status: Status} = {data: options.empty, status: 'loading'};
  let snapshot = initial;
  let database: Promise<IDBDatabase> | undefined;
  let queue = Promise.resolve();
  let channel: BroadcastChannel | undefined;
  let consumers = 0;
  const listeners = new Set<() => void>();

  function enqueue(change?: Change) {
    const operation = queue.then(async () => {
      if (snapshot.status !== 'memory') {
        try {
          database ??= openDatabase(options.name);
          const data = await transact(await database, options, change);
          snapshot = {data, status: 'ready'};
        } catch {
          snapshot = {data: snapshot.data, status: 'memory'};
        }
      }
      if (change !== undefined && snapshot.status === 'memory') snapshot = {...snapshot, data: options.apply(snapshot.data, change)};
      for (const listener of listeners) listener();
      if (change !== undefined && snapshot.status === 'ready') channel?.postMessage('updated');
    });
    queue = operation.catch(() => {});
    return operation;
  }

  const refresh = () => {void enqueue();};
  return {
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {listeners.delete(listener);};
    },
    getSnapshot: () => snapshot,
    getServerSnapshot: () => initial,
    change: (operation: Change) => enqueue(operation),
    start() {
      consumers++;
      if (consumers === 1) {
        try {
          channel = new BroadcastChannel(options.name);
          channel.onmessage = refresh;
        } catch { /* Refresh on focus when messaging is unavailable. */ }
        window.addEventListener('focus', refresh);
        refresh();
      }
      return () => {
        consumers--;
        if (consumers === 0) {
          window.removeEventListener('focus', refresh);
          channel?.close();
          channel = undefined;
        }
      };
    },
  };
}
