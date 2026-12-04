import { definePack } from './define.js';

const pack = definePack("press-editorial", "Press and editorial operations", "Usage", "content", ["CMS","Press","publishing"], {
  "collection-schema": "M3 4h18v15H3zm0 5h18m-12 0v10m6-10v10M6 6.5h.1m3 0h.1",
  "collection-item": "M4 5h16v14H4zm0 5h16m-11 0v9m5-6h3v3h-3z",
  "asset-rights": "M3 5h13v13H3zm1 10 4-4 3 3m1-6h.1m7 2 3 1v4c0 2-2 4-3 5-2-1-3-3-3-5v-4z",
  "asset-expiry": "M3 4h13v13H3zm1 10 4-4 4 4m-1-6h.1m4 10a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Zm3.5-2v2h1",
  "alternate-text-review": ["M3 5h18v14H3zm2 11 4-8 4 8m-6-3h4m4 1 2 2 3-4",["alt text review"]],
  "image-focal-point": "M3 4h18v16H3zm9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm0-2v4m0 4v4m-6-6h4m4 0h4",
  "image-safe-area": "M3 4h18v16H3zm4 6V8h2m6 0h2v2m0 4v2h-2m-6 0H7v-2M9 13l2-2 4 4",
  "embed-consent": "M8 5 3 10l5 5m8-10 5 5-5 5m-6 4 2 2 4-4m-3-12-2 8",
  "redirect-rule": "M3 4h10v7H3zm8 10h10v7H11zm-3-3v6h3m3-9h6m-2-2 2 2-2 2",
  "canonical-url": ["M5 8l3-3a3 3 0 0 1 5 4l-3 3m9 4-3 3a3 3 0 0 1-5-4l3-3M9 15l6-6m1-4 2 2 3-3",["canonical link"]],
  "theme-preview": "M3 4h18v16H3zm0 5h18m-15 8c3-6 9-6 12 0m-7-2a1 1 0 1 0 2 0 1 1 0 0 0-2 0",
  "theme-diff": "M3 5h8v14H3zm10 0h8v14h-8zM3 9h8m2 0h8m-16 5h4m6 0h4m-2-2v4",
  "revision-request": "M5 3h13v17H5zm3 4h7m-7 4h6m-5 5h7m-5-2-2 2 2 2",
  "slug-conflict": "M7 6l-3 6 3 6m10-12 3 6-3 6m-6-10h2m-1 0v5m0 3h.1",
  "publication-window": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-7 6h6m-6 5h6m-5-5c0 2 4 3 4 5m0-5c0 2-4 3-4 5",
  "content-retirement": "M3 5h18v5H3zm2 5v10h14V10m-7 1v5m-2-2 2 2 2-2",
  "asset-rendition": "M4 4h13v13H4zm3 10 4-4 4 4m-6-6h.1m8 0h3v12H8v-3",
  "media-transcode": "M4 5h10v14H4zm3 4v6l5-3zm9 2h4m-2-2 2 2-2 2m2 3h-4",
  "domain-mapping": "M4 5h7v6H4zm9 8h7v6h-7zM7 11v5h6m3-9a2 2 0 1 0 4 0 2 2 0 0 0-4 0",
  "robots-policy": "M4 5h16v14H4zm6 4h4v5h-4zm2-2v2m-5 2h3m4 0h3m-3 5 2 2 4-4",
  "static-export": "M4 4h13v14H4zm0 4h13m-10 4h5m4 1v7m-3-3 3 3 3-3",
  "template-region": "M4 4h16v16H4zm0 5h16m-11 0v11m3-8h5v5h-5z",
  "reusable-section": "M4 4h16v16H4zm0 5h16m-11 6a3 3 0 1 0 3-3m-3-2v3h3",
  "editor-lock": "M4 4h12v16H4zm3 4h6m-6 4h3m3 2h7v6h-7zm1-1v-2a2.5 2.5 0 0 1 5 0v2",
  "content-localization": "M3 5h18v14H3zm6 0v14m-4-7h6m3 3 2-6 2 6m-3-2h2",
  "content-freeze": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-6 7 4 4m0-4-4 4",
}, {
  'sitemap-ping': 'globe/bell',
  'theme-release': 'palette/up',
  'editor-restore': 'pencil/back',
  'revision-merge': 'page/merge',
  'translation-memory': 'letters/disk',
  'legal-disclaimer': 'page/alert',
  'sponsored-disclosure': 'page/money',
  'newsroom-pitch': 'mail/sparkle',
});

export const { icons } = pack;
export default pack;
