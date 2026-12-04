import { definePack } from './define.js';

const pack = definePack("rad-delivery", "RAD delivery and Exchange", "Usage", "workflow", ["build","release","deploy","exchange"], {
  "release-manifest": "M5 4h13v16H5zm3 4h6m-6 4h7m-7 4h4m2-1 2 2 4-4",
  "deployment-diff": "M3 5h8v14H3zm10 0h8v14h-8zm-8 5h4m6 0h4m-2-2v4m-12 3h4m6 0h4",
  "deployment-preflight": "M4 19h16m-14-4h12l-6-12zm4-4 2 2 3-4m-9 9v2m12-2v2",
  "deployment-promotion": "M3 17h7v4H3zm6-7h7v4H9zm6-7h6v4h-6zm-8 9v-4h5m-2-2 2 2-2 2",
  "deployment-rollback": "M3 7h15v12H3zm0 4h15m-7 4a4 4 0 1 0 4-4m-7 0v4h4",
  "artifact-attestation": "M4 7l8-4 8 4-8 4zm0 0v10l8 4 8-4v-3m-8-3v10m2-6 2 2 5-5",
  "runtime-binding": "M3 5h7v6H3zm11 8h7v6h-7zM6 11v5h8m-3-3 3 3-3 3m4-14h4m-4 3h4",
  "partial-swap-preview": "M3 4h18v16H3zm0 5h18m-13 1v8m4-6h6m0 0-2-2m2 2-2 2m2 2h-6m0 0 2-2m-2 2 2 2",
  "migration-dry-run": "M3 5a4 2 0 1 0 8 0 4 2 0 0 0-8 0Zm0 0v8a4 2 0 1 0 8 0v-8m3 6h6m-2-2 2 2-2 2m-4 4h6m-6 3h6",
  "exchange-discovery": "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm11 2a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Zm4.5 2 2 2",
  "exchange-install": "M4 6l8-4 8 4-8 4zm0 0v5m16-5v5m-8-1v8m-3-3 3 3 3-3M4 15v5h16v-5",
  "exchange-capability-binding": "M4 5h7v6H4zm9 8h7v6h-7zM8 11v5h5m3-11h4m-2-2v4",
  "exchange-revocation": "M4 7l8-4 8 4-8 4zm0 0v10l8 4m0-10v10m3-7 6 6m0-6-6 6",
  "exchange-certification": "M4 5h10v12H4zm0 4h10m-6 4h3m6-2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-2 5-1 5 3-2 3 2-1-5",
  "app-workspace": "M3 4h18v16H3zm0 5h18m-13 2v6m3-5h6m-6 3h6",
  "app-origin": "M4 4h16v16H4zm4 4h3v3H8zm5 5h3v3h-3zm0-5h3m-3 1 3-1-1 3",
  "app-configuration": "M3 4h18v16H3zm0 5h18m-15 4h6m2 0h4m-9-2v4m4 0v3m-7-2h6m2 0h4",
  "app-profile": "M4 4h16v16H4zm0 5h16m-11 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 5c2-2 4-2 6 0m1-6h3m-3 3h3",
  "deployment-window": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-8 7h8m-4-2v6",
  "deployment-verification": "M4 19h16m-14-4h12L12 4zm3-4 2 2 4-4",
  "artifact-signing": "M4 7l8-4 8 4-8 4zm0 0v9l8 5m0-10v10m0-3 6-6 3 3-6 6h-3z",
  "artifact-registry": "M4 4h16v16H4zm3 3h4v4H7zm6 0h4v4h-4zm-6 6h4v4H7zm6 0h4v4h-4z",
  "migration-checkpoint": "M4 7a5 2 0 1 0 10 0 5 2 0 0 0-10 0Zm0 0v10c0 3 10 3 10 0V7m2 10 2 2 3-5",
  "exchange-update-review": "M4 7l8-4 8 4-8 4zm0 0v9l8 5m0-10v10m2-7a4 4 0 1 1 2 5m-2-8v3h3",
}, {
  'app-template-install': 'layout/down',
  'runtime-ownership': 'terminal/key',
  'rehydrate-scope': 'window/focus',
  'partial-swap-rollback': 'layout/back',
  'database-seed': 'db/leaf',
  'release-freeze': 'box/snow',
  'release-approval': 'box/check',
  'evidence-bundle': 'folder/shield',
  'smoke-check': 'terminal/check',
});

export const { icons } = pack;
export default pack;
