import * as store from '../core/store.js';
import { GRADIENTS } from '../core/defaults.js';
import { putFile, deleteFile } from '../core/idb.js';
import { ENGINES, validTemplate } from '../search/engines.js';
import { toast } from './toast.js';

const panel = document.getElementById('settings');
const gear = document.getElementById('gear');
let tab = 'background';

const idx = id => store.get().components.findIndex(c => c.id === id);
const P = (id, key) => `components.${idx(id)}.props.${key}`;
const L = (id, key) => `components.${idx(id)}.layout.${key}`;
const V = id => `components.${idx(id)}.visible`;

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) k.startsWith('on') ? n.addEventListener(k.slice(2), v) : n.setAttribute(k, v);
  n.append(...kids.filter(k => k != null)); return n;
}
const row = (label, ctl, id) => el('div', { class: 's-row' }, el('label', id ? { for: id } : {}, label), el('div', { class: 'ctl' }, ...[].concat(ctl)));
const group = t => el('div', { class: 's-group' }, t);
const note = t => el('p', { class: 's-note' }, t);
let uid = 0;

function range(label, path, min, max, step = 1, unit = '') {
  const id = 'f' + ++uid, v = el('span', { class: 'val' }, store.getPath(path) + unit);
  const i = el('input', { type: 'range', id, min, max, step, value: store.getPath(path) });
  i.addEventListener('input', () => { v.textContent = i.value + unit; store.setPath(path, +i.value); });
  return row(label, [i, v], id);
}
function color(label, path) {
  const id = 'f' + ++uid, raw = store.getPath(path) || '#ffffff';
  const i = el('input', { type: 'color', id, value: raw.slice(0, 7) });
  i.addEventListener('input', () => store.setPath(path, i.value));
  return row(label, i, id);
}
function toggle(label, path) {
  const id = 'f' + ++uid, i = el('input', { type: 'checkbox', id }); i.checked = !!store.getPath(path);
  i.addEventListener('change', () => store.setPath(path, i.checked));
  return row(label, el('span', { class: 'switch' }, i, el('span')), id);
}
function select(label, path, opts) {
  const id = 'f' + ++uid, s = el('select', { id }, ...opts.map(([v, t]) => el('option', { value: v }, t)));
  s.value = store.getPath(path);
  s.addEventListener('change', () => { store.setPath(path, s.value); if (path.includes('engine') || path.endsWith('type')) build(); });
  return row(label, s, id);
}
function text(label, path, ph = '', type = 'text') {
  const id = 'f' + ++uid, i = el('input', { type, id, value: store.getPath(path) || '', placeholder: ph });
  i.addEventListener('change', () => store.setPath(path, i.value.trim()));
  return row(label, i, id);
}

