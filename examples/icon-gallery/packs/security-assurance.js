import { definePack } from './define.js';

const pack = definePack("security-assurance", "Security governance and assurance", "Usage", "admin-security", ["policy","compliance","security","governance"], {
  "policy-decision": "M4 4h15v16H4zm4 4h5m-5 4h3m1 3 2 2 4-5",
  "policy-exception": "M4 4h15v16H4zm4 4h6m-6 4h4m2 0v3m0 2h.1",
  "policy-drift": "M4 5h7v14H4zm8 4 7-2 2 10-7 2zm-6 0h3m-3 4h3",
  "policy-control-map": "M3 4h6v5H3zm12 0h6v5h-6zM3 16h6v5H3zm12 0h6v5h-6zM6 9v7m12-7v7M6 12h12",
  "evidence-expiry": "M4 3h12v10M4 3v18h10M7 7h6m-6 4h5m4 3a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Zm3.5-2v2l1 1",
  "evidence-gap": "M4 4h16v16H4zm3 4h10m-10 4h3m3 0h4m-10 4h10",
  "evidence-chain": "M4 3h11v11H4zm3 4h5m-5 4h3m4 5-3 3a2 2 0 0 0 3 3l3-3m0-4 3-3a2 2 0 0 1 3 3l-3 3m-5 1 4-4",
  "evidence-redacted": "M5 3h14v18H5zm3 5h8m-8 4h8v2H8zm0 6h6",
  "risk-acceptance": "M3 19h18L12 3zm7-5 2 2 5-5",
  "control-test": "M3 5h18v14H3zm4 8 2 2 4-5m3-1h2m-2 4h2m-2 4h2",
  "sbom-diff": ["M3 4h8v16H3zm10 0h8v16h-8zm-8 4h4m-4 4h4m-4 4h4m6-8h4m-2-2v4m-2 5h4",["software bill of materials diff"]],
  "security-gate-blocked": "M4 4h16v16H4zm5 0v16m6-16v16m-7-4 8 8m0-8-8 8",
  "remediation-due": "M5 4h14v16H5zm0 5h14M8 3v4m8-4v4m-5 5v3l2 1m-2 2h.1",
  "immutable-log": "M4 4h11v16H4zm3 5h5m-5 4h5m-5 4h3m4-4h7v6h-7zm1.5 0v-2a2 2 0 0 1 4 0v2",
  "risk-appetite": "M4 17a8 8 0 0 1 16 0zm8-7v3m-4 2h.1m8 0h.1m-4 0 3-4",
  "control-owner": "M4 4h16v16H4zm4 4h3v3H8zm7 1a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 7c1-3 4-3 5 0m-12-2h3",
  "threat-register": "M4 4h16v16H4zm3 4h8m-8 4h4m2 4 3-5 3 5z",
  "dependency-advisory": "M4 4h8v8H4zm8 8h8v8h-8zm0-4h4v4m-8 0v4h4m4-2v2m0 2h.1",
  "dependency-pin": "M4 5h6v6H4zm10 8h6v6h-6zM7 11v5h7m-2-8h6m-3 0v4m-2-6h4",
  "dependency-provenance": "M3 4h7v7H3zm11 9h7v7h-7zM7 11v5h7m0-8 2 2 4-5",
  "sbom-export": "M4 4h14v16H4zm3 4h8m-8 4h4m-4 4h4m6-5v8m-3-3 3 3 3-3",
  "access-certification": "M4 4h16v16H4zm3 7a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm4 0h3m-1 0v2m1 2 2 2 3-4",
  "key-revocation": "M3 9a4 4 0 1 0 8 0 4 4 0 0 0-8 0Zm8 0h10m-4 0v3m-3 4 5 5m0-5-5 5",
  "finding-deduplication": "M3 4h9v11H3zm9 6h4v9H7v-4m10 0h4m-2-2v4m-4 3h6",
}, {
  'policy-simulation': 'shield/play',
  'compensating-control': 'shield/merge',
  'inherent-risk': 'alert/target',
  'residual-risk': 'alert/downtrend',
  'security-gate-waiver': 'gate/flag',
  'privilege-escalation-review': 'key/up',
  'secret-rotation': 'key/rotate',
  'session-revocation': 'id/cross',
  'vendor-assurance': 'box/shield',
  'assurance-boundary': 'shield/focus',
  'compliance-pack': 'shield/box',
});

export const { icons } = pack;
export default pack;
