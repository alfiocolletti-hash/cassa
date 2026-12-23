/* Tiene una copia della cassa sul dispositivo, così si apre anche senza internet. I dati li gestisce l'archivio. */
const N = 'cassa-sc';
self.addEventListener('install', e => e.waitUntil(caches.open(N).then(c => c.addAll(['./', 'archivio.js', 'config.js', 'pc.js', 'caratteri.css', 'manifest.webmanifest'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(N), rete = fetch(e.request, {cache: 'no-cache'}).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    rete.catch(() => {});
    const r = await Promise.race([rete.catch(() => null), new Promise(f => setTimeout(f, 4000))]);
    return r || await c.match(e.request, {ignoreSearch: true}) || rete;
  })());
});
