import { expect, test } from '@playwright/test';

test('Markdown builder exposes working preview layouts', async ({ page }) => {
  await page.goto('/examples/markdown-editor/');
  const editor = page.locator('#markdown-host .uif-editor');
  await expect(editor).toHaveCount(1);

  await page.getByRole('button', { name: 'Source', exact: true }).first().click();
  await expect(editor).toHaveAttribute('data-uif-editor-layout', 'source');
  await expect(editor.locator('.uif-editor-source')).toBeVisible();
  await expect(editor.locator('.uif-editor-preview')).toBeHidden();

  await page.getByRole('button', { name: 'Side by side' }).click();
  await expect(editor.locator('.uif-editor-source')).toBeVisible();
  await expect(editor.locator('.uif-editor-preview')).toBeVisible();

  await page.getByRole('button', { name: 'Preview', exact: true }).first().click();
  await expect(editor.locator('.uif-editor-source')).toBeHidden();
  await expect(editor.locator('.uif-editor-preview')).toBeVisible();

  await page.getByRole('button', { name: 'Modal' }).click();
  await expect(page.locator('.uif-editor-preview-modal')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Drawer' }).click();
  await expect(page.locator('.uif-editor-preview-drawer')).toBeVisible();
});

test('Markdown quote toolbar toggles selected lines', async ({ page }) => {
  await page.goto('/examples/markdown-editor/');
  await page.getByRole('button', { name: 'Source', exact: true }).first().click();
  const source = page.locator('#markdown-host textarea.uif-editor-source');
  await source.fill('Alpha\nBeta');
  await source.evaluate((element: HTMLTextAreaElement) =>
    element.setSelectionRange(0, element.value.length),
  );
  await page.locator('#markdown-host [data-uif-editor-command="quote"]').click();
  await expect(source).toHaveValue('> Alpha\n> Beta');
  await source.evaluate((element: HTMLTextAreaElement) =>
    element.setSelectionRange(0, element.value.length),
  );
  await page.locator('#markdown-host [data-uif-editor-command="quote"]').click();
  await expect(source).toHaveValue('Alpha\nBeta');
});

test('example pages use the UIF logo and shared navigation', async ({ page }) => {
  await page.goto('/examples/admin-workspace/');
  await expect(page.locator('.app-brand .example-uif-logo')).toHaveAttribute('alt', 'Batoi UIF');
  await expect(page.locator('.app-topbar nav a')).toHaveText([
    'All examples',
    'Showcase',
    'Components',
    'Rich editor',
    'Markdown',
  ]);
  await page.getByRole('link', { name: 'Markdown' }).click();
  await expect(page).toHaveURL(/\/examples\/markdown-editor\/$/);
  await expect(page.locator('.example-brand .example-uif-logo')).toBeVisible();
  await expect(page.locator('.example-topbar nav a[aria-current="page"]')).toHaveText('Markdown');
});

test('shared example navigation searches examples and components', async ({ page }) => {
  await page.goto('/examples/admin-workspace/');
  const search = page.getByRole('combobox', { name: 'Search examples and components' });
  await search.fill('Breadcrumbs');
  const result = page.getByRole('option', { name: /Breadcrumbs and Button Groups/ });
  await expect(result).toBeVisible();
  await search.press('ArrowDown');
  await expect(search).toHaveAttribute('aria-activedescendant', 'example-search-option-0');
  await expect(result).toHaveAttribute('aria-selected', 'true');
  await search.press('Escape');
  await expect(result).toBeHidden();
  await expect(search).toBeFocused();
  await search.press('ArrowDown');
  await search.press('Enter');
  await expect(page).toHaveURL(
    /\/examples\/component-gallery\/#component-breadcrumbs-and-button-groups$/,
  );
  await expect(page.locator('#component-breadcrumbs-and-button-groups')).toBeVisible();
});

test('component gallery exposes complete interactive media and typed-text examples', async ({
  page,
}) => {
  await page.goto('/examples/component-gallery/');

  const cards = page.locator('.component-card');
  await expect(page.locator('#component-count')).toHaveText(String(await cards.count()));
  await expect(page.locator('#multi-image-slider img')).toHaveCount(3);
  await expect(page.locator('#multi-image-slider [data-uif-role="status"]')).toHaveText(
    'Items 1, 2 of 3',
  );
  await page.locator('#multi-image-slider [data-uif-action="next"]').click();
  await expect(page.locator('#multi-image-slider [data-uif-role="status"]')).toHaveText(
    'Items 2, 3 of 3',
  );

  const responsiveCode = page
    .locator('.component-card')
    .filter({ hasText: 'Responsive Shell' })
    .locator('pre code');
  await expect(responsiveCode).toContainText('Responsive content region.');
  await expect(responsiveCode).not.toContainText('...');
  await expect(page.locator('#typed-text [data-uif="typed-text"]')).toHaveClass(/uif-typed-text/);
  await expect(page.locator('#testimonial-slider [data-uif-role="slide"]')).toHaveCount(2);
  await expect(page.locator('#testimonial-slider [data-uif-role="slide"]:visible')).toHaveCount(1);

  await expect(page.locator('.uif-col-1').first()).toBeVisible();
  await expect(page.locator('.uif-col-11').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Typography' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'List Groups' })).toBeVisible();

  const counter = page.locator('[data-counter]');
  await counter.getByRole('button', { name: 'Increase' }).click();
  await expect(counter.locator('output')).toHaveText('2');

  const sliderGenerator = page.locator('[data-slider-generator]');
  await sliderGenerator.getByLabel('Layout').selectOption('multiple');
  await sliderGenerator.getByLabel('Images per slide').fill('2');
  await sliderGenerator.getByLabel('Images per click').fill('2');
  await expect(sliderGenerator.locator('.component-generator-output')).toContainText(
    'data-uif-items-per-slide="2"',
  );
  await expect(sliderGenerator.locator('.component-generator-output')).toContainText(
    'data-uif-step="2"',
  );

  const themeToggle = page.locator('[data-example-theme-toggle]');
  await themeToggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(themeToggle).toHaveAttribute('aria-pressed', 'true');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('component deep links resolve generated anchors on initial navigation', async ({ page }) => {
  await page.goto('/examples/component-gallery/#component-button-matrix');
  const target = page.locator('#component-button-matrix');
  await expect(target).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

test('icon gallery provides CSS usage and first-party brand icons', async ({ page }) => {
  await page.goto('/examples/icon-gallery/');
  await expect(page.locator('.icon-card')).toHaveCount(48);
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(page).toHaveURL(/icon-page=2/);
  await expect(page.locator('#icon-count')).toContainText('49–96');
  await page.getByRole('spinbutton', { name: 'Page', exact: true }).fill('42');
  await page.getByRole('button', { name: 'Go', exact: true }).click();
  await expect(page.locator('#icon-count')).toContainText('1969–2000 of 2000');
  await expect(page.locator('.icon-card')).toHaveCount(32);
  await page.locator('#icon-category').selectOption('brand');

  await expect(page.locator('[data-icon-name="facebook"]')).toBeVisible();
  await expect(page.locator('[data-icon-name="x-twitter"]')).toBeVisible();
  const facebook = page.locator('[data-icon-name="facebook"]');
  await facebook.locator('summary').click();
  await expect(facebook.locator('pre code').nth(1)).toContainText(
    '[data-uif-icon="facebook"] .uif-icon',
  );
  await expect(facebook.getByRole('button', { name: 'Copy CSS for facebook' })).toBeVisible();

  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.locator('#icon-pack').selectOption('table-analysis');
  await page.getByRole('searchbox', { name: 'Search icons', exact: true }).fill('zebra stripes');
  await expect(page.locator('.icon-card')).toHaveCount(1);
  await expect(page.locator('[data-icon-name="row-stripes"]')).toBeVisible();
  await page.reload();
  await expect(page.locator('[data-icon-name="row-stripes"]')).toBeVisible();
  await page.setViewportSize({ width: 320, height: 800 });
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('icon gallery deep link fetches only the requested pack and renders its copy options', async ({ page }) => {
  const packs = new Set<string>();
  page.on('request', (request) => {
    const match = new URL(request.url()).pathname.match(/\/packs\/([^/]+)\.js$/);
    if (match && !['define', 'motifs'].includes(match[1])) packs.add(match[1]);
  });
  await page.goto('/examples/icon-gallery/?icon-pack=table-analysis&icon-q=zebra+stripes');
  const icon = page.locator('[data-icon-name="row-stripes"]');
  await expect(icon.locator('.icon-preview svg')).toBeVisible();
  await icon.locator('summary').click();
  await expect(icon.getByRole('button', { name: 'Copy SVG for row-stripes' })).toBeVisible();
  expect([...packs]).toEqual(['table-analysis']);
});

test('table width picker applies an exact width without dragging or sorting', async ({ page }) => {
  await page.goto('/examples/table-scenarios/');
  const table = page.locator('#local-accounts');
  const controls = page.locator('.uif-table-widths').first();
  await controls.locator('summary').click();
  await controls.getByRole('combobox', { name: 'Column to resize' }).selectOption({ label: 'ARR' });
  await controls.getByRole('spinbutton', { name: 'Width in pixels' }).fill('160');
  await controls.getByRole('button', { name: 'Apply width', exact: true }).click();
  await expect(controls.locator('output')).toHaveText('160 pixels');
  const header = table.getByRole('columnheader', { name: /ARR/ });
  await expect.poll(() => header.evaluate((cell) => Math.abs(cell.getBoundingClientRect().width - 160))).toBeLessThanOrEqual(2);
  await expect(header).toHaveAttribute('aria-sort', 'none');
  await expect(page.getByRole('region', { name: 'RAD register markup example' }))
    .toHaveAttribute('tabindex', '0');
});

test('chart workbench shows the data table and includes it in the copyable example', async ({ page }) => {
  await page.goto('/examples/chart-gallery/');
  await expect(page.locator('#chart-preview table')).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'HTML', exact: true }))
    .toHaveValue(/data-uif-chart-table="true"/);
});

test('static examples demonstrate polling, customer entry and both review outcomes', async ({ page }) => {
  await page.goto('/examples/realtime-ops/');
  await page.getByRole('button', { name: 'Start polling' }).click();
  await expect(page.locator('#activity-feed')).toHaveText('Inventory check completed');
  await page.getByRole('button', { name: 'Stop polling' }).click();
  await expect(page.locator('#activity-status')).toContainText('Polling stopped');

  await page.goto('/examples/rad-crud/');
  const opener = page.getByRole('button', { name: 'Add customer' });
  await opener.click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Demo customer');
  await page.getByRole('button', { name: 'Add sample row' }).click();
  await expect(page.locator('#customers')).toContainText('Demo customer');
  await expect(opener).toBeFocused();

  await page.goto('/examples/ai-tool-approval/');
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.method()));
  for (const choice of ['approval', 'denial']) {
    await page.getByRole('button', { name: `Simulate ${choice}` }).click();
    await expect(page.locator('#simulate-decision-result')).toContainText(choice === 'approval' ? 'Simulation approved' : 'Simulation denied');
  }
  expect(requests.filter((method) => method !== 'GET')).toEqual([]);
});
