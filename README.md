# NexTab
### A Personalized Browser Workspace

NexTab is a customizable Chrome New Tab extension built using **JavaScript, HTML, and CSS**, designed to transform the default browser tab into a personalized browsing workspace.

It combines a configurable search interface, dynamic wallpapers, customizable clock and date components, and persistent settings within a minimal, premium interface.

The project uses Chrome Extension Manifest V3, native browser APIs, and a modular JavaScript architecture to manage UI components, configuration state, and local media storage.

---

## Preview

<!-- Replace these placeholders with actual screenshots -->

<p align="center">
  <img src="screenshots/home.png" alt="NexTab Main Interface" width="100%">
</p>

<p align="center">
  <em>Main New Tab interface with customizable search and background</em>
</p>

<p align="center">
  <img src="screenshots/settings.png" alt="NexTab Settings Interface" width="85%">
</p>

<p align="center">
  <em>Premium dark settings interface</em>
</p>

<p align="center">
  <img src="screenshots/background.png" alt="NexTab Background Customization" width="85%">
</p>

<p align="center">
  <em>Wallpaper and appearance customization</em>
</p>

---

## Features

### 1. Custom Search Interface
- Google-inspired search bar with a multicolour Google logo.
- Configurable search engine selection.
- Built-in support for Google, Bing, DuckDuckGo, and Brave.
- Custom search URL templates using `%s` as the query placeholder.
- Automatic handling of URLs and domain inputs.
- Adjustable search bar dimensions, opacity, blur, colours, and border radius.

### 2. Dynamic Background System

Customize the New Tab background using multiple sources:

| Background Type | Implementation |
|---|---|
| Gradient | Built-in gradient presets |
| Solid Colour | Custom colour selection |
| Image | Local image upload or remote URL |
| Video | Local video upload or remote URL |

Additional visual controls:
- Background brightness.
- Background dimming.
- Blur intensity.

Local image and video files are stored in IndexedDB, allowing previously uploaded wallpapers to remain available offline.

### 3. Clock & Date Customization

**Clock**
- 12-hour and 24-hour formats.
- Optional seconds display.
- Adjustable font size and weight.
- Custom text colour.
- Visibility controls.

**Date**
- Show or hide the date component.
- Adjustable font size.
- Custom text colour.
- Automatically updated date display.

### 4. Layout Configuration
- Independently adjust the horizontal and vertical positions of interface components.
- Position components using viewport-relative percentages.
- Automatically constrain component positions within the visible viewport.
- Reset all configuration settings to their defaults.

### 5. Settings Interface
A centralized settings panel provides four configuration categories:

- **Background:** Manage wallpapers and visual adjustments.
- **Search:** Configure search engines and search bar appearance.
- **Clock:** Customize clock and date components.
- **Layout:** Adjust component positioning and reset settings.

The interface uses a compact dark graphite design with translucent surfaces, subtle borders, consistent typography, and responsive layouts.

### 6. Persistent Configuration
- Settings are persisted using `chrome.storage.local`.
- Configuration is maintained under the `ncx_state` key.
- Default values are merged with existing configurations during initialization.
- Component configurations are maintained using unique component IDs.
- IndexedDB handles local wallpaper file persistence.

---
## Preview

<p align="center">
  <img src="screenshots/image.png" alt="NexTab Main Interface" width="100%">
</p>
<p align="center">
  <em>Main New Tab interface with customizable search and background</em>
</p>

<p align="center">
  <img src="screenshots/image1.png" alt="NexTab Settings Interface" width="85%">
</p>
<p align="center">
  <em>Premium dark settings interface</em>
</p>

<p align="center">
  <img src="screenshots/image2.png" alt="NexTab Background Customization" width="85%">
</p>
<p align="center">
  <em>Wallpaper and appearance customization</em>
</p>

## Technical Architecture

NexTab follows a modular JavaScript architecture that separates component rendering, UI management, configuration state, and storage operations.

### Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | New Tab document structure |
| CSS3 | Interface styling and responsive layouts |
| JavaScript (ES Modules) | Application logic and component management |
| Chrome Extension API | New Tab override and local storage |
| IndexedDB | Local image and video persistence |
| Manifest V3 | Chrome extension configuration |

### Project Structure

