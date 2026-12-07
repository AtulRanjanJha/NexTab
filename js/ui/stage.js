import { getComponent } from '../core/registry.js';

const live = new Map(); // id -> { el, def }
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function renderStage(state) {
  const stage = document.getElementById('stage');
  for (const { el, def } of live.values()) { try { def.destroy?.(el); } catch {} el.remove(); }
  live.clear();
  for (const cfg of state.components) {
    const def = getComponent(cfg.type); if (!def) continue;
    const wrap = document.createElement('div'); wrap.className = 'ncx-comp'; wrap.dataset.id = cfg.id;
    wrap.hidden = !cfg.visible; wrap.style.zIndex = cfg.z;
    const inner = document.createElement('div'); wrap.append(inner);
    stage.append(wrap);
    const inst = Object.create(def);
    try { inst.render(inner, cfg); } catch (e) { console.error(cfg.id, e); }
    live.set(cfg.id, { el: inner, def: inst, wrap, cfg });
  }
  place();
}

// Positions are % of the viewport; clamp so a component never leaves the screen.
export function place() {
  const W = innerWidth, H = innerHeight;
  for (const { wrap, cfg } of live.values()) {
    wrap.style.transform = cfg.layout.anchor === 'center' ? 'translate(-50%,-50%)' : 'none';
    wrap.style.left = '0'; wrap.style.top = '0';
    const r = wrap.getBoundingClientRect();
    let x = cfg.layout.x / 100 * W, y = cfg.layout.y / 100 * H;
    const c = cfg.layout.anchor === 'center';
    const halfW = c ? r.width / 2 : 0, halfH = c ? r.height / 2 : 0;
    x = clamp(x, halfW, Math.max(halfW, W - (c ? halfW : r.width)));
    y = clamp(y, halfH, Math.max(halfH, H - (c ? halfH : r.height)));
    wrap.style.left = x + 'px'; wrap.style.top = y + 'px';
  }
}
addEventListener('resize', place);
