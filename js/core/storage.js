// Only file that touches persistent storage. Falls back to localStorage when opened outside Chrome (for testing).
const KEY = 'ncx_state';
const hasChrome = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local;
export async function loadRaw() {
  if (hasChrome) { const r = await chrome.storage.local.get(KEY); return r[KEY] ?? null; }
  const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null;
}
export async function saveRaw(state) {
  if (hasChrome) return chrome.storage.local.set({ [KEY]: state });
  localStorage.setItem(KEY, JSON.stringify(state));
}
