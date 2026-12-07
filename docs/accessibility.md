# Accessibility Expectations

Batoi UIF components are progressive enhancements over meaningful HTML. Server-rendered markup should remain usable without JavaScript where practical, and JavaScript should add predictable ARIA state, keyboard behavior, focus handling, and reduced-motion support.

## General Rules

- Prefer native elements before custom roles.
- Keep visible labels or `aria-label` on icon-only controls.
- Use `aria-current="page"` for active navigation links.
- Use `aria-expanded` and `aria-controls` for disclosure controls.
- Return focus to the opener after modal, drawer, off-canvas, popover, or editor overlay close.
- Do not rely on client-side confirmation or disabled states for authorization.
- Respect `prefers-reduced-motion` for animations and transitions.

## Component Matrix

| Component | Roles and state | Keyboard expectation | Focus expectation |
| --- | --- | --- | --- |
| `modal` | `role="dialog"`, `aria-modal="true"`, `aria-hidden` state | Escape closes dismissible dialogs; static-backdrop modals stay open; Tab stays inside the dialog | Focus moves into the dialog and returns to opener |
| `drawer` / `offcanvas` | `role="dialog"`, `aria-hidden` state | Escape closes the top overlay | Focus moves into the panel and returns to opener |
| `dropdown` | Trigger has `aria-haspopup="menu"` and `aria-expanded`; panel has `role="menu"`, items use `role="menuitem"`, and separators use `role="separator"` | Enter/Space toggles from the trigger; ArrowUp/ArrowDown and Home/End move across enabled items; typeahead focuses the next matching item; Escape closes | Trigger remains the anchor for open/close state and receives focus after Escape |
| `popover` | Panel defaults to `role="dialog"` | Trigger toggles; Escape closes through the overlay stack | Focus returns to opener when closed through overlay APIs |
| `tooltip` | Generated panel has `role="tooltip"` and its ID is added to existing `aria-describedby` references | Opens on focus or hover, stays open while the pointer moves to the tooltip, and can be dismissed with Escape | Tooltip is non-interactive; focus stays on the trigger |
| `tabs` | Container has `role="tablist"`; tabs use `role="tab"` and `aria-selected`; panels use `role="tabpanel"` | Left/Right and Home/End move across tabs; vertical tablists also support Up/Down; manual activation uses Enter/Space to show the focused tab | Active or focused tab is focusable; inactive tabs use `tabindex="-1"` |
| `accordion` | Trigger has `aria-expanded` and `aria-controls` | Enter and Space toggle the panel | Focus stays on the trigger |
| `toast` | `role="status"` or `role="alert"` | Close action is keyboard reachable; auto-dismiss pauses on hover and focus | Toasts should not steal focus for routine status updates |
| `table` | Native table semantics or `role="table"` for enhanced containers | Sort/filter/select controls stay keyboard reachable | Loading and empty states should be announced through surrounding context |
| `form` | Field errors should use `aria-describedby`; invalid fields use `aria-invalid` | Submit works with Enter; validation errors should be reachable | Error summary should identify invalid fields and keep server errors text-safe |
| `shell` | Nav uses `role="navigation"`; active links use `aria-current="page"` | Shell nav supports arrow movement; nested sections use disclosure controls | Skip link moves focus to the main content region |
| `mobile-shell` | Native landmarks where possible; sheet dialogs; polite offline status | Segmented controls use roving focus with arrow, Home, and End keys; touch gestures must retain button/keyboard alternatives | Safe-area and sheet behaviors should keep controls reachable |

## Overlay Stack

Overlay consumers should use `@batoi/uif-overlays` for shared stack behavior. The overlay stack emits:

- `uif:overlay-open`
- `uif:overlay-opened`
- `uif:overlay-close`
- `uif:overlay-closed`

Modal overlays add `uif-overlay-open` to `document.body` while at least one modal overlay remains open. This prevents nested overlays from unlocking page scroll too early. Modal overlays also inert and `aria-hidden` background body children by default; pass `inert: false` to the overlay engine only when the consuming component provides an equivalent background interaction policy.

