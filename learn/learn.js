// OX 教學 /learn/：圖卡點了全螢幕看（左右滑、鍵盤左右、Esc 關），複製推薦碼。沒有 JS 時連結直接開圖
(function () {
  'use strict';
  var lb = document.getElementById('lb');
  if (!lb) return;
  var img = lb.querySelector('.lb-img'), n = lb.querySelector('.lb-n');
  var prev = lb.querySelector('.lb-prev'), next = lb.querySelector('.lb-next'), x = lb.querySelector('.lb-x');
  var list = [], at = 0, back = null;

  function show(i) {
    at = Math.max(0, Math.min(list.length - 1, i));
    var a = list[at];
    img.src = a.getAttribute('href');
    img.alt = (a.querySelector('img') || {}).alt || '';
    n.textContent = (at + 1) + ' / ' + list.length;
    prev.disabled = at === 0; next.disabled = at === list.length - 1;
    var nx = list[at + 1]; if (nx) { var pre = new Image(); pre.src = nx.getAttribute('href'); }
  }
  function open(gal, a) {
    list = Array.prototype.slice.call(gal.querySelectorAll('a'));
    back = a;
    lb.hidden = false; document.documentElement.classList.add('lb-open');
    show(list.indexOf(a));
    x.focus();
  }
  function close() {
    lb.hidden = true; document.documentElement.classList.remove('lb-open');
    img.removeAttribute('src');
    if (back) back.focus();
  }

  document.querySelectorAll('.gal').forEach(function (gal) {
    gal.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a');
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); open(gal, a);
    });
  });
  x.addEventListener('click', close);
  prev.addEventListener('click', function () { show(at - 1); });
  next.addEventListener('click', function () { show(at + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(at - 1);
    else if (e.key === 'ArrowRight') show(at + 1);
  });
  // 手機：左右滑換張，往下滑關掉
  var sx = 0, sy = 0, on = false;
  lb.addEventListener('touchstart', function (e) { if (e.touches.length !== 1) return; on = true; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (!on) return; on = false;
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(at + (dx < 0 ? 1 : -1));
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) close();
  }, { passive: true });

  // 複製幣託推薦碼
  document.querySelectorAll('.copy[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy'), t = b.textContent;
      var done = function () { b.textContent = '已複製 ' + v; b.classList.add('ok'); setTimeout(function () { b.textContent = t; b.classList.remove('ok'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(done, function () { b.textContent = '推薦碼 ' + v; });
      else b.textContent = '推薦碼 ' + v;
    });
  });
})();
