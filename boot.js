// OX Trading 開機小程式（12/22 第五輪）：首頁在所有程式檔之前先跑這一支。
// 以前是三支檔一支接一支下載（sw-clean.js → reset-local.js → go-member.js），後面的程式檔和樣式表全在等；現在併成一支，先後順序不變。
// ★ 第 1～3 段是那三支檔的內容，一個字都沒改貼進來的。要改請改原本那一支，再把同一段貼過來；
//   兩邊不一樣的話打包會直接停下來（vite.config.ts 的 ox-startup），node scripts/indcheck/tests/r5_startup_boot.mjs 也會比。
//   三支原檔都要留著：sw-clean.js 後台、會員、報名、福利頁還在單獨用；另外兩支留給還開著舊版首頁的人。
// 為什麼是獨立一支、放在網站最外層：① 網站的安全設定不准執行直接寫在頁面裡的程式（只准同網域的檔案）
//   ② 舊版離線快取程式只會從快取交 /assets、/coins、/icons 底下的檔；這支不在那幾個資料夾，一律走網路，放不進假的
// 每一段各自包起來、各自接錯誤：前面一段出錯不會讓後面幾段不跑。
try { performance.mark('ox:boot'); } catch (e) { /* 舊瀏覽器沒有就算了（啟動計時點，說明在 src/startup.ts） */ }

/* ===== 1／5　sw-clean.js（取消不是我們裝的離線快取註冊）===== */
// 12/08 資安：App 自己只裝一個離線快取程式（範圍＝這個資料夾）。範圍比它窄的（例如只管 /?p1）不是我們裝的：
// 以前 Pine 直譯器有洞的時候，進得來的人可以先多裝幾個「舊版」的窄範圍，等我們換新版、清掉假程式檔之後，靠它們把假檔再交出來幾次。
// 每次打開都先把這種註冊取消。首頁、後台頁在所有程式檔之前載這一支。
// 為什麼是獨立一支、放在最外層：① 網站的安全設定不准執行直接寫在頁面裡的程式（只准同網域的檔案）
// ② 舊版離線快取程式只會從快取交 /assets、/coins、/icons 底下的檔；這支不在那幾個資料夾，一律走網路（或瀏覽器自己的暫存），放不進假的
(function () {
  try {
    var b = new URL('./', location.href).href, sw = navigator.serviceWorker;
    if (sw) sw.getRegistrations().then(function (rs) { rs.forEach(function (r) { if (r.scope !== b && r.scope.indexOf(b) === 0) r.unregister(); }); }).catch(function () {});
  } catch (e) { /* 不支援就算了 */ }
})();

/* ===== 2／5　reset-local.js（網址帶 ?reset=1：清掉這台的本機資料）===== */
// 12/13 Rush66（電腦讀不到 K 線、清單清掉還是一樣）：網址加 ?reset=1（或設定→常用→「重置本機資料」）就把這台的 OX 本機資料清掉再開。
// 登入留著；有登入的話設定、觀察清單、畫線、快訊會從雲端拿回來。沒登入會先警告（清掉就沒了）。
// 一定要排在所有程式檔前面跑：程式一載入就會把舊存檔讀進來、之後又寫回去，要在那之前清。
// 不能直接寫在頁面裡（安全設定 script-src 'self' 不准頁面內的程式），所以是獨立一支檔
(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (!q.has('reset')) return;
    var logged = !!localStorage.getItem('oxc.session');
    var ok = window.confirm(logged
      ? '要重置這台的 OX 本機資料嗎？\n\n登入會留著，設定、觀察清單、畫線、快訊會從雲端重新拿回來。'
      : '要重置這台的 OX 本機資料嗎？\n\n你沒有登入：這台的設定、觀察清單、畫線、快訊都會清掉，沒辦法復原。');
    if (ok) {
      Object.keys(localStorage).forEach(function (k) { if (k.indexOf('oxc.') === 0 && k !== 'oxc.session') localStorage.removeItem(k); });
      try { sessionStorage.clear(); } catch (e) { /* ignore */ }
      ['oxc-kv', 'oxc-tw-pattern-index'].forEach(function (d) { try { indexedDB.deleteDatabase(d); } catch (e) { /* ignore */ } });
      if (window.caches) caches.keys().then(function (ks) { ks.forEach(function (k) { caches.delete(k); }); }).catch(function () {});
    }
    q.delete('reset');
    var s = q.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
  } catch (e) { /* 不支援就算了 */ }
})();

