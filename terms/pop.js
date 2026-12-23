// 點一下名詞跳出解釋。由 scripts/build-terms.mjs 從 src/terms/ 產生，不要直接改這個檔
(function () {
'use strict';
// 在一段文字裡找出「名詞表有收的詞」。網站靜態頁（/terms/pop.js）、App（TermText）、名詞頁自己的說明文字都用這一份，不各寫一套。
// 規則：長的詞先認（「假突破」不會被認成「突破」）、每個詞只標第一次、一段最多標幾個（重點詞優先），太多底線反而不好讀。
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ASCII = /[0-9A-Za-z]/;
const NUMISH = /[0-9.,/:：\-–～~%]/;
// 名詞會用到的字，簡體也認得
const T2S = {};
'線线開开實实體体長长盤盘漲涨進进場场標标續续約约時时間间級级別别週周頂顶結结構构點点趨趋勢势橫横調调檔档轉转撐撑壓压訂订單单塊块區区損损虧亏連连慣惯個个後后雜杂訊讯頭头極极陽阳陰阴態态彈弹掃扫質质斂敛價价動动計计劃划託托側侧魚鱼條条疊叠倉仓證证槓杠桿杆強强減减滾滚勝胜費费資资莊庄貨货緒绪環环關关鍵键確确認认離离買买賣卖針针'.replace(/../g, p => { T2S[p[0]] = p[1]; return ''; });
const toCn = s => s.replace(/[\u4e00-\u9fff]/g, c => T2S[c] || c);

/** list：[{ id, lv, m: ['要認的字'…], no: ['這些字裡面的不算'…] }] */
function makeFinder(list) {
  const owner = new Map(), lv = new Map(), words = [];
  for (const t of list) {
    lv.set(t.id, t.lv);
    for (const a of t.m || []) for (const w of [a, toCn(a)]) if (!owner.has(w)) { owner.set(w, t.id); words.push(w); }
  }
  for (const t of list) for (const a of t.no || []) for (const w of [a, toCn(a)]) if (!owner.has(w)) { owner.set(w, null); words.push(w); }
  words.sort((a, b) => b.length - a.length || (a < b ? -1 : 1));
  const re = words.length ? new RegExp(words.map(reEsc).join('|'), 'g') : null;
  const rank = id => (lv.get(id) === 1 ? 0 : lv.get(id) === 2 ? 1 : 2);

  /** 回傳 [{ i, n, id }]，照位置排。used 是同一頁（同一則訊息）已經標過的，會一起更新 */
  function find(text, opt) {
    const o = opt || {}, used = o.used || new Set(), max = o.max == null ? 3 : o.max, skip = o.skip;
    if (!re || !text || !max) return [];
    const hits = [], seen = new Set();
    re.lastIndex = 0;
    for (let m; (m = re.exec(text));) {
      const w = m[0], id = owner.get(w), a = text[m.index - 1] || '', z = text[m.index + w.length] || '';
      if (id == null) continue;
      if (ASCII.test(w[0]) && (ASCII.test(a) || (/[0-9]/.test(w[0]) && NUMISH.test(a) && /[0-9]/.test(text[m.index - 2] || '')))) continue;
      if (ASCII.test(w[w.length - 1]) && (ASCII.test(z) || (/[0-9]/.test(w[w.length - 1]) && NUMISH.test(z) && /[0-9]/.test(text[m.index + w.length + 1] || '')))) continue;
      if (used.has(id) || seen.has(id) || (skip && skip.has(id))) continue;
      seen.add(id); hits.push({ i: m.index, n: w.length, id });
    }
    const keep = hits.length > max ? hits.slice().sort((x, y) => rank(x.id) - rank(y.id) || x.i - y.i).slice(0, max) : hits;
    keep.sort((x, y) => x.i - y.i);
    for (const h of keep) used.add(h.id);
    return keep;
  }
  return { find };
}

/** 切成一段一段：字串或 { id, s } */
function split(text, hits) {
  const out = []; let at = 0;
  for (const h of hits) { if (h.i > at) out.push(text.slice(at, h.i)); out.push({ id: h.id, s: text.slice(h.i, h.i + h.n) }); at = h.i + h.n; }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/** 主檔的一條 → 要認的字：m 有寫就照寫的；沒寫就用名稱（用、分開）；單一個英文字母不認 */
function wordsOf(t) {
  if (t.m) return t.m;
  return t.n.split('、').map(s => s.trim()).filter(s => s && !/^[A-Za-z]$/.test(s));
}

// 點一下名詞跳出來的小卡：手機從下面滑上來（往下滑、點旁邊、按 Esc 都會關），電腦貼在那個字旁邊。
// 網站靜態頁和 App 共用這一份。內容從 /terms/terms.json 拿，第一次用到才下載。


let data = null, wait = null, el = null, box = null, back = null, closing = 0;
const BASE = '/terms/';
let VER = '?v=1619b970';
/** 版本號：接在網址後面，改版後不會拿到舊的 */
const setTermsVer = v => { VER = v ? '?v=' + v : ''; };
const still = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

/** 名詞資料（只下載一次）；失敗回 null，畫面照常、只是沒有底線 */
function loadTerms() {
  if (data) return Promise.resolve(data);
  if (!wait) {
    wait = fetch(BASE + 'terms.json' + VER).then(r => (r.ok ? r.json() : null)).then(j => {
      if (!j || !j.terms) { wait = null; return null; }
      const by = new Map(j.terms.map(t => [t.id, t]));
      data = { terms: j.terms, by, groups: j.groups, finder: makeFinder(j.terms) };
      return data;
    }).catch(() => { wait = null; return null; });
  }
  return wait;
}
const termsNow = () => data;

const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

// 圖：真行情，打開時一根一根跑出來
const pics = {};
function picOf(id) {
  if (!pics[id]) pics[id] = fetch(BASE + 'img/' + id + '.svg' + VER).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.text(); }).then(x => {
    const s = new DOMParser().parseFromString(x, 'image/svg+xml').documentElement;
    if (s.nodeName !== 'svg' || s.querySelector('script,foreignObject')) throw new Error('svg');
    return s;
  }).catch(e => { delete pics[id]; throw e; });
  return pics[id];
}

function build() {
  el = h('div', 'tmp-wrap'); el.hidden = true;
  box = h('div', 'tmp-box'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'false'); box.tabIndex = -1;
  el.appendChild(h('div', 'tmp-dim')); el.appendChild(box); document.body.appendChild(el);
  el.firstChild.addEventListener('click', () => closeTerm());
  // 在小卡上點、滑，不要傳到後面的頁面（不然後面的視窗會以為是點了外面，跟著關掉）
  for (const n of ['pointerdown', 'mousedown', 'mouseup', 'click', 'touchstart', 'touchmove', 'touchend', 'wheel', 'contextmenu']) el.addEventListener(n, e => e.stopPropagation(), { passive: true });
  // Esc 只關小卡，後面的視窗留著
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && el && !el.hidden) { e.preventDefault(); e.stopImmediatePropagation(); closeTerm(); } }, true);
  // 手機：抓著卡片往下拉就關
  let y0 = 0, dy = 0, on = false;
  box.addEventListener('touchstart', e => { on = e.touches.length === 1 && box.scrollTop <= 0 && !el.classList.contains('side'); if (on) { y0 = e.touches[0].clientY; dy = 0; } }, { passive: true });
  box.addEventListener('touchmove', e => { if (!on) return; dy = e.touches[0].clientY - y0; if (dy < 0) dy = 0; box.style.transition = 'none'; box.style.transform = 'translateY(' + dy + 'px)'; }, { passive: true });
  box.addEventListener('touchend', () => { if (!on) return; on = false; box.style.transition = ''; if (dy > 80) closeTerm(); else box.style.transform = ''; }, { passive: true });
  window.addEventListener('resize', () => { if (el && !el.hidden && el.classList.contains('side')) closeTerm(true); });
}

