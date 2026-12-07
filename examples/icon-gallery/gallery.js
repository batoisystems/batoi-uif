import { getIconMetadata, icon, icons, mountIcons } from '../../dist/uif.esm.js';
import { buildIndex, buildPreviewIndex, paginate, searchCatalog } from './gallery-model.js';
import { packs } from './pack-manifest.js';
import { withRefinedArtwork } from './refined-artwork.js';

const index = withRefinedArtwork([...buildIndex(icons, Object.fromEntries(Object.keys(icons).map((name) => [name, getIconMetadata(name)])), packs), ...buildPreviewIndex(packs)]);
const grid = document.querySelector('#icon-grid');
const search = document.querySelector('#icon-search');
const category = document.querySelector('#icon-category');
const pack = document.querySelector('#icon-pack');
const status = document.querySelector('#icon-status');
const count = document.querySelector('#icon-count');
const feedback = document.querySelector('#icon-feedback');
const pager = document.querySelector('#icon-pagination');
const previous = document.querySelector('#icon-previous');
const next = document.querySelector('#icon-next');
const jump = document.querySelector('#icon-page');
const pageTotal = document.querySelector('#icon-page-total');
const aliasQueryKeys = { query: 'icon-q', category: 'icon-category', pack: 'icon-pack', status: 'icon-status', page: 'icon-page' };
let page = 1;
let rendered = new Map();
const artwork = new Map();
const retryVersion = new Map();
const loadPack = (id) => {
  const revision = retryVersion.get(id) ?? 0;
  const suffix = revision ? `?retry=${revision}` : '';
  if (!artwork.has(id)) artwork.set(id, import(`./packs/${id}.js${suffix}`).then(({ icons }) => icons).catch((error) => {
    artwork.delete(id);
    retryVersion.set(id, revision + 1);
    throw error;
  }));
  return artwork.get(id);
};

const escapeHtml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const titleFor = (name) => name.split('-').map((word) => word[0]?.toUpperCase() + word.slice(1)).join(' ');

function addOption(select, value, label) {
  const option = document.createElement('option');
  option.value = value;
  option.textContent = label;
  select.append(option);
}

function svgFor(entry, titled = false) {
  const options = titled ? { title: titleFor(entry.name) } : {};
  if (!entry.pack && !entry.refined) return icon(entry.name, options);
  return `<svg class="uif-icon" viewBox="${escapeHtml(entry.definition.viewBox ?? '0 0 24 24')}" fill="none" xmlns="http://www.w3.org/2000/svg" ${titled ? `role="img"><title>${escapeHtml(options.title)}</title>` : 'aria-hidden="true">'}${entry.definition.body}</svg>`;
}

function snippets(entry) {
  const name = entry.name;
  const title = titleFor(name);
  const markup = `<span data-uif-icon="${name}" data-uif-icon-title="${title}"></span>`;
  const js = entry.refined
    ? `import { createIconRenderer } from '@batoi/uif-icons/runtime';\nconst renderer = createIconRenderer({\n  '${name}': ${JSON.stringify(entry.definition)}\n});\nrenderer.mount();`
    : entry.pack
    ? `import { createIconRenderer } from '@batoi/uif-icons/runtime';\nimport { icons } from './packs/${entry.pack}.js';\nconst renderer = createIconRenderer({ '${name}': icons['${name}'] });\nrenderer.mount();`
    : `import { icon } from '@batoi/uif-icons';\nconst svg = icon('${name}', { title: '${title}' });`;
  const css = `[data-uif-icon="${name}"] .uif-icon {\n  inline-size: 1.5rem;\n  block-size: 1.5rem;\n  color: currentColor;\n}`;
  return { name, markup, js, css, svg: svgFor(entry, true) };
}

