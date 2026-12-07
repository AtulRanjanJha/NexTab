export const ENGINES = {
  google: { label: 'Google', url: 'https://www.google.com/search?q=%s' },
  bing: { label: 'Bing', url: 'https://www.bing.com/search?q=%s' },
  duckduckgo: { label: 'DuckDuckGo', url: 'https://duckduckgo.com/?q=%s' },
  brave: { label: 'Brave', url: 'https://search.brave.com/search?q=%s' },
  custom: { label: 'Custom URL', url: '' },
};
export function validTemplate(t) {
  try { const u = new URL(t); return /^https?:$/.test(u.protocol) && t.includes('%s'); } catch { return false; }
}
export function resolve(input, engine, customUrl) {
  const q = input.trim(); if (!q) return null;
  if (/^https?:\/\/\S+$/i.test(q)) return q;
  if (/^(localhost|(\d{1,3}\.){3}\d{1,3})(:\d+)?(\/\S*)?$/i.test(q)) return 'http://' + q;
  if (/^[^\s/]+\.[a-z]{2,}(:\d+)?(\/\S*)?$/i.test(q)) return 'https://' + q;
  const tpl = engine === 'custom' ? customUrl : (ENGINES[engine] || ENGINES.google).url;
  const use = engine === 'custom' && !validTemplate(tpl) ? ENGINES.google.url : tpl;
  return use.replace('%s', encodeURIComponent(q));
}
