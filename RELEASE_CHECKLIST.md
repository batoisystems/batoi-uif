# Release Checklist

- [ ] Confirm runtime dependency policy with `npm run verify:release`.
- [ ] Run `npm run lint`.
- [ ] Run `npm test`.
- [ ] Run `npm run build`.
- [ ] Smoke test `dist/uif.esm.js`, `dist/uif.iife.js`, and `dist/uif.css`.
- [ ] Review accessibility behavior for changed components.
- [ ] Review docs and examples.
- [ ] Update `CHANGELOG.md`.
- [ ] Confirm package metadata and license.

If the automatic GitHub Pages run fails before it starts, run **Publish documentation**
manually from `main` with the CI run ID and successful attempt number. The manual
run only publishes that revision if it matches the latest stable GitHub release tag.
