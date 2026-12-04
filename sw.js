// Service worker: lưu sẵn ứng dụng để mở được khi không có mạng.
// Đổi VERSION mỗi khi cập nhật file để điện thoại tải bản mới.
const VERSION = 'hsk-boya-v3';
const APP_FILES = [
  './', './index.html', './manifest.webmanifest', './css/style.css',
  './js/data-vocab-extra.js', './js/data-vocab.js', './js/data-content.js', './js/data-exam.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === location.origin;
  const cdn = url.hostname === 'cdn.jsdelivr.net'; // thư viện & dữ liệu nét chữ Hanzi Writer
  if (!sameOrigin && !cdn) return;
  // Ưu tiên mạng cho file của app (để luôn có bản mới), lỗi mạng thì dùng bản đã lưu.
  // Với CDN: dùng bản đã lưu trước, chưa có mới tải về rồi lưu lại.
  e.respondWith(sameOrigin
    ? fetch(req).then(res => { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
    : caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      })));
});
