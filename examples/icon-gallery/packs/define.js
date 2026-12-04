import { motifs } from './motifs.js';

/** First-party catalog artwork. Keep this separate from the compatibility registry. */
export function strokeIcon(path, aliases = [], tags = []) {
  if (!/^[Mm][0-9MmLlHhVvCcSsQqTtAaZz., +\-e]+$/.test(path)) throw new Error('Invalid catalog path');
  return Object.freeze({
    body: `<path d="${path}" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"></path>`,
    aliases: Object.freeze(aliases), tags: Object.freeze(tags), status: 'preview',
  });
}

function compoundIcon(recipe) {
  const [subject, qualifier, ...extra] = recipe.split('/');
  if (extra.length || !Object.hasOwn(motifs, subject) || !Object.hasOwn(motifs, qualifier)) throw new Error(`Invalid icon recipe: ${recipe}`);
  const path = (key, transform, width) => `<path d="${motifs[key]}" transform="${transform}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"></path>`;
  return Object.freeze({
    // Off-axis qualifier leaves both silhouettes intact at small sizes.
    body: path(subject, 'translate(0.8 0.8) scale(1.22)', '1.25')
      + path(qualifier, 'translate(14.65 14.65) scale(0.78)', '1.95'),
    aliases: Object.freeze([]), tags: Object.freeze([]), status: 'preview',
  });
}

export function definePack(id, label, kind, category, tags, designs, compositions = {}) {
  const definitions = new Map(Object.entries(designs).map(([name, design]) =>
    [name, typeof design === 'string' ? strokeIcon(design) : Array.isArray(design) ? strokeIcon(...design) : Object.freeze(design)]));
  for (const [name, recipe] of Object.entries(compositions)) {
    if (definitions.has(name)) throw new Error(`Duplicate name in catalog pack: ${name}`);
    definitions.set(name, compoundIcon(recipe));
  }
  const icons = Object.freeze(Object.fromEntries(definitions));
  return Object.freeze({ id, label, kind, category, tags: Object.freeze(tags), icons });
}
