import './components/index.js';
import * as store from './core/store.js';
import { applyBackground } from './core/theme.js';
import { renderStage } from './ui/stage.js';
import { toast } from './ui/toast.js';
import './ui/settings.js';

async function main() {
  const res = await store.init();
  if (!res.ok) toast('Saved settings could not be read. Using defaults.');
  const paint = (s, path) => {
    if (path === '*' || path.startsWith('background')) applyBackground(s.background);
    if (path === '*' || path.startsWith('components')) renderStage(s);
  };
  paint(store.get(), '*');
  store.subscribe(paint);
}
main();

// "/" focuses the search bar, as on many sites. Chrome keeps the address bar focused on new tabs; click the bar or press Tab.
addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); document.querySelector('.ncx-search input')?.focus(); }
});
