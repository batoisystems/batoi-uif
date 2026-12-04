import { definePack } from './define.js';

const pack = definePack("construction-property", "Construction facilities and property", "Industry", "domain", ["jobsite","facilities","property"], {
  "site-induction": "M4 14h13m-11 0a5 5 0 0 1 10 0m-5-5V7m-6 11 2 2 4-4m3 4h5",
  "permit-to-work": "M5 4h14v16H5zm3 4h7m-7 4h7m-7 4h4m2 0 1 1 3-3",
  "punch-list": "M5 4h14v16H5zm3 5 1 1 2-2m2 1h3m-8 5 1 1 2-2m2 1h3",
  "as-built-plan": "M3 4h18v16H3zm8 0v8H3m8 0h4m1 0h5m-10 4v4m5-2 1.5 1.5 3-3",
  "safety-observation": "M3 12s4-5 9-5 9 5 9 5-4 5-9 5-9-5-9-5Zm9-3v3m0 2h.1",
  "assembly-point": "M4 4l4 4m-4 0h4V4m12 0-4 4m4 0h-4V4M4 20l4-4m-4 0h4v4m12 0-4-4m4 0h-4v4m-6-8a2 2 0 1 0 4 0 2 2 0 0 0-4 0",
  "key-register": "M4 4h15v16H4zm3 4h7m-7 4h5m-1 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm4 0h4m-2 0v2",
}, {
  'site-permit': 'helmet/page',
  'equipment-inspection': 'tool/search',
  'scaffold-tag': 'helmet/tag',
  'excavation-permit': 'helmet/plus',
  'utility-locate': 'pipe/pin',
  'occupancy-certificate': 'building/badge',
  'construction-drawing': 'helmet/pencil',
  'floor-plan-markup': 'layout/pencil',
  'jobsite-delivery': 'helmet/truck',
  'crane-lift-plan': 'tool/up',
  'near-miss-report': 'helmet/alert',
  'floor-zone': 'layout/map',
  'equipment-room': 'door/gear',
  'building-inspection': 'building/search',
  'fire-door': 'door/flame',
  'emergency-exit': 'door/arrow',
  'building-access-log': 'door/list',
  'hvac-filter-change': 'pipe/filter',
  'generator-test': 'bolt/check',
  'backup-power-log': 'battery/page',
  'property-walkthrough': 'house/eye',
  'lease-renewal': 'house/rotate',
  'rent-roll': 'house/list',
  'lease-incentive': 'house/gift',
});

export const { icons } = pack;
export default pack;
