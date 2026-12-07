export const PAGE_SIZE = 48;

const normalize = (value) => String(value ?? '').toLowerCase()
  .normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();

const fingerprint = (definition) => JSON.stringify([
  definition.viewBox ?? '0 0 24 24',
  [].concat(definition.body).join('').replace(/>\s+</g, '><').trim(),
]);

/** Index exact duplicate artwork once, while retaining legacy names for discovery. */
export function buildIndex(definitions, metadata, packs = []) {
  const entries = [];
  const artwork = new Map();
  const names = new Set();
  const add = (name, definition, info, pack) => {
    if (names.has(name)) throw new Error(`Duplicate catalog name: ${name}`);
    names.add(name);
    const key = fingerprint(definition);
    const prior = artwork.get(key);
    if (prior) {
      if (pack) throw new Error(`Repeated catalog artwork: ${name} / ${prior.name}`);
      prior.alternateNames.push(name);
      prior.aliases.push(...(info.aliases ?? []));
      prior.categories.add(info.category);
      prior.tags.push(...(info.tags ?? []));
      return;
    }
    const entry = {
      name, definition, pack, category: info.category, categories: new Set([info.category]),
      aliases: [...(info.aliases ?? [])], tags: [...(info.tags ?? [])],
      alternateNames: [], status: info.status ?? 'stable',
    };
    artwork.set(key, entry);
    entries.push(entry);
  };
  for (const [name, definition] of Object.entries(definitions)) {
    add(name, definition, metadata[name] ?? { category: 'core-ui' });
  }
  for (const pack of packs) {
    for (const [name, info] of Object.entries(pack.icons ?? {})) {
      add(name, info, { category: pack.category, ...info, tags: [...pack.tags, ...(info.tags ?? [])] }, pack.id);
    }
  }
  return indexEntries(entries, packs);
}

function indexEntries(entries, packs) {
  return entries.map((entry) => {
    const packIds = packs.filter((pack) => pack.id === entry.pack || pack.includes?.includes(entry.name)).map((pack) => pack.id);
    const keys = [entry.name, ...entry.alternateNames].map(normalize);
    const aliases = entry.aliases.map(normalize);
    const haystack = [...keys, ...aliases, ...entry.categories, ...entry.tags, ...packIds].map(normalize).join(' ');
    return { ...entry, keys, normalizedAliases: aliases, haystack, packIds };
  });
}

/** Search preview metadata without importing any preview SVG modules. */
export function buildPreviewIndex(packs) {
  return indexEntries(packs.flatMap((pack) => (pack.entries ?? []).map((row) => {
    const [name, category = pack.category, aliases = [], tags = [], status = 'preview'] = typeof row === 'string' ? [row] : row;
    return { name, pack: pack.id, category, categories: new Set([category]), aliases,
      tags: [...pack.tags, ...tags], alternateNames: [], status };
  })), packs);
}

export function searchCatalog(index, query, { category = '', pack = '', status = 'available' } = {}) {
  const normalized = normalize(String(query ?? '').slice(0, 160));
  const terms = normalized.split(' ').filter(Boolean);
  return index.flatMap((entry) => {
    if ((category && !entry.categories.has(category)) || (pack && !entry.packIds.includes(pack))
      || (status === 'available' ? !['stable', 'preview'].includes(entry.status) : entry.status !== status)
      || !terms.every((term) => entry.haystack.includes(term))) return [];
    const score = entry.keys.includes(normalized) ? 0
      : entry.normalizedAliases.includes(normalized) ? 1
      : normalized && entry.keys.some((key) => key.startsWith(normalized)) ? 2
      : normalized && terms.every((term) => entry.keys.some((key) => key.includes(term))) ? 3 : 4;
    return [{ entry, score }];
  }).sort((a, b) => a.score - b.score || a.entry.name.localeCompare(b.entry.name))
    .map(({ entry }) => entry);
}

export function paginate(matches, requestedPage) {
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const page = Math.max(1, Math.min(pages, Math.floor(Number(requestedPage)) || 1));
  const start = (page - 1) * PAGE_SIZE;
  return { page, pages, start, end: Math.min(start + PAGE_SIZE, matches.length), items: matches.slice(start, start + PAGE_SIZE) };
}
