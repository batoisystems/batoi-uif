import { definePack } from './define.js';

const pack = definePack("data-integrations", "Data engineering and integrations", "Usage", "devices", ["integration","connector","ETL","data"], {
  "connector-catalog": "M3 4h18v16H3zm0 5h18m-14 5h4m-3-2v4m5-4v4m0-2h4",
  "connector-binding": "M3 6h6v6H3zm12 6h6v6h-6zM9 9h3v6h3m-1-10 2-2 2 2",
  "connector-backfill": "M4 5h16v14H4zm0 4h16m-4 5H8m3-3-3 3 3 3",
  "ingestion-watermark": "M3 16h18M6 10l6 5 6-5m-6 5V4m-6 15h12",
  "schema-registry": "M4 4h16v16H4zm4 4h8v3H8zm0 6h3v3H8zm5 0h3v3h-3z",
  "schema-conflict": "M3 4h13v9H3zm7 9v4m-5 0h10m3-6v5m0 3h.1",
  "change-data-capture": "M3 5h10v14H3zm3 4h4m-4 4h4m6 0 2-2 2 2m-2-2v8m-2-2 2 2 2-2",
  "query-timeout": "M3 5h14v14H3zm4 5 3 2-3 2m6 1a4 4 0 1 0 8 0 4 4 0 0 0-8 0Zm4-2v2l1 1",
  "stream-checkpoint": "M3 7h6m-6 5h15m-15 5h6m2-12v14m0-13h7l-2 3 2 3h-7",
  "webhook-signature": "M4 6h6v6H4zm10 6h6v6h-6zM7 12v3h7m-2 4 2 2 5-5",
  "webhook-delivery-attempt": "M3 6h12v9H3zm0 0 6 5 6-5m2 3h4m-2-2 2 2-2 2m-12 7h9",
}, {
  'source-connection': 'db/plug',
  'connector-install': 'plug/down',
  'connector-credential-expiry': 'plug/timer',
  'ingestion-paused': 'tray/pause',
  'ingestion-dead-letter': 'tray/cross',
  'schema-mapping': 'grid/map',
  'schema-evolution': 'grid/rotate',
  'data-contract': 'db/page',
  'record-deduplication': 'db/merge',
  'data-freshness': 'db/clock',
  'data-retention-window': 'db/calendar',
  'data-pseudonymization': 'db/mask',
  'data-tokenization': 'db/tag',
  'materialized-view': 'db/eye',
  'query-parameter': 'terminal/sliders',
  'query-plan': 'terminal/map',
  'replica-lag': 'server/clock',
  'dataset-snapshot': 'db/camera',
  'dataset-delta': 'db/swap',
  'partition-prune': 'db/filter',
  'event-replay': 'nodes/rotate',
  'idempotency-key': 'nodes/key',
});

export const { icons } = pack;
export default pack;
