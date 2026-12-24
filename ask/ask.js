/* 問 OX（官網智能客服）：不連 AI、不花錢，全部在使用者自己的裝置上比對，打的字不會傳出去。
   這個檔是產生的，不要直接改。原始檔在 工程/智能客服_1223，改完照那裡的 筆記.md 重新產生 */
(function () {
'use strict';
window.OXQ = window.OXQ || { embed: true, brain: '/ask/brain.json?v=634d29ae', note: '打的字留在你的裝置，按「問真人」才會帶到 LINE' };
// 問答引擎：不用 AI、不連網路，全部在使用者的手機上比對。Node 和瀏覽器共用，不碰畫面
// create(brain) → { ask(字, ctx), search(字), entry(id), norm, feats }
function create(BR, opt = {}) {
  const CJK = /[\u4e00-\u9fff]/, LAT = /[a-z0-9]/, S2T = {}, PY = {}, E = BR.ent, ID = {};
  for (let i = 0; i < BR.s2t.length; i += 2) S2T[BR.s2t[i]] = BR.s2t[i + 1];
  for (const k in BR.py) for (const c of BR.py[k]) PY[c] = k;
  E.forEach((e, i) => { ID[e.id] = i; });

  // ── 字的整理 ──
  // 中文數字換成阿拉伯數字：一百顆 → 100顆、十七歲 → 17歲、三萬 → 3萬（「一直」「千萬不要」這種不動）
  const CN = { 零: 0, 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 }, CU = { 十: 10, 百: 100, 千: 1000 };
  const CNRE = /([一二兩三四五六七八九][十百千萬][一二兩三四五六七八九十百千萬零]*|十[一二三四五六七八九]?萬?|[一二兩三四五六七八九])(?=\s?(顆|usdt|u(?![a-z])|塊|元|美金|美元|台幣|刀|倍|歲|趴|%|天|小時|分k|分線))|[一二兩三四五六七八九][十百千萬](?![幾多])[一二兩三四五六七八九十百千萬零]*/g;
  function cn(s) {
    return s.replace(CNRE, m => { let t = 0, sec = 0, d = 0, last = 1; for (const c of m) { if (c in CN) { d = CN[c]; if (!d) last = 1; } else if (c === '萬') { t += (sec + d) * 1e4; sec = d = 0; last = 1e4; } else { sec += (d || 1) * CU[c]; d = 0; last = CU[c]; } } t += sec + (d && last > 10 && m.length > 1 && !m.includes('零') ? d * last / 10 : d); return t >= 1e4 && t % 1e3 === 0 ? t / 1e4 + '萬' : String(t); });
  }
  function norm(s) {
    s = String(s || '').normalize('NFKC').toLowerCase().slice(0, 500); let o = '';
    for (const c of s) o += S2T[c] || c;
    o = cn(o.replace(/https?:\/\/\S+/g, ' '));
    for (const [a, b] of BR.fix) if (o.includes(a)) o = o.split(a).join(b);
    return o.replace(/[^\u4e00-\u9fff\u3105-\u312fa-z0-9.%+@$-]+/g, ' ').replace(/ ?([\u4e00-\u9fff]) ?/g, '$1').replace(/[-.]+(?= |$)/g, '').trim();
  }
  // 詞表：第一個字 → [詞, 概念…]，長的先比
  const LEX = new Map(), LATW = [], PLEX = new Map(), WC = {};
  for (const c in BR.syn) for (const w0 of BR.syn[c].split('|')) if (w0) for (const w of new Set([w0, cn(w0)])) (WC[w] ||= []).push(c);
  for (const w in WC) { const k = w[0]; if (!LEX.has(k)) LEX.set(k, []); LEX.get(k).push(w); if (/^[a-z][a-z0-9]{3,}$/.test(w)) LATW.push(w); }
  for (const l of LEX.values()) l.sort((a, b) => b.length - a.length);
  const pkey = w => { let k = ''; for (const c of w) { const p = PY[c]; if (!p) return ''; k += p + ' '; } return k; };
  for (const w in WC) if (w.length >= 2 && [...w].every(c => CJK.test(c))) { const k = pkey(w); if (k && !PLEX.has(k)) PLEX.set(k, w); }
  // 正常會出現的兩個字（答案和題目裡的）：看到這些就不要當成錯字
  const KNOWN = new Set(); const eat = s => { for (let i = 0; i + 1 < s.length; i++) if (CJK.test(s[i]) && CJK.test(s[i + 1])) KNOWN.add(s[i] + s[i + 1]); };
  for (const e of E) { eat(e.t); eat(e.a || ''); (e.st || []).forEach(eat); } BR.common && eat(BR.common);
  const STOP1 = new Set(BR.stop.filter(w => w.length === 1)), STOP2 = BR.stop.filter(w => w.length > 1).sort((a, b) => b.length - a.length);

  function ed(a, b, m) { // 編輯距離（超過 m 就放棄）
    if (Math.abs(a.length - b.length) > m) return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i), pp = null;
    for (let i = 1; i <= a.length; i++) { const c = [i]; let lo = i; for (let j = 1; j <= b.length; j++) { let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (pp && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1); c[j] = v; if (v < lo) lo = v; } if (lo > m) return 9; pp = p; p = c; }
    return p[b.length];
  }
  const NUM = /^(\d[\d,]*(?:\.\d+)?)(萬|千|百)?(usdt|u|顆|刀|美金|美元|鎂|元|塊|台幣|%|趴|倍|x|天|小時|分鐘|分|歲|m|h|k)?(?![a-z])/;
  const UNIT = { usdt: 'usdt', u: 'usdt', 顆: 'usdt', 刀: 'usdt', 美金: 'usdt', 美元: 'usdt', 鎂: 'usdt', 元: 'twd', 塊: 'twd', 台幣: 'twd', '%': 'pct', 趴: 'pct', 倍: 'lev', x: 'lev', 天: 'time', 小時: 'time', 分鐘: 'time', 分: 'tf', m: 'tf', h: 'tf', k: 'tf', 歲: 'age' };
  // 一句話 → 特徵（概念 c:、原字 w:、兩個字 b:、英文 l:）
  function feats(raw, isNorm, clean) { // clean：題庫自己的句子，錯字編譯時改好了，不用再對讀音
    const s = isNorm ? raw : norm(raw), F = new Map(), put = (f, w) => { if ((F.get(f) || 0) < w) F.set(f, w); }, fix = []; let run = '';
    const word = (w, k) => { for (const c of WC[w]) put('c:' + c, k * (BR.w[c] ?? 1)); put('w:' + w, .3 * k); };
    const flush = () => {
      if (!run) return; let parts = [run]; run = '';
      for (const w of STOP2) parts = parts.flatMap(p => p.includes(w) ? p.split(w) : [p]);
      for (const p of parts) { let q = ''; const cut = []; for (const c of p) { if (STOP1.has(c)) { if (q) cut.push(q); q = ''; } else q += c; } if (q) cut.push(q); for (const x of cut) { if (x.length === 1) put('b:' + x, .35); for (let i = 0; i + 1 < x.length; i++) put('b:' + x[i] + x[i + 1], .8); } }
    };
    for (let i = 0; i < s.length;) {
      const ch = s[i];
      if (ch === ' ') { flush(); i++; continue; }
      let hit = ''; const l = LEX.get(ch);
      if (l) for (const w of l) if (s.startsWith(w, i)) { const e = i + w.length; if (LAT.test(w[w.length - 1]) && e < s.length && LAT.test(s[e]) && !(/\d/.test(w[w.length - 1]) !== /\d/.test(s[e]) && w.length > 2)) continue; hit = w; break; }
      if (/\d/.test(ch) && !(hit.length > 1)) { const m = NUM.exec(s.slice(i)); if (m) { flush(); put('n:', .25); const u = m[3] || (m[2] ? '元' : ''); if (u && UNIT[u]) put('c:' + UNIT[u], .6); i += m[0].length; continue; } }
      if (hit && !(hit.length === 1 && CJK.test(hit) && STOP1.has(hit))) {
        if (hit.length === 1 && CJK.test(hit)) { // 一個字的詞：先看後面兩三個字是不是同音錯字
          const p = !clean && phon(s, i); if (p) { flush(); word(p[0], .8); fix.push([s.substr(i, p[1]), p[0], i]); i += p[1]; continue; }
          for (const c of WC[hit]) put('c:' + c, .6 * (BR.w[c] ?? 1)); run += hit; i++; continue;
        }
        flush(); word(hit, 1); i += hit.length; continue;
      }
      if (LAT.test(ch)) {
        flush(); const t = /^[a-z0-9.+@$-]+/.exec(s.slice(i))[0]; i += t.length;
        let best = '', bd = 9; if (!clean && t.length >= 4 && /^[a-z]/.test(t)) for (const w of LATW) { const m = t.length >= 7 ? 2 : 1, d = ed(t, w, m); if (d <= m && d < bd) { bd = d; best = w; } }
        if (best) { word(best, .85); fix.push([t, best, i - t.length]); } else put('l:' + t, 1);
        continue;
      }
      if (CJK.test(ch)) { const p = !clean && phon(s, i); if (p) { flush(); word(p[0], .8); fix.push([s.substr(i, p[1]), p[0], i]); i += p[1]; continue; } run += ch; }
      i++;
    }
    flush(); return { s, F, fix };
  }
  function phon(s, i) { // 同音錯字：4、3、2 個字去對詞表的讀音
    for (let n = 5; n >= 2; n--) {
      const x = s.substr(i, n); if (x.length < n || /[嗎呢吧啊了的]/.test(x)) continue; if (n === 2 && ((i && KNOWN.has(s[i - 1] + x[0])) || KNOWN.has(x[1] + (s[i + 2] || '')))) continue; let k = '', ok = true, known = true;
      for (let j = 0; j < n; j++) { const p = PY[x[j]]; if (!p) { ok = false; break; } k += p + ' '; if (j && !KNOWN.has(x[j - 1] + x[j])) known = false; }
      if (!ok || known) continue; const w = PLEX.get(k); if (w && w !== x) return [w, n];
    }
    return null;
  }

  // ── 建索引 ──（一次做一小段，手機才不會卡住；還沒做完就有人問，剩下的當場做完）
  const P = [], POST = new Map(), DF = new Map(), UN = [], N = E.length, idf = new Map(), EXACT = new Map(); let UNK = 1, ready = false; // P：每一種問法；UN：每一題全部的特徵
  const job = (function* () {
    const pre = !!BR.pre;
    for (let i = 0; i < N; i++) {
      const e = E[i], U = new Map(), add = (txt, src, cl) => { const { F } = feats(txt, cl, cl); if (src) P.push({ e: i, F, q: txt, s: 0, n: cl }); for (const [f, w] of F) { const v = src ? w : w * .3; if ((U.get(f) || 0) < v) U.set(f, v); } };
      add(e.t, 1); for (const v of e.p || []) add(v, 1, pre); for (const v of e.k || []) add(v, 1); add((e.a || '').slice(0, 260), 0);
      UN.push(U); for (const f of U.keys()) DF.set(f, (DF.get(f) || 0) + 1); yield;
    }
    const IDF = d => Math.log(1 + (N - d + .5) / (d + .5)); for (const [f, d] of DF) idf.set(f, IDF(d)); UNK = IDF(0); yield;
    for (let i = 0; i < P.length; i++) { const p = P[i]; for (const [f, w] of p.F) { const v = w * idf.get(f); p.s += v; if (!POST.has(f)) POST.set(f, []); POST.get(f).push(i); } if (i % 60 === 59) yield; }
    for (let i = 0; i < N; i++) { const e = E[i]; for (const k of e.k || []) if (bare(k)) EXACT.set(bare(k), i); if (e.t) EXACT.has(bare(e.t)) || EXACT.set(bare(e.t), i); } yield;
    for (let i = 0; i < P.length; i++) { const p = P[i], b = p.n ? strip(p.q) : bare(p.q); if (b && !EXACT.has(b)) EXACT.set(b, p.e); if (i % 200 === 199) yield; }
  })();
  const now = () => (typeof performance === 'undefined' ? Date : performance).now();
  function warm(ms) { const t = now(); while (!ready) { if (job.next().done) ready = true; else if (now() - t >= ms) return false; } return true; }
  function bare(s) { return strip(norm(s)); }
  function strip(s) { return s.replace(/ /g, '').replace(/^(請問一下|請問|想請問|想問一下|想問|問一下|不好意思|你好|哈囉|嗨|那|那個|就是|欸|老師)+/, '').replace(/(呢|嗎|啊|喔|哦|啦|吧|欸|耶|呀|囉|謝謝|感謝)+$/, ''); }

  // ── 打分數 ──
  const O = Object.assign({ a: .42, al: .24, b: .3, wm: .6, wt: .16, wu: .24, faq: -.02, term: -.015, ub: .28, ul: .5 }, BR.opt || {}); const COMMON = new Set(); { const c = BR.common || ''; for (let i = 0; i + 1 < c.length; i++) COMMON.add('b:' + c[i] + c[i + 1]); }
  function score(fq, ctx = {}) {
    warm(1e9);
    const F = fq.F, qs = []; let Q = 0; for (const [f, w] of F) { const known = idf.has(f), v = w * (known ? idf.get(f) : UNK * (f[0] === 'b' ? COMMON.has(f) ? 0 : f.length === 3 ? O.ub * .4 : O.ub : f[0] === 'l' ? O.ul : .1)); qs.push([f, v, w]); Q += v; }
    let un = 0; for (const [f, v] of qs) if (!idf.has(f)) un += v;
    if (!Q) return []; const I = new Float32Array(P.length), hit = [];
    for (const [f, v] of qs) { const l = POST.get(f); if (l) for (const i of l) { if (!I[i]) hit.push(i); I[i] += v; } }
    const exw = new Map(); for (const x of ['bingx', 'bitget', 'max', 'bitopro']) { const q = qs.find(q => q[0] === 'c:' + x); if (q) exw.set(x, q[1] + (qs.find(q => q[0][0] === 'w' && WC[q[0].slice(2)]?.includes(x))?.[1] || 0)); }
    const best = new Map(), al = O.al + (O.a - O.al) * Math.min(1, 6 / Math.max(6, qs.length));
    for (const i of hit) {
      const p = P[i], e = E[p.e]; if (e.amb || p.off) continue; let q = Q; if (e.ex) for (const [x, v] of exw) if (e.ex[x] && !p.F.has('c:' + x)) q -= v * .85;
      const s = I[i] / (I[i] + al * Math.max(0, q - I[i]) + O.b * Math.max(0, p.s - I[i])), b = best.get(p.e); if (!b) best.set(p.e, [s, 0, 0, i]); else if (s > b[0]) { b[2] = b[1]; b[1] = b[0]; b[0] = s; b[3] = i; } else if (s > b[1]) { b[2] = b[1]; b[1] = s; } else if (s > b[2]) b[2] = s;
    }
    const R = []; for (const [ei, b] of best) {
      const e = E[ei], U = UN[ei]; let u = 0, q = Q; for (const [f, v, w] of qs) if (U.has(f)) u += v * Math.min(1, U.get(f) / w); if (e.ex) for (const [x, v] of exw) if (e.ex[x] && !U.has('c:' + x)) q -= v * .85;
      let s = O.wm * b[0] + O.wt * (b[1] + b[2]) / 2 + O.wu * Math.min(1, u / q); if (e.kind === 'faq') s += O.faq; if (e.kind === 'term') s += O.term; if (e.talk) s -= .08;
      if (ctx.fam && ctx.fam === e.c) s += .012; R.push({ i: ei, id: e.id, s, m: b[0], m2: b[1], u: Math.min(1, u / q), un: un / Q, Q, p: b[3] });
    }
    return R.sort((a, b) => b.s - a.s);
  }

  // 有幾成把握：分數、同一題第二像的問法、有多少字看不懂、贏第二名多少（用 960 題考題學出來的，見 test/cal.mjs）
  const GR = r => E[r.i].g || r.id;
  function sure(R) { const t = R[0], g = R.find(r => GR(r) !== GR(t)), x = [1, t.s, t.m, t.m2, t.u, t.s - (g?.s || 0), t.un, Math.log(t.Q)]; return 1 / (1 + Math.exp(-x.reduce((a, v, j) => a + v * BR.cal[j], 0))); }

  // ── 指標 ──（189 個另外放一張表 BR.ind，問到名字才查，不參加一般題目的比對，原本答得對的不會被影響）
  const IT = BR.ind, IR = {}, IA = [], VE = {}, LTR = IT && new RegExp(IT.light, 'g'), dash = s => s.replace(/([a-z])-(?=[a-z])/g, '$1 ').replace(/分布/g, '分佈');
  if (IT) { IT.rows.forEach((r, o) => { r.o = o; IR['ind:' + r.i] = r; for (const a of r.a) { const k = /^\?*/.exec(a)[0].length; IA.push([a.slice(k), r, k]); } }); IA.sort((a, b) => b[0].length - a[0].length || a[2] - b[2]); }
  function entry(id) {
    if (ID[id] !== undefined) return E[ID[id]]; if (!IT || !id) return undefined; if (VE[id]) return VE[id]; const r = IR[id], t = !r && IT.topics.find(t => 'indt:' + t.k === id);
    if (r) return VE[id] = { id, kind: 'ind', c: '指標', t: r.t, a: r.d + '。\n' + (r.g ? IT.gate[r.g] + '\n' : '') + IT.how.replace('{q}', r.q), full: r.f === undefined ? undefined : IT.faq[r.f], next: r.n, btn: IT.btn };
    if (id.startsWith('indm:')) { const l = id.slice(5).split(',').map(x => IR['ind:' + x]).filter(Boolean); if (l.length > 1) return VE[id] = { id, kind: 'ind', c: '指標', t: l.map(x => x.t).join('、'), a: l.map(x => x.t + '：' + x.d + '。').join('\n') + (l.some(x => x.g) ? '\n' + IT.gate[l.find(x => x.g).g].replace('這個', l.filter(x => x.g).map(x => x.t).join('、')) : ''), pick: l.map(x => [x.t, 'ind:' + x.i]), btn: IT.btn, next: ['f49', 'ind-all', 'learn-ind'].filter(x => ID[x] !== undefined) }; }
    if (t) return VE[id] = { id, kind: 'ind', c: '指標', t: t.t, a: IT.tell + (t.q ? IT.tell2.replace('{q}', t.q) : '') + (t.a ? '\n' + t.a : ''), pick: t.ids.map(i => [IR['ind:' + i].t, 'ind:' + i]), next: ['learn-ind', 'f49', 'ind-all'].filter(x => ID[x] !== undefined) };
  }
  // 這句在問哪個指標：{ id, lead }＝直接答（提到好幾個就 indm:a,b 一起答）；{ soft, sub }＝有提到但還在問別的（顏色、參數…），照一般題目答，答不出來再拿出來用
  function askInd(low, loose = 0) {
    const s0 = ' ' + dash(low).replace(/沒有(?=.*嗎)/, ' ') + ' ', say = /指標/.test(s0) || /^ ?要?(看|判斷|抓|找|分辨).{1,8}(要|該|可以)?(用|看)(什麼|哪個|哪一個|哪些|啥)/.test(s0) || !!loose && /(用|看)(什麼|哪個|哪一個|啥)/.test(s0), have = /有沒有|有無|有[^哪]*(嗎|？)|沒有.*嗎|支援|內建|能不能|可不可以|可以.*嗎|^ 有/.test(' ' + low + ' '), op = have || /怎麼(加|開|打開|叫|找|弄|放)|在哪|哪裡|找不到|自動/.test(s0), which = /哪個|哪些|哪一|哪種|哪幾|幾種|推薦|什麼指標|用什麼|看什麼|用啥|種類/.test(s0);
    const clean = (s, more) => { let x = s.replace(/指標/g, ' '); if (more) x = x.replace(more, ' '); return x.replace(LTR, ' ').replace(/[\s.+@$-]+/g, ''); };
    if (say) { let best = null; for (const t of IT.topics) for (const w of t.w) if (s0.includes(w) && (!best || w.length > best[1].length)) best = [t, w]; if (best && (which || !IA.some(([a, , k]) => k < 2 && a.length > best[1].length && s0.includes(a)))) { let x = s0; for (const w of best[0].w) x = x.split(w).join(' '); if (!clean(x, /哪一個|哪幾個|哪個|哪些|哪一種|哪種|哪一|幾種|種類|推薦|建議|適合|比較|好用|最好|常用|常見|判斷|抓|找|做|專門|類的?|型的?|相關|關於/g)) { const only = IA.find(([a, r, k]) => k < 2 && a === best[1] && !which); if (!only) return { id: 'indt:' + best[0].k }; } } }
    let s = s0; const hit = [];
    for (const [a, r, k] of IA) { if (k === 2 && !/指標/.test(s0) && loose < 2 || k === 1 && !say && !op && !loose) continue; let at = 0, p; while ((p = s.indexOf(a, at)) >= 0) { const l = s[p - 1], n = s[p + a.length]; at = p + 1; if (/[a-z]/.test(a[0]) && /[a-z]/.test(l) || /[a-z]$/.test(a) && /[a-z]/.test(n) || /\d$/.test(a) && /\d/.test(n)) continue; hit.push([p, r, k]); s = s.slice(0, p) + '\u0001'.repeat(a.length) + s.slice(p + a.length); } }
    if (!hit.length) return null; const rows = [...new Set(hit.sort((a, b) => a[0] - b[0]).map(h => h[1]))], bare1 = s.replace(/\u0001+/g, ' '), rest = clean(bare1), num = /^\d{1,3}$/.test(rest) && /^m/.test(rows[0].c); // 均線 20、RSI 70
    if (rows.length === 1 && (!rest || num)) return { id: 'ind:' + rows[0].i, lead: have ? IT.have[rows[0].g || ''] : '' };
    if (rows.length > 1 && rows.length < 7 && !clean(bare1, /差在哪裡?|差別|差異|不同|不一樣|哪個比較好|哪個好|比較好|比較|哪個|還是|差/g)) return { id: 'indm:' + rows.map(r => r.i).join(','), lead: have ? '都有。' : '' };
    const firm = rows.filter(r => say || hit.some(h => h[1] === r && !h[2])); if (!firm.length) return null; // 只是剛好提到（在趨勢線上寫字）就不算
    return { soft: firm.slice(0, 2).map(r => 'ind:' + r.i), sub: s.replace(/\u0001+/g, '指標').replace(/(指標\s*)+/g, '指標').trim() };
  }
  // 「有沒有 XX 指標」而 XX 這張表裡沒有
  function unk(low) { const m = /(?:有沒有|找不到|沒有|有)(.{2,16}?)(?:的)?指標/.exec(low); return !!m && !!m[1].replace(LTR, '').trim() && !askInd(low, 2); }
  // 搜尋框打字的時候列出來的指標
  function inds(raw, top) { // top＝只要跟打的字一模一樣的
    if (!IT) return []; const s = dash(norm(raw)), nb = s.replace(/ |指標/g, ''), m = new Map(); if (nb.length < 2 || /^(交易|價格|時間|平均|現貨|合約|線圖|指數|指標)$/.test(nb)) return []; const wd = a => { for (let p = -1; (p = s.indexOf(a, p + 1)) >= 0;) if (!/[a-z]/.test(s[p - 1] || '') && !/[a-z]/.test(s[p + a.length] || '')) return 1; return 0; };
    for (const [a, r, k] of IA) { const c = a.replace(/ /g, ''); let v = 0; if (c === nb) v = 3 - k * .2; else if (c.startsWith(nb) && (CJK.test(nb) || nb.length > 4 || !a.includes(' '))) v = 2 - c.length * .01 - k * .2; else if (c.length > 1 && !k && (CJK.test(c) ? nb.includes(c) : wd(a))) v = 1.6 + c.length * .01; else if (CJK.test(nb[0]) && r.t.toLowerCase().includes(nb.replace(/止損/g, '停損'))) v = 1.2 - k * .2; if (v && (m.get(r) || 0) < v) m.set(r, v); }
    return [...m].filter(x => !top || x[1] >= 2.6).sort((a, b) => b[1] - a[1] || a[0].o - b[0].o).slice(0, 6).map(([r]) => 'ind:' + r.i);
  }

  // ── 分出交易所 ──
  const EXS = ['bingx', 'bitget', 'max', 'bitopro']; const exOf = F => EXS.filter(x => F.has('c:' + x));
  // 接著問：只有「多久／手續費／最少…」沒有主題
  const FACET = { time: ['time', 'when'], fee: ['fee'], cost: ['cost', 'free'], min: ['min'], max: ['maxl'], miss: ['notyet'], wrong: ['wrong'], next: ['next'], fail: ['cannot'], how: ['how'], where: ['where'] };
  const LIGHT = new Set(['c:how', 'c:what', 'c:why', 'c:where', 'c:which', 'c:can', 'c:when', 'c:need', 'c:ox', 'c:time', 'c:fee', 'c:cost', 'c:min', 'c:maxl', 'c:notyet', 'c:arrive', 'c:cannot', 'c:wrong', 'c:next', 'c:twd', 'c:usdt', 'c:change', 'c:set', 'n:', 'c:diff']);
  const heavy = F => [...F.keys()].filter(f => f[0] !== 'w' && !LIGHT.has(f) && !(f[0] === 'b' && !idf.has(f)));
  const out = (id, o = {}) => ({ type: 'answer', id, conf: 1, alts: [], ...o });

  function numbers(s) { const r = []; const re = /(\d[\d,]*(?:\.\d+)?)\s*(萬|千|百)?\s*(usdt|u(?![a-z])|顆|刀|美金|美元|元|塊|台幣|%|趴|倍|x(?![a-z]))?/g; let m; while ((m = re.exec(s))) { const n = parseFloat(m[1].replace(/,/g, '')) * ({ 萬: 1e4, 千: 1e3, 百: 100 }[m[2]] || 1); r.push({ n, u: m[3] || (m[2] ? '元' : ''), t: m[0].trim() }); } return r; }
  const fmt = n => (Math.abs(n) >= 100 ? Math.round(n) : Math.abs(n) >= 10 ? +n.toFixed(1) : +n.toFixed(2)).toLocaleString('en-US');
  const RATE = BR.rate || 33;

  function calc(s, F, id) { // 有數字的問題，先把數字算給他（寫在答案最前面）
    const N = numbers(s), U = N.filter(x => /^(usdt|u|顆|刀|美金|美元)$/.test(x.u)), T = N.filter(x => /^(元|塊|台幣)$/.test(x.u)), L = N.filter(x => /^(倍|x)$/.test(x.u)), has = c => F.has('c:' + c);
    if ((has('mem') || /^mem-|^mc-/.test(id)) && U.length === 1 && !/100/.test(U[0].t)) { const d = 100 - U[0].n; return d > 0 ? `你有 ${fmt(U[0].n)}U，還差 ${fmt(d)}U（大約 ${fmt(d * RATE)} 台幣）。` : `${fmt(U[0].n)}U 夠了，超過 100 就可以。`; }
    const P = N.filter(x => /^(%|趴)$/.test(x.u)); if (/^(liq-|fut-lev|fut-margin)/.test(id) && P.length === 1 && P[0].n > 0 && P[0].n < 100) { const p = P[0].n; if (!L.length) return `反向走 ${fmt(p)}%：開 ${fmt(Math.floor(100 / p))} 倍以上，這一單放的錢大約就沒了。`; const k = L[0].n * p; return k >= 100 ? `會。${fmt(L[0].n)} 倍反向走 ${fmt(p)}%，這一單放的錢大約就沒了。` : `${fmt(L[0].n)} 倍反向走 ${fmt(p)}%，這一單放的錢會賠掉大約 ${fmt(k)}%，還沒爆。`; }
    if (id === 'usdt-what' && U.length) return `${fmt(U[0].n)}U 大約 ${fmt(U[0].n * RATE)} 台幣。`;
    if (id === 'usdt-what' && T.length) return `${fmt(T[0].n)} 台幣大約 ${fmt(T[0].n / RATE)}U。`;
    if (/^twd-(limit|split)$/.test(id) && T.length && T[0].n > 1e5) return `${fmt(T[0].n / 1e4)} 萬，一天 10 萬，大約要分 ${Math.ceil(T[0].n / 1e5)} 天。`;
    if (id === 'send-min' && U.length === 1) { const n = U[0].n; return n < 6 ? `${fmt(n)} 顆太少，兩家都轉不出去。` : n < 10 ? `${fmt(n)} 顆：MAX 可以，幣託不行。` : `${fmt(n)} 顆可以，兩家都過最低的數量。`; }
    if (/^(fut-lev|liq-)/.test(id) && L.length && L[0].n >= 2 && L[0].n <= 500) return `${fmt(L[0].n)} 倍：價格反向走大約 ${fmt(100 / L[0].n)}%，這一單放的錢就沒了。`;
    if (id === 'fut-fee' && U.length) return `單子 ${fmt(U[0].n)}U，BingX 市價開一次大約 ${fmt(U[0].n * .0005)}U，平倉再收一次。`;
    if (id === 'buyu-fee' && T.length) return `在 MAX 用市價買 ${fmt(T[0].n)} 台幣的 U，手續費大約 ${fmt(T[0].n * .0016)} 元。`;
    return '';
  }

  // 直接打算式：1+1、300*33（自己算，不用 eval）
  function math(s) { let i = 0; s = s.replace(/[\s,=?？]/g, '').replace(/[x×]/gi, '*').replace(/÷/g, '/'); if (/^0?\d+(-\d+){2,}$|^0\d+-|^7-11$/.test(s) || /^\d{1,4}\/\d{1,2}(\/\d{1,4})?$/.test(s) || !/^[\d.+\-*/()%]{3,40}$/.test(s) || !/\d[)%]*[+\-*/]\(?-?\d/.test(s)) return null;
    const num = () => { if (s[i] === '-') { i++; return -num(); } if (s[i] === '(') { i++; const v = add(); if (s[i++] !== ')') throw 0; return pct(v); } const m = /^\d+(\.\d+)?|^\.\d+/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return pct(+m[0]); }, pct = v => { if (s[i] === '%') { i++; return v / 100; } return v; }, mul = () => { let v = num(); while (s[i] === '*' || s[i] === '/') { const o = s[i++], w = num(); v = o === '*' ? v * w : v / w; } return v; }, add = () => { let v = mul(); while (s[i] === '+' || s[i] === '-') { const o = s[i++], w = mul(); v = o === '+' ? v + w : v - w; } return v; };
    try { const v = add(); return i === s.length && isFinite(v) ? v : null; } catch (e) { return null; }
  }
  function url(raw) { // 對網址：只認主網域，差一個字也算不一樣
    const m = /(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,})(\/[^\s]*)?/i.exec(String(raw).normalize('NFKC')); if (!m) return null; const h = m[1].toLowerCase(), path = (m[2] || '').replace(/[)\]，。」]+$/, ''); if (/\.(jpg|png|pdf|mp4)$/.test(h) || /@/.test(raw.slice(Math.max(0, m.index - 1), m.index + 1))) return null;
    for (const [d, name, need] of BR.sites) if (h === d || h.endsWith('.' + d)) { if (need && !need.split('|').some(p => path.startsWith(p))) return { host: h, ok: 0, name, half: 1 }; return { host: h, ok: 1, name }; }
    const main = h.split('.').slice(-2).join('.'), core = h.replace(/\.[a-z]+$/, ''); let near = '';
    for (const [d, name] of BR.sites) { const b = d.split('.')[0]; if (b.length >= 3 && b !== 'line' && (core.includes(b) || ed(main.split('.')[0], b, b.length >= 6 ? 2 : 1) <= 2 && b.length >= 5)) { near = name; break; } }
    return { host: h, ok: 0, near };
  }

  const YES = /^(是|對|好|嗯|恩|要|可以|沒錯|ok|okay|yes|對啊|是的|好啊|好的)$/, FOLLOW = /^(然後呢?|接下來呢?|接下來|下一步|再來呢?|之後呢?|好了|完成了?|弄好了|做好了|ok了|用好了)$/;
  // ── 主流程 ──
  function ask(raw, ctx = {}) {
    const text = String(raw || '').trim(); if (!text) return { type: 'none', ids: [] }; warm(1e9);
    const low = norm(text), nb = low.replace(/ /g, '');
    for (const s of BR.safe) if (new RegExp(s.re, s.fl || '').test(text) || new RegExp(s.re, s.fl || '').test(nb)) if (!s.not || !new RegExp(s.not).test(nb)) return { type: 'safe', id: s.id, nolog: 1 };
    const u = url(text); if (u && !/^(max|usdt|btc|vip)\./.test(u.host) && !(/^(gate|crypto|bitmart|ascend|phemex)\.(io|com|us)$/.test(u.host) && !/https?:/i.test(text))) return { type: 'url', url: u, id: 'scam-link', nolog: 0 };
    const mv = math(text.normalize('NFKC')); if (mv !== null) return out('math', { lead: `等於 ${(+mv.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 })}` });
    const digits = text.replace(/[\s-]/g, ''); if (/^(\+?886)?0?9\d{8}$/.test(digits)) return { type: 'private', what: '手機號碼', nolog: 1 }; if (/^0\d{8,9}$/.test(digits)) return { type: 'private', what: '電話號碼', nolog: 1 }; if (/^\d{7,12}$/.test(text.replace(/\s/g, ''))) return out('uid-paste', { nolog: 1 });
    if (/^[A-Za-z][12]\d{8}$/.test(digits)) return { type: 'private', what: '身分證字號', nolog: 1 };
    const cur = ctx.last && entry(ctx.last), b = bare(text); if (!b) return out(CJK.test(text) ? 'hi' : 'test');
    if (cur?.pick && !YES.test(b)) { const h = cur.pick.find(([t]) => bare(t) === b); if (h) return out(h[1].split('#')[0], { ex: h[1].split('#')[1] || ctx.ex }); }
    if (YES.test(b) && ctx.offer) return out(ctx.offer, { ex: ctx.ex });
    const fam = ctx.last && BR.fam[ctx.last];
    if (FOLLOW.test(b)) return out(fam?.next || 'path-next', { ex: ctx.ex });
    { const y = fam?.say?.find(([t]) => t.split('|').some(w => bare(w) === b)); if (y) return out(y[1], { ex: ctx.ex }); } // 這個話題裡的短追問（怎麼拿、7-11 呢）
    if (IT && /^indt?:/.test(ctx.last || '') && /^要?怎麼(加|開|打開|叫出來|弄|找)(上去)?$|^(在哪|哪裡)(裡|找|加|開)*$/.test(b) && ID.f49 !== undefined) return out('f49');
    const fq = feats(text), F = fq.F, exs = exOf(F), ex = exs[0] || null, hv = heavy(F);
    // U 和台幣互換：300u 等於多少、5000 台幣換 u
    { const M = numbers(low), T = M.filter(x => /^(元|塊|台幣)$/.test(x.u)), W = M.filter(x => /^(usdt|u|顆|刀|美金|美元)$/.test(x.u)), rest = nb.replace(/[\d.,]+(萬|千|百)?(usdt|u|顆|刀|美金|美元|元|塊|台幣)?/, ''); if (M.length === 1 && rest.length <= 12 && !['fee', 'min', 'maxl', 'liq', 'size', 'mem', 'lev', 'send', 'loss'].some(c => F.has('c:' + c)) && ((T.length && /(u|usdt|美金|顆)/.test(rest) && /(換|買|等於|多少|幾)/.test(rest)) || (W.length && /(台幣|等於|換算|多少錢|值多少)/.test(rest)))) return fin('usdt-what', 1, ['buyu-how', 'cash-how', 'buyu-price']); }
    if (nb.length <= 26 && !F.has('c:roll')) { const M = numbers(low); if (M.some(x => /^(倍|x)$/.test(x.u)) && M.some(x => /^(%|趴)$/.test(x.u))) return fin('liq-what', 1, ['fut-lev', 'size-how', 'liq-why']); }
    // 只說了哪一家：照上一題再答一次
    if (exs.length && hv.every(f => EXS.includes(f.slice(2))) && ![...F.keys()].some(f => /^c:(how|time|fee|cost|min|maxl|notyet|what|which|wrong|cannot|diff)$/.test(f))) { if (cur?.ex?.[ex]) return out(cur.id, { ex, again: 1 }); if (exs.length === 1 && b.length <= 8) return out('ex-signup', { ex, soft: 1, alts: ['kyc-how', 'ex-support', 'ex-which'] }); }
    const x = EXACT.get(b), iv = IT ? askInd(low) : null, xi = x !== undefined && !/^(learn-ind|f17|f49)$/.test(E[x].id); // 整句剛好就是題庫裡的一題，先用那一題（「要用哪些指標」「怎麼加指標」除外：問的是某一個指標就答那一個）
    if (iv?.id && !xi) return { ...fin(iv.id, 1, ['f49', 'learn-ind']), lead: iv.lead || '' };
    if (x !== undefined && !(E[x].amb === 1 && fam)) { const r = score(fq, ctx).filter(y => y.i !== x).slice(0, 4).map(y => y.id); return fin(E[x].id, 1, r); }
    if (iv?.soft) { const y = EXACT.get(bare(iv.sub)); if (y !== undefined && !E[y].talk && !E[y].amb) return fin(E[y].id, 1, iv.soft); } // 把 MACD 刪掉 → 把指標刪掉，剛好是題庫裡的一題
    // 只有「要多久」「手續費呢」：有上一題就接著答，沒有就反問
    if (!hv.length || (hv.length === 1 && EXS.includes(hv[0].slice(2)))) { const fc = Object.keys(FACET).find(k => FACET[k].some(c => F.has('c:' + c))); const fk = fc === 'cost' ? 'fee' : fc; if (fc && fam?.[fk]) return fin(fam[fk], .9, []); if (fc === 'cost' && !hv.length && nb.length <= 14) return fin('ox-free', .9, ['mem-cost', 'path-money', 'amb-fee']); if (fc && !hv.length && BR.amb[fc] && nb.length <= 10) return fin(BR.amb[fc], .9, []); }
    const R = score(fq, ctx), top = R[0]; if (!top) return late(0) || { type: 'none', ids: [], fix: fq.fix };
    const ids = R.slice(0, 6).map(r => r.id), p = sure(R);
    if (p >= BR.th[0]) return fin(top.id, p, ids.slice(1));
    if (iv?.soft) { // 有提到指標、又答不準：把名字換成「指標」再問一次（RSI 的顏色怎麼改 → 指標的顏色怎麼改），還是不行就把那個指標拿出來
      const R2 = score(feats(iv.sub, true), ctx), p2 = R2.length ? sure(R2) : 0; if (p2 >= BR.th[0] && !E[R2[0].i].talk && !E[R2[0].i].amb) return fin(R2[0].id, p2, [...iv.soft, ...ids.slice(0, 2)]);
      if (p < BR.th[1] && p2 < BR.th[1] && iv.soft.length === 1) return fin(iv.soft[0], .6, ids.slice(0, 2)); // 只提到一個指標、又沒有別的題對得上，就答那個指標
      return { type: 'maybe', ids: [...new Set([...iv.soft, ...(p >= .2 ? ids : []), ...(p2 >= BR.th[1] ? R2.slice(0, 2).map(r => r.id) : [])])].filter(id => !entry(id).talk && !entry(id).amb).slice(0, 4), conf: p, ex: ex || ctx.ex, fix: fq.fix };
    }
    { const l = late(p); if (l) return l; }
    if (p >= BR.th[1]) return { type: 'maybe', ids: ids.filter((id, i) => R[i].s >= top.s * .72 && !E[ID[id]].talk).slice(0, 4), conf: p, ex: ex || ctx.ex, fix: fq.fix };
    return { type: 'none', ids: p < .2 ? [] : ids.filter(id => !E[ID[id]].talk && !E[ID[id]].amb).slice(0, 3), conf: p, fix: fq.fix };
    // 一般題目答不準的時候才用：平常有別的意思的字（跳空、籌碼、標記價格）、「看波動用什麼」、找不到的指標
    function late(p) {
      if (!IT) return null; const low1 = p < BR.th[1], v = askInd(low, low1 ? 2 : 1), any = ID['ind-none'] !== undefined && unk(low);
      if (v?.id) { const amb = askInd(low, 1)?.id !== v.id; return low1 && !amb ? { ...fin(v.id, 1, ['f49', 'learn-ind']), lead: v.lead || '' } : { type: 'maybe', ids: [v.id, ...ids0(p)].slice(0, 4), conf: p, ex: ex || ctx.ex, fix: fq.fix }; }
      return any && !v ? fin('ind-none', .9, ['ind-all', 'f76']) : null;
    }
    function ids0(p) { return p < BR.th[1] ? [] : R.slice(0, 3).map(r => r.id).filter(id => !entry(id).talk && !entry(id).amb); }
    function fin(id, conf, alts) { return { type: 'answer', id, conf, ex: ex || ctx.ex || null, exNew: ex || null, exs, alts, lead: calc(low, F, id), fix: fq.fix }; }
  }
  // 一次問兩件事：拆開各答各的
  function askAll(raw, ctx = {}) {
    const parts = String(raw).split(/[?？!！\n。；;]+|(?:，|,)?(?:還有|另外|順便問|以及)(?=.{4,})/).map(x => x.trim()).filter(x => [...x].length >= 4);
    if (parts.length < 2 || parts.length > 4) return [ask(raw, ctx)];
    const whole = ask(raw, ctx); if (whole.type === 'safe' || whole.type === 'url' || whole.type === 'private') return [whole];
    const got = []; let c = { ...ctx }; for (const p of parts) { const r = ask(p, c); if (r.type === 'answer' && !entry(r.id).talk && !entry(r.id).amb && r.conf >= BR.th[0] && !got.some(g => g.id === r.id)) { r.q = p; got.push(r); c = { ...c, last: r.id, ex: r.ex || c.ex }; } }
    return got.length >= 2 ? got.slice(0, 3) : [whole.type === 'answer' ? whole : got[0] || whole];
  }
  function loo(q, id) { // 整理題庫用：拿掉這一句自己，再看像誰
    const fq = feats(q), me = ID[id]; const keep = [], pi = []; P.forEach((p, i) => { if (p.e === me && p.q === q) { keep.push([p, p.F]); pi.push(i); p.off = 1; } });
    const sv = UN[me]; UN[me] = new Map(); P.forEach(p => { if (p.e === me && !p.off) for (const [f, w] of p.F) if ((UN[me].get(f) || 0) < w) UN[me].set(f, w); });
    const R = score(fq); UN[me] = sv; keep.forEach(([p]) => { p.off = 0; }); if (!R.length) return null; const own = R.find(r => r.i === me); return { top: R[0].id, s: R[0].s, own: own?.s || 0 };
  }
  // ── 即時搜尋：打一個字就要有東西 ──
  function search(raw) {
    warm(1e9);
    const s = norm(raw), nb = s.replace(/ /g, ''); if (!nb) return []; const R = new Map(), add = (i, v) => { if ((R.get(i) || 0) < v) R.set(i, v); };
    const sc = score(feats(s, true)); const top = sc[0]?.s || 0; for (const r of sc.slice(0, 40)) if (r.s >= Math.max(.2, top * .5)) add(r.i, r.s);
    const q2 = nb.replace(/(怎麼|如何|什麼|是什麼|嗎|呢|的)/g, ''); if (q2.length >= 2) for (const [i, v] of R) { const e = E[i], t = e.nt ||= norm(e.t).replace(/ /g, ''); if (t.includes(q2)) R.set(i, v + .35 * Math.min(1, q2.length * 2 / t.length)); } // 標題裡就有這幾個字的排前面
    if (nb.length <= 6) E.forEach((e, i) => { const t = e.nt ||= norm(e.t).replace(/ /g, ''); const at = t.indexOf(nb); if (at >= 0) add(i, .55 + (at === 0 ? .12 : 0) + Math.min(.2, nb.length / t.length * .2)); else if (nb.length >= 2 && (e.np ||= (BR.pre ? e.p || [] : (e.p || []).map(norm)).concat((e.k || []).map(norm)).join('|').replace(/ /g, '')).includes(nb)) add(i, .42); });
    return [...R].map(([i, v]) => ({ id: E[i].id, s: v - (E[i].talk ? .3 : 0) - (E[i].amb ? .1 : 0) })).sort((a, b) => b.s - a.s).slice(0, 24);
  }
  if (!opt.lazy) warm(1e9);
  return { opt: O, th: BR.th, warm, cn, get ready() { return ready; }, ask, askAll, search, inds, loo, norm, numbers, feats, score, entry, get size() { return { ent: E.length, phr: P.length, feat: POST.size }; }, phraseOf: r => P[r.p]?.q };
}

