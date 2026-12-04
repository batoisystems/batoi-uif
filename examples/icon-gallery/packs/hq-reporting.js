import { definePack } from './define.js';

const pack = definePack("hq-reporting", "HQ reporting and workforce", "Usage", "workflow", ["reporting","workforce","register"], {
  "report-period": "M3 4h18v16H3zm0 5h18M7 3v4m10-4v4M6 13h12m-9-2v5m6-5v5",
  "report-schedule": "M4 4h12v12H4zm0 4h12M7 3v3m6-3v3m1 12a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Zm3.5-2v2h2",
  "report-on-demand": "M5 3h13v18H5zm3 4h7m-7 4h3m3 0-3 4h3l-2 4 5-6h-3z",
  "report-pending-evidence": "M4 4h13v16H4zm3 4h6m-6 4h4m2 2h8v6h-8zm1-4h6l1 4m-8 0 1-4",
  "report-overdue": "M4 3h13v17H4zm3 5h7m-7 4h6m1 1 4-1 3 6h-8zm3 1v2m0 1h.1",
  "report-source-link": "M4 4h13v15H4zm3 4h6m-6 4h3m5 4 2-2m-4 1-2 2a2 2 0 0 0 3 3l2-2m1-5 1-1a2 2 0 0 1 3 3l-1 1",
  "report-comparison": "M3 6h7v13H3zm11 0h7v13h-7zm-9 3h3m-3 4h3m8-4h3m-3 4h3m-7 3v-8",
  "report-approval-aging": "M4 4h13v16H4zm3 4h6m-7 5 2 2 4-4m2 5a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Zm3.5-1.5v1.5l1 1",
  "attendance-exception": "M4 4h12v16H4zm3 5h6m-6 4h3m4 5h7l-3.5-7zm3.5-3v1m0 1h.1",
  "attendance-regularize": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-7 8 2 2 4-4",
  "payslip-review": "M4 3h13v15H4zm3 4h7m-7 4h5m3 4a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm5 2 2 3",
  "visitor-checkin": "M4 4h16v16H4zm8 0v4M7 11a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 5c1-2 5-2 6 0m2-3 2 2 3-3",
  "shift-attestation": "M3 7h18v12H3zm3 0V4h6v3m-5 5h4m-2-2v4m5 1 2 2 3-3",
  "site-rounds": "M4 5h4v4H4zm12 5h4v4h-4zM4 16h4v4H4zm4-9h7v5h1m-1 0v6H8m3-2-3 2 3 2",
  "report-submission-window": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-6 8h4m-2-2v5m-5 0h10",
  "report-auto-accept": "M4 4h16v16H4zm3 4h9m-9 4h4m0 4 2 2 4-4m-3-3 2-2 1 2",
  "report-revision-queue": "M4 5h13v13H4zm3 4h7m-7 4h4m3 1a3 3 0 1 1 0 4m0-6v3h3",
  "report-concern-flag": "M4 4h15v16H4zm3 4h4m-4 4h3m4-3v8m0-8h3l-1 2 1 2h-3",
  "report-reminder": "M4 4h13v15H4zm3 4h7m-7 4h4m3 4h7m-6 0v-2a2.5 2.5 0 0 1 5 0v2m-3 2h1",
  "report-data-gap": "M4 4h16v16H4zm4 4h8m-8 4h2m2 0h4m-8 4h4",
  "time-entry-amend": "M4 4h15v16H4zm3 5a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm3-2v2h1m3 7 4-4 2 2-4 4h-2z",
  "timesheet-lock": "M4 4h16v16H4zm0 5h16m-13 3h3m-3 4h3m3-2h5v4h-5zm1 0v-1a1.5 1.5 0 0 1 3 0v1",
  "roster-swap": "M4 4h16v16H4zm0 5h16m-12 4h8m-2-2 2 2-2 2m2 2H8m2-2-2 2 2 2",
  "overtime-approval": "M4 4h16v16H4zm6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm0 1v2l1 1m2 5 2 2 4-4",
}, {
  'roster-coverage': 'calendar/users',
  'on-call-handoff': 'phone/handoff',
  'leave-balance': 'calendar/scale',
  'carryover-leave': 'calendar/back',
  'employee-clearance': 'id/check',
  'employment-letter': 'id/mail',
  'pay-adjustment': 'money/sliders',
  'travel-claim': 'plane/page',
  'claim-settlement': 'page/coins',
  'visitor-badge': 'id/pin',
});

export const { icons } = pack;
export default pack;
