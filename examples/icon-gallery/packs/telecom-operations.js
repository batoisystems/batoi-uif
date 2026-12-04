import { definePack } from './define.js';

const pack = definePack("telecom-operations", "Telecom infrastructure and operations", "Industry", "domain", ["telecom","network","infrastructure"], {
  "fiber-splice": "M3 6h6v5H3zm12 7h6v5h-6zM9 8l6 7m-7-2 2-2m3 4 2-2",
  "signal-survey": "M4 17h16M7 14v-2m4 2V9m4 5V6m4 8V4m-15 16h16",
  "carrier-circuit": "M3 5h6v6H3zm12 8h6v6h-6zM9 8h9v5M6 11v5h9",
  "rack-unit": "M4 4h16v16H4zm0 5h16m-16 5h16m-13-7h.1m0 5h.1m0 5h.1m3-10h7m-7 5h7m-7 5h7",
  "server-fan": "M4 4h16v16H4zm8 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm0 0c-4-5-7 1-2 2m4 0c4-5 7 1 2 2m-4 0c4 5-3 7-3 2",
  "service-degradation": "M3 5h18v14H3zm3 9 4-4 3 3 4-2m-1 3 2 2 2-2",
  "thermal-throttling": "M7 14V6a2 2 0 0 1 4 0v8a4 4 0 1 1-4 0Zm2-5v7m6-8h5m-5 4h4m-4 4h3",
}, {
  'fiber-distribution': 'cable/split',
  'cabinet-patch-panel': 'cable/grid',
  'optics-transceiver': 'antenna/eye',
  'wireless-sector': 'antenna/map',
  'cellular-backhaul': 'antenna/arrow',
  'dead-zone': 'antenna/cross',
  'network-segment': 'nodes/layers',
  'carrier-peering': 'nodes/handoff',
  'route-advertisement': 'map/bell',
  'circuit-failover': 'cable/rotate',
  'server-rail': 'server/rail',
  'patch-window': 'chip/calendar',
  'maintenance-ticket': 'tool/tag',
  'packet-capture': 'nodes/camera',
  'bandwidth-shape': 'wave/sliders',
  'link-aggregation': 'cable/merge',
  'ingress-gateway': 'gate/back',
  'egress-gateway': 'gate/up',
  'edge-node': 'nodes/pin',
  'edge-cache': 'disk/pin',
  'health-probe': 'wave/eye',
  'dead-letter-queue': 'tray/bell',
  'traffic-mirror': 'wave/compare',
  'interface-errors': 'screen/alert',
  'optical-power': 'bolt/eye',
});

export const { icons } = pack;
export default pack;