var LOGO = "<path fill=\"#fff\" d=\"M534 16L503 8L476 8L461 11L434 22L93 221L78 232L64 246L57 255L45 277L38 301L36 332L36 663L41 693L53 719L74 745L93 759L180 812L190 812L196 809L202 802L207 788L207 557L211 532L216 515L232 481L251 454L272 431L326 378L361 353L394 337L432 326L468 322L501 324L524 329L545 337L564 347L582 360L619 397L634 405L647 408L668 407L690 398L703 388L711 379L722 359L727 335L727 187L724 163L715 140L701 120L687 107L584 44Z\"/><path fill=\"#a9d6ff\" d=\"M800 168L789 168L782 172L774 185L772 196L773 399L770 428L762 458L746 494L729 521L680 576L652 602L625 622L590 641L556 652L518 657L481 655L459 650L433 640L410 627L398 618L371 590L362 583L351 577L338 573L312 574L291 583L277 594L269 603L259 621L253 644L253 796L257 816L266 838L278 855L298 873L444 961L460 967L480 971L512 969L536 961L885 760L903 747L912 738L925 721L934 704L940 686L943 663L943 317L941 299L936 281L928 264L919 250L905 234L887 220Z\"/>";
var TITLES = {"path-start":"我是新手，要從哪裡開始？","ox-free":"OX 要錢嗎？","path-money":"最少要準備多少錢？","ex-which":"交易所要選哪一家？","ox-legit":"OX 會不會是詐騙？","ex-signup":"交易所怎麼註冊？","kyc-how":"身分認證怎麼做？","kyc-doc":"身分認證要準備什麼證件？","sec-how":"驗證器怎麼裝？","ex-otp":"收不到驗證碼","buyu-how":"怎麼用台幣買 U？","send-how":"怎麼把 U 轉到 BingX 或 Bitget？","send-net":"網路要選哪一個？","send-late":"U 轉了，怎麼還沒到？","twd-late":"台幣轉了，怎麼還沒到？","mem-how":"怎麼加入 OX 會員？","mem-100u-mine":"那 100U 是付給你們嗎？","mem-have":"我已經有 BingX 帳號了怎麼辦？","mem-wait":"送出 UID 之後要等多久？","mem-dc":"怎麼連 Discord？看不到會員頻道","fut-how":"合約怎麼開單？","fut-lev":"槓桿要開幾倍？","tpsl-how":"止盈止損怎麼設？","size-how":"一單要開多大？","liq-what":"爆倉、強平是什麼？","cash-how":"賺到的錢怎麼領回銀行？","cash-time":"出金多久到銀行？","scam-fee":"說要先繳錢才能出金","frozen":"銀行帳戶被凍結、變成警示帳戶","tax":"賺錢要繳稅嗎？","learn-start":"學交易要從什麼開始學？","learn-kline":"K 線怎麼看？","learn-sr":"支撐壓力怎麼畫？","learn-123":"什麼時候可以進場？","learn-dual":"雙極交易法是什麼？","uc-what":"U 卡是什麼？","uc-free":"U 卡開卡要錢嗎？","uc-ye":"U 卡年底回饋：多拿 10% 是什麼？","uc-apply":"U 卡怎麼申請？","uc-pay":"U 卡怎麼刷？","uc-back":"U 卡裡的錢可以領回來嗎？","ox-app":"有沒有 App 可以下載？","f49":"怎麼加指標？","f83":"怎麼建立快訊？","f22":"怎麼換商品？","f150":"OX AI 是什麼？能做什麼？"}, UNTIL = {"uc-ye":"2027-01-05T23:59:00+08:00"};
/* 問 OX 的介面：搜尋、可以拖的小球、問答視窗。引擎（create）編譯時接在前面。
   設定放 window.OXQ：{ brain: 題庫網址, img: { card, vid, art }, embed: 影片能不能直接在頁面播, log: 記錄函式, note: 視窗最下面那行字 }；TITLES＝開場那幾題的標題，題庫還沒下載也能先畫出來
   頁面上任何東西加 data-oxq="find"（打開搜尋）或 data-oxq="ask"（打開問答）就會動 */
