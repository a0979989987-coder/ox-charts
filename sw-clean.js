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
