// Purely local, ephemeral IndexedDB handoff so dropping a file on the homepage
// automatically loads it into the selected converter page with zero server involvement.

const DB_NAME = 'htmlbench-handoff';
const STORE_NAME = 'files';
const KEY = 'pending-file';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE_NAME)) {
        req.result.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function stashPendingFile(file: File): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(
        {
          name: file.name,
          type: file.type,
          lastModified: file.lastModified,
          blob: file,
        },
        KEY,
      );
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Gracefully skip handoff if IndexedDB is blocked (e.g. strict private mode)
  }
}

export async function consumePendingFile(): Promise<File | null> {
  try {
    const db = await openDb();
    const record = await new Promise<{
      name: string;
      type: string;
      lastModified: number;
      blob: Blob;
    } | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(KEY);
      getReq.onsuccess = () => {
        const val = getReq.result || null;
        if (val) store.delete(KEY);
        resolve(val);
      };
      getReq.onerror = () => reject(getReq.error);
    });
    db.close();
    if (!record) return null;
    return new File([record.blob], record.name, {
      type: record.type,
      lastModified: record.lastModified,
    });
  } catch {
    return null;
  }
}
