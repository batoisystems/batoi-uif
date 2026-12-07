import { definePack } from './define.js';

const pack = definePack("governed-ai", "Governed AI and approvals", "Usage", "admin-security", ["agent","AI","MCP","evidence"], {
  "agent-run-trace": "M3 3h6v6H3zm12 12h6v6h-6zM6 9v9h9m2-14 1 2 2 1-2 1-1 2-1-2-2-1 2-1z",
  "agent-session-scope": "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4m-8-9a4 4 0 1 0 8 0 4 4 0 0 0-8 0Zm1 6h6",
  "agent-tool-consent": "M5 11V6l7-3 7 3v5c0 4-2.6 7.2-7 9.5C7.6 18.2 5 15 5 11ZM8.5 11.5l2.5 2.5 4.5-5",
  "agent-tool-arguments": "M8 4H6v3l-2 2 2 2v7h2m8-14h2v3l2 2-2 2v7h-2m-6-10h4m-4 4h4m-4 4h2",
  "agent-run-cancel": "M3 9l3 3-3 3m10-8 8 10m0-10-8 10",
  "agent-run-retry": "M3 7l5 5-5 5m8-7a5 5 0 1 1 0 5m0-9v4h4",
  "agent-run-timeout": "M3 7l5 5-5 5m7.5-5a5.5 5.5 0 1 0 11 0 5.5 5.5 0 0 0-11 0ZM16 9v3l2 1.5",
  "handoff-to-human": "M3 9h7m-3-3 3 3-3 3m7.5-4.5a3 3 0 1 0 6 0 3 3 0 0 0-6 0ZM12 20v-1a5.5 5.5 0 0 1 10-3.2",
  "prompt-diff": "M3 4h7v11H6l-3 3zm11 0h7v11h-3l-4 3zm-9 5h3m8 0h3m-1.5-1.5v3",
  "prompt-variable": "M3 4h18v13h-9l-5 4v-4H3zm5 4 6 6m0-6-6 6m8-5h2m-2 4h2",
  "output-schema": "M4 4h8v5H4zm4 5v4m-4 4h6v4H4zm10 0h6v4h-6zm-7-4h10v4M15 5h5m-5 3h3",
  "output-citation": "M3 4h13v13H3zm4 4h6m-6 4h4m5 5 2-2m-5 1-1 1a2.5 2.5 0 0 0 4 3l1-1m0-5 1-1a2.5 2.5 0 0 1 4 3l-1 1",
  "retrieval-scope": "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4m-8-9a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm5 2 3 3",
  "model-fallback": "M3 4h6v6H3zm12 10h6v6h-6zM6 10v7h9m-3-3 3 3-3 3m3-16h6m-6 4h6",
  "token-budget": "M3 14a9 9 0 1 1 18 0v3H3zm9-7v3m-6 1 2 1m10-1-2 1m-4 4 3-3M7 21h10",
  "eval-scorecard": "M5 3h14v18H5zm3 5 1.5 1.5L11 7m2 1h3m-8 6 1.5 1.5 1.5-2.5m2 1h3m-2 4h2",
  "eval-regression": "M3 4v16h18M5 9l5 2 4-1 5 6m-4 0h4v-4m-13 0h3m-2 3h3",
  "prompt-library": "M4 4h13v13H4zm3 3h7m-7 4h5m5-3h3v12H7v-3",
  "system-instruction": "M3 5h18v14H3zm4 5 2 2-2 2m5-3h5m-5 3h3m-3-7h5",
  "structured-output": "M6 5H4v14h2m12-14h2v14h-2M8 8h8v3H8zm0 5h8v3H8z",
  "output-grounding": "M4 5h16v13H4zm3 4h10m-10 3h6m-6 3h4m0 3v3m-3 0h6",
  "retrieval-result": "M4 4h12v15H4zm3 4h6m-6 4h4m2 2a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm5 2 3 3",
  "rerank-results": "M3 6h10m-10 6h8m-8 6h10m3-13v13m-2-11 2-2 2 2m3 9-2 2-2-2m2 2V5",
  "knowledge-index": "M3 5h18v14H3zm5 0v14m4-10h6m-6 3h6m-6 3h3",
  "model-comparison": "M3 5h8v14H3zm10 0h8v14h-8zm-8 10 2-4 2 2m6 2 2-2 2-4",
  "response-stream-stop": "M4 5h16v14H4zm3 5h4m-4 4h3m4-5h4v6h-4z",
  "tool-result-verify": "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm3 3.5 2.5 2.5L7 14.5m6-2 2 2 3.5-4.5",
  "evidence-review": "M11 20H5V4h9l4 4v2m-4-6v4h4M8 9h2m-2 4h1m3 2a3.5 3.5 0 1 0 7 0 3.5 3.5 0 0 0-7 0Zm6 2.5 3 3",
}, {
  'model-quota': 'chip/meter',
  'model-routing-override': 'chip/branch',
  'model-retirement': 'chip/down',
  'provider-outage': 'cloud/cross',
  'eval-dataset': 'db/flask',
});

export const { icons } = pack;
export default pack;
