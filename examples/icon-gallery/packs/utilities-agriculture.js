import { definePack } from './define.js';

const pack = definePack("utilities-agriculture", "Utilities climate and agriculture", "Industry", "domain", ["utilities","farming","climate","energy"], {
  "meter-tamper": "M4 5h16v14H4zm3 9a5 5 0 0 1 10 0m-5 0 3-3M3 20 21 4",
  "transformer-load": "M4 4h16v16H4zm4 3c5 0 5 2 0 2 5 0 5 2 0 2 5 0 5 2 0 2 5 0 5 2 0 2m7-6v7",
  "solar-inverter": "M3 5h18v14H3zm3 3h4v4H6zm6 0h6m-6 4h6m-12 4c2-4 4 4 6 0s4 4 6 0",
  "water-quality-sample": "M11 3S5 10 5 14a6 6 0 0 0 10 4.5M11 3s3 3.5 4.5 6.5m-5 5 3 3 6-6",
  "irrigation-zone": "M4 18h16m-8 0V8m-1 0h2m-4 2-4 3m10-3 4 3m-12 2v1m5-4v2m5 1v1",
  "soil-moisture": "M3 15h18M5 18l3 1 4-1 4 1 3-1m-7-14s-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6",
  "emission-factor": "M3 18h16m-14-1V9l4 2V7l4 2v8m3-11h4m-4 3h3m-3 3h2",
}, {
  'meter-replacement': 'meter/rotate',
  'smart-meter-gateway': 'meter/plug',
  'service-disconnection': 'cable/cross',
  'service-reconnection': 'cable/link',
  'outage-map': 'bolt/map',
  'outage-restoration': 'bolt/rotate',
  'distributed-generation': 'bolt/nodes',
  'battery-storage': 'battery/box',
  'breaker-panel': 'bolt/grid',
  'feeder-line': 'bolt/cable',
  'grid-intertie': 'grid/swap',
  'substation-bay': 'bolt/door',
  'leak-detection': 'drop/search',
  'valve-isolation': 'pipe/lock',
  'pipe-burst': 'pipe/alert',
  'catchment-area': 'drop/map',
  'wastewater-basin': 'drop/tray',
  'crop-cycle': 'leaf/clock',
  'harvest-window': 'leaf/calendar',
  'greenhouse-zone': 'house/leaf',
  'livestock-tag': 'livestock/tag',
  'grazing-rotation': 'livestock/rotate',
  'seed-lot': 'leaf/box',
  'grain-silo': 'leaf/building',
});

export const { icons } = pack;
export default pack;
