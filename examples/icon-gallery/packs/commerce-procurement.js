import { definePack } from './define.js';

const pack = definePack("commerce-procurement", "Commerce and procurement", "Usage", "commerce", ["retail","inventory","procurement"], {
  "stock-reservation": "M10 19H4V8l7-4 7 4v3M4 8l7 4 7-4m-7 4v3m3-1h6v7l-3-2-3 2Z",
  "stock-adjustment": "M3 6h18v13H3zm0 4h18m-13 4h6m-3-3v6m7-3h2",
  "stock-damaged": "M4 7l8-4 8 4-8 4zm0 0v10l8 4 8-4V7m-8 4v3l-2 2 2 2v3",
  "putaway": "M3 5h18v15H3zm0 6h18m-9-2v7m-3-3 3 3 3-3",
  "pick-ticket": "M4 4h15v16H4zm3 4h8m-8 4h4m-4 4 2 2 4-4",
  "packing-slip": "M4 5h16v15H4zm0 4h16m-10 3h8m-8 3h6m-6 3h4",
  "order-hold": "M5 4h14v16H5zm3 4h8m-8 4h4m-2 3v3m4-3v3",
  "fulfillment-exception": "M3 6h12v11H3zm12 3h3l3 4v4h-6m-8 0v3m10-3v3m-9-10v3m0 2h.1",
  "warranty-registration": "M4 4h16v16H4zm3 4h8m-8 4h4m4 0 2 1 2-1v4l-2 2-2-2z",
  "serialized-item": "M3 6h18v12H3zm3 3v6m3-6v6m3-6v6m3-6v6m3-6v6",
  "supplier-scorecard": "M4 4h16v16H4zm4 11v-3m4 3V8m4 7v-5m-9 7h10",
}, {
  'stock-on-hand': 'box/hand',
  'stock-transfer': 'box/swap',
  'bin-label': 'box/tag',
  'wave-picking': 'basket/wave',
  'order-allocation': 'cart/nodes',
  'order-amend': 'cart/pencil',
  'order-split': 'cart/split',
  'dispatch-scan': 'truck/camera',
  'pickup-window': 'basket/timer',
  'exchange-request': 'cart/swap',
  'kit-bundle': 'box/plus',
  'price-override': 'tag/pencil',
  'tax-exemption': 'percent/minus',
  'gift-receipt': 'gift/page',
  'store-credit': 'shop/card',
  'coupon-validation': 'tag/check',
  'tender-line': 'list/money',
  'supplier-onboarding': 'shop/plus',
  'bid-comparison': 'page/compare',
  'competitive-quote': 'mail/tag',
});

export const { icons } = pack;
export default pack;
