// OX 交易所新手教學 /guide/：每課的交易所分頁（沒有 JS 時全部攤開，各自有標題）
(function () {
  'use strict';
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
})();
