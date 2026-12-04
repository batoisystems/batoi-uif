import { definePack } from './define.js';

const pack = definePack("salon", "Salon and personal services", "Industry", "domain", ["salon","spa","booking","Flex"], {
  "salon-chair": "M7 4h7v9H7zm0 9h11v3H7zm5 3v4m-5 0h10m-1-10h4v3h-6",
  "wash-station": "M3 8h17l-2 5H5zm4 5v6m10-6v6M12 8V5h4m-2-2v2",
  "stylist-schedule": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-5 6 5 5m-5 0 5-5m-6 5h.1m0-5h.1",
  "service-buffer": "M4 6h16v12H4zm4 0v12m8-12v12m-5-6h2",
  "booking-deposit": "M4 4h16v16H4zm0 5h16m-13 4h10v4H7z",
  "salon-waitlist": "M4 5h16v14H4zm3 4h2m-2 4h2m-2 3h2m6-5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0 1v2h1",
  "hair-color": "M4 7h16v4H4zm2 4v8h12v-8m-8-7h4m-5 12c0-2 2-4 3-5 1 1 3 3 3 5a3 3 0 0 1-6 0",
  "treatment-consent": "M5 3h14v18H5zm3 5h7m-7 4h5m-4 4 2 2 4-4",
  "appointment-cleanup": "M4 4h16v15H4zm0 5h16M8 3v3m8-3v3m-6 9 2-4 2 4m-6 0h8m-7 2h6",
}, {
  'stylist-preference': 'scissors/star',
  'service-duration': 'scissors/clock',
  'rebook-reminder': 'bell/calendar',
  'service-add-on': 'scissors/plus',
  'hairstyle-consultation': 'scissors/chat',
  'beard-trim': 'scissors/user',
  'hair-treatment': 'drop/heart',
  'blow-dry': 'dryer/wave',
  'manicure': 'hand/brush',
  'pedicure': 'foot/brush',
  'lash-service': 'eye/brush',
  'eyebrow-service': 'eye/ruler',
  'facial-treatment': 'brush/heart',
  'massage-table': 'table/heart',
  'spa-room': 'door/drop',
  'patch-test': 'tube/eye',
  'service-aftercare': 'heart/back',
  'color-formula': 'palette/flask',
  'client-preferences': 'user/star',
  'prepaid-session': 'card/calendar',
  'package-redemption': 'gift/check',
  'commission-split': 'coins/split',
  'product-recommendation': 'shop/sparkle',
  'walk-in-token': 'tag/clock',
});

export const { icons } = pack;
export default pack;
