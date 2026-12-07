import { definePack } from './define.js';

const pack = definePack("identity-privacy", "Identity privacy and legal", "Usage", "admin-security", ["identity","privacy","governance","legal"], {
  "organization-verified": "M4 8l8-5 8 5v12H4zm4 2h3m-3 4h2m2 2 2 2 4-5",
  "identity-proofing": "M5 19H3V5h18v14h-3M7 10a2.25 2.25 0 1 0 4.5 0 2.25 2.25 0 0 0-4.5 0ZM6 17a3.25 3.25 0 0 1 6.5 0m1-3 2 2 3.5-4.5",
  "identity-link": "M3 6h8v12H3zm10 4h8v8h-8zM7 9h.1m-1 4h2m1 2h6m0-2h2",
  "identity-merge": "M4 5h5v5H4zm11 0h5v5h-5zm-6 10h6v5H9zM6 10v3h12v-3m-6 3v2",
  "group-entitlement": "M3 7.5a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0ZM3 17v-1a3 3 0 0 1 5-2.2m2-8a2.5 2.5 0 0 1 2 4.2m-2 6a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm6 0h5m-2 0v2",
  "delegated-administration": "M3 6h5v5H3Zm5 2.5h5m-2-2 2 2-2 2m5-6 5 2v5c0 3.5-2 6-5 7.5-3-1.5-5-4-5-7.5",
  "break-glass-access": "M4 6h16v13H4Zm4 0V4m8 2V4m-3 5-4 4h4l-2 4m-4-6-1-1m11 6h1",
  "consent-withdrawn": "M7 15V4h11v6m-8-2h5M4 20l16-8m-1 .5V20H7v-1.5",
  "consent-receipt": "M5 4h14v16l-3-2-2 2-2-2-2 2-2-2-3 2zm3 4h8m-7 6 2 2 4-4",
  "obligation-register": "M4 4h16v16H4zm0 5h16m-12 4h.1m0 3h.1m3-3h5m-5 3h4",
  "enrollment-passkey": "M3 8a4.5 4.5 0 1 0 9 0 4.5 4.5 0 0 0-9 0Zm9 0h9m-3.5 0v3m-5 6h7m-3.5-3.5v7",
  "hardware-key-recovery": "M3 8a4.5 4.5 0 1 0 9 0 4.5 4.5 0 0 0-9 0Zm9 0h9m-3.5 0v3m2 7h-8m3-3-3 3 3 3",
  "reauth-required": "M9 19H3V5h18v6M7 9h4m-4 4h2m4.5 1.5a4 4 0 1 1-.25 4m.25-7v3h3",
  "mfa-enforced": "M6 12h12v8H6Zm3 0V8a3 3 0 0 1 6 0v4m-5 4 1.5 1.5 2.5-3",
  "session-scope": "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4m-7-12h6v8H9Zm2.5 4h1",
  "data-subject-access": "M5.5 8a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM3 19v-1a5.5 5.5 0 0 1 5.5-5.5M11 15s2-3 5.5-3 5.5 3 5.5 3-2 3-5.5 3-5.5-3-5.5-3Zm5.5 0h.05",
}, {
  'guest-expiration': 'user/timer',
  'managed-account': 'user/gear',
  'ownership-transfer': 'user/swap',
  'credential-overlap': 'key/layers',
  'service-principal': 'terminal/user',
  'agent-identity': 'bot/id',
  'federation-metadata': 'nodes/page',
  'sso-certificate': 'lock/badge',
  'delegated-consent': 'hand/handoff',
  'data-erasure-review': 'db/cross',
  'privacy-impact': 'eye/shield',
  'data-sharing-agreement': 'db/link',
  'contract-annex': 'page/link',
  'contract-counterparty': 'page/users',
  'legal-privilege': 'scale/lock',
});

export const { icons } = pack;
export default pack;
