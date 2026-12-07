import { strokeIcon } from './packs/define.js';

// Opt-in variants of existing keys. Do not mutate the compatibility registry.
export const refinedArtwork = Object.freeze(Object.fromEntries(Object.entries({
  'presence-away': 'M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM2.5 19a4.5 4.5 0 0 1 9 0M13.5 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0Zm4-2v2l1.5 1',
  'presence-busy': 'M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM2.5 19a4.5 4.5 0 0 1 9 0M14 13h7',
  'presence-online': 'M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM2.5 19a4.5 4.5 0 0 1 9 0m2.5-6 2.5 2.5 4.5-5',
  'presence-offline': 'M4 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM2.5 19a4.5 4.5 0 0 1 9 0m3-9 6 6m0-6-6 6',
  'column-add': 'M4 5h6l1 1v12l-1 1H4l-1-1V6Zm2 0v14m8-7h7m-3.5-3.5v7',
  'column-delete': 'M4 5h6l1 1v12l-1 1H4l-1-1V6Zm2 0v14m8.5-10 6 6m0-6-6 6',
  'incident-alert': 'M5 19h14M7 19v-6a5 5 0 0 1 10 0v6M12 3v2m-8 3 1.5 1.5M20 8l-1.5 1.5M12 12v3',
  'package-open': 'M5 9l7-4 7 4-7 4-7-4Zm0 0-3-3 7-4 3 3m7 4 3-3-7-4-3 3M5 14v4l7 4 7-4v-4m-7-1v9',
  claims: 'M10 20H4V4h12v5M7 8h5m-5 4h2m7-1 5 2v2c0 3-2 5-5 6-3-1-5-3-5-6v-2Zm-2 5 1.5 1.5 2.5-3',
  shortcut: 'M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm2 5h.01M7 15h.01m6-6-3 4h3l-1 2 5-4h-4l1-2',
  plane: 'M12 3c1 0 2 1 2 2v5l7 4v2l-7-2v4l2 2v1l-4-1-4 1v-1l2-2v-4l-7 2v-2l7-4V5c0-1 1-2 2-2Z',
}).map(([name, path]) => {
  const { body } = strokeIcon(path);
  return [name, Object.freeze({ body, viewBox: '0 0 24 24' })];
})));

// Apply after indexing so aliases, ordering, filters and canonical count do not change.
export function withRefinedArtwork(entries) {
  return entries.map((entry) => !entry.pack && Object.hasOwn(refinedArtwork, entry.name)
    ? { ...entry, definition: refinedArtwork[entry.name], refined: true }
    : entry);
}
