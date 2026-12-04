import { definePack } from './define.js';

const pack = definePack("identity-privacy", "Identity privacy and legal", "Usage", "admin-security", ["identity","privacy","governance","legal"], {
  "organization-verified": "M4 8l8-5 8 5v12H4zm4 2h3m-3 4h2m2 2 2 2 4-5",
  "identity-proofing": "M3 5h18v14H3zm4 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 6c1-2 5-2 6 0m2-4 2 2 3-4",
  "identity-link": "M3 6h8v12H3zm10 4h8v8h-8zM7 9h.1m-1 4h2m1 2h6m0-2h2",
  "identity-merge": "M4 5h5v5H4zm11 0h5v5h-5zm-6 10h6v5H9zM6 10v3h12v-3m-6 3v2",
  "group-entitlement": "M3 6h13v12H3zm4 3h2m-2 4h3m3 1a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Zm5 0h3m-1 0v2",
  "delegated-administration": "M4 5h7v6H4zm10 8h6v6h-6zM8 11v5h6m-2-2 2 2-2 2m4-12h3m-1.5-1.5v3",
  "break-glass-access": "M4 5h16v14H4zm8 0-2 5 3 2-2 7m-5-9h3m7 2h2",
  "consent-withdrawn": "M5 4h14v16H5zm3 5h8m-8 4h5M3 21 21 3",
  "consent-receipt": "M5 4h14v16l-3-2-2 2-2-2-2 2-2-2-3 2zm3 4h8m-7 6 2 2 4-4",
  "obligation-register": "M4 4h16v16H4zm0 5h16m-12 4h.1m0 3h.1m3-3h5m-5 3h4",
}, {
  'enrollment-passkey': 'key/plus',
  'hardware-key-recovery': 'key/back',
  'reauth-required': 'id/rotate',
  'mfa-enforced': 'lock/check',
  'session-scope': 'id/focus',
  'guest-expiration': 'user/timer',
  'managed-account': 'user/gear',
  'ownership-transfer': 'user/swap',
  'credential-overlap': 'key/layers',
  'service-principal': 'terminal/user',
  'agent-identity': 'bot/id',
  'federation-metadata': 'nodes/page',
  'sso-certificate': 'lock/badge',
  'delegated-consent': 'hand/handoff',
  'data-subject-access': 'user/eye',
  'data-erasure-review': 'db/cross',
  'privacy-impact': 'eye/shield',
  'data-sharing-agreement': 'db/link',
  'contract-annex': 'page/link',
  'contract-counterparty': 'page/users',
  'legal-privilege': 'scale/lock',
});

export const { icons } = pack;
export default pack;
