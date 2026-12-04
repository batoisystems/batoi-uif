# Carousel

Use `data-uif="carousel"` with children marked `data-uif-role="slide"`.
Set `data-uif-items-per-slide="2"` and `data-uif-step="1"` to display two images
and advance one image per step, including ordered wraparound.

## Automatic playback

Playback is opt-in with `data-uif-autoplay="true"`. Set `data-uif-interval="5000"`
to choose milliseconds between steps (default 5,000; bounded to 1,000–60,000).
Include a button with `data-uif-action="toggle-autoplay"` to pause or resume.
The component updates its label and pressed state automatically.

Playback pauses while hovered, keyboard focus is inside the carousel, or the
document is hidden. Reduced-motion preferences disable automatic startup.
Destroying the carousel removes its timer and event listeners.

Previous/next buttons use `data-uif-action="previous"` and `data-uif-action="next"`;
indicators use a zero-based `data-uif-slide-to`. A status element uses
`data-uif-role="status"`; automatic playback suppresses repeated live announcements.

## Slider generator

In the component gallery's **Image Slider Generator**, set **Auto-slide** to
**On**, then choose **Auto-slide duration (ms)** (1,000–60,000; default 5,000).
The duration is the time between advances, not the animation transition length.
Both single- and multi-image output include the chosen playback attributes and
a pause/resume button. Auto-slide is off by default; its duration field is disabled
until enabled. Empty durations use 5,000 ms, and out-of-range values are bounded
in the generated markup to match the runtime.

The generator's Copy button uses the same generated markup shown in its output.
The working multi-image example also demonstrates automatic playback.

## Batoi Press and standalone integration

The **Multi-image Slider** example's Copy button includes the full slide markup,
controls, stylesheet include and module startup. Asset paths reflect the gallery's
deployment directory (for example, `/assets/batoi-uif-main/dist/uif.css` and
`/assets/batoi-uif-main/dist/uif.esm.js`). Adjust them if your theme serves UIF
elsewhere; use matching CSS and JavaScript from the same UIF version.

In a Press public theme, load the stylesheet once in the theme head, place the
slider markup in the page, and load the module script once in the theme footer.
Public themes do not necessarily load UIF just because the Press admin does.
Do not paste executable scripts into an editor that strips them or relax the
editor's sanitization. Register assets through the theme's approved asset mechanism.
With a strict Content Security Policy, put the startup import and `autoStart()`
in an allowed external module rather than enabling unrestricted inline scripts.
The sample SVG images use data URLs; replace them with approved media URLs if
your image policy disallows `data:`.

If the theme already starts UIF, reuse that runtime and startup instead of loading
a second bundle/version. For dynamically inserted sliders, refresh the inserted
subtree through the existing app's `refresh(element)` method. Inserting a script
via `innerHTML` does not execute it. Keep the viewport wrapper, all slides,
`data-uif-*` attributes and controls intact when saving content in the CMS.

Verify the published page, not just the editor preview: two images should appear,
Next/Previous and indicators should work, and playback should advance every five
seconds with pause/resume available. Hover, focus and reduced-motion preferences
can intentionally suspend automatic playback. CMS-specific acceptance still needs
testing in the target Press theme.