```text
NexTab/
│
├── manifest.json
├── newtab.html
├── README.md
│
├── css/
│   ├── base.css
│   ├── components.css
│   └── settings.css
│
├── js/
│   ├── newtab.js
│   │
│   ├── components/
│   │   ├── index.js
│   │   ├── search.js
│   │   ├── clock.js
│   │   └── date.js
│   │
│   ├── core/
│   │   ├── defaults.js
│   │   ├── registry.js
│   │   ├── store.js
│   │   ├── storage.js
│   │   ├── idb.js
│   │   └── theme.js
│   │
│   ├── search/
│   │   └── engines.js
│   │
│   └── ui/
│       ├── settings.js
│       ├── stage.js
│       └── toast.js
│
└── icons/
    ├── icon16.png
    ├── icon48.png
    └── icon128.png
```

### Core Modules

| Module | Responsibility |
|---|---|
| `newtab.js` | Application initialization and state subscriptions |
| `registry.js` | Component registration and lookup |
| `defaults.js` | Default configuration and component definitions |
| `store.js` | Centralized state management and updates |
| `storage.js` | Persistent configuration using Chrome Storage API |
| `idb.js` | IndexedDB operations for wallpaper files |
| `theme.js` | Background rendering and visual adjustments |
| `stage.js` | Component rendering and viewport positioning |
| `settings.js` | Settings interface and configuration controls |
| `engines.js` | Search engine definitions and URL resolution |

### State Management

The application maintains a centralized configuration state.

- Default configuration is initialized from `defaults.js`.
- Existing settings are loaded during application startup.
- State updates are handled through `store.js`.
- Subscribers receive updates when configuration values change.
- Changes are persisted asynchronously with a debounced save operation.
- Existing component configurations are retained while newly introduced defaults are merged.

### Storage Implementation

NexTab separates application configuration from media storage.

**Chrome Storage API**

Uses `chrome.storage.local` to persist application settings under `ncx_state`.

**IndexedDB**

Uses a dedicated database named `ncx_files` with an object store named `files` to store uploaded wallpaper files as Blobs.

This separation avoids storing larger media files inside the configuration object.

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `/` | Focus the search input |
| `Ctrl + ,` | Open or close settings |
| `Esc` | Close settings |

**Note:** Chrome may initially retain keyboard focus in the address bar when opening a new tab. Click the search field or press `Tab` to move focus to the extension.

---

## Installation

NexTab currently supports manual installation through Chrome Developer Mode.

1. Clone the repository:

```bash
git clone https://github.com/AtulRanjanJha/NexTab.git
```

2. Open Chrome:

```text
chrome://extensions
```

3. Enable **Developer mode**.
4. Click **Load unpacked**.
5. Select the NexTab directory containing `manifest.json`.
6. Open a new tab to access the extension.

### Development Workflow

Whenever you modify the source code:

1. Save your changes.
2. Navigate to `chrome://extensions`.
3. Locate NexTab.
4. Click the reload icon.
5. Open a new tab to verify the changes.

---

## Browser Permissions

NexTab currently requests only one Chrome extension permission:

| Permission | Purpose |
|---|---|
| `storage` | Persist extension configuration using Chrome Storage API |

IndexedDB is used through the browser's native API for local media storage.

---

## Development Roadmap

| Stage | Planned Implementation | Status |
|---|---|---|
| Stage 1 | Initial New Tab extension foundation | Previous stage |
| Stage 2 | Search configuration, dynamic wallpapers, settings interface and component customization | Current |
| Stage 3 | Wallpaper rotation and Unsplash integration | Planned |
| Stage 4 | Dynamic component management: add, remove and configure | Planned |
| Stage 5 | Drag-and-drop positioning, resizing, snapping and undo/redo | Planned |
| Stage 6 | Custom keyboard shortcuts and widgets | Planned |
| Stage 7 | Theme management and configuration import/export | Planned |
| Stage 8 | Testing, performance optimization and bug fixes | Planned |

---

## Known Limitations

- Chrome's native Customize Chrome button and extension-name link are controlled by Chrome and cannot be removed by the extension.
- Chrome may initially retain focus in the address bar on a new tab.
- Remote wallpapers require an active network connection.
- Drag-and-drop positioning and dynamic component management are planned for future development stages.

---

## License

License information will be added when finalized.

---

<p align="center">
  <strong>NexTab</strong>
  <br>
  <em>Make every new tab your own.</em>
</p>