function fill(t) {
  box.textContent = '';
  box.setAttribute('aria-label', t.n);
  const g = data.groups.find(x => x.id === t.g); box.style.setProperty('--h', g ? g.hue : '#5cc8ff');
  box.appendChild(h('div', 'tmp-grab'));
  const top = h('div', 'tmp-top'), nm = h('b', 'tmp-n', t.n), x = h('button', 'tmp-x', '✕');
  x.type = 'button'; x.setAttribute('aria-label', '關閉'); x.addEventListener('click', () => closeTerm());
  top.appendChild(nm); if (t.aka) top.appendChild(h('span', 'tmp-aka', '也叫' + (/^\w/.test(t.aka[0]) ? ' ' : '') + t.aka.join('、'))); top.appendChild(x); box.appendChild(top);
  box.appendChild(h('p', 'tmp-one', t.one));
  if (t.pic) {
    const f = h('div', 'tmp-pic'); f.style.aspectRatio = '360/' + (t.ph || 240); box.appendChild(f);
    picOf(t.pic).then(s => { if (!f.isConnected) return; const v = document.importNode(s, true); f.appendChild(v); if (!still()) v.classList.add('tmrun'); }).catch(() => f.remove());
  }
  if (t.see) box.appendChild(h('p', 'tmp-p', t.see));
  if (t.steps) { const ol = h('ol', 'tmp-ol'); for (const s of t.steps) ol.appendChild(h('li', '', s)); box.appendChild(ol); }
  if (t.wrong) { const p = h('p', 'tmp-p tmp-w'); p.appendChild(h('b', '', '最常搞錯')); p.appendChild(document.createTextNode(t.wrong)); box.appendChild(p); }
  if (t.rel && t.rel.length) {
    const r = h('div', 'tmp-rel');
    for (const id of t.rel) { const k = data.by.get(id); if (!k) continue; const b = h('button', '', k.n); b.type = 'button'; b.addEventListener('click', () => { fill(k); box.scrollTop = 0; place(); }); r.appendChild(b); }
    box.appendChild(r);
  }
  const a = h('a', 'tmp-more', '看名詞表'); a.href = BASE + '#' + t.id; a.target = '_blank'; a.rel = 'noopener'; box.appendChild(a);
}

