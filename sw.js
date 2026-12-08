// 離線快取：只放圖（幣種圖示、App 圖示、打包進去的圖片），第二次打開直接用手機裡的。
// 首頁和版本檔（index.html、version.json）一律走網路，才拿得到新版。
// 12/08 資安：程式檔（.js／.css）不再放這裡，交給瀏覽器自己的暫存（檔名帶雜湊、伺服器有給 4 小時暫存，一樣快）。
//   原因：這個快取網頁裡的程式寫得進去。Pine 直譯器之前有洞（特製腳本能跳出去、把假程式檔寫進這個快取，之後每次打開都跑假的）；
//   洞補了，但只要程式檔還從這裡拿，哪天又有別的洞，假檔一樣留得下來。瀏覽器自己的暫存，網頁裡的程式寫不進去。
//   所以：① 啟用新版時把「所有名字」的快取全部刪掉（之前可能被寫過的、預先寫好等著的都算）② 之後只收、只交圖片
//   ③ 沒網路時不再從快取拿首頁（正常程式從來不會把首頁存進快取，那條備援只有寫假首頁的人用得到）
const CACHE = 'oxc-img-v1';
const isImg = r => /^image\//i.test(r.headers.get('content-type') || '');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).catch(() => {}).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  // 打開網頁（首頁）一律拿最新的，不用瀏覽器暫存；連不上才照瀏覽器平常的方式再試一次（瀏覽器自己的暫存，不是上面那個快取）
  if (req.mode === 'navigate') { e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => fetch(req))); return; }
  // 只管圖片；程式檔和其他東西不攔，照瀏覽器平常的方式拿
  if (req.destination !== 'image' || !/\/(assets|coins|icons)\//.test(u.pathname)) return;
  e.respondWith((async () => {
    let c = null;
    try { c = await caches.open(CACHE); const hit = await c.match(req); if (hit && isImg(hit)) return hit; } catch { /* 快取壞了就直接走網路 */ }
    const res = await fetch(req);
    if (c && res.ok && isImg(res)) {
      c.put(req, res.clone()).catch(() => {});
      // 別一直堆：超過 400 個就清掉最早的 100 個
      c.keys().then(ks => { if (ks.length > 400) ks.slice(0, 100).forEach(k => c.delete(k)); }).catch(() => {});
    }
    return res;
  })());
});

// 點快訊通知：打開（或切回）OX Trading；後台通知（日報、檢舉）打開後台那一頁
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {};
  if (d.staff && typeof d.url === 'string' && /^\.\/admin\.html(#\/[a-z]{1,20})?$/.test(d.url)) { e.waitUntil(self.clients.openWindow(d.url)); return; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});

// 推播（快訊後台 ox-alerts 發的）：一定要跳系統通知（iPhone 規定）；App 開著的話也轉給 App（跳視窗、響我們的鈴聲）
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: 'OX 快訊', body: e.data ? e.data.text() : '' }; }
  e.waitUntil((async () => {
    await self.registration.showNotification(d.title || 'OX 快訊', { body: d.body || '', icon: './icons/icon-192.png?v=1127', badge: './icons/icon-192.png?v=1127', tag: d.tag || 'ox-alert-' + Date.now(), renotify: true, data: d, timestamp: d.ts || Date.now() });
    const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    cs.forEach(c => c.postMessage({ type: 'ox-push', d }));
  })());
});
