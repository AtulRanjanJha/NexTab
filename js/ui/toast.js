let t;
export function toast(msg, ms = 4000) {
  const el = document.getElementById('toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(t); t = setTimeout(() => { el.hidden = true; }, ms);
}
window.addEventListener('ncx:error', e => toast(e.detail));
