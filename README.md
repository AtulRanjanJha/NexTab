# Ultimate Custom New Tab — Stage 2

## Install
1. Open `chrome://extensions`, turn on **Developer mode**.
2. **Load unpacked** and pick the folder that has `manifest.json` directly inside.
3. After editing files, click the reload icon on the extension card.

## What's new in Stage 2
- Google-style glass search bar with the multicolour G (engines: Google, Bing, DuckDuckGo, Brave, custom `%s` URL).
- Wallpapers: gradient presets, solid colour, image or video (from your computer or a URL), with dim, brightness and blur.
- Settings panel: gear icon (top right) or **Ctrl+,**. Esc closes it. Tabs: Background, Search, Clock, Layout.
- Press **/** to focus the search bar. Chrome keeps focus in the address bar on new tabs, so click the bar or press Tab.

## Notes
- Permission: `storage` only. Wallpaper files are saved in the page's IndexedDB, so they work offline.
- The "Customize Chrome" button and extension-name link at the bottom of the page are drawn by Chrome and can't be removed by an extension.
- Settings are stored in `chrome.storage.local` under `ncx_state`; new defaults are merged in on update.

## Roadmap
3 wallpaper extras (rotation, Unsplash) · 4 component settings/add/remove · 5 drag, resize, snap, undo/redo · 6 shortcuts and widgets · 7 themes, import/export · 8 testing and fixes.
