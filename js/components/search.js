import { registerComponent } from '../core/registry.js';
import { hexToRgba } from '../core/theme.js';
import { ENGINES, resolve } from '../search/engines.js';

const GOOGLE_G = `<svg viewBox="0 0 48 48" width="22" height="22" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>`;
const MAG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>`;

registerComponent('search', {
  label: 'Search bar',
  render(el, cfg) {
    const p = cfg.props;
    el.className = 'ncx-search';
    el.style.setProperty('--w', p.width); el.style.setProperty('--h', p.height); el.style.setProperty('--r', p.radius);
    el.style.setProperty('--bg', hexToRgba(p.bgColor, p.bgOpacity / 100));
    el.style.setProperty('--border', hexToRgba(p.textColor, .18));
    el.style.setProperty('--text', p.textColor); el.style.setProperty('--blur', p.blur); el.style.setProperty('--glow', p.glow);
    const name = (ENGINES[p.engine] || ENGINES.google).label;
    el.innerHTML = `<form role="search" autocomplete="off">
      ${p.showLogo ? `<span class="logo">${p.engine === 'google' ? GOOGLE_G : MAG}</span>` : ''}
      <input type="text" name="q" aria-label="Search ${name}" spellcheck="false">
      <button class="go" type="submit" aria-label="Search">${MAG}</button></form>`;
    const input = el.querySelector('input'); input.placeholder = p.placeholder;
    el.querySelector('form').addEventListener('submit', e => {
      e.preventDefault();
      const url = resolve(input.value, p.engine, p.customUrl);
      if (url) window.location.assign(url);
    });
  },
});
