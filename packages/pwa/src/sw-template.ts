const CACHE_VERSION = 'v3';
const sw = self as unknown as ServiceWorkerGlobalScope;
const scope = new URL(sw.registration.scope);
const cachePrefix = `batoi-uif-${encodeURIComponent(scope.href)}:`;
const cacheName = `${cachePrefix}${CACHE_VERSION}`;

// Replace with reviewed, versioned public files belonging to this application.
// The empty default intentionally caches nothing; never include API or account pages.
const publicFiles: readonly string[] = [];
const allowlist = new Set(publicFiles.map((path) => new URL(path, scope).href));

async function publicAsset(request: Request): Promise<Response> {
  const cacheKey = new Request(request, { credentials: 'omit' });
  try {
    const response = await fetch(cacheKey);
    const cacheControl = response.headers.get('cache-control')?.toLowerCase() ?? '';
    const directives = cacheControl.split(',').map((item) => item.trim().split('=')[0]);
    const vary = (response.headers.get('vary') ?? '').toLowerCase().split(',').map((item) => item.trim());
    if (response.ok && !response.redirected && directives.includes('public')
      && !directives.some((directive) => ['private', 'no-store', 'no-cache'].includes(directive))
      && !vary.some((header) => ['*', 'cookie', 'authorization'].includes(header))) {
      try { await (await caches.open(cacheName)).put(cacheKey, response.clone()); }
      catch { /* A storage failure must not discard a good network response. */ }
    }
    return response;
  } catch (error) {
    const match = await caches.match(cacheKey, { cacheName });
    if (match) return match;
    throw error;
  }
}

sw.addEventListener('fetch', (event: FetchEvent) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || request.mode === 'navigate' || url.origin !== scope.origin
    || !url.pathname.startsWith(scope.pathname) || !allowlist.has(url.href)
    || request.headers.has('authorization') || request.headers.has('range')) return;
  event.respondWith(publicAsset(request));
});

sw.addEventListener('activate', (event: ExtendableEvent) => {
  event.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((key) => key.startsWith(cachePrefix) && key !== cacheName).map((key) => caches.delete(key))))
    .then(() => sw.clients.claim()));
});