/* ===== 3／5　go-member.js（舊連結轉去會員／福利／報名頁）===== */
// 12/10 會員頁、OX 福利、活動報名從圖表 App 分出來，各自一頁。
// 舊連結（信件、資料庫裡的訊息、Discord 授權回來、別人轉貼的）還是 oxtrading.app/?member、?gift、#member、?join=代號：
// 在圖表程式載入之前就轉到新頁，不先跳出圖表。放在網站最外層、獨立一支檔（安全設定不准頁面裡直接寫程式）。
//   ?member[=老師][&dc=結果]、#member[=老師] → member/?t=老師&dc=結果
//   ?gift、#gift                             → gift/（12/10 福利自己一頁）
//   ?quest                                   → quest/（12/25 交易闖關自己一頁）
//   ?join=代號[&src=來源]                     → join/?e=代號&src=來源
(function () {
  try {
    var q = new URLSearchParams(location.search), h = location.hash, base = new URL('./', location.href).href;
    var hm = /^#member(?:=([\w-]{1,20}))?$/.exec(h);
    if (q.has('join')) {
      var e = (q.get('join') || '').toLowerCase(), src = (q.get('src') || '').toLowerCase();
      if (/^[a-z0-9][a-z0-9-]{1,30}$/.test(e)) { location.replace(base + 'join/?e=' + e + (/^[a-z0-9_-]{1,20}$/.test(src) ? '&src=' + src : '')); return; }
    }
    if (q.has('gift') || h === '#gift') { location.replace(base + 'gift/'); return; }
    if (q.has('quest')) { location.replace(base + 'quest/'); return; }
    if (q.has('member') || hm) {
      var t = q.get('member') || (hm && hm[1]) || '', dc = q.get('dc') || '', p = [];
      if (/^(snsheng|sheng|chameleon|lucas)$/.test(t)) p.push('t=' + t);
      if (/^(ok|fail|nomember)$/.test(dc)) p.push('dc=' + dc);
      location.replace(base + 'member/' + (p.length ? '?' + p.join('&') : ''));
    }
  } catch (err) { /* 不支援就留在圖表 */ }
})();

/* ===== 4／5　主題：畫第一格之前就把深色／淺色設好 =====
   以前網頁寫死淺色，要等主程式跑起來才換；用深色的人每次開站都先看到一片淺色。
   讀的是 App 存的一個小 key（oxc.boot.v1＝「模式|深淺|自訂底色」，src/App.tsx 在主題變的時候寫）；沒有這個 key 就維持淺色，跟以前一樣。
   排在第 2 段後面：重置本機資料之後這個 key 也清掉了，會回到淺色。彈出視窗（?pop=）讀同一個 key。
   這裡只是先頂著；主程式起來會照完整的設定再套一次（src/ui/theme.ts）。 */
(function () {
  try {
    var v = localStorage.getItem('oxc.boot.v1');
    if (!v) return;
    var p = v.split('|'), mode = p[0], base = p[1], bg = p[2] || '', h = document.documentElement;
    if (mode === 'system') base = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    if (base !== 'dark' && base !== 'light') return;
    h.setAttribute('data-theme', base);
    // 自訂主題的底色：只收 #rrggbb（跟 ui/theme.ts 同一條規則），給開站骨架用
    if (mode === 'custom' && /^#[0-9a-f]{6}$/i.test(bg)) h.style.setProperty('--ox-boot-bg', bg);
  } catch (e) { /* 讀不到就照預設 */ }
})();

/* ===== 5／5　外殼先抓：電腦版或手機版的程式檔二選一 =====
   以前要等主程式下載、跑起來才知道要抓哪一個外殼，慢手機上多等一趟。
   檔名在打包時寫進這一頁的 <meta name="ox-pre-m">（手機）和 <meta name="ox-pre-d">（電腦），這裡照螢幕挑一組，加上預先下載的標籤。
   ★ 判斷式要跟 src/App.tsx 的 useIsMobile 一模一樣（測試會比）。挑錯、檔名對不上都只是白抓，主程式還是照自己的判斷載，不會壞。
   馬上要轉去會員／福利／報名頁的不抓。開發模式沒有那兩個 meta，這段什麼都不做。 */
(function () {
  try {
    if (/[?&](member|gift|join|quest)\b/.test(location.search) || /^#(member|gift)\b/.test(location.hash)) return;
    var mob = !!window.matchMedia && matchMedia('(max-width: 767px), (pointer: coarse) and (max-height: 520px)').matches;
    var m = document.querySelector('meta[name="ox-pre-' + (mob ? 'm' : 'd') + '"]');
    if (!m) return;
    (m.getAttribute('content') || '').split(' ').forEach(function (u) {
      if (!/^\.\/assets\/[\w.-]+\.(js|css)$/.test(u)) return;   // 只收這個網站自己 assets 底下的檔
      var l = document.createElement('link');
      if (/\.css$/.test(u)) { l.rel = 'preload'; l.as = 'style'; } else l.rel = 'modulepreload';
      l.crossOrigin = ''; l.href = u;
      document.head.appendChild(l);
    });
  } catch (e) { /* 不支援就算了 */ }
})();
