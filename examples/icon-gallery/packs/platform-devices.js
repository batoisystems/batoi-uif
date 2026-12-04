import { definePack } from './define.js';

const pack = definePack("platform-devices", "Mobile desktop and extensions", "Usage", "devices", ["mobile","PWA","desktop","browser extension","offline"], {
  "offline-conflict": "M4 15a4 4 0 0 1 3-7 5 5 0 0 1 9-1 4 4 0 0 1 3 7m-9-4v4m0 3h.1M3 20 21 3",
  "offline-write-blocked": "M4 17h13m-9-4 6-6 3 3-6 6H8zm-4 7L20 4",
  "sync-queue-retry": "M4 6h9m-9 4h6m-6 4h5m3-1a4 4 0 1 1 0 4m0-7v3h3",
  "connection-metered": "M4 17a8 8 0 1 1 16 0zm8-7v2m-4 1h1m6 0h1m-4 2 3-4",
  "storage-pressure": "M4 7a8 3 0 1 0 16 0 8 3 0 0 0-16 0Zm0 0v10c0 4 16 4 16 0V7m-8 5v3m0 2h.1",
  "device-handoff": "M3 5h7v14H3zm11 4h7v10h-7zm-6 3h8m-3-3 3 3-3 3",
  "bottom-sheet-detent": "M5 3h14v18H5zm0 10h14m-9 2h4m-5-6 3-3 3 3",
  "desktop-window-tile": "M3 4h18v16H3zm0 5h18m-10 0v11m0-6h10",
  "extension-popup": "M3 4h18v16H3zm0 5h18m-9 1h7v7h-7zm3 3h1",
  "extension-options": "M4 4h16v16H4zm4 4h8m-4-2v4m-4 3h8m-6-2v4m-2 3h8",
  "extension-side-panel": "M3 5h18v14H3zm11 0v14m2-9h3m-3 3h3",
  "extension-host-scope": "M3 4h18v16H3zm0 5h18m-14 4 2-2 2 2m-4 0 2 2 2-2m4-1h3m-3 3h3",
  "extension-service-worker": "M4 5h16v14H4zm4 5 3 2-3 2m6-4h3m-3 4h3m-5 5v2",
  "extension-content-script": "M3 5h18v14H3zm0 4h18m-12 2-3 3 3 3m6-6 3 3-3 3m-2-6-2 6",
  "notification-channel": "M4 6h9v12H4zM15 8a4 4 0 0 1 0 8M16 5a7 7 0 0 1 0 14M7 11h3m-3 3h3",
}, {
  'app-install-ready': 'window/down',
  'app-scope-warning': 'window/alert',
  'background-sync-paused': 'cloud/pause',
  'stale-cache': 'disk/clock',
  'cache-eviction': 'disk/cross',
  'touch-divider': 'touch/clamp',
  'drag-handle-vertical': 'cursor/dots',
  'mobile-reachability': 'mobile/hand',
  'external-display': 'screen/arrow',
  'desktop-window-snap': 'window/target',
  'window-pinned': 'window/pin',
  'keyboard-dock': 'keyboard/down',
  'background-job-indicator': 'gear/timer',
  'connection-portal': 'plug/gate',
  'extension-permission': 'window/key',
  'push-quiet-hours': 'bell/pause',
  'camera-permission': 'camera/key',
});

export const { icons } = pack;
export default pack;
