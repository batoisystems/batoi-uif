# Batoi UIF Security Model

Batoi UIF is a browser UI framework. It does not replace server-side authorization, validation, escaping, rate limiting, audit logging, or privileged tool governance.

## Trust Boundary Inventory

[`security-boundaries.json`](../security-boundaries.json) is the machine-readable package inventory for HTML, URL, selector, navigation, network, realtime, storage, service-worker, and privileged-authority boundaries. Every framework package must appear, including packages with no executable trust boundary. `npm run verify:release` rejects missing packages, unknown categories, and missing policy summaries so new packages cannot bypass classification.

## Trusted HTML Boundary

Batoi UIF supports server-rendered partial HTML for RAD applications. This is intentional: `data-uif="ajax"`, form swaps, route partials, remote table HTML, and chart drilldown targets may receive HTML from the server.

Treat these responses as trusted server output:

- Generate them on a governed backend.
- Escape user-controlled data before including it in HTML.
- Do not pass unreviewed third-party HTML into swap responses.
- Use Content Security Policy where possible.
- Keep destructive and privileged operations server-side.

The shared DOM helpers make this boundary explicit:

- `setText()` renders text safely.
- `appendTextElement()` creates a text-backed element.
- `sanitizeHTML()` parses a limited safe subset and strips blocked tags, event handlers, and unsafe URLs.
- `setSafeHTML()` renders that limited subset for non-authoritative UI snippets.
- `setTrustedHTML()` refuses HTML unless marked as trusted.
- `swapTrustedHTML()` performs intentional server-rendered HTML swaps.

## URL and Origin Policy

`@batoi/uif-dom` provides `isSafeURL()` for context-aware URL checks. Link contexts permit governed web, email, telephone, fragment, and relative URLs. Image, network, and navigation contexts use narrower protocol defaults and reject protocol-relative URLs, control characters, and unsafe schemes.

RAD requests are same-origin by default. A specific source element may opt into an approved cross-origin endpoint with `data-uif-allow-cross-origin="true"`; the remote server must still enforce CORS, authentication, authorization, CSRF protections where applicable, and response integrity. RAD response redirects remain same-origin.

Malformed target selectors resolve to no target instead of stopping framework initialization.

RAD, router, chart, realtime, table, form, push, and service-worker network/navigation URLs are same-origin by default. Approved cross-origin chart, realtime, table, form, and RAD sources require `data-uif-allow-cross-origin="true"`; programmatic router, chart, and table options expose the equivalent explicit flag. Push and service-worker endpoints remain same-origin. WebSocket `ws:`/`wss:` origins are compared with their HTTP/HTTPS page equivalents.

Register cross-origin capabilities centrally before enabling a cross-origin package option or declarative flag. Capabilities bind an exact origin to a normalized path boundary and one or more contexts; wildcard origins and credential-bearing URLs are rejected:

```ts
configureURLCapabilities({
  enforce: true,
  capabilities: [{ origin: 'https://data.example.com', pathPrefix: '/public/', contexts: ['network'] }],
});
```

Per-element and programmatic cross-origin flags express intent only. They cannot grant access by themselves: the requested origin, path boundary, and URL context must match a registered capability even when global capability enforcement is disabled. Global `enforce: true` additionally applies capability checks to callers that request a permissive URL policy without an explicit package flag.

## Trusted Types and CSP

Applications that enforce Trusted Types can register their governed policy once. UIF routes shared safe and trusted HTML sinks through that policy:

```ts
import { configureTrustedTypes } from '@batoi/uif-dom';

const policy = window.trustedTypes?.createPolicy('batoi-uif', {
  createHTML: (html) => html,
});

configureTrustedTypes(policy ?? null);
```

The policy callback must not be used as a sanitizer. `setSafeHTML()` still applies UIF's allowlist before rendering; `setTrustedHTML()` remains restricted to explicitly trusted, governed server output.

Framework-owned rendering in the editor, charts, dashboard, desktop shell, icons, and query helpers also passes through the registered policy. The following public string APIs intentionally retain trusted-HTML semantics for compatibility and must not receive untrusted user, model, feed, or tool output:

- `UIFQuery.html()`, string `append()`/`prepend()`, and `fragment()`.
- `DashboardWidget.html` for custom widgets.
- `DesktopShellOptions.bodyHtml`.

Use text nodes or `setSafeHTML()` when the source is not already governed. Registering a permissive Trusted Types policy does not make these values safe.

A practical CSP baseline should start with `default-src 'self'`, narrow `script-src`, `style-src`, `img-src`, `connect-src`, and `frame-src` for the application, and add `require-trusted-types-for 'script'` plus an application-specific `trusted-types` policy name when browser support and deployed code have been verified. Do not copy a CSP verbatim without accounting for the application's real asset, API, WebSocket, and image origins.

