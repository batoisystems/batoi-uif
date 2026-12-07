import { definePack } from './define.js';

const pack = definePack("analytics-quality", "Analytics and data quality", "Usage", "charts", ["analytics","dashboard","data quality"], {
  "period-comparison": "M4 4h16v16H4zm0 5h16M8 3v3m8-3v3m-8 7h3v4H8zm5-2h3v6h-3z",
  "observation-window": "M3 5h18v14H3zm4 3v8m10-8v8m-7-3h4m-2-2v4",
  "cohort-retention-grid": "M3 4h18v16H3zm0 5h18M3 14h18M9 4v16m6-16v16M6 7h.1m6 5h.1m6 5h.1",
  "funnel-dropoff": "M4 4h16l-3 5H7zm3 5 3 5h4l3-5m-7 5v3l4 2v-5m3 0h4m-2-2 2 2-2 2",
  "forecast-interval": "M3 4v16h18M5 16l6-4m0 0 9-5m-9 5 9-1m-9 1 9 3",
  "missing-observation": "M3 4v16h18M5 15l4-5m7 2 4-5m-8 4h1m-1 3h1",
  "metric-freshness": "M3 18h11M5 15v-4m4 4V8m6-3a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Zm0 2v2l2 1",
  "drillthrough-filter": "M3 5h18l-7 7v4l-4 2v-6zm11 13h6m-3-3 3 3-3 3",
  "source-verification": "M3 6a5 2 0 1 0 10 0 5 2 0 0 0-10 0Zm0 0v8c0 2 4 3 7 2m3-10v4m1 6 2 2 5-6",
  "data-dictionary": "M3 5c3-2 6-2 9 0 3-2 6-2 9 0v14c-3-2-6-2-9 0-3-2-6-2-9 0zM12 5v14m-6-9h3m6 0h3m-12 4h2m7 0h3",
  "moving-average": "M3 4v16h18M5 16l4-7 4 4 6-8m-14 9 4-2 4-2 6-3",
  "reference-line": "M3 4v16h18M5 13h15m-14 4v-2m4 2V9m4 8v-4m4 4V7",
  "threshold-band": "M3 4v16h18M5 9h15m-15 5h15m-14 3 4-5 4 1 5-6",
  "outlier-label": "M3 4v16h18M6 15h.1m3 0h.1m-1-4h.1m4 2h.1m3-7h.1m0 0 4-3m-2 0h2v2",
  "insufficient-sample": "M3 4v16h18M7 16h.1m4-4h.1m5 4h.1m1-10v4m0 2h.1",
  "confidence-band": "M3 4v16h18m-15-3 4-6 4 1 4-6m-12 8 4-5 4 1 4-5m-12 14 4-5 4 1 4-6",
  "effect-size": "M3 4v16h18M6 17V9h3v8zm8 0V7h3v10zm-5-5h5m-2-2 2 2-2 2",
  "stacked-percent": "M3 5h18v14H3zm2 4h6v6H5zm6 0h4v6h-4zm4 0h4v6h-4z",
  "metric-definition": "M4 4h16v16H4zm3 4h9m-9 4h5m-5 4h8m-1-4h2m-1-1v2",
  "metric-annotation": "M4 5h16v14H4zm3 11 4-4 3 1 4-5m-5 2h5V6",
  "suppressed-value": "M4 6v13h16M7 15v-4m4 4V8m5 7v-3M4 20 20 4",
  "metric-owner": "M3 5v14h9m-6-3v-3m3 3V9m5 1a2.5 2.5 0 1 0 5 0 2.5 2.5 0 0 0-5 0Zm-2 10v-1a4.5 4.5 0 0 1 9 0v1",
}, {
  'retention-curve': 'chart/clock',
  'data-lineage-field': 'db/nodes',
  'sample-weight': 'chart/weight',
  'distribution-compare': 'chart/compare',
  'rank-change': 'list/trend',
  'sparkline-neutral': 'sparkline/minus',
  'per-capita-normalize': 'chart/user',
  'metric-breakdown': 'chart/split',
  'metric-reconciliation': 'chart/check',
  'join-cardinality': 'db/compare',
});

export const { icons } = pack;
export default pack;
