import { definePack } from './define.js';

const pack = definePack("forms-intake", "Forms and intake", "Usage", "workflow", ["form","application","intake"], {
  "intake-triage": "M3 8h18v11H3zM3 13h5l2 3h4l2-3h5m-9-9v6m-2-2 2 2 2-2",
  "eligibility-check": "M4 5h16v14H4zm3 5h3m-3 4h3m3 0 2 2 4-5",
  "application-review": "M4 3h11v16H4zM7 7h5m-5 4h4m3 4a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm5 2 2 3",
  "draft-resume": "M11 20H4V4h10l4 4v2m-4-6v4h4M7 9h3m-3 4h3m4-1 7 4-7 4Z",
  "draft-conflict": "M6 19H3V4h11v3m-8 6h2m2 6V9h10v10Zm5-7v2.5m0 2h.05",
  "form-prefill": "M9 8V5h11v14H9v-3m4-7h3m-3 6h3M3 12h7m-2.5-2.5 2.5 2.5-2.5 2.5",
  "form-field-condition": "M3 4h18v5H3zm9 5v3m-6 5v-3h12v3M3 17h6v3H3zm12 0h6v3h-6z",
  "form-field-readonly": "M12 17H3V7h9M6 12h4m4 1h7v6h-7Zm1.5 0v-2a2 2 0 0 1 4 0v2",
  "form-field-error-summary": "M4 7h6m-6 5h5m-5 5h4m7.5-10 5.5 10h-11Zm0 3.75v2m0 1.85h.05",
  "form-signature-request": "M4 4h12v10M4 4v16h5m1-3 8-8 3 3-8 8h-3zm-4-7h6m6 10h3",
  "form-submission-return": "M7 4h13v16H7zm3 4h6m-6 4h3M7 15H3m2-2-2 2 2 2",
  "supporting-document": "M6 3h11v15H6m0-12H3v15h11m-5-9h5m-5 3h3m7-1 2 2-4 4h-2v-2z",
  "field-provenance": "M3 5h18v6H3zm4 3h5m0 3v5m-7 2h5m4 0h5m-9-2h4v4h-4z",
  "application-withdraw": "M5 3h13v12M5 3v18h8m-5-14h6m-6 4h5m1 6h7m-4-3-3 3 3 3",
  "form-schema": "M3 4h18v16H3zm0 4h18M6 11h3v6H6zm6 0h6m-6 3h6m-6 3h4",
  "form-step-branch": "M9 4h6v4H9zm-6 12h6v4H3zm12 0h6v4h-6zm-3-8v4m-6 4v-4h12v4",
  "form-repeat-group": "M4 4h13v11H4zm3 3h7m-7 4h5m-3 4v6h12V10h-4m-4 7h5m-2-2v4",
  "form-field-dependency": "M3 4h8v5H3zm10 10h8v5h-8zM7 9v7h6m-3-2 3 2-3 2",
  "form-field-required": "M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm3 3v6m-2.6-4.5 5.2 3m0-3-5.2 3m8.6-1.5h3",
  "form-field-optional": "M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm1 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm8 0h3",
  "form-upload-verify": "M3 5h11v14H3zm5 4v6m-2-4 2-2 2 2m5 5 2 2 4-5",
  "form-receipt": "M5 4h14v17l-3-2-2 2-2-2-2 2-2-2-3 2zm4 5h6m-6 4h3m-3 3h6",
  "attestation-request": "M4 4h13v15H4zm3 4h7m-7 4h4m4 4 3-3 3 3-3 5z",
  "form-field-mask": "M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm2 6h1m3.5 0h1m3.5 0h1",
  "form-field-hidden": "M3 10s3.5-4 9-4c1.1 0 2.1.15 3 .45M21 12s-3.5 5-9 5c-1.1 0-2.2-.2-3.2-.6M3 12s1 1.4 2.7 2.7M18 8c1.8 1.3 3 3 3 3M4 20 20 4",
  "form-field-default": "M11 18H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m-5 6h3m7-5 1.5 3 3.5.5-2.5 2.5.5 3.5-3-1.6-3 1.6.5-3.5-2.5-2.5 3.5-.5Z",
  "form-upload-retry": "M8 20H4V4h11v4m-7 6V8m-2 2 2-2 2 2m1 6a4.5 4.5 0 1 1 1 3m-1-7v4h4",
  "form-attachment-limit": "M4 13V8a4 4 0 0 1 8 0v8a4 4 0 0 1-8 0m4-8v7m13-8v10m-6-5h6m-4-2-2 2 2 2",
}, {
  'form-submission-amend': 'form/pencil',
  'submission-window': 'form/timer',
  'document-checklist': 'page/list',
  'exception-justification': 'form/question',
  'linked-record-picker': 'form/link',
});

export const { icons } = pack;
export default pack;
