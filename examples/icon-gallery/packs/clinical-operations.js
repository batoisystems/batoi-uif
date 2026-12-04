import { definePack } from './define.js';

const pack = definePack("clinical-operations", "Clinics and care operations", "Industry", "domain", ["clinic","care","health","patient","Flex"], {
  "patient-intake": "M5 5h14v15H5zm4-2h6v4H9zm0 10h6m-3-3v6",
  "patient-checkin": "M4 6h16v13H4zm4 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 6c1-3 5-3 6 0m1-3 2 2 3-4",
  "referral-received": "M4 5h14v14H4zm2 4h5m-5 4h3m9 0h3m-2-2 2 2-2 2",
  "care-plan-review": "M5 4h14v16H5zm3 4h3m-3 4h5m-6 4 2 2 5-5m3-5v3m-1.5-1.5h3",
  "discharge-summary": "M4 4h13v16H4zm3 4h5m-5 4h4m4 4h6m-3-2 3 2-3 2",
  "vitals-trend": "M3 5h18v14H3zm2 8h4l2-5 3 8 2-4h3",
  "medication-reconcile": "M5 8l4-4a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4-4Zm2-2 4 4m2 6 2 2 5-6m-15 7h5",
  "specimen-label": "M8 4h8m-7 0v12a3 3 0 1 0 6 0V4m-6 7h6m-5 2v3m2-3v3m2-3v3",
  "telehealth-lobby": "M3 5h18v13H3zm5 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 5c2-2 4-2 6 0m3-4h3m-3 3h3m-9 7h6",
}, {
  'patient-match': 'user/compare',
  'patient-identity-verify': 'id/eye',
  'visit-reason': 'crossMed/question',
  'referral-authorization': 'mail/shield',
  'referral-loop': 'mail/rotate',
  'care-coordination': 'heart/nodes',
  'care-transition': 'heart/handoff',
  'after-visit-summary': 'page/crossMed',
  'exam-room-availability': 'door/check',
  'triage-level': 'crossMed/sliders',
  'allergy-alert': 'pill/alert',
  'immunization-record': 'syringe/page',
  'medication-renewal': 'pill/rotate',
  'specimen-chain-of-custody': 'tube/link',
  'pathology-worklist': 'flask/list',
  'radiology-order': 'camera/crossMed',
  'imaging-consent': 'camera/check',
  'insurance-eligibility': 'card/shield',
  'prior-authorization': 'shield/check',
  'benefit-verification': 'card/check',
  'claim-clearinghouse': 'page/plug',
  'appointment-no-show': 'calendar/cross',
  'practitioner-credential': 'badge/crossMed',
  'clinical-note-lock': 'pencil/lock',
});

export const { icons } = pack;
export default pack;
