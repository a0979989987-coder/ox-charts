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
    untry(fig); var s = fig.querySelector('.cv svg'), b = fig.querySelector('.re'), y = fig.querySelector('.tryb'); if (!s) return; if (y) y.hidden = false;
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
    f.querySelector('.re').addEventListener('click', function () { play(f); }); var y = f.querySelector('.tryb'); if (y) y.addEventListener('click', function () { tryIt(f); });
  });

  /* ---------- 自己動手拉的圖 ---------- */
  // kbar／fractal／breakout：抓著圓鈕上下拉，一根 K 線跟著長；tf：手指左右拉，看 15 分一根一根疊成 4 小時和日線。全部用圖上原本那幾根的位置算，按重跑就變回原本的圖
  var NS = 'http://www.w3.org/2000/svg', INK = '#1F2430', BLUE = '#2C62B4';
  function el(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function word(p, s, x, y, o) { o = o || {}; var a = { x: x, y: y, 'font-size': o.size || 13, 'font-weight': o.hand ? 400 : 800, 'text-anchor': o.anchor || 'start', fill: o.c || INK, stroke: o.hand ? o.c : '#FAF5E9', 'stroke-width': o.hand ? .5 : 3.4, 'paint-order': 'stroke', 'stroke-linejoin': 'round' }; if (o.hand) a['font-family'] = "Iansui,'OX Hand','Klee One',cursive"; var t = el('text', a, p); t.textContent = s; return t; }
  function read(g) { var p = /M([\d.]+) ([\d.]+)V([\d.]+)/.exec(g.querySelector('path').getAttribute('d')), r = g.querySelector('rect'), y = +r.getAttribute('y'), up = g.querySelector('path').getAttribute('stroke') === INK, o = parseFloat(g.style.getPropertyValue('--o')); return { g: g, x: +p[1], h: +p[2], l: +p[3], o: o, c: up ? Math.min(y, o) : Math.max(o, y + +r.getAttribute('height')), w: +r.getAttribute('width') }; }
  function shape(g, x, w, o, h, l, c) { var up = c <= o, p = g.querySelector('path'), r = g.querySelector('rect'), k = up ? INK : BLUE; p.setAttribute('d', 'M' + x + ' ' + h + 'V' + l); p.setAttribute('stroke', k); r.setAttribute('x', x - w / 2); r.setAttribute('width', w); r.setAttribute('y', Math.min(o, c)); r.setAttribute('height', Math.max(1.2, Math.abs(c - o))); r.setAttribute('fill', up ? '#FFFDF6' : '#6BA0E6'); r.setAttribute('stroke', k); }
  var PULL = {
    kbar: { x: 148, w: 30, o: 128, top: 44, bot: 204, grip: 118, demo: [0, -52, 38, -16], solo: true },
    fractal: { k: 8, line: function (b) { return b[7].l; }, top: 54, bot: 206, grip: 62, demo: [0, 10, -6, 4], at: [16, 60], say: function (s, L) { return s.l > L ? ['跌破了，', '頂分型出來了'] : ['還沒跌破，', '繼續等']; }, hit: function (s, L) { return s.l > L ? L : null; } },
    breakout: { k: 22, line: function (b) { return b[8].h; }, top: 46, bot: 200, grip: 58, demo: [0, 16, -10, 6], at: [16, 66], say: function (s, L) { return s.h >= L ? ['還沒過去'] : s.c < L ? ['收盤站上了'] : ['影線過去了，', '收盤沒站上']; }, hit: function (s, L) { return s.h >= L ? null : L; } },
  };
  function untry(fig) { if (!fig._try) return; cancelAnimationFrame(fig._try.raf); fig._try.end(); fig._try = null; fig.classList.remove('trying'); fig.querySelector('.tryb').hidden = false; }
  function tryIt(fig) {
    var id = fig.getAttribute('data-pic'), cvs = fig.querySelector('.cv'), svg = cvs.querySelector('svg'); if (!svg || fig._try) return;
    clearTimeout(fig._t); svg.classList.remove('tmrun'); fig.querySelector('.re').style.opacity = 1; fig.querySelector('.re').hidden = false; fig.querySelector('.tryb').hidden = true; fig.classList.add('trying');
    var B = $('.tmk', svg).map(read), vw = svg.viewBox.baseVal.width, vh = svg.viewBox.baseVal.height, G = el('g', { fill: 'none' }, svg), T = fig._try = { raf: 0 }, grip = document.createElement('button');
    grip.type = 'button'; grip.className = 'grip' + (id === 'tf' ? ' lr' : ''); grip.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 9 5-5 5 5M7 15l5 5 5-5"/></svg>'; grip.setAttribute('aria-label', id === 'tf' ? '往左往右拉' : '往上往下拉'); cvs.appendChild(grip);
    var put = function (x, y) { grip.style.left = x / vw * 100 + '%'; grip.style.top = y / vh * 100 + '%'; }, held = false;
    var glide = function (to, ms, then) { var a = null, from = T.v; T.raf = requestAnimationFrame(function f(t) { if (a == null) a = t; var k = Math.min(1, (t - a) / ms); k = k * k * (3 - 2 * k); T.set(from + (to - from) * k); if (k < 1) T.raf = requestAnimationFrame(f); else if (then) then(); }); };
    if (id === 'tf') {
      var D = B[0], H = B.slice(1, 7), M = B.slice(7), marks = $('.tmm text', svg).filter(function (t) { return / 根$/.test(t.textContent); }), was = marks.map(function (t) { return t.textContent; });
      var ln = el('path', { stroke: '#D2261A', 'stroke-width': 1.4, 'stroke-dasharray': '3 3', 'stroke-opacity': .8 }, G), vl = el('path', { stroke: '#D2261A', 'stroke-width': 1.4 }, G), acc = function (b, L) { var h = 1e9, l = -1e9; L.forEach(function (m) { h = Math.min(h, m.h); l = Math.max(l, m.l); }); shape(b.g, b.x, b.w, L[0].o, h, l, L[L.length - 1].c); };
      T.set = function (v) { T.v = v = Math.max(0, Math.min(95, v)); var n = Math.round(v); M.forEach(function (m, i) { m.g.style.opacity = i <= n ? 1 : .13; }); acc(D, M.slice(0, n + 1)); H.forEach(function (b, i) { var L = M.slice(i * 16, Math.min(n + 1, i * 16 + 16)); b.g.style.opacity = L.length ? 1 : 0; if (L.length) acc(b, L); }); var m = M[n]; ln.setAttribute('d', 'M' + (D.x + 14) + ' ' + m.c + 'H' + m.x); vl.setAttribute('d', 'M' + m.x + ' 42V186'); if (marks.length > 2) { marks[1].textContent = Math.ceil((n + 1) / 16) + ' 根'; marks[2].textContent = n + 1 + ' 根'; } put(m.x, 28); };
      T.move = function (x) { T.set((x - M[0].x) / (M[95].x - M[0].x) * 95); }; T.key = function (d) { T.set(Math.round(T.v) + d); };
      T.end = function () { B.forEach(function (b) { b.g.style.opacity = ''; }); [D].concat(H).forEach(function (b) { shape(b.g, b.x, b.w, b.o, b.h, b.l, b.c); }); marks.forEach(function (t, i) { t.textContent = was[i]; }); svg.removeChild(G); cvs.removeChild(grip); };
      T.set(0); if (still) T.set(40); else glide(40, 1700);
    } else {
      var c = PULL[id], b = c.solo ? null : B[c.k], X = b ? b.x : c.x, W = b ? Math.max(b.w, 9) : c.w, O = b ? b.o : c.o, L = c.line && c.line(B), s = { h: O, l: O, c: O };
      $('.tmm', svg).forEach(function (g) { g.style.opacity = 0; }); B.forEach(function (q, i) { if (c.solo || i >= c.k) q.g.style.opacity = c.solo || i === c.k ? 0 : .14; });
      var low = c.solo ? $('text', svg).filter(function (t) { return /K（/.test(t.textContent); }) : []; low.forEach(function (t) { t.style.opacity = 0; });
      if (L) el('path', { d: 'M' + (B[id === 'fractal' ? 7 : 8].x - 6) + ' ' + L + 'H' + (vw - 14), stroke: '#8A5A00', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, G);
      var pl = el('path', { stroke: '#D2261A', 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }, G), K = el('g', {}, G); el('path', { 'stroke-width': c.solo ? 1.6 : 1.3 }, K); el('rect', { 'stroke-width': c.solo ? 1.4 : 1.1 }, K);
      var ring = el('path', { d: 'M-13 3C-16-12-3-18 8-14C20-9 19 10 7 15C-5 19-17 12-13-2C-10-12 2-17 12-12', stroke: '#D2261A', 'stroke-width': 3.4, 'stroke-linecap': 'round' }, G), tx = el('g', {}, G), now = '';
      T.set = function (v) {
        T.v = v = Math.max(c.top, Math.min(c.bot, v)); s.c = v; s.h = Math.min(s.h, v); s.l = Math.max(s.l, v); shape(K, X, W, O, s.h, s.l, v); pl.setAttribute('d', 'M' + (X + W / 2 + 2) + ' ' + v + 'H' + (X + c.grip)); put(X + c.grip, v);
        if (c.solo) {
          while (tx.firstChild) tx.removeChild(tx.firstChild);
          var A = [['最高', s.h], ['開始', O], ['最低', s.l]], up = Math.min(O, v), dn = Math.max(O, v); if (O - s.h < 3) A[0][2] = 1; if (s.l - O < 3) A[2][2] = 1; A = A.filter(function (a) { return !a[2]; }); var ys = A.map(function (a) { return a[1]; }), oi = 0; A.forEach(function (a, i) { if (a[0] === '開始') oi = i; }); if (oi > 0) ys[0] = Math.min(ys[0], ys[oi] - 18); if (oi < A.length - 1) ys[A.length - 1] = Math.max(ys[A.length - 1], ys[oi] + 18);
          A.forEach(function (a, i) { el('path', { d: 'M' + (X - W / 2 - 3) + ' ' + a[1] + 'L' + (X - W / 2 - 17) + ' ' + ys[i], stroke: '#5E5542', 'stroke-opacity': .55 }, tx); word(tx, a[0], X - W / 2 - 21, ys[i] + 4.5, { anchor: 'end' }); });
          if (dn - up > 34) word(tx, '實體', X + W / 2 + 9, (up + dn) / 2 + 5, { c: '#1F5DA8', size: 14 }); if (up - s.h > 20) word(tx, '影線', X + 9, (up + s.h) / 2 + 3, { c: '#1F5DA8', size: 14 }); if (s.l - dn > 20) word(tx, '影線', X + 9, (dn + s.l) / 2 + 7, { c: '#1F5DA8', size: 14 });
          word(tx, '現在', X + c.grip - 30, v - 7, { hand: 1, c: '#D2261A', size: 17, anchor: 'end' }); ring.setAttribute('visibility', 'hidden');
        } else {
          var w = c.say(s, L), h = c.hit(s, L), k = w.join(''); if (k !== now) { now = k; while (tx.firstChild) tx.removeChild(tx.firstChild); w.forEach(function (q, i) { word(tx, q, c.at[0], c.at[1] + i * 25, { hand: 1, c: '#D2261A', size: 21 }); }); }
          if (h != null) { ring.setAttribute('transform', 'translate(' + X + ' ' + h + ') scale(.62)'); ring.setAttribute('visibility', 'visible'); } else ring.setAttribute('visibility', 'hidden');
        }
      };
      T.key = function (d) { T.set(T.v - d * 4); }; T.end = function () { $('.tmm', svg).forEach(function (g) { g.style.opacity = ''; }); B.forEach(function (q) { q.g.style.opacity = ''; }); low.forEach(function (t) { t.style.opacity = ''; }); svg.removeChild(G); cvs.removeChild(grip); };
      T.set(O + (c.solo ? 0 : c.demo[0])); if (!still) { var i = 0; (function run() { if (++i < c.demo.length) glide(O + c.demo[i], c.solo ? 620 : 420, run); })(); } else if (c.solo) { T.set(O - 52); T.set(O - 18); }
    }
    var start = null, at = function (e) { var r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * vw, (e.clientY - r.top) / r.height * vh]; };
    grip.addEventListener('pointerdown', function (e) { cancelAnimationFrame(T.raf); start = [at(e), T.v]; held = true; grip.classList.add('on'); try { grip.setPointerCapture(e.pointerId); } catch (x) { /* 舊瀏覽器 */ } e.preventDefault(); });
    grip.addEventListener('pointermove', function (e) { if (!held) return; var p = at(e); if (T.move) T.move(p[0]); else T.set(start[1] + p[1] - start[0][1]); });
    ['pointerup', 'pointercancel'].forEach(function (n) { grip.addEventListener(n, function () { held = false; grip.classList.remove('on'); }); });
    grip.addEventListener('keydown', function (e) { var d = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); cancelAnimationFrame(T.raf); T.key(d); } });
  }

  /* ---------- 先排看得到的，其他組等手機有空再一組一組排（位置才會準） ---------- */
  var late = $('.grp').slice(1), idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 1500 }); } : function (f) { setTimeout(f, 60); };
  function lay(upto) { while (late.length) { var g = late[0]; if (upto && upto !== g && !(upto.compareDocumentPosition(g) & 2) && !g.contains(upto)) return; late.shift().classList.add('in'); } }   // 不給＝全部排好；給一個＝排到它那組為止
  function step() { if (!late.length) return; late.shift().classList.add('in'); idle(step); }
  window.addEventListener('load', function () { (document.fonts && document.fonts.ready || Promise.resolve()).then(function () { idle(step); }); });

  /* ---------- 跳到某個詞 ---------- */
  var bar = document.getElementById('bar'), book = document.querySelector('.book');
  var head = function () { return bar.offsetHeight + 10; };   // 查詞的紙條黏在最上面，跳過去要讓開它
  function go(id, smooth) {
    var e = document.getElementById(id); if (!e) return false;
    if (q.value) { q.value = ''; filter(); }
    lay(e);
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
  // 封面那本書還看得到的時候，打字就翻書：找最像的那個詞，書翻過去停在那一頁；書已經捲走了就照舊只列結果
  var names = items.filter(function (e) { return /\b(ln|card)\b/.test(e.className); }).map(function (e) { var c = e.tagName === 'DETAILS', n = e.querySelector(c ? '.nm' : 'dt'), k = e.getAttribute('data-k').slice(0, -e.querySelector(c ? '.one' : 'dd').textContent.length), s = n.querySelector('small'), t = s ? n.textContent.slice(0, -s.textContent.length) : n.textContent; return { id: e.id, n: norm(t), p: t.toLowerCase().split(/[、（）()]/).map(norm), w: k.split(' ').map(norm) }; });
  function best(v) { var b = 0, id = ''; names.forEach(function (x) { var s = x.n === v ? 9 : x.p.indexOf(v) >= 0 ? 8 : x.w.indexOf(v) >= 0 ? 7 : x.n.indexOf(v) === 0 ? 6 : x.w.some(function (w) { return w.indexOf(v) === 0; }) ? 5 : x.n.indexOf(v) > 0 ? 4 : x.w.some(function (w) { return w.indexOf(v) > 0; }) ? 3 : 0; if (s > b) { b = s; id = x.id; } }); return id; }
  var bt = 0, ZY = /[\u3105-\u312f\u02c7\u02ca\u02cb\u02d9]/;
  function turnTo() { var B = window.OXBook, v = norm(q.value), id = v && best(v); if (!B || !B.near() || (v && !id)) return false; clearTimeout(bt); if (id) bt = setTimeout(function () { B.find(id); }, 220); return true; }
  // 手機鍵盤跳出來會蓋掉下半部：把紙條推到鍵盤上緣，書留在紙條上面
  function above() { var B = window.OXBook, vv = window.visualViewport; if (!B || !vv || document.activeElement !== q || !B.near()) return; var y = window.pageYOffset + bar.getBoundingClientRect().bottom - (vv.offsetTop + vv.height - 10); if (y > 0 && vv.height < window.innerHeight - 90) window.scrollTo(0, y); }
  q.addEventListener('focus', function () { var B = window.OXBook; if (B && B.near()) B.typing(true); });
  q.addEventListener('blur', function () { var B = window.OXBook; if (B) B.typing(false); });
  if (window.visualViewport) { var ab = 0; visualViewport.addEventListener('resize', function () { clearTimeout(ab); ab = setTimeout(above, 80); }); }
  q.addEventListener('compositionend', function () { onType(); });
  q.addEventListener('input', function (e) { if (e.isComposing && ZY.test(q.value)) return; onType(); });   // 注音還沒選字之前先不找
  function onType() {
    lay();
    filter(); if (turnTo()) return;
    var top = book.getBoundingClientRect().top + window.pageYOffset - 10;
    if (q.value && Math.abs(window.pageYOffset - top) > 4) window.scrollTo(0, top);   // 打字時把結果捲到紙條下面
  }
  q.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.isComposing) return;
    var c = document.querySelector('.card:not([hidden])'); if (c && !(window.OXBook && OXBook.near())) c.open = true;
    q.blur();
  });

  // 手機上不能放大、長按不跳選單（輸入框照舊）
  ['gesturestart', 'gesturechange'].forEach(function (t) { document.addEventListener(t, function (e) { e.preventDefault(); }, { passive: false }); });
  document.addEventListener('contextmenu', function (e) { if (window.matchMedia('(hover: none)').matches && e.target !== q) e.preventDefault(); });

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

  var room = function () { document.documentElement.style.setProperty('--bar', (head() + 14) + 'px'); };   // 查詞紙條有多高，給 terms.css 的 scroll-margin-top 用
  room(); window.addEventListener('resize', room);
  if (location.hash.length > 1) {
    var h = decodeURIComponent(location.hash.slice(1)), mine = true;
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(function (n) { window.addEventListener(n, function () { mine = false; }, { passive: true, once: true }); });
    requestAnimationFrame(function () { go(h, false); });
    window.addEventListener('load', function () {   // 字體換好之後高度會變，人還沒動過就再對準一次
      (document.fonts && document.fonts.ready || Promise.resolve()).then(function () {
        var e = document.getElementById(h); if (!mine || !e) return; lay(e); room();
        window.scrollTo(0, Math.max(0, e.getBoundingClientRect().top + window.pageYOffset - (/^g-/.test(h) ? 0 : head() + 14)));
      });
    });
  }
  spy();
})();
