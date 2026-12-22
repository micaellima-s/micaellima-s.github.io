/* Caderneta de Campo – service worker (funcionamento offline)
   Estratégia: tenta a rede (para pegar atualizações) com limite de tempo;
   sem sinal ou sinal fraco, abre a cópia guardada no aparelho.
   Os dados dos pontos NÃO ficam aqui: ficam no localStorage/IndexedDB do app. */
const CACHE = 'caderneta-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
const TIMEOUT = 4000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('caderneta-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;          // mapas/serviços externos: deixa passar
  const isPage = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');   // só o app; outras páginas (pwa.html…) seguem normais
  const key = isPage ? './index.html' : req;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key, { ignoreSearch: true });
    const net = fetch(isPage ? new Request('./index.html', { cache: 'no-cache' }) : req)
      .then(r => { if (r && r.ok) cache.put(key, r.clone()); return r; });
    if (!cached) return net;                           // primeira vez: precisa da rede
    net.catch(() => {});                               // sem rede: tudo bem, usa a cópia
    const timer = new Promise(res => setTimeout(() => res(cached), TIMEOUT));
    return Promise.race([net.then(r => (r && r.ok) ? r : cached, () => cached), timer]);
  })());
});