function card(entry) {
  const name = escapeHtml(entry.name);
  const aliases = [...new Set([...entry.alternateNames, ...entry.aliases])];
  const label = [titleFor(entry.category), ...(entry.pack ? [packs.find((p) => p.id === entry.pack).label] : []),
    ...(entry.refined ? ['Refined artwork'] : []),
    ...(entry.status === 'stable' ? [] : [titleFor(entry.status)])].join(' · ');
  const tags = aliases.length ? `<p class="icon-aliases">Also found as: ${aliases.map(escapeHtml).join(', ')}</p>` : '';
  return `<article class="icon-card" data-icon-name="${name}">
    <div class="icon-preview ${entry.category === 'brand' ? 'is-brand' : ''}" aria-hidden="true">${entry.pack ? '' : svgFor(entry)}</div>
    <h2>${name}</h2>
    <span class="icon-category">${escapeHtml(label)}</span>
    ${tags}
    <details><summary>Usage and copy options</summary><div class="icon-details"></div></details>
  </article>`;
}

function formState() {
  return { query: search.value.trim(), category: category.value, pack: pack.value, status: status.value, page };
}

function updateUrl(mode) {
  const url = new URL(window.location.href);
  const defaults = { status: 'available', page: 1 };
  for (const [key, value] of Object.entries(formState())) {
    if (!value || value === defaults[key]) url.searchParams.delete(aliasQueryKeys[key]);
    else url.searchParams.set(aliasQueryKeys[key], String(value));
  }
  if (url.href !== window.location.href) history[mode](null, '', url);
}

function readUrl() {
  const params = new URL(window.location.href).searchParams;
  search.value = (params.get(aliasQueryKeys.query) ?? '').slice(0, 160);
  for (const [element, key, fallback] of [[category, 'category', ''], [pack, 'pack', ''], [status, 'status', 'available']]) {
    const value = params.get(aliasQueryKeys[key]);
    element.value = Array.from(element.options).some((option) => option.value === value) ? value : fallback;
  }
  page = params.get(aliasQueryKeys.page) ?? 1;
}

function render(mode = 'replaceState', pageChange = false) {
  const state = formState();
  const matching = searchCatalog(index, state.query, state);
  const result = paginate(matching, page);
  page = result.page;
  rendered = new Map(result.items.map((entry) => [entry.name, entry]));
  count.textContent = matching.length ? `Showing ${result.start + 1}–${result.end} of ${matching.length} matching icons` : 'No matching icons';
  grid.innerHTML = result.items.length ? result.items.map(card).join('') : '<p class="icon-empty">Try a different search or clear the filters.</p>';
  const cards = grid.querySelectorAll('.icon-card');
  for (const [index, entry] of result.items.entries()) {
    if (!entry.pack) continue;
    const card = cards[index];
    const paint = async () => {
      try {
        entry.definition = (await loadPack(entry.pack))[entry.name];
        if (!entry.definition) throw new Error('Missing artwork');
        if (!card.isConnected) return;
        card.querySelector('.icon-preview').innerHTML = svgFor(entry);
        const details = card.querySelector('details');
        const retry = card.querySelector('.icon-artwork-retry');
        if (retry === document.activeElement) details.querySelector('summary').focus();
        retry?.remove();
        if (details.open) details.dispatchEvent(new Event('toggle'));
      } catch {
        if (!card.isConnected) return;
        const existing = card.querySelector('.icon-artwork-retry');
        if (existing) {
          existing.removeAttribute('aria-disabled');
          feedback.textContent = `Artwork for ${entry.name} could not be loaded.`;
          return;
        }
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'icon-copy icon-artwork-retry';
        retry.textContent = 'Retry artwork';
        retry.setAttribute('aria-label', `Retry artwork for ${entry.name}`);
        retry.addEventListener('click', () => {
          if (retry.hasAttribute('aria-disabled')) return;
          retry.setAttribute('aria-disabled', 'true');
          void paint();
        });
        card.append(retry);
      }
    };
    void paint();
  }
  pager.hidden = result.pages < 2;
  previous.disabled = page === 1;
  next.disabled = page === result.pages;
  jump.max = String(result.pages);
  jump.value = String(page);
  pageTotal.textContent = `of ${result.pages}`;
  updateUrl(mode);
  if (pageChange) {
    count.focus({ preventScroll: true });
    count.scrollIntoView({ block: 'nearest' });
  }
}

