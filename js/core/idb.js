// Wallpaper files (images/videos) are too big for chrome.storage, so they live in IndexedDB.
const DB = 'ncx_files', STORE = 'files';
function open() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function run(mode, fn) {
  const db = await open();
  return new Promise((res, rej) => {
    const tx = db.transaction(STORE, mode); const req = fn(tx.objectStore(STORE));
    tx.oncomplete = () => res(req.result); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
  });
}
export const putFile = (id, blob) => run('readwrite', s => s.put(blob, id));
export const getFile = id => run('readonly', s => s.get(id));
export const deleteFile = id => run('readwrite', s => s.delete(id));
