import { afterEach, describe, expect, it, vi } from 'vitest';

afterEach(() => vi.unstubAllGlobals());

describe('public-only service worker template', () => {
  it('does not intercept requests until public paths are explicitly configured', async () => {
    const handlers = new Map<string, (event: unknown) => void>();
    const scope = 'https://example.test/app/';
    vi.stubGlobal('self', {
      registration: { scope },
      addEventListener: (name: string, handler: (event: unknown) => void) => handlers.set(name, handler),
    });
    await import('./sw-template.js');
    const respondWith = vi.fn();
    for (const [url, method, mode, headers] of [
      [`${scope}assets/site.css`, 'GET', 'same-origin', {}],
      [`${scope}api/accounts`, 'GET', 'same-origin', { Authorization: 'example' }],
      [`${scope}accounts`, 'GET', 'navigate', {}],
      [`${scope}api/accounts`, 'POST', 'same-origin', {}],
      ['https://other.test/site.css', 'GET', 'cors', {}],
    ] as const) handlers.get('fetch')!({ request: { url, method, mode, headers: new Headers(headers) }, respondWith });
    expect(respondWith).not.toHaveBeenCalled();
  });
});
