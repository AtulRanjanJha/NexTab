import { registerComponent } from '../core/registry.js';
registerComponent('clock', {
  label: 'Clock',
  render(el, cfg) {
    const p = cfg.props;
    el.className = 'ncx-clock';
    el.style.setProperty('--fs', p.size); el.style.setProperty('--fw', p.weight); el.style.setProperty('--color', p.color);
    const tick = () => {
      const d = new Date();
      const t = d.toLocaleTimeString([], { hour: p.hour24 ? '2-digit' : 'numeric', minute: '2-digit', hour12: !p.hour24 });
      el.textContent = t.replace(/\s?[AP]M$/i, m => m);
      if (p.seconds) { const s = document.createElement('span'); s.className = 'sec'; s.textContent = String(d.getSeconds()).padStart(2, '0'); el.append(s); }
    };
    tick(); this._t = setInterval(tick, p.seconds ? 1000 : 5000);
  },
  destroy() { clearInterval(this._t); },
});
