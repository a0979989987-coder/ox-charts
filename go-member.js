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
