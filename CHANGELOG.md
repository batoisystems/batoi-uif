# Changelog

## 4.2.0

- Add an experimental portable RAD job list and edit form to the selected RAD example, with shared required-field validation and a UIF web renderer.
- Retire UIF's Micro App feature from current examples and guidance so Batoi platform Micro Apps have a distinct identity. Deprecate the old UIF APIs for removal in a future major release. The Local Operations Board demonstrates generic storage and undo/redo.
- Add experimental RAD starter and native integration examples for Capacitor, SwiftUI, Android and React Native. These examples are not a native app release.
- Improve icon artwork and lazy-load optional icon packs while retaining 2,000 distinct gallery entries and existing runtime icon keys. Unapproved Batoi logos remain pending.
- Improve keyboard search, chart accessibility, form feedback, table resizing, and layout stability across the examples. Add desktop and mobile browser checks for layout shift and accessible example interactions.
- Expand the RAD CRUD, realtime, content, and mobile offline examples. Pin the Capacitor tooling's archive dependency without raising the Node 20 minimum for UIF.

## 4.1.0

- Add 2,000 distinct drawings to the icon gallery: 967 built-in drawings and 1,033 optional previews in 32 packs. Rank exact names and aliases, add filters and shareable pagination, and defer copy controls until requested. Existing icon registrations and default bundle loading are unchanged; unapproved Batoi product marks remain pending.
- Add opt-in zebra striping, an expandable table view with keyboard/focus restoration, and pointer and keyboard column resizing.
- Add configurable auto-slide to the image slider generator and complete the Multi-image Slider and Typed Text copy snippets, with guidance for theme and CMS integrations.
- Animate accordion expansion and collapse with a state-aware chevron and a reduced-motion fallback.
- Improve responsive spacing in the browser-extension example and document selected icon packs in the examples and usage guide.

## 4.0.0

- Release the implemented UIF 4 runtime as stable at the owner's direction, with Batoi testing-team acceptance deferred until later. This does not claim that all enhancement-plan tasks are complete.
- Add selective component/runtime imports, cooperative application ownership, icon subsets, and essential/web/RAD/mobile/desktop JavaScript/CSS profiles with measured first-load budgets.
- Improve strict configuration, rehydration, effect cancellation, overlay focus and race handling, and scoped governed RAD/forms/table behavior while retaining the 3.1-compatible facade and square bar-chart corners.
- Include experimental local theme compiler, CLI, MCP and isolated studio tools, bounded typed token validation, deterministic previews and reviewed-artifact application checks.
- Add generated contracts/examples, searchable documentation, consumer/package checks, security boundary reviews, and CI-gated GitHub Pages publication.
- Known limitations: hosted Claude/ChatGPT/OAuth integration, asset materialization, broader canonical contract consolidation and other unfinished enhancements remain roadmap work. Manual assistive-technology/device and real RADX integration acceptance are deferred, not passed. See `docs/compatibility-and-release-policy.md#40-release-scope`.

## 4.0.0-alpha.5 — development checkpoint

- Complete the independent local authoring-boundary security audit, retaining its scope and deployment limitations; no reportable vulnerability was identified.
- Bind MCP application to the exact reviewed artifact identity; reject changed compiler/foundation inputs before workspace creation or replacement.
- Align reserved asset validation with the empty-assets schema, enforce the 512-token limit after base/mode merging, and return structured errors for malformed profile/layout input.
- Add a disposable-checkout regression that changes foundation input between build and apply, plus validator shape, resource-limit and destination-preservation tests.
- Hosted authoring/OAuth, manual assistive-technology/device and RADX integration acceptance remain required before stable promotion.

## 4.0.0-alpha.4 — development checkpoint

