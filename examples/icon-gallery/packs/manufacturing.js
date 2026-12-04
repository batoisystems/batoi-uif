import { definePack } from './define.js';

const pack = definePack("manufacturing", "Manufacturing and quality", "Industry", "domain", ["factory","manufacturing","quality"], {
  "production-batch": "M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6zM7 6v2m10-2v2M7 16v2m10-2v2",
  "machine-setup": "M3 4h18v15H3zm4 3v9m5-9v9m5-9v9M5 10h4m1 3h4m1-4h4",
  "changeover": "M4 5h6v6H4zm10 8h6v6h-6zM10 8h8l-2-2m2 2-2 2m-2 6H6l2-2m-2 2 2 2",
  "machine-downtime": "M4 4h16v16H4zm3 4h10m-8 4v4m6-4v4",
  "nonconformance": "M4 7l8-4 8 4-8 4zm0 0v10l8 4 8-4m0-10v4m-8 0v10m6-8v3m0 2h.1",
  "bill-of-materials": ["M4 4h16v16H4zm3 4h2m-2 4h2m-2 4h2m3-8h5m-5 4h5m-5 4h5",["BOM"]],
  "andon-board": "M4 5h16v12H4zm4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm4 0h5m-5 4h4m-7 5-2 3m8-3 2 3",
  "calibration-due": "M4 17a8 8 0 0 1 16 0zm8-7v3m-4 1h.1m8 0h.1m-4-10v3m-1 0h2",
}, {
  'production-run': 'machine/play',
  'tooling-wear': 'tool/downtrend',
  'downtime-reason': 'machine/question',
  'overall-equipment-effectiveness': 'machine/meter',
  'quality-sample': 'flask/check',
  'quality-spec': 'flask/ruler',
  'quality-inspection-station': 'machine/eye',
  'corrective-action': 'tool/check',
  'rework-order': 'machine/rotate',
  'scrap-disposition': 'box/cross',
  'material-routings': 'box/map',
  'batch-genealogy': 'box/nodes',
  'work-in-process': 'machine/timer',
  'line-balance': 'machine/scale',
  'work-instruction': 'machine/book',
  'lockout-tagout': 'machine/lock',
  'calibration-record': 'meter/page',
  'equipment-interlock': 'gear/lock',
  'material-kitting': 'box/basket',
  'tooling-fixture': 'tool/clamp',
  'maintenance-stop': 'tool/pause',
  'spare-part': 'gear/plus',
  'scrap-bin': 'tray/minus',
  'production-yield': 'machine/chart',
});

export const { icons } = pack;
export default pack;
