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