- Pin RAD loading indicators at request start so swaps, attribute changes and teardown cannot redirect cleanup into sibling applications.
- Apply protocol, relative/fragment, origin and capability rules to resolved URLs; reject ambiguous backslash destinations and account for the document base URL.
- Add `initScopedTable` and use it in the selected RAD profile. Associated filters, remote query inputs, pagination, selection labels and bulk controls remain inside the selected application.
- Complete the saved alpha.2–alpha.3 security diff review. It found no new reportable security findings; this is not certification of unchanged authoring tooling or a GA acceptance claim.
- Stable promotion still requires the outstanding implementation and manual/device, hosted-authoring and RADX integration acceptance gates.

## 4.0.0-alpha.3 — development checkpoint

- Add selective web, RAD, mobile and desktop starters with measured standalone JS/CSS families and source/packed consumer graph checks.
- Scope governed RAD/form response targets, rehydrate partial swaps, cancel obsolete network results, and repair form reset/error lifecycle.
- Generate runnable same-origin JSON profile examples and test responsive, RTL, accessibility and profile journeys.

## 4.0.0-alpha.2 — development checkpoint

- Isolate strict runtime parsing from the compatibility facade and enforce cooperative application-root ownership.
- Add explicit subtree rehydration, update/suspend/resume hooks, detached component cleanup, cancellable effects and overlay focus/race fixes.
- Extend API baselines to typed subpaths and retain immutable 3.1 facade comparisons.

## 4.0.0-alpha.1 — development checkpoint

- Added explicit selective application ownership, core runtime subpaths, independent control imports, icon subsets and a measured essential JS/CSS deployment. Kept the 3.1 facade and immutable compatibility baseline.
- Added a typed, bounded theme compiler, scoped light/dark tokens, responsive web/mobile/desktop previews, generated schemas/catalog/context, provider-neutral CLI, private local authoring MCP tools and a development-only isolated theme studio.
- Improved combobox/tabs/overlay keyboard and lifecycle behavior, table listener cleanup/header semantics, and cancellation/latest-result ownership for chart refreshes.
- Added consumer graph/byte checks, canonical axe/reflow/RTL/forced-color fixtures, browser lifecycle benchmarks, conservative hash-checked HTML migration and working documentation startup/search.
- Updated development-tool advisory matches, pinned CI actions, adopted clean CI installation and enabled the owner-approved private vulnerability-reporting channel.
- This is not beta or GA. Asset materialization, full capability/style/profile consolidation, host interoperability, manual assistive-technology evidence, independent authoring-boundary review and RADX pilot acceptance remain open. Stable GitHub Latest and production assets remain 3.1.0 until their promotion gates pass.

## 3.1.0

- Fixed direct links to generated component-gallery anchors and preserved native same-document fragment navigation, including browser history traversal.
- Added opt-in carousel autoplay with configurable intervals, pause/play controls, reduced-motion handling, interaction/visibility pauses, and timer cleanup.
- Updated the multi-image gallery to show two images and advance one item per step, with ordered wraparound and accurate status text.
- Added responsive outer spacing to the browser-extension example and documented carousel configuration.
- Made vertical, horizontal, grouped, stacked, histogram, and waterfall bars square at their corners so axes and stacked joins remain flush.

## 3.0.0

- Released the consolidated Batoi Unified Interface Framework v3 contract for general availability after the complete alpha and beta release matrices passed locally and in GitHub Actions.
- Standardized framework lifecycle, declarative contracts, configuration, diagnostics, security policy, localization, accessibility, responsive shells, component families, Micro Apps, PWA behavior, and RAD integration.
- Added provider-neutral, browser-side AI and MCP interaction surfaces with governed same-origin transports, explicit approval, replay protection, progress, receipt, and audit contracts while preserving server-side authority.
- Published generated API, contract, design-token, compatibility, migration, accessibility, security, SBOM, provenance, and artifact-integrity references with self-contained package-install and cross-browser release gates.

## 3.0.0-beta.1

- Promoted the complete v3 contract and compatibility surface to beta after the alpha.4 build, release, security, packaging, and 68-journey browser gates passed locally and in GitHub Actions.
- Froze the public v3 package, lifecycle, declarative, design-token, Micro App, AI/MCP, security, and migration contracts for release-candidate validation.
- Retained the diagnostic v2 compatibility entry while making the verified v3 contract the general-availability candidate.

