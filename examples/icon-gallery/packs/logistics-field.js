import { definePack } from './define.js';

const pack = definePack("logistics-field", "Logistics and field service", "Industry", "domain", ["field service","delivery","logistics"], {
  "proof-of-delivery": ["M3 6h12v11H3zm12 3h3l3 4v4h-6m-9 0v3m11-3v3M6 11l2 2 4-4",["POD"]],
  "delivery-attempt": "M3 6h12v11H3zm12 3h3l3 4v4h-6m-9 0v3m11-3v3m-9-11a2 2 0 1 1 2 4m0 1h.1",
  "route-sequence": "M4 4h4v4H4zm12 12h4v4h-4zM8 6h8a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h8",
  "dock-appointment": "M3 7l9-4 9 4v13H3zm4 13v-9h10v9m-10-6h10m-10 3h6",
  "pallet-label": "M4 5h7v10H4zm9 0h7v10h-7zM3 17h18m-16 0v3m7-3v3m7-3v3M6 8h3m6 0h3",
  "cargo-seal": "M3 8h18v11H3Zm4 1v9m10-9v9m-7-3h4v4h-4Zm1-6V6a1 1 0 0 1 2 0v3",
  "customs-hold": "M4 4h16v16H4zm0 5h16m-11 4v4m6-4v4m-9-6h12",
  "delivery-geofence": "M5 4H3v3m16-3h2v3m0 10v3h-2m-14 0H3v-3m9 1s-4-4-4-7a4 4 0 1 1 8 0c0 3-4 7-4 7Zm0-8h.1",
}, {
  'waybill': 'truck/page',
  'truck-dock': 'truck/door',
  'loading-bay': 'tray/truck',
  'pallet-jack': 'box/wheel',
  'freight-class': 'truck/tag',
  'container-yard': 'ship/map',
  'cross-dock': 'ship/swap',
  'liftgate': 'truck/up',
  'customs-broker': 'user/ship',
  'customs-declaration': 'ship/page',
  'border-clearance': 'gate/check',
  'bonded-storage': 'box/lock',
  'shipment-exception': 'truck/alert',
  'fuel-surcharge': 'truck/coins',
  'driver-hours': 'truck/clock',
  'vehicle-defect': 'truck/tool',
  'van-stock': 'truck/box',
  'service-zone': 'map/tool',
  'service-callout': 'tool/phone',
  'site-access-window': 'door/timer',
  'travel-time-estimate': 'map/clock',
  'field-signoff': 'tool/ink',
  'warranty-dispatch': 'truck/badge',
  'return-to-depot': 'truck/back',
});

export const { icons } = pack;
export default pack;
