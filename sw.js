const CACHE_NAME = 'mezrab-app-v1.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png'
];

// نصب
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

// فعال‌سازی - پاک کردن کش قدیمی
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

// درخواست - Cache First برای آفلاین
self.addEventListener('fetch', event => {
  // Supabase API رو کش نکن - همیشه آنلاین
  if (event.request.url.includes('supabase.co')) {
    return;
  }
  event.respondWith(
    caches.match(event.request).then(res => res || fetch(event.request).catch(()=> caches.match('/index.html')))
  );
});
