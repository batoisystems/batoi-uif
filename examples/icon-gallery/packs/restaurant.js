import { definePack } from './define.js';

const pack = definePack("restaurant", "Restaurant and food service", "Industry", "domain", ["restaurant","dining","kitchen","Flex"], {
  "table-reservation": "M3 9h18v3H3zm4 3v7m10-7v7m-8-15h6v5H9zm1 0V3m4 1V3",
  "table-turnover": "M4 7h12v3H4zm2 3v8m8-8v8m5-12a6 6 0 0 1 1 10m-3-1 3 1 1-3",
  "waitlist-party": "M4 5h16v14H4zm4 4h1m-1 4h1m-1 3h1m3-7h5m-5 4h3m-3 3h4",
  "host-stand": "M4 9h16l-2 4H6zm4 4v7m8-7v7M9 5h6v4H9z",
  "order-course": "M3 16h18M5 15a7 7 0 0 1 14 0M12 7V5m-6 14h12",
  "menu-allergen": "M4 4h15v16H4zm3 4h5m-5 4h3m-3 4h3m6-6 4 7h-8zm0 2v1m0 2h.1",
  "kitchen-ticket": "M5 4h14v17l-2-2-2 2-3-2-2 2-2-2-3 2zm3 5h8m-8 3h8m-8 3h5",
  "temperature-log": "M5 4h12v16H5zm3 4h5m-5 4h3m4 2V6a1.5 1.5 0 0 1 3 0v8a3 3 0 1 1-3 0Zm1.5-5v7",
  "ingredient-trace": "M4 5h6v6H4zm10 0h6v6h-6zm-5 11h6v5H9zM7 11v3h10v-3m-5 3v2",
}, {
  'service-section': 'table/layout',
  'cover-count': 'table/users',
  'order-modifier': 'plate/sliders',
  'menu-item-sold-out': 'book/cross',
  'specials-board': 'chef/star',
  'menu-time-window': 'book/clock',
  'seat-order': 'chair/plate',
  'split-check': 'page/split',
  'kitchen-display': 'chef/screen',
  'queue-expedite': 'tray/bolt',
  'cook-station': 'chef/pin',
  'meal-prep': 'plate/gear',
  'batch-prep': 'chef/box',
  'recipe-yield': 'book/chart',
  'portion-scale': 'utensil/weight',
  'prep-shelf-life': 'chef/timer',
  'food-safety-check': 'thermometer/check',
  'ingredient-substitution': 'leaf/swap',
  'food-waste': 'plate/cross',
  'tray-service': 'tray/utensil',
  'pickup-shelf': 'shop/tray',
  'delivery-handoff': 'truck/handoff',
  'gratuity': 'money/heart',
});

export const { icons } = pack;
export default pack;
