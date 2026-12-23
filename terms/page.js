// OX 交易名詞 /terms/：搜尋、分類、點開看圖（K 線一根一根跑）、詞跟詞互相跳
(function () {
  'use strict';
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 圖 ---------- */
  var V = document.currentScript ? (/\?v=\w+/.exec(document.currentScript.src) || [''])[0] : '';   // 跟著頁面的版本號，改版後不會拿到舊圖
  var cache = {};
  function svgOf(id) {   // 圖的內容：單檔版直接在頁面裡，網站版用到才下載
    var t = document.getElementById('p-' + id);
    if (t) return Promise.resolve(t.innerHTML);
    if (!cache[id]) cache[id] = fetch('/terms/fig/' + id + '.svg' + V).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).catch(function (e) { delete cache[id]; throw e; });
    return cache[id];
  }
  function play(fig) {
    var s = fig.querySelector('.cv svg'), b = fig.querySelector('.re'); if (!s) return;
    clearTimeout(fig._t); s.classList.remove('tmrun'); b.hidden = still; if (still) return;
    void s.getBoundingClientRect(); s.classList.add('tmrun'); b.style.opacity = .35;
    fig._t = setTimeout(function () { s.classList.remove('tmrun'); b.style.opacity = 1; }, +s.getAttribute('data-ms') || 8000);
  }
  function load(fig) {
    if (fig._on) return; fig._on = true;
    svgOf(fig.getAttribute('data-pic')).then(function (txt) {
      fig.querySelector('.cv').innerHTML = txt; play(fig);
    }).catch(function () { fig._on = false; });
  }
  var see = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { see.unobserve(e.target); load(e.target); } });
  }, { threshold: .35 }) : null;
  $('.fig').forEach(function (f) {
    if (see) see.observe(f); else load(f);
    f.querySelector('.re').addEventListener('click', function () { play(f); });
  });

  /* ---------- 跳到某個詞 ---------- */
  var bar = document.getElementById('bar'), book = document.querySelector('.book');
  var head = function () { return bar.offsetHeight + 10; };   // 查詞的紙條黏在最上面，跳過去要讓開它
  function go(id, smooth) {
    var e = document.getElementById(id); if (!e) return false;
    if (q.value) { q.value = ''; filter(); }
    if (e.tagName === 'DETAILS') e.open = true;
    var y = e.getBoundingClientRect().top + window.pageYOffset - (/^g-/.test(id) ? 0 : head() + 14);
    window.scrollTo({ top: Math.max(0, y), behavior: smooth && !still ? 'smooth' : 'auto' });
    if (!/^g-/.test(id)) { e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit'); }
    return true;
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]'); if (!a || ev.metaKey || ev.ctrlKey) return;
    var id = decodeURIComponent(a.getAttribute('href').slice(1));
    if (!document.getElementById(id)) return;
    ev.preventDefault();
    try { history.pushState(null, '', '#' + id); } catch (e) { /* 有的內嵌瀏覽器不給改網址 */ }
    go(id, true);
  });
  window.addEventListener('popstate', function () { var id = decodeURIComponent(location.hash.slice(1)); if (id) go(id, false); });

  /* ---------- 搜尋 ---------- */
  var q = document.getElementById('q'), none = document.getElementById('none'), items = $('[data-k]'), groups = $('.grp'), first = $('.first');
  var norm = function (s) { return s.toLowerCase().replace(/[\s、，,．.「」()（）]/g, ''); };
  items.forEach(function (e) { e._k = norm(e.getAttribute('data-k')); });
  function filter() {
    var v = norm(q.value), n = 0;
    items.forEach(function (e) { var ok = !v || e._k.indexOf(v) >= 0; e.hidden = !ok; if (ok) n++; });
    groups.forEach(function (g) {
      var any = !v || $('[data-k]:not([hidden])', g).length > 0; g.hidden = !any;
      $('.lines,.cards', g).forEach(function (b) { b.hidden = !!v && !b.querySelector('[data-k]:not([hidden])'); });
      $('.oth,.opn', g).forEach(function (b) { b.hidden = !!v; });
    });
    first.forEach(function (f) { f.hidden = !!v; });
    none.hidden = !v || n > 0;
    if (!none.hidden) {
      none.textContent = '還沒有「' + q.value.trim() + '」這個詞。到 ';
      var a = document.createElement('a'); a.href = 'https://lin.ee/pSdJA49'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'LINE 官方';
      none.appendChild(a); none.appendChild(document.createTextNode(' 告訴我們，我們補上。'));
    }
  }
  q.addEventListener('input', function () {
    filter();
    var top = book.getBoundingClientRect().top + window.pageYOffset - 10;
    if (q.value && Math.abs(window.pageYOffset - top) > 4) window.scrollTo(0, top);   // 打字時把結果捲到紙條下面
  });
  q.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.isComposing) return;
    var c = document.querySelector('.card:not([hidden])'); if (c) c.open = true;
    q.blur();
  });

  /* ---------- 現在在哪一組 ---------- */
  var chips = $('#chips a'), now = '';
  function spy() {
    var y = head() + 40, id = '';
    groups.forEach(function (g) { if (!g.hidden && g.getBoundingClientRect().top <= y) id = g.id; });
    if (id === now) return; now = id;
    chips.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + id); });
  }
  var tick = 0;
  window.addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(function () { tick = 0; spy(); }); }, { passive: true });

  if (location.hash.length > 1) { var h = decodeURIComponent(location.hash.slice(1)); requestAnimationFrame(function () { go(h, false); }); }
  spy();
})();
