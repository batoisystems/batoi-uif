import { describe, expect, it } from 'vitest';
import { buildIndex, buildPreviewIndex, paginate, searchCatalog } from '../examples/icon-gallery/gallery-model.js';
import { packs as packManifest } from '../examples/icon-gallery/pack-manifest.js';
import { packs } from '../examples/icon-gallery/packs/index.js';
import { definePack } from '../examples/icon-gallery/packs/define.js';
import { refinedArtwork, withRefinedArtwork } from '../examples/icon-gallery/refined-artwork.js';
import { iconMetadata, icons } from '../packages/icons/src/index.js';

describe('icon gallery catalog', () => {
  it('shows refined artwork without changing built-in keys, aliases or the 2,000-card count', () => {
    const original = buildIndex(icons, iconMetadata, packs);
    const updated = withRefinedArtwork(original);
    expect(updated).toHaveLength(2000);
    expect(updated.map(({ name, aliases, status }) => ({ name, aliases, status })))
      .toEqual(original.map(({ name, aliases, status }) => ({ name, aliases, status })));
    const fingerprints = updated.map(({ definition }) => JSON.stringify([
      definition.viewBox ?? '0 0 24 24',
      [].concat(definition.body).join('').replace(/>\s+</g, '><').trim(),
    ]));
    expect(new Set(fingerprints).size).toBe(2000);
    for (const [name, definition] of Object.entries(refinedArtwork)) {
      expect(Object.hasOwn(icons, name), name).toBe(true);
      expect(searchCatalog(updated, name)[0]).toMatchObject({ name, definition, refined: true });
      expect(original.find((entry) => entry.name === name)?.definition).not.toEqual(definition);
    }
  });

  it('keeps lightweight preview metadata identical to the full artwork search index', () => {
    const expected = buildIndex(icons, iconMetadata, packs);
    const actual = [...buildIndex(icons, iconMetadata, packManifest), ...buildPreviewIndex(packManifest)];
    expect(actual.map(({ definition: _definition, ...entry }) => entry))
      .toEqual(expected.map(({ definition: _definition, ...entry }) => entry));
    expect(JSON.stringify(packManifest)).not.toContain('<path');
  });

  const drawn = { body: '<path d="M3 3h18"></path>' };
  const other = { body: '<path d="M6 6h12"></path>' };
  const baseline = { 'table-filter': drawn, 'filter-grid': drawn, filter: other };
  const metadata = {
    'table-filter': { category: 'workflow', aliases: ['Funnel'] },
    'filter-grid': { category: 'core-ui' },
    filter: { category: 'core-ui', tags: ['table filter'] },
  };

  it('indexes exact duplicates as alternate names without losing category or exact search', () => {
    const index = buildIndex(baseline, metadata);
    expect(index).toHaveLength(2);
    expect(searchCatalog(index, 'FILTER-grid', { category: 'core-ui' }).map((entry) => entry.name)).toEqual(['table-filter']);
    expect(searchCatalog(index, 'funnel')[0]?.name).toBe('table-filter');
    expect(searchCatalog(index, 'filter')[0]?.name).toBe('filter');
    expect(searchCatalog(index, 'table filter')[0]?.name).toBe('table-filter');
    expect(searchCatalog(index, 'table', { category: 'workflow' })).toHaveLength(1);
  });

  it('filters by optional pack and status and rejects repeated names and bodies', () => {
    const makePack = (name: string, definition: { body: string }) => ({
      id: 'clinic', category: 'domain', tags: ['care'],
      icons: { [name]: { ...definition, status: 'preview' } },
    });
    const index = buildIndex(baseline, metadata, [makePack('care-team-review', { body: '<path d="M9 9h6"></path>' })]);
    expect(searchCatalog(index, 'care', { pack: 'clinic', status: 'preview' })).toHaveLength(1);
    expect(searchCatalog(index, 'care', { status: 'stable' })).toHaveLength(0);
    expect(() => buildIndex(baseline, metadata, [makePack('filter-grid', other)])).toThrow('Duplicate catalog name');
    expect(() => buildIndex(baseline, metadata, [makePack('clinic-review', drawn)])).toThrow('Repeated catalog artwork');
  });

  it('bounds page rendering and handles out-of-range and empty results', () => {
    const icons = Array.from({ length: 2000 }, (_, index) => index);
    expect(paginate(icons, 1).items).toHaveLength(48);
    expect(paginate(icons, 100)).toMatchObject({ page: 42, pages: 42, start: 1968, end: 2000 });
    expect(paginate(icons, 'invalid').page).toBe(1);
    expect(paginate([], -2)).toEqual({ page: 1, pages: 1, start: 0, end: 0, items: [] });
  });

  it('keeps optional packs distinct, safe, discoverable, and out of the compatibility registry', () => {
    const index = buildIndex(icons, iconMetadata, packs);
    expect(packs).toHaveLength(33);
    expect(new Set(packs.map(({ id }) => id)).size).toBe(packs.length);
    expect(index).toHaveLength(2000);
    expect(index.filter((entry) => entry.status === 'preview')).toHaveLength(1033);
    expect(index.filter((entry) => !entry.pack)).toHaveLength(967);
    const geometries = new Set<string>();
    const pathPattern = /<path d="([Mm][0-9MmLlHhVvCcSsQqTtAaZz., +e-]+)"(?: transform="(translate\([0-9. ]+\) scale\([0-9.]+\))")? fill="none" stroke="currentColor" stroke-width="(1\.65|1\.25|1\.95)" stroke-linecap="round" stroke-linejoin="round"><\/path>/g;
    let compoundCount = 0;
    for (const pack of packs) {
      expect(['Usage', 'Industry', 'Brand']).toContain(pack.kind);
      for (const [name, definition] of Object.entries(pack.icons)) {
        expect(Object.hasOwn(icons, name)).toBe(false);
        expect(name).toMatch(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/);
        const paths = [...definition.body.matchAll(pathPattern)];
        expect(paths.map((path) => path[0]).join(''), name).toBe(definition.body);
        if (paths.length === 2) {
          compoundCount++;
          expect(paths.map((path) => [path[2], path[3]])).toEqual([
            ['translate(0.8 0.8) scale(1.22)', '1.25'],
            ['translate(14.65 14.65) scale(0.78)', '1.95'],
          ]);
        } else {
          expect(paths.map((path) => [path[2], path[3]])).toEqual([[undefined, '1.65']]);
        }
        const geometry = JSON.stringify(paths.map((path) => [path[1].replace(/[ ,]+/g, ' '), path[2]]));
        expect(geometries.has(geometry), name).toBe(false);
        geometries.add(geometry);
      }
    }
    // Twenty recipes from the original 600 now have purpose-drawn artwork.
    expect(compoundCount).toBe(580);
    expect(searchCatalog(index, 'zebra stripes', { pack: 'table-analysis', status: 'preview' })[0]?.name).toBe('row-stripes');
    expect(searchCatalog(index, 'bill of materials', { pack: 'manufacturing' })[0]?.name).toBe('bill-of-materials');
    expect(searchCatalog(index, 'extension permission', { pack: 'platform-devices' })[0]?.name).toBe('extension-permission');
    expect(searchCatalog(index, 'edge cache', { pack: 'telecom-operations' })[0]?.name).toBe('edge-cache');
    expect(searchCatalog(index, '', { pack: 'batoi-marks' }).map((entry) => entry.name)).toEqual(['batoi', 'uif']);
  });

  it('keeps redesigned action variants searchable under their original preview keys', () => {
    const index = buildIndex(icons, iconMetadata, packs);
    const groups = [
      ['governed-ai', 'agent-tool-consent', 'evidence-review', 'agent-run-cancel', 'agent-run-retry', 'agent-run-timeout'],
      ['security-assurance', 'access-certification', 'key-revocation', 'privilege-escalation-review', 'secret-rotation'],
      ['identity-privacy', 'enrollment-passkey', 'hardware-key-recovery', 'reauth-required', 'mfa-enforced'],
      ['hq-reporting', 'report-period', 'report-schedule', 'report-overdue', 'report-approval-aging', 'report-reminder'],
      ['forms-intake', 'form-field-required', 'form-field-optional', 'form-field-mask', 'form-field-hidden', 'form-field-default'],
    ];
    for (const [pack, ...names] of groups) {
      const variants = names.map((name) => {
        const entry = searchCatalog(index, name, { pack, status: 'preview' })[0];
        expect(entry, name).toMatchObject({ name, pack, status: 'preview' });
        expect(entry.definition.body).not.toContain(' transform=');
        return entry.definition.body;
      });
      expect(new Set(variants).size).toBe(names.length);
    }
  });

  it('rejects unknown motifs, trailing recipe segments, and attempts to replace a drawing', () => {
    const pack = (designs: Record<string, string>, recipes: Record<string, string>) =>
      definePack('test', 'Test', 'Usage', 'core-ui', [], designs, recipes);
    expect(() => pack({}, { unknown: 'page/not-present' })).toThrow('Invalid icon recipe');
    expect(() => pack({}, { extra: 'page/lock/extra' })).toThrow('Invalid icon recipe');
    expect(() => pack({ same: 'M2 2h5' }, { same: 'page/lock' })).toThrow('Duplicate name');
  });
});