## Safe-by-Default Rendering

Dynamic text in forms, realtime feeds, AI UI, MCP UI, and generated remote table rows is rendered as text by default. Markup in server error messages, feed payloads, model output, or tool payloads should appear as text unless the consuming app explicitly chooses a trusted HTML path.

Remote table payloads require an object response and enforce default row, column, cell-text, and trusted-HTML render limits. JSON row values are converted to bounded text. HTML row payloads remain explicitly trusted server output and are length-bounded, not sanitized; applications must generate them on an authorized backend. Keyed stale loads cannot delete ownership of a newer active request.

Router partials are same-origin by default, capped at 1,000,000 HTML characters, keyed so stale navigation is cancelled, and committed to history only after a successful current load. Asynchronous route guards prevent native navigation before awaiting application policy. Route HTML remains trusted server output.

RAD responses accept envelope versions 1 and 2 when a version is supplied. Envelopes are object-only, trusted HTML is capped at 1,000,000 characters, event/action/error collections are bounded, and actions are limited to toast, focus, and same-origin redirect UI behavior. These browser checks do not authorize the underlying request or action; server permissions, validation, CSRF, replay protection, and audit remain authoritative.

Realtime remote payloads default to a 1 MB browser limit and are rejected before subscriber delivery when oversized or unserializable. Reconnect attempts are bounded, jittered, capped, and suspended while the document is hidden. These browser controls do not replace server message limits, authentication, channel authorization, rate limiting, replay controls, or connection quotas.

Rich editor content uses the shared allowlist sanitizer at initial value, programmatic value, paste, generated-fragment, and source-to-rich boundaries. This browser cleanup is a user-experience and defense-in-depth control; applications must still sanitize and validate submitted HTML on the server.

Form validation is advisory browser feedback. The server must repeat validation and authorization for every submission. UIF renders validation messages as text, bounds server error maps, rejects unsafe action URLs, catches malformed response target/focus selectors, and cancels stale validation and submission work. Cross-origin form actions require an explicit declarative opt-in and remain subject to CORS, CSRF, credential, and server authorization policy.

Network retries are bounded to 10 and apply automatically only to `GET`, `HEAD`, and `OPTIONS`. Mutation retries require the programmatic request option `idempotent: true` and should be enabled only when the server contract provides an idempotency key or equivalent replay protection. Permanent 4xx failures are not retried; transient network, 408, 429, and 5xx failures may be. Request interceptors cannot replace UIF's cancellation signal.

Caller abort signals are composed with UIF timeout/key cancellation rather than replaced. Progress-aware XHR uploads enforce timeout, external abort, CSRF headers, credential mode, and HTTP success status, and return normalized status/data on server rejection. Applications must still enforce upload size, media type, content inspection, authorization, storage naming, and malware controls on the server.

Periodic data connectors never overlap their own polling work, use a minimum 250 ms interval, cancel an active request on teardown, and emit `uif:connector-error` for non-abort failures. Connector endpoints and transforms remain application trust boundaries.

## Local Persistence

`createLocalStore()` namespaces data, records a schema version, validates keys, bounds individual values/import size and entry count, reports malformed persisted JSON explicitly, and validates imports before replacing existing data. Its `indexeddb` driver uses a versioned database, transactional migration callback, atomic imports, and explicit failure when IndexedDB is unavailable. `createAdvancedStore()` and `createArtifactStore()` persistence use versioned envelopes, retain version-one legacy-object compatibility, bound serialized payload size, and expose `onPersistError` so inaccessible, malformed, mismatched, circular, or quota-failed storage does not abort in-memory state updates.

Local and session storage are application convenience stores, not secure credential stores. Do not persist access tokens, secrets, regulated records, private tool payloads, or authorization state there. Server authorization remains authoritative, and applications own migration decisions when changing `version` or `persistVersion`.

Persisted sync and PWA offline work must be idempotent, bounded, principal-partitioned, and time-limited. `createSyncQueue()` supports ownership, expiry, conflict resolution, capacity, retry limits, and owner-scoped cleanup. `queueOfflineTask()` supports owner-scoped flushing/cleanup and expiry, emitting `uif:offline-expired` without running stale work. These client-side controls do not replace server authentication, authorization, replay protection, or conflict validation.

Applications with authenticated preferences should call `configureStoragePartition({ applicationId, tenantId, principalId })` before mounting components. UIF then prefixes component preference keys by application, tenant, and principal. Call `clearStoragePartition()` during sign-out, and configure the new partition before mounting after an account or tenant change. With no configured partition, legacy v2 keys remain unchanged for compatibility. Partition identifiers and stored values are still untrusted browser data and never confer authorization.

