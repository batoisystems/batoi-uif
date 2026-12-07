import { definePack } from './define.js';

const pack = definePack("retail", "Retail and e-commerce", "Industry", "domain", ["store","retail","stock","Flex"], {
  "planogram": "M3 4h18v16H3zm0 7h18m-14 2h4v4H7zm6 0h5v4h-5zM6 7h4m3 0h5",
  "shelf-facing": "M3 17h18M5 8h4v9H5zm5-3h4v12h-4zm5 5h4v7h-4z",
  "shelf-label": "M3 7h18v10H3zm3 3h8m-8 3h5m6-3v3m2-3v3",
  "drawer-reconciliation": "M4 7h16v12H4zm0 4h16m-11 4h6m-8-8 1-3h8l1 3",
  "curbside-pickup": "M3 15l2-5h9l2 5v3H3zm2 3v2m9-2v2m-9-5h9m3-7h4m-2-2 2 2-2 2",
  "return-to-store": "M4 9h16l-2-5H6zm1 0v11h14V9m-4 5H9m2-2-2 2 2 2",
  "refund-to-card": "M4 11h16v8H4Zm0 4h16M12 3v6m-2.5-2.5L12 9l2.5-2.5M7 17h3",
  "retail-size-guide": "M4 5h16v14H4zm4 4v6m4-6v3m4-3v6m-9-3h10",
  "cycle-count": "M5 8l7-4 7 4-7 4zm0 0v8l7 4 7-4V8m-7 4v8m-8-6a4 4 0 0 1 4 4m-4-3v3h3",
}, {
  'aisle-marker': 'shop/pin',
  'point-of-sale-session': 'card/clock',
  'store-opening-check': 'shop/check',
  'store-closing-check': 'shop/lock',
  'store-pickup': 'shop/down',
  'reserve-online': 'shop/window',
  'customer-loyalty-tier': 'star/chart',
  'redemption-rule': 'gift/sliders',
  'store-promotion': 'shop/star',
  'promotion-schedule': 'tag/calendar',
  'bundle-price': 'box/coins',
  'price-match': 'tag/compare',
  'special-order': 'cart/tag',
  'gift-wrap': 'gift/box',
  'receipt-reprint': 'page/disk',
  'product-assortment': 'shop/grid',
  'item-variant': 'tag/layers',
  'garment-tag': 'tag/field',
  'display-fixture': 'shop/layout',
  'count-discrepancy': 'box/alert',
  'negative-on-hand': 'box/minus',
  'shrinkage': 'box/downtrend',
  'store-transfer': 'shop/swap',
});

export const { icons } = pack;
export default pack;
