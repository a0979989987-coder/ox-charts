// 封面那本字典：可以轉、翻開、一頁一頁翻、從色標翻到那一組。直接用 WebGL 畫，不用別的程式庫。
// 沒有 WebGL、關掉動畫、或圖沒下載到：這個檔什麼都不做，底下那張封面照片照樣在，查詞也照常。
// 跟 page.js 的接口：window.OXBook = { find(id)：翻到那個詞，成功回傳 true }；要跳到頁面上的詞，就去點一個 #id 的連結，page.js 會接手。
(function () {
  'use strict';
  var hero = document.querySelector('.hero'), box = document.getElementById('book3d'); if (!hero || !box) return;
  var mq = function (q) { return !!(window.matchMedia && window.matchMedia(q).matches); };
  if (mq('(prefers-reduced-motion: reduce)')) return;
  var ART = JSON.parse(box.getAttribute('data-art')), PI = Math.PI;
  var clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; }, mix = function (a, b, t) { return a + (b - a) * t; };
  var ss = function (a, b, x) { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }, out = function (t) { return 1 - Math.pow(1 - t, 3); }, soft = function (t) { return t * t * (3 - 2 * t); };

  /* ---------- 這本書裡有哪些詞：直接讀頁面上的字，不另外存一份 ---------- */
  var words = [], byId = {}, secs = [];
  Array.prototype.forEach.call(document.querySelectorAll('.grp'), function (g) {
    var st = getComputedStyle(g), sec = { key: g.id, h: st.getPropertyValue('--h').trim(), t: st.getPropertyValue('--t').trim(), n: g.querySelector('h2').textContent, sub: g.querySelector('.sub').textContent, img: g.querySelector('.big'), at: words.length };
    secs.push(sec); byId[g.id] = sec;
    Array.prototype.forEach.call(g.querySelectorAll('.ln, .card'), function (e) {
      var card = e.tagName === 'DETAILS', nm = e.querySelector(card ? '.nm' : 'dt').cloneNode(true), sm = nm.querySelector('small'); if (sm) sm.parentNode.removeChild(sm);
      var w = { key: e.id, i: words.length, sec: sec, card: card, n: nm.textContent, one: e.querySelector(card ? '.one' : 'dd').textContent, img: e.querySelector(card ? '.ill' : '.sm') };
      words.push(w); byId[e.id] = w;
    });
  });
  var pics = words.filter(function (w) { return w.img; });
  var today = pics[Math.floor((Date.now() / 6e4 - new Date().getTimezoneOffset()) / 1440) % pics.length];   // 一天換一個
  var nextOf = function (w) { var i = w.at != null ? w.at - .5 : w.i, k = 0; while (k < pics.length && pics[k].i <= i) k++; return pics[k % pics.length]; };

  /* ---------- WebGL ---------- */
  var cv = document.createElement('canvas'), opt = { alpha: false, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: false }, gl = null, two = true;
  try { gl = cv.getContext('webgl2', opt); if (!gl) { two = false; gl = cv.getContext('webgl', opt) || cv.getContext('experimental-webgl', opt); } } catch (e) { gl = null; }
  if (!gl) return;
  cv.setAttribute('aria-hidden', 'true');
  var dead = false; cv.addEventListener('webglcontextlost', function () { dead = true; cv.style.opacity = 0; cv.style.pointerEvents = 'none'; window.OXBook = null; });

  var HEAD = 'precision highp float;\n', prog = function (vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, HEAD + x[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    ['aP', 'aN', 'aT', 'aS'].forEach(function (a, i) { gl.bindAttribLocation(p, i, a); });
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (var i = 0; i < n; i++) { var k = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, ''); u[k] = gl.getUniformLocation(p, k); }
    return { p: p, u: u };
  };
  // 打光：每個方向的面有多亮，從同一個場景量出來的（九個係數一組：布、紙）
  var SH = ART.sh, shv = function (c, x, y, z) { var b = [1, x, y, z, x * y, y * z, x * z, x * x - y * y, 3 * z * z - 1], r = [0, 0, 0]; for (var i = 0; i < 9; i++) for (var k = 0; k < 3; k++) r[k] += c[i * 3 + k] * b[i]; return r; };
  var VS = 'attribute vec3 aP;attribute vec3 aN;attribute vec2 aT;attribute float aS;uniform mat4 uV,uM;varying vec3 vP,vN;varying vec2 vT;varying float vS;void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=mat3(uM)*aN;vT=aT;vS=aS;gl_Position=uV*w;}';
  var LIT = 'uniform vec3 uS[9],uR;vec3 lit(vec3 n){vec3 c=uS[0]+uS[1]*n.x+uS[2]*n.y+uS[3]*n.z+uS[4]*n.x*n.y+uS[5]*n.y*n.z+uS[6]*n.x*n.z+uS[7]*(n.x*n.x-n.y*n.y)+uS[8]*(3.*n.z*n.z-1.);return max(c,vec3(.02))*uR;}\n';
  var P = {}, ok = true;
  try {
    P.std = prog(VS, LIT + 'varying vec3 vP,vN;varying vec2 vT;varying float vS;uniform sampler2D uX;uniform vec3 uC;uniform float uF;uniform vec3 uB;void main(){vec4 t=texture2D(uX,vec2(uF<0.?1.-vT.x:vT.x,vT.y));vec3 n=normalize(vN)*uF;gl_FragColor=vec4(t.rgb*uC*lit(n)*vS*mix(vec3(1.12,.94,.76),vec3(1.),clamp(vS,0.,1.))+uB*vS,1.);}');
    // 封面：紅布＋燙金。金的亮暗看反射到哪盞燈，書一動光就滑過去；uG 是另外掃過去的一道光
    P.cov = prog(VS, LIT + 'varying vec3 vP,vN;varying vec2 vT;varying float vS;uniform sampler2D uX,uK;uniform vec3 uE;uniform float uG;uniform vec2 uQ;\n' +
      'float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}\n' +
      'float lamp(vec3 r,vec3 l,float a,float b){return smoothstep(a,b,dot(r,normalize(l-vP)));}\n' +
      'void main(){vec3 n=normalize(vN);vec3 c=texture2D(uX,vT).rgb*lit(n)*vS+vec3(.006,.043,.058)*vS;float k=texture2D(uK,vT).r;if(k>.02){vec2 g=vec2(texture2D(uK,vT+vec2(uQ.x,0)).r-texture2D(uK,vT-vec2(uQ.x,0)).r,texture2D(uK,vT+vec2(0,uQ.y)).r-texture2D(uK,vT-vec2(0,uQ.y)).r);\n' +
      'vec2 q=vT*vec2(2.8,4.25)*46.;vec2 b=vec2(ns(q)-ns(q+vec2(.7,0)),ns(q)-ns(q+vec2(0,.7)))*.045;vec3 m=normalize(n+vec3(b-g*.38,0.));vec3 v=normalize(uE-vP),r=reflect(-v,m);\n' +
      'float a=lamp(r,vec3(.5,8.5,6.5),.885,.98),e=lamp(r,vec3(-5.5,3.2,6.2),.86,.99),f=lamp(r,vec3(6.,-6.5,4.2),.84,.99);vec3 o=mix(vec3(.55,.39,.08),vec3(.84,.63,.22),smoothstep(-.1,1.,vT.y+vT.x*.15+b.x*3.));\n' +
      'o=mix(o,vec3(.985,.90,.77),clamp(a*.95+e*.7+f*.45,0.,1.));float s=vT.x*.8+vT.y*.55-uG;o+=vec3(1.,.93,.74)*exp(-s*s*90.)*(.55+3.*abs(b.x));c=mix(c,o*mix(1.,vS,.6),k);}gl_FragColor=vec4(c,1.);}');
    // 桌面：木紋是從封面那個鏡頭投上去的，所以靜止的時候跟照片一模一樣；影子是另外量的，跟著書轉
    P.desk = prog('attribute vec3 aP;uniform mat4 uV,uH;varying vec4 vQ;varying vec2 vW;void main(){vec4 w=vec4(aP,1.);vQ=uH*w;vW=aP.xy;gl_Position=uV*w;}',
      'varying vec4 vQ;varying vec2 vW;uniform sampler2D uX,uK;uniform vec2 uY;uniform float uO;void main(){vec2 t=vQ.xy/vQ.w*.5+.5;vec3 c=texture2D(uX,t).rgb;vec2 b=vec2(vW.x*uY.x+vW.y*uY.y,-vW.x*uY.y+vW.y*uY.x)*.1+.5;vec2 s=texture2D(uK,clamp(b,0.,1.)).rg;gl_FragColor=vec4(c*mix(s.r,s.g,uO),1.);}');
  } catch (e) { ok = false; if (window.console) console.warn('字典 3D 沒有開：' + e.message); }
  if (!ok) return;

  /* ---------- 貼圖 ---------- */
  var aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  function upload(tex, src, o) {
    o = o || {}; gl.bindTexture(gl.TEXTURE_2D, tex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    var f = o.a ? gl.RGBA : gl.RGB; gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, src);
    var wr = o.rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wr); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wr);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (two && !o.flat) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    return tex;
  }
  var IM = {}, T = {};
  function img(src) { return new Promise(function (ok, no) { var i = new Image(); i.decoding = 'async'; i.onload = function () { ok(i); }; i.onerror = no; i.src = src; }); }
  var wide = function () { return hero.clientWidth >= 600; };

  /* ---------- 每一頁：用畫布畫，字跟網頁同一套字型 ---------- */
  var VW = 295, VH = 405, MING = "'OX Ming','Noto Serif TC','Songti TC',PMingLiU,serif", pageW = 900, pc = document.createElement('canvas'), g2 = pc.getContext('2d'), pages = {}, seq = 0;
  var INK = '#1f2430', SOFT = '#5e5542', RED = '#d2261a', CREAM = '#fff7e4';
  function font(px, w) { g2.font = w + ' ' + px + 'px ' + MING; }
  function put(s, x, y, px, w, c, al) { font(px, w); g2.fillStyle = c; g2.textAlign = al || 'left'; g2.fillText(s, x, y); }
  function wrap(s, px, w, max) { font(px, w); var L = [], l = ''; var K = s.match(/[A-Za-z0-9.,:%～]*[A-Za-z0-9%]|[\s\S]/g) || []; for (var i = 0; i < K.length; i++) { var c = K[i]; if (g2.measureText(l + c).width > max && l && '，。、；：！？）」'.indexOf(c) < 0) { L.push(l); l = c === ' ' ? '' : c; } else l += c; } if (l) L.push(l); return L; }
  function column(s, x, y, px, w, c, gap) { font(px, w); g2.fillStyle = c; g2.textAlign = 'center'; for (var i = 0; i < s.length; i++) { var k = s[i]; if (k === ' ') { y += px * .3; continue; } if (/[A-Za-z0-9]/.test(k)) { g2.save(); g2.translate(x, y - px * .36); g2.rotate(PI / 2); g2.fillText(k, 0, px * .36); g2.restore(); y += px * .82; } else { g2.fillText(k, x, y); y += px * gap; } } }
  function rule(x0, x1, y, w, c) { g2.fillStyle = c; g2.fillRect(x0, y, x1 - x0, w); }
  function grain(c) { g2.fillStyle = c; g2.fillRect(0, 0, VW, VH); if (IM.paper) { g2.save(); g2.globalCompositeOperation = 'multiply'; for (var y = 0; y < VH; y += 256) for (var x = 0; x < VW; x += 256) g2.drawImage(IM.paper, x, y, 256, 256); g2.restore(); } }
  function pic(i, x, y, w, h, ax, ay) { if (!i || !i.naturalWidth) return; var k = Math.min(w / i.naturalWidth, h / i.naturalHeight), a = i.naturalWidth * k, b = i.naturalHeight * k; g2.drawImage(i, x + (w - a) * ax, y + (h - b) * ay, a, b); }
  var ML = 32, MR = VW - 22;
  var draw = {
    w: function (w, p) {   // 一個詞一頁
      grain('#faf5e9'); put(w.sec.n, ML, 33, 13.5, 700, w.sec.t);
      if (w === today) { font(13, 800); var tw = g2.measureText('今天的一個詞').width; g2.fillStyle = w.sec.h; g2.fillRect(MR - tw - 16, 17, tw + 16, 22); put('今天的一個詞', MR - 8, 32.6, 13, 800, '#fff', 'right'); }
      rule(ML, MR, 43, 1, INK); rule(ML, MR, 45.6, 1, INK);
      var L = [w.n], max = MR - ML; font(100, 900); if (w.n.length > 4 && w.n.indexOf('、') > 0) L = w.n.split('、').map(function (s, i, a) { return i < a.length - 1 ? s + '、' : s; });
      var px = Math.min(L.length > 1 ? 58 : 82, max / Math.max.apply(null, L.map(function (s) { return g2.measureText(s.replace(/、$/, '')).width / 100; }))), y = 56;
      L.forEach(function (s) { y += px * 1.02; put(s, ML - px * .03, y, px, 900, INK); }); y += 14;
      var one = wrap(w.one, 17.5, 600, max), tr = max, t2; while (one.length > 1 && one[one.length - 1].length < 5 && tr > max * .72) { tr -= 9; t2 = wrap(w.one, 17.5, 600, tr); if (t2.length > one.length) break; one = t2; } one.forEach(function (s) { y += 27; put(s, ML, y, 17.5, 600, INK); });
      var top = y + 12, bot = 366; if (p.im && w.img) pic(p.im, ML, top, max, Math.max(60, bot - top), .5, .55);
      else if (p.im) {   // 自己沒有插圖的詞：放那一組的色塊和插圖
        top += 10; bot -= 4; g2.save(); g2.beginPath(); g2.rect(ML, top, max, bot - top); g2.clip(); g2.fillStyle = w.sec.h; g2.fillRect(ML, top, max, bot - top); if (IM.paper) { g2.globalCompositeOperation = 'multiply'; g2.drawImage(IM.paper, ML, top, 256, 256); g2.globalCompositeOperation = 'source-over'; } var q = (bot - top) * 1.12; pic(p.im, ML, top + (bot - top - q) / 2, max, q, .5, .5); g2.restore();
      }
      put(w.card ? '翻開看圖' : '看這一條', ML, 385, 15.5, 800, w.sec.t); font(15.5, 800); rule(ML, ML + g2.measureText(w.card ? '翻開看圖' : '看這一條').width, 390, 2, w.sec.t);
      put('下一個', MR - 12, 385, 14, 700, SOFT, 'right'); g2.strokeStyle = SOFT; g2.lineWidth = 1.6; g2.beginPath(); g2.moveTo(MR - 7, 374.5); g2.lineTo(MR - 1.5, 380); g2.lineTo(MR - 7, 385.5); g2.stroke();
    },
    s: function (s, p) {   // 每一組開頭的整頁色塊，跟下面網頁上那一塊同一個樣子
      grain(s.h); if (p.im) pic(p.im, 134, 148, 156, 236, .5, .62); var px = Math.min(62, 300 / s.n.length); column(s.n, ML + px * .52, 46 + px * .86, px, 900, CREAM, 1.06); column(s.sub, ML + px * 1.04 + 22, 62, 15.5, 700, CREAM, 1.13);
    },
    d: function (i) {   // 左邊那頁：前面幾個詞，排得密一點
      grain('#faf5e9'); var y = 30, w0 = words[clamp(i, 0, words.length - 1)]; put(w0.sec.n, 22, 33, 13.5, 700, w0.sec.t); rule(22, VW - 32, 43, 1, INK); rule(22, VW - 32, 45.6, 1, INK); y = 50;
      for (var k = Math.max(0, i - 4); k < words.length; k++) { var w = words[k], L = wrap(w.one, 12, 500, VW - 54); if (y + 26 + L.length * 18.5 > VH - 18) break; y += 26; put(w.n, 22, y, 17, 900, INK); L.forEach(function (s) { y += 18.5; put(s, 22, y, 12, 500, '#3a3b40'); }); y += 9; rule(22, VW - 32, y, .6, 'rgba(31,36,48,.3)'); }
    },
    t: function () { grain('#f6efdd'); var x = VW / 2; g2.strokeStyle = RED; g2.lineWidth = 2; g2.strokeRect(x - 46, 62, 92, 258); g2.lineWidth = .8; g2.strokeRect(x - 41, 67, 82, 248); column('交易字典', x, 126, 50, 900, INK, 1.12); put('OX Trading', x, 356, 15, 800, SOFT, 'center'); },
    e: function () { g2.fillStyle = '#8c2a1c'; g2.fillRect(0, 0, VW, VH); if (IM.paper) { g2.save(); g2.globalCompositeOperation = 'multiply'; g2.drawImage(IM.paper, 0, 0, VW, VW); g2.drawImage(IM.paper, 0, 256, VW, VW); g2.restore(); } g2.strokeStyle = g2.fillStyle = 'rgba(255,226,170,.17)'; g2.lineWidth = 1.3; for (var y = 0, r = 0; y < VH + 30; y += 34, r++) for (var x = (r % 2) * 15 + 4, k = r; x < VW + 20; x += 30, k++) { var a = ((x * 7 + y * 13) % 11) - 5, up = k % 3; g2.beginPath(); g2.moveTo(x, y - 14 + a); g2.lineTo(x, y - 7 + a); g2.moveTo(x, y + 6 + a); g2.lineTo(x, y + 11 + a); g2.stroke(); if (up) g2.fillRect(x - 4, y - 7 + a, 8, 13); else g2.strokeRect(x - 3.4, y - 6.4 + a, 6.8, 11.8); } },
    n: function () { grain('#f7eed6'); var q = g2.createLinearGradient(0, 0, 0, VH * .3); q.addColorStop(0, 'rgba(90,60,20,.5)'); q.addColorStop(1, 'rgba(90,60,20,0)'); g2.fillStyle = q; g2.fillRect(0, 0, VW, VH); column('翻開', VW / 2, VH * .4, 128, 400, RED, 1.12); },
  };
  function paint(p) {
    var half = p.kind === 'd' || p.kind === 'e' ? .62 : p.kind === 'n' ? .28 : 1, w = Math.round(pageW * half), h = Math.round(w * VH / VW);
    pc.width = w; pc.height = h; g2.setTransform(w / VW, 0, 0, h / VH, 0, 0); g2.textBaseline = 'alphabetic'; if (p.kind === 'n') MINGSWAP(true); draw[p.kind](p.arg, p); if (p.kind === 'n') MINGSWAP(false);
    upload(p.tex, pc); p.ready = true; dirty = true;
  }
  function MINGSWAP(on) { MING = on ? "Iansui,'OX Hand','OX Ming',cursive" : "'OX Ming','Noto Serif TC','Songti TC',PMingLiU,serif"; }
  // 拿一頁；最近用過的留著，太久沒用的把貼圖讓出來
  function page(kind, arg) {
    var key = kind + (arg == null ? '' : typeof arg === 'number' ? arg : arg.key), p = pages[key]; if (p) { p.at = ++seq; return p; }
    var ks = Object.keys(pages); if (ks.length >= 15) { var hold = held(), old = null; ks.forEach(function (k) { var q = pages[k]; if (hold.indexOf(q) < 0 && 'nte'.indexOf(q.kind) < 0 && (!old || q.at < old.at)) old = q; }); if (old) { gl.deleteTexture(old.tex); old.gone = true; delete pages[old.key]; } }
    p = pages[key] = { key: key, kind: kind, arg: arg, tex: gl.createTexture(), at: ++seq, ready: false };
    gl.bindTexture(gl.TEXTURE_2D, p.tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([248, 243, 230])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);   // 還沒畫好之前是一張空白紙
    var el = arg && (arg.img || arg.sec && arg.sec.img), add = function () { if (!p.gone && !dead) { todo.push(p); if (!pumping) { pumping = true; requestAnimationFrame(pump); } } };
    if (el) img(el.currentSrc || el.src).then(function (i) { p.im = i; add(); }, add); else add();
    return p;
  }
  // 一格畫一頁，不要擠在同一格；等的人在 waits 裡
  var todo = [], pumping = false, waits = [];
  function pump() { var p = todo.shift(); if (p && !p.gone && !dead) paint(p); if (todo.length) requestAnimationFrame(pump); else pumping = false; waits = waits.filter(function (w) { if (!w.p.every(function (q) { return q.ready || q.gone; })) return true; setTimeout(w.f, 0); return false; }); wake(); }
  function when(p, f) { if (p.every(function (q) { return q.ready; })) f(); else waits.push({ p: p, f: f }); }
  function held() { var a = [S.R, S.L, S.newL, S.R2, pages.n].concat(S.gen || []); S.leaves.forEach(function (l) { a.push(l.f, l.b); }); return a; }

  /* ---------- 書的形狀 ---------- */
  var BX = -1.5, BZ = -.46, HT = .92, FL = -.5485, PW = 2.95, PH = 4.05, H = 4.25, N = 26, TOP = .5475;
  var S = { open: 0, yaw: 0, tilt: 0, vy: 0, cam: 0, pv: .1, glint: -1.6, leaves: [], R: null, L: null, newL: null, mode: 'shut', curl: 0, slip: 1, drag: null };
  var seg = []; (function () { for (var i = 0; i <= N; i++) seg.push(PW * Math.pow(i / N, 1.5)); })();

  // 一直重用的頂點陣列
  var MAXV = 9000, vb = new Float32Array(MAXV * 9), ib = new Uint16Array(MAXV * 6), nv = 0, ni = 0, VB = gl.createBuffer(), IB = gl.createBuffer(), jobs = [];
  gl.bindBuffer(gl.ARRAY_BUFFER, VB); gl.bufferData(gl.ARRAY_BUFFER, vb.byteLength, gl.DYNAMIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, IB); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ib.byteLength, gl.DYNAMIC_DRAW);
  function V(x, y, z, a, b, c, u, v, s) { var o = nv * 9; vb[o] = x; vb[o + 1] = y; vb[o + 2] = z; vb[o + 3] = a; vb[o + 4] = b; vb[o + 5] = c; vb[o + 6] = u; vb[o + 7] = v; vb[o + 8] = s; return nv++; }
  // 一片格子：fn(i, j) 自己呼叫 V；r 列 c 行
  function grid(r, c, fn) { var b = nv, i, j; for (j = 0; j <= r; j++) for (i = 0; i <= c; i++) fn(i, j); for (j = 0; j < r; j++) for (i = 0; i < c; i++) { var a = b + j * (c + 1) + i, d = a + c + 1; ib[ni++] = a; ib[ni++] = a + 1; ib[ni++] = d; ib[ni++] = d; ib[ni++] = a + 1; ib[ni++] = d + 1; } }
  function job(o, fn) { o.at = ni; fn(); o.n = ni - o.at; if (o.n) jobs.push(o); }
  function quad(p, n, uv, s) { var b = nv; for (var i = 0; i < 4; i++) V(p[i][0], p[i][1], p[i][2], n[0], n[1], n[2], uv[i][0], uv[i][1], s); ib[ni++] = b; ib[ni++] = b + 1; ib[ni++] = b + 2; ib[ni++] = b; ib[ni++] = b + 2; ib[ni++] = b + 3; }

  // 現在這個姿勢：書背、封面、左右兩疊紙的上緣
  function pose() {
    var o = S.open, th, psi = PI / 2 * Math.pow(clamp(S.pv / .5, 0, 1), .6) * ss(.3, 1, o), q = S.pv * ss(.3, .8, o);
    var up = [-Math.sin(psi), Math.cos(psi)], Ht = [BX + up[0] * HT, BZ + up[1] * HT], beta = Math.asin(clamp((Ht[1] - BZ) / 3.07, 0, .9)); th = o * (PI + beta);
    var d = [Math.cos(th), Math.sin(th)], nn = [-d[1], d[0]];
    var G = [BX + up[0] * HT * (1 - q), BZ + up[1] * HT * (1 - q)], hR = BZ + HT * (1 - q), tL = HT * q + .05 * ss(.6, 1, o), i, s, a, R = { a: [], x: [], z: [] }, L = { a: [], x: [], z: [] };
    G[1] = Math.max(G[1], hR - .3 * ss(.3, .8, o)); var dip = hR - G[1], K = .2;
    // 右頁：從書溝彎上來再攤平；左頁：從書溝彎上去再順著封面斜下來
    for (i = 0; i <= N; i++) { s = seg[i]; a = Math.atan(dip / K * Math.exp(-s / K)); R.a.push(a); }
    var lx = function (s) { var f = Math.exp(-s / .16); return [mix(Ht[0] + d[0] * s - nn[0] * tL, G[0], f), mix(Ht[1] + d[1] * s - nn[1] * tL, G[1], f)]; };
    for (i = 0; i <= N; i++) { var e = .004, A = lx(Math.max(0, seg[i] - e)), B = lx(seg[i] + e); a = Math.atan2(B[1] - A[1], B[0] - A[0]); if (a < -PI / 2) a += 2 * PI; L.a.push(a); }
    [R, L].forEach(function (X) { X.x.push(G[0]); X.z.push(G[1]); for (i = 1; i <= N; i++) { var m = (X.a[i] + X.a[i - 1]) / 2, w = seg[i] - seg[i - 1]; X.x.push(X.x[i - 1] + Math.cos(m) * w); X.z.push(X.z[i - 1] + Math.sin(m) * w); } });
    return { o: o, psi: psi, up: up, Ht: Ht, th: th, d: d, nn: nn, G: G, R: R, L: L, tL: tL, q: q, bx: BX + (R.x[N] - BX - PW) * .72 };
  }
  // 翻到一半的那張紙：每一小段的角度在左右兩邊之間，外側先走；row 是上下位置（下角先被掀起來）
  function leafRow(Q, l, v, lift, res) {
    var t = l.t, x = Q.G[0], z = Q.G[1], pa = 0, i; res.x.length = res.z.length = res.a.length = 0;
    for (i = 0; i <= N; i++) {
      var sg = seg[i] / PW, tt = clamp(t + (1 - t) * t * .5 * (.5 - v) * l.skew, 0, 1), e = soft(clamp(tt * 1.42 - .42 * (1 - Math.pow(sg, .8)), 0, 1)), a = mix(Q.R.a[i], Q.L.a[i], e);
      if (i) { var m = (a + pa) / 2, w = seg[i] - seg[i - 1]; x += Math.cos(m) * w; z += Math.sin(m) * w; } pa = a; res.x.push(x); res.z.push(z + lift * ss(0, .06, sg)); res.a.push(a);
    }
    return res;
  }
  var CLOTHUV = function (s, y) { return [clamp((s + .2) / 3.2, .02, .98), clamp(y / H + .5, .01, .99)]; };

  function build(Q) {
    nv = ni = 0; jobs = []; var y0 = -PH / 2, y1 = PH / 2, i, k, o = Q.o, fan = S.leaves.length;
    // 封面板（正面燙金）、背面、四邊
    var C = function (s, h) { return [Q.Ht[0] + Q.d[0] * s + Q.nn[0] * h, Q.Ht[1] + Q.d[1] * s + Q.nn[1] * h]; }, board = function (C, n, tx, lid) {
      var a = .27, b = 3.07, r = .03, Y = H / 2, u = function (s) { return (s - .27) / 2.8; }, f = function (s, y, h, n2, sh) { var p = C(s, h); return V(p[0], y, p[1], n2[0], n2[1], n2[2], u(s), y / H + .5, sh); }, nx = tx, N3 = [n[0], 0, n[1]];
      job(lid ? { p: 'cov' } : { x: 'cover', c: 'cloth' }, function () { grid(1, 1, function (i, j) { f(i ? b - r : a + r, j ? Y - r : r - Y, .0885, N3, 1); }); });
      job({ x: 'cover', c: 'cloth' }, function () {   // 倒角＋側邊
        [[a, 1, -1], [b, 1, 1]].forEach(function (e) { var m = [nx[0] * e[2], 0, nx[1] * e[2]], q = [(N3[0] + m[0]) * .7071, 0, (N3[2] + m[2]) * .7071]; grid(1, 3, function (i, j) { var s = e[0] - e[2] * [r, 0, 0, 0][i], h = [.0885, .0885 - r, .03, 0][i], nn = i === 0 ? N3 : i === 1 ? q : m; f(s, j ? Y - r : r - Y, h, nn, i === 3 ? .8 : 1); }); });
        [-1, 1].forEach(function (e) { var m = [0, e, 0], q = [N3[0] * .7071, e * .7071, N3[2] * .7071]; grid(1, 3, function (i, j) { var y = e * (Y - [r, 0, 0, 0][i]), h = [.0885, .0885 - r, .03, 0][i], nn = i === 0 ? N3 : i === 1 ? q : m; f(j ? b - r : a + r, y, h, nn, i === 3 ? .8 : 1); }); });
      });
    };
    board(C, Q.nn, Q.d, true);
    board(function (s, h) { return [BX + s, BZ - h]; }, [0, -1], [1, 0], false);
    job({ x: 'cover', c: 'cloth' }, function () { grid(1, 1, function (i, j) { V(BX + (i ? 3.05 : -.06), j ? H / 2 - .02 : .02 - H / 2, BZ - .004, 0, 0, 1, i ? .97 : .03, j ? .97 : .03, .62); }); });   // 底板朝上那一面
    // 封面跟書背中間那條摺溝
    job({ x: 'cover', c: 'cloth' }, function () {
      grid(1, 3, function (i, j) { var s = [0, .1, .24, .31][i], h = [.085, .082, .064, .05][i], p = C(s, h); var u = CLOTHUV(s, j ? H / 2 : -H / 2); V(p[0], j ? H / 2 : -H / 2, p[1], Q.nn[0], 0, Q.nn[1], u[0], u[1], [1, .97, .9, .82][i]); });
      grid(1, 3, function (i, j) { var s = [0, .1, .24, .31][i], u = CLOTHUV(s, j ? H / 2 : -H / 2); V(BX + s, j ? H / 2 : -H / 2, BZ - [.085, .082, .064, .05][i], 0, 0, -1, u[0], u[1], 1); });
      [-1, 1].forEach(function (e) { [[C, 0], [function (s, h) { return [BX + s, BZ - h]; }, 1]].forEach(function (q) { grid(1, 3, function (i, j) { var s = [-.02, .1, .24, .31][i], p = q[0](s, j ? [.085, .082, .064, .05][i] : 0); V(p[0], e * H / 2, p[1], 0, e, 0, .1 + s, .02, 1); }); }); });
      // 書背
      var M = [(Q.Ht[0] + BX) / 2 + .01, (Q.Ht[1] + BZ) / 2], b = mix(.33, .035, 2 * Q.psi / PI), nl = [-Q.up[1], Q.up[0]], ln = mix(.545, .45, ss(.25, .7, o)), arc = function (k, r) { var a = PI * k; return [M[0] + Q.up[0] * Math.cos(a) * (ln - r) + nl[0] * Math.sin(a) * Math.max(.01, b - r), M[1] + Q.up[1] * Math.cos(a) * (ln - r) + nl[1] * Math.sin(a) * Math.max(.01, b - r)]; };
      grid(1, 18, function (i, j) { var a = PI * i / 18, p = arc(i / 18, 0), n = [Q.up[0] * Math.cos(a) * b + nl[0] * Math.sin(a) * .545, Q.up[1] * Math.cos(a) * b + nl[1] * Math.sin(a) * .545], l = Math.hypot(n[0], n[1]) || 1, u = CLOTHUV(i * .06, j ? H / 2 : -H / 2); V(p[0], j ? H / 2 : -H / 2, p[1], n[0] / l, 0, n[1] / l, u[0], u[1], 1); });
      [-1, 1].forEach(function (e) { grid(1, 18, function (i, j) { var p = arc(i / 18, j ? .07 : 0), u = CLOTHUV(i * .06, j * .1); V(p[0], e * H / 2, p[1], 0, e, 0, u[0], u[1], j ? .75 : 1); }); });
      // 書背裡面：暗的
      if (b > .1) [-1, 1].forEach(function (e) { grid(1, 12, function (i, j) { var p = arc(i / 12, .06), x = j ? Q.Ht[0] + (BX - Q.Ht[0]) * i / 12 + .1 : p[0], z = j ? Q.Ht[1] + (BZ - Q.Ht[1]) * i / 12 : p[1]; V(x, e * (H / 2 - .14), z, 0, e, 0, .5, .5, .22); }); });
    });
    // 書背頭尾的黃布條
    if (Q.psi < .9) job({ x: 'white', c: 'paper', t: [.93, .72, .36] }, function () { var M = [(Q.Ht[0] + BX) / 2 + .02, (Q.Ht[1] + BZ) / 2], nl = [-Q.up[1], Q.up[0]], w = mix(.22, .02, 2 * Q.psi / PI); [-1].forEach(function (e) { grid(6, 14, function (i, j) { var a = PI * i / 14, c = PI * j / 6, r = .05, ca = Math.cos(a), sa = Math.sin(a), rr = r * Math.cos(c); V(M[0] + Q.up[0] * ca * (.44 + rr) + nl[0] * sa * (w + rr), e * (H / 2 - .07 + r * Math.sin(c)), M[1] + Q.up[1] * ca * (.44 + rr) + nl[1] * sa * (w + rr), nl[0] * sa * Math.cos(c) + Q.up[0] * ca * Math.cos(c), e * Math.sin(c), nl[1] * sa * Math.cos(c) + Q.up[1] * ca * Math.cos(c), .5, .5, 1); }); }); });
    // 封面裡
    job({ x: S.end.tex, c: 'paper' }, function () { grid(1, 1, function (i, j) { var p = C(i ? 3.05 : .02, -.001); V(p[0], j ? H / 2 - .02 : .02 - H / 2, p[1], -Q.nn[0], 0, -Q.nn[1], i, j, 1); }); });

    // 右邊那疊紙：上面那頁＋三個側面
    var lidShade = mix(.34, 1, ss(.03, .62, o)), lx = null;
    if (fan) { lx = { f: 9, b: -9 }; S.leaves.forEach(function (l) { var r = leafRow(Q, l, .5, 0, { x: [], z: [], a: [] }), e = r.x[N]; l.ex = e; l.ez = r.z[N]; }); }
    var shR = function (x, s) { var a = mix(1, 1 - .5 * Math.exp(-s / .13), ss(.3, 1, o)) * lidShade; S.leaves.forEach(function (l) { var w = Math.sin(PI * clamp(l.t, 0, 1)); if (x > l.ex) a *= 1 - .34 * w * Math.exp(-(x - l.ex) / .55); }); return a; };
    var shL = function (x, s) { var a = 1 - .5 * Math.exp(-s / .13); S.leaves.forEach(function (l) { var w = Math.sin(PI * clamp(l.t, 0, 1)); if (x < l.ex) a *= 1 - .34 * w * Math.exp(-(l.ex - x) / .55); }); return a; };
    if (o > .001 && S.R) job({ x: S.R.tex, c: 'paper', t: [1.05, 1.05, 1.05] }, function () {
      grid(6, N, function (i, j) { var v = j / 6, c = S.curl * ss(1.62, 1.98, seg[i] / PW + (1 - v)); V(Q.R.x[i] - c * .1, y0 + PH * v, Q.R.z[i] + c * .16, -Math.sin(Q.R.a[i]) - c * .5, -c * .4, Math.cos(Q.R.a[i]), seg[i] / PW, v, shR(Q.R.x[i], seg[i])); });
    });
    var hs = Q.R.z[N] - BZ, dent = function (v, s) { return -.10 * Math.sin(PI * v) * ss(.8, 1, s); };
    job({ x: 'edge', c: 'south' }, function () { grid(4, N, function (i, j) { var v = j / 4, x = mix(Q.bx + seg[i], Q.R.x[i], v) + dent(v, seg[i] / PW); V(x, y0, mix(BZ, Q.R.z[i], v), 0, -1, 0, seg[i] / PW, v * hs / HT, o > .001 || v < 1 ? 1 : .8); }); });
    job({ x: 'edge', c: 'south' }, function () { grid(1, N, function (i, j) { V(mix(Q.bx + seg[i], Q.R.x[i], j), y1, mix(BZ, Q.R.z[i], j), 0, 1, 0, seg[i] / PW, j * hs / HT, 1); }); });
    job({ x: 'edge', c: 'south' }, function () { grid(6, 1, function (i, j) { var v = j / 6; V(mix(Q.bx + PW, Q.R.x[N], v) + dent(v, 1), i ? y1 : y0, mix(BZ, Q.R.z[N], v), 1, 0, 0, i * .96 + .02, v * hs / HT, 1); }); });
    // 左邊那疊紙
    if (o > .5 && S.L && S.L.kind !== 'e') {
      job({ x: S.L.tex, c: 'paper' }, function () { grid(1, N, function (i, j) { V(Q.L.x[i], j ? y1 : y0, Q.L.z[i] + .004, -Math.sin(Q.L.a[i]) * -1, 0, -Math.cos(Q.L.a[i]), 1 - seg[i] / PW, j, shL(Q.L.x[i], seg[i])); }); });
      if (Q.tL > .02) { job({ x: 'edge', c: 'south' }, function () { grid(1, N, function (i, j) { var p = C(Math.max(seg[i], .02), 0); V(j ? Q.L.x[i] : p[0], y0, j ? Q.L.z[i] : p[1], 0, -1, 0, seg[i] / PW, j * Q.tL / HT, 1); }); }); job({ x: 'edge', c: 'south' }, function () { grid(1, 1, function (i, j) { var p = C(PW, 0); V(j ? Q.L.x[N] : p[0], i ? y1 : y0, j ? Q.L.z[N] : p[1], -1, 0, 0, i * .96 + .02, j * Q.tL / HT, 1); }); }); }
    }
    // 正在翻的紙
    S.leaves.forEach(function (l, k) {
      var at = [ni, 0], r = { x: [], z: [], a: [] }, n = S.leaves.length, lift = mix(l.dir > 0 ? n - k : k + 1, l.dir > 0 ? k + 1 : n - k, clamp(l.t, 0, 1)) * .008;
      grid(6, N, function (i, j) { if (!i) leafRow(Q, l, j / 6, lift, r); var a = r.a[i]; V(r.x[i], y0 + PH * j / 6, r.z[i], -Math.sin(a), 0, Math.cos(a), seg[i] / PW, j / 6, 1 - .45 * Math.exp(-seg[i] / .13)); });
      at[1] = ni - at[0]; jobs.push({ x: l.f.tex, c: 'paper', t: [1.05, 1.05, 1.05], at: at[0], n: at[1], cull: 1, col: 1 }, { x: l.b.tex, c: 'paper', at: at[0], n: at[1], cull: -1, flip: 1 });
    });
    // 色標
    job({ x: 'tab', c: 'cloth', t: [.88, .88, .88] }, function () { for (i = 0; i < 7; i++) { var t = tabAt(Q, i), u0 = .02, a = (1.84 - (t.y + .21)) / 3.68, b = (1.84 - (t.y - .21)) / 3.68; quad([[t.x0, t.y - .21, t.z], [t.x1, t.y - .21, t.z], [t.x1, t.y + .21, t.z], [t.x0, t.y + .21, t.z]], [0, 0, 1], [[u0, 1 - b + .003], [.985, 1 - b + .003], [.985, 1 - a - .003], [u0, 1 - a - .003]], S.press === i ? .82 : 1); quad([[t.x0, t.y - .21, t.z - .022], [t.x1, t.y - .21, t.z - .022], [t.x1, t.y - .21, t.z], [t.x0, t.y - .21, t.z]], [0, -1, 0], [[.1, 1 - b + .01], [.3, 1 - b + .01], [.3, 1 - b + .012], [.1, 1 - b + .012]], .8); } });
    // 書籤帶：尾巴比書慢一點，書一動就跟著擺
    job({ x: 'white', c: 'cloth', t: [.76, .52, .09], two: 1 }, function () { var w = .095; grid(RB.length - 1, 1, function (i, j) { var p = RP[j], q = RP[Math.min(j + 1, RB.length - 1)], o2 = RP[Math.max(j - 1, 0)], tx = q[0] - o2[0], ty = q[1] - o2[1], tz = q[2] - o2[2], l = Math.hypot(tx, ty) || 1, sx = -ty / l, sy = tx / l; if (l < .02) { sx = 1; sy = 0; } var e = i ? 1 : -1, nn = [sy * tz, -sx * tz, l], m = Math.hypot(nn[0], nn[1], nn[2]) || 1; V(p[0] + sx * w * e * (sx < 0 ? -1 : 1), p[1] + sy * w * e * (sx < 0 ? -1 : 1), Math.min(p[2], Math.max(FL + .012, Q.R.z[N] - .12)), -nn[0] / m, nn[1] / m, nn[2] / m, .5, .5, i ? 1 : .93); }); });
    // 夾在書裡的小紙條
    if (S.slip > .01) job({ x: S.note.tex, c: 'paper', two: 1 }, function () { var x0 = .52, w = .56, len = .82; grid(6, 1, function (i, j) { var s = j / 6 * len * S.slip, z = Q.R.z[N] - .03 - .22 * s * s, y = y0 - s + .02; V(x0 + w * i + s * .05, y, z, 0, -.4 * s, 1, i, 1 - j / 6, j ? 1 : .6); }); });
  }
  function tabAt(Q, i) { var f = clamp(1 - (.09 + i * .115) / HT, .03, 1), top = Q.R.z[N], z = Math.min(BZ + HT * f, top - .012 - i * .012 * ss(.3, .8, Q.o)), x = mix(Q.bx + PW, Q.R.x[N], clamp((z - BZ) / Math.max(.05, top - BZ), 0, 1)) - 1.45, on = S.press === i ? .05 : 0; return { y: 1.62 - i * .54, z: z, x0: 1.55 + .06 - .31 + x + on, x1: 1.55 + .06 + .31 + x + on }; }

  // 書籤帶
  var bez = function (a, b, c, d, n) { var r = []; for (var k = 0; k <= n; k++) { var t = k / n, u = 1 - t; r.push([0, 1, 2].map(function (q) { return u * u * u * a[q] + 3 * u * u * t * b[q] + 3 * u * t * t * c[q] + t * t * t * d[q]; })); } return r; }, ry = -H / 2 + .1;
  var RB = bez([-.72, ry + .3, .05], [-.72, ry - .30, .06], [-.74, ry - .34, FL + .02], [-.62, ry - .62, FL + .02], 12).concat(bez([-.62, ry - .62, FL + .02], [-.50, ry - .9, FL + .02], [-.62, ry - 1.15, FL + .05], [-.36, ry - 1.42, FL + .012], 10).slice(1)), RP = RB.map(function (p) { return p.slice(); }), RA = RB.map(function () { return 0; }), RV = RB.map(function () { return 0; });
  function ribbon(dt) {   // 每一節都追前一節的角度，越尾巴越慢，會晃兩下才停
    var live = false, n = RB.length;
    for (var i = 0; i < n; i++) { var u = i / (n - 1), want = i ? RA[i - 1] : 0, base = S.yaw + S.tilt * .5; if (!i) { RA[0] = base; continue; } var k = mix(620, 210, u), c = mix(40, 13, u), a = (want - RA[i]) * k - RV[i] * c; RV[i] += a * dt; RA[i] += RV[i] * dt; if (Math.abs(RV[i]) > .002 || Math.abs(want - RA[i]) > .0006) live = true; }
    for (i = 0; i < n; i++) { var d = (RA[i] - RA[0]) * 1.25, c2 = Math.cos(d), s2 = Math.sin(d), x = RB[i][0] - RB[8][0], y = RB[i][1] - RB[8][1]; if (i > 8) { RP[i][0] = RB[8][0] + x * c2 - y * s2; RP[i][1] = RB[8][1] + x * s2 + y * c2; } RP[i][2] = RB[i][2]; }
    return live;
  }

  /* ---------- 鏡頭 ---------- */
  var mul = function (a, b) { var r = new Float32Array(16); for (var c = 0; c < 4; c++) for (var k = 0; k < 4; k++) { var s = 0; for (var i = 0; i < 4; i++) s += a[i * 4 + k] * b[c * 4 + i]; r[c * 4 + k] = s; } return r; };
  var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }, dot = function (a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }, crs = function (a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }, nrm = function (a) { var l = Math.hypot(a[0], a[1], a[2]); return [a[0] / l, a[1] / l, a[2] / l]; };
  function look(p, t, up) { var z = nrm(sub(p, t)), x = nrm(crs(up, z)), y = crs(z, x); return { x: x, y: y, z: z, p: p, m: new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, p), -dot(y, p), -dot(z, p), 1]) }; }
  var FO = 66 / 18, C0 = [1.2, -6.3, 10.2], T0 = [.10, .02, -.12], VR = {}, cam = null, view = null, w = 0, h = 0, dpr = 1, cap = 3;
  function proj(fx, fy, sx, sy, ox, oy) { var n = 2, f = 60; return new Float32Array([fx * sx, 0, 0, 0, 0, fy * sy, 0, 0, -ox, -oy, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0]); }
  function layout() {   // 照片是 cover 鋪滿的，3D 要對準照片，所以先算照片落在哪
    w = hero.clientWidth; h = hero.clientHeight; var big = w >= 600, iw = big ? 2200 : 900, ih = 1080, s = Math.max(w / iw, h / ih); VR = { w: iw * s, h: ih * s, x: (w - iw * s) / 2, y: big ? (h - ih * s) / 2 : 0, big: big };
    dpr = Math.min(window.devicePixelRatio || 1, cap); var W = Math.round(w * dpr), Hh = Math.round(h * dpr); if (!(fixed && sized) && (cv.width !== W || cv.height !== Hh)) { cv.width = W; cv.height = Hh; sized = true; } dirty = true;
  }
  var frame = { x: 0, y: 0, k: 0 };
  function aim() {   // 翻開之後書頁要擺在哪：讓開上面的品牌列和下面的查詞紙條；手機打字時鍵盤會蓋掉一半，頁面跟著露出來的地方走
    var y0 = 56, y1 = h - 34 - (VR.big ? 6 : 2), k = Math.min((y1 - y0) / 4.0, (w - 14) / 3.7), spread = w > k * 6.9, y, x;
    if (S.typing) { var r = hero.getBoundingClientRect(), vv = window.visualViewport, top = Math.max(y0, 10 - r.top + (vv ? vv.offsetTop : 0)); if (top > y0 + 4) { y = top + k * 4.0 / 2; } }
    if (y == null) y = (y0 + y1) / 2; x = spread ? w / 2 + k * PW / 2 : w - 8 - k * .5 - k * PW / 2;
    return { x: x, y: y, k: k };
  }
  function camera(Q, dt) {
    var a = aim(), m = ease(S.cam), f = frame; if (!f.k || S.cam < .02) { f.x = a.x; f.y = a.y; f.k = a.k; } var e = 1 - Math.exp(-dt * 9); f.x += (a.x - f.x) * e; f.y += (a.y - f.y) * e; f.k += (a.k - f.k) * e; var live = S.cam > 0 && Math.abs(a.y - f.y) + Math.abs(a.x - f.x) + Math.abs(a.k - f.k) > .15;
    var tilt = 13 * PI / 180, d = VR.h / 2 * FO / f.k, t = [(Q.R.x[2] + Q.R.x[N]) / 2, 0, Q.R.z[N]], u = [0, Math.cos(tilt), Math.sin(tilt)], cx = VR.x + VR.w / 2, cy = VR.y + VR.h / 2, sx = -(f.x - cx) / f.k, sy = (f.y - cy) / f.k; t = [t[0] + sx, t[1] + u[1] * sy, t[2] + u[2] * sy];
    var p = [t[0], t[1] - Math.sin(tilt) * d, t[2] + Math.cos(tilt) * d], mv = function (a, b) { return [0, 1, 2].map(function (i) { return mix(a[i], b[i], m); }); };
    cam = look(mv(C0, p), mv(T0, t), nrm([0, m, 1 - m + .001])); view = mul(proj(FO * 1080 / (VR.big ? 2200 : 900), FO, VR.w / w, VR.h / h, 2 * (VR.x + VR.w / 2) / w - 1, 1 - 2 * (VR.y + VR.h / 2) / h), cam.m); return live;
  }
  var world = null, YAW0 = -9 * PI / 180;
  function model() { var a = S.yaw + mix(YAW0, -.6 * PI / 180, ease(S.cam)), b = S.tilt, c = Math.cos(a), s = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); world = { a: a, m: new Float32Array([c * cb, s * cb, -sb, 0, -s, c, 0, 0, c * sb, s * sb, cb, 0, 0, 0, Math.abs(sb) * 1.75, 1]) }; }

  /* ---------- 畫 ---------- */
  var deskB = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, deskB); (function () { var a = []; [[-24, -14], [24, -14], [24, 30], [-24, 30]].forEach(function (p) { a.push(p[0], p[1], FL, 0, 0, 1, 0, 0, 1); }); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); })(); var deskI = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, deskI); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  var heroV = null, inv = function (c) { return new Float32Array([1 / c[0], 1 / c[1], 1 / c[2]]); }, REF = { cloth: inv(shv(SH.cloth, 0, 0, 1)), paper: inv(shv(SH.paper, 0, 0, 1)), south: inv(shv(SH.paper, Math.sin(YAW0), -Math.cos(YAW0), 0)) }, SHA = { cloth: new Float32Array(SH.cloth), paper: new Float32Array(SH.paper), south: new Float32Array(SH.paper) }, WHITE = new Float32Array([1, 1, 1]), ZERO = new Float32Array(3), NAP = new Float32Array([.006, .043, .058]);
  function bindAttr(b) { gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 36, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 36, 12); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 36, 24); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 36, 32); for (var i = 0; i < 4; i++) gl.enableVertexAttribArray(i); }
  var tex = function (n, u, t) { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(u, n); };
  function render() {
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(.16, .08, .05, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    var u = P.desk.u; gl.useProgram(P.desk.p); bindAttr(deskB); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, deskI); gl.uniformMatrix4fv(u.uV, false, view); gl.uniformMatrix4fv(u.uH, false, heroV); gl.uniform2f(u.uY, Math.cos(world.a), Math.sin(world.a)); gl.uniform1f(u.uO, ss(.35, .95, S.open)); tex(0, u.uX, T.desk); tex(1, u.uK, T.shade); gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    bindAttr(VB); gl.bufferSubData(gl.ARRAY_BUFFER, 0, vb.subarray(0, nv * 9)); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, IB); gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER, 0, ib.subarray(0, ni));
    var last = null, use = function (p) { if (last === p) return; last = p; gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uV, false, view); gl.uniformMatrix4fv(p.u.uM, false, world.m); };
    jobs.forEach(function (j) {
      if (j.p === 'cov') { use(P.cov); var c = P.cov.u; tex(0, c.uX, T.cover); tex(1, c.uK, T.gold); gl.uniform3fv(c.uE, cam.p); gl.uniform1f(c.uG, S.glint + S.yaw * 2.6); gl.uniform2f(c.uQ, 1.1 / IM.gold.naturalWidth, 1.1 / IM.gold.naturalHeight); gl.uniform3fv(c.uS, SHA.cloth); gl.uniform3fv(c.uR, REF.cloth); }
      else { use(P.std); var s = P.std.u; tex(0, s.uX, typeof j.x === 'string' ? T[j.x] : j.x); gl.uniform3fv(s.uS, SHA[j.c]); gl.uniform3fv(s.uR, REF[j.c]); gl.uniform3fv(s.uC, j.t || WHITE); gl.uniform1f(s.uF, j.flip ? -1 : 1); gl.uniform3fv(s.uB, j.x === 'cover' ? NAP : ZERO); }
      if (j.cull) { gl.enable(gl.CULL_FACE); gl.cullFace(j.cull > 0 ? gl.BACK : gl.FRONT); } else gl.disable(gl.CULL_FACE);
      gl.drawElements(gl.TRIANGLES, j.n, gl.UNSIGNED_SHORT, j.at * 2);
    });
  }

  /* ---------- 動 ---------- */
  var tw = [], dirty = true, raf = 0, was = 0, seen = true, slow = 0, frames = 0, cut = false, sized = false, fixed = 'GestureEvent' in window && 'ontouchstart' in window;   // fixed：手機 Safari 核心的畫布中途換大小可能會不見，開頭定了就不換（轉橫時由瀏覽器拉伸，比例照頁面算，不會變形）
  function tween(ms, fn, e, done, wait) { var t = { t: -(wait || 0), ms: ms, fn: fn, e: e || ease, done: done }; tw.push(t); wake(); return t; }
  function kill(t) { var i = tw.indexOf(t); if (i >= 0) tw.splice(i, 1); }
  function wake() { if (!raf && seen && !dead && !document.hidden) { was = 0; raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0; if (dead) return; var dt = was ? Math.min(.09, (now - was) / 1000) : 1 / 60, real = was ? now - was : 16; was = now;
    tw.slice().forEach(function (t) { t.t += dt * 1000; if (t.t < 0) return; var k = clamp(t.t / t.ms, 0, 1); t.fn(t.e(k), k); if (k >= 1) { kill(t); if (t.done) t.done(); } });
    var live = tw.length > 0, D = S.drag;
    if (D && D.kind === 'yaw') { S.yaw += (D.yaw - S.yaw) * (1 - Math.exp(-dt * 18)); S.tilt += (D.yaw * -.24 - S.tilt) * (1 - Math.exp(-dt * 14)); S.vy = 0; live = live || Math.abs(D.yaw - S.yaw) > .0004; }
    else if (S.yaw || S.tilt) { var a = -S.yaw * 34 - S.vy * 11.8; S.vy += a * dt; S.yaw += S.vy * dt; S.tilt += (0 - S.tilt) * (1 - Math.exp(-dt * 6)); if (Math.abs(S.yaw) < .0004 && Math.abs(S.vy) < .002 && Math.abs(S.tilt) < .0004) S.yaw = S.tilt = S.vy = 0; live = true; }
    if (ribbon(dt)) live = true; model(); var Q = pose(); S.Q = Q; if (camera(Q, dt)) live = true;
    if (live || dirty) { if (cut) { cut = false; layout(); } dirty = false; build(Q); render(); }   // 換大小會把畫布清空，要在同一格馬上畫回去
    if (live) { frames++; if (real > 30) slow++; if (frames > 40) { if (slow > 24 && cap > 1 && !fixed) { cap = cap > 2 ? 2 : cap > 1.5 ? 1.5 : 1; cut = true; } frames = slow = 0; } raf = requestAnimationFrame(tick); } else was = 0;
    if (dirty && !raf) wake();
  }

  /* ---------- 翻 ---------- */
  var leftOf = function (x) { return page('d', x.at != null ? Math.max(0, x.at - 4) : Math.max(0, x.i - 4)); }, pageOf = function (x) { return x.at != null ? page('s', x) : page('w', x); }, posOf = function (x) { return x.at != null ? x.at : x.i; };
  var cur = null, want = null, hist = [], live = document.getElementById('book-say'), prepT = 0;
  function prep() { clearTimeout(prepT); prepT = setTimeout(function () { if (S.mode !== 'open' || S.leaves.length || !cur) return; var n = nextOf(cur); pageOf(n); leftOf(n); if (hist.length) pageOf(hist[hist.length - 1]); }, 260); }
  function settle(x) { cur = x; S.R = pageOf(x); S.L = leftOf(x); S.newL = S.R2 = null; S.leaves = []; S.mode = 'open'; dirty = true; if (live) live.textContent = x.at != null ? x.n : x.n + '。' + x.one; prep(); idle(); if (want && want !== cur) { var t = want; want = null; flip(t); } else { var f = S.then; want = null; S.then = null; if (f) f(); } }
  function flip(x, o) {   // 翻到 x：遠的多翻幾張，近的一張
    o = o || {}; if (S.mode === 'busy') { want = x; return; } if (x === cur) { if (S.then) { var f = S.then; S.then = null; f(); } return; }
    S.mode = 'busy'; S.curl = 0; var newL = leftOf(x), R = pageOf(x); S.newL = newL; S.R2 = R; when([newL, R].concat(S.gen), function () { run(x, o, newL, R); });
  }
  function run(x, o, newL, R) {
    var d = cur ? posOf(x) - posOf(cur) : 1, dir = o.dir || (d < 0 ? -1 : 1), n = o.n || (x === nextOf(cur || today) && !o.fast ? 1 : clamp(2 + Math.round(Math.abs(d) / 9), 3, 7)), pv = pvOf(x), pv0 = S.pv, L = [], i, gap = n > 1 ? 62 : 0, ms = n > 1 ? 430 : 620; if (x === cur) return settle(x);
    for (i = 0; i < n; i++) L.push({ t: dir > 0 ? 0 : 1, dir: dir, skew: 1, f: S.gen[i % 4], b: S.gen[(i + 2) % 4] });
    if (dir > 0) { L[0].f = S.R; L[n - 1].b = newL; S.R = R; S.newL = newL; } else { L[0].b = S.L.kind === 'e' ? L[0].b : S.L; L[n - 1].f = R; S.L = newL; }
    S.leaves = L; L.forEach(function (l, i) { tween(ms + (i === n - 1 && n > 1 ? 240 : 0), function (k) { l.t = dir > 0 ? k : 1 - k; }, n > 1 ? soft : ease, i === n - 1 ? function () { settle(x); } : null, i * gap); });
    tween(ms + gap * n, function (k) { S.pv = mix(pv0, pv, k); }, soft);
  }
  var pvOf = function (x) { return .08 + .4 * posOf(x) / words.length; };
  function open(x) {   // 翻開封面：第一頁是書名頁，跟著再翻幾張停在那個詞
    if (S.mode !== 'shut') return flip(x); S.mode = 'busy'; clearTimeout(idleT); tw = []; S.glint = -1.6; hist = []; cur = null; S.R = page('t'); S.L = S.end; S.pv = .06; pageOf(x); leftOf(x); hero.classList.add('open');
    var o0 = S.open, s0 = S.slip, off = false; tween(1050, function (k, t) { S.open = mix(o0, 1, k); if (t > .58 && !off) { off = true; riffle(); } }, function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2.4) / 2; }); tween(1250, function (k) { S.cam = k; }, function (t) { return t; }); tween(380, function (k) { S.slip = s0 * (1 - k); }, soft);
    function riffle() { S.mode = 'open'; var t = want || x; want = null; cur = null; flip(t, { n: 4, dir: 1, fast: 1 }); }   // 封面過了一半，裡面的紙才跟著翻
  }
  function close() { if (S.mode !== 'open') return; S.mode = 'busy'; S.curl = 0; cur = null; hist = []; S.R = page('t'); S.L = S.end; hero.classList.remove('open'); if (live) live.textContent = ''; var p0 = S.pv; tween(900, function (k) { S.open = 1 - k; S.pv = mix(p0, .06, k); }); tween(1050, function (k) { S.cam = 1 - k; }, function (t) { return t; }, function () { S.mode = 'shut'; S.L = null; }); tween(400, function (k) { S.slip = k; }, soft, null, 800); }
  function next() { if (S.mode !== 'open') return; hist.push(cur); if (hist.length > 60) hist.shift(); flip(nextOf(cur), { n: 1, dir: 1 }); }
  function back() { if (S.mode !== 'open') return; if (!hist.length) return close(); flip(hist.pop(), { n: 1, dir: -1 }); }
  function link(id) { var a = document.createElement('a'); a.href = '#' + id; a.hidden = true; hero.appendChild(a); a.click(); hero.removeChild(a); }   // 交給 page.js：改網址、捲過去、標起來
  function section(i) { var s = secs[i]; S.then = function () { setTimeout(function () { if (cur === s) link(s.key); }, 260); }; if (cur && cur !== s) hist.push(cur); if (S.mode === 'shut') open(s); else if (S.mode === 'busy') want = s; else flip(s, { fast: 1 }); }

  // 沒人碰的時候：封面掀一下、光掃過燙金；翻開後是右下角翹一下。做幾次就停，不會一直動
  var idleT = 0, hints = 0;
  function idle(ms) { clearTimeout(idleT); if (hints >= 4) return; idleT = setTimeout(function () { if (S.drag || !seen || document.hidden || S.typing) return idle(4000); hints++; hint(); idle(6500); }, ms || 3200); }
  function hint() {
    if (S.mode === 'shut') { S.R = page('t'); tween(1900, function (k, t) { S.open = .105 * Math.pow(Math.sin(PI * Math.pow(t, .72)), 1.5); }, null, function () { if (S.mode === 'shut') S.open = 0; }); tween(1500, function (k, t) { S.glint = mix(-.45, 1.75, t); }, null, function () { S.glint = -1.6; }, 120); }
    else if (S.mode === 'open') tween(1500, function (k, t) { S.curl = Math.sin(PI * t) * .9; }, null, function () { S.curl = 0; });
  }
  function touched() { hints = Math.max(hints, S.mode === 'shut' ? 3 : 2); }

  /* ---------- 手指 ---------- */
  function ray(px, py) { var x = ((px - VR.x) / VR.w * 2 - 1) * (VR.big ? 2200 : 900) / 1080 / FO, y = (1 - (py - VR.y) / VR.h * 2) / FO, d = [0, 1, 2].map(function (i) { return cam.x[i] * x + cam.y[i] * y - cam.z[i]; }); return function (z) { var k = (z - cam.p[2]) / d[2], X = cam.p[0] + d[0] * k, Y = cam.p[1] + d[1] * k, c = Math.cos(world.a), s = Math.sin(world.a); return [X * c + Y * s, -X * s + Y * c]; }; }
  function hit(px, py) {
    var r = ray(px, py), Q = S.Q, i, p, m = .09;
    if (S.open < .5) { p = r(TOP); if (p[0] > -1.8 && p[0] < 1.57 && Math.abs(p[1]) < H / 2) return { at: 'cover' }; }
    else { p = r(Q.R.z[N]); if (p[0] > Q.R.x[0] && p[0] < Q.R.x[N] && Math.abs(p[1]) < PH / 2) return { at: 'right', u: (p[0] - Q.R.x[0]) / (Q.R.x[N] - Q.R.x[0]) * VW, v: (.5 - p[1] / PH) * VH }; }
    for (i = 0; i < 7; i++) { var t = tabAt(Q, i); p = r(t.z); if (p[0] > t.x0 && p[0] < t.x1 + .3 && Math.abs(p[1] - t.y) < .27) return { at: 'tab', i: i }; }
    if (S.open < .5) { p = r(-.1); if (p[0] > -1.95 && p[0] < 1.7 && p[1] > -3.1 && p[1] < 2.3) return { at: 'cover' }; return { at: 'desk' }; }
    p = r(Q.L.z[N >> 1]); if (p[0] < Q.R.x[0] && p[0] > Q.L.x[N] && Math.abs(p[1]) < PH / 2 + m) return { at: 'left' }; return { at: 'desk' };
  }
  var pos = function (e) { var b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  function down(e) { if (e.button || S.drag || dead) return; var p = pos(e), k = hit(p[0], p[1]); S.drag = { id: e.pointerId, x: p[0], y: p[1], t: e.timeStamp, k: k, kind: '', v: 0, lx: p[0], lt: e.timeStamp }; if (k.at === 'tab') { S.press = k.i; dirty = true; wake(); } }
  function move(e) {
    var D = S.drag; if (!D) { if (e.pointerType === 'mouse' && S.mode === 'shut') { var q = pos(e); hero.style.cursor = hit(q[0], q[1]).at === 'desk' ? '' : 'pointer'; } else if (e.pointerType === 'mouse') { q = pos(e); hero.style.cursor = hit(q[0], q[1]).at === 'desk' ? '' : 'pointer'; } return; }
    if (e.pointerId !== D.id) return; var p = pos(e), dx = p[0] - D.x, dy = p[1] - D.y;
    if (!D.kind) { if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 9) D.kind = 'none'; return; } S.press = -1; touched(); try { cv.setPointerCapture(D.id); } catch (x) { /* 舊瀏覽器 */ }
      if (S.mode === 'shut') { D.kind = 'yaw'; tw = []; S.glint = -1.6; clearTimeout(idleT); var o0 = S.open; if (o0) tween(160, function (k) { S.open = o0 * (1 - k); }, soft); } else if (S.mode === 'open' && !S.leaves.length) { D.kind = 'turn'; D.dir = dx < 0 ? 1 : -1; D.x = p[0]; dx = 0; if (!turn(D)) { D.kind = 'none'; return; } } else D.kind = 'none'; }
    if (D.kind === 'yaw') { var m = 30 * PI / 180; D.yaw = m * Math.tanh(dx / 330 / m * 1.0); wake(); }
    if (D.kind === 'turn') { var k = clamp(-dx * D.dir / (frame.k * PW * 1.05), 0, 1); D.l.t = D.dir > 0 ? k : 1 - k; S.pv = mix(D.p0, D.p1, k); dirty = true; wake(); }
    if (e.timeStamp > D.lt) { D.v = mix(D.v, (p[0] - D.lx) / (e.timeStamp - D.lt), .6); D.lx = p[0]; D.lt = e.timeStamp; }
  }
  // 手指捏著翻：往左是下一個，往右是上一個
  function turn(D) {
    var x = D.dir > 0 ? nextOf(cur) : hist[hist.length - 1]; if (!x) { close(); return false; } clearTimeout(idleT); tw = []; S.curl = 0;
    D.to = x; D.p0 = S.pv; D.p1 = pvOf(x); D.l = { t: D.dir > 0 ? 0 : 1, dir: D.dir, skew: 1.6 }; D.R = S.R; D.L = S.L; var nl = leftOf(x), R = pageOf(x);
    if (D.dir > 0) { D.l.f = S.R; D.l.b = nl; S.R = R; S.newL = nl; } else { D.l.b = S.L; D.l.f = R; S.L = nl; } S.leaves = [D.l]; S.mode = 'hand'; return true;
  }
  function up(e) {
    var D = S.drag; if (!D || e.pointerId !== D.id) return; S.drag = null; S.press = -1; dirty = true; wake();
    if (D.kind === 'turn') { var l = D.l, k = D.dir > 0 ? l.t : 1 - l.t, go = e.type !== 'pointercancel' && (k > .42 || -D.v * D.dir > .35), k0 = k, p0 = S.pv; tween(mix(180, 460, go ? 1 - k : k), function (q) { var v = mix(k0, go ? 1 : 0, q); l.t = D.dir > 0 ? v : 1 - v; S.pv = mix(p0, go ? D.p1 : D.p0, q); }, out, function () { if (go) { if (D.dir > 0) hist.push(cur); else hist.pop(); settle(D.to); } else { S.R = D.R; S.L = D.L; S.leaves = []; S.newL = null; S.mode = 'open'; idle(); } }); return; }
    if (D.kind === 'yaw') { idle(6000); return; }
    if (D.kind || e.type === 'pointercancel' || e.timeStamp - D.t > 700) return; touched();
    var K = D.k; if (K.at === 'tab') return section(K.i); if (S.mode === 'shut') { if (K.at === 'cover') open(today); return; } if (S.mode !== 'open') return;
    if (K.at === 'desk') return close(); if (K.at === 'left') return back(); if (cur.at != null) return link(cur.key); if (K.v > 352 && K.u < 140) return link(cur.key); next();
  }

  /* ---------- 開始 ---------- */
  function aimDesk(big) { var m = big ? 1.2 : 1.3; heroV = mul(proj(FO / m * 1080 / (big ? 2200 : 900), FO / m, 1, 1, 0, 0), look(C0, T0, [0, 0, 1]).m); }   // 木紋那張圖是用這個鏡頭拍的
  function start() {
    var A = ART.f, big = wide(), L = { desk: big ? A.deskW : A.desk, cover: A.cover, gold: A.gold, shade: A.shade, tab: A.tab, edge: A.edge, paper: A.paper }, ks = Object.keys(L), fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("900 40px 'OX Ming'", '字典'), document.fonts.load("600 17px 'OX Ming'", '字典'), document.fonts.load("40px 'OX Hand'", '翻開')]) : Promise.resolve();
    Promise.all(ks.map(function (k) { return img(L[k]).then(function (i) { return i.decode ? i.decode().then(function () { return i; }, function () { return i; }) : i; }); }).concat(fonts)).then(function (r) {
      if (dead) return; ks.forEach(function (k, i) { IM[k] = r[i]; if (k !== 'paper') T[k] = upload(gl.createTexture(), r[i], { rep: k === 'edge' && two }); });
      T.white = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T.white); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255])); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
      layout(); pageW = clamp(Math.round(aim().k * PW * dpr), 420, 1024); aimDesk(big);
      S.end = page('e'); S.note = page('n'); S.R = page('t'); S.gen = [10, 34, 58, 82].map(function (i) { return page('d', i); });
      when([S.end, S.note, S.R], function () {
      hero.insertBefore(cv, hero.firstChild); hero.classList.add('live'); wake();
      cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); hero.addEventListener('contextmenu', function (e) { if (e.target === cv) e.preventDefault(); }); cv.addEventListener('touchstart', function (e) { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
      requestAnimationFrame(function () { requestAnimationFrame(function () { cv.style.opacity = 1; }); }); idle(1100);
      var rs = 0, lw = hero.clientWidth, lh = hero.clientHeight; window.addEventListener('resize', function () { clearTimeout(rs); if (hero.clientWidth === lw && hero.clientHeight === lh) { dirty = true; return wake(); } lw = hero.clientWidth; lh = hero.clientHeight; if (wide() !== big) { big = wide(); img(big ? A.deskW : A.desk).then(function (i) { if (dead) return; upload(T.desk, i); aimDesk(big); layout(); wake(); }); return; } layout(); wake(); });
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) { dirty = true; wake(); } }).observe(hero);
      document.addEventListener('visibilitychange', function () { if (!document.hidden) { dirty = true; wake(); } });
      var bump = function () { if (S.typing) { dirty = true; wake(); } }; window.addEventListener('scroll', bump, { passive: true }); if (window.visualViewport) { visualViewport.addEventListener('resize', bump); visualViewport.addEventListener('scroll', bump); }
      window.OXBook = {
        find: function (id) { var x = byId[id]; if (!x) return false; touched(); if (S.mode === 'shut') open(x); else if (S.mode === 'open') { if (x !== cur) { if (cur) hist.push(cur); flip(x, { fast: 1 }); } } else want = x; return true; },
        typing: function (on) { S.typing = on; dirty = true; wake(); },
        near: function () { var r = hero.getBoundingClientRect(); return r.bottom > h * .42; },
        S: S,
      };
      pageOf(today); leftOf(today); });
      ['open', 'next', 'back'].forEach(function (k) { var b = document.querySelector('[data-book="' + k + '"]'); if (b) { b.hidden = false; b.addEventListener('click', function () { if (k === 'open') { if (S.mode === 'shut') open(today); } else if (k === 'next') { if (S.mode === 'shut') open(today); else next(); } else back(); }); } });
    }).catch(function (e) { if (window.console) console.warn('字典 3D 沒有開', e && e.message); });
  }
  var go = function () { if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 }); else setTimeout(start, 300); };
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go);
})();
