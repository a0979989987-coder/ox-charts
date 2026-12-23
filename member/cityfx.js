/* 會員頁、活動報名頁的背景（12/24）：跟官網首頁同一支水晶柱子（about/city.js），接成頁面原本用的那套開關 window.OXFX，頁面程式不用改。
   按「註冊成為 OX 會員」「立即報名」：整條水晶大道往卡片衝、盡頭的光收進卡片，卡片再打開成整頁；關掉：從卡片那邊一排一排亮回來。
   3D 還沒準備好、或手機不能跑 3D：底下墊著同一個地方的靜態圖（src/site/crystal.css），按下去一樣往卡片放大。
   想換回原本的星系：兩頁 index.html 的 <body> 改回 <canvas id="fx"> 和 member/fx.js（那支還留著）。 */
(function () {
  'use strict';
  var root = document.documentElement, cv = document.getElementById('city');
  if (!cv) return;
  function city() { return window.OXCITY; }
  function height() { return cv.clientHeight || window.innerHeight; }
  // 卡片中心在由上往下幾 px。now＝現在看到的位置；不給就算成「沒有往下滑」的位置
  function card(now) {
    var el = document.querySelector('.mb-cardbox'), r = el && el.getBoundingClientRect();
    return r && r.height ? r.top + r.height / 2 + (now ? 0 : window.pageYOffset || 0) : 0;
  }
  // 大道盡頭的光（地平線）放在卡片正後面：靜態圖看 --vy，3D 看 aim
  function aim(y) {
    if (!y) return;
    FX.f = y / height();
    document.body.style.setProperty('--vy', Math.round(y) + 'px');   // 要放在 body：crystal.css 的預設值也寫在 body 上，寫在 html 會被蓋掉
    if (city()) city().aim(FX.f);
  }
  var FX = window.OXFX = {
    ok: true, f: 0,
    relayout: function () { aim(card()); },
    suck: function (on) {
      if (on) aim(card(true));
      if (city()) city().rush(on);
      root.classList.toggle('rushing', !!on);
      return new Promise(function (done) { setTimeout(done, on ? 860 : 0); });
    },
    // 用不到就停下來（會員在自己的房間裡、註冊流程開著）；3D 還沒開始準備的話就先不要準備，用得到再開始
    pause: function (b) {
      if (b) { root.classList.remove('rushing'); window.OXHOLD = window.OXHOLD || true; }
      else { var go = window.OXHOLD; window.OXHOLD = null; if (typeof go === 'function') go(); }
      if (city()) city().hold(b);
    },
    burst: function () { },
  };
  // 頁面還沒畫出來之前，先用 crystal.css 算好的位置（卡片會出現在哪），3D 第一格就對得準
  FX.f = (parseFloat((getComputedStyle(cv).transformOrigin || '').split(' ')[1]) || height() * .32) / height();
  if (root.classList.contains('mb-in') || root.classList.contains('mf-open')) FX.pause(true);   // 一打開就在會員自己的房間、或登入回來正在填資料
  // 手機轉橫：等畫面真的換好大小再量一次卡片在哪（有的瀏覽器先通知、後排版，所以兩個都聽）
  var rt; function again() { clearTimeout(rt); rt = setTimeout(FX.relayout, 180); }
  window.addEventListener('resize', again);
  if (window.ResizeObserver) new ResizeObserver(again).observe(cv);
})();
