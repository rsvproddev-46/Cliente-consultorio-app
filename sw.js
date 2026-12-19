/* Service worker generado por herramientas/publicar.py — no editar a mano. */
const CACHE = 'consultorio-v3';
const ARCHIVOS = [
  "./",
  "ent/Historia_Clinica_Completa_MIS.pdf",
  "ent/Informe_Consulta_MIS.pdf",
  "ent/Plan_Alimentacion_MIS.pdf",
  "ent/fonts/figtree-300.woff2",
  "ent/fonts/figtree-400.woff2",
  "ent/fonts/figtree-500.woff2",
  "ent/fonts/figtree-600.woff2",
  "ent/fonts/figtree-700.woff2",
  "ent/fonts/marcellus-400.woff2",
  "ent/hcc-1.jpg",
  "ent/hcc-2.jpg",
  "ent/hcc-3.jpg",
  "ent/hcc-4.jpg",
  "ent/hcc-5.jpg",
  "ent/hcc-6.jpg",
  "ent/hcc-7.jpg",
  "ent/img/avatar.jpg",
  "ent/img/doc-back.jpg",
  "ent/img/doc-cover.jpg",
  "ent/img/firma.png",
  "ent/img/hc-id.jpg",
  "ent/img/inf-act.jpg",
  "ent/img/inf-ana.jpg",
  "ent/img/inf-co.jpg",
  "ent/img/inf-plan.jpg",
  "ent/img/inf-res.jpg",
  "ent/img/logo-azul.svg",
  "ent/img/logo-blanco.svg",
  "ent/img/monograma-azul.svg",
  "ent/img/monograma-blanco.svg",
  "ent/img/pl-back.jpg",
  "ent/img/pl-cover.jpg",
  "ent/img/pl-rec.jpg",
  "ent/img/pl-req.jpg",
  "ent/inf-1.jpg",
  "ent/inf-2.jpg",
  "ent/inf-3.jpg",
  "ent/inf-4.jpg",
  "ent/inf-5.jpg",
  "ent/inf-6.jpg",
  "ent/inf-7.jpg",
  "ent/inf-8.jpg",
  "ent/inf-9.jpg",
  "ent/pl-1.jpg",
  "ent/pl-2.jpg",
  "ent/pl-3.jpg",
  "ent/pl-4.jpg",
  "ent/pl-5.jpg",
  "ent/pl-6.jpg",
  "ent/pl-7.jpg",
  "iconos/apple-touch-icon.png",
  "iconos/icon-192.png",
  "iconos/icon-512.png",
  "iconos/maskable-512.png",
  "index.html",
  "manifest.webmanifest",
  "publicacion.js?v=3"
];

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