## 3.0.0-alpha.4

- Added production-shaped browser journeys for Micro App persistence and undo, principal-owned PWA retries and flushing, and one-shot governed tool decisions through a same-origin gateway.
- Expanded the cross-browser matrix from 56 to 68 passing journeys across Chromium, Firefox, WebKit, and mobile Chromium.
- Added a dedicated GitHub Actions browser job that installs the pinned Playwright browsers, runs deterministically with one CI worker, and retains failure traces.

## 3.0.0-alpha.3

- Updated GitHub Actions to the Node 24 runtime with `actions/checkout@v6` and `actions/setup-node@v6`.
- Stabilized the public icon metadata declaration behind the typed `IconMetadataRegistry` alias so macOS and Linux builds produce the same API signature.
- Added regression coverage for platform-independent named-registry API signatures and validated the alpha bundle in an isolated Batoi RAD integration pilot.

## 3.0.0-alpha.2

- Corrected the prerelease lockfile after the alpha.1 version bump unintentionally rewrote the third-party `mz@2.7.0` lock entry and tarball URL.
- Re-ran clean dependency installation and all release gates before publishing the replacement alpha.

## 3.0.0-alpha.1

- Published the first v3 prerelease after the complete lifecycle, registry, configuration, capability, localization, security, Micro App, AI/MCP, documentation, reference-application, and compatibility gates passed.
- Retains the diagnostic compatibility entry for v2 behavior during migration; strict v3 behavior remains opt-in through `configureCompatibility({ mode: 'v3' })` during the alpha cycle.
- Establishes the alpha acceptance baseline for real RAD, Micro App, PWA, and governed agent integrations before beta promotion.

## 2.7.0

- Added governed Micro App sync and PWA offline work with principal ownership, expiry, conflict recovery, retry/capacity bounds, and owner-scoped cleanup.
- Added machine-readable DOM, interaction, shell, and offline capability groups while preserving package-level runtime boundaries.
- Added a diagnostic v3 compatibility entry point and typed migration rules with generated migration, accessibility, and security references.
- Added strict CSP/Trusted Types browser coverage and cross-browser smoke journeys for the canonical RAD, Micro App, dashboard, mobile, desktop, PWA, AI, and MCP reference applications.
- Split shared component implementation helpers into a private module without changing the established component facade.

## 2.6.0

- Closed the canonical declarative attribute, action, event, state, error, component, and envelope registries with generated references and contract tests.
- Added exact path-boundary cross-origin capabilities, mandatory registered capabilities at remote call sites, partitioned application/tenant/principal storage, and expanded automated security-policy gates.
- Added shared bounded JSON parsing and resource ownership primitives, then adopted them across configuration, actions, effects, charts, AI, MCP, and registry-managed component lifecycle paths.
- Added locale, direction, number, currency, date, and message hooks; completed logical-direction CSS and RTL checks while retaining high-contrast, forced-colors, and density modes.
- Added server-provided MCP tool discovery and fail-closed v3 approval review behavior for incomplete or expired requests.

## 2.5.0

- Added curated All, RAD, Dashboard, Mobile, Desktop, and Agent package profiles without introducing a second runtime.
- Added typed metadata for every declarative component and shared Agent/RAD envelope authorities, with generated JSON and Markdown contract references.
- Unified root, target, and refresh hydration ownership; every documented `data-uif` component now participates in the runtime registry.
- Added a versioned design-token inventory with compact-density, high-contrast, forced-colors, and reduced-motion modes.
- Added deterministic CycloneDX SBOM and SLSA/in-toto-style provenance artifacts, covered by the release integrity manifest and reproducibility checks.

## 2.4.0

