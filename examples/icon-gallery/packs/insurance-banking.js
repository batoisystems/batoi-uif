import { definePack } from './define.js';

const pack = definePack("insurance-banking", "Insurance banking and risk", "Industry", "domain", ["insurance","banking","risk"], {
  "policy-endorsement": "M4 4h16v16H4zm3 4h8m-8 4h5m2 2-2 3v-2h-2v-3l6-6 2 2z",
  "coverage-limit": "M4 6l8-3 8 3v5c0 4-3 7-8 10-5-3-8-6-8-10zm4 4h8m-1 0v5H9v-5",
  "claims-intake": "M4 4h14v13H4zm3 4h8m-8 4h4m-4 5v3h13v-4m-6-3v5m-2-2 2 2 2-2",
  "claims-reserve": "M4 7h16v12H4zm4 0V4h8v3m-5 3h2m-3 3h4m-5 3h6",
  "loan-amortization": "M3 5h18v14H3zm3 4h3v7H6zm5 3h3v4h-3zm5 2h2v2h-2z",
  "transaction-monitoring": "M3 6h18v12H3zm0 3h18m-16 5h3l1-2 2 4 2-3 2 1h3",
  "account-freeze": "M4 6h16v12H4zm0 4h16m-8 2v4m-2-2h4m-3-1 2 2m0-2-2 2",
}, {
  'policy-renewal': 'shield/rotate',
  'policy-exclusion': 'shield/minus',
  'deductible-review': 'money/search',
  'premium-adjustment': 'percent/sliders',
  'claims-investigation': 'shield/search',
  'claims-adjuster': 'shield/user',
  'claims-salvage': 'shield/tray',
  'payout-authorization': 'money/check',
  'beneficiary-update': 'user/pencil',
  'underwriting-review': 'money/eye',
  'risk-survey': 'alert/map',
  'loan-origination': 'bank/plus',
  'loan-drawdown': 'bank/down',
  'loan-forbearance': 'bank/clock',
  'collateral-register': 'bank/box',
  'credit-covenant': 'bank/link',
  'liquidity-coverage': 'bank/scale',
  'customer-due-diligence': 'user/search',
  'beneficial-ownership': 'building/user',
  'sanctions-review': 'shield/filter',
  'reconciliation-exception': 'scale/alert',
  'funds-hold': 'money/pause',
  'transfer-limit': 'money/arrow',
});

export const { icons } = pack;
export default pack;
