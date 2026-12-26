// Giữ bản sao mọi tệp để mở được khi không có mạng. Sửa app thì tăng số BAN.
const BAN = 'viec-can-lam-4';
const TEP = ["./", "index.html", "kieu.css", "nen.js", "app.js", "loc.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "nen/ban-hoc-chan.jpg", "nen/ban-hoc-dau.jpg", "nen/be-va-meo-chan.jpg", "nen/be-va-meo-dau.jpg", "nen/cham-chi-chan.jpg", "nen/cham-chi-dau.jpg", "nen/hong-pastel-dau.jpg", "nen/huong-duong-chan.jpg", "nen/huong-duong-dau.jpg", "nen/meo-vang-chan.jpg", "nen/meo-vang-dau.jpg", "nen/nau-hoa-dau.jpg", "nen/net-ve-dau.jpg", "nen/sach-va-tra-chan.jpg", "nen/sach-va-tra-dau.jpg", "nen/tho-con-dau.jpg", "nen/troi-xanh-dau.jpg", "nen/tuan-xanh-dau.jpg", "nen/vang-caro-dau.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(BAN).then(c => c.addAll(TEP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ds => Promise.all(ds.filter(k => k.startsWith('viec-can-lam-') && k !== BAN).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // bộ đọc hình, đọc PDF: tải một lần rồi giữ lại để lần sau dùng không cần mạng
  if (e.request.url.startsWith('https://cdn.jsdelivr.net/')) {
    e.respondWith(caches.open('thu-vien-loc').then(async c => {
      const co = await c.match(e.request);
      if (co) return co;
      const r = await fetch(e.request);
      if (r.ok) c.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
