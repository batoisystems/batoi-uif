import { definePack } from './define.js';

const pack = definePack("professional-services", "Professional services and project delivery", "Industry", "domain", ["consulting","professional services","project","Flex"], {
  "project-charter": "M5 3h14v18H5zm3 4h8m-8 4h6m-6 4h3m4 0 2 2-2 2",
  "project-stage-gate": "M3 8h6v8H3zm12 0h6v8h-6zm-6 4h6m-3-7v14",
  "project-baseline": "M3 6v13h18M5 15l4-3 3 1 4-6 4 1m-15 8h14",
  "critical-path": "M3 4h5v5H3zm13 0h5v5h-5zM3 15h5v5H3zm13 0h5v5h-5zM8 6h8m2 3v6M8 17h4",
  "resource-capacity": "M3 18h18M5 14v-3m4 3V8m4 6V5m4 9v-3M4 6h5m7 1h4",
  "engagement-letter": "M4 4h16v16H4zm3 4h10m-10 4h8m-7 5 3-3 2 2 3-1",
  "statement-of-work": "M4 5h16v15H4zm0 4h16m-12 4h8m-8 4h4",
  "deliverable-signoff": "M3 5h14v14H3zm3 4h7m-7 4h4m3 2 3 3 5-6",
  "utilization-target": "M4 17a8 8 0 0 1 16 0zm8-7v3m0 0 3-2m-7 3h.1m8 0h.1",
}, {
  'project-budget-variance': 'money/compare',
  'milestone-slippage': 'flag/downtrend',
  'scope-boundary': 'focus/page',
  'scope-creep': 'focus/up',
  'change-impact': 'pencil/trend',
  'resource-loading': 'users/down',
  'resource-conflict': 'users/alert',
  'acceptance-criterion': 'target/check',
  'retainer-balance': 'money/timer',
  'hours-burn': 'clock/flame',
  'fee-cap': 'money/weight',
  'time-and-materials': 'clock/tool',
  'pro-bono': 'heart/coins',
  'assignment-conflict': 'user/alert',
  'client-conflict-check': 'users/cross',
  'transition-plan': 'list/handoff',
  'steering-committee': 'users/flag',
  'dependency-milestone': 'nodes/flag',
  'estimate-confidence': 'meter/check',
  'issue-severity': 'alert/flag',
  'work-package': 'folder/tool',
  'quality-hold': 'badge/pause',
});

export const { icons } = pack;
export default pack;