Desktop preference storage falls back to process-memory preferences when local storage is unavailable, malformed, or full. Malformed dashboard and desktop declarative JSON leaves server-rendered fallback content intact and emits `uif:dashboard-error` or `uif:desktop-error`.

## PWA And Offline Data

- Service worker scripts and scopes must be same-origin. `registerServiceWorker()` defaults `updateViaCache` to `none` so browsers check the worker script directly.
- The public-asset worker template starts with an empty allowlist and an app-scoped cache. Only allowlisted same-origin asset GETs are eligible. Fetch these without credentials and cache only successful, non-redirected responses marked `Cache-Control: public` that are not private, no-store, or no-cache and do not vary on credentials. Do not add authenticated HTML, tenant JSON, or user-specific URLs.
- The Mobile PWA example explicitly opts in to a separate worker that precaches only a public offline explanation and does not cache account or task data.
- Queue only operations that are explicitly idempotent. `queueOfflineTask()` requires `{ idempotent: true }`, bounds the in-memory queue to 100 entries, deduplicates optional keys, and limits retries.
- Offline tasks are memory-only and disappear on navigation. Applications that persist offline work must protect sensitive data, partition it by authenticated user and tenant, expire it, and clear it on sign-out.
- An update callback indicates that a worker is waiting; the application controls when to message that worker or reload. Dispose update and network listeners when their owning UI is removed.
- Push subscription helpers require browser support, granted notification permission, and `userVisibleOnly: true`. Subscription storage, audience authorization, expiry, topic access, rate limits, and delivery payload validation remain server responsibilities.
- The in-app notification feed retains at most 100 entries and truncates messages at 10,000 characters. Treat notification `data` as untrusted application data and render it as text unless independently validated.

## AI and MCP UI Limits

AI response, result, history, assistant-thread, source, artifact, feedback, retry, usage, and streaming surfaces accept configurable character/item limits and render content as text. Agent envelopes are provider-neutral and versioned; unknown versions fail closed with a compatibility notice. A limited stream stops accepting chunks and rejects duplicate or out-of-order sequence numbers. MCP review rendering bounds list items and serialized payload/result previews, handles circular data as text, and never interprets model or tool content as HTML.

Governed tool reviews may carry `requestId`, `expiresAt`, and `auditRef`. Expired approvals emit `uif:tool-expired`; accepted/rejected review decisions become one-shot in the UI and include correlation metadata in the server-mediated event. These are browser indicators only. The server must independently enforce request identity, expiry, nonce/replay protection, permissions, confirmation policy, execution status, and authoritative audit references.

`createGovernedAgentTransport()` and `createGovernedToolTransport()` communicate only with an application gateway, default to same-origin credentials, support CSRF headers and cancellation, disable automatic mutation retries, and validate every returned agent envelope. They do not connect to model providers or MCP servers and carry no credentials for those systems.

## Privacy-Safe Diagnostics

Diagnostics are disabled by default. `configureDiagnostics()` enables local `uif:diagnostic` events or an application callback with a fixed metadata-only shape: package, component, version, code, phase, recoverability, duration bucket, correlation reference, and timestamp. UIF does not transmit diagnostics. Prompt text, model output, tool payloads/results, editor/form content, identities, workspace names, storage values, and secret-bearing URLs are not fields in the diagnostic contract.

## AI and MCP Boundaries

Browser-side AI and MCP packages are UI-only. They may render:

- launchers
- prompt panels
- approval cards
- progress states
- streamed text
- result previews
- audit timelines

They must not directly perform:

- database access
- file writes
- GitHub commits
- deployments
- email sending
- payment actions
- MCP server invocation
- credential handling
- permission decisions
- authoritative audit logging

Those operations belong in Batoi RAD or another governed backend.

## Client Confirmation Is Not Authorization

`data-uif-confirm` and irreversible approval prompts are useful user-experience safeguards. They are not authorization controls. The server must still verify identity, permissions, CSRF protection, request integrity, and policy compliance.

## Recommended App Controls

- Keep `dist/` assets pinned by version.
- Serve UIF over HTTPS.
- Use CSRF protection for state-changing requests.
- Prefer same-origin URLs for `data-uif-src`.
- Treat `data-uif-allow-cross-origin="true"` as a reviewed exception, not a general compatibility switch.
- Validate all incoming form and AJAX payloads server-side.
- Escape all user-controlled data before rendering server partials.
- Emit server-side audit records for tool approvals and destructive actions.
