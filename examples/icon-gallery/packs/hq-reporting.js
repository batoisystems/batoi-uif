import { definePack } from './define.js';

const pack = definePack("hq-reporting", "HQ reporting and workforce", "Usage", "workflow", ["reporting","workforce","register"], {
  "report-period": "M4 5h16v14H4Zm4-2v4m8-4v4M4 9h16M8 12v4m8-4v4m-8-2h8",
  "report-schedule": "M10 18H4V5h13v4M7 3v4m7-4v4M4 9h13m-6 7.5a5 5 0 1 0 10 0 5 5 0 0 0-10 0Zm5-2.5v2.5h2.5",
  "report-on-demand": "M9 20H5V4h14v6M8 8h6m2 2-4 6h3l-1 5 6-7h-4l1-4",
  "report-pending-evidence": "M9 16H5V4h12v6M8 8h6m-6 4h2m1 3 2-3h6l2 3v5H11Zm0 0h3l1 2h2l1-2h3",
  "report-overdue": "M10 20H5V4h13v5M8 8h6m-6 4h2m6.5-1.5 5 9h-10Zm0 3.5v2m0 1.6h.05",
  "report-source-link": "M9 20H5V4h12v5M8 8h5m-5 4h2m4.5 3.5 3-3m-4.5 2-1.5 1.5a2.5 2.5 0 0 0 3.5 3.5l1.5-1.5m-1-6 1.5-1.5a2.5 2.5 0 0 1 3.5 3.5l-1.5 1.5",
  "report-comparison": "M3 5h7v14H3Zm11 0h7v14h-7Zm-8 4h1m-1 4h1m10-4h1m-1 4h1m-1 3h1",
  "report-approval-aging": "M3 13l2.5 2.5L10 10m2-5h9m-9 14h9M14 5v2c0 2 2.5 3 2.5 5S14 15 14 17v2m5-14v2c0 2-2.5 3-2.5 5S19 15 19 17v2",
  "attendance-exception": "M4 4h12v16H4zm3 5h6m-6 4h3m4 5h7l-3.5-7zm3.5-3v1m0 1h.1",
  "attendance-regularize": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-7 8 2 2 4-4",
  "payslip-review": "M4 3h13v15H4zm3 4h7m-7 4h5m3 4a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm5 2 2 3",
  "visitor-checkin": "M4 4h16v16H4zm8 0v4M7 11a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 5c1-2 5-2 6 0m2-3 2 2 3-3",
  "shift-attestation": "M3 7h18v12H3zm3 0V4h6v3m-5 5h4m-2-2v4m5 1 2 2 3-3",
  "site-rounds": "M4 5h4v4H4zm12 5h4v4h-4zM4 16h4v4H4zm4-9h7v5h1m-1 0v6H8m3-2-3 2 3 2",
  "report-submission-window": "M4 5h16v14H4Zm4-2v4m8-4v4M4 9h16m-8 2.5v4.5m-2-2 2 2 2-2",
  "report-auto-accept": "M9 4h10a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 9h2m-3 4h3m6-1 2 2 4-4",
  "report-revision-queue": "M10 6H4m5 5H4m5 5H4m8-1a4.5 4.5 0 1 1 .75 4m-.75-8v4h4",
  "report-concern-flag": "M10 20H5V4h14v4M8 8h5m-5 4h2m4 8V10h7l-2 2.5 2 2.5h-7",
  "report-reminder": "M8 19H4V4h12v3M7 8h3m.5 9.5h11l-2-2v-2a3.5 3.5 0 0 0-7 0v2Zm4 3h3",
  "report-data-gap": "M4 4h16v16H4ZM4 9h16m-6 0v5m-7-2.5h4m-4 5h4m5.5 0h1",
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
