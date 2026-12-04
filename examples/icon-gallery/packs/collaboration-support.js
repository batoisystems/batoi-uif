import { definePack } from './define.js';

const pack = definePack("collaboration-support", "Collaboration and support", "Usage", "communication", ["customer","support","meeting","UX"], {
  "decision-thread": "M3 5h18v11H9l-4 4v-4H3zm5 5 2 2 5-4",
  "unresolved-comment": "M3 4h18v13h-7l-4 4v-4H3zm8 3a2 2 0 1 1 2 4v1m0 2h.1",
  "follow-thread": "M3 5h13v10H9l-4 4v-4H3zm15 2v8m-3-5 3-3 3 3",
  "meeting-recap": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-8 7h2m2 0h4m-8 4h8",
  "agenda-vote": "M4 5h15v15H4zm0 7h15M8 8l2 2 5-5m-7 11h7",
  "ticket-merge": "M3 4h7v6H3zm11 0h7v6h-7zm-6 12h8v4H8zm-2-6v4h6m6-4v4h-6v2",
  "ticket-split": "M8 4h8v5H8zm-5 11h7v5H3zm11 0h7v5h-7zm-2-6v4m-6 2v-2h12v2",
  "support-consent": "M3 12a9 9 0 0 1 18 0m-18 0v5h5v-5zm13 0h5v5h-5zm-7 6 2 2 4-5",
  "service-queue": "M4 5h16v14H4zm3 4h.1m3 0h7m-10 3h.1m3 0h5m-8 3h.1m3 0h3",
}, {
  'handoff-note': 'chat/handoff',
  'follow-up-reminder': 'bell/arrow',
  'stakeholder-map': 'users/map',
  'stakeholder-update': 'users/bell',
  'meeting-transcript': 'mic/page',
  'agenda-item': 'calendar/list',
  'action-item-owner': 'check/user',
  'escalation-clock': 'bell/timer',
  'ticket-parent': 'tag/up',
  'ticket-dependent': 'tag/nodes',
  'canned-response': 'chat/disk',
  'customer-sentiment': 'chat/heart',
  'agent-availability': 'headset/eye',
  'customer-feedback-loop': 'chat/rotate',
  'help-article-gap': 'book/question',
  'duty-roster': 'calendar/shield',
  'call-disposition': 'phone/list',
  'caller-verification': 'phone/check',
  'shared-inbox-rules': 'tray/sliders',
  'incident-bridge': 'phone/users',
  'maintenance-announcement': 'tool/bell',
  'broadcast-approval': 'audio/check',
});

export const { icons } = pack;
export default pack;