grid.addEventListener('toggle', (event) => {
  const details = event.target;
  if (!(details instanceof window.HTMLDetailsElement) || !details.open || details.dataset.ready) return;
  const entry = rendered.get(details.closest('.icon-card')?.dataset.iconName);
  if (!entry) return;
  if (entry.pack && !entry.definition) {
    details.querySelector('.icon-details').textContent = 'Usage options are available after the artwork loads.';
    return;
  }
  const values = snippets(entry);
  const detailsBody = details.querySelector('.icon-details');
  detailsBody.innerHTML = `${entry.refined ? '<p class="icon-aliases">Refined artwork is opt-in. Use the markup and JS together before mounting these elements with the default renderer, or copy the standalone SVG. The built-in export remains unchanged.</p>' : entry.pack ? '<p class="icon-aliases">Preview pack: copy the pack module, define.js, and motifs.js, then run the JS snippet to mount this markup. SVG works without JS.</p>' : ''}
    <pre class="icon-code"><code>${escapeHtml(values.markup)}</code></pre>
    <pre class="icon-code"><code>${escapeHtml(values.css)}</code></pre>
    ${entry.refined ? `<pre class="icon-code" aria-label="Opt-in renderer JavaScript"><code>${escapeHtml(values.js)}</code></pre>` : ''}
    <div class="icon-actions">${Object.entries({ name: 'Name', markup: 'Markup', js: 'JS', css: 'CSS', svg: 'SVG' }).map(([key, label]) =>
      `<button class="icon-copy" type="button" data-icon-copy="${key}" aria-label="Copy ${label} for ${escapeHtml(entry.name)}">${label}</button>`).join('')}</div>`;
  details.dataset.ready = 'true';
}, true);

async function copyText(value) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch { /* Clipboard may be unavailable on preview hosts. */ }
  const input = document.createElement('textarea');
  const focused = document.activeElement;
  input.value = value;
  input.readOnly = true;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.append(input);
  input.select();
  try { return document.execCommand?.('copy') ?? false; }
  catch { return false; }
  finally { input.remove(); focused?.focus({ preventScroll: true }); }
}

grid.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-icon-copy]');
  const entry = rendered.get(button?.closest('.icon-card')?.dataset.iconName);
  if (!entry) return;
  const copied = await copyText(snippets(entry)[button.dataset.iconCopy]);
  feedback.textContent = copied ? `Copied ${button.textContent} for ${entry.name}.` : 'Could not copy. Select the displayed example to copy it manually.';
});

const categories = [...new Set(index.flatMap((entry) => [...entry.categories]))].sort();
for (const key of categories) addOption(category, key, titleFor(key));
for (const group of ['Usage', 'Industry', 'Brand']) {
  const optgroup = document.createElement('optgroup');
  optgroup.label = group;
  for (const definition of packs.filter((p) => p.kind === group)) addOption(optgroup, definition.id, definition.label);
  if (optgroup.childElementCount) pack.append(optgroup);
}
pack.disabled = packs.length === 0;
for (const value of ['stable', 'preview', 'deprecated']) {
  if (index.some((entry) => entry.status === value)) addOption(status, value, titleFor(value));
}
document.querySelector('#icon-total').textContent = `${index.length.toLocaleString('en')} distinct icons`;
document.querySelector('#icon-preview-total').textContent = `${index.filter((entry) => entry.status === 'preview').length.toLocaleString('en')} in preview packs`;
const resetPage = () => { page = 1; render(); };
search.addEventListener('input', resetPage);
for (const control of [category, pack, status]) control.addEventListener('change', resetPage);
document.querySelector('#icon-clear').addEventListener('click', () => {
  search.value = category.value = pack.value = '';
  status.value = 'available';
  resetPage();
  search.focus();
});
previous.addEventListener('click', () => { page -= 1; render('pushState', true); });
next.addEventListener('click', () => { page += 1; render('pushState', true); });
pager.addEventListener('submit', (event) => {
  event.preventDefault();
  page = jump.value;
  render('pushState', true);
});
window.addEventListener('popstate', () => { readUrl(); render(); });
document.querySelector('#icon-preview-size').addEventListener('change', (event) => {
  const size = event.currentTarget.value;
  if (['16', '20', '24'].includes(size)) grid.style.setProperty('--gallery-icon-size', `${size}px`);
});
mountIcons(document);
readUrl();
render();
