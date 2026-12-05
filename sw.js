const CACHE_NAME = 'mezrab-app-v1.3-accurate-chords';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
  self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', event => {
  if (event.request.url.includes('supabase.co')) return;
  event.respondWith(
    fetch(event.request).then(res => {
      // Always fetch fresh index.html, cache others
      if(event.request.url.endsWith('index.html') || event.request.url.endsWith('/')){
        return res;
      }
      return res;
    }).catch(()=> caches.match(event.request).then(r=> r || caches.match('/index.html')))
  );
});
