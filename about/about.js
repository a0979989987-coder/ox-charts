/* OX Trading /about
   1. 字和介面滾到才浮上來（IntersectionObserver，不聽 scroll）
   2. 細光只在畫面裡才跑
   3. 上方列捲動後變實色、手機選單
   4. 免費／會員兩個版本（v3）：上方列中間切換；所有「加入會員」按鈕都切到會員版、跳到「怎麼加入」那張卡；網址 #join 等會員段落直接打開會員版
   5. 背景粒子（v3）：每一段一種流法、一種顏色（K 線、連成網、往上冒、漩渦、沿著 W 走、波浪、往外散、往中間聚…）；
      換段時不重來、不震，粒子自己慢慢被拉成下一段的樣子，顏色一起漸變（約 1.4 秒）
   6. 實機影片：進畫面才載入、才播，離開就暫停；減少動態時不自動播，改成給播放鍵
   10. 7 天交易訓練報名入口（帶 data-t7 的）：12/14（一）18:00 截止後自動消失
   這支放在 <head> 同步載入：先加 class 決定要不要藏起來等浮上，避免先閃一下再消失。正式站 CSP 只准同網域 script，不要改成內嵌。 */
(function () {
  'use strict';
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = !!(mq && mq.matches);
  var hasIO = 'IntersectionObserver' in window;
  root.classList.add('js');
  if (!reduce && hasIO) root.classList.add('rv-on');

  // 會員段落的錨點：網址帶這些就直接打開會員版
  var MEMBER_IDS = { join: 1, 'm-learn': 1, 'm-tools': 1, 'm-t7': 1, 'm-perks': 1, member: 1 };
  var hash0 = (location.hash || '').slice(1);
  root.setAttribute('data-mode', MEMBER_IDS[hash0] ? 'member' : 'free');

  // 7 天交易訓練報名截止：台灣時間 12/14（一）18:00。過了就先加 class，報名入口一開始就不畫
  var T7_END = Date.parse('2026-12-14T18:00:00+08:00');
  var t7Over = function () { return Date.now() >= T7_END; };
  if (t7Over()) root.classList.add('t7-over');

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i], i); }

  ready(function () {
    /* 1 浮上來 */
    var rv = document.querySelectorAll('[data-rv]');
    if (!root.classList.contains('rv-on')) {
      each(rv, function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (es) {
        each(es, function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -5% 0px' });
      each(rv, function (el) { io.observe(el); });
    }

    /* 2 細光：進畫面才跑，離開就停 */
    if (hasIO && !reduce) {
      var io2 = new IntersectionObserver(function (es) {
        each(es, function (e) { e.target.classList.toggle('live', e.isIntersecting); });
      }, { threshold: 0.12 });
      each(document.querySelectorAll('.sweep'), function (el) { io2.observe(el); });
    }

    /* 3 上方列、選單 */
    var nav = document.getElementById('nav');
    var sen = document.getElementById('top-sentinel');
    if (hasIO && nav && sen) {
      new IntersectionObserver(function (es) { nav.classList.toggle('solid', !es[0].isIntersecting); }).observe(sen);
    } else if (nav) {
      nav.classList.add('solid');
    }
    var btn = document.getElementById('menu-btn');
    var menu = document.getElementById('menu');
    var mask = document.getElementById('menu-mask');
    var setMenu = function () {};
    if (btn && menu) {
      setMenu = function (open) {
        root.classList.toggle('menu-open', open);
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        btn.setAttribute('aria-label', open ? '關閉選單' : '打開選單');
        menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      };
      if (mask) mask.addEventListener('click', function () { setMenu(false); });
      btn.addEventListener('click', function () { setMenu(!root.classList.contains('menu-open')); });
      menu.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setMenu(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
      window.addEventListener('resize', function () { if (window.innerWidth > 1280) setMenu(false); });
    }

    /* 5 背景粒子 */
    var c = document.getElementById('flow');
    var p = flow(c, reduce);
    if (p && hasIO) {
      each(document.querySelectorAll('.hero'), function (h) {
        new IntersectionObserver(function (es) {
          if (es[0].target.offsetParent !== null) c.classList.toggle('dim', !es[0].isIntersecting);
        }, { rootMargin: '0px 0px -55% 0px' }).observe(h);
      });
      // 哪一段蓋住畫面中間那條線，粒子就換成那段的樣子（上捲下捲都一樣，不只往下才觸發）；上方進度線也換成那段的主色
      var io3 = new IntersectionObserver(function (es) {
        each(es, function (e) {
          if (!e.isIntersecting) return;
          p.scene(e.target.getAttribute('data-scene'));
          var acc = getComputedStyle(e.target).getPropertyValue('--acc-rgb');
          if (nav && acc) nav.style.setProperty('--acc-rgb', acc.trim());
        });
      }, { rootMargin: '-48% 0px -48% 0px' });
      each(document.querySelectorAll('[data-scene]'), function (el) { io3.observe(el); });
    }

    /* 7 上方進度線：捲到哪裡 */
    var prog = document.getElementById('prog');
    if (prog) {
      var pq = 0;
      var paint = function () {
        pq = 0;
        var h = document.documentElement.scrollHeight - window.innerHeight;
        prog.style.setProperty('--p', h > 0 ? Math.min(1, window.pageYOffset / h).toFixed(4) : '0');
      };
      window.addEventListener('scroll', function () { if (!pq) pq = requestAnimationFrame(paint); }, { passive: true });
      paint();
    }

    /* 8 首屏生態圈：小卡用光線連到中間的裝置；滑鼠移動時小卡和裝置一前一後微微錯開（視差） */
    var drawLinks = function () {
      each(document.querySelectorAll('.stage.eco'), function (st) {
        var svg = st.querySelector('.orbit'), par = st.querySelector('.par');
        if (!svg || !par || st.offsetParent === null || window.innerWidth <= 760) return;
        var W = st.offsetWidth, H = st.offsetHeight;
        var pl = par.offsetLeft, pt = par.offsetTop, pw = par.offsetWidth, ph = par.offsetHeight;
        // 一圈橢圓軌道繞著中間的裝置、穿過兩邊的小卡（生態圈），光點沿軌道跑；每張卡再拉一條短線接到裝置邊上，接點會亮
        var f = function (n) { return n.toFixed(1); };
        var ox = pl + pw / 2, oy = pt + ph * 0.5, rx = ox - 96, ry = Math.max(ph * 0.56, H * 0.5);
        var ring = 'M' + f(ox - rx) + ' ' + f(oy) + 'A' + f(rx) + ' ' + f(ry) + ' 0 1 1 ' + f(ox + rx) + ' ' + f(oy) + 'A' + f(rx) + ' ' + f(ry) + ' 0 1 1 ' + f(ox - rx) + ' ' + f(oy);
        var ring2 = 'M' + f(ox - rx * 0.9) + ' ' + f(oy) + 'A' + f(rx * 0.9) + ' ' + f(ry * 1.12) + ' 0 1 0 ' + f(ox + rx * 0.9) + ' ' + f(oy) + 'A' + f(rx * 0.9) + ' ' + f(ry * 1.12) + ' 0 1 0 ' + f(ox - rx * 0.9) + ' ' + f(oy);
        var out = '<path class="orb" d="' + ring + '"/><path class="orb o2" d="' + ring2 + '"/>' +
          '<path class="ofl" pathLength="100" d="' + ring + '"/><path class="ofl o2" pathLength="100" d="' + ring2 + '"/>';
        each(st.querySelectorAll('.chip'), function (ch, i) {
          var cx = ch.offsetLeft, cy = ch.offsetTop + ch.offsetHeight / 2;
          var left = cx + ch.offsetWidth / 2 < W / 2;
          var sx = left ? cx + ch.offsetWidth : cx;
          var ex = left ? pl - 3 : pl + pw + 3;
          var ey = Math.max(pt + ph * 0.12, Math.min(pt + ph * 0.88, cy));
          if (Math.abs(ex - sx) < 14) return;
          var dx = ex - sx;
          var d = 'M' + f(sx) + ' ' + f(cy) + 'C' + f(sx + dx * 0.6) + ' ' + f(cy) + ' ' + f(ex - dx * 0.4) + ' ' + f(ey) + ' ' + f(ex) + ' ' + f(ey);
          out += '<path class="ln" d="' + d + '"/><path class="fl" pathLength="100" style="animation-delay:' + (i * 0.57 + 0.9).toFixed(2) + 's" d="' + d + '"/>' +
            '<circle class="nd" cx="' + f(ex) + '" cy="' + f(ey) + '" r="3" style="animation-delay:' + (i * 0.57 + 3.3).toFixed(2) + 's"/>';
        });
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        svg.setAttribute('width', W);
        svg.setAttribute('height', H);
        svg.innerHTML = out;
      });
    };
    drawLinks();
    var lt = 0;
    window.addEventListener('resize', function () { clearTimeout(lt); lt = setTimeout(drawLinks, 150); });
    window.addEventListener('load', drawLinks);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLinks);
    if (!reduce && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var mxq = 0, mx = 0, my = 0;
      var tilt = function () {
        mxq = 0;
        each(document.querySelectorAll('.stage.eco'), function (st) {
          st.style.setProperty('--mx', mx.toFixed(3));
          st.style.setProperty('--my', my.toFixed(3));
        });
      };
      window.addEventListener('pointermove', function (e) {
        if (window.pageYOffset > window.innerHeight * 1.2) return;
        mx = e.clientX / window.innerWidth * 2 - 1;
        my = e.clientY / window.innerHeight * 2 - 1;
        if (!mxq) mxq = requestAnimationFrame(tilt);
      }, { passive: true });
    }

    /* 9 數字：捲到才從 0 跑上來（1.4 秒、先快後慢） */
    var nums = document.querySelectorAll('.num b[data-count]');
    if (hasIO && !reduce && nums.length) {
      var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
      each(nums, function (b) { b.textContent = '0'; });
      var io5 = new IntersectionObserver(function (es) {
        each(es, function (e) {
          if (!e.isIntersecting) return;
          io5.unobserve(e.target);
          var b = e.target, to = +b.getAttribute('data-count'), t0 = 0;
          var run = function (t) {
            if (!t0) t0 = t;
            var u = Math.min(1, (t - t0) / 1400), k = 1 - Math.pow(1 - u, 3);
            b.textContent = fmt(Math.round(to * k));
            if (u < 1) requestAnimationFrame(run);
          };
          requestAnimationFrame(run);
        });
      }, { threshold: 0.6 });
      each(nums, function (b) { io5.observe(b); });
    }

    /* 4 免費／會員切換 */
    var pressed = function () {
      var m = root.getAttribute('data-mode');
      each(document.querySelectorAll('.mode button'), function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-mode-go') === m ? 'true' : 'false');
      });
      var tc = document.querySelector('meta[name="theme-color"]');
      if (tc) tc.setAttribute('content', m === 'member' ? '#170509' : '#050608');
    };
    pressed();
    var jumpTo = function (id) {
      var el = id && document.getElementById(id);
      var y = el ? el.getBoundingClientRect().top + window.pageYOffset - 70 : 0;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, Math.max(0, y));
      root.style.scrollBehavior = '';
    };
    var busy = false;
    var wipe = document.getElementById('wipe');
    var swapNow = function (m, id) {
      root.setAttribute('data-mode', m);
      pressed();
      if (p) p.mode(m);
      jumpTo(id);
      drawLinks();
      if (history.replaceState) history.replaceState(null, '', id ? '#' + id : location.pathname + location.search);
    };
    // 切換：從按的那顆按鈕擴散一個圓（新版本的底色）蓋滿畫面 → 底下換版本、跳到該去的地方 → 圓淡掉露出新頁面
    var setMode = function (m, id, from) {
      if (busy) return;
      if (root.getAttribute('data-mode') === m) {
        if (id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); }
        return;
      }
      if (reduce || !wipe) { swapNow(m, id); return; }
      busy = true;
      var r = from && from.getBoundingClientRect ? from.getBoundingClientRect() : null;
      wipe.style.setProperty('--wx', (r ? r.left + r.width / 2 : window.innerWidth / 2) + 'px');
      wipe.style.setProperty('--wy', (r ? r.top + r.height / 2 : 32) + 'px');
      wipe.querySelector('b').textContent = m === 'member' ? 'OX 會員' : 'OX Trading';
      var sw = document.querySelector('.mode');
      if (sw) sw.className = 'mode to-' + m;
      wipe.className = 'wipe to-' + m;
      void wipe.offsetWidth; // 先讓圓從 0 開始，再放大
      wipe.classList.add('is-on');
      setTimeout(function () {
        swapNow(m, id);
        setTimeout(function () {
          wipe.classList.add('out');
          setTimeout(function () { wipe.className = 'wipe'; if (sw) sw.className = 'mode'; busy = false; }, 600);
        }, 260);
      }, 760);
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-mode-go]') : null;
      if (!a) return;
      e.preventDefault();
      setMenu(false);
      var href = a.getAttribute('href') || '';
      setMode(a.getAttribute('data-mode-go'), href.charAt(0) === '#' ? href.slice(1) : '', a);
    });
    if (MEMBER_IDS[hash0]) setTimeout(function () { jumpTo(hash0); }, 0);

    /* 10 7 天交易訓練報名入口：過了截止時間就拿掉；頁面一直開著跨過那一刻、切回這個分頁、按下去那一刻都會再檢查 */
    var t7Kill = function () {
      if (!t7Over()) return false;
      root.classList.add('t7-over');
      var gone = document.querySelectorAll('[data-t7]');
      each(gone, function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
      if (gone.length) { try { window.dispatchEvent(new Event('resize')); } catch (e) {} } // 首屏高度變了，光線要重新量
      return true;
    };
    if (!t7Kill()) {
      var t7Arm = function () { setTimeout(function () { if (!t7Kill()) t7Arm(); }, Math.min(Math.max(T7_END - Date.now(), 0) + 300, 6e8)); };
      t7Arm();
      document.addEventListener('visibilitychange', function () { if (!document.hidden) t7Kill(); });
      window.addEventListener('pageshow', t7Kill);
      document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('[data-t7]') : null;
        if (a && t7Kill()) e.preventDefault();
      }, true);
    }

    /* 6 實機影片 */
    var vids = document.querySelectorAll('video[data-src]');
    var load = function (v) {
      if (v.getAttribute('src')) return;
      v.setAttribute('src', v.getAttribute('data-src'));
      if (reduce) { v.removeAttribute('autoplay'); v.autoplay = false; v.controls = true; }
    };
    var play = function (v) { if (reduce) return; var r = v.play(); if (r && r.catch) r.catch(function () {}); };
    if (hasIO) {
      var io4 = new IntersectionObserver(function (es) {
        each(es, function (e) {
          var v = e.target;
          if (e.isIntersecting) { load(v); play(v); } else if (!v.paused) v.pause();
        });
      }, { rootMargin: '120px 0px' });
      each(vids, function (v) { io4.observe(v); });
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) each(vids, function (v) { if (!v.paused) v.pause(); });
      });
    } else {
      each(vids, function (v) { load(v); });
    }
  });

  /* ---------- 粒子 ----------
     每段一個「場景」：一種流法（kind）＋三個顏色（第三個是點綴）。
     流法都寫成「這顆粒子現在想往哪走」：換場景時新舊兩種走法用權重慢慢交接，所以粒子是被拉過去、不是瞬間重排。 */
  var SCENES = {
    hero:      { kind: 'flow',     col: [[255, 255, 255, .22], [255, 255, 255, .46], [70, 178, 246, .8]] },
    chart:     { kind: 'candles',  op: .8,  col: [[46, 204, 128, .78], [240, 82, 82, .72], [255, 255, 255, .3]] },
    ai:        { kind: 'net',      col: [[150, 120, 255, .75], [255, 255, 255, .32], [90, 200, 255, .75]] },
    quest:     { kind: 'rise',     col: [[61, 220, 151, .75], [255, 255, 255, .3], [255, 210, 90, .75]] },
    plaza:     { kind: 'swirl',    col: [[255, 140, 90, .72], [255, 255, 255, .3], [255, 90, 160, .65]] },
    board:     { kind: 'wpath',    col: [[60, 220, 230, .8], [255, 255, 255, .3], [120, 160, 255, .65]] },
    learn:     { kind: 'wave',     col: [[90, 170, 255, .75], [255, 255, 255, .3], [140, 230, 255, .65]] },
    gift:      { kind: 'rise',     col: [[245, 190, 90, .75], [255, 255, 255, .3], [255, 140, 70, .65]] },
    teaser:    { kind: 'radial',   col: [[240, 200, 120, .75], [210, 60, 85, .6], [255, 255, 255, .3]] },
    numbers:   { kind: 'radial',   col: [[255, 255, 255, .5], [70, 178, 246, .7], [255, 255, 255, .22]] },
    community: { kind: 'converge', col: [[6, 199, 85, .7], [125, 139, 255, .72], [255, 255, 255, .3]] },
    faq:       { kind: 'flow',     col: [[255, 255, 255, .2], [255, 255, 255, .4], [70, 178, 246, .7]] },
    outro:     { kind: 'converge', col: [[255, 255, 255, .3], [70, 178, 246, .75], [140, 210, 255, .5]] },
    // 會員版：酒紅底上的金、紅
    mhero:     { kind: 'flow',     col: [[255, 222, 160, .3], [246, 205, 120, .6], [220, 70, 95, .7]] },
    mjoin:     { kind: 'rise',     col: [[246, 205, 120, .75], [255, 240, 210, .35], [220, 70, 95, .6]] },
    mlearn:    { kind: 'wave',     col: [[246, 205, 120, .7], [220, 70, 95, .6], [255, 240, 210, .3]] },
    mtools:    { kind: 'net',      col: [[246, 205, 120, .75], [255, 240, 210, .3], [220, 70, 95, .65]] },
    mt7:       { kind: 'swirl',    col: [[220, 70, 95, .7], [246, 205, 120, .7], [255, 240, 210, .3]] },
    mperks:    { kind: 'radial',   col: [[246, 205, 120, .72], [255, 240, 210, .3], [220, 70, 95, .6]] },
    mfaq:      { kind: 'flow',     col: [[255, 222, 160, .24], [246, 205, 120, .5], [220, 70, 95, .6]] },
    moutro:    { kind: 'converge', col: [[246, 205, 120, .7], [255, 240, 210, .35], [220, 70, 95, .6]] }
  };
  // 兩個版本共用的段落：會員版換成金色那組
  var SHARED = { faq: 'mfaq', outro: 'moutro' };

  function flow(c, still) {
    if (!c || !c.getContext) return null;
    var ctx = c.getContext('2d');
    if (!ctx) return null;
    var small = window.innerWidth < 761 || Math.min(screen.width, screen.height) < 600;
    var N = small ? 380 : 900;
    var NET = small ? 70 : 140; // 連成網時只拿前面這些顆連線
    var X = new Float32Array(N), Y = new Float32Array(N), S = new Float32Array(N), U = new Float32Array(N);
    var K = new Uint8Array(N), L = new Uint8Array(N), C = new Uint8Array(N);
    var W = 0, H = 0, T = Math.random() * 40, last = 0, running = false, raf = 0;
    var mode = root.getAttribute('data-mode') || 'free';
    var cur = SCENES.hero, prev = null, mix = 1;
    var col = cur.col.map(function (x) { return x.slice(); });
    var candles = [];
    var MX = -9999, MY = -9999, MR = small ? 0 : 140;
    if (MR && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', function (e) { MX = e.clientX; MY = e.clientY; }, { passive: true });
      document.addEventListener('mouseleave', function () { MX = -9999; });
    }

    function rnd() { return Math.random(); }
    // K 線：用隨機漫步產生一排 K 棒，粒子在每根的範圍裡上下跑
    function makeCandles() {
      var n = small ? 12 : 18, y = H * 0.5, out = [];
      for (var i = 0; i < n; i++) {
        var o = y, cl = o + (rnd() - 0.46) * H * 0.2;
        var hi = Math.min(o, cl) - (0.01 + rnd() * 0.06) * H, lo = Math.max(o, cl) + (0.01 + rnd() * 0.06) * H;
        out.push({ w: (small ? W * 0.9 : W * 0.44) / n * 0.55, x: small ? W * (0.05 + 0.9 * (i + 0.5) / n) : W * (0.53 + 0.43 * (i + 0.5) / n), hi: Math.max(hi, H * 0.12), lo: Math.min(lo, H * 0.9), bt: Math.min(o, cl), bb: Math.max(o, cl), up: cl < o });
        y = Math.max(H * 0.22, Math.min(H * 0.78, cl));
      }
      candles = out;
      assignCandles();
    }
    function assignCandles() {
      var n = candles.length;
      if (!n) return;
      var x0 = small ? W * 0.05 : W * 0.53, xw = small ? W * 0.9 : W * 0.43;
      for (var i = 0; i < N; i++) {
        if (!small && X[i] < W * 0.47) { C[i] = 255; continue; }
        var k = Math.round((X[i] - x0) / xw * n - 0.5 + (rnd() - 0.5) * 1.6);
        C[i] = Math.max(0, Math.min(n - 1, k));
      }
    }
    function band(x) { return H * (0.42 + 0.12 * Math.sin(x / W * 3.3 + 0.7)); }
    // W 型態：一條從左到右的 W 折線（畫板段）
    function wpt(u) {
      var pts = [[0.04, 0.3], [0.26, 0.74], [0.5, 0.42], [0.74, 0.74], [0.96, 0.24]];
      u = ((u % 1) + 1) % 1;
      var f = u * 4, k = Math.min(3, Math.floor(f)), t = f - k;
      return [W * (pts[k][0] + (pts[k + 1][0] - pts[k][0]) * t), H * (pts[k][1] + (pts[k + 1][1] - pts[k][1]) * t)];
    }

    // 粒子出界時，依現在的場景決定從哪裡冒出來
    function seed(i, anywhere) {
      var kind = cur.kind, cx = W / 2, cy = H * 0.5;
      S[i] = 0.32 + rnd() * 0.8;
      U[i] = rnd();
      L[i] = (rnd() * 5) | 0;
      var r = rnd();
      K[i] = r < 0.15 ? 2 : (r < 0.5 ? 1 : 0);
      if (anywhere) { X[i] = rnd() * W; Y[i] = rnd() * H; return; }
      if (kind === 'rise') { X[i] = rnd() * W; Y[i] = H + 10 + rnd() * 40; }
      else if (kind === 'radial') { var a = rnd() * 6.283, rr = rnd() * 40; X[i] = cx + Math.cos(a) * rr; Y[i] = cy + Math.sin(a) * rr; }
      else if (kind === 'converge') {
        var e = (rnd() * 4) | 0;
        X[i] = e === 0 ? -10 : e === 1 ? W + 10 : rnd() * W;
        Y[i] = e === 2 ? -10 : e === 3 ? H + 10 : rnd() * H;
      }
      else if (kind === 'wave' || kind === 'flow') {
        X[i] = -10 - rnd() * 120;
        var g = (rnd() + rnd() + rnd() - 1.5) / 1.5;
        Y[i] = kind === 'flow' ? (rnd() < 0.74 ? band(X[i]) + g * H * 0.27 : rnd() * H) : rnd() * H;
      }
      else { X[i] = rnd() * W; Y[i] = rnd() * H; }
    }

    // 這顆粒子在某個場景裡想怎麼走（回傳速度，單位：每 16ms 幾 px）
    var V = [0, 0];
    function vel(sc, i, x, y) {
      var s = S[i], cx = W / 2, cy = H * 0.5, dx, dy, d;
      switch (sc.kind) {
        case 'flow': {
          var a = Math.sin(x * 0.0021 + T * 2.1 + y * 0.0009) * 0.9 + Math.cos(y * 0.0032 - T * 1.3) * 0.5;
          V[0] = s * (0.75 + 0.35 * Math.cos(a)); V[1] = s * Math.sin(a) * 0.6; return;
        }
        case 'candles': {
          // 實體的粒子平均鋪在 K 棒寬度裡、在開收之間上下跑；影線的粒子跑在中線、高低之間。拖著尾巴就畫成一根根 K 棒
          if (C[i] === 255) { var da = U[i] * 6.283 + T * 0.5; V[0] = Math.cos(da) * s * 0.25; V[1] = Math.sin(da) * s * 0.25; return; }
          var cd = candles[C[i]];
          if (!cd) { V[0] = 0; V[1] = 0; return; }
          var wick = K[i] === 2, top = wick ? cd.hi : cd.bt, bot = wick ? cd.lo : Math.max(cd.bb, cd.bt + 3);
          var tx = cd.x + (wick ? 0 : (U[i] - 0.5) * cd.w);
          var ty = top + (bot - top) * (0.5 + 0.5 * Math.sin(T * (1.4 + s * 1.6) + U[i] * 40));
          V[0] = Math.max(-6, Math.min(6, (tx - x) * 0.16)); V[1] = Math.max(-6, Math.min(6, (ty - y) * 0.14)); return;
        }
        case 'net': {
          var an = U[i] * 6.283 + T * 0.4 * (i & 1 ? 1 : -1);
          V[0] = Math.cos(an) * s * 0.35; V[1] = Math.sin(an) * s * 0.35; return;
        }
        case 'rise':
          V[0] = Math.sin(y * 0.012 + U[i] * 6.283 + T * 3) * 0.45; V[1] = -s * 1.35; return;
        case 'swirl': {
          dx = x - cx; dy = y - cy; d = Math.sqrt(dx * dx + dy * dy) || 1;
          var ring = Math.min(W, H) * (0.16 + U[i] * 0.42), pull = (ring - d) * 0.012;
          var sp = s * 1.5;
          V[0] = -dy / d * sp + dx / d * pull; V[1] = dx / d * sp + dy / d * pull; return;
        }
        case 'wpath': {
          U[i] += 0.0009 * s;
          var pt = wpt(U[i]), off = ((i % 7) - 3) * (small ? 3 : 5);
          V[0] = (pt[0] - x) * 0.06; V[1] = (pt[1] + off - y) * 0.06; return;
        }
        case 'wave': {
          var base = H * (0.2 + L[i] * 0.15), ty2 = base + Math.sin(x * 0.006 + T * 2 + L[i]) * H * 0.05;
          V[0] = s * 1.2; V[1] = (ty2 - y) * 0.05; return;
        }
        case 'radial':
          dx = x - cx; dy = y - cy; d = Math.sqrt(dx * dx + dy * dy) || 1;
          V[0] = dx / d * s * 1.3; V[1] = dy / d * s * 1.3; return;
        case 'converge':
          dx = cx - x; dy = cy - y; d = Math.sqrt(dx * dx + dy * dy) || 1;
          V[0] = dx / d * s * 1.4 + dy / d * 0.35; V[1] = dy / d * s * 1.4 - dx / d * 0.35; return;
      }
      V[0] = 0; V[1] = 0;
    }
    function rgba(cc) { return 'rgba(' + (cc[0] | 0) + ',' + (cc[1] | 0) + ',' + (cc[2] | 0) + ',' + cc[3].toFixed(3) + ')'; }

    function size() {
      // 用畫布自己的大小（CSS 100lvh）：iPhone 網址列收合時不會變，不用重建
      var w = c.clientWidth, h = c.clientHeight;
      if (!w || !h || (w === W && h === H)) return;
      W = w; H = h;
      var dpr = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.5);
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeCandles();
      for (var i = 0; i < N; i++) seed(i, true);
      for (var j = 0; j < 70; j++) step(1); // 一打開就有尾巴，不從一顆顆點開始
    }

    // 每一格先把舊的畫面淡掉一點（destination-out），再畫這一格移動的那一小段：留下會彎的細尾巴
    function step(dt) {
      T += 0.0016 * dt;
      if (mix < 1) mix = Math.min(1, mix + dt * 0.012); // 約 1.4 秒交接完
      var e = mix * mix * (3 - 2 * mix); // 平滑，不衝過頭
      for (var k = 0; k < 3; k++) for (var q = 0; q < 4; q++) {
        var from = prev ? prev.col[k][q] : cur.col[k][q];
        col[k][q] = from + (cur.col[k][q] - from) * e;
      }
      var kind = cur.kind;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,' + Math.min((kind === 'candles' ? 0.1 : 0.055) * dt, 0.5).toFixed(3) + ')';
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineWidth = small ? 1.15 : 1.25;
      ctx.lineCap = 'round';
      for (var k2 = 0; k2 < 3; k2++) {
        ctx.beginPath();
        ctx.strokeStyle = rgba(col[k2]);
        for (var i = 0; i < N; i++) {
          // K 線段：漲的棒用第一色、跌的用第二色，影線用第三色
          var cls = K[i];
          if (kind === 'candles' && e > 0.5 && cls !== 2) { var cd = C[i] === 255 ? null : candles[C[i]]; cls = !cd ? 2 : cd.up ? 0 : 1; }
          if (cls !== k2) continue;
          var x = X[i], y = Y[i];
          vel(cur, i, x, y);
          var vx = V[0], vy = V[1];
          if (e < 1 && prev) { vel(prev, i, x, y); vx = V[0] + (vx - V[0]) * e; vy = V[1] + (vy - V[1]) * e; }
          var mdx = x - MX, mdy = y - MY, md2 = mdx * mdx + mdy * mdy;
          if (md2 < MR * MR) { var md = Math.sqrt(md2) || 1, mf = (1 - md / MR) * 5; vx += mdx / md * mf; vy += mdy / md * mf; }
          var nx = x + vx * dt, ny = y + vy * dt;
          var out = nx > W + 30 || nx < -140 || ny < -50 || ny > H + 60;
          if (kind === 'net' && out) { nx = (nx + W) % W; ny = (ny + H) % H; X[i] = nx; Y[i] = ny; continue; }
          if (kind === 'converge' && Math.abs(nx - W / 2) < 6 && Math.abs(ny - H * 0.5) < 6) out = true;
          if (kind === 'radial' && (nx > W + 10 || nx < -10 || ny < -10 || ny > H + 10)) out = true;
          if (out) { seed(i, false); continue; }
          X[i] = nx; Y[i] = ny;
          ctx.moveTo(x, y);
          ctx.lineTo(nx + vx * 0.6, ny + vy * 0.6);
        }
        ctx.stroke();
      }
      // 連成網：近的兩顆拉一條淡線
      if (kind === 'net' && e > 0.05) {
        var R = small ? 80 : 120, R2 = R * R;
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = rgba([col[2][0], col[2][1], col[2][2], 0.16 * e]);
        ctx.beginPath();
        for (var a = 0; a < NET; a++) for (var b = a + 1; b < NET; b++) {
          var ddx = X[a] - X[b], ddy = Y[a] - Y[b];
          if (ddx * ddx + ddy * ddy < R2) { ctx.moveTo(X[a], Y[a]); ctx.lineTo(X[b], Y[b]); }
        }
        ctx.stroke();
      }
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (!last) { last = t; return; }
      var ms = t - last;
      if (ms < 12) return; // 120Hz 螢幕也只畫每秒約 60 張
      last = t;
      step(Math.min(ms / 16.67, 3));
    }
    function start() { if (running || still) return; running = true; last = 0; raf = requestAnimationFrame(frame); }
    function stop() { running = false; cancelAnimationFrame(raf); }
    function go(name) {
      if (mode === 'member' && SHARED[name]) name = SHARED[name];
      var sc = SCENES[name];
      if (!sc || sc === cur) return;
      // 交接到一半又換：從現在混到的顏色接著走
      prev = { kind: cur.kind, col: col.map(function (x) { return x.slice(); }) };
      cur = sc; mix = still ? 1 : 0;
      c.style.setProperty('--op', sc.op || .42);
      if (sc.kind === 'candles') makeCandles();
      if (still) { col = sc.col.map(function (x) { return x.slice(); }); ctx.clearRect(0, 0, W, H); for (var j = 0; j < 70; j++) step(1); }
    }

    size();
    if (mode === 'member') { cur = SCENES.mhero; col = cur.col.map(function (x) { return x.slice(); }); }
    if (!still) {
      start();
      document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    }
    var rt = 0;
    window.addEventListener('resize', function () {
      clearTimeout(rt);
      rt = setTimeout(size, 120);
    });
    if (mq && mq.addEventListener) {
      mq.addEventListener('change', function (e) { still = e.matches; if (still) stop(); else start(); });
    }
    return {
      scene: go,
      mode: function (m) { mode = m; go(m === 'member' ? 'mhero' : 'hero'); }
    };
  }
})();