Use `data-uif-backdrop="static"` when a modal must not close on backdrop click or Escape. Use `data-uif-mode="locked"` for flows where the close action itself should also be disabled until the app changes state.

Scrollable modals should put long content inside `.uif-modal-body` or `[data-uif-role="modal-body"]` so the dialog header and footer remain reachable.

## Drawer And Off-Canvas Structure

Use a fixed header row and a scrollable body row:

```html
<aside data-uif="offcanvas" class="uif-offcanvas uif-offcanvas-right" hidden>
  <div data-uif-role="header">
    <h2>Panel title</h2>
    <button type="button" data-uif-action="close">Close</button>
  </div>
  <div data-uif-role="body">
    Long scrollable content.
  </div>
</aside>
```

The body region uses contained overscroll and touch scrolling so fixed panels do not force page-level scrolling.

## Responsive Navigation

Use persistent sidebars for desktop navigation and an off-canvas copy for mobile navigation. The mobile trigger should be a real button with `data-uif-action="open"` and `data-uif-target` pointing to the off-canvas panel. Sidebar collapse triggers nested inside navbars should include `data-uif-target` pointing back to the shell so the shell, not the navbar, receives the action.

## Form Controls

Use native controls for dates, times, ranges, switches, segmented choices, and input groups. Keep visible labels attached to the native input, use `role="radiogroup"` for radio-based segmented controls, and avoid replacing native inputs with non-semantic div-only controls.

On failed enhanced submission, UIF focuses one summary with links back to the relevant fields. Field messages are still associated with their inputs. Supply native labels, helpful input types and autocomplete values; the server should accept, validate and re-render the form when enhancement is unavailable.

## Data And Icon Controls

- Add `data-uif-resizable="true"` to a scroll table with a single header row and one header per column. Drag the divider at a header's inline end to resize, or press Escape to cancel the drag. A focused divider supports Left/Right, Shift+Left/Right for larger changes, and Home/End for the limits. Without dragging, open **Column widths** and use **Narrower**, **Wider**, or enter an exact width and choose **Apply width**.
- Provide a caption and real column headers on tables. For charts carrying meaningful data, offer the values in a readable table (for example, `data-uif-chart-table="true"`) and describe the main takeaway. Do not make color or hover the only way to get information.
- Name an interactive chart as a group so its keyboard-operable marks stay exposed to assistive technology; use an image role for a non-interactive chart. Give editable or copyable code controls visible labels and let keyboard users focus and scroll code samples that overflow.
- Name an icon-only button at the button. Keep the SVG decorative inside it. Verify similar icons in actual controls at 16, 20, and 24 CSS pixels on light and dark backgrounds; icon size is separate from pointer target size.

## Manual QA Checklist

- Open and close modal, drawer, off-canvas, dropdown, popover, and tooltip with keyboard only.
- Confirm focus return after closing overlays.
- Confirm Escape closes only the top overlay.
- Confirm active navigation receives `aria-current="page"`.
- Confirm reduced-motion mode does not rely on animation timing.
- Confirm long drawer/off-canvas content scrolls inside the panel, not the page.

## Reference acceptance routes

| Route | Automated/local evidence | Manual sign-off still needed |
| --- | --- | --- |
| [Essential](../examples/v4-essential/) | Native baseline, dialog focus return, keyboard navigation, RTL/reflow and reduced-motion fixtures | NVDA/VoiceOver reading and focus behavior |
| [Table Scenarios](../examples/table-scenarios/) | Click/tap resizing without dragging, unchanged sort state, semantic header fixture | Touch and speech-input controls; zoomed scroll region |
| [Chart Gallery](../examples/chart-gallery/) | Visible data table, copyable markup and no-script data | Equivalent non-color reading and drill-down usability |
| [Mobile PWA](../examples/mobile-pwa/) | Scoped, opt-in public offline fallback | Actual iOS/Android device, touch and install or fallback behavior |
| [Icon Gallery](../examples/icon-gallery/) | Search, paging, toolbar-size raster review and SVG copy | Assistive-technology announcements and domain review of ambiguous glyphs |

Record browser/OS, assistive technology, viewport or zoom, action, and observed result. Automated success is not a WCAG conformance assertion.
