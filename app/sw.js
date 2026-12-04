/* Service worker: lưu sẵn ứng dụng để mở được khi không có mạng.
   Khi sửa nội dung, tăng VERSION để máy người dùng tải bản mới. */
const VERSION = 'ktc-v1.2.0';
const SHELL = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'data/ch00.js', 'data/ch01.js', 'data/ch02.js', 'data/ch03.js', 'data/ch04.js', 'data/ch05.js',
  'data/ch06.js', 'data/ch07.js', 'data/ch08.js', 'data/ch09.js', 'data/ch10.js', 'data/ch11.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const url = new URL(req.url);
  // Chỉ xử lý file của chính ứng dụng; lệnh gọi AI và PDF đi thẳng ra mạng
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/docs/')) return;
  // Ưu tiên bản mới trên mạng, mất mạng thì dùng bản đã lưu
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