(function () {
  'use strict';
  var CFG = window.OXQ || {}, D = document, ROOT = D.documentElement;
  var EXN = { bingx: 'BingX', bitget: 'Bitget', max: 'MAX', bitopro: '幣託' }, EXO = ['bingx', 'bitget', 'max', 'bitopro'];
  var START = [
    ['剛開始', ['path-start', 'ox-free', 'path-money', 'ex-which', 'ox-legit']], ['開戶認證', ['ex-signup', 'kyc-how', 'kyc-doc', 'sec-how', 'ex-otp']],
    ['買 U 轉 U', ['buyu-how', 'send-how', 'send-net', 'send-late', 'twd-late']], ['OX 會員', ['mem-how', 'mem-100u-mine', 'mem-have', 'mem-wait', 'mem-dc']],
    ['合約', ['fut-how', 'fut-lev', 'tpsl-how', 'size-how', 'liq-what']], ['出金', ['cash-how', 'cash-time', 'scam-fee', 'frozen', 'tax']],
    ['學看圖', ['learn-start', 'learn-kline', 'learn-sr', 'learn-123', 'learn-dual']], ['U 卡', ['uc-what', 'uc-free', 'uc-ye', 'uc-apply', 'uc-pay', 'uc-back']], ['OX 圖表', ['ox-app', 'f49', 'f83', 'f22', 'f150']],
  ];
  var HOT = ['path-start', 'ex-which', 'send-how', 'send-net', 'mem-how', 'mem-100u-mine', 'tpsl-how', 'cash-how'];
  var PAGES = [
    ['OX 圖表', 'app', '看盤 圖表 看圖 app 打開ox 登入'], ['會員頁', 'member', '會員 加入會員 uid 綁定 會員區'], ['交易所新手教學', 'guide', '教學 新手 開戶 圖卡 影片 kyc 入金 出金 轉u'], ['交易名詞', 'terms', '名詞 字典 術語 意思 單字'],
    ['免費教材', 'gift', '免費 教材 講義 福利 pdf 領'], ['交易闖關', 'quest', '闖關 題目 考試 練習 測驗'], ['全倉怎麼控風險', 'risk', '風控 全倉 風險 倉位'], ['U 卡教學', 'uc', 'u卡 刷卡 卡片 開卡 卡面 回饋'], ['LINE 官方', 'line', 'line 客服 真人 聯絡 官方'], ['LINE 社群', 'oc', '社群 群組 line 聊天'], ['Discord', 'dc', 'discord dc 直播 群組'], ['YouTube', 'yt', 'youtube yt 影片 頻道'],
  ];
  var IMG = CFG.img || {
    card: function (s, n, big) { return 'url(/guide/img/' + s + '-' + (n < 10 ? '0' : '') + n + (big ? '' : '-s') + '.webp' + (BR.iv && BR.iv[s] || '') + ') 0 0/100% 100%'; },
    vid: function (v) { return v === 'newbie1' ? 'url(/about/img/newbie.webp) 50%/cover' : v === 'newbie2' ? 'url(/ask/newbie2.webp) 50%/cover' : 'url(/guide/img/v-' + v + '.webp) 0 0/100% 100%'; },
    art: function (id) { return 'url(' + (id.charAt(0) === '/' ? id : '/terms/art/' + id + '.webp') + ') 50%/contain'; },
  };
  var P = { logo: '<svg viewBox="0 0 980 980" aria-hidden="true"><use href="#oxq-logo"/></svg>', find: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13ZM15.4 15.4 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 4 12 12M16 4 4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>', go: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.2 10.8 8 6 12.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>', out: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 4.5h6v6M11.5 4.5l-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' };

  // ── 小工具 ──
  function h(tag, at) { // h('p.名字', { 屬性 }, 子…)；字一律當純文字放進去
    var s = tag.split('.'), el = D.createElement(s[0]); if (s[1]) el.className = s.slice(1).join(' ');
    for (var k in at || {}) { var v = at[k]; if (v == null || v === false) continue; if (k === 'on') for (var e in v) el.addEventListener(e, v[e]); else if (k === 'svg') el.insertAdjacentHTML('beforeend', v); else if (k === 'style') el.style.cssText = v; else el.setAttribute(k, v === true ? '' : v); }
    for (var i = 2; i < arguments.length; i++) put(el, arguments[i]); return el;
  }
  function put(el, c) { if (c == null || c === false) return; if (Array.isArray(c)) c.forEach(function (x) { put(el, x); }); else el.append(c); }
  function mem(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('oxq-' + k)); localStorage.setItem('oxq-' + k, JSON.stringify(v)); } catch (e) { return null; } }
  function ses(k, v) { try { if (v === undefined) return JSON.parse(sessionStorage.getItem('oxq-' + k)); sessionStorage.setItem('oxq-' + k, JSON.stringify(v)); } catch (e) { return null; } }
  function paras(t) { return String(t || '').split('\n').filter(Boolean).map(function (x) { return h('p', null, x); }); }
  function first(t) { return String(t || '').split('\n')[0]; }
  function secs(s) { return s >= 60 ? Math.floor(s / 60) + ' 分 ' + (s % 60 ? s % 60 + ' 秒' : '') : s + ' 秒'; }
  function phone() { return window.innerWidth < 760; }
  var fmt = function (n) { return (Math.abs(n) >= 100 ? Math.round(n) : Math.abs(n) >= 10 ? +n.toFixed(1) : +n.toFixed(2)).toLocaleString('en-US'); };

  // ── 題庫：有人要用才開始準備 ──
  var X = null, BR = null, wait = [], soon = [], fail = 0, state = 0; // soon：題庫下載好就能做的（看清單、點題目）；wait：要等比對表準備好的（打字問、搜尋）
  function got(cb) { if (X) return cb(X); soon.push(cb); load(1); }
  function need(cb) { if (X && X.ready) return cb && cb(X); if (cb) wait.push(cb); load(1); }
  function load(build) {
    if (state === 0) { state = 1; fail = 0; (CFG.brainData ? Promise.resolve(CFG.brainData) : fetch(CFG.brain || '/ask/brain.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })).then(function (b) { BR = b; X = create(b, { lazy: true }); state = 2; soon.splice(0).forEach(function (f) { f(X); }); if (wait.length || build) tick(); }).catch(function () { state = 0; fail = 1; soon.splice(0).concat(wait.splice(0)).forEach(function (f) { f(null); }); }); } else if (state === 2) tick();
  }
  var mc = window.MessageChannel ? new MessageChannel() : null, busy = 0; if (mc) mc.port1.onmessage = function () { busy = 0; tick(); };
  function tick() { if (state === 3 || !X || busy) return; if (X.warm(wait.length ? 26 : 12)) { state = 3; wait.splice(0).forEach(function (f) { f(X); }); } else { busy = 1; if (mc && wait.length) mc.port2.postMessage(0); else setTimeout(function () { busy = 0; tick(); }, 0); } }
  function E(id) { return X.entry(id); }
  function nm(id) { var e = X && E(id); return e ? e.t : TITLES[id]; }
  function gone(id) { var e = X && E(id), u = e ? e.until : UNTIL[id]; return !!u && Date.now() > Date.parse(u); } // 活動過期了：不再推薦，直接問到才說已經結束

  // ── 狀態 ──
  var S = Object.assign({ turns: [], last: null, ex: null, offer: null }, ses('s') || {});
  function save() { ses('s', { turns: S.turns.slice(-12), last: S.last, ex: S.ex, offer: S.offer }); }
  function rec(o) { try { return CFG.log ? CFG.log(o) : null; } catch (e) { return null; } }

  // ── 畫面骨架 ──
  var wrap = h('div.oxq'); wrap.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="oxq-logo" viewBox="0 0 980 980">' + LOGO + '</symbol></svg>');
  var mask = h('div.oxq-mask', { on: { click: closeAll } });
  var log = h('div.oxq-log', { role: 'log', 'aria-live': 'polite', tabindex: '-1' }), sug = h('div.oxq-sug', { hidden: true });
  var ta = h('textarea', { id: 'oxq-q', rows: 1, placeholder: '例如：U 轉過去怎麼還沒到', 'aria-label': '打你的問題', enterkeyhint: 'send', autocomplete: 'off', maxlength: 300 });
  var form = h('form.oxq-in', { on: { submit: function (e) { e.preventDefault(); go(ta.value); } } }, ta, h('button.oxq-send', { type: 'submit' }, '送出'));
  var ask = h('section.oxq-win.oxq-ask', { role: 'dialog', 'aria-label': '問 OX', 'aria-hidden': 'true' }, h('div.oxq-box', null,
    h('div.oxq-hd', { svg: P.logo }, h('div', null, h('strong', null, '問 OX'), h('small', null, '自動回答，答不出來就轉真人')), h('button.oxq-new', { type: 'button', on: { click: reset } }, '重新問'), h('button.oxq-x', { type: 'button', 'aria-label': '關閉', svg: P.x, on: { click: closeAll } })),
    log, h('div.oxq-ft', null, sug, form, CFG.note && h('p.oxq-note', null, CFG.note))));
  var fi = h('input', { id: 'oxq-f', type: 'search', placeholder: '關鍵字或一句話', 'aria-label': '搜尋', enterkeyhint: 'search', autocomplete: 'off', maxlength: 120, role: 'combobox', 'aria-expanded': 'true', 'aria-controls': 'oxq-out' });
  var out = h('div.oxq-out', { id: 'oxq-out' });
  var find = h('section.oxq-win.oxq-find', { role: 'dialog', 'aria-label': '搜尋 OX', 'aria-hidden': 'true' }, h('div.oxq-box', null,
    h('div.oxq-sb', null, h('div.oxq-fld', { svg: P.find }, fi, h('button.oxq-go', { type: 'button', svg: P.logo, on: { click: function () { direct(fi.value); } } }, '問 OX')), h('button.oxq-x', { type: 'button', 'aria-label': '關閉搜尋', svg: P.x, on: { click: closeAll } })), out));
  var ball = h('button.oxq-ball', { type: 'button', 'aria-label': '問問題，可以拖到別的位置' }, h('i', { svg: P.logo }), h('b', null, '問問題'));
  wrap.append(mask, ask, find); if (CFG.ball !== false) wrap.append(ball);

  // ── 開關 ──
  var back = null, openWin = null;
  function show(win) {
    if (openWin === win) return; if (openWin) hide(openWin, true); else back = D.activeElement; openWin = win; win.classList.add('on'); win.setAttribute('aria-hidden', 'false'); mask.classList.add('on'); mask.classList.toggle('ask', win === ask); ROOT.classList.add('oxq-on'); if (phone()) ROOT.style.overflow = 'hidden'; fit();
  }
  function hide(win) { win.classList.remove('on'); win.setAttribute('aria-hidden', 'true'); if (openWin === win) openWin = null; }
  function closeAll() { if (!openWin) return; hide(openWin); mask.classList.remove('on'); ROOT.classList.remove('oxq-on', 'oxq-kb'); ROOT.style.overflow = ''; if (back && back.focus) back.focus({ preventScroll: true }); back = null; }
  function openAsk(focus) {
    ask.classList.toggle('l', pos.side === 'l'); show(ask); if (!ball.classList.contains('seen')) { ball.classList.add('seen'); mem('seen', 1); }
    if (!log.firstChild) draw(); got(function (x) { if (!x) return dead(); if (log.querySelector('.oxq-load')) draw(); load(1); }); if (focus || !phone()) ta.focus({ preventScroll: true }); else log.focus({ preventScroll: true });
  }
  function openFind(text) { show(find); if (text != null) fi.value = text; fi.focus({ preventScroll: true }); fi.select(); paint(); need(paint); }
  var vv = window.visualViewport;
  function fit() { if (!openWin) return; var hh = vv ? vv.height : window.innerHeight; ROOT.style.setProperty('--q-h', phone() ? hh + 'px' : ''); ROOT.style.setProperty('--q-t', phone() ? (vv ? vv.offsetTop : 0) + 'px' : ''); if (!phone()) { ROOT.style.removeProperty('--q-h'); ROOT.style.removeProperty('--q-t'); } ROOT.classList.toggle('oxq-kb', phone() && window.innerHeight - hh > 140); }
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  window.addEventListener('resize', function () { fit(); place(); });
  D.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (big) closeBig(); else if (openWin) closeAll(); return; }
    if (e.key === 'Tab' && (big || openWin === find || (openWin && phone()))) { var f = [].filter.call((big || openWin).querySelectorAll('button,a[href],input,textarea'), function (x) { return x.offsetParent && !x.disabled; }), a = D.activeElement; if (f.length && (e.shiftKey ? a === f[0] || !(big || openWin).contains(a) : a === f[f.length - 1])) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
    if (big && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); big.step(e.key === 'ArrowRight' ? 1 : -1); }
  });
  D.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('[data-oxq]'); if (!t || wrap.contains(t)) return; e.preventDefault(); var g = e.target.closest('[data-oxq="ask"]'); if (g) openAsk(1); else openFind(); });

  // ── 小球：拖得動、放手靠邊、記得位置 ──
  var pos = Object.assign({ side: 'r', y: 1 }, mem('ball') || {}), drag = null, probe = h('div', { style: 'position:fixed;visibility:hidden;padding-bottom:env(safe-area-inset-bottom)' }); wrap.append(probe); if (mem('seen')) ball.classList.add('seen');
  // 首頁最上面已經有搜尋框，小球先不出現；搜尋框滑出畫面，小球才彈出來，滑回去就收起來。沒有搜尋框的頁面一打開就在
  // 「問問題」那塊字只在第一次彈出來的時候給看 3 秒，之後只留小球
  (function () {
    var bar = D.querySelector('.hero .oxq-bar'), up = false, said = mem('seen'), q = 0;
    function want() { if (!bar) return true; return bar.offsetParent !== null ? bar.getBoundingClientRect().bottom < 56 : window.scrollY > 160; }
    function pop() { q = 0; var v = want(); if (v === up) return; up = v; ball.classList.toggle('up', v); ball.tabIndex = v ? 0 : -1; if (v && !said) { said = 1; ball.classList.add('say'); setTimeout(function () { ball.classList.remove('say'); }, 3400); } }
    function later() { if (!q) q = requestAnimationFrame(pop); }
    window.addEventListener('scroll', later, { passive: true }); window.addEventListener('resize', later);
    if (window.MutationObserver) new MutationObserver(function () { setTimeout(later, 80); }).observe(ROOT, { attributes: true, attributeFilter: ['data-mode'] });
    ball.tabIndex = -1; setTimeout(pop, bar ? 0 : 600);
  })();
  function area() { var w = ROOT.clientWidth, sb = parseFloat(getComputedStyle(probe).paddingBottom) || 0; return { l: 12, r: w - 56, t: 74, b: Math.max(80, window.innerHeight - 64 - sb) }; }
  function at(x, y) { ball.style.transform = 'translate3d(' + Math.round(x) + 'px,' + Math.round(y) + 'px,0)'; ball._x = x; ball._y = y; }
  function place() { var a = area(); ball.classList.toggle('l', pos.side === 'l'); at(pos.side === 'l' ? a.l : a.r, a.t + (a.b - a.t) * Math.min(1, Math.max(0, pos.y))); }
  ball.addEventListener('pointerdown', function (e) { if (e.button) return; load(1); drag = { id: e.pointerId, x: e.clientX, y: e.clientY, bx: ball._x, by: ball._y, mv: 0 }; ball.classList.remove('snap'); try { ball.setPointerCapture(e.pointerId); } catch (x) {} });
  ball.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.mv && Math.hypot(dx, dy) < 7) return; drag.mv = 1; ball.classList.add('mv'); var a = area(); at(Math.min(a.r + 8, Math.max(a.l - 8, drag.bx + dx)), Math.min(a.b, Math.max(a.t, drag.by + dy))); });
  function drop() { if (!drag) return; var d = drag; drag = null; ball.classList.remove('mv'); if (!d.mv) return; var a = area(); pos = { side: ball._x + 22 < ROOT.clientWidth / 2 ? 'l' : 'r', y: (ball._y - a.t) / Math.max(1, a.b - a.t) }; mem('ball', pos); ball.classList.add('snap'); place(); ball._dr = Date.now(); }
  ball.addEventListener('pointerup', drop); ball.addEventListener('pointercancel', drop);
  ball.addEventListener('click', function () { if (Date.now() - (ball._dr || 0) < 350) return; openAsk(); });

  // ── 開場 ──
  var cat = 0;
  function draw() { log.textContent = ''; if (!X && S.turns.length) { log.append(h('p.oxq-load', null, '準備中…')); return; } if (S.turns.length) { S.turns.forEach(function (t) { log.append(turn(t)); }); log.scrollTop = log.scrollHeight; } else log.append(hello()); }
  function hello() {
    var list = h('div.oxq-qs'), tabs = h('div.oxq-cats', { role: 'tablist', 'aria-label': '問題分類' });
    function pick(i, b) { cat = i; [].forEach.call(tabs.children, function (x, k) { x.setAttribute('aria-selected', k === i ? 'true' : 'false'); }); list.textContent = ''; START[i][1].forEach(function (id) { if (nm(id) && !gone(id)) list.append(row(id)); }); if (b) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }
    START.forEach(function (c, i) { tabs.append(h('button', { type: 'button', role: 'tab', on: { click: function () { pick(i, this); } } }, c[0])); }); pick(cat);
    return h('div', null, h('p.oxq-hi', null, '想問什麼，直接打'), h('p', null, '打錯字也看得懂。也可以先點下面的：'), tabs, list);
  }
  function row(id, sub, ex, mk) { var t = nm(id); return h('button.oxq-row', { type: 'button', on: { click: function () { tap(id, ex); } } }, h('span', null, mk ? hl(t, mk) : t, sub && h('small', null, sub)), h('i', { svg: P.go })); }
  function hl(t, q) { // 標出打的字
    var n = q.replace(/\s/g, ''); for (var l = Math.min(n.length, 8); l >= 2; l--) for (var i = 0; i + l <= n.length; i++) { var s = n.substr(i, l), a = t.toLowerCase().indexOf(s.toLowerCase()); if (a >= 0) return [t.slice(0, a), h('mark', null, t.substr(a, l)), t.slice(a + l)]; } return t;
  }
  function dead() { log.textContent = ''; log.append(h('div.oxq-a', null, h('h3', null, '現在連不上'), h('div.oxq-tx', null, h('p', null, '等一下再試，或直接到 LINE 問真人。')), h('div.oxq-btns', null, lineBtn('')))); }
  function reset() { S = { turns: [], last: null, ex: S.ex, offer: null }; save(); draw(); log.scrollTop = 0; }

  // ── 問 ──
  function go(text, keep) { text = String(text || '').trim(); if (!text) { ta.focus(); return; } ta.value = ''; size(); hint(''); if (phone()) ta.blur(); var w = null; if (X && !X.ready || !X) { if (!S.turns.length) log.textContent = ''; w = h('div.oxq-turn', null, h('div.oxq-me', null, text), h('p.oxq-load', null, '找答案中…')); log.append(w); log.scrollTop = log.scrollHeight; } need(function (x) { if (w) w.remove(); if (!x) return dead(); var rs = x.askAll(text, { last: S.last, ex: S.ex, offer: S.offer }); if (keep && !rs.some(function (r) { return r.type === 'private' || r.type === 'safe'; })) remember(text); add({ q: text, rs: rs, how: 'type' }); }); }
  function tap(id, ex, label) { if (openWin !== ask) openAsk(); got(function (x) { if (!x) return dead(); var e = E(id); add({ q: label || e.t, rs: [{ type: 'answer', id: id, ex: ex || S.ex, conf: 1, alts: [] }], how: 'tap' }); }); }
  function direct(text) { text = String(text || '').trim(); openAsk(!text && !phone()); if (text) go(text, 1); }
  function add(t) {
    var r = t.rs[0], a = t.rs.filter(function (z) { return z.type === 'answer'; }); if (a.length) { S.last = a[a.length - 1].id; if (r.exNew) S.ex = r.exNew; }
    S.offer = r.type === 'maybe' ? r.ids[0] : null; if (r.type === 'private' || (r.type === 'safe' && r.id === 'secret')) t.q = '（這句沒有留下來）';
    if (!S.turns.length) log.textContent = ''; S.turns.push(t); if (!t.rs.some(function (z) { return z.nolog; })) t.lid = rec({ q: t.q, how: t.how, type: r.type, id: a.map(function (z) { return z.id; }).join(',') || (r.ids || []).join(','), ex: S.ex, conf: +(r.conf || 0).toFixed(2) }); save();
    var el = turn(t); log.append(el); log.scrollTo({ top: Math.max(0, el.offsetTop - 12), behavior: S.turns.length > 1 ? 'smooth' : 'auto' });
  }
  function turn(t) {
    var el = h('div.oxq-turn', null, h('div.oxq-me', null, t.q)), r = t.rs[0], fx = (r.fix || []).filter(function (f) { return f[0].length > 1; })[0]; if (fx && t.how === 'type') el.append(h('p.oxq-fix', null, '「' + fx[0] + '」我當成「' + fx[1] + '」'));
    if (t.rs.length > 1) el.append(h('p.oxq-fix', { style: 'text-align:left' }, '你問了 ' + t.rs.length + ' 件事，一件一件來：'));
    t.rs.forEach(function (r, i) { el.append(card(r, t, i === t.rs.length - 1)); }); return el;
  }

  // ── 一張答案 ──
  function card(r, t, lastOne) {
    if (r.type === 'safe') return safe(r); if (r.type === 'url') return site(r); if (r.type === 'private') return h('div.oxq-a', null, h('h3', null, '這看起來是你的' + r.what), h('div.oxq-tx', null, paras('不要貼在這裡，我沒有記下來。\n要問問題，用文字說卡在哪一步就好。')), h('div', { style: 'height:12px' }));
    if (r.type !== 'answer') return maybe(r, t);
    var e = E(r.id), box = h('div.oxq-a'), over = gone(r.id); if (e.talk && !e.pick) { box.append(r.lead ? h('p.oxq-lead', { style: 'margin-top:0' }, h('span', null, r.lead)) : '', h('div.oxq-tx', { style: 'margin:0' }, paras(e.a)), btns(e.btn), h('div', { style: 'height:10px' })); var nx0 = next(e.next, r); return nx0 ? h('div', null, box, nx0) : box; }
    box.append(h('span.oxq-tag', null, e.amb && !e.talk ? '再問清楚一點' : e.c), h('h3', null, e.t)); if (r.lead) box.append(h('p.oxq-lead', null, h('span', null, r.lead)));
    if (over) { box.append(h('div.oxq-tx', null, paras(e.after)), okRow(r, t)); return box; }
    var exs = e.ex ? EXO.filter(function (x) { return e.ex[x]; }) : [], cur = exs.length ? (e.ex[r.ex] ? r.ex : e.ex[S.ex] ? S.ex : exs[0]) : null, body = h('div'), nxt = h('div');
    if (exs.length > 1) { var tb = h('div.oxq-exs', { role: 'tablist', 'aria-label': '選交易所' }); exs.forEach(function (x) { tb.append(h('button', { type: 'button', role: 'tab', 'aria-selected': x === cur ? 'true' : 'false', on: { click: function () { [].forEach.call(tb.children, function (b) { b.setAttribute('aria-selected', b === this ? 'true' : 'false'); }, this); S.ex = r.ex = x; save(); fill(x); } } }, EXN[x])); }); box.append(tb); }
    box.append(body, okRow(r, t)); fill(cur); return h('div', null, box, nxt);
    function fill(x) {
      var o = (x && e.ex[x]) || {}, g = function (k) { return o[k] !== undefined ? o[k] : e[k]; }, st = g('st'), vids = (g('vid') || []).slice(), cs = pickCard(e, x), a = g('a'); body.textContent = ''; nxt.textContent = '';
      if (e.art) body.append(h('i.oxq-art' + (e.art.charAt(0) === '/' ? '.w' : ''), { role: 'img', 'aria-label': e.t, style: 'background:' + IMG.art(e.art) + ' no-repeat' }));
      if (a) body.append(h('div.oxq-tx', null, paras(a))); if (e.full) body.append(full(e.full)); if (e.calc === 'size') body.append(calc(t.q));
      if (st && st.length) body.append(h('ol.oxq-st', null, st.map(function (s) { return h('li', null, s); }))); if (g('tail')) body.append(h('div.oxq-tx', null, paras(g('tail')).map(function (p) { p.style.fontWeight = 400; return p; })));
      if (e.pick) body.append(h('div.oxq-pick', null, e.pick.filter(function (p) { return !gone(p[1].split('#')[0]); }).map(function (p) { var q = p[1].split('#'); return h('button.oxq-row', { type: 'button', on: { click: function () { tap(q[0], q[1], p[0]); } } }, h('span', null, p[0]), h('i', { svg: P.go })); })));
      if (cs && BR.V[cs[0]] && vids.indexOf(cs[0]) < 0) vids.push(cs[0]); vids.slice(0, 2).forEach(function (v) { body.append(video(v)); }); if (cs) body.append(strip(cs[0], cs[1])); body.append(btns(g('btn')));
      if (e.term && !e.kind) body.append(h('p.oxq-more', null, h('a', { href: BR.U.terms + '#' + e.term, target: '_blank', rel: 'noopener' }, '看名詞圖解')));
      var n = lastOne && next(g('next'), r); if (n) nxt.append(n);
    }
  }
  function pickCard(e, x) { var m = e.card; if (!m) return null; var ks = Object.keys(m), k = ks.filter(function (s) { return x && s.slice(-x.length) === x; })[0] || (x && ks.length > 1 && ks.some(function (s) { return /-(bingx|bitget|max|bitopro)$/.test(s); }) ? null : ks[0]); if (!k) return null; var n = m[k]; if (typeof n === 'object') n = n[x] || 1; return [k, n]; }
  function full(s) { var b = h('button.oxq-row', { type: 'button', style: 'padding:6px 0;min-height:40px;color:var(--q-blue)', on: { click: function () { b.replaceWith(h('div.oxq-tx', { style: 'padding-top:8px;border-top:1px solid #edf1f7' }, paras(s).map(function (p) { p.style.fontWeight = 400; return p; }))); } } }, h('span', null, '看完整說明')); return b; }
  function cover(v) { var w = /^newbie/.test(v), st = 'display:block;width:100%;aspect-ratio:' + (w ? '16/9' : '9/16;margin-top:-22%') + ';background:' + IMG.vid(v) + ' no-repeat'; return h('span.oxq-cov' + (w ? '.w' : ''), null, h('i', { style: st })); }
  function video(v) { var i = BR.V[v]; return h('a.oxq-vid', { href: 'https://youtu.be/' + i[0], target: '_blank', rel: 'noopener', 'data-yt': i[0], on: { click: play } }, cover(v), h('span', null, h('b', null, i[1]), h('small', null, i[2] ? '看影片，' + secs(i[2]) : '看影片'))); }
  function play(e) { if (!CFG.embed) return; e.preventDefault(); var a = this, id = a.getAttribute('data-yt'), f = h('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0', title: a.textContent, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', allowfullscreen: true, referrerpolicy: 'strict-origin-when-cross-origin', style: 'display:block;width:100%;border:0;border-radius:14px;margin-top:14px;aspect-ratio:' + (a.querySelector('.w') ? '16/9' : '9/16') }); a.replaceWith(f); }
  function strip(set, n) {
    var c = BR.cards[set], s = h('div.oxq-strip'); c.forEach(function (tx, i) { s.append(h('button.oxq-card' + (n > 1 && i === n - 1 ? '.hit' : ''), { type: 'button', 'aria-label': '放大：' + tx, style: 'background:' + IMG.card(set, i + 1, 0) + ' no-repeat', on: { click: function () { openBig(set, i, this); } } })); });
    if (n > 1) requestAnimationFrame(function () { var k = s.children[n - 1]; if (k) s.scrollLeft = k.offsetLeft - 16; });
    return h('div', null, h('p.oxq-cap', null, h('b', null, n > 1 ? (/^第 \d+ 步/.test(c[n - 1]) ? '看' : '看這張：') + c[n - 1] : '照著圖卡做'), h('span', { style: 'flex:none' }, '共 ' + c.length + ' 張')), s);
  }
  function btns(b, extra) { if ((!b || !b.length) && !extra) return ''; return h('div.oxq-btns', null, (b || []).map(function (x, i) { return x[1] === BR.U.line ? lineBtn('') : h('a.oxq-btn' + (i ? '.b' : ''), { href: x[1], target: '_blank', rel: 'noopener', svg: P.out }, x[0]); }), extra); }
  function lineBtn(q) { // 到 LINE 問真人，問題先幫他打好
    var u = BR && BR.U.line || 'https://lin.ee/pSdJA49'; if (q) u = 'https://line.me/R/oaMessage/%40963zmrfw/?' + encodeURIComponent('我想問：' + q + (S.ex ? '\n交易所：' + EXN[S.ex] : '') + '\n卡在哪一步：'); return h('a.oxq-btn.line', { href: u, target: '_blank', rel: 'noopener', svg: P.out }, '到 LINE 問真人');
  }
  function next(ids, r) { var seen = S.turns.slice(-5).map(function (t) { return t.rs[0].id; }), l = (ids || []).filter(function (n) { var i = n.split('#')[0]; return i !== r.id && E(i) && !gone(i); }); l.sort(function (a, b) { return (seen.indexOf(a) >= 0) - (seen.indexOf(b) >= 0); }); if (!l.length) return null; return h('div.oxq-nx', null, h('p', null, '接著可能會問'), l.slice(0, 3).map(function (n) { var i = n.split('#'); return h('button', { type: 'button', on: { click: function () { tap(i[0], i[1]); } } }, E(i[0]).t); })); }
  function okRow(r, t) {
    var bar = h('div.oxq-ok'), good = h('button', { type: 'button', on: { click: function () { rec({ lid: t.lid, ok: 1 }); bar.textContent = ''; bar.append(h('span', null, '好，還有問題再打。')); } } }, '有解決');
    var no = h('button', { type: 'button', on: { click: function () { rec({ lid: t.lid, ok: 0 }); var a = (r.alts || []).filter(function (i) { var e = E(i); return e && !e.talk && !e.amb && i !== r.id; }).slice(0, 4); if (!a.length && X.ready) a = X.search(E(r.id).t).map(function (s) { return s.id; }).filter(function (i) { return i !== r.id && !E(i).talk && !E(i).amb; }).slice(0, 3);
      bar.replaceWith(h('div', null, a.length ? [h('p.oxq-more', null, '那是不是要問：'), h('div.oxq-pick', null, a.map(function (i) { return row(i); }))] : null, h('p.oxq-more', null, (a.length ? '都不是，就' : '') + '直接問真人，問題我先幫你打好：'), h('div.oxq-btns', null, lineBtn(t.q)), h('div', { style: 'height:12px' }))); } } }, '不是這個');
    bar.append(good, no, h('button', { type: 'button', on: { click: function () { rec({ lid: t.lid, ok: 2 }); bar.replaceWith(h('div', null, h('div.oxq-btns', null, lineBtn(t.q)), h('p.oxq-fix', { style: 'text-align:center;margin:8px 0 12px' }, '打開 LINE 後，問題已經幫你打好，按送出就可以'))); } } }, '問真人')); return bar;
  }
  function maybe(r, t) {
    var l = (r.ids || []).slice(0, 4), m = r.type === 'maybe' && l.length, box = h('div.oxq-a', null, h('h3', { style: 'margin-top:0' }, m ? '你是不是要問這個？' : '這題我不會'));
    if (!m) box.append(h('div.oxq-tx', null, h('p', { style: 'font-weight:400' }, '我會的是開戶、買 U、轉 U、出金、合約、看圖、指標、OX 會員和 U 卡。換個說法再打一次，或直接問真人。')));
    if (l.length) box.append(m ? '' : h('p.oxq-more', null, '比較接近的有：'), h('div.oxq-pick', null, l.map(function (i) { return row(i, null, r.ex); })));
    box.append(h('p.oxq-more', null, m ? '都不是的話：' : ''), h('div.oxq-btns', { style: m ? 'margin-top:8px' : 'margin-top:4px' }, lineBtn(t.q)), h('div', { style: 'height:12px' })); return box;
  }
  function safe(r) { var s = BR.safe.filter(function (x) { return x.id === r.id; })[0], box = h('div.oxq-a', null, h('div.oxq-tx', { style: 'margin:0' }, paras(s.a))); if (s.tel) box.append(h('div.oxq-tel', null, s.tel.map(function (p) { return h('a', { href: 'tel:' + p[0] }, h('b', null, p[0]), p[1]); }))); if (s.tail) box.append(h('div.oxq-tx', null, h('p', { style: 'font-weight:400' }, s.tail))); box.append(h('div', { style: 'height:12px' })); var n = s.next && next(s.next, r); return n ? h('div', null, box, n) : box; }
  function site(r) {
    var u = r.url, k = u.ok ? 1 : u.half ? 2 : u.near ? 3 : 4, A = function (n) { return (/^[a-z0-9]/i.test(n || '') ? ' ' : '') + n; }, T = { 1: ['對，這是' + A(u.name), '網址沒有問題。進去之後，還是不要把驗證碼給任何人。'], 2: ['網站是對的，但這條不是 OX 給的', '這是 ' + (u.name || '').replace(/^OX 的 /, '') + ' 上別人的連結。要找 OX，用下面官方連結那一題裡的。'], 3: ['小心，這不是' + A(u.near), '只是長得很像。不要點、不要登入，也不要輸入密碼和驗證碼。'], 4: ['這個網址我不認識', 'OX 和那幾家交易所的官方名單裡沒有它。不確定就不要點，從自己手機上的 App 進去最安全。'] }[k];
    return h('div', null, h('div.oxq-a', null, h('h3', { class: k === 1 ? 'oxq-good' : k === 3 ? 'oxq-bad' : '', style: 'margin-top:0' }, T[0]), h('p.oxq-host', null, u.host), h('div.oxq-tx', null, h('p', { style: 'font-weight:400' }, T[1])), h('div', { style: 'height:12px' })), next(k === 1 ? ['ox-links', 'scam-cs', 'scam-code'] : ['ox-links', 'scam-hit', 'hack'], r));
  }
  function calc(q) { // 帳戶 × 願意賠 ÷ 止損距離
    var tx = X.norm(q), gp = function (re) { var m = re.exec(tx); return m ? +m[1] : 0; }, N = X.numbers(tx), a0 = (N.filter(function (n) { return /^(usdt|u|顆|刀|美金|美元)$/.test(n.u); })[0] || {}).n || 500, res = h('div.oxq-res', { 'aria-live': 'polite' }), u2 = N.filter(function (n) { return /^(usdt|u|顆|刀|美金|美元)$/.test(n.u); })[1], rk = gp(/(?:賠|虧|風險)[^\d%]{0,8}(\d+(?:\.\d+)?)\s*(?:%|趴)/) || (u2 && u2.n < a0 ? +(u2.n / a0 * 100).toFixed(2) : 1), sd = gp(/(?:止損|停損|距離|sl)[^\d%]{0,8}(\d+(?:\.\d+)?)\s*(?:%|趴)/) || 2, I = [['帳戶（U）', a0], ['最多賠（%）', rk], ['止損距離（%）', sd]].map(function (p, i) { return h('input', { id: 'oxq-c' + i, type: 'text', inputmode: 'decimal', value: p[1], 'aria-label': p[0], on: { input: run } }); });
    function run() { var v = I.map(function (x) { return parseFloat(x.value.replace(/,/g, '')); }); res.textContent = ''; if (!(v[0] > 0 && v[1] > 0 && v[2] > 0)) { res.append('三格都填數字，就會算給你。'); return; } var l = v[0] * v[1] / 100, z = l / (v[2] / 100); res.append('這一單最多賠 ' + fmt(l) + 'U（約 ' + fmt(l * BR.rate) + ' 台幣）', h('br'), '單子開 ', h('b', null, fmt(z) + 'U'), h('br'), '用 5 倍槓桿要放 ' + fmt(z / 5) + 'U，10 倍要放 ' + fmt(z / 10) + 'U'); if (v[1] > 5) res.append(h('br'), '一單賠 ' + fmt(v[1]) + '% 太多了，新手抓 0.5～1% 就好。'); }
    run(); return h('div.oxq-calc', null, ['帳戶（U）', '最多賠（%）', '止損距離（%）'].map(function (n, i) { return h('label', { for: 'oxq-c' + i }, n, I[i]); }), res);
  }

  // ── 打字：邊打邊跳最像的三題 ──
  function size() { ta.style.height = '48px'; ta.style.height = Math.min(128, Math.max(48, ta.scrollHeight + 3)) + 'px'; }
  function hint(v) { v = v.trim(); if (v.length < 2 || !X || !X.ready) { sug.hidden = true; return; } var l = X.search(v).filter(function (s) { var e = E(s.id); return s.s > .36 && !e.talk && !e.amb; }).slice(0, 3); var i1 = X.inds(v, 1)[0]; if (i1) l = [{ id: i1 }].concat(l).slice(0, 3); if (l.length < 3) X.inds(v).filter(function (i) { return i !== i1; }).slice(0, 3 - l.length).forEach(function (i) { l.push({ id: i }); }); sug.textContent = ''; l.forEach(function (s) { var b = row(s.id, null, null, v); b.addEventListener('click', function () { ta.value = ''; size(); hint(''); ta.blur(); }); sug.append(b); }); sug.hidden = !l.length; }
  ta.addEventListener('input', function () { size(); hint(ta.value); }); ta.addEventListener('focus', function () { load(1); });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); go(ta.value); } });

  // ── 搜尋 ──
  var sel = -1; function items() { return [].slice.call(out.querySelectorAll('button,a')); }
  function remember(t) { var l = (mem('rec') || []).filter(function (x) { return x !== t; }); l.unshift(t); mem('rec', l.slice(0, 5)); }
  function title(t) { return h('p.oxq-g', null, t); }
  function paint() {
    var q = fi.value.trim(); sel = -1; out.textContent = '';
    if (!q) { var rc = mem('rec') || []; if (rc.length) out.append(title('最近搜過'), h('div.oxq-chips', null, rc.map(function (t) { return h('button', { type: 'button', on: { click: function () { fi.value = t; paint(); fi.focus(); } } }, t); }))); out.append(title('大家常問'), h('div.oxq-list', null, HOT.map(function (id) { return row(id); }))); return; }
    if (!X || !X.ready) { out.append(title(fail ? '現在連不上，等一下再試' : '準備中…')); return; }
    var L = X.search(q), r = X.ask(q, {}), top = L[0] ? L[0].s : 0, used = {}, vs = [], own = [], faq = [], tm = [];
    if (r.type === 'answer') { var e = E(r.id), v = e.ex && (e.ex[r.ex] || e.ex[EXO.filter(function (x) { return e.ex[x]; })[0]]) || {}, tx = gone(r.id) ? e.after : (e.kind === 'ind' ? (r.lead || '') + first(e.a) : r.lead) || first(v.a || e.a) || (v.st || e.st || []).slice(0, 2).join('，'); used[r.id] = 1; out.append(h('button.oxq-top', { type: 'button', on: { click: function () { direct(q); } } }, h('span.oxq-tag', null, '直接回答'), h('b', null, e.talk ? first(e.a) : e.t), !e.talk && h('p', null, tx), h('em', null, '看完整回答'))); }
    if (r.type === 'safe' || r.type === 'url' || r.type === 'private') { out.append(h('button.oxq-top', { type: 'button', on: { click: function () { direct(q); } } }, h('b', null, r.type === 'url' ? '對這個網址是不是真的' : r.type === 'safe' && r.id === 'crisis' ? '先停一下，這裡有人可以說說話' : '這種資料不要打在這裡'), h('em', null, '打開看'))); return; }
    L.forEach(function (s) { var e = E(s.id); if (!used[s.id] && !e.talk && !e.amb && !gone(s.id) && s.s >= top * .45) (e.kind === 'faq' ? faq : e.kind === 'term' ? tm : own).push(s.id); if (!e.kind && s.s >= top * .62) (e.vid || []).concat(EXO.reduce(function (a, x) { return a.concat(e.ex && e.ex[x] && e.ex[x].vid || []); }, []), Object.keys(e.card || {})).forEach(function (v) { if (BR.V[v] && vs.indexOf(v) < 0) vs.push(v); }); });
    var F = X.feats(q).F, xs = EXO.filter(function (x) { return F.has('c:' + x); }); if (xs.length) vs.sort(function (a, b) { return xs.some(function (x) { return b.slice(-x.length) === x; }) - xs.some(function (x) { return a.slice(-x.length) === x; }); });
    var n = X.norm(q).replace(/ /g, ''), pg = PAGES.filter(function (p) { return (p[0] + ' ' + p[2]).toLowerCase().split(' ').some(function (k) { return k.length > 1 && (n.indexOf(k) >= 0 || (n.length > 1 && k.indexOf(n) >= 0)); }); }).slice(0, 3);
    if (own.length) out.append(title(r.type === 'answer' ? '也可能是' : '你可能要找'), h('div.oxq-list', null, own.slice(0, 5).map(function (id) { return row(id, null, null, q); })));
    if (vs.length) out.append(title('影片'), h('div.oxq-vs', null, vs.slice(0, 6).map(function (v) { var i = BR.V[v]; return h('a', { href: 'https://youtu.be/' + i[0], target: '_blank', rel: 'noopener' }, cover(v), i[1], h('small', null, i[2] ? secs(i[2]) : '')); })));
    if (tm.length) out.append(title('名詞'), h('div.oxq-chips', null, tm.slice(0, 6).map(function (id) { return h('button', { type: 'button', on: { click: function () { tap(id); } } }, E(id).t.replace(/ ?是什麼？$/, '')); })));
    var iq = X.inds(q).filter(function (i) { return i !== r.id; }); if (iq.length) out.append(title('指標'), h('div.oxq-chips', null, iq.map(function (id) { return h('button', { type: 'button', on: { click: function () { tap(id); } } }, E(id).t); })));
    if (faq.length) out.append(title('OX 圖表怎麼用'), h('div.oxq-list', null, faq.slice(0, own.length > 2 ? 3 : 5).map(function (id) { return row(id, null, null, q); })));
    if (pg.length) out.append(title('頁面'), h('div.oxq-chips', null, pg.map(function (p) { return h('a', { href: BR.U[p[1]], target: '_blank', rel: 'noopener' }, p[0]); })));
    if (!out.firstChild) out.append(title('沒有找到「' + q + '」'), h('div.oxq-list', null, h('button.oxq-row', { type: 'button', on: { click: function () { direct(q); } } }, h('span', null, '直接問問看', h('small', null, '答不出來就幫你轉真人')), h('i', { svg: P.go }))));
  }
  fi.addEventListener('input', paint);
  fi.addEventListener('keydown', function (e) {
    if (e.isComposing || e.keyCode === 229) return; var l = items();
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(-1, Math.min(l.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1))); l.forEach(function (x, i) { x.classList.toggle('on', i === sel); }); if (l[sel]) l[sel].scrollIntoView({ block: 'nearest' }); }
    else if (e.key === 'Enter') { e.preventDefault(); if (sel >= 0 && l[sel]) l[sel].click(); else direct(fi.value); }
  });

  // ── 圖卡放大 ──
  var big = null;
  function openBig(set, i, from) {
    var c = BR.cards[set], sl = h('div.oxq-sl', { tabindex: '0', 'aria-label': '左右滑看下一張' }), cap = h('span'), no = h('small'), pv = h('button', { type: 'button', on: { click: function () { big.step(-1); } } }, '上一張'), nx = h('button', { type: 'button', on: { click: function () { big.step(1); } } }, '下一張'), k = i;
    c.forEach(function (tx, j) { sl.append(h('div', null, h('i', { role: 'img', 'aria-label': tx, style: 'background:' + IMG.card(set, j + 1, 1) + ' no-repeat' }))); });
    function set1(j) { k = j; cap.textContent = c[j]; no.textContent = j + 1 + ' / ' + c.length; pv.disabled = !j; nx.disabled = j === c.length - 1; }
    big = h('div.oxq-big', { role: 'dialog', 'aria-label': '圖卡' }, h('div.oxq-bh', null, cap, no, h('button.oxq-x', { type: 'button', 'aria-label': '關閉圖卡', svg: P.x, on: { click: closeBig } })), sl, h('div.oxq-bn', null, pv, nx)); big.from = from;
    big.step = function (d) { var j = Math.max(0, Math.min(c.length - 1, k + d)); sl.scrollTo({ left: j * sl.clientWidth, behavior: 'smooth' }); };
    sl.addEventListener('scroll', function () { var j = Math.round(sl.scrollLeft / sl.clientWidth); if (j !== k && c[j]) set1(j); }, { passive: true }); sl.addEventListener('click', function (e) { if (e.target.tagName !== 'I') closeBig(); });
    wrap.append(big); sl.scrollLeft = i * sl.clientWidth; set1(i); big.querySelector('.oxq-x').focus({ preventScroll: true });
  }
  function closeBig() { if (!big) return; var f = big.from; big.remove(); big = null; if (f) f.focus({ preventScroll: true }); }

  function intent(e) { var t = e.target; if (!state && t && t.closest && t.closest('[data-oxq],.oxq-ball')) load(); } // 手指或滑鼠碰到按鈕就先下載，沒用到的人不花流量
  function boot() { D.body.append(wrap); place(); D.addEventListener('pointerover', intent, { passive: true }); D.addEventListener('focusin', intent); }
  if (D.body) boot(); else D.addEventListener('DOMContentLoaded', boot);
  window.OXQ_API = { ask: function (t) { direct(t || ''); }, find: openFind, close: closeAll, tap: tap, state: function () { return S; }, get ready() { return state === 3; } };
})();
})();
