// 會員打開會員頁：畫面還沒接手之前就先換成紙色，不會先閃一下金色背景（12/24）。
// 只看這台裝置記得的「上次是不是會員」（MemberPage 的 ox-mb-last）；接手之後照真的狀態再決定一次。
// 為什麼是獨立一支：網站的安全設定不准執行直接寫在頁面裡的程式
try {
  var s = JSON.parse(localStorage.getItem('oxc.session') || 'null'), l = JSON.parse(localStorage.getItem('ox-mb-last') || 'null');
  if (s && s.user && l && l.member && l.u === s.user.id && !/^#join|access_token=/.test(location.hash)) {
    document.documentElement.classList.add('mb-in');
    var m = document.querySelector('meta[name="theme-color"]'); if (m && !/^#room/.test(location.hash)) m.setAttribute('content', '#f6eedf');
  }
} catch (e) { /* 無痕模式 */ }
