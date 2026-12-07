import { DEFAULT_STATE, STATE_VERSION } from './defaults.js';
import { loadRaw, saveRaw } from './storage.js';

let state = structuredClone(DEFAULT_STATE);
const subs = new Set();
let timer = null;

// Saved values win; anything missing is filled from defaults. Components are matched by id.
function merge(def, saved) {
  if (Array.isArray(def)) return Array.isArray(saved) ? saved : def;
  if (def && typeof def === 'object') {
    const out = { ...def };
    if (saved && typeof saved === 'object') for (const k of Object.keys(saved)) out[k] = k in def ? merge(def[k], saved[k]) : saved[k];
    return out;
  }
  return saved === undefined ? def : saved;
}
function mergeComponents(defs, saved) {
  if (!Array.isArray(saved)) return defs;
  const out = saved.map(c => { const d = defs.find(x => x.id === c.id); return d ? merge(d, c) : c; });
  for (const d of defs) if (!out.some(c => c.id === d.id)) out.push(d);
  return out;
}

export async function init() {
  try {
    const saved = await loadRaw();
    if (saved) {
      const { components, ...rest } = saved;
      state = merge(DEFAULT_STATE, rest);
      state.components = mergeComponents(DEFAULT_STATE.components, components);
    }
    state.version = STATE_VERSION;
    return { ok: true };
  } catch (e) { console.error(e); return { ok: false, error: e }; }
}
export const get = () => state;
export const getPath = p => p.split('.').reduce((o, k) => (o == null ? o : o[k]), state);
export function setPath(path, value, { silent = false } = {}) {
  const keys = path.split('.'); let o = state;
  for (let i = 0; i < keys.length - 1; i++) o = o[keys[i]];
  o[keys.at(-1)] = value;
  if (!silent) emit(path);
  queueSave();
}
export function replace(next) { state = next; emit('*'); queueSave(); }
export function reset() { replace(structuredClone(DEFAULT_STATE)); }
export const subscribe = fn => (subs.add(fn), () => subs.delete(fn));
function emit(path) { subs.forEach(fn => fn(state, path)); }
function queueSave() {
  clearTimeout(timer);
  timer = setTimeout(() => saveRaw(state).catch(e => { console.error(e); window.dispatchEvent(new CustomEvent('ncx:error', { detail: 'Could not save settings.' })); }), 250);
}
