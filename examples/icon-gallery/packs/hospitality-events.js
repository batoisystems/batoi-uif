import { definePack } from './define.js';

const pack = definePack("hospitality-events", "Hospitality travel and events", "Industry", "domain", ["hotel","travel","conference"], {
  "hotel-checkin": "M4 9h16v11H4zm3 0V4h10v5m-9 5 2 2 5-5",
  "room-key-card": "M3 7h18v10H3zm3 4a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm4 0h6m-2 0v3m2-3v2",
  "room-ready": "M4 6v11m16-7v7M4 14h16M7 7h4v3H7zm6 0 2 2 4-4",
  "guest-folio": "M5 4h14v16H5zm3 4h3m-3 4h8m-8 4h8m-3-9h3m-1-1v3",
  "luggage-storage": "M4 7h16v13H4zm4 0V4h8v3m-8 3v7m8-7v7",
  "boarding-zone": "M3 5h18v14H3zm5 3v8m-2-6h4m-4 4h4m3-3h4m-2-2 2 2-2 2",
  "event-badge": "M6 6h12v14H6zm3 0 2-3h2l2 3m-5 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0Zm-1 6c1-2 5-2 6 0",
}, {
  'room-block': 'bed/grid',
  'room-inspection': 'bed/search',
  'room-out-of-order': 'bed/cross',
  'housekeeping-cart': 'cart/bed',
  'linen-count': 'layers/list',
  'guest-request': 'bed/chat',
  'room-upgrade': 'bed/up',
  'late-checkout': 'door/clock',
  'luggage-tag': 'luggage/tag',
  'shuttle-reservation': 'truck/calendar',
  'group-itinerary': 'map/users',
  'itinerary-change': 'map/rotate',
  'electronic-ticket': 'tag/mobile',
  'arrival-gate': 'plane/gate',
  'departure-delay': 'plane/clock',
  'baggage-claim': 'luggage/arrow',
  'badge-reprint': 'badge/disk',
  'session-capacity': 'users/clamp',
  'exhibitor-booth': 'shop/flag',
  'sponsor-tier': 'star/coins',
  'venue-entrance': 'gate/arrow',
  'event-checkpoint': 'flag/check',
  'event-credential': 'badge/calendar',
  'event-liability-waiver': 'page/hand',
});

export const { icons } = pack;
export default pack;
