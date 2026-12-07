import { definePack } from './define.js';

const pack = definePack("finance-billing", "Finance and billing", "Usage", "commerce", ["invoice","payment","ledger"], {
  "invoice-hold": "M5 3h14v18H5zm3 4h8m-8 4h5m-4 4v3m4-3v3",
  "invoice-dispute": "M4 3h13v17H4zm3 4h7m-7 4h4m4 1h6v6h-2l-3 3v-3h-1zm3 1v2m0 1h.1",
  "invoice-line-item": "M4 4h16v16H4zm0 5h16m-12 4h6m-6 4h4m4-4h2",
  "partial-payment": "M3 7h18v10H3zm0 3h18m-15 4h5m3 0h2m2 0h1",
  "payment-allocation": "M3 4h7v5H3zm12 8h6v4h-6zm0 6h6v3h-6zM7 9v10h8m-8-5h8",
  "payment-reversal": "M4 11a8 8 0 1 1 1 5m-1-9v4h4m3-2h5m-5 3h4m-3 0v3",
  "payment-proof": "M4 4h16v14H4zm0 4h16m-12 6 3 3 5-5",
  "aging-bucket": "M3 5h18v13H3zm5 4v6m4-6v6m4-6v6m-2 6h4",
  "bank-match": "M3 8l9-5 9 5M4 9h16M6 11v5m4-5v5m4-5v2M3 20h8m3-3 2 2 5-5",
  "fiscal-close": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-7 7h6v5H9zm1-1v-1a2 2 0 0 1 4 0v1",
  "cost-allocation": "M3 4h8v5H3zm12 8h6v7h-6zM7 9v8h5m-2-2 2 2-2 2m7-5h2m-2 2h2",
}, {
  'invoice-writeoff': 'page/minus',
  'invoice-milestone': 'page/flag',
  'invoice-tax-breakdown': 'page/percent',
  'payment-in-transit': 'money/truck',
  'mandate-failed': 'card/cross',
  'direct-debit-mandate': 'card/down',
  'recurring-invoice': 'page/rotate',
  'dunning-step': 'bell/coins',
  'cashflow-projection': 'money/trend',
  'bank-feed-exception': 'bank/alert',
  'account-period-lock': 'calendar/lock',
  'chart-of-accounts': 'bank/list',
  'cost-center': 'coins/target',
  'journal-reversal': 'page/back',
  'currency-revaluation': 'money/rotate',
  'credit-control': 'card/lock',
  'withholding-certificate': 'percent/badge',
  'vendor-advance': 'shop/coins',
  'expense-split': 'money/split',
  'budget-commitment': 'money/lock',
  'spending-limit': 'money/clamp',
});

export const { icons } = pack;
export default pack;
