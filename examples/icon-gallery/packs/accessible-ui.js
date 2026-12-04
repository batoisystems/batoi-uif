import { definePack } from './define.js';

const pack = definePack("accessible-ui", "Accessibility and adaptable UI", "Usage", "core-ui", ["accessibility","A11y","preferences"], {
  "keyboard-only": "M3 6h18v12H3zm3 4h1m3 0h1m3 0h1m3 0h.1M6 14h2m2 0h8",
  "reading-order": "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6zM10 7h4m0 3-4 4m0 3h4",
  "skip-target": "M3 12h11m-4-4 4 4-4 4m6-11h5v14h-5",
  "focus-boundary": "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4m-8-13h8v8H8z",
  "focus-return": "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4m0-6H8m3-3-3 3 3 3",
  "focus-obscured": "M7 5H4v3m0 8v3h3m10 0h3v-3m0-8V5h-3M7 9h10v6H7zm-4 7L21 8",
  "forced-colors": "M4 4h16v16H4zm8 0v16m-6-9h4m-2-2v4m6 2h4",
  "contrast-check": "M4 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0Zm7-7v14m4-3 2 2 4-4",
  "zoom-reflow": "M3 5h18v14H3zm3 4h7m-7 3h4m-4 3h5m4-6h3v3m0-3-5 5",
  "captions-off": "M3 6h18v12H3zm5 4H6v4h3m4-4h-2v4h3m-9 6 14-16",
  "speech-rate": "M3 12h3l4-4v8l-4-4m7-3c2 1 2 5 0 6m3-7a4 4 0 0 1 4 4m-4 5h5m-2-2 2 2-2 2",
  "writing-direction": "M5 5h8m-4 0v7m4 0V5m-9 13h16m-4-3 4 3-4 3",
  "switch-control": "M4 8h16v8H4zm4 0a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm10 4h.1",
  "low-motion-preview": "M3 4h18v16H3zm5 5v6l5-3zm7 0h2m-2 3h2m-2 3h2",
  "sticky-focus": "M4 6h16v13H4zm0 4h16m-9 2h3v4h-3zm-2-9h6",
  "pointer-cancel": "M5 4l13 8-6 1-2 6zm12 13 4 4m0-4-4 4",
  "pointer-alternative": "M4 5h16v14H4zm3 4 7 4-4 1-1 3zm7 2h3m-1.5-1.5v3",
  "reduced-transparency": "M4 4h11v11H4zm7 7h9v9h-9zm-8 10L21 3",
  "text-spacing": "M4 4h16v16H4zm4 7 2-5 2 5m-3-1h2m3 0h3m-1-2 1 2-1 2m-8 4h8",
  "large-text": "M4 17l4-10 4 10m-7-3h6m2 3 3-7 3 7m-5-2h4",
  "braille-display": "M4 7h16v10H4zm3 3h.1m2 0h.1m-2 4h.1m2 0h.1m4-4h.1m2 0h.1m2 4h.1",
  "captions-live": "M3 5h18v14H3zm6 4H6v5h3m4-5h-2v5h3m3-5 2 3-2 3",
  "transcript-download": "M4 4h12v16H4zm3 4h6m-6 4h6m-6 4h4m7-5v8m-2-2 2 2 2-2",
  "eye-gaze": "M3 12s4-5 9-5 9 5 9 5-4 5-9 5-9-5-9-5Zm9-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4m4-6h4m0 0v4",
}, {
  'contrast-warning': 'eye/alert',
  'sign-language-video': 'film/hand',
  'dyslexia-spacing': 'letters/clamp',
  'easy-read': 'book/eye',
  'plain-language': 'letters/chat',
  'accessible-instructions': 'hand/book',
  'accessible-name': 'user/letters',
  'language-switch': 'globe/letters',
  'mirrored-direction': 'arrow/swap',
  'high-contrast-theme': 'palette/eye',
  'alternative-input': 'cursor/keyboard',
});

export const { icons } = pack;
export default pack;
