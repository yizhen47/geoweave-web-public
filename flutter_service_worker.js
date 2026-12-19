// Keep the previous Flutter registration path so existing Pages clients can upgrade.
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  const url = new URL(req.url);
  if (url.pathname === new URL('gee-connect.html', self.registration.scope).pathname) return;
  if (req.mode !== 'navigate' && !['worker','sharedworker'].includes(req.destination)) return;
  event.respondWith((async () => {
    const res = await fetch(req);
    if (!res.ok || res.redirected) return res;
    const headers = new Headers(res.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(res.body, {status: res.status, statusText: res.statusText, headers});
  })());
});
