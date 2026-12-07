import { registerComponent } from '../core/registry.js';
registerComponent('date', {
  label: 'Date',
  render(el, cfg) {
    const p = cfg.props;
    el.className = 'ncx-date';
    el.style.setProperty('--fs', p.size); el.style.setProperty('--color', p.color);
    const tick = () => { el.textContent = new Date().toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' }); };
    tick(); this._t = setInterval(tick, 60000);
  },
  destroy() { clearInterval(this._t); },
});
