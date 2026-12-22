/* lousa - service worker
 *
 * Objetivo: abrir e desenhar sem rede depois da primeira visita.
 * O trabalho da pessoa já fica salvo no navegador (localStorage);
 * aqui só guardamos o aplicativo em si.
 *
 * Estratégia:
 * - Navegação: rede primeiro (versão nova entra na hora), com a
 *   página guardada como reserva quando estiver offline.
 * - Arquivos do aplicativo (JS/CSS/fontes/imagens, com nome
 *   versionado pelo build): responde do cache e atualiza em
 *   segundo plano (stale-while-revalidate).
 * - Só mesma origem e só GET. Nada de terceiros é guardado.
 * - Ao instalar uma versão nova do service worker, ela assume
 *   em seguida (skipWaiting + clients.claim) e apaga caches
 *   antigos, para ninguém ficar preso numa versão velha.
 */
const CACHE = 'lousa-v4';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
  '/favicon.ico',
  '/favicon-16x16.png',
  '/favicon-32x32.png',
  '/fonts/fredericka-the-great-lousa.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('/index.html', copy));
          return response;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  const isAsset = ['script', 'style', 'font', 'image', 'worker'].includes(request.destination);
  if (isAsset) {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
    return;
  }

  event.respondWith(fetch(request).catch(() => caches.match(request)));
});
