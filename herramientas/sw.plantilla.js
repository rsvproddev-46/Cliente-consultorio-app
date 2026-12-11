/* Service worker generado por herramientas/publicar.py — no editar a mano. */
const CACHE = 'consultorio-v__VERSION__';
const ARCHIVOS = __ARCHIVOS__;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // La página: primero la red (así siempre llega la última versión), si no hay conexión, el caché.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      const copia = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copia)); return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  // Lo demás (fuentes, imágenes, PDF): primero el caché.
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok && new URL(req.url).origin === location.origin) {
      const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia));
    }
    return res;
  })));
});
