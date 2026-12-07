import { expect, test, type Page } from '@playwright/test';
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';

const fixtures = [
  ['essential', 'v4-essential/', 'main'],
  ['web', 'v4-web/', 'main'],
  ['content', 'content-site/', 'main'],
  ['rad', 'v4-rad/', 'main'],
  ['table', 'table-scenarios/', '#local-accounts'],
  ['chart', 'chart-gallery/', '#chart-preview svg'],
  ['icons', 'icon-gallery/', '.icon-preview svg'],
] as const;

async function watch(page: Page) {
  await page.addInitScript(() => {
    const lab = { lcp: 0, cls: 0, longTasks: 0 };
    let firstShift = 0;
    let lastShift = 0;
    let windowScore = 0;
    Object.defineProperty(window, '__uifLab', { value: lab });
    for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
      if (!PerformanceObserver.supportedEntryTypes.includes(type)) continue;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (type === 'largest-contentful-paint') lab.lcp = entry.startTime;
          if (type === 'layout-shift') {
            const shift = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
            if (shift.hadRecentInput) continue;
            if (!windowScore || shift.startTime - lastShift >= 1000 || shift.startTime - firstShift >= 5000) {
              firstShift = shift.startTime;
              windowScore = 0;
            }
            lastShift = shift.startTime;
            windowScore += shift.value;
            lab.cls = Math.max(lab.cls, windowScore);
          }
          if (type === 'longtask') lab.longTasks++;
        }
      }).observe({ type, buffered: true });
    }
  });
}

test('Essential example hydrates under a nonce-based deployment policy', async ({ page }) => {
  const violations: string[] = [];
  await page.exposeFunction('captureUifPolicyViolation', (directive: string) => violations.push(directive));
  await page.addInitScript(() => {
    addEventListener('securitypolicyviolation', (event) => {
      void Reflect.get(window, 'captureUifPolicyViolation')(event.violatedDirective);
    });
  });
  await page.route('**/examples/v4-essential/', async (route) => {
    const nonce = randomBytes(16).toString('base64');
    const html = readFileSync(new URL('../../examples/v4-essential/index.html', import.meta.url), 'utf8');
    const entry = /<script type="module" src="[^"]*main\.js"><\/script>/;
    expect(html).toMatch(entry);
    await route.fulfill({
      status: 200,
      contentType: 'text/html; charset=utf-8',
      headers: { 'content-security-policy': `default-src 'self'; script-src 'nonce-${nonce}' 'strict-dynamic' 'self'; style-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'` },
      body: html.replace(entry, (script) => script.replace('<script ', `<script nonce="${nonce}" `)),
    });
  });
  await page.goto('/examples/v4-essential/');
  const trigger = page.locator('button[data-uif-action="open"]').first();
  await trigger.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(violations).toEqual([]);
});

test('mobile PWA caches only its explicitly enabled public offline fallback', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Service worker cache inspection is pinned to Chromium');
  await page.goto('/examples/mobile-pwa/');
  await page.getByRole('button', { name: 'Enable offline demo' }).click();
  await expect(page.locator('#offline-demo-status')).toContainText('Offline fallback enabled');
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  const cache = await page.evaluate(async () => {
    const names = (await caches.keys()).filter((name) => name.startsWith('uif-public-demo:'));
    const keys = await Promise.all(names.map(async (name) => (await (await caches.open(name)).keys()).map((entry) => new URL(entry.url).pathname)));
    return { paths: keys.flat(), scope: new URL((await navigator.serviceWorker.ready).scope).pathname };
  });
  expect(cache).toEqual({ paths: ['/examples/mobile-pwa/offline.html'], scope: '/examples/mobile-pwa/' });
  try {
    await context.setOffline(true);
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Mobile PWA example offline fallback' })).toBeVisible();
  } finally { await context.setOffline(false); }
});

test('reports cold fixture measurements without treating them as field vitals', async ({ browser }, info) => {
  const mobile = info.project.name === 'chromium-mobile';
  test.skip(process.env.UIF_WEB_BASELINE !== '1' || (!mobile && info.project.name !== 'chromium'), 'Opt-in Chromium lab baseline');
  test.setTimeout(120_000);
  const contextOptions = { ...info.project.use, serviceWorkers: 'block' as const };
  const report = [];
  for (const [id, route, ready] of fixtures) {
    for (let run = 1; run <= 3; run++) {
      const context = await browser.newContext(contextOptions);
      try {
        const page = await context.newPage();
        const cdp = await context.newCDPSession(page);
        if (mobile) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
        const stableStartup = !mobile && ['icons', 'table', 'chart'].includes(id);
        if (stableStartup) {
          // Let the static shell paint before enhancement so fast local loads cannot hide CLS.
          await page.route(/\/(example-nav\.js|uif\.esm\.js|gallery\.js)$/, async (route) => {
            await new Promise((resolve) => setTimeout(resolve, 350));
            await route.continue();
          });
        }
        await watch(page);
        await page.goto(`/examples/${route}`, { waitUntil: 'load' });
        await expect(page.locator(ready).first()).toBeVisible();
        if (stableStartup) await page.waitForFunction(() => document.querySelector('[data-example-theme-toggle] svg'));
        if (stableStartup) await page.waitForTimeout(500);
        const initial = await page.evaluate(() => {
          const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
          const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
          const local = resources.filter((entry) => new URL(entry.name).origin === location.origin);
          return { domInteractiveMs: navigation.domInteractive, loadMs: navigation.loadEventEnd,
            localRequests: 1 + local.length, observedLocalTransferBytes: navigation.transferSize + local.reduce((sum, entry) => sum + entry.transferSize, 0),
            ...Reflect.get(window, '__uifLab') };
        });
        if (stableStartup) expect(initial.cls, `${id} startup CLS, sample ${run}`).toBeLessThanOrEqual(0.10);
        const started = performance.now();
        if (id === 'icons') {
          await page.locator('#icon-search').fill('zebra stripes');
          await expect(page.locator('[data-icon-name="row-stripes"] svg')).toBeVisible();
        } else if (id === 'table') {
          await page.getByText('Column widths', { exact: true }).first().click();
          await page.getByRole('button', { name: 'Wider', exact: true }).first().click();
          await expect(page.locator('#local-accounts colgroup')).toBeAttached();
        }
        report.push({ fixture: id, run, initial,
          scriptedActionMs: ['icons', 'table'].includes(id) ? Math.round(performance.now() - started) : null });
      } finally { await context.close(); }
    }
  }
  await info.attach('modern-web-lab.json', { body: JSON.stringify({
    scope: `Cold ${mobile ? 'mobile (4× CPU slowdown)' : 'desktop'} contexts; loopback network; local transfer only. CLS covers only the initial observation window; scripted wall times are not INP.`,
    fixtures: report,
  }, null, 2), contentType: 'application/json' });
});
