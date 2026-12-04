import { definePack } from './define.js';

const pack = definePack("design-media", "Design and media production", "Usage", "content", ["design","media","authoring"], {
  "component-slot": "M4 4h16v16H4zm4 4h3m2 0h3m0 0v3m0 2v3m0 0h-3m-2 0H8m0 0v-3m0-2V8",
  "component-detach": "M4 5h7v7H4zm10 8h6v6h-6zM11 8h3m2 0h4m0 0v3M4 15v4h7",
  "variant-property": "M4 5h16v14H4zm4 4h8m-8 6h8m-6-8v4m4 2v4",
  "design-token-reference": "M4 7h8l6 6-6 6-8-8zm4 3h.1m6-6 6 6m-4-6h4v4",
  "token-mode": "M3 5h18v14H3zm9 0v14m-5-7h2m-1-1v2m7-3 3 3-3 2",
  "baseline-grid": "M4 4h16v16H4zm0 8h16M4 16h16m-12-4 3-6 3 6m-5-2h4",
  "optical-alignment": "M3 12h18M12 3v18m-4-13h8v8H8zm-2-2h.1m12 12h.1",
  "responsive-constraint": "M4 4h16v16H4zm4 4h8v8H8zm-4 4h4m8 0h4m-8-8v4m0 8v4",
  "visual-diff": "M3 5h8v14H3zm10 0h8v14h-8zm-8 10 2-3 2 2m6 1 2-4 2 2",
  "vector-path-node": "M4 15c5-10 8 1 16-10m-2-1h3v3h-3zM3 14h3v3H3zm8-5h3v3h-3z",
  "bezier-control": "M4 17c3-12 13-12 16 0m-16 0V8m16 9V8M3 7h2v2H3zm16 0h2v2h-2z",
  "gradient-stop": "M3 6h18v12H3zm4 2v8m4-8v8m4-8v8m-7 4h8",
  "artboard-export": "M4 8V4h4m8 0h4v4m-16 8v4h4m8 0h4v-4m-11-1 6-6m-4 0h4v4",
}, {
  'component-instance': 'layers/plus',
  'swatch-comparison': 'palette/compare',
  'contrast-swatch': 'palette/target',
  'absolute-position': 'layout/pin',
  'auto-layout-wrap': 'layout/rotate',
  'intrinsic-size': 'ruler/focus',
  'prototype-branch': 'layout/branch',
  'template-lock': 'layout/lock',
  'mask-layer': 'layers/mask',
  'alpha-channel': 'layers/drop',
  'boolean-exclude': 'layers/minus',
  'layer-lock': 'layers/lock',
  'layer-isolate': 'layers/eye',
  'texture-tile': 'grid/brush',
  'asset-license': 'box/badge',
  'animation-marker': 'film/flag',
  'keyframe-easing': 'film/sliders',
  'audio-ducking': 'audio/down',
  'audio-waveform-trim': 'wave/crop',
  'multitrack-mixer': 'audio/sliders',
});

export const { icons } = pack;
export default pack;
