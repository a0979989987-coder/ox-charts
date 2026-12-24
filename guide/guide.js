// OX 交易所新手教學 /guide/：每課的交易所分頁（沒有 JS 時全部攤開，各自有標題）
(function () {
  'use strict';
  // U 卡年底回饋到 2027/1/5 23:59（台北）：過了把那一段（data-ye）收起來，舊連結帶到 U 卡教學
  if (Date.now() >= Date.parse('2027-01-05T23:59:59+08:00')) {
    document.documentElement.classList.add('ye-over');
    if (location.hash === '#ucback') location.replace('#ucard');
  }
  document.querySelectorAll('.tabs').forEach(function (bar) {
    var sec = bar.parentNode, btns = bar.querySelectorAll('button');
    sec.classList.add('js-tabs');
    function pick(b) {
      btns.forEach(function (x) {
        var on = x === b; x.setAttribute('aria-selected', on ? 'true' : 'false');
        var p = document.getElementById(x.getAttribute('data-p')); if (p) p.hidden = !on;
      });
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { pick(b); }); });
    pick(btns[0]);
  });
  // 影片按了才載入 YouTube（沒按就不連出去）
  document.querySelectorAll('.vid').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (a.classList.contains('on')) return;
      e.preventDefault();
      document.querySelectorAll('.vid.on').forEach(function (x) { x.classList.remove('on'); var o = x.querySelector('iframe'); if (o) o.remove(); });
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.getAttribute('data-yt') + '?autoplay=1&playsinline=1&rel=0';
      f.title = a.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      a.appendChild(f); a.classList.add('on');
    });
  });
})();
