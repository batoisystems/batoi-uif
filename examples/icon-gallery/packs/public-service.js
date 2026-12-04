import { definePack } from './define.js';

const pack = definePack("public-service", "Government and public service", "Industry", "domain", ["government","civic","municipal"], {
  "citizen-request": "M4 4h16v13H9l-4 4v-4H4zm4 4h8m-8 4h4",
  "council-agenda": "M4 8l8-4 8 4zm2 2v8m4-8v8m4-8v8m4-8v8M3 20h18m-6-17h4",
  "public-comment-period": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-8 6h8v3h-4l-2 2v-2H8z",
  "records-redaction": "M5 3h14v18H5zm3 5h8m-8 4h8m-8 4h4m-3-3h6v2H9z",
  "public-tender": "M4 4h16v16H4zm4 4h8m-8 4h6m-6 4h3m3 0 2 2 4-4",
  "emergency-shelter": "M3 11l9-8 9 8m-16-1v10h14V10m-10 5h6m-3-3v6",
  "waste-collection": "M5 7h14m-12 0 1 13h8l1-13M9 7V4h6v3m-5 4v5m4-5v5m6-4h1v6h-1",
}, {
  'case-number': 'folder/tag',
  'service-eligibility': 'landmark/check',
  'benefits-review': 'gift/search',
  'application-hearing': 'list/scale',
  'council-resolution': 'landmark/page',
  'records-request': 'folder/question',
  'public-record-exemption': 'page/shield',
  'case-appeal': 'scale/back',
  'identity-counter': 'id/tray',
  'ballot-dropbox': 'check/box',
  'election-precinct': 'check/map',
  'public-notice': 'landmark/bell',
  'permit-renewal': 'badge/rotate',
  'inspection-citation': 'building/flag',
  'procurement-notice': 'cart/bell',
  'public-grant': 'landmark/gift',
  'subsidy-payment': 'landmark/money',
  'eligibility-renewal': 'target/rotate',
  'field-enumerator': 'map/user',
  'address-verify': 'pin/check',
  'constituency-map': 'map/flag',
  'service-district': 'landmark/pin',
  'community-outreach': 'users/arrow',
  'accessibility-request': 'hand/question',
  'language-assistance': 'globe/chat',
});

export const { icons } = pack;
export default pack;
