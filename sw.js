const V = 'kanz-v3';
const SHELL = ['./', './index.html', './app.css', './app.js', './manifest.webmanifest', './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './fonts/IBMPlexSans-400-latin.woff2', './fonts/IBMPlexSans-500-latin.woff2', './fonts/IBMPlexSans-600-latin.woff2', './fonts/IBMPlexSans-700-latin.woff2', './fonts/IBMPlexSansArabic-400-arabic.woff2', './fonts/IBMPlexSansArabic-400-latin.woff2', './fonts/IBMPlexSansArabic-500-arabic.woff2', './fonts/IBMPlexSansArabic-500-latin.woff2', './fonts/IBMPlexSansArabic-600-arabic.woff2', './fonts/IBMPlexSansArabic-600-latin.woff2', './fonts/IBMPlexSansArabic-700-arabic.woff2', './fonts/IBMPlexSansArabic-700-latin.woff2', './fonts/fonts.css'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) {
    // network first so updates arrive, cache fallback for offline (ignoreSearch serves share-target URLs)
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(k => k.put(e.request.url.split('?')[0], c)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html'))));
  } else if (/fonts\.(googleapis|gstatic)\.com/.test(u.host)) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(V).then(k => k.put(e.request, c)); return res; })));
  }
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = './?open=' + encodeURIComponent(e.notification.data?.id || '');
  e.waitUntil(clients.matchAll({ type: 'window' }).then(ws => ws.length ? ws[0].navigate(url).then(w => w.focus()) : clients.openWindow(url)));
});
