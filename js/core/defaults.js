export const STATE_VERSION = 2;

export const GRADIENTS = {
  midnight: 'radial-gradient(60% 55% at 18% 12%, #27427a 0%, transparent 65%), radial-gradient(55% 60% at 88% 92%, #5b2a70 0%, transparent 65%), #0a0e1a',
  aurora:   'radial-gradient(55% 50% at 20% 20%, #0f766e 0%, transparent 65%), radial-gradient(50% 55% at 85% 30%, #4338ca 0%, transparent 65%), radial-gradient(60% 50% at 50% 100%, #134e4a 0%, transparent 70%), #06121a',
  sunset:   'radial-gradient(60% 55% at 80% 15%, #f97316 0%, transparent 60%), radial-gradient(60% 60% at 15% 85%, #9d174d 0%, transparent 65%), #1a0b1f',
  ocean:    'radial-gradient(70% 60% at 50% 0%, #0ea5e9 0%, transparent 60%), radial-gradient(60% 50% at 0% 100%, #1e3a8a 0%, transparent 65%), #04101f',
  forest:   'radial-gradient(60% 60% at 25% 15%, #3f6212 0%, transparent 65%), radial-gradient(60% 55% at 90% 90%, #064e3b 0%, transparent 65%), #07120b',
};

export function makeComponent(type, id, over = {}) {
  return { id, type, visible: true, locked: false, z: 1,
    layout: { x: 50, y: 50, anchor: 'center', ...(over.layout || {}) },
    style: { ...(over.style || {}) }, props: { ...(over.props || {}) } };
}

export const DEFAULT_STATE = {
  version: STATE_VERSION,
  background: { type: 'gradient', gradient: 'midnight', color: '#0b0f1a', url: '', fileId: null, fileName: '', blur: 0, dim: 20, brightness: 100 },
  components: [
    makeComponent('clock',  'clock-1',  { layout: { x: 50, y: 34 }, props: { hour24: true, seconds: false, size: 128, weight: 200, color: '#ffffff' } }),
    makeComponent('date',   'date-1',   { layout: { x: 50, y: 49 }, props: { size: 22, color: '#ffffffdd' } }),
    makeComponent('search', 'search-1', { layout: { x: 50, y: 60 }, props: {
      engine: 'google', customUrl: '', placeholder: 'Search Google or type a URL', showLogo: true,
      width: 640, height: 56, radius: 999, bgColor: '#ffffff', bgOpacity: 14, textColor: '#ffffff', blur: 18, glow: '#8ab4f8' } }),
  ],
};
