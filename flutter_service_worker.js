// Keep the previous Flutter registration path so existing Pages clients can upgrade.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url);
  const popup = url.pathname === new URL('gee-connect.html', self.registration.scope).pathname;
  const worker = ['worker','sharedworker'].includes(req.destination);
  const isolate = !popup && (req.mode === 'navigate' || worker);
  // Pages serves stable filenames. Revalidate app files, not model or imagery data.
  if (!isolate && !/\.(?:html|m?js|css|wasm|json|bin)$/.test(url.pathname)) return;
  event.respondWith((async () => {
    const res = await fetch(req, {cache: 'no-cache'});
    if (!isolate || !res.ok || res.redirected) return res;
    const headers = new Headers(res.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(res.body, {status: res.status, statusText: res.statusText, headers});
  })());
});
