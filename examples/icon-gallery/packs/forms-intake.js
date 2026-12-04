import { definePack } from './define.js';

const pack = definePack("forms-intake", "Forms and intake", "Usage", "workflow", ["form","application","intake"], {
  "intake-triage": "M3 8h18v11H3zM3 13h5l2 3h4l2-3h5m-9-9v6m-2-2 2 2 2-2",
  "eligibility-check": "M4 5h16v14H4zm3 5h3m-3 4h3m3 0 2 2 4-5",
  "application-review": "M4 3h11v16H4zM7 7h5m-5 4h4m3 4a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm5 2 2 3",
  "draft-resume": "M4 3h12l3 3v5M4 3v18h10m-6-12h6m-6 4h4m4 0 5 4-5 4z",
  "draft-conflict": "M3 3h10v14H3zm4 4h2m-2 4h2m6-4h4v14H9v-2m6-8v4m0 3h.1",
  "form-prefill": "M8 4h12v16H8m3-11h6m-6 6h6M3 10l4 2-4 2m1-2h5",
  "form-field-condition": "M3 4h18v5H3zm9 5v3m-6 5v-3h12v3M3 17h6v3H3zm12 0h6v3h-6z",
  "form-field-readonly": "M3 5h13v14H3zm3 4h7m-7 4h4m4 2h7v5h-7zm1.5 0v-2a2 2 0 0 1 4 0v2",
  "form-field-error-summary": "M3 4h18v16H3zm3 5h7m-7 3h5m-5 3h3m8-5 4 7h-8zM17 13v1m0 1.5h.1",
  "form-signature-request": "M4 4h12v10M4 4v16h5m1-3 8-8 3 3-8 8h-3zm-4-7h6m6 10h3",
  "form-submission-return": "M7 4h13v16H7zm3 4h6m-6 4h3M7 15H3m2-2-2 2 2 2",
  "supporting-document": "M6 3h11v15H6m0-12H3v15h11m-5-9h5m-5 3h3m7-1 2 2-4 4h-2v-2z",
  "field-provenance": "M3 5h18v6H3zm4 3h5m0 3v5m-7 2h5m4 0h5m-9-2h4v4h-4z",
  "application-withdraw": "M5 3h13v12M5 3v18h8m-5-14h6m-6 4h5m1 6h7m-4-3-3 3 3 3",
  "form-schema": "M3 4h18v16H3zm0 4h18M6 11h3v6H6zm6 0h6m-6 3h6m-6 3h4",
  "form-step-branch": "M9 4h6v4H9zm-6 12h6v4H3zm12 0h6v4h-6zm-3-8v4m-6 4v-4h12v4",
  "form-repeat-group": "M4 4h13v11H4zm3 3h7m-7 4h5m-3 4v6h12V10h-4m-4 7h5m-2-2v4",
  "form-field-dependency": "M3 4h8v5H3zm10 10h8v5h-8zM7 9v7h6m-3-2 3 2-3 2",
  "form-field-required": "M3 7h18v10H3zm4 2v6m-3-4.5 6 3m-6 0 6-3m3 1.5h5",
  "form-field-optional": "M3 7h18v10H3zm2 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm7 0h6",
  "form-upload-verify": "M3 5h11v14H3zm5 4v6m-2-4 2-2 2 2m5 5 2 2 4-5",
  "form-receipt": "M5 4h14v17l-3-2-2 2-2-2-2 2-2-2-3 2zm4 5h6m-6 4h3m-3 3h6",
  "attestation-request": "M4 4h13v15H4zm3 4h7m-7 4h4m4 4 3-3 3 3-3 5z",
}, {
  'form-field-mask': 'field/mask',
  'form-field-hidden': 'field/eye',
  'form-field-default': 'field/star',
  'form-upload-retry': 'form/rotate',
  'form-attachment-limit': 'form/clamp',
  'form-submission-amend': 'form/pencil',
  'submission-window': 'form/timer',
  'document-checklist': 'page/list',
  'exception-justification': 'form/question',
  'linked-record-picker': 'form/link',
});

export const { icons } = pack;
export default pack;
