import { GRADIENTS } from './defaults.js';
import { getFile } from './idb.js';

export function hexToRgba(hex, alpha = 1) {
  let h = (hex || '#fff').replace('#', '');
  if (h.length === 3) h = [...h].map(c => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16); if (Number.isNaN(n)) return `rgba(255,255,255,${alpha})`;
  const a = h.length === 8 ? parseInt(h.slice(6), 16) / 255 : alpha;
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}

let bgKey = '', objectUrl = null;
const bgEl = () => document.getElementById('background');

export async function applyBackground(bg) {
  const root = document.documentElement.style;
  root.setProperty('--bg-blur', `${bg.blur}px`);
  root.setProperty('--bg-bright', bg.brightness / 100);
  root.setProperty('--bg-dim', bg.dim / 100);
  const key = [bg.type, bg.gradient, bg.color, bg.url, bg.fileId].join('|');
  if (key === bgKey) return; bgKey = key;
  const el = bgEl(); el.textContent = ''; el.style.background = '';
  if (objectUrl) { URL.revokeObjectURL(objectUrl); objectUrl = null; }
  try {
    if (bg.type === 'solid') { el.style.background = bg.color; return; }
    if (bg.type === 'image' || bg.type === 'video') {
      let src = bg.url;
      if (bg.fileId) { const blob = await getFile(bg.fileId); if (blob) src = objectUrl = URL.createObjectURL(blob); }
      if (src) {
        const m = document.createElement(bg.type === 'video' ? 'video' : 'img'); m.className = 'bg-media'; m.src = src;
        if (bg.type === 'video') Object.assign(m, { muted: true, loop: true, autoplay: true, playsInline: true });
        m.addEventListener('error', () => window.dispatchEvent(new CustomEvent('ncx:error', { detail: 'That wallpaper could not be loaded. Choose another file or URL.' })));
        el.append(m); if (bg.type === 'video') m.play().catch(() => {}); return;
      }
    }
  } catch (e) { console.error(e); window.dispatchEvent(new CustomEvent('ncx:error', { detail: 'Wallpaper failed to load.' })); }
  const g = document.createElement('div'); g.className = 'bg-gradient'; g.style.background = GRADIENTS[bg.gradient] || GRADIENTS.midnight; el.append(g);
}