- Added the v3-compatible component registry with idempotent mount/update/suspend/resume/destroy ownership and a single all-in-one hydration path.
- Added typed errors, bounded configuration parsing, safe object/path handling, URL capability policies, strict compatibility diagnostics, and privacy-safe opt-in diagnostics.
- Added a machine-readable compatibility baseline and CI security-policy checks for dangerous sinks and third-party runtime dependencies.
- Added a provider-neutral Agent Interaction Envelope, assistant threads/composer/stream/actions, governed AI gateway transport, and fail-closed compatibility notices.
- Added tool plans, permissions, reviews, one-shot decisions, progress, results, receipts, and a governed tool gateway transport while retaining server authority.
- Added a bounded, versioned, transactional IndexedDB Micro App store with atomic imports and browser coverage.

## 2.3.0

- Added searchable example navigation covering every example and component-gallery pattern.
- Added complete 12-column and logical margin/padding utility matrices with values from zero through five.
- Added copy-ready typography, list-group, counter, horizontal-tab, breadcrumb, button-group, theme, image-slider-generator, and widget-generator examples.
- Extended the dependency-free carousel with configurable visible-item and navigation-step counts, including accessible status updates and regression coverage.
- Added persisted light/dark example theming with an early theme application and matching UIF logo variants.
- Corrected typed-text and testimonial code samples and ensured inactive testimonial slides remain hidden.
- Kept arbitrary website crawling/XML export on the governed server side; the browser framework does not bypass CORS, credential, SSRF, or content-permission controls.

## 2.2.0

- Added complete, copy-ready component gallery samples generated from each live preview.
- Added multi-image and testimonial carousel examples using the existing accessible carousel contract.
- Added dependency-free typed text with declarative options, lifecycle cleanup, and reduced-motion behavior.
- Added visible, copyable per-icon CSS and first-party Facebook, GitHub, Instagram, LinkedIn, X/Twitter, and YouTube marks.
- Added a stronger typography hierarchy, system-font fallbacks, semantic weights, text utilities, and semantic icon colors without a webfont dependency.
- Added focused unit and cross-browser gallery regression coverage.

## 2.1.2

- Corrected the npm lockfile so clean installs retain the published `fast-json-stable-stringify@2.1.0` artifact and original `punycode` range.
- Added a release verification guard that rejects lockfile tarball URLs whose embedded version does not match the locked package version.

## 2.1.1

- Fixed all Markdown example preview layouts, including immediate modal and drawer presentation with accessible state feedback.
- Made Markdown quote formatting reversible while preserving headings, lists, indentation, and multi-line selections.
- Standardized primary example navigation and replaced legacy Batoi marks with the official UIF logo in static markup.
- Added cross-browser regression coverage for example navigation, branding, preview layouts, and quote behavior.

## 2.1.0

- Rebuilt the rich HTML and Markdown editors around deterministic formatting, source fidelity, structured Markdown parsing, selection-aware history, accessible dialogs/toolbars, and governed autosave/upload hooks.
- Added Chromium, Firefox, WebKit, and mobile Chromium editor regression coverage.
- Centralized HTML sanitization, URL/origin policy, Trusted Types support, CSP guidance, and machine-verified package trust boundaries.
- Hardened forms, tables, router/RAD partials, network retries/uploads/connectors, persistence, realtime, PWA/offline, push, mobile, AI, and MCP browser behavior with bounded payloads and lifecycle cleanup.
- Added artifact checksums and SRI, public declaration signature baselines, package and aggregate size budgets, package-content verification, and offline packed-install smoke testing.
- Reconciled package, example, documentation, roadmap, distribution, and public website release messaging.

## 2.0.0

- Added expanded dependency-free SVG chart coverage for business, finance, dense composition, and cyclical visualization use cases.
- Added Flint-compatible chart input adaptation without bundling Flint or third-party renderer dependencies.
- Expanded the first-party SVG icon registry for application, workflow, commerce, chart, device, communication, content, and domain interfaces.
- Added chart compatibility documentation and updated the chart gallery with new native and Flint-compatible examples.
- Rebuilt distribution bundles and package artifacts for the v2 release.

## 0.1.0

- Added dependency-free browser distribution files.
- Added query, effects, overlays, and table packages.
- Expanded components, forms, RAD, charts, realtime, push, PWA, AI, and MCP capabilities.
- Added scenario examples and release verification gates.
