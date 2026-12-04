import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { initCarousel } from '../packages/components/src/controls/carousel.js';
import { initTypedText } from '../packages/effects/src/index.js';

const source = readFileSync(resolve('examples/component-gallery/index.html'), 'utf8');
const generatorScript = source.slice(source.indexOf('      function sliderMarkup('), source.indexOf('      function initializeWidgetGenerator('));
const syncScript = source.slice(source.indexOf('      function syncCompleteExamples('), source.indexOf('      function syncCategoryNav('));
const controllers: Array<{ destroy(): void }> = [];
const field = (name: string) => document.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`)!;
const output = () => document.querySelector('.component-generator-output')!.textContent!;
const change = (name: string, value: string) => {
  field(name).value = value;
  field(name).dispatchEvent(new Event('input', { bubbles: true }));
};

beforeEach(() => {
  const gallery = new DOMParser().parseFromString(source, 'text/html');
  document.body.replaceChildren(gallery.querySelector('#slider-generator')!.cloneNode(true));
  // Exercise the actual inline example functions, not a duplicate generator implementation.
  runInNewContext(`${generatorScript}\ninitializeSliderGenerator();`, { document });
});
afterEach(() => {
  controllers.splice(0).forEach((controller) => controller.destroy());
  vi.useRealTimers(); vi.restoreAllMocks(); vi.unstubAllGlobals(); document.body.replaceChildren();
});

describe('image slider generator playback', () => {
  it('keeps autoplay opt-in and synchronizes the displayed and copy-source markup', () => {
    expect(field('autoplay').value).toBe('false');
    expect(field('interval').disabled).toBe(true);
    expect(output()).toContain('data-uif-autoplay="false"');
    expect(output()).not.toContain('toggle-autoplay');
    change('autoplay', 'true'); change('interval', '7500');
    expect(field('interval').disabled).toBe(false);
    expect(output()).toContain('data-uif-interval="7500"');
    expect(output()).toContain('data-uif-action="toggle-autoplay"');
    expect(document.querySelector('#slider-generator > pre code')!.textContent).toBe(output());
    change('autoplay', 'false');
    expect(field('interval').disabled).toBe(true);
    expect(output()).not.toContain('toggle-autoplay');
    expect(document.querySelector('#slider-generator > pre code')!.textContent).toBe(output());
  });

  it.each([['', 5000], ['0', 1000], ['500', 1000], ['90000', 60000], ['7250.6', 7251]])('normalizes duration %j to %s ms', (value, expected) => {
    change('autoplay', 'true'); change('interval', String(value));
    expect(output()).toContain(`data-uif-interval="${expected}"`);
    expect(output()).not.toMatch(/NaN|Infinity/);
  });

  it.each(['single', 'multiple'])('generated %s markup auto-slides at the chosen duration and supports pause/resume', (layout) => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }));
    vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
    change('layout', layout); change('perSlide', '2'); change('autoplay', 'true'); change('interval', '7500');
    const template = document.createElement('template'); template.innerHTML = output();
    const carousel = template.content.firstElementChild as HTMLElement;
    document.body.append(carousel);
    const controller = initCarousel(carousel); controllers.push(controller);
    const status = carousel.querySelector('[data-uif-role="status"]')!;
    const toggle = carousel.querySelector<HTMLButtonElement>('[data-uif-action="toggle-autoplay"]')!;
    const initial = layout === 'single' ? 'Slide 1 of 3' : 'Items 1, 2 of 3';
    const advanced = layout === 'single' ? 'Slide 2 of 3' : 'Items 2, 3 of 3';
    expect(status.textContent).toBe(initial);
    vi.advanceTimersByTime(7499); expect(status.textContent).toBe(initial);
    vi.advanceTimersByTime(1); expect(status.textContent).toBe(advanced);
    toggle.click(); expect(toggle.textContent).toBe('Play slides');
    vi.advanceTimersByTime(15000); expect(status.textContent).toBe(advanced);
    toggle.click(); vi.advanceTimersByTime(7500);
    expect(status.textContent).toBe(layout === 'single' ? 'Slide 3 of 3' : 'Items 3, 1 of 3');
    controller.destroy(); expect(vi.getTimerCount()).toBe(0);
  });
});

describe('multi-image slider integration snippet', () => {
  it.each([
    ['https://www.batoi.com/assets/batoi-uif-main/examples/component-gallery/#multi-image-slider', '/assets/batoi-uif-main/'],
    ['https://batoisystems.github.io/batoi-uif/examples/component-gallery/', '/batoi-uif/'],
    ['http://localhost:4175/examples/component-gallery/', '/'],
  ])('includes matching deployed assets and complete markup at %s', (href, base) => {
    const gallery = new DOMParser().parseFromString(source, 'text/html');
    const card = gallery.querySelector('#multi-image-slider')!;
    document.body.replaceChildren(card.cloneNode(true));
    const markup = document.querySelector('.component-demo')!.innerHTML.trim();
    runInNewContext(`${syncScript}\nsyncCompleteExamples();`, { document, window: { location: { href } }, URL });
    const snippet = document.querySelector('pre code')!.textContent!;
    expect(snippet).toContain(markup);
    expect(snippet).not.toContain('>...</article>');
    const parsed = new DOMParser().parseFromString(snippet, 'text/html');
    expect(parsed.querySelector('link')?.getAttribute('href')).toBe(`${base}dist/uif.css`);
    const script = parsed.querySelector('script')!;
    expect(script.type).toBe('module');
    expect(script.textContent).toContain(`import { autoStart } from '${base}dist/uif.esm.js';`);
    expect(script.textContent).toContain('autoStart();');
    expect(parsed.querySelectorAll('[data-uif-role="slide"]')).toHaveLength(3);
    expect(parsed.querySelectorAll('[data-uif-slide-to]')).toHaveLength(3);
    expect(parsed.querySelectorAll('img')).toHaveLength(3);
    expect([...parsed.querySelectorAll('img')].every((image) => image.alt && image.src)).toBe(true);
    const carousel = document.importNode(parsed.querySelector<HTMLElement>('[data-uif="carousel"]')!, true);
    document.body.replaceChildren(carousel);
    controllers.push(initCarousel(carousel));
    const status = carousel.querySelector('[data-uif-role="status"]')!;
    expect(status.textContent).toBe('Items 1, 2 of 3');
    carousel.querySelector<HTMLButtonElement>('[data-uif-action="next"]')!.click();
    expect(status.textContent).toBe('Items 2, 3 of 3');
    carousel.querySelector<HTMLButtonElement>('[data-uif-action="previous"]')!.click();
    expect(status.textContent).toBe('Items 1, 2 of 3');
    carousel.querySelector<HTMLButtonElement>('[data-uif-slide-to="2"]')!.click();
    expect(status.textContent).toBe('Items 3, 1 of 3');
  });
});

describe('typed text integration snippet', () => {
  it.each([false, true])('copies complete standalone setup with reduced motion %s', (reducedMotion) => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({ matches: reducedMotion }));
    const gallery = new DOMParser().parseFromString(source, 'text/html');
    document.body.replaceChildren(gallery.querySelector('#typed-text')!.cloneNode(true));
    const markup = document.querySelector('.component-demo')!.innerHTML.trim();
    runInNewContext(`${syncScript}\nsyncCompleteExamples();`, {
      document, window: { location: { href: 'https://www.batoi.com/assets/batoi-uif-main/examples/component-gallery/#typed-text' } }, URL,
    });
    const snippet = document.querySelector('pre code')!.textContent!;
    expect(snippet).toContain(markup);
    const parsed = new DOMParser().parseFromString(snippet, 'text/html');
    expect(parsed.querySelector('link')?.getAttribute('href')).toBe('/assets/batoi-uif-main/dist/uif.css');
    const script = parsed.querySelector('script')!;
    expect(script.type).toBe('module');
    expect(script.textContent).toContain("import { autoStart } from '/assets/batoi-uif-main/dist/uif.esm.js';");
    expect(script.textContent).toContain('autoStart();');
    const text = document.importNode(parsed.querySelector<HTMLElement>('[data-uif="typed-text"]')!, true);
    const phrases = ['server-rendered.', 'mobile-ready.', 'secure by design.'];
    expect(JSON.parse(text.dataset.uifStrings!)).toEqual(phrases);
    expect(text.textContent).toBe(phrases[0]);
    expect(text.dataset.uifTypeSpeed).toBe('55');
    expect(text.dataset.uifDeleteSpeed).toBe('30');
    expect(text.dataset.uifPause).toBe('1200');
    expect(text.dataset.uifStartDelay).toBe('0');
    expect(text.dataset.uifLoop).toBe('true');
    document.body.replaceChildren(text);
    const controller = initTypedText(text); controllers.push(controller);
    if (reducedMotion) {
      expect(text.textContent).toBe(phrases[0]);
      expect(vi.getTimerCount()).toBe(0);
    } else {
      vi.advanceTimersByTime(55 * phrases[0].length);
      expect(text.textContent).toBe(phrases[0]);
      vi.advanceTimersByTime(1200 + 30 * phrases[0].length + 55 * (phrases[1].length + 1));
      expect(text.textContent).toBe(phrases[1]);
      vi.advanceTimersByTime(1200 + 30 * phrases[1].length + 55 * (phrases[2].length + 1));
      expect(text.textContent).toBe(phrases[2]);
    }
    controller.destroy();
    expect(vi.getTimerCount()).toBe(0);
  });
});
