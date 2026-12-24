/* OX Trading /about
   1. 字和介面滾到才浮上來（IntersectionObserver，不聽 scroll）
   2. 細光只在畫面裡才跑
   3. 上方列捲動後變實色、手機選單
   4. 免費／會員兩個版本（v3）：上方列中間切換；所有「加入會員」按鈕都切到會員版、跳到「怎麼加入」那張卡；網址 #join 等會員段落直接打開會員版
   5. 功能分頁（12/10）：OX 圖表／OX AI／交易闖關／廣場／型態畫板五個分頁；網址或連結是 #ai 這種就切到那一頁（背景粒子 12/10 整個拿掉）
   6. 實機影片：進畫面才載入、才播，離開就暫停；減少動態時不自動播，改成給播放鍵
   10. 7 天交易訓練報名入口（帶 data-t7 的）：12/15（二）18:00 截止後自動消失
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

  // 0 第一眼只排看得到的：下面幾段等畫面出來、有空再一段一段排。網址帶 #、重新整理（要回到原本的位置）、瀏覽器不支援，都照舊一次排完
  var nv = window.performance && performance.getEntriesByType ? performance.getEntriesByType('navigation')[0] : null;
  var lay = !hash0 && !!nv && nv.type === 'navigate' && !!window.CSS && !!CSS.supports && CSS.supports('content-visibility', 'auto');
  if (lay) root.classList.add('lay');
  root.setAttribute('data-city', 'on');   // 版面先照「有 3D 背景」排，city.js 等第一眼出來才開始；開不起來它會改成 off
  if (!/[?&]cube=[012]/.test(location.search)) root.setAttribute('data-cube', 'off');
  var layAll = function () {   // 馬上全部排好：要跳到下面某一段之前先叫這個，位置才會準
    if (!lay) return;
    lay = false; root.classList.remove('lay');
    try { window.dispatchEvent(new Event('ox:laid')); } catch (e) {}   // 背景（city.js）重新量每一段的位置
  };

  // 網址帶 #ai 這種（功能分頁）：瀏覽器自己也會跳一次，停在那一頁的內容，分頁那排被推出畫面；跟下面 goTab 要停的地方不一樣，誰先誰後每次不同。
  // 所以先把 # 拿掉，只讓 goTab 跳這一次，網頁載完再放回網址
  var tab0 = { chart: 1, ai: 1, quest: 1, plaza: 1, board: 1 }[hash0] && window.history && history.replaceState;
  if (tab0) history.replaceState(history.state, '', location.pathname + location.search);

  // 7 天交易訓練報名截止：台灣時間 12/15（二）18:00。過了就先加 class，報名入口一開始就不畫
  var T7_END = Date.parse('2026-12-15T18:00:00+08:00');
  var t7Over = function () { return Date.now() >= T7_END; };
  if (t7Over()) root.classList.add('t7-over');
  // 12/11 BingX × OX 合作活動：到 2027/1/10 23:59（台北）。過了活動卡（data-bx）收起來、Bitget 排回前面
  var BX_END = Date.parse('2027-01-10T23:59:59+08:00');
  if (Date.now() >= BX_END) root.classList.add('bx-over');
  // 12/11 Bitget 12 月新用戶活動：到 2026/12/31 23:59（台北），過了活動卡（data-bg）收起來
  var BG_END = Date.parse('2026-12-31T23:59:59+08:00');
  if (Date.now() >= BG_END) root.classList.add('bg-over');
  // 12/24 Bitget Wallet U 卡年底回饋：到 2027/1/5 23:59（台北），過了首頁那張 U 卡活動卡（data-uc）收起來
  var UC_END = Date.parse('2027-01-05T23:59:59+08:00');
  if (Date.now() >= UC_END) root.classList.add('uc-over');

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }
  function each(list, fn) { for (var i = 0; i < list.length; i++) fn(list[i], i); }

  ready(function () {
    /* 0 第一眼畫出來之後，下面幾段一段一段排 */
    if (lay) {
      var wait = Array.prototype.filter.call(document.querySelectorAll('main > section'), function (s) { return !s.classList.contains('hero'); });
      var idle = window.requestIdleCallback ? function (f) { requestIdleCallback(f, { timeout: 600 }); } : function (f) { setTimeout(f, 12); };
      var next = function () { if (!lay) return; var s = wait.shift(); if (!s) { layAll(); return; } s.classList.add('ld'); idle(next); };
      requestAnimationFrame(function () { requestAnimationFrame(function () { idle(next); }); });
      document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a[href^="#"], [data-mode-go]')) layAll(); }, true);   // 按目錄、切會員版
      ['hashchange', 'touchmove', 'wheel', 'scroll', 'keydown'].forEach(function (k) { window.addEventListener(k, layAll, { passive: true }); });   // 人一開始滑就全部排好：iPhone 不會自己把位置補回來，滑到一半才排上面那幾段，畫面會跳
      if (window.pageYOffset > 0) layAll();   // 網頁還沒好就已經開始滑了
    }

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

    /* 5 功能分頁：點分頁切換；#chart、#ai… 這些網址或連結會切到那一頁再捲到分頁卡 */
    var tabs = document.querySelectorAll('.tabs [role="tab"]');
    var showTab = function (id, focus) {
      var hit = false;
      each(tabs, function (t) {
        var on = t.getAttribute('aria-controls') === id;
        if (on) hit = true;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var pnl = document.getElementById(t.getAttribute('aria-controls'));
        if (pnl) {
          if (on && pnl.hidden && !reduce) { pnl.classList.remove('in-sw'); void pnl.offsetWidth; pnl.classList.add('in-sw'); }
          pnl.hidden = !on;
        }
        if (on) {
          if (focus) t.focus();
          // 分頁列在手機會左右滑：選到的那顆捲進畫面
          var bar = t.parentNode;
          if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: Math.max(0, t.offsetLeft - bar.clientWidth / 2 + t.offsetWidth / 2), behavior: reduce ? 'auto' : 'smooth' });
        }
      });
      return hit;
    };
    each(tabs, function (t, i) {
      t.addEventListener('click', function () { showTab(t.getAttribute('aria-controls')); });
      t.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!k) return;
        e.preventDefault();
        showTab(tabs[(i + k + tabs.length) % tabs.length].getAttribute('aria-controls'), true);
      });
    });
    var TAB_IDS = {};
    each(tabs, function (t) { TAB_IDS[t.getAttribute('aria-controls')] = 1; });
    var feat = document.getElementById('features');
    var goTab = function (id) {
      showTab(id);
      if (feat) { var y = feat.getBoundingClientRect().top + window.pageYOffset - 56; window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' }); }
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a || a.hasAttribute('data-mode-go')) return;
      var id = a.getAttribute('href').slice(1);
      if (!TAB_IDS[id]) return;
      e.preventDefault();
      setMenu(false);
      if (root.getAttribute('data-mode') !== 'free') return;
      goTab(id);
    });
    if (TAB_IDS[hash0]) {
      setTimeout(function () { goTab(hash0); }, 0);
      if (tab0) window.addEventListener('load', function () { setTimeout(function () { if (!location.hash) history.replaceState(history.state, '', '#' + hash0); }, 400); });   // 網址放回原本的樣子（這樣放不會捲動）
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
      if (gone.length) { try { window.dispatchEvent(new Event('resize')); } catch (e) {} } // 首屏高度變了，背景那座城和光線要重新量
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
})();
