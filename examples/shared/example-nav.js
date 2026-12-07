import { mountIcons } from '../../dist/uif.esm.js';

const examplesMarker = '/examples/';
const examplesIndex = window.location.pathname.indexOf(examplesMarker);
const examplesBasePath =
  examplesIndex >= 0
    ? window.location.pathname.slice(0, examplesIndex + examplesMarker.length)
    : '/examples/';
const examplesRoot = new URL(examplesBasePath, window.location.origin);
const destinations = [
  ['All examples', './', 'home'],
  ['Showcase', 'professional-showcase/', 'dashboard'],
  ['Components', 'component-gallery/', 'grid'],
  ['Rich editor', 'rich-editor/', 'edit'],
  ['Markdown', 'markdown-editor/', 'document'],
];
const themeKey = 'batoi-uif-example-theme';

function applyTheme(theme) {
  const resolved = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = resolved;
  document.querySelectorAll('.example-uif-logo').forEach((image) => {
    image.src = new URL(
      resolved === 'dark'
        ? '../docs/assets/logo/uif-mono-dark.svg'
        : '../docs/assets/logo/uif-color.svg',
      examplesRoot,
    ).href;
  });
  const toggle = document.querySelector('[data-example-theme-toggle]');
  if (toggle) {
    toggle.dataset.theme = resolved;
    toggle.setAttribute('aria-pressed', String(resolved === 'dark'));
    toggle.setAttribute('aria-label', `Use ${resolved === 'dark' ? 'light' : 'dark'} theme`);
    const label = toggle.querySelector('[data-theme-label]');
    if (label) label.textContent = resolved === 'dark' ? 'Light' : 'Dark';
  }
}

function currentExample() {
  const relative = window.location.pathname.split('/examples/')[1] ?? '';
  return relative.replace(/index\.html$/, '').replace(/\/$/, '');
}

function normalizeBrand() {
  const brand = document.querySelector(
    '.example-brand, .app-brand, .examples-brand, .artifact-brand',
  );
  if (!brand) return;
  const mark = brand.querySelector(
    '.example-brand-mark, .app-brand-mark, .examples-brand-mark, [data-uif-icon="batoi"]',
  );
  if (!mark) return;
  const image = document.createElement('img');
  image.className = 'example-uif-logo';
  image.src = new URL('../docs/assets/logo/uif-color.svg', examplesRoot).href;
  image.alt = 'Batoi UIF';
  mark.replaceWith(image);
}

function normalizeNavigation() {
  const nav = document.querySelector(
    '.example-topbar .example-actions, .app-topbar .app-actions, .examples-topbar .examples-actions, .artifact-topbar .artifact-actions',
  );
  if (!nav) return;
  const artifactNavigation = nav.classList.contains('artifact-actions');
  const pillClass = artifactNavigation
    ? 'artifact-btn'
    : nav.classList.contains('app-actions')
      ? 'app-pill'
      : nav.classList.contains('examples-actions')
        ? 'examples-pill'
        : 'example-pill';
  const current = currentExample();
  const prerendered = nav.hasAttribute('data-example-nav-static');
  nav.setAttribute('aria-label', 'Example navigation');
  if (!prerendered) {
    if (artifactNavigation) nav.querySelectorAll(':scope > a').forEach((link) => link.remove());
    else nav.replaceChildren();
  }
  for (const [label, path, icon] of prerendered ? [] : destinations) {
    const target = path.replace(/\/$/, '').replace(/^\.\/$/, '');
    const link = document.createElement('a');
    link.className = pillClass;
    link.href = new URL(path, examplesRoot).href;
    if (current === target || (!current && !target)) {
      link.classList.add('is-primary');
      link.setAttribute('aria-current', 'page');
    }
    const mark = document.createElement('span');
    mark.dataset.uifIcon = icon;
    mark.setAttribute('aria-hidden', 'true');
    link.append(mark, document.createTextNode(label));
    if (artifactNavigation) nav.insertBefore(link, nav.querySelector(':scope > button'));
    else nav.append(link);
  }
  let search = nav.querySelector('.example-search');
  let theme = nav.querySelector('[data-example-theme-toggle]');
  if (!prerendered) {
    search = document.createElement('form');
    search.className = 'example-search';
    search.setAttribute('role', 'search');
    search.innerHTML = `<label class="uif-sr-only" for="example-search-input">Search examples and components</label>
      <input id="example-search-input" type="text" role="combobox" aria-autocomplete="list" placeholder="Search examples and components" autocomplete="off" aria-controls="example-search-results" aria-expanded="false">
      <div id="example-search-results" class="example-search-results" role="listbox" aria-label="Matching examples and components" hidden></div>
      <div class="example-search-empty" role="status"></div>`;
    nav.append(search);
    theme = document.createElement('button');
    theme.className = pillClass;
    theme.type = 'button';
    theme.dataset.exampleThemeToggle = '';
    theme.innerHTML =
      '<span data-uif-icon="spark" aria-hidden="true"></span><span data-theme-label>Dark</span>';
    nav.append(theme);
  }
  mountIcons(nav);
  theme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem(themeKey, next);
    applyTheme(next);
  });

  initializeSearch(search);
}

