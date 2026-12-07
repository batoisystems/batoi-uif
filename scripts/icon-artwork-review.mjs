import { icons, iconMetadata } from '../packages/icons/src/index.ts';
import { packs } from '../examples/icon-gallery/packs/index.js';
import { buildIndex } from '../examples/icon-gallery/gallery-model.js';
import { withRefinedArtwork } from '../examples/icon-gallery/refined-artwork.js';

const sizes = [16, 20, 24];
/* global document, Image, setTimeout, clearTimeout */
const themes = [['light', '#172b44', '#fff', [255, 255, 255]], ['dark', '#edf5ff', '#172b44', [23, 43, 68]]];

function popcount(number) {
  let value = number - ((number >>> 1) & 0x55555555);
  value = (value & 0x33333333) + ((value >>> 2) & 0x33333333);
  return (((value + (value >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}

function distance(a, b) {
  let difference = 0, union = 0;
  for (let i = 0; i < a.length; i++) {
    difference += popcount(a[i] ^ b[i]);
    union += popcount(a[i] | b[i]);
  }
  return union ? difference / union : 1;
}

async function specimens(entries, size, theme, canvas, context) {
  const [, color, background, channels] = theme;
  const picture = new Image();
  const columns = 10;
  const width = columns * size, height = Math.ceil(entries.length / columns) * size;
  const cells = entries.map((entry, index) =>
    `<svg x="${index % columns * size}" y="${Math.floor(index / columns) * size}" width="${size}" height="${size}" viewBox="${entry.definition.viewBox ?? '0 0 24 24'}">${[].concat(entry.definition.body).join('')}</svg>`);
  const source = 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" color="${color}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cells.join('')}</svg>`,
  );
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('SVG image load timed out')), 3000);
    picture.onload = () => { clearTimeout(timer); resolve(); };
    picture.onerror = () => { clearTimeout(timer); reject(new Error('SVG image load failed')); };
    picture.src = source;
  });
  canvas.width = width;
  canvas.height = height;
  context.drawImage(picture, 0, 0);
  const foreground = context.getImageData(0, 0, width, height).data;
  context.globalCompositeOperation = 'destination-over';
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  return entries.map((_, cell) => {
    const silhouette = new Uint32Array(Math.ceil(size * size / 32));
    let visible = 0, edge = false;
    const left = cell % columns * size, top = Math.floor(cell / columns) * size;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const index = ((top + y) * width + left + x) * 4;
      if (foreground[index + 3] >= 96) {
        silhouette[i >>> 5] |= 1 << (i & 31);
        if (y === 0 || y === size - 1 || x === 0 || x === size - 1) edge = true;
      }
      if (Math.abs(pixels[index] - channels[0]) >= 40 || Math.abs(pixels[index + 1] - channels[1]) >= 40
        || Math.abs(pixels[index + 2] - channels[2]) >= 40) visible++;
    }
    return { visible, edge, silhouette };
  });
}

// QA triage only: rendered similarity does not determine naming, aliases or meaning.
export async function reviewArtwork(limit) {
  const catalog = withRefinedArtwork(buildIndex(icons, iconMetadata, packs)).slice(0, limit);
  const variants = [];
  const failures = [], edgeNames = new Set(), lowInkNames = new Set();
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  for (let start = 0; start < catalog.length; start += 64) {
    const batch = catalog.slice(start, start + 64);
    for (const size of sizes) for (const theme of themes) {
      try {
        const results = await specimens(batch, size, theme, canvas, context);
        results.forEach((raster, index) => {
          const entry = batch[index];
          if (raster.edge) edgeNames.add(entry.name);
          if (raster.visible < 8) lowInkNames.add(entry.name);
          if (size === 16 && theme[0] === 'light') variants.push({ name: entry.name, silhouette: raster.silhouette });
        });
      } catch {
        failures.push(...batch.map(({ name }) => ({ name, size, theme: theme[0] })));
      }
    }
  }
  variants.sort((a, b) => a.name.localeCompare(b.name));
  const near = [];
  for (let i = 0; i < variants.length; i++) {
    for (let j = i + 1; j < variants.length; j++) {
      const a = variants[i], b = variants[j];
      const score = distance(a.silhouette, b.silhouette);
      if (score <= 0.14) near.push({ a: a.name, b: b.name, distance: Number(score.toFixed(3)) });
    }
  }
  near.sort((a, b) => a.distance - b.distance || a.a.localeCompare(b.a) || a.b.localeCompare(b.b));
  return { icons: catalog.length, specimens: catalog.length * sizes.length * themes.length, failures,
    edgeNames: [...edgeNames].sort(), lowInkNames: [...lowInkNames].sort(), near };
}
