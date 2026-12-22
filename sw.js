/* Caderneta de Campo – service worker (funcionamento offline)
   Estratégia: tenta a rede (para pegar atualizações) com limite de tempo;
   sem sinal ou sinal fraco, abre a cópia guardada no aparelho.
   Se a cópia guardada abriu e a versão nova chegou depois, avisa o app
   ("Nova versão disponível → Atualizar agora").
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

// "assinatura" da versão de um arquivo: ETag ou data de alteração que o GitHub Pages manda
const sig = r => r && (r.headers.get('etag') || r.headers.get('last-modified') || '');

async function avisarNovaVersao() {
  const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  cs.forEach(c => c.postMessage({ type: 'nova-versao' }));
}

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
    let usouCopia = false;
    const net = fetch(isPage ? new Request('./index.html', { cache: 'no-cache' }) : req)
      .then(r => {
        if (r && r.ok) {
          const novo = isPage && cached && sig(r) && sig(r) !== sig(cached);
          // guarda a cópia nova; se o app abriu pela cópia antiga (sinal fraco), oferece atualizar quando terminar
          const p = cache.put(key, r.clone()).then(() => { if (novo && usouCopia) return avisarNovaVersao(); }).catch(() => {});
          try { e.waitUntil(p); } catch (_) {}
        }
        return r;
      });
    if (!cached) return net;                           // primeira vez: precisa da rede
    try { e.waitUntil(net.catch(() => {})); } catch (_) {}   // deixa terminar de baixar mesmo depois de abrir pela cópia
    const timer = new Promise(res => setTimeout(() => { usouCopia = true; res(cached); }, TIMEOUT));
    return Promise.race([net.then(r => (r && r.ok) ? r : (usouCopia = true, cached), () => (usouCopia = true, cached)), timer]);
  })());
});
