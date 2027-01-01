// 免費講義下載頁
(() => {
  const ua = navigator.userAgent, q = new URLSearchParams(location.search), $ = s => document.querySelector(s);
  // LINE 裡面存不了檔：改用手機的瀏覽器打開（LINE 認得 openExternalBrowser=1）。只跳一次
  let went = false; try { went = !!sessionStorage.getItem('ox-books-ext'); } catch { /* 沒有就算了 */ }
  if (/Line\//i.test(ua) && q.get('openExternalBrowser') !== '1' && !went) {
    try { sessionStorage.setItem('ox-books-ext', '1'); } catch { /* 沒有就算了 */ }
    q.set('openExternalBrowser', '1'); location.replace(location.pathname + '?' + q); return;
  }
  const inApp = /Line\/|Instagram|FBAN|FBAV|Barcelona|Threads|musical_ly|TikTok/i.test(ua), ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), and = /Android/i.test(ua);
  // 按了下載才說去哪裡找，過一下自己收起來
  const tip = $('.tip'), btn = $('.one .dl'), kind = inApp ? 'app' : ios ? 'ios' : and ? 'and' : 'pc'; let t = 0;
  if (tip && btn) { tip.querySelectorAll('p').forEach(p => { p.hidden = !p.classList.contains(kind); }); btn.addEventListener('click', () => { tip.hidden = false; clearTimeout(t); t = setTimeout(() => { tip.hidden = true; }, 9000); }); tip.addEventListener('click', () => { tip.hidden = true; }); }
  // 在最上面才看得到下載；往下滑就藏起來，點一下畫面跳出來，再滑又藏起來
  const one = $('.one'); let at = 0;
  const place = () => { if (!one) return; const top = scrollY < 60; if (top) one.classList.remove('pop', 'hide'); else if (!one.classList.contains('pop')) one.classList.add('hide'); else if (Math.abs(scrollY - at) > 24) { one.classList.add('hide'); one.classList.remove('pop'); } };
  addEventListener('scroll', place, { passive: true }); place();
  // 掛在 main 上：iPhone 只有「點得到東西」的元素才會送出點擊，掛在 document 收不到
  $('main').addEventListener('click', e => { if (!one || scrollY < 60 || e.target.closest('a, button, dialog, .tip')) return; const on = one.classList.contains('pop'); at = scrollY; one.classList.toggle('pop', !on); one.classList.toggle('hide', on); });
  // 點一頁放大，左右撥看其他頁；手機的返回鍵也能關
  const view = $('.view'), reel = $('.reel'); if (!view || !view.showModal) return;
  let from = null;
  const close = () => { if (view.open) view.close(); };
  document.querySelectorAll('.pg').forEach(b => b.addEventListener('click', () => {
    const all = [...b.parentElement.querySelectorAll('.pg')]; from = b;
    reel.replaceChildren(...all.map(p => { const i = new Image(); i.src = p.dataset.p; i.alt = p.querySelector('img').alt; return i; }));
    view.showModal(); document.documentElement.style.overflow = 'hidden'; history.pushState({ v: 1 }, '');
    reel.scrollLeft = reel.clientWidth * all.indexOf(b);
  }));
  $('.x').addEventListener('click', close);
  view.addEventListener('click', e => { if (e.target === reel || e.target.tagName === 'IMG') close(); });
  view.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); reel.scrollBy({ left: d * reel.clientWidth, behavior: 'smooth' }); } });
  view.addEventListener('close', () => { document.documentElement.style.overflow = ''; if (history.state && history.state.v) history.back(); if (from) from.focus({ preventScroll: true }); });
  addEventListener('popstate', close);
})();
