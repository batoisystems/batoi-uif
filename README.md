<p align="center">
  <img src="docs/assets/logo/uif-mono.svg" width="72" alt="Batoi UIF">
</p>

<h1 align="center">Batoi UIF</h1>

<p align="center">Dependency-free Unified Interface Framework</p>

Batoi UIF is a dependency-free frontend application interface framework for server-rendered, progressive, mobile-ready, real-time, AI-enabled web applications.

It is designed as the frontend foundation for Batoi RAD and as a future open-source framework for HTML-first applications that need app-like behavior without shipping a large runtime stack.

> Stable release: **Batoi UIF 4.2.0**. The 3.1-compatible facade remains available.

## UIF 4 selective runtime

The new selective entry mounts only requested controls. The essential deployment
uses `dist/v4/essential.js` and `dist/v4/essential.css`; importing alone does not
start it. Keep an external bootstrap for strict CSP:

```js
import { startEssential } from '/assets/uif/v4/essential.js';
const app = startEssential(document);
// app.refresh(changedSubtree) after application-owned swaps; app.destroy() on teardown.
```

See [architecture and migration](docs/v4-architecture.md),
[theme authoring / CLI / local MCP](docs/theme-authoring.md),
[canonical example](examples/v4-essential/), and
[generated component contracts](docs/generated/v4-components.md).
Theme authoring tools remain experimental and local-only. Hosted AI connectors,
asset materialization and broader contract consolidation remain roadmap work.
The owner directed stable publication before Batoi testing-team acceptance;
manual assistive-technology/device and real RADX integration testing are deferred,
not claimed as passed. See the [release scope and limitations](docs/compatibility-and-release-policy.md#40-release-scope).
The full distribution below is the compatibility option, not the smallest include.

## Browser Distribution

Batoi UIF is available as plain JavaScript and CSS files for direct use in server-rendered apps, Batoi RAD apps, PHP apps, and static HTML pages. No TypeScript, bundler, jQuery, Bootstrap, Tailwind, React, Vue, or other runtime library is required in the consuming application.

Build output:

```text
dist/uif.esm.js
dist/uif.iife.js
dist/uif.css
```

ES module usage:

```html
<link rel="stylesheet" href="/assets/uif/uif.css" />
<script type="module" src="/assets/app-bootstrap.js"></script>
```

In `app-bootstrap.js`, import `start` from `/assets/uif/uif.esm.js` and call
`start(document)`. Loading an ESM file without calling startup does not enhance HTML.

Classic script usage:

```html
<link rel="stylesheet" href="/assets/uif/uif.css" />
<script src="/assets/uif/uif.iife.js"></script>
<script>
  BatoiUIF.autoStart();
</script>
```

For PHP, RAD, and other server-rendered pages, `BatoiUIF.autoStart()` initializes common `data-uif` components, forms, editors, tables, charts, icons, animations, typed text, event actions, RAD AJAX actions, realtime regions, push controls, mobile shells, AI actions, and MCP approval widgets without a bundler.

For browser-local state, `createArtifactStore()` provides persistence, undo/redo, reset, and JSON import/export. The [Local Operations Board](examples/local-operations-board/) demonstrates these features with UIF components and charts.

## Positioning

Batoi UIF is not a Bootstrap clone, a jQuery replacement, a React/Vue/Angular competitor, a Chart.js replacement, or a native mobile framework.

It is a modular, browser-native interface foundation for RAD-built applications:

- HTML-first, JavaScript-enhanced
- Zero runtime dependencies
- Server-rendering friendly
- Progressive and mobile-first
- Token-driven and themeable
- Accessible by default
- Real-time and push-ready
- AI/MCP interface-ready
- RAD-native

## Dependency Policy

Framework packages under `packages/*` must not depend on external runtime libraries. Browser-facing output should use only HTML, CSS, JavaScript, SVG, and standard browser APIs.

Do not add runtime dependencies such as Bootstrap, jQuery, Chart.js, D3, ECharts, ApexCharts, Highcharts, Animate.css, Tailwind, React, Vue, Angular, Axios, Lodash, Moment, or third-party runtime UI, charting, animation, AJAX, or state packages.

Development tools are allowed for building, testing, linting, formatting, documentation, and packaging. The target toolchain is npm workspaces, TypeScript, tsup or equivalent small bundler, Vite for docs/playground, Vitest, ESLint, and Prettier.

## Source Model

The target implementation uses TypeScript as framework source and distributes plain JavaScript and CSS:

```text
dist/
  uif.esm.js
  uif.iife.js
  uif.css
```

Batoi RAD applications should not need TypeScript. They should consume the built browser assets:

```html
<link rel="stylesheet" href="/assets/uif/uif.css" />
<script type="module" src="/assets/uif/uif.esm.js"></script>
```

or:

```html
<link rel="stylesheet" href="/assets/uif/uif.css" />
<script src="/assets/uif/uif.iife.js"></script>
```

## Current Repository Note

This repository contains the v2 framework implemented as npm workspaces with TypeScript package source and plain JavaScript/CSS distribution targets. Public APIs remain under active development; consult release notes before upgrading production applications.

## Target Packages

Core framework packages:

- `@batoi/uif-core` for initialization, lifecycle events, plugin registry, and option parsing.
- `@batoi/uif-css` for reset, tokens, utilities, themes, and component CSS.
- `@batoi/uif-dom` for DOM helpers, target resolution, mounting, auto-init, observers, and component registry.
- `@batoi/uif-net` for cancellable native `fetch`, safe retry policy, form submission, progress-aware upload, non-overlapping connector polling, interceptors, and normalized errors.
- `@batoi/uif-icons` for first-party dependency-free SVG icons and declarative icon mounting.
- `@batoi/uif-state` for small state stores and declarative bindings.
- `@batoi/uif-forms` for validation, async submission, and accessible error rendering.
- `@batoi/uif-router` for lightweight route behavior.
- `@batoi/uif-pwa` for same-origin service worker registration, install and update prompts, online/offline state, bounded idempotent task retries, and explicit public-response cache helpers.
- `@batoi/uif-components` for dependency-free components such as buttons, workspace shells, modals, drawers/off-canvas panels, dropdowns, tooltips, popovers, tabs, toasts, accordions, cards, command menus, nav, and tables.
- `@batoi/uif-rad-adapter` for Batoi RAD partial updates, content swaps, action binding, and rehydration.

Planned application capability packages:

- `@batoi/uif-charts` for SVG-first charts and dashboard visuals.
- `@batoi/uif-realtime` for SSE, WebSocket, and polling modes.
- `@batoi/uif-push` for push subscription helpers and in-app notifications.
- `@batoi/uif-mobile` for owned mobile-shell lifecycle, bottom navigation, sheet semantics, singleton offline status, keyboard-accessible segmented controls, and safe-area utilities.
- `@batoi/uif-ai` for browser-side AI interaction UI.
- `@batoi/uif-mcp` for browser-side MCP approval, progress, result, and audit UI.

## Quick Examples

### RAD list reload

```html
<button
  data-uif="ajax"
  data-uif-action="reload"
  data-uif-src="/customers/list"
  data-uif-target="#list"
>
  Reload
</button>
<div id="list"></div>
```

### RAD modal form

```html
<form
  data-uif="form"
  data-uif-src="/customer/save"
  data-uif-method="POST"
  data-uif-target="#modal-body"
>
  <input name="email" data-uif-rule="required|email" />
  <button type="submit">Save</button>
</form>
```

### RAD delete confirm

```html
<button
  data-uif="ajax"
  data-uif-action="delete"
  data-uif-confirm="Delete record?"
  data-uif-src="/customer/delete/12"
>
  Delete
</button>
```

### Dependency-free chart

```html
<div
  data-uif="chart"
  data-uif-chart="bar"
  data-uif-data='[{"label":"Jan","value":120},{"label":"Feb","value":180}]'
></div>
```

Supported core chart types include `line`, `area`, `bar`, `horizontal-bar`, `grouped-bar`, `stacked-bar`, `pie`, `donut`, `doughnut`, `radar`, and `sparkline`. Compact app charts include `metric`, `progress`, `ring`, `gauge`, `timeline`, `heatmap`, and `bullet`. Business visualizations include `funnel`, `waterfall`, `bubble`, `treemap`, and `calendar-heatmap`. Finance and cyclical visualizations include `candlestick`, `ohlc`, `rose`, and `polar-area`. Statistical visualizations include `histogram`, `box-plot`, `scatter`, `regression`, `control-chart`, `distribution`, and `pareto`, backed by dependency-free helpers such as `summaryStats()`, `histogramBins()`, `movingAverage()`, `linearRegression()`, and `correlation()`.

Charts can also accept a Flint-compatible input shape at the specification boundary. UIF maps common Flint `chart_spec` values and encodings into its own dependency-free SVG renderer; it does not bundle Flint, Vega-Lite, ECharts, Chart.js, or any renderer dependency:

```html
<div
  data-uif="chart"
  data-uif-chart-format="flint"
  data-uif-data='[{"quarter":"Q1","revenue":120},{"quarter":"Q2","revenue":180}]'
  data-uif-chart-spec='{"chartType":"Line Chart","title":"Revenue","encodings":{"x":{"field":"quarter"},"y":{"field":"revenue"}}}'
></div>
```

Open `examples/index.html` for a landing page that links to every bundled example. See `examples/component-gallery/` for live component examples with complete copy-ready markup, including multi-image and testimonial sliders, typed text, lightboxes, masonry card/image layouts, grid and navbar patterns, and professional app patterns such as button matrices, toolbars, form sections, skeletons, metric rows, hero banners, summaries, inspectors, stat cards, empty states, filter builders, command palettes, notification panels, and native picker wrappers. See `examples/chart-gallery/` for one declarative example of every supported chart type, Flint-compatible examples, copy/export controls, and deferred advanced-chart guidance. See `examples/icon-gallery/` for searchable icons with declarative, JavaScript, CSS, and SVG usage. See `examples/rich-editor/`, `examples/markdown-editor/`, `examples/animation-gallery/`, and `examples/event-actions/` for builder-style examples where users can tune options, preview behavior, and copy generated code. See `docs/layout-and-components.md` for grid, navbar, carousel, lightbox, and masonry usage guidance. See `examples/professional-showcase/` for a richer product-grade app surface with a fixed shell, KPI dashboard, CRM pipeline, governed AI approval desk, mobile field console, RAD admin table, and statistical analytics using the same lean JS/CSS library.

Reference docs:

- `docs/data-uif-registry.md` lists the canonical declarative `data-uif-*` surface.
- `docs/accessibility.md` documents component keyboard, ARIA, focus, overlay, and manual QA expectations.
- `docs/chart-compatibility.md` documents native chart support, Flint-compatible mappings, unsupported chart behavior, and chart QA/release checks.
- `docs/utility-migration-matrix.md` documents curated utilities, Bootstrap/Tailwind migration snippets, and feature coverage.
- `docs/rad-workspace-migration.md` shows how RAD workspace shells, registers, manage forms, analytics routes, and editor routes can move to UIF without Bootstrap, jQuery, Chart.js, Bootstrap Table, or Summernote.
- `docs/security.md` explains the trusted HTML boundary, safe text rendering, and AI/MCP server-side governance model.
- `docs/editors.md` documents the rich HTML and Markdown profiles, parser diagnostics, keyboard behavior, and governed upload hooks.

### Portable RAD job pilot

Build one copy of the inspection-job app for Batoi UIF’s native renderer, Capacitor, or React Native using the [RAD job app starter](apps/rad-starter/).

The [selected RAD example](examples/v4-rad/) includes an experimental job list and edit form. Typed screen descriptions, validation, and the job client are independent of the browser. The web renderer uses semantic HTML and UIF styles. The example saves edits in memory for the current page session.

The [Capacitor host](apps/rad-capacitor/) packages the same workflow as an offline iOS and Android sample and keeps saved job titles on the device.

The [React Native host](apps/rad-react-native/) renders the same screen definitions as native iOS and Android views. It uses the shared job controller and validation with local storage for sample edits.

The [Batoi UIF native host](apps/rad-native/) runs the shared job app and validation in an embedded JavaScript engine. Batoi’s renderers build UIKit and Android Views from the shared screen definitions and persist sample edits on the device.

### Rich HTML and Markdown editor

```html
<textarea
  name="body"
  data-uif="editor"
  data-uif-mode="html"
  data-uif-toolbar="undo redo bold italic strike heading quote code ul ol task outdent indent link image table preview source"
  data-uif-editor-status="true"
  data-uif-required="true"
  data-uif-autosave="true"
  data-uif-autosave-delay="1200"
>
  <h2>Draft</h2><p>Edit rich text.</p>
</textarea>
```

```html
<textarea
  name="notes"
  data-uif="editor"
  data-uif-mode="markdown"
  data-uif-preview="live"
  data-uif-editor-layout="split"
>
# Markdown draft

**Batoi UIF** renders a safe preview.
</textarea>
```

The editor package is dependency-free and keeps the original form field synchronized. Rich HTML mode includes WYSIWYG dialogs for links, images, and tables, table row/column tools, task-list keyboard behavior, source view, and editor-managed undo/redo. Markdown preview escapes raw HTML by default and supports layouts such as `source`, `preview`, `split`, `tabs`, `modal`, and `drawer`, plus a practical subset including tables, task lists, images, links, strikethrough, code blocks, and blockquotes. Editor hooks such as `registerEditorHook("autosave", handler)`, `registerEditorHook("validate", handler)`, and `registerEditorHook("uploadImage", handler)` provide integration points without shipping upload or storage authority to the browser. Treat browser-side cleanup as convenience only; sanitize and authorize HTML on the server before trusted rendering or storage.

### Declarative animation and event actions

```html
<button
  data-uif-event="click"
  data-uif-action="animate"
  data-uif-target="#panel"
  data-uif-animation="pop"
>
  Animate
</button>

<section id="panel" class="uif-card">Panel</section>
```

Typed text uses the same effects package and root lifecycle:

```html
<strong
  data-uif="typed-text"
  data-uif-strings='["server-rendered.","mobile-ready.","secure by design."]'
  data-uif-type-speed="55"
  data-uif-delete-speed="30"
  data-uif-pause="1200"
>server-rendered.</strong>
```

```html
<button
  data-uif-event="click"
  data-uif-action="toggle-class"
  data-uif-target="#panel"
  data-uif-class="is-expanded"
>
  Toggle
</button>
```

Event actions use registered action names only. Batoi UIF does not evaluate inline JavaScript from attributes.

Action chains can express multi-step interactions without inline scripts:

```html
<button
  data-uif-event="click.prevent"
  data-uif-confirm="Toggle this panel?"
  data-uif-if="#panel"
  data-uif-actions='[
    {"action":"toggle-class","target":"#panel","class":"is-expanded"},
    {"action":"animate","target":"#panel","value":"highlight"}
  ]'
>
  Toggle and highlight
</button>
```

### Dependency-free SVG icon

```html
<button class="uif-btn">
  <span data-uif-icon="plus" aria-hidden="true"></span>
  New record
</button>
```

`BatoiUIF.autoStart()` hydrates `[data-uif-icon]` placeholders into inline SVG. Icons use `currentColor`, the `.uif-icon` CSS primitive, and no icon font or third-party runtime package. Use `data-uif-icon-title` when an icon itself needs an accessible name.

The [Icon Gallery](examples/icon-gallery/) shows **2,000 distinct SVG drawings**: 967 built-in drawings and 1,033 optional previews across 32 usage and industry packs. It ranks exact names and aliases, offers category, pack and status filters, and shows 48 results per page. Preview packs do not change the built-in registry or auto-load in existing apps. See [the icon usage guide](docs/layout-and-components.md#svg-icons-and-preview-packs) for loading a subset and using the copy examples.

Multi-series charts use a compact `values` contract:

```html
<div
  data-uif="chart"
  data-uif-chart="grouped-bar"
  data-uif-options='{"legend":true}'
  data-uif-data='[
    {"label":"Jan","values":{"New":120,"Renewal":80}},
    {"label":"Feb","values":{"New":140,"Renewal":90}}
  ]'
></div>
```

### Realtime feed with polling fallback

```html
<div
  data-uif="realtime"
  data-uif-channel="workspace:123"
  data-uif-src="/events/workspace/123"
  data-uif-mode="poll"
  data-uif-max-payload-bytes="250000"
  data-uif-max-reconnect-attempts="8"
  data-uif-target="#activity-feed"
></div>
```

### Server-mediated AI tool approval

```html
<div
  data-uif="tool-approval"
  data-uif-tool="create_database"
  data-uif-risk="high"
  data-uif-src="/api/ai/tools/approval"
></div>
```

AI and MCP UI packages must not execute privileged tools directly in the browser. They render UI and send approval or action requests to governed server APIs.

## `data-uif-*` Attributes

Important attributes include:

- `data-uif`
- `data-uif-id`
- `data-uif-role`
- `data-uif-action`
- `data-uif-target`
- `data-uif-src`
- `data-uif-method`
- `data-uif-trigger`
- `data-uif-state`
- `data-uif-bind`
- `data-uif-model`
- `data-uif-options`
- `data-uif-confirm`
- `data-uif-loading`
- `data-uif-success`
- `data-uif-error`
- `data-uif-swap`
- `data-uif-validate`
- `data-uif-rule`
- `data-uif-refresh`
- `data-uif-density`
- `data-uif-sidebar-key`
- `data-uif-density-key`
- `data-uif-icon`
- `data-uif-icon-title`
- `data-uif-icon-size`
- `data-uif-icon-class`
- `data-uif-icon-hidden`

The canonical component, attribute, action, event, state, error, and envelope inventories are generated from the typed runtime definitions in [the contract reference](docs/generated/contracts.md). The versioned CSS contract is generated from the shipped stylesheet in [the design-token reference](docs/generated/design-tokens.md). Locale configuration, direction, formatting, and message hooks are documented in [Localization](docs/localization.md).

## Development

Target setup after the npm workspace migration:

```bash
npm install
npm run lint
npm test
npm run build
npm run dev:docs
npm run dev:playground
```

If working before that migration is complete, use the currently available workspace scripts in the repository and avoid mixing package-manager lockfiles.

## Version 2

The repository and framework packages are versioned `3.1.0`. This release adds configurable carousel autoplay, improves component deep links and example layouts, and corrects bar-chart corner rendering while retaining the consolidated v3 contracts and dependency-free browser runtime. See the [carousel guide](docs/carousel.md) for playback and multi-image configuration.

Curated v3-compatible namespace profiles are available from `@batoi/uif-profiles/all`, `/rad`, `/dashboard`, `/mobile`, `/desktop`, and `/agent`. See [Package Profiles](docs/package-profiles.md).

Use `@batoi/uif-profiles/compatibility` to retain v2 behavior while emitting migration diagnostics, then follow the [v2 to v3 Migration](docs/v2-to-v3-migration.md) guide before enabling strict mode.

The current status is active v2 hardening. Public release readiness requires the automated release gate plus real-browser editor, accessibility, CSP/Trusted Types, mobile viewport, and deployed-artifact verification described in [Compatibility and Release Policy](docs/compatibility-and-release-policy.md).

Release builds generate `dist/integrity.json` with checksums and SRI values, `dist/sbom.cdx.json` with the runtime package inventory, and `dist/provenance.json` with reproducible browser-artifact subjects. `release-api.json` protects the established package export surface from accidental removals.

Editor behavior and the supported Markdown profile are documented in [Editors](docs/editors.md). HTML, URL, CSP, Trusted Types, AI, and MCP boundaries are documented in [Security](docs/security.md).

## License

Apache-2.0.
