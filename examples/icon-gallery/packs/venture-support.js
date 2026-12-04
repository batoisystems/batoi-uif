import { definePack } from './define.js';

const pack = definePack("venture-support", "inCube and venture support", "Industry", "domain", ["venture","incubator","accelerator","founder","Flex"], {
  "venture-application": "M4 4h16v16H4zm3 4h9m-9 4h6m-6 4h4m3 1 2-2 2 2m-2-2v4",
  "founder-profile": "M4 5h16v14H4zm4 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 6a3 3 0 0 1 6 0m3-8 1 2 2 1-2 1-1 2-1-2-2-1 2-1z",
  "selection-panel": "M3 6h18v13H3zm3 5h2m3 0h2m3 0h2M7 15h10m-5-12v3",
  "accelerator-cohort": "M3 7h6v5H3zm12 0h6v5h-6zM9 16h6v5H9zM6 12v2h12v-2m-6 2v2m0-13v4",
  "mentor-matching": "M3 6h6v6H3zm12 6h6v6h-6zM9 9h5m-2-2 2 2-2 2m3 4h-5m2-2-2 2 2 2",
  "venture-milestone": "M4 18l5-5 3 3 8-9m-5 0h5v5M4 18v2m5-7V9m-2 0h4",
  "pitch-deck-review": "M3 5h18v14H3zm4 9 3-4 2 2m2 3 2 2 4-5m-8 7v2",
  "runway-tracker": "M4 18h16M6 15V5m4 10V7m4 8V9m4 6v-3M5 5h2m2 2h2m2 2h2",
  "venture-graduation": "M3 9l9-5 9 5-9 5zm4 2v5l5 2 5-2v-5m4-2v6",
}, {
  'cofounder-match': 'users/link',
  'venture-screening': 'flask/search',
  'selection-ballot': 'list/check',
  'cohort-intake': 'users/tray',
  'venture-onboarding': 'user/arrow',
  'mentoring-session': 'chat/clock',
  'mentoring-intervention': 'chat/tool',
  'mentoring-followup': 'chat/bell',
  'traction-check': 'trend/check',
  'venture-review': 'flask/eye',
  'investor-introduction': 'coins/users',
  'demo-day': 'screen/play',
  'pitch-practice': 'mic/flag',
  'diligence-checklist': 'list/search',
  'founder-office-hours': 'user/clock',
  'grant-readiness': 'gift/badge',
  'venture-scorecard': 'flask/chart',
  'venture-experiment': 'flask/target',
  'customer-discovery': 'users/target',
  'founder-agreement': 'user/ink',
  'cap-table-review': 'chart/coins',
  'alumni-founder': 'cap/user',
  'ecosystem-partner': 'users/nodes',
});

export const { icons } = pack;
export default pack;