let anchor = null;
function place() {
  const wide = window.innerWidth >= 761 && anchor;
  el.classList.toggle('side', !!wide);
  box.style.left = box.style.top = box.style.maxHeight = '';
  if (!wide) return;
  const r = anchor.getBoundingClientRect(), W = 360, gap = 8, vh = window.innerHeight;
  const x = Math.max(12, Math.min(window.innerWidth - W - 12, r.left + r.width / 2 - W / 2)), below = vh - r.bottom - gap - 12, above = r.top - gap - 12;
  const H = box.offsetHeight, down = below >= Math.min(H, 380) || below >= above;
  box.style.maxHeight = Math.max(200, down ? below : above) + 'px';
  box.style.left = x + 'px';
  box.style.top = (down ? r.bottom + gap : Math.max(12, r.top - gap - Math.min(H, above))) + 'px';
}

/** 打開某個詞；at＝被點的那個字（電腦會貼在它旁邊） */
function openTerm(id, at) {
  return loadTerms().then(d => {
    const t = d && d.by.get(id); if (!t) return false;
    if (!el) build(); else if (el !== document.body.lastElementChild) document.body.appendChild(el);   // 永遠疊在最上面
    el.setAttribute('data-pop', '');   // App 的視窗看到這個，就知道上面還有小卡，不會跟著關
    clearTimeout(closing); anchor = at || null; back = at || null;
    fill(t); el.hidden = false; box.style.transform = ''; box.scrollTop = 0; place();
    void box.offsetWidth; el.classList.add('on');
    try { box.focus({ preventScroll: true }); } catch (e) { /* 舊瀏覽器 */ }
    return true;
  });
}
function closeTerm(now) {
  if (!el || el.hidden) return;
  el.classList.remove('on'); el.removeAttribute('data-pop'); box.style.transform = '';
  const b = back; back = null;
  const end = () => { el.hidden = true; box.textContent = ''; };
  clearTimeout(closing);
  if (now) end(); else closing = setTimeout(end, 240);
  if (b && b.isConnected && b.focus) { try { b.focus({ preventScroll: true }); } catch (e) { /* 舊瀏覽器 */ } }
}

// 網站靜態頁用：<script src="/terms/pop.js" data-in="要標的區塊的選擇器" defer></script>
// 把那些區塊裡「名詞表有收的詞」加上點點底線，點了跳出解釋。連結、按鈕、標題裡的不動。沒寫 data-in 就找 [data-terms]。



const me = document.currentScript, IN = (me && me.getAttribute('data-in')) || '[data-terms]';
const SKIP = 'a,button,h1,h2,h3,summary,nav,code,pre,textarea,input,select,label,script,style,svg,.tmw,[data-no-terms]';
const BLOCK = 'p,li,dd,dt,td,figcaption,blockquote,div';

function mark(root, d, used) {
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  for (let n; (n = tw.nextNode());) if (n.nodeValue.trim().length > 1 && !n.parentElement.closest(SKIP)) nodes.push(n);
  const count = new Map();
  for (const n of nodes) {
    const b = n.parentElement.closest(BLOCK) || root, left = 3 - (count.get(b) || 0);
    const hits = d.finder.find(n.nodeValue, { used, max: left });
    if (!hits.length) continue;
    count.set(b, (count.get(b) || 0) + hits.length);
    const f = document.createDocumentFragment();
    for (const x of split(n.nodeValue, hits)) {
      if (typeof x === 'string') { f.appendChild(document.createTextNode(x)); continue; }
      const a = document.createElement('a');
      a.className = 'tmw'; a.href = '/terms/#' + x.id; a.textContent = x.s; a.dataset.t = x.id;
      f.appendChild(a);
    }
    n.parentNode.replaceChild(f, n);
  }
}
function start() {
  const roots = document.querySelectorAll(IN); if (!roots.length) return;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = '/terms/pop.css?v=1619b970'; document.head.appendChild(css);
  loadTerms().then(d => d || new Promise(r => setTimeout(r, 4000)).then(loadTerms)).then(d => { if (!d) return; const used = new Set(); roots.forEach(r => mark(r, d, used)); });
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.tmw'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault(); void openTerm(a.dataset.t, a);
  });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

})();
