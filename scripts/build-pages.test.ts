// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import process from 'node:process';

describe('stable documentation publication', () => {
  it('preserves docs, legacy examples and package runtime paths without backend tools', () => {
    const temporary = mkdtempSync(join(tmpdir(), 'uif-pages-test-'));
    const output = join(temporary, 'site');
    try {
      execFileSync(process.execPath, ['scripts/build-pages.mjs', output]);
      const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
      expect(JSON.parse(readFileSync(join(output, 'release.json'), 'utf8')).version).toBe(version);
      expect(readFileSync(join(output, 'index.html'), 'utf8')).toContain(`Batoi UIF ${version}`);
      expect(readFileSync(join(output, 'apps/docs/index.html'), 'utf8')).toContain(`Batoi UIF ${version}`);
      for (const path of ['apps/docs/index.html', 'apps/docs/examples/v4-rad/index.html', 'apps/docs/reference/theme-authoring.md', 'examples/rad-crud/index.html', 'dist/uif.iife.js', 'packages/dom/dist/index.js']) expect(existsSync(join(output, path))).toBe(true);
      for (const path of ['examples/icon-gallery/gallery.js', 'examples/icon-gallery/gallery-model.js', 'examples/icon-gallery/pack-manifest.js', 'examples/icon-gallery/refined-artwork.js', 'examples/icon-gallery/packs/index.js', 'examples/icon-gallery/packs/table-analysis.js', 'examples/icon-gallery/packs/motifs.js', 'packages/icons/dist/index.js']) expect(existsSync(join(output, path)), path).toBe(true);
      for (const css of ['index', 'tokens', 'reset', 'components', 'utilities']) expect(existsSync(join(output, `packages/css/${css}.css`)), css).toBe(true);
      for (const prefix of ['/', '/batoi-uif/', '/assets/batoi-uif-main/']) {
        for (const scenario of ['v4-essential', 'v4-web', 'content-site', 'table-scenarios', 'chart-gallery', 'icon-gallery',
          'rad-crud', 'mobile-pwa', 'realtime-ops', 'ai-tool-approval']) {
          const path = `examples/${scenario}/index.html`;
          const html = readFileSync(join(output, path), 'utf8');
          const pageUrl = new URL(`${prefix}${path}`, 'https://example.test');
          for (const [, asset] of html.matchAll(/<(?:link|script)\b[^>]*\b(?:href|src)="([^"]+)"/g)) {
            const url = new URL(asset, pageUrl);
            if (url.origin !== pageUrl.origin) continue;
            expect(url.pathname.startsWith(prefix), `${path}: ${asset}`).toBe(true);
            expect(existsSync(join(output, decodeURIComponent(url.pathname.slice(prefix.length)))), `${prefix}${path}: ${asset}`).toBe(true);
          }
        }
      }
      for (const fixture of ['examples/realtime-ops/activity.json', 'examples/mobile-pwa/offline.html', 'examples/mobile-pwa/sw.js']) {
        expect(existsSync(join(output, fixture)), fixture).toBe(true);
      }
      expect(readFileSync(join(output, 'examples/index.html'), 'utf8')).toContain(`Examples · v${version}`);
      for (const path of ['tools', 'specs', 'node_modules', 'packages/dom/src']) expect(existsSync(join(output, path))).toBe(false);
      expect(() => execFileSync(process.execPath, ['scripts/build-pages.mjs', output], { stdio: 'pipe' })).toThrow();
    } finally { rmSync(temporary, { recursive: true, force: true }); }
  });
});
