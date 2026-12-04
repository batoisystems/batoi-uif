import { definePack } from './define.js';

const pack = definePack("nonprofits-research", "Nonprofits culture and research", "Industry", "domain", ["nonprofit","research","museum","volunteer"], {
  "donation-pledge": "M4 4h16v16H4zm3 4h10m-10 4h5m2 2c-2-3-6 1 1 5 7-4 3-8-1-5",
  "grant-milestone": "M4 4h16v16H4zm3 4h7m-7 4h4m4-1v7m0-7h4l-1 2 1 2h-4",
  "volunteer-shift": "M4 4h16v16H4zm0 5h16m-11 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 4c1-2 5-2 6 0m2-4h2m-2 3h2",
  "study-protocol": "M5 4h14v16H5zm3 4h8m-8 4h8m-8 4h4m3-1v2m1-1h-2",
  "blinded-review": "M3 12s4-5 9-5 9 5 9 5-4 5-9 5-9-5-9-5Zm1 8L20 4m-9 6 3 3",
  "collection-accession": "M4 6h16v14H4zm0 5h16m-11 4h6m-3-12v6m-2-2 2 2 2-2",
  "audio-tour": "M4 12a8 8 0 0 1 16 0m-16 0v5h4v-5zm12 0h4v5h-4zm-5-2v4l3-2z",
}, {
  'donor-profile': 'heart/user',
  'pledge-installment': 'heart/timer',
  'restricted-fund': 'coins/shield',
  'gift-in-kind': 'gift/hand',
  'fundraising-target': 'money/target',
  'volunteer-availability': 'hand/clock',
  'volunteer-clearance': 'hand/shield',
  'community-impact': 'users/trend',
  'consented-participant': 'user/check',
  'protocol-amendment': 'flask/pencil',
  'study-visit': 'flask/pin',
  'field-sample': 'tube/map',
  'sample-manifest': 'tube/page',
  'data-access-committee': 'db/users',
  'analysis-preregistration': 'chart/lock',
  'reproducibility-package': 'flask/box',
  'peer-review-assignment': 'eye/users',
  'citation-correction': 'link/pencil',
  'artifact-conservation': 'landmark/tool',
  'exhibit-label': 'landmark/tag',
  'exhibit-loan': 'landmark/arrow',
  'rights-clearance': 'id/shield',
  'visitor-capacity': 'landmark/users',
  'exhibition-change': 'landmark/rotate',
});

export const { icons } = pack;
export default pack;