async function buildSearchCatalog() {
  const parser = new window.DOMParser();
  const [examplesResponse, componentsResponse] = await Promise.all([
    fetch(new URL('./index.html', examplesRoot)),
    fetch(new URL('component-gallery/index.html', examplesRoot)),
  ]);
  if (!examplesResponse.ok || !componentsResponse.ok) throw new Error('Search catalog unavailable');
  const examplesDocument = parser.parseFromString(await examplesResponse.text(), 'text/html');
  const componentsDocument = parser.parseFromString(await componentsResponse.text(), 'text/html');
  const examples = [...examplesDocument.querySelectorAll('a.examples-card[href]')].map((card) => ({
    label: card.querySelector('h3')?.textContent?.trim() || card.textContent.trim(),
    description: card.querySelector('p')?.textContent?.trim() || 'Example',
    url: new URL(card.getAttribute('href'), examplesRoot).href,
    type: 'Example',
  }));
  const components = [...componentsDocument.querySelectorAll('.component-card')]
    .map((card) => {
      const label = card.querySelector('h2')?.textContent?.trim();
      const id = card.id || componentId(label);
      return {
        label,
        description:
          card.querySelector('.component-card-head p')?.textContent?.trim() || 'Component',
        url: new URL(`component-gallery/#${id}`, examplesRoot).href,
        type: 'Component',
      };
    })
    .filter((item) => item.label);
  const unique = new Map(
    [...examples, ...components].map((item) => [`${item.type}:${item.label}`, item]),
  );
  return [...unique.values()];
}

function componentId(label = '') {
  return `component-${label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

function normalizeComponentAnchors() {
  document.querySelectorAll('.component-card:not([id])').forEach((card) => {
    const label = card.querySelector('h2')?.textContent?.trim();
    if (label) card.id = componentId(label);
  });
  if (window.location.hash) {
    try {
      document.getElementById(decodeURIComponent(window.location.hash.slice(1)))?.scrollIntoView();
    } catch {
      // A malformed fragment must not prevent navigation initialization.
    }
  }
}

function initializeSearch(form) {
  const input = form.querySelector('input');
  const results = form.querySelector('[role="listbox"]');
  const status = form.querySelector('[role="status"]');
  let catalogPromise;
  let generation = 0;
  let active = -1;

  const select = (index) => {
    active = index;
    [...results.children].forEach((option, i) =>
      option.setAttribute('aria-selected', String(i === index)),
    );
    const option = results.children[index];
    if (option) {
      input.setAttribute('aria-activedescendant', option.id);
      option.scrollIntoView({ block: 'nearest' });
    } else input.removeAttribute('aria-activedescendant');
  };

  const hide = () => {
    generation++;
    select(-1);
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    status.textContent = '';
  };
  const render = async () => {
    const query = input.value.trim().toLowerCase();
    hide();
    if (!query) return;
    const request = generation;
    catalogPromise ??= buildSearchCatalog();
    try {
      const catalog = await catalogPromise;
      if (request !== generation) return;
      const matches = catalog
        .filter((item) =>
          `${item.label} ${item.description} ${item.type}`.toLowerCase().includes(query),
        )
        .slice(0, 8);
      results.replaceChildren(
        ...matches.map((item, index) => {
          const link = document.createElement('a');
          link.href = item.url;
          link.id = `example-search-option-${index}`;
          link.tabIndex = -1;
          link.setAttribute('role', 'option');
          link.setAttribute('aria-selected', 'false');
          const label = document.createElement('strong');
          label.textContent = item.label;
          const meta = document.createElement('span');
          meta.textContent = item.type;
          link.append(label, meta);
          return link;
        }),
      );
      results.hidden = !matches.length;
      input.setAttribute('aria-expanded', String(matches.length > 0));
      if (!matches.length) status.textContent = 'No matching example or component';
    } catch {
      catalogPromise = undefined;
      if (request === generation) status.textContent = 'Search is temporarily unavailable';
    }
  };
  input.addEventListener('input', render);
  input.addEventListener('focus', render);
  results.addEventListener('mousedown', (event) => {
    if (event.button === 0 && event.target.closest('a')) event.preventDefault();
  });
  input.addEventListener('keydown', async (event) => {
    if (event.isComposing) return;
    if (event.key === 'Escape') {
      hide();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    if (results.hidden) await render();
    if (results.hidden) return;
    const last = results.children.length - 1;
    select(event.key === 'ArrowDown' ? Math.min(active + 1, last) : active === -1 ? last : Math.max(0, active - 1));
  });
  form.addEventListener('focusout', (event) => {
    if (!form.contains(event.relatedTarget)) hide();
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (results.hidden) await render();
    if (!results.hidden) results.children[Math.max(0, active)]?.click();
  });
  document.addEventListener('click', (event) => {
    if (!form.contains(event.target)) hide();
  });
}

function installNavigationStyles() {
  if (document.querySelector('link[data-example-nav-styles]')) return;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('./example-nav.css', import.meta.url).href;
  document.head.append(stylesheet);
}

installNavigationStyles();
normalizeComponentAnchors();
normalizeBrand();
normalizeNavigation();
applyTheme(
  window.localStorage.getItem(themeKey) || document.documentElement.dataset.theme || 'light',
);