// ---- tabs ----
function backgroundTab() {
  const bg = store.get().background, f = [];
  f.push(select('Type', 'background.type', [['gradient', 'Gradient'], ['solid', 'Solid color'], ['image', 'Image'], ['video', 'Video']]));
  if (bg.type === 'gradient') {
    f.push(el('div', { class: 'swatches' }, ...Object.entries(GRADIENTS).map(([k, g]) => {
      const b = el('button', { class: 'swatch', type: 'button', 'aria-label': k, title: k, 'aria-pressed': String(bg.gradient === k) });
      b.style.background = g; b.addEventListener('click', () => { store.setPath('background.gradient', k); build(); }); return b; })));
  }
  if (bg.type === 'solid') f.push(color('Color', 'background.color'));
  if (bg.type === 'image' || bg.type === 'video') {
    const accept = bg.type === 'video' ? 'video/mp4,video/webm' : 'image/*';
    const file = el('input', { type: 'file', accept, hidden: '' });
    file.addEventListener('change', async () => {
      const fl = file.files[0]; if (!fl) return;
      try {
        const old = store.get().background.fileId; const id = 'bg-' + Date.now();
        await putFile(id, fl); if (old) deleteFile(old).catch(() => {});
        store.setPath('background.fileId', id, { silent: true }); store.setPath('background.fileName', fl.name, { silent: true }); store.setPath('background.url', '');
        build();
      } catch (e) { console.error(e); toast('Could not save that file. It may be too large for browser storage.'); }
    });
    f.push(row('From your computer', el('button', { class: 's-btn', type: 'button', onclick: () => file.click() }, bg.fileName ? 'Replace file' : 'Choose file'), null), file);
    if (bg.fileName) f.push(note('Using: ' + bg.fileName));
    f.push(text('Or paste a URL', 'background.url', 'https://…', 'url'));
    f.push(note(bg.type === 'video' ? 'Videos play muted and on loop. MP4 (H.264) or WebM work best. Remote URLs need internet.' : 'Files you choose are stored on this device and work offline.'));
    const i = f.at(-2); i.addEventListener?.('change', () => { if (i.querySelector('input')?.value) { store.setPath('background.fileId', null, { silent: true }); store.setPath('background.fileName', ''); } });
  }
  f.push(group('Adjust'), range('Dim', 'background.dim', 0, 80, 1, '%'), range('Brightness', 'background.brightness', 40, 140, 1, '%'), range('Blur', 'background.blur', 0, 30, 1, 'px'));
  return f;
}
function searchTab() {
  const id = 'search-1', p = store.get().components[idx(id)].props, f = [];
  f.push(select('Engine', P(id, 'engine'), Object.entries(ENGINES).map(([k, v]) => [k, v.label])));
  if (p.engine === 'custom') {
    const i = text('URL template', P(id, 'customUrl'), 'https://site.com/?q=%s', 'url');
    i.querySelector('input').addEventListener('change', e => { if (e.target.value && !validTemplate(e.target.value)) toast('Use a full https:// URL that contains %s where the query goes.'); });
    f.push(i);
  }
  f.push(text('Placeholder', P(id, 'placeholder')), toggle('Show logo', P(id, 'showLogo')), group('Size and shape'),
    range('Width', P(id, 'width'), 280, 1000, 10, 'px'), range('Height', P(id, 'height'), 40, 90, 1, 'px'), range('Roundness', P(id, 'radius'), 0, 999, 1, 'px'),
    group('Colors and glass'), color('Background', P(id, 'bgColor')), range('Opacity', P(id, 'bgOpacity'), 0, 100, 1, '%'), range('Blur', P(id, 'blur'), 0, 40, 1, 'px'),
    color('Text', P(id, 'textColor')), color('Focus glow', P(id, 'glow')));
  return f;
}
function clockTab() {
  const f = [toggle('Show clock', V('clock-1')), toggle('24-hour', P('clock-1', 'hour24')), toggle('Show seconds', P('clock-1', 'seconds')),
    range('Size', P('clock-1', 'size'), 40, 260, 2, 'px'), range('Weight', P('clock-1', 'weight'), 100, 700, 100), color('Color', P('clock-1', 'color')),
    group('Date'), toggle('Show date', V('date-1')), range('Size', P('date-1', 'size'), 12, 48, 1, 'px'), color('Color', P('date-1', 'color'))];
  return f;
}
function layoutTab() {
  const f = [note('Each item is placed by its center, as a percentage of the screen. Drag and drop arrives in a later stage.')];
  for (const [id, name] of [['clock-1', 'Clock'], ['date-1', 'Date'], ['search-1', 'Search bar']])
    f.push(group(name), range('Horizontal', L(id, 'x'), 0, 100, 1, '%'), range('Vertical', L(id, 'y'), 0, 100, 1, '%'));
  f.push(group('Reset'), el('div', { class: 's-btns' }, el('button', { class: 's-btn danger', type: 'button', onclick: () => { if (confirm('Reset every setting to defaults?')) { store.reset(); build(); toast('Settings reset.'); } } }, 'Reset all settings')));
  return f;
}
const TABS = { background: ['Background', backgroundTab], search: ['Search', searchTab], clock: ['Clock', clockTab], layout: ['Layout', layoutTab] };

function build() {
  const body = el('div', { class: 's-body' }, ...TABS[tab][1]());
  const tabs = el('div', { class: 's-tabs', role: 'tablist' }, ...Object.entries(TABS).map(([k, [t]]) =>
    el('button', { class: 's-tab', role: 'tab', type: 'button', 'aria-selected': String(k === tab), onclick: () => { tab = k; build(); } }, t)));
  const head = el('div', { class: 's-head' }, el('h2', {}, 'Settings'), el('button', { class: 's-close', type: 'button', 'aria-label': 'Close settings', onclick: close }, '×'));
  panel.replaceChildren(head, tabs, body);
}
export function open() { build(); panel.classList.add('open'); panel.setAttribute('aria-hidden', 'false'); panel.querySelector('.s-tab[aria-selected="true"]')?.focus(); }
export function close() { panel.classList.remove('open'); panel.setAttribute('aria-hidden', 'true'); gear.focus(); }
export const isOpen = () => panel.classList.contains('open');

gear.addEventListener('click', () => (isOpen() ? close() : open()));
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === ',') { e.preventDefault(); isOpen() ? close() : open(); }
  else if (e.key === 'Escape' && isOpen()) close();
});
