/* OX 官網背景：K 線之城（12/10 第六版）
   一個「每一點都算光」的世界（跟舊官網黑洞同一種做法）。
   第六版：
   1. 背景一直亮著：內容卡片上來只暗一點點，不再整片退黑
   2. 每一頁是一個不同的地方（水晶大道、階梯、包著光的水晶、大門、計數器、一根傳一圈、水面、漲勢），不是同一座城換角度
   3. 只有第一次離開首屏會鑽進一根水晶 K 棒。之後換頁，同一批 K 棒降下去、再升成下一個地方的樣子，每一頁換過去的方向都不一樣（WAY），不閃光
   4. 首屏中間是一顆正常比例、會轉、可以用手撥的水晶立方體，每一面是 OX 的一樣東西，點一下就去看
   規矩不變：背景自己演，滑動只決定「現在到第幾頁」；整頁只有一支著色器，不載別的東西。
   畫法：一張 128×64 的小圖存每根 K 棒的開收高低，著色器沿著格子找光線打到哪一根，再算玻璃、反光、地面倒影和霧；
   「每個地方」是 form() 把同一批格子排成不同的樣子（每一格的東西不能超出自己那一格，不然光線會漏掉它）。 */
(function () {
  'use strict';
  var cv = document.getElementById('city');
  if (!cv) return;
  var root = document.documentElement;
  // 12/24 首頁：開 3D 要跟顯示卡要東西，慢的手機會卡一下，所以等第一眼畫出來再開（底下的靜態圖一直都在）。會員、報名頁有自己的時間點，照舊馬上開
  if (cv.getAttribute('data-place')) boot(); else requestAnimationFrame(function () { setTimeout(boot, 0); });
  function boot() {
  var gl = null;
  try { gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' }); } catch (e) { }
  if (!gl) { root.setAttribute('data-city', 'off'); return; }
  // 12/24 會員、報名頁也用這支：畫布上寫 data-place＝固定在哪個地方（不照滑動換頁）、data-gold＝金色水晶
  var FIX = cv.getAttribute('data-place') || '', AU = cv.hasAttribute('data-gold'), HOLD = 0, RUSH = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var CUBE = /[?&]cube=[012]/.test(location.search);
  var FS = [
    'precision highp float;', CUBE ? '#define CUBE' : '',
    'uniform vec2 uRes;uniform float uTime;uniform vec3 uCam;uniform float uPitch;uniform float uYaw;',
    'uniform float uLit;uniform vec2 uLitC;uniform float uModeR;uniform float uMode;uniform float uDim;uniform float uDawn;',
    'uniform vec3 uTop;uniform vec3 uHor;uniform vec3 uGlow;uniform vec3 uUp;uniform vec3 uDn;uniform vec3 uUpM;uniform vec3 uDnM;',
    'uniform sampler2D uData;uniform float uFocus;uniform float uAp;',
    // 首屏那根巨大的水晶 K 棒：uG＝（在多遠 z、底、頂、有沒有），uGf＝（光灌到多高、灌滿了沒、整體多亮、影線頂），uGs＝（哪幾排的小棒要讓位：從第幾排、到第幾排、縮到剩多少）
    'uniform vec4 uG;uniform vec4 uGf;uniform vec3 uGs;uniform vec2 uGr;',
    // 第六版：uForm＝現在是哪個地方，uFa＝（那個地方釘在第幾排／首屏是立方體在多遠、鏡頭在第幾排、到這裡幾秒了），uGw＝巨棒半寬，uGz＝巨棒腳邊讓位的範圍（左右各幾格），
    // uFace＝巨棒是首屏那顆立方體（每面有圖），uFi＝四個側面各貼大圖裡的第幾格，uWet＝地面是水，uCoreC＝水晶裡包著的光
    'uniform float uForm;uniform vec3 uFa;uniform float uGw;uniform float uGz;uniform float uFace;uniform vec4 uFi;uniform sampler2D uFaces;uniform float uWet;uniform vec3 uCoreC;uniform float uSty;',
    // 換頁：uTr＝（換到幾成 0～1、哪一種換法、正在換嗎），uFb／uFc＝換之前的那個地方（跟 uForm／uFa 一樣的意思）
    'uniform vec3 uTr;uniform float uFb;uniform vec3 uFc;',
    // 12/23 柱子換淺色。uHl 邊上最亮的光、uWp 亮到最後往哪個白、uEg 邊上的光、uUq／uDq 漲跌柱子暗處的顏色、uCr＝（玻璃自己多亮、發光倍數、多透、照在地上的光）、uKg 這一段整體幾成亮
    'uniform vec3 uHl;uniform vec3 uWp;uniform vec3 uEg;uniform vec3 uUq;uniform vec3 uDq;uniform vec4 uCr;uniform float uKg;uniform vec3 uRt;uniform vec3 uVt;',
    // 淺色的柱子，暗的地方要留飽和的藍，亮的地方才是淺色；不然淺色一暗就變灰。KQ＝0 是原本的算法（會員那邊）
    '#define KQ min(uCr.z*1.6,1.)',
    'vec3 rmp(vec3 s,vec3 b,bool up){s*=mix(1.,uKg,KQ);float i=max(s.r,max(s.g,s.b));return mix(s,i*mix(up?uUq:uDq,b/max(max(b.r,max(b.g,b.b)),1e-3),smoothstep(.03,.6,i)),KQ);}',
    // 這條視線第一個碰到的東西有多遠（給景深用）
    'float gD;float fLit;',
    '#define CX 2.0',
    '#define CZ 2.6',
    '#define YS 10.0',
    '#define YTOP 10.1',
    '#define FAR 92.0',
    '#define FOGK 0.034',
    '#define BW 0.29',
    '#define BD 0.29',
    '#define FIN .86',
    '#define GCH 2.2',
    '#define GFT .3',
    '#define GIN .16',
    '#define BND 1.6',
    '#define GPL .25',
    '#define CHW .011',
    '#define CHD .0014',
    '#define IOR 1.5',
    '#define SGA 1.0',
    '#define SGB .14',
    '#define GLW 1.15',
    '#define GLK 5.5',
    '#define BKE .8',
    '#define KL1 1.15',
    '#define KL2 .9',
    '#define KLO .8',
    '#define KW .18',
    '#define CRN 1.1',
    '#define UA .012',
    '#define UB .09',
    '#define DA .015',
    '#define DB .13',
    '#define RM0 .75',
    '#define RM1 1.8',
    '#define FA0 18.',
    '#define FA1 60.',
    '#define FUA .05',
    '#define FUB .9',
    '#define FUK 2.0',
    '#define F0 .07',
    '#define EDK .6',
    '#define FCP 1.4',
    '#define FCX .4',
    '#define TIRK .15',
    '#define PNL 0.',
    '#define HOT .9',
    '#define FHK 8.',
    '#define FHT 2.2',
    '#define NS 66',
    'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'vec4 candle(vec2 c){return texture2D(uData,(c.yx+.5)/vec2(128.,64.))*YS;}',
    // 一塊從地面長到 h 的水晶（沒有影線）
    'vec4 blk(float h,bool up){return up?vec4(.02,h,h,.02):vec4(h,.02,h,.02);}',
    // 這一格在「現在這個地方」放什麼：回傳開收高低（全 0＝空的），hw＝半寬半深，off＝在格子裡往哪邊挪，fLit＝這一根自己的亮度倍數
    'float gF;vec3 gA;',
    'vec4 form0(vec2 c,out vec2 hw,out vec2 off){',
    '  hw=vec2(BW,BD);off=vec2(0.);fLit=1.;vec4 cd=candle(c);',
    '  if(gF<.5)return cd;',
    '  float sx=c.x+.5,ax=abs(sx),rr=c.y+.5-gA.y,ar=c.y-gA.x;vec2 hc=vec2(c.x,mod(c.y,128.));float rn=h21(hc+5.);',
    // 1 水晶大道：兩排高柱夾著一條路，柱子中間隔一根矮的
    '  if(gF<1.5){',
    // 12/11 大道兩邊不再留空帶：高柱中間補一排矮一點的牆，第二排是中高的水晶，再外面就是城
    '    if(ax>2.)return cd;',
    '    if(ax>1.){hw=vec2(.8,1.1);return blk(2.4+rn*4.2,rn>.18);}',
    '    float m3=mod(c.y,3.);if(m3<.5){hw=vec2(.42);off.x=sign(sx)*.56;return blk(9.7,true);}',
    '    hw=vec2(.3,.9);off.x=sign(sx)*.68;return blk(1.6+rn*2.2,true);',
    '  }',
    // 2 水晶階梯：每一排是一階，越遠越高（跟著鏡頭走，所以一直在往上爬）
    '  if(gF<2.5){hw=vec2(.95,1.24);return blk(clamp(.3+max(rr,0.)*.62+step(3.,ax)*rn*2.6,.04,9.7),true);}',
    // 3 包著光的水晶：疏疏的大塊水晶，每塊中間有一團暖光
    '  if(gF<3.5){',
    '    if(mod(c.x+2.,3.)<.5&&mod(c.y+floor((c.x+2.)/3.),2.)<.5){hw=vec2(.62);return blk(2.6+rn*4.4,true);}',
    '    return vec4(0.);',
    '  }',
    // 4 水晶大門：一道牆、兩根門柱、兩片門；到了以後門往兩邊打開
    '  if(gF<4.5){',
    '    if(abs(ar)<.5){',
    '      if(ax<1.){hw=vec2(.5);off.x=sign(sx)*.47;return blk(9.8,true);}',
    '      hw=vec2(.97,.34);return blk(5.6+rn*2.4,false);',
    '    }',
    '    if(abs(ar-1.)<.5&&ax<1.){float o=smoothstep(.6,3.4,gA.z);hw=vec2(.485,.1);off=vec2(-sign(sx)*mix(.515,-.45,o),-1.);return blk(8.6,true);}',
    '    if(ar<0.&&ar>-13.){if(ax<2.)return vec4(0.);if(ax<3.){if(mod(c.y,2.)<.5){hw=vec2(.2);return blk(2.4,true);}return vec4(0.);}}',
    '    return cd;',
    '  }',
    // 5 計數器：從上面看，每一根從 0 一格一格往上數
    '  if(gF<5.5){float g=clamp(gA.z*.45-h21(hc+1.)*1.1,0.,1.);g=floor(g*12.+.001)/12.;return blk(max(cd.r,cd.g)*.8*g,true);}',
    // 6 一根傳一圈：中間一根，外面兩圈，光繞著圈一根傳一根
    '  if(gF<6.5){',
    '    vec2 pc=(c+.5)*vec2(CX,CZ)-vec2(1.,(gA.x+.5)*CZ);float r=length(pc);',
    '    if(c.x==0.&&abs(ar)<.5){hw=vec2(.42);fLit=1.5;return blk(6.4,true);}',
    '    if(r>10.5){if(pc.y>8.)return cd;return vec4(0.);}',
    '    float an=atan(pc.y,pc.x);',
    '    for(int i=0;i<2;i++){',
    '      float R=i==0?3.6:6.4,N=i==0?7.:12.;float kk=floor(an/6.2832*N+.5);float a2=kk/N*6.2832;vec2 o=vec2(cos(a2),sin(a2))*R-pc;',
    '      if(abs(o.x)<1.&&abs(o.y)<1.3){hw=vec2(.26);off=clamp(o,vec2(-.72,-1.02),vec2(.72,1.02));float ph=fract(kk/N);fLit=.5+1.2*exp(-fract(uTime/4.2+(i==0?-ph:ph))*4.);return blk(i==0?3.2:4.6,true);}',
    '    }',
    '    return vec4(0.);',
    '  }',
    // 7 水面：中間空出一片水，兩邊的城倒映在上面
    '  if(gF<7.5){if(ax<2.)return vec4(0.);return cd;}',
    // 8 漲勢：全部是漲的，越遠越高，一路漲到天亮
    '  if(gF<8.5){float k=min(.25+max(rr,0.)*.032,1.);cd*=k;cd.rg=vec2(min(cd.r,cd.g),max(cd.r,cd.g));return cd;}',
    // 9 首屏：立方體前後空出一條大道（從鏡頭到它後面一點），它滑到哪、哪裡的 K 棒就讓開，過了再長回來
    '  if(ax<2.)cd*=smoothstep(2.6,7.5,(c.y+.5)*CZ-gA.x);',
    '  return cd;',
    '}',
    // 這一格第幾個換（0 最先、1 最後）：1 由近到遠、2 中間往兩邊、3 左到右、4 一圈圈往外、5 東一根西一根、6 由遠到近、7 隔一根換一根、8 左排往前右排往後、9 從腳下斜斜散開
    'float wave(vec2 c){float w=uTr.y,z=(c.y+.5)*CZ-uCam.z,zz=clamp(z/46.,0.,1.),sx=(c.x+.5)/9.,ax=abs(sx),d;',
    '  if(w<1.5)d=zz;else if(w<2.5)d=ax*.8+zz*.2;else if(w<3.5)d=.5+sx*.5;else if(w<4.5)d=length(vec2(sx*18.,z-24.))/28.;',
    '  else if(w<5.5)d=h21(vec2(c.x,mod(c.y,128.))+9.);else if(w<6.5)d=1.-zz;else if(w<7.5)d=mod(c.x+c.y,2.)*.6+zz*.4;',
    '  else if(w<8.5)d=sx<0.?zz:1.-zz;else d=(ax+zz)*.6;',
    '  return clamp(d,0.,1.);}',
    // 換頁的時候：輪到的那一格先降到地面，再升成新的樣子（降到底才換，所以看不到跳）
    'vec4 form(vec2 c,out vec2 hw,out vec2 off){',
    '  float q=1.;if(uTr.z>.5)q=clamp((uTr.x-wave(c)*.58)/.42,0.,1.);',
    '  float n=step(.5,q);gF=mix(uFb,uForm,n);gA=mix(uFc,uFa,n);',
    '  float k=abs(q*2.-1.);return form0(c,hw,off)*(k*k*(3.-2.*k));',
    '}',
    // 巨棒是斜斜站著、慢慢自轉的（正對著看只看得到一面，像一片板子）：gin＝世界方向轉成它自己的方向，gout＝轉回來
    'vec3 gin(vec3 p){return vec3(uGr.x*p.x-uGr.y*p.z,p.y,uGr.y*p.x+uGr.x*p.z);}',
    'vec3 gout(vec3 p){return vec3(uGr.x*p.x+uGr.y*p.z,p.y,-uGr.y*p.x+uGr.x*p.z);}',
    // 天空：上面深、地平線有一條飽和的光帶，正前方最亮
    'vec3 sky(vec3 rd){',
    '  float h=max(rd.y,0.);',
    '  vec3 c=mix(uHor,uTop,pow(h,.3));',
    '  float az=rd.x/max(length(rd.xz),1e-3);',
    '  float ce=exp(-az*az*5.);',
    '  c+=uGlow*exp(-h*44.)*(.05+.95*ce)*.34;',
    '  c+=mix(uGlow,vec3(.5,.8,1.),.06+.3*ce*ce*ce*ce)*exp(-h*210.)*(.06+.94*ce)*.6;',
    '  c+=mix(uGlow,vec3(.5,.8,1.),.12)*exp(-(h*h*520.+az*az*30.))*uDawn*.8;',
    '  return c;',
    '}',
    'vec3 skyStars(vec3 rd){',
    '  vec3 c=sky(rd);',
    '  vec2 q=rd.xz/(rd.y+.35)*46.;vec2 id=floor(q);float r=h21(id);',
    '  vec2 f=fract(q)-.5-(vec2(h21(id+7.),h21(id+13.))-.5)*.7;',
    '  float s=step(.9,r)*smoothstep(.07,.0,length(f))*smoothstep(.05,.35,rd.y);',
    '  c+=vec3(.8,.9,1.)*s*.8*(.45+.55*sin(uTime*(1.+r*3.)+r*50.))*(1.-uDawn*.7);',
    '  return c;',
    '}',
    'float box(vec3 ro,vec3 ird,vec3 c,vec3 he,out vec3 n,out vec3 nb,out float tf){',
    '  vec3 a=(c-he-ro)*ird,b=(c+he-ro)*ird;vec3 mn=min(a,b),mx=max(a,b);',
    '  float tn=max(max(mn.x,mn.y),mn.z);tf=min(min(mx.x,mx.y),mx.z);',
    '  n=-sign(ird)*step(mn.yzx,mn.xyz)*step(mn.zxy,mn.xyz);',
    '  nb=step(mx.xyz,mx.yzx)*step(mx.xyz,mx.zxy);',
    '  return (tn>tf||tn<0.)?-1.:tn;',
    '}',
    // 這根亮了沒：燈從 uLitC 往外一圈圈傳出去，每根慢半拍不一樣
    'float litOf(vec2 cell,vec2 cc,out float flash){',
    '  float d=length(cc-uLitC)+h21(cell)*5.;',
    '  flash=exp(-pow((d-uLit)*.28,2.));',
    '  return smoothstep(uLit,uLit-4.,d);',
    '}',
    'vec3 baseCol(vec4 cd,vec2 cc){',
    '  float m=clamp(uMode*smoothstep(-6.,6.,uModeR-length(cc-uCam.xz)),0.,1.);',
    '  return cd.g>=cd.r?mix(uUp,uUpM,m):mix(uDn,uDnM,m);',
    '}',
    // 反射看到的環境：上面是天（頭頂有一片柔光），下面是地面的藍色餘光
    'vec3 env(vec3 r){',
    '  vec3 c;',
    '  if(r.y>=0.){c=sky(r);c+=uGlow*exp(-r.y*7.)*.22;c+=vec3(.5,.66,1.)*smoothstep(.7,.98,r.y)*.3;}',
    '  else c=mix(uHor*.05+uGlow*.1*exp(r.y*3.),sky(vec3(r.x,0.,r.z))+uGlow*.22,exp(r.y*22.));',
    // 鏡頭後面有幾片柔光：棒子的正面剛好對到的時候，會掃過一層淡淡的光（像櫥窗玻璃映到燈），鏡頭往前飛它就跟著滑過去，不是固定貼在中間的白條
    '  if(r.z<0.){vec2 a=r.xy/(-r.z);c+=mix(uGlow,vec3(.6,.84,1.),.5)*PNL*smoothstep(.3,1.,sin(a.x*9.+1.)*sin(a.y*7.-.5));}',
    '  return c;',
    '}',
    // 兩盞柔光：一盞在頭頂偏後、一盞在左邊。只有磨圓的邊那一小條會反到它們，所以邊上會有一條會跟著鏡頭變亮變暗的光
    'vec3 box2(vec3 r,float v){',
    '  float a=smoothstep(KLO,.97,dot(r,normalize(vec3(-.1,.95,-.3))));',
    '  float b=smoothstep(KLO,.97,dot(r,normalize(vec3(-.95,.05,.25))));',
    '  return mix(uEg,uHl,KW+.3*uCr.z)*(a*KL1+b*KL2*(.15+.85*v*v))*(1.+uCr.z);',
    '}',
    // 光線在玻璃塊裡面走到出去的那一面（p 是相對塊中心的位置），n 是那一面朝外的方向
    'float inbox(vec3 p,vec3 d,vec3 he,out vec3 n){',
    '  vec3 s=(sign(d)*he-p)/d;float m=min(s.x,min(s.y,s.z));',
    '  n=normalize(sign(d)*step(s,vec3(m+1e-5)));',
    '  return max(m,0.);',
    '}',
    // 一根 K 棒＝一塊真的藍色水晶玻璃。
    // 照真的玻璃算：光打到表面，一小部分反光（越斜反越多），其他折進去、在裡面走一段被染成藍色、碰到側面出不去就在裡面彈一次，再折出來繼續看後面的東西。
    // 所以透過一根棒子看後面會歪、會錯位，邊角切了一刀（切角）會抓到不一樣的光。漲的裡面有光，從頂端往下暈開；遠的棒子不算折射（看不出來，省效能）。
    // 回傳這塊玻璃自己的光；T＝穿過去剩多少，po／dr＝光從哪裡、往哪個方向出去，len＝在裡面走多長
    // 立方體用的三個小工具。ftex＝這一面（n＝朝外的方向、q＝面上的位置 −1～1、fin＝圖佔這一面多大）要拿大圖裡的哪一格；fem＝把圖的顏色換成發光量；obox＝從外面打一個方塊，回傳多遠會碰到
    'vec4 ftex(vec3 n,vec3 q,float fin){',
    '  vec2 fu;float ti;',
    '  if(n.y>.5){fu=vec2(q.x,q.z);ti=5.;}',
    '  else if(n.y<-.5)return vec4(0.);',
    '  else if(n.z<-.5){fu=vec2(q.x,q.y);ti=uFi.x;}',
    '  else if(n.x>.5){fu=vec2(q.z,q.y);ti=uFi.y;}',
    '  else if(n.z>.5){fu=vec2(-q.x,q.y);ti=uFi.z;}',
    '  else{fu=vec2(-q.z,q.y);ti=uFi.w;}',
    '  fu/=fin;if(abs(fu.x)>=1.||abs(fu.y)>=1.)return vec4(0.);',
    '  vec2 tuv=clamp(fu*.5+.5,.004,.996);float ix=mod(ti,4.),iy=floor(ti/4.+.01);',
    '  return texture2D(uFaces,vec2((ix+tuv.x)*.25,(iy+1.-tuv.y)*.5));',
    '}',
    'vec3 fem(vec3 c){return -log(1.-pow(c,vec3(2.2))*.96)/1.5;}',
    'float obox(vec3 o,vec3 d,vec3 h,out vec3 n){',
    '  vec3 m=1./d;vec3 k=abs(m)*h;vec3 t1=-m*o-k,t2=-m*o+k;',
    '  float tn=max(t1.x,max(t1.y,t1.z)),tf=min(t2.x,min(t2.y,t2.z));',
    '  n=-sign(d)*step(vec3(tn-1e-5),t1);',
    '  if(tn>tf||tf<0.)return -1.;return tn;',
    '}',
    'vec3 glass(vec3 ro,vec3 rd,float tb,float tfb,vec3 n1,vec3 ctr,vec3 he,bool up,vec3 base,float Lp,float fl,float dist,float gk,vec3 gp,out vec3 T,out vec3 po,out vec3 dr,out float len){',
    '  vec3 pos=ro+rd*tb;vec3 pl=pos-ctr;vec3 q=pl/he;vec3 an=abs(n1);float gi=gp.y;',
    '  vec3 e=(1.-abs(q))*he+an*9.;',
    '  float far=smoothstep(FA0,FA1,dist)*(1.-gi);float nearK=max(1.-smoothstep(9.,30.,dist),gi);',
    '  float lit=Lp+fl*1.4;bool cap=n1.y>.5;float v=clamp(q.y*.5+.5,0.,1.);',
    // 邊是磨圓的：那一小條的朝向一路轉過去，會反到頭頂和左邊那兩盞柔光（box2），所以邊上那條亮線是「反光」不是描邊，角落會特別亮一點
    '  float cw=(CHW+CHD*dist)*(1.+gi*GCH*(1.-.7*uFace));',
    '  float px1=dist*1.29/uRes.y,cs1=max(abs(dot(rd,n1)),.09);vec3 pdr=abs(normalize(rd-n1*dot(rd,n1)+1e-5));vec3 cwv=max(vec3(cw),px1*1.5*mix(vec3(1.),vec3(1./cs1),pdr*pdr));',
    '  vec3 ch=smoothstep(cwv,vec3(0.),e)*sqrt(cw/cwv)*nearK*mix(1.,smoothstep(1.6,6.5,dist),gi);',
    '  vec3 nb=normalize(n1+sign(q)*(1.-an)*ch*1.3);',
    '  float chm=max(ch.x,max(ch.y,ch.z));float crn=ch.x*ch.y+ch.y*ch.z+ch.x*ch.z;',
    '  float cs=clamp(dot(-rd,nb),0.,1.);',
    '  float F=F0+(1.-F0)*pow(1.-cs,5.);',
    '  float ao=mix(.3,1.,smoothstep(.2,6.,pos.y));',
    '  vec3 rf=reflect(rd,nb);if(gi>.5)rf=gout(rf);',
    '  vec3 R=env(rf)*F*ao;vec3 E=box2(rf,v)*(.07+.93*max(lit,gi*.5))*(chm+crn*CRN)*ao;',
    // 折進去
    '  float ior=mix(1.,IOR,nearK*gk);',
    (FIX ? '  vec3 d1=refract(rd,n1,1./ior);' : '  vec3 d1=refract(rd,nb,1./ior);if(dot(d1,n1)>-.03)d1=refract(rd,n1,1./ior);'),
    '  d1=normalize(d1+vec3(1e-5,1e-5,1e-5));',
    '  vec3 n2;len=inbox(pl,d1,he,n2);vec3 p2=pl+d1*len;vec3 dA=d1;float lA=len;',
    '  vec3 d2=refract(d1,-n2,ior);',
    '  float tir=0.;if(dot(d2,d2)<.5){tir=1.;',
    '    d1=reflect(d1,n2);vec3 n3;float s2=inbox(p2,d1,he,n3);p2+=d1*s2;len+=s2;n2=n3;',
    '    d2=refract(d1,-n2,ior);if(dot(d2,d2)<.5)d2=d1;',
    '  }',
    '  po=ctr+p2+d2*.002;dr=normalize(d2+vec3(1e-5,1e-5,1e-5));',
    // 在裡面走越長越藍越深
    '  vec3 bn=base/max(base.r,max(base.g,base.b));bn=mix(bn,sqrt(bn),KQ);',
    '  vec3 sig=up?mix(vec3(SGA),vec3(SGB),bn):mix(vec3(SGA*1.3),vec3(SGB*1.8),bn);sig*=mix(1.,.45,gi*uFace)*mix(1.,.6,uCr.z);',
    (FIX ? '  T=exp(-sig*min(len,3.))*(1.-F*.6)*(1.-chm*.5);' : '  T=exp(-sig*min(len,3.))*(1.-F)*(1.-mix(EDK,1.,KQ)*chm);'),
    // 玻璃自己的顏色：越厚越濃，左上亮、右下暗；漲的裡面有光，從頂端往下暈開
    '  float thick=(1.-exp(-len*2.4))*1.33;',
    '  float dg=cap?.6:clamp(.5-q.x*.22+q.y*.5,0.,1.);',
    '  float face=cap?FCP:(an.x>.5?FCX:1.);',
    '  float ft=max(he.y-.5*(pl.y+p2.y),0.);',
    // 邊緣比中間亮一點：玻璃塊的光會往邊上聚
    '  float rim=cap?max(abs(q.x),abs(q.z)):(an.x>.5?abs(q.z):abs(q.x));float rq=rim*rim;rim=mix(RM0+RM1*rq*rq,.5+2.3*rq*rq*rq,KQ);',
    // 巨棒（gi＝1）：光是從底下往上灌的，灌到 gp.x 那個高度；水面那一圈特別亮，灌滿（gp.z＝1）以後就跟其他棒子一樣頂端最亮
    '  float ym=ctr.y+.5*(pl.y+p2.y);float ls=mix(lit,smoothstep(gp.x+.3,gp.x-.3,ym),gi);float fts=ft*mix(1.,GFT,gi);',
    '  vec3 hotc=mix(base,vec3(1.),.1);vec3 S=up?(base*((UA+uCr.x*.12+(UB+uCr.x)*dg*dg)*uCr.y+exp(-fts*GLK)*GLW*mix(1.,.62,KQ)+gi*GIN)+hotc*exp(-fts*20.)*HOT*mix(1.,.5,KQ))*face*ls*thick*rim:base*(DA+uCr.x*.1+(DB+uCr.x)*dg*dg)*face*lit*thick*rim*uCr.y;',
    '  S+=hotc*gi*exp(-abs(ym-gp.x)*3.5)*BND*(1.-gp.z)*thick;',
    // 透過玻璃看到背面的邊：淡淡一條，有了它才像一整塊實心的
    '  vec3 q2=p2/he;vec3 e2=(1.-abs(q2))*he+abs(n2)*9.;',
    // 12/10 巨棒不畫背面的邊
    '  float cwb=max(cw*1.2,px1*2.6);float be=smoothstep(cwb,0.,min(e2.x,min(e2.y,e2.z)))*(cw*1.2/cwb)*nearK*gk*(1.-gi);be*=mix(1.,an.x>.5?smoothstep(.12,.5,cs1):1.,KQ);',
    '  S+=base*be*BKE*(.06+.94*max(lit,gi*.4))*exp(-len*.8);',
    '  S+=base*tir*TIRK*ls*thick;',
    '  E+=rmp(S*mix(1.,mix(.45,1.,smoothstep(1.6,4.8,dist)),KQ),base,up);',
    // 遠的：不折射、不透明，但一樣上亮下暗、側面暗一點
    '  float fs=(1.-v)*he.y*2.;',
    '  vec3 Ef=up?(base*((FUA+uCr.x*.3)*uCr.y+exp(-fs*FUK)*FUB)+hotc*exp(-fs*FHK)*FHT*mix(1.,.6,KQ))*face*lit*rim:base*(.03+uCr.x*.2+(.1+uCr.x*.5)*dg)*face*lit*rim*uCr.y;',
    // 首屏立方體（12/10 做精緻一點）。uSty 選質感：0 黑玻璃＝整顆是黑色鏡面，每一面是一塊亮著的螢幕；1 透明水晶＝清澈的玻璃殼，裡面包著一顆螢幕方塊；2 光線框＝沒有實體，只有細細的光線邊和浮在空中的畫面
    // 沒有要看立方體的時候整段不編（省掉一大半準備時間）
    '#ifdef CUBE',
    '  if(gi>.5&&uFace>.5){',
    '    float on=smoothstep(0.,.6,uGf.z),fgk=exp(dist*FOGK);',
    '    vec3 hl=box2(rf,v)*(chm+crn*CRN)*ao;vec3 lc=mix(uGlow,vec3(.72,.9,1.),.65);',
    '    float d0=min(e.x,min(e.y,e.z));',
    // 反光裡看到的「棚燈」：地平線那一圈淡淡的光＋對著燈的角度整面柔柔亮一下（跟著轉動變，不是固定的白條）
    '    float sh=smoothstep(.5,.98,dot(rf,normalize(vec3(-.62,.42,-.66))));',
    '    vec3 st=lc*(.05*exp(-abs(rf.y+.08)*5.)+.05*sh);',
    '    if(uSty<.5){',
    '      vec4 tx=ftex(n1,q,.93);vec3 em=fem(tx.rgb)*1.25*fgk*on;',
    '      float Fm=.04+.96*pow(1.-cs,5.);',
    '      E=mix(vec3(.0016,.0022,.004)+lc*.004,em,tx.a)+env(rf)*Fm*1.2*ao+st*(.5+2.5*Fm)*(1.-.6*tx.a)+hl*1.8+lc*smoothstep(.03,0.,d0)*.16*ao;',
    '      T=vec3(0.);',
    '    }else if(uSty<1.5){',
    '      vec3 ab=vec3(.3,.12,.04);vec3 hi=he*.74;vec3 nI;float tI=obox(pl,dA,hi,nI);',
    '      float bk=smoothstep(cw*1.6,0.,min(e2.x,min(e2.y,e2.z)));',
    '      vec3 Eg=hl*2.6+R*.6+st*(.25+3.*F)+lc*(.007*thick+bk*.04*step(tI,0.)+smoothstep(.03,0.,d0)*.26*ao);',
    '      if(tI>0.){',
    '        vec3 qI=(pl+dA*tI)/hi;vec4 tx=ftex(nI,qI,1.);vec3 em=fem(tx.rgb)*1.25*fgk*on;',
    '        vec3 eI=(1.-abs(qI))*hi+abs(nI)*9.;float dI=min(eI.x,min(eI.y,eI.z));',
    '        E=Eg+(mix(vec3(.002,.003,.006)+lc*.01,em,tx.a)+lc*smoothstep(.035,0.,dI)*.22)*exp(-ab*tI)*(1.-F);T=vec3(0.);',
    '      }else{E=Eg;T=exp(-ab*len*.5)*(1.-F)*(1.-.5*chm);}',
    '    }else{',
    '      vec3 n4;float l4=inbox(pl,rd,he,n4);vec3 p4=pl+rd*l4;po=ctr+p4+rd*.002;dr=rd;len=l4;R=vec3(0.);',
    '      vec3 q4=p4/he;vec3 e4=(1.-abs(q4))*he+abs(n4)*9.;float w=.012+.002*dist;',
    '      float d4=min(e4.x,min(e4.y,e4.z));',
    '      vec4 tx=ftex(n1,q,.9);vec4 t4=ftex(n4,q4,.9);',
    // 後面那幾條邊被前面的畫面擋住的地方不畫
    '      float l0=smoothstep(w,0.,d0),lb=smoothstep(w,0.,d4)*(1.-tx.a);',
    '      E=(lc*(l0*1.5+exp(-d0*13.)*.14+lb*.4+exp(-d4*13.)*.04*(1.-tx.a))+fem(tx.rgb)*tx.a*1.1*fgk)*on;',
    '      T=vec3(1.-tx.a*.9*on)*(1.-l0*on);',
    '    }',
    '  }',
    '#endif',
    '  E=mix(E,rmp(Ef,mix(base,up?uUq:uDq,.55*KQ),up),far)+R*(1.-.4*far);T*=1.-far;',
    // 包著光的水晶：光線在裡面離中心最近的那一點越近越亮
    '  if(gF>2.5&&gF<3.5&&gi<.5){vec3 cs3=vec3(1.,.3,1.);vec3 pa=pl*cs3,da=dA*cs3;float tcl=clamp(-dot(pa,da)/dot(da,da),0.,lA);vec3 pm=pa+da*tcl;E+=uCoreC*exp(-dot(pm,pm)*9.)*(.25+lit)*1.6;}',
    '  return E;',
    '}',
    // 算一條光線要怎麼一格一格走
    'void dda(vec3 ro,vec3 rd,float tAcc,out vec3 ird,out float t,out float tEnd,out vec2 cell,out vec2 stp,out vec2 tMax,out vec2 tDel,out float rr){',
    '  ird=1./rd;t=0.;tEnd=FAR-tAcc;',
    '  if(rd.y<0.)tEnd=min(tEnd,-ro.y*ird.y);',
    '  if(ro.y>YTOP){if(rd.y>=0.)tEnd=-1.;else t=(YTOP-ro.y)*ird.y;}else if(rd.y>0.)tEnd=min(tEnd,(YTOP-ro.y)*ird.y);',
    '  vec2 g=vec2(CX,CZ);vec2 p=(ro.xz+rd.xz*t)/g;cell=floor(p);stp=sign(rd.xz);',
    '  vec2 idir=g*ird.xz;tMax=t+(cell+max(stp,0.)-p)*idir;tDel=abs(idir);',
    '  rr=dot(rd.xz,rd.xz)+1e-4;',
    '}',
    // 沿著格子一格一格走。碰到近的玻璃棒：光折進去、折出來，換一個方向繼續走（ro／rd 會被改成最後那一段，tAcc＝前面已經走了多遠）。
    // 影線只畫在實體上面和下面，而且被玻璃擋到就不畫，所以不會有一條線從棒子中間穿過去。
    'vec3 march(inout vec3 ro,inout vec3 rd,int steps,float tOff,float fk,float gk,out vec3 tr,out float tAcc){',
    '  vec3 col=vec3(0.);tr=vec3(1.);tAcc=0.;bool clear=true;float fm=1.;',
    '  vec3 ird;float t,tEnd,rr;vec2 cell,stp,tMax,tDel;vec2 g=vec2(CX,CZ);',
    '  dda(ro,rd,0.,ird,t,tEnd,cell,stp,tMax,tDel,rr);',
    '  if(t>=tEnd)return col;',
    // 巨棒不佔格子（它站在走道正中間），所以每條光線另外算一次會不會打到它，走到那一格的時候再插隊處理
    '  vec3 gc=vec3(0.,(uG.y+uG.z)*.5,0.),gw=vec3(0.,0.,uG.x),ghe=vec3(uGw,(uG.z-uG.y)*.5,uGw);vec3 gn,gx,wn;float gtf,wtf;',
    '  vec3 lro=gin(ro-gw),lrd=gin(rd)+vec3(1e-5,0.,1e-5);',
    '  vec3 wc0=vec3(0.,(uG.z+uGf.w)*.5,uG.x),whe=vec3(.03,(uGf.w-uG.z)*.5,.03);bool gon=uG.w>.5;bool won=gon&&uGf.w>uG.z+.03;',
    '  float tG=gon?box(lro,1./lrd,gc,ghe,gn,gx,gtf):-1.;float tGw=won?box(ro,ird,wc0,whe,wn,gx,wtf):-1.;',
    '  vec3 fogc=uHor*.6+uGlow*.02;',
    '  for(int i=0;i<NS;i++){',
    '    if(i>=steps)break;',
    '    vec2 fhw,fof;vec4 cd=form(cell,fhw,fof);float fL=fLit;vec2 cc=(cell+.5)*g+fof;',
    // 巨棒腳邊那幾根小棒沉到地面下讓位
    '    bool zone=cell.x>=-uGz&&cell.x<uGz&&cell.y>=uGs.x&&cell.y<=uGs.y;if(zone)cd*=uGs.z;',
    '    float lo=min(cd.r,cd.g),hi=max(cd.r,cd.g);bool up=cd.g>=cd.r;bool gone=hi-lo<.012;',
    '    float fl;float L=litOf(cell,cc,fl)*fL;fl*=fL;vec3 base=baseCol(cd,cc);',
    '    vec3 n1,nb,n2,nx;float tfb,tfw;',
    '    vec3 he=vec3(fhw.x,(hi-lo)*.5,fhw.y);vec3 ctr=vec3(cc.x,(lo+hi)*.5,cc.y);',
    '    float pxw=(t+tOff+tAcc)*1.29/uRes.y;float ww=max(mix(.013,.0075,KQ),(t+tOff+tAcc)*.0012)+pxw*.6;',
    '    float tb=box(ro,ird,ctr,he,n1,nb,tfb);',
    '    float tw=box(ro,ird,vec3(cc.x,(cd.a+cd.b)*.5,cc.y),vec3(ww,(cd.b-cd.a)*.5,ww),n2,nx,tfw);',
    '    bool hb=tb>0.&&tb<tEnd&&!gone;if(gone||cd.b-cd.a<hi-lo+.03)tw=-1.;',
    '    float tx=min(tMax.x,tMax.y);vec3 gp=vec3(1e3,0.,1.);',
    '    if(tGw>0.&&tGw<=tx&&clear&&(!hb||tGw<tb)&&(tG<0.||tGw<tG)&&(tw<0.||tGw<tw)){',
    '      vec3 gb=baseCol(vec4(0.,1.,0.,0.),gw.xz);if(gD<0.)gD=tGw+tAcc;',
    '      col+=tr*mix(fogc,mix(gb,vec3(1.),.2)*(uGf.z*.75)+gb*.02,exp(-(tGw+tAcc)*fk));tr=vec3(0.);break;',
    '    }',
    '    bool gh=tG>0.&&tG<=tx&&(!hb||tG<tb);',
    '    if(gh){hb=true;tb=tG;tfb=gtf;n1=gn;ctr=gc;he=ghe;up=true;base=baseCol(vec4(0.,1.,0.,0.),gw.xz);gp=vec3(uGf.x,1.,uGf.y);L=uGf.z;fl=0.;}',
    '    if(tw>0.&&tw<tEnd&&clear&&(!hb||tw<tb)){',
    '      float f=exp(-(tw+tAcc)*fk)*smoothstep(FAR,FAR-14.,tw+tAcc);',
    '      vec3 wc=up?mix(base,vec3(.6,.85,1.),.15)*(L*.5+fl*2.)+base*.01:base*(.01+L*.16+fl*2.);wc=mix(wc,(base*.5+uHl*.14)*(.25+.75*max(L,fl)),KQ);{float wy=abs(ro.y+rd.y*tw-(cd.a+cd.b)*.5)/max((cd.b-cd.a)*.5,1e-3);wc=rmp(wc*mix(1.,1.25-1.1*smoothstep(.3,1.,wy),KQ),mix(base,uHl,.4*KQ),up);}',
    '      if(gD<0.)gD=tw+tAcc;float wd=abs((cc.x-ro.x)*rd.z-(cc.y-ro.z)*rd.x)/sqrt(rr);float cv=clamp((ww-wd)/(pxw*1.2),0.,1.);col+=tr*cv*mix(fogc,wc,f);tr*=1.-cv;if(cv>.98)break;',
    '    }',
    '    if(hb){',
    '      float r=h21(cell+3.);float Lp=gh?L:L*(.88+.12*sin(uTime*(.5+r)+r*40.));',
    '      vec3 T,po,dr;float len;if(gD<0.)gD=tb+tAcc;',
    '      vec3 gro=ro,grd=rd;if(gh){gro=lro;grd=lrd;}',
    '      vec3 E=glass(gro,grd,tb,tfb,n1,ctr,he,up,base,Lp,fl,tb+tOff+tAcc,gk,gp,T,po,dr,len);',
    '      if(gh){po=gout(po)+gw;dr=normalize(gout(dr));}vec3 cq=gro+grd*tb-ctr;vec3 cd3=(1.-abs(cq/he))*he*sqrt(max(vec3(0.),1.-grd*grd))/((tb+tOff+tAcc)*1.29/uRes.y)+abs(n1)*99.+step(he,(gro-ctr)*sign(cq))*99.;float cov=mix(1.,' + (FIX ? 'smoothstep(0.,1.8,min(cd3.x,min(cd3.y,cd3.z)))' : 'clamp(min(cd3.x,min(cd3.y,cd3.z)),0.,1.)') + ',KQ);E*=cov;T=mix(vec3(1.),T,cov);if(cov<.5&&!gh){po=ro+rd*(tfb+.002);dr=rd;}',
    '      float f=exp(-(tb*fm+tAcc)*fk)*smoothstep(FAR,FAR-14.,tb+tAcc);',
    '      col+=tr*(E*f+fogc*(1.-dot(T,vec3(.3333)))*(1.-f));tr*=T;clear=false;',
    '      if(max(tr.r,max(tr.g,tr.b))<mix(.04,.1,KQ)){tr=vec3(0.);break;}',
    '      if(dot(dr-rd,dr-rd)>1e-6){',
    '        tAcc+=tb+len;ro=po;rd=dr;fm=3.2;',
    '        dda(ro,rd,tAcc,ird,t,tEnd,cell,stp,tMax,tDel,rr);',
    '        if(t>=tEnd)break;',
    '        lro=gin(ro-gw);lrd=gin(rd)+vec3(1e-5,0.,1e-5);tG=(gh||!gon)?-1.:box(lro,1./lrd,gc,ghe,gn,gx,gtf);tGw=-1.;',
    '      }',
    // 巨棒處理完，這一格自己的小棒還沒看：不往下一格走，再看一次
    '      if(gh){tG=-1.;tGw=-1.;continue;}',
    '    }else{',
    '      float Lh=L*(up?1.:.12);',
    '      if(Lh+fl>.01&&!gone){',
    '        float tc=max(dot(cc-ro.xz,rd.xz)/rr,0.);vec3 pc=ro+rd*tc;vec2 dv=pc.xz-cc;float dy=pc.y-clamp(pc.y,lo,hi);',
    '        col+=tr*mix(base,up?uUq:uDq,KQ)*(Lh*.3*uCr.w+fl*.8)*exp(-(dot(dv,dv)+dy*dy)*7.)*exp(-(tc+tAcc)*FOGK*1.4);',
    '      }',
    '    }',
    '    if(tMax.x<tMax.y){t=tMax.x;tMax.x+=tDel.x;cell.x+=stp.x;}else{t=tMax.y;tMax.y+=tDel.y;cell.y+=stp.y;}',
    '    if(t>tEnd)break;',
    '  }',
    '  return col;',
    '}',
    'vec3 fog(vec3 c,float t,vec3 rd){',
    '  vec3 fc=uHor*.6;',
    '  return mix(fc,c,exp(-t*FOGK));',
    '}',
    'void main(){',
    '  vec2 uv=(gl_FragCoord.xy*2.-uRes)/uRes.y;',
    '  float cp=cos(uPitch),sp=sin(uPitch);',
    '  vec3 fw=vec3(sin(uYaw)*cp,sp,cos(uYaw)*cp);vec3 rt=normalize(cross(vec3(0.,1.,0.),fw));vec3 upv=cross(fw,rt);',
    '  vec3 rd=normalize(fw*1.55+rt*uv.x+upv*uv.y);rd+=vec3(1e-5,1e-5,1e-5);rd=normalize(rd);',
    '  vec3 ro=uCam;vec3 tr;float ta;',
    // 鏡頭穿進巨棒裡面：從裡面往外看，光要折出去才看得到外面（離前後兩面越近折得越少，穿進去、穿出來那一下畫面才不會跳），
    // 角度太斜出不去的就在裡面彈一次；走越長越藍，出去那一面的邊會亮
    '  vec3 inC=vec3(0.),inT=vec3(1.);',
    '  if(uG.w>.5){',
    '    vec3 gc=vec3(0.,(uG.y+uG.z)*.5,0.),gw=vec3(0.,0.,uG.x),ghe=vec3(uGw,(uG.z-uG.y)*.5,uGw);vec3 pl=gin(ro-gw)-gc;',
    '    if(abs(pl.x)<ghe.x&&abs(pl.y)<ghe.y&&abs(pl.z)<ghe.z){',
    '      vec3 ld=gin(rd)+vec3(1e-5,0.,1e-5);',
    '      float ior=mix(1.,IOR,smoothstep(0.,.4,min(ghe.x-abs(pl.x),ghe.z-abs(pl.z))));',
    '      vec3 n2;float len=inbox(pl,ld,ghe,n2);vec3 p2=pl+ld*len;',
    '      vec3 d2=refract(ld,-n2,ior);float tir=0.;',
    '      if(dot(d2,d2)<.5){tir=1.;ld=reflect(ld,n2);vec3 n3;float s2=inbox(p2,ld,ghe,n3);p2+=ld*s2;len+=s2;n2=n3;d2=refract(ld,-n2,ior);if(dot(d2,d2)<.5)d2=ld;}',
    '      vec3 q2=p2/ghe;vec3 e2=(1.-abs(q2))*ghe+abs(n2)*9.;float be=smoothstep(.01+.008*min(len,2.4),0.,min(e2.x,min(e2.y,e2.z)))*smoothstep(.3,1.3,len);',
    '      vec3 gb=baseCol(vec4(0.,1.,0.,0.),gw.xz);vec3 bn=gb/max(gb.r,max(gb.g,gb.b));',
    '      inT=exp(-mix(vec3(SGA),vec3(SGB),bn)*min(len,3.))*(1.-.5*be);',
    '      inC=(gb*(GIN*1.6*(1.-exp(-len*1.2))+tir*.1)+gb*be*.5)*uGf.z;',
    '      ro=gout(gc+p2+d2*.002)+gw;rd=normalize(gout(d2)+vec3(1e-5,1e-5,1e-5));',
    '    }',
    '  }',
    // 主畫面走一趟、地面倒影再走一趟，兩趟共用同一段 march（寫成兩次呼叫，Windows 的瀏覽器第一次要準備一分多鐘；共用只要幾秒，畫面一樣）
    '  gD=-1.;',
    '  vec3 col=vec3(0.),tr0=vec3(0.),rc=vec3(0.),fp=vec3(0.),mo=ro,md=rd;float dep=-1.,tf=0.,ta0=0.,F=0.,mt=0.,mk=FOGK,mg=1.;int ms=NS;bool wetf=false;',
    '  for(int ps=0;ps<2;ps++){',
    '    vec3 c=march(mo,md,ms,mt,mk,mg,tr,ta);',
    '    if(ps==1){rc=c+tr*rc;break;}',
    '    col=c;tr0=tr;ta0=ta;dep=gD;gD=0.;',
    '    if(max(tr.r,max(tr.g,tr.b))<=.01)break;',
    '    if(md.y>=0.){col+=tr*skyStars(md);break;}',
    // 地面：濕的深色石面，倒影有一點點水紋
    '    wetf=true;tf=-mo.y/md.y;fp=mo+md*tf;if(dep<0.)dep=tf+ta;',
    '    vec2 wv=vec2(sin(fp.x*3.1+fp.z*1.7+uTime*.5)+sin(fp.x*7.3-fp.z*4.1),sin(fp.z*2.3-fp.x*2.9-uTime*.4)+sin(fp.z*6.1+fp.x*5.3))*(.0016+.005*uWet)*mix(1.,.16,KQ);',
    '    vec3 fn=normalize(vec3(wv.x,1.,wv.y));vec3 r2=reflect(md,fn);r2.y=abs(r2.y)+1e-4;',
    '    float Fz=mix(.012,.22,uWet);F=Fz+(1.-Fz)*pow(clamp(1.-dot(-md,fn),0.,1.),4.);',
    '    if(uWet<.01)rc=sky(r2);else{rc=skyStars(r2);if(uWet<.99)rc=mix(sky(r2),rc,uWet);}',
    '    if(tf+ta>=FAR*.9)break;',
    '    mo=fp+vec3(0.,.002,0.);md=r2;ms=44;mt=tf+ta;mk=.075;mg=0.;',
    '  }',
    '  if(wetf){',
    '    vec2 fcell=floor(fp.xz/vec2(CX,CZ));vec2 phw,pof;vec4 fcd=form(fcell,phw,pof);float pk=fLit*step(.012,abs(fcd.g-fcd.r));vec2 fcc=(fcell+.5)*vec2(CX,CZ)+pof;float ffl;float fL=litOf(fcell,fcc,ffl)*(fcd.g>=fcd.r?1.:.2);',
    '    vec2 fd=max(abs(fp.xz-fcc)-phw+vec2(BW),0.);float pool=exp(-dot(fd,fd)*3.6)/(1.+min(fcd.r,fcd.g)*.35);',
    '    rc*=mix(vec3(1.),uRt,KQ);vec3 bg=uHor*.05+rc*F*.8+mix(baseCol(fcd,fcc),fcd.g>=fcd.r?uUq:uDq,KQ)*pool*(fL*.3+ffl*.6)*pk*uCr.w*(fcell.y>=uGs.x&&fcell.y<=uGs.y&&fcell.x>=-uGz&&fcell.x<uGz?uGs.z:1.);',
    // 巨棒腳邊地上那一圈光
    '    if(uG.w>.5){float gd=max(length(fp.xz-vec2(0.,uG.x))-uGw,0.);bg+=baseCol(vec4(0.,1.,0.,0.),vec2(0.,uG.x))*exp(-gd*gd*.9)*uGf.z*GPL;}',
    '    col+=tr0*fog(bg,tf+ta0,rd);',
    '  }',
    '  col=inC+inT*col;',
    // 亮的地方保住顏色：藍的再亮也還是藍，很亮很亮才往白走（原本每個顏色各算各的，亮藍會變粉藍）
    '  float mx=max(col.r,max(col.g,col.b));float tm=1.-exp(-mx*1.5);col=mix(col*(tm/max(mx,1e-4)),uWp*tm,smoothstep(1.5,4.5,mx)*.9);',
    '  col=pow(col,vec3(.4545));',
    '  col*=mix(1.,.6,uDim);',
    '  float vg=1.-dot(uv*vec2(.62,.42),uv*vec2(.62,.42))*.5;col*=vg;',
    '  col*=mix(vec3(1.),.4*mix(vec3(1.),uVt,KQ),smoothstep(.08,.7,uv.y));',
    // 景深：對焦在 uFocus 那麼遠。比它遠的越遠越糊（有上限），比它近的只糊一點點；天空只有貼著地平線那一條跟著糊，星星保持清楚
    '  float cz=(dep-uFocus)/dep;float coc=dep>0.?clamp((cz<0.?-cz*.12:max(cz-.08,0.)*1.15)*uAp,0.,1.):uAp*(1.-smoothstep(.1,.4,rd.y));',
    '  gl_FragColor=vec4(col,coc);',
    '}'
  ].join('\n');

  function sh(type, src) {
    var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn('city shader', gl.getShaderInfoLog(s)); return null; }
    return s;
  }
  // 12/11：第一次打開時著色器要編很久（Windows Chrome 實測 20 幾秒），以前一載入就同步編，整頁卡住點不動。
  // 現在：版面先照「有背景」排好（data-city＝on，畫布先透明），網頁載完才開始編；瀏覽器支援就在背景編（KHR_parallel_shader_compile），
  // 一路不去問「編好了沒」以外的事，編好才 start()，畫出第一張再把畫布淡入。編失敗就關掉背景，網頁照舊。
  root.setAttribute('data-city', 'on');
  if (!CUBE) root.setAttribute('data-cube', 'off');
  var PX = gl.getExtension('KHR_parallel_shader_compile'), vs, fs, pg;
  function raw(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  function off() { root.setAttribute('data-city', 'off'); }
  cv.addEventListener('webglcontextlost', function () { root.removeAttribute('data-city-ready'); });
  function kick() {
    if (FIX && window.OXHOLD) { window.OXHOLD = kick; return; }
    vs = raw(gl.VERTEX_SHADER, VS); fs = raw(gl.FRAGMENT_SHADER, FS);
    pg = gl.createProgram(); gl.attachShader(pg, vs); gl.attachShader(pg, fs); gl.linkProgram(pg);
    setTimeout(wait, 60);
  }
  function wait() {
    if (PX && !gl.getProgramParameter(pg, PX.COMPLETION_STATUS_KHR)) { setTimeout(wait, 150); return; }
    if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) { if (window.console) console.warn('city shader', gl.getShaderInfoLog(fs)); off(); return; }
    try { start(); try { localStorage.setItem(SEEN, SV); } catch (e2) { } } catch (e) { off(); }
  }
  // 第一次來的 Windows 電腦要準備幾秒，那幾秒剛好換頁的話會等它弄完才換得過去。所以留在這頁 3 秒才開始（底下的靜態圖一直都在）；準備過一次就有快取，馬上開始
  var SEEN = FIX ? 'ox-city-in' : 'ox-city', SV = '4', hold = 120;   // 著色器改過就把 SV 加一
  if (/Windows/.test(navigator.userAgent)) { hold = 3000; try { if (localStorage.getItem(SEEN) === SV) hold = 120; } catch (e) { } }
  if (document.readyState === 'complete') setTimeout(kick, hold); else window.addEventListener('load', function () { setTimeout(kick, hold); });

  function start() {
  gl.useProgram(pg);
  var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pg, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var U = {};
  function u(n) { return U[n] || (U[n] = gl.getUniformLocation(pg, n)); }

  /* ---- 景深：城市先畫到一張暫存圖，每一點順便記「離焦多少」；第二道照它把遠的糊掉，亮的點會糊成一顆顆光斑，
     近的 K 棒保持銳利，看起來像相機拍的而不是電腦畫的。暫存圖開不起來（很舊的手機）就跳過這一道，直接畫。 ---- */
  var FS2 = [
    'precision highp float;',
    'uniform sampler2D uT;uniform vec2 uRes;uniform float uTime;uniform float uWarp;uniform vec4 uFl;',
    '#define BOK 5.',
    'float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'void main(){',
    '  vec2 px=1./uRes;vec2 uv=gl_FragCoord.xy*px;',
    '  vec4 c=texture2D(uT,uv);float R=uRes.y*.0085;float r=c.a*R;',
    '  float l=max(c.r,max(c.g,c.b));float w=1.+l*l*l*BOK;vec3 acc=c.rgb*w;',
    '  if(r>.7){',
    '    float a0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;',
    '    for(int i=1;i<=18;i++){',
    '      float fi=float(i);float rr=sqrt(fi/18.)*r;float a=a0+fi*2.39996;',
    '      vec4 s=texture2D(uT,uv+vec2(cos(a),sin(a))*rr*px);',
    // 旁邊那一點自己夠糊、糊得到這裡才算它；銳利的近物不會被抹到後面去
    '      float k=smoothstep(rr-1.,rr+.5,s.a*R+.6);',
    '      l=max(s.r,max(s.g,s.b));k*=1.+l*l*l*BOK;',
    '      acc+=s.rgb*k;w+=k;',
    '    }',
    '  }',
    '  vec3 col=acc/w;',
    '  if(r<=1.4){',
    '    vec3 L3=vec3(.35,.5,.15);vec3 a1=texture2D(uT,uv+vec2(-1.,-1.)*px).rgb,a2=texture2D(uT,uv+vec2(1.,-1.)*px).rgb,a3=texture2D(uT,uv+vec2(-1.,1.)*px).rgb,a4=texture2D(uT,uv+px).rgb;',
    '    float l1=dot(a1,L3),l2=dot(a2,L3),l3=dot(a3,L3),l4=dot(a4,L3),l0=dot(c.rgb,L3);float mn=min(l0,min(min(l1,l2),min(l3,l4))),mz=max(l0,max(max(l1,l2),max(l3,l4)));',
    '    if(mz-mn>.012){',
    '      vec2 d=vec2(-((l1+l2)-(l3+l4)),(l1+l3)-(l2+l4));float rd=max((l1+l2+l3+l4)*.03,.004);',
    '      d=clamp(d/(min(abs(d.x),abs(d.y))+rd),-6.,6.)*px;',
    '      vec3 A=.5*(texture2D(uT,uv+d*(-.1667)).rgb+texture2D(uT,uv+d*.1667).rgb);',
    '      vec3 B=A*.5+.25*(texture2D(uT,uv-d*.5).rgb+texture2D(uT,uv+d*.5).rgb);float lb=dot(B,L3);',
    '      col=mix(col,(lb<mn||lb>mz)?A:B,1.-smoothstep(.7,1.4,r));',
    '    }',
    '  }',
    '  if(uWarp>.003){',
    '    vec2 dv=(uv-.5)*uWarp*.05;vec3 z=col;',
    '    z.r+=texture2D(uT,uv-dv).r+texture2D(uT,uv-dv*2.).r;',
    '    z.g+=texture2D(uT,uv-dv*.5).g+texture2D(uT,uv+dv*.5).g;',
    '    z.b+=texture2D(uT,uv+dv).b+texture2D(uT,uv+dv*2.).b;',
    '    col=mix(col,z/3.,min(uWarp*2.,1.))*(1.+uWarp*.3);',
    '  }',
    '  col=mix(col,uFl.rgb,uFl.a);',
    '  col+=(h21(gl_FragCoord.xy+fract(uTime)*91.)-.5)*(2.2/255.);',
    '  gl_FragColor=vec4(col,1.);',
    '}'
  ].join('\n');
  var AP = .9, FOCK = 1.7, fs2 = sh(gl.FRAGMENT_SHADER, FS2), pg2 = null, fb = null, tex = null, dof = false, U2 = {};
  if (fs2) {
    pg2 = gl.createProgram(); gl.attachShader(pg2, vs); gl.attachShader(pg2, fs2); gl.bindAttribLocation(pg2, loc, 'p'); gl.linkProgram(pg2);
    if (!gl.getProgramParameter(pg2, gl.LINK_STATUS)) pg2 = null;
  }
  if (pg2) { tex = gl.createTexture(); fb = gl.createFramebuffer(); }
  function u2(n) { return U2[n] || (U2[n] = gl.getUniformLocation(pg2, n)); }
  function target() { // 畫布大小變了就重開一張一樣大的暫存圖
    if (!pg2) return;
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    dof = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0);
  }

  /* ---- 行情：128 根 × 64 排，每排是一段會漲會跌的走勢（開盤＝前一根收盤），相鄰幾排長得像，遠看是連綿的山 ---- */
  (function () {
    var W = 128, H = 64, seed = 20261210, d = new Uint8Array(W * H * 4);
    function rnd() { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }
    var ph = []; for (var i = 0; i < 12; i++) ph.push(rnd() * 6.283);
    function land(x, z) { // 頭尾接得起來的起伏
      var a = x / W * 6.283, b = z / H * 6.283;
      return Math.sin(a * 2 + ph[0]) * .9 + Math.sin(a * 3 + b + ph[1]) * .6 + Math.sin(b * 2 + ph[2]) * .7 + Math.sin(a * 5 - b * 2 + ph[3]) * .35 + Math.sin(a * 7 + b * 3 + ph[4]) * .25;
    }
    for (var z = 0; z < H; z++) {            // z 這裡是第幾排（左右方向），x 是往前的方向：每一排往遠方看是一段走勢
      var walk = [], y = 0, mom = 0;
      for (var x = 0; x <= W; x++) { if (rnd() < .1) mom = (rnd() - .5) * 1.0; y += mom + (rnd() - .5) * 1.5; walk.push(y); }
      var drift = (walk[W] - walk[0]) / W;
      var P = [];
      for (x = 0; x <= W; x++) P.push(4.7 + land(x, z) * 1.05 + (walk[x] - walk[0] - drift * x) * .3);
      for (x = 0; x < W; x++) {
        var o = P[x], c = P[x + 1];
        if (Math.abs(c - o) < .8) c = o + (c >= o ? .8 : -.8) * (1 + rnd() * 1.1);
        var hi = Math.max(o, c) + .15 + rnd() * rnd() * 1.6, lo = Math.min(o, c) - .15 - rnd() * rnd() * 1.6;
        var k = (z * W + x) * 4;
        function q(v) { return Math.max(0, Math.min(255, Math.round(Math.max(.9, Math.min(9.8, v)) / 10 * 255))); }
        d[k] = q(o); d[k + 1] = q(c); d[k + 2] = q(hi); d[k + 3] = q(lo);
      }
    }
    var tx = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tx);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.uniform1i(u('uData'), 0);
  })();
  var PERIOD = 128 * 2.6;

  /* ---- 每一頁＝一個不同的地方（顏色寫 sRGB，送進去之前轉成線性） ----
     form 是這個地方的排法（著色器裡的 form()）：0 城市、1 水晶大道、2 水晶階梯、3 包著光的水晶、4 水晶大門、5 計數器、6 一根傳一圈、7 水面、8 漲勢、9 首屏（立方體的大道）
     y 鏡頭高度、pitch 俯仰、speed 往前飛的速度、foc 對焦在多遠；有 rest 的是「飛到那個東西前面就停下來」（大門、圓圈），ahead＝那個東西放在前面多遠 */
  function hex(h) { return [Math.pow(parseInt(h.slice(1, 3), 16) / 255, 2.2), Math.pow(parseInt(h.slice(3, 5), 16) / 255, 2.2), Math.pow(parseInt(h.slice(5, 7), 16) / 255, 2.2)]; }
  var SC = {
    // 12/24 會員頁＝金色大道、報名頁＝冰藍大道。pitch 會照黑卡的位置重算（aim）
    vip:       { form: 1, y: 3.0, yw: 4.6, pitch: -.16, speed: .55, foc: 14, dawn: .8, top: '#000000', hor: '#0c0703', glow: '#ffcf80' },
    event:     { form: 1, y: 3.0, yw: 4.6, pitch: -.16, speed: .55, foc: 14, dawn: .8, top: '#000000', hor: '#01040c', glow: '#5ab4ff' },
    hero:      { form: 9, y: 6, pitch: -.3, speed: .5, foc: 8, dawn: .3, top: '#000000', hor: '#01030a', glow: '#0a50e0' },
    features:  { form: 1, y: 2.3, pitch: .09, speed: 3.6, foc: 14, dawn: .7, top: '#000000', hor: '#01030a', glow: '#0a5cff' },
    learn:     { form: 2, y: 4.2, pitch: .15, speed: 1.7, foc: 12, dawn: .4, top: '#000000', hor: '#010809', glow: '#10c0c8' },
    gift:      { form: 3, y: 3.0, pitch: .03, speed: .9, foc: 9, dawn: .5, core: 1, top: '#000001', hor: '#0a0604', glow: '#ff9a28' },
    member:    { form: 4, y: 3.0, pitch: .13, speed: 6, rest: 13, ahead: 22, foc: 13, dawn: 1, top: '#000000', hor: '#0c0306', glow: '#e8a030', up: '#ffb432', dn: '#c00f2c' },
    numbers:   { form: 5, y: 9.3, pitch: -.62, speed: 2.2, foc: 15, dawn: .1, top: '#000000', hor: '#020610', glow: '#2a86ff' },
    community: { form: 6, y: 12, pitch: -.56, speed: 7, rest: 19, ahead: 26, x: 1, foc: 22, dawn: .3, top: '#000000', hor: '#03050f', glow: '#3a7cff' },
    faq:       { form: 7, y: 1.5, pitch: .06, speed: .5, foc: 18, dawn: .35, wet: 1, top: '#000000', hor: '#01040b', glow: '#1060d8' },
    outro:     { form: 8, y: 3.6, pitch: .05, speed: .7, foc: 10, dawn: 1, top: '#000002', hor: '#060814', glow: '#ffb060' },
    // 12/11 合作交易所：水晶大道（兩排柱子夾一條路），免費藍、會員金
    partners:  { form: 1, y: 2.6, pitch: .08, speed: 2.4, foc: 14, dawn: .6, top: '#000000', hor: '#01030a', glow: '#1e6cff' },
    mpartners: { form: 1, y: 2.6, pitch: .08, speed: 2.4, foc: 14, dawn: .8, top: '#000000', hor: '#0c0305', glow: '#e8a040' },
    mhero:     { form: 0, y: 4.3, pitch: .0, speed: .3, foc: 8, dawn: .4, top: '#000000', hor: '#0a0204', glow: '#e09a30' },
    join:      { form: 4, y: 3.0, pitch: .13, speed: 6, rest: 13, ahead: 22, foc: 13, dawn: .9, top: '#000000', hor: '#0c0305', glow: '#ffb040' },
    'm-learn': { form: 2, y: 4.2, pitch: .15, speed: 1.6, foc: 12, dawn: .4, top: '#000000', hor: '#0a0205', glow: '#d83a50' },
    'm-tools': { form: 3, y: 3.0, pitch: .03, speed: .9, foc: 9, dawn: .6, core: 1, top: '#000000', hor: '#0c0404', glow: '#f0a030' },
    'm-t7':    { form: 1, y: 2.3, pitch: .09, speed: 3.2, foc: 14, dawn: .9, top: '#000000', hor: '#0e0305', glow: '#ff8040' },
    'm-perks': { form: 5, y: 9.3, pitch: -.62, speed: 2, foc: 15, dawn: .4, top: '#000000', hor: '#0a0204', glow: '#e8b04a' },
    mfaq:      { form: 7, y: 1.5, pitch: .06, speed: .5, foc: 18, dawn: .4, wet: 1, top: '#000000', hor: '#080203', glow: '#c08030' },
    moutro:    { form: 8, y: 3.6, pitch: .05, speed: .7, foc: 10, dawn: 1, top: '#000000', hor: '#0e0405', glow: '#ffc070' }
  };
  // 12/23 永盛選的「冰藍」：只有柱子換顏色，背景（天空、地平線、地面）不動；會員那一邊維持黑金
  // up／dn 漲跌柱子亮的地方、upd／dnd 暗的地方（要飽和，不然變灰）、glow 邊上的光、hl 邊上最亮的光、wp 最亮的白、clear 玻璃多透、fill 玻璃自己多亮、gain 發光倍數（淺色一定要夠亮，不亮就變灰）、pool 柱子照在地上和旁邊的光幾成
  var BASE = { hl: '#bfe4ff', wp: '#eef8ff', clear: 0, fill: 0, gain: 1, pool: 1 };
  var ICE = { up: '#c8eaff', dn: '#aee0ff', upd: '#5cbcff', dnd: '#43a4ff', glow: '#b8e2ff', hl: '#d8efff', wp: '#eaf7ff', clear: .88, fill: .42, gain: 2.7, pool: .4 };
  // 12/24 金色水晶（會員頁）：跟冰藍同一種透明玻璃，暗的地方要留飽和的橘金，不然會變卡其色
  var GOLD = { up: '#ffcf74', dn: '#ffb648', upd: '#ff9810', dnd: '#f47a06', glow: '#ffc55c', hl: '#ffe9ba', wp: '#fff7e2', clear: .88, fill: .26, gain: 2.7, pool: .55 };
  // 每一段的柱子整體幾成亮：大面積的水晶（大道、階梯）太亮會搶字
  var KG = { vip: 1, event: .62, hero: 1, features: .5, learn: .22, gift: .5, numbers: .7, community: .7, faq: .8, outro: .6, partners: .5 };
  for (var k in SC) { var q0 = SC[k]; q0.top = hex(q0.top); q0.hor = hex(q0.hor); q0.glow = hex(q0.glow); if (q0.up) q0.up = hex(q0.up); if (q0.dn) q0.dn = hex(q0.dn); }
  var UP = hex('#0f6cff'), DN = hex('#0a50e6'), LK0 = pack(AU ? GOLD : BASE), LK1 = pack(ICE), UPM = hex(AU ? GOLD.up : '#ffb432'), DNM = hex(AU ? GOLD.dn : '#c00f2c'), CORE = hex('#ffb44a');

  function mixc(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  function pack(L) { return { hl: hex(L.hl), wp: hex(L.wp), gs: [L.fill, L.gain, L.clear, L.pool], uq: hex(L.upd || '#000000'), dq: hex(L.dnd || '#000000') }; }
  for (var k0 in SC) { var s0 = SC[k0]; s0.eg = s0.glow; s0.kg = 1; if (!KG[k0]) continue;
    s0.up = hex(ICE.up); s0.dn = hex(ICE.dn); s0.kg = KG[k0];
    if (k0 === 'vip') { s0.up = hex(GOLD.up); s0.dn = hex(GOLD.dn); s0.eg = hex(GOLD.glow); continue; }
    s0.eg = /learn|gift|outro/.test(k0) ? mixc(hex(ICE.glow), s0.glow, .5) : hex(ICE.glow); // 這三段本來就有自己的光（青、金），邊上留一半
  }

  /* ---- 狀態：T＝滑到哪一頁（目標）；F＝畫面上現在是哪個地方（開始換頁那一下就換；X＝換頁換到哪了、換之前是哪裡）；C＝鏡頭和天色現在的值，用固定的時間追上去（滑多快都一樣順） ---- */
  var T = { key: FIX && SC[FIX] ? FIX : 'hero', dim: 0, member: FIX && AU ? 1 : 0 };
  var F = { key: '', s: SC.hero, t: 0, row: 0, flash: 0, bz: 0 };
  var X = { on: 0, t: 0, w: 1, s: SC.hero, key: 'hero', row: 0, ft: 0 }, TDUR = 2.4, dived = false;
  // 每一頁換過去的方法（對應著色器的 wave()）
  var WAY = { hero: 6, mhero: 4, features: 9, learn: 1, gift: 7, member: 2, join: 2, numbers: 5, partners: 8, community: 4, faq: 6, outro: 3, mpartners: 8, 'm-learn': 1, 'm-tools': 7, 'm-t7': 9, 'm-perks': 5, mfaq: 6, moutro: 3 };
  var C = { wet: 0, y: 6, pitch: -.3, y2: 6, pitch2: -.3, speed: .3, dawn: 0, dim: 0, top: [0, 0, 0], hor: [0, 0, 0], glow: [0, 0, 0], eg: [0, 0, 0], kg: 1, up: UP.slice(), dn: DN.slice(), lit: 0, litC: [0, 16], modeR: -10, mode: 0, x: 0, xb: 0, z: 0, t: 0, boost: 0, hw: 0, poff: 0, hd: 8, foc: 8 };
  var ALL_LIT = 260, CZ = 2.6, HP = Math.PI / 2;
  // 首屏立方體：TILT＝停下來的時候斜多少（正對著看只看得到一面，像一片板子），LOOK＝鏡頭從上面多斜往下看它，CUBE＝半邊長，CUBEY＝中心離地多高，KD＝在畫面上多大
  var TILT = .36, LOOK = .42, CUBE = 1.3, CUBEY = 2.25, KD = 2.9;
  // 巨棒：首屏是那顆立方體（kind＝cube），其他頁換頁的時候是前面長出來讓鏡頭鑽的那一根（kind＝portal）
  var G = { on: 0, kind: '', z: 0, hw: .72, st: 'off', t: 0, rise: 0, fill: 0, sink: 1, zon: 0, row: 0, warp: 0, n: 0, sw: 0, d0: 1, y0: 0, p0: 0, x0: 0, a0: 0, a1: 0, yt: 0 };
  var Q = { ang: TILT, n: 0, hold: 6, mv: 0, mt: 0, md: 1, fa: 0, ta: 0, drag: 0, moved: 0, fi: [0, 1, 2, 4], front: -1, nb: 1e9, nl: 0, cap: -1 };
  var Z = { ok: 0, cy: 0, w: 300 };
  function ez(x) { x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }

  /* ---- 立方體六個面的圖：一張 2048×1024 的大圖切 8 格（一格 512），用畫布現畫（字、截圖、標誌），著色器照 uFi 去拿。
     內容比面多一個，所以它可以一直往同一個方向轉下去：轉到背面的那一面偷偷換成下一樣。7 天報名過了截止時間就自動少一樣。 ---- */
  var T7_END = Date.parse('2026-12-15T18:00:00+08:00');
  var FACES = [
    { id: 't7', t: '7 天交易訓練', s: '第 1 場所有人都能聽', href: 'https://oxtrading.app/join/?e=7day&src=site', gold: 1 },
    { id: 'chart', t: 'OX 圖表', s: '一個網頁，看四個市場', href: '#chart', img: 'media/chart.webp', fy: .06 },
    { id: 'ai', t: 'OX AI', s: '看不懂的圖，叫 AI 畫給你看', href: '#ai', img: 'media/ai.webp', fy: .06 },
    { id: 'quest', t: '交易闖關', s: '用真的行情，考你自己', href: '#quest', img: 'media/quest.webp', fy: .1 },
    { id: 'plaza', t: '廣場', s: '看盤的時候，旁邊有人', href: '#plaza', img: 'media/plaza.webp', fy: 0 }
  ];
  var cubeEl = document.getElementById('cube'), capEl = document.getElementById('cube-cap');
  // 12/10 立方體先收起來（NOCUBE），首屏中間放回 7 天預告卡。
  // 程式留著：網址加 ?cube=0（黑玻璃）／1（透明水晶）／2（光線框）可以叫它出來
  var STY = (function () { var m = /[?&]cube=([012])/.exec(location.search); return m ? +m[1] : -1; })();
  var NOCUBE = STY < 0 || !cubeEl;
  root.setAttribute('data-cube', NOCUBE ? 'off' : 'on');
  var atlas = null, ag = null, atex = null, atlasOk = false, FONT = '-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif';
  function t7on() { return Date.now() < T7_END && !root.classList.contains('t7-over'); }
  function list() { return t7on() ? [0, 1, 2, 3, 4] : [1, 2, 3, 4]; }
  function rrect(x, y, w, h, r) { ag.beginPath(); ag.moveTo(x + r, y); ag.arcTo(x + w, y, x + w, y + h, r); ag.arcTo(x + w, y + h, x, y + h, r); ag.arcTo(x, y + h, x, y, r); ag.arcTo(x, y, x + w, y, r); ag.closePath(); }
  function tile(i) {
    var x = (i % 4) * 512, y = Math.floor(i / 4) * 512, f = FACES[i], g = ag, gr;
    g.clearRect(x, y, 512, 512); g.save(); rrect(x, y, 512, 512, 22); g.clip();
    g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    if (i === 5) {                                   // 頂面：只有 OX 標誌，底是透明的（露出立方體本身）
      var ps = document.querySelectorAll('#oxlogo path'), ok = false;
      if (ps.length && window.Path2D) {
        try {
          g.save(); g.translate(x + 256 - 980 * .3 / 2, y + 256 - 980 * .3 / 2); g.scale(.3, .3);
          for (var j = 0; j < ps.length; j++) { g.fillStyle = ps[j].getAttribute('fill') || '#fff'; if (g.fillStyle === '#000000' || ps[j].getAttribute('fill') === 'currentColor') g.fillStyle = '#fff'; g.fill(new Path2D(ps[j].getAttribute('d'))); }
          g.restore(); ok = true;
        } catch (e) { g.restore(); }
      }
      if (!ok) { g.fillStyle = '#fff'; g.font = '700 160px ' + FONT; g.textAlign = 'center'; g.fillText('OX', x + 256, y + 312); }
    } else if (f.gold) {                             // 7 天交易訓練：黑底、香檳金細字
      gr = g.createLinearGradient(x, y, x + 300, y + 512); gr.addColorStop(0, '#191009'); gr.addColorStop(1, '#040302'); g.fillStyle = gr; g.fillRect(x, y, 512, 512);
      g.fillStyle = '#ecd6a6'; g.font = '600 25px ' + FONT; g.fillText('第 1 場所有人都能聽', x + 44, y + 78);
      gr = g.createLinearGradient(x, y + 110, x, y + 230); gr.addColorStop(0, '#fff6dc'); gr.addColorStop(1, '#e0c48c'); g.fillStyle = gr;
      g.font = '700 132px ' + FONT; g.fillText('7 天', x + 38, y + 222);
      g.fillStyle = '#fff'; g.font = '600 64px ' + FONT; g.fillText('交易訓練', x + 42, y + 304);
      g.fillStyle = 'rgba(233,210,162,.35)'; g.fillRect(x + 44, y + 338, 424, 1.5);
      g.fillStyle = '#cfc8ba'; g.font = '500 29px ' + FONT; g.fillText('12/13・15・17・19　晚上 9 點', x + 44, y + 388);
      g.fillStyle = '#e9d2a2'; g.font = '600 31px ' + FONT; g.fillText('立即報名', x + 44, y + 456);
      g.strokeStyle = '#e9d2a2'; g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x + 184, y + 434); g.lineTo(x + 196, y + 445); g.lineTo(x + 184, y + 456); g.stroke();
    } else {                                         // 功能：整面就是實機畫面，名字小小放左下角
      g.fillStyle = '#05070c'; g.fillRect(x, y, 512, 512);
      if (f.im) { var sw = f.im.width, sy = Math.min(Math.max(0, f.im.height - sw), f.im.height * f.fy); g.drawImage(f.im, 0, sy, sw, Math.min(sw, f.im.height - sy), x, y, 512, 512 * Math.min(1, (f.im.height - sy) / sw)); }
      gr = g.createLinearGradient(x, y + 372, x, y + 512); gr.addColorStop(0, 'rgba(2,3,6,0)'); gr.addColorStop(1, 'rgba(2,3,6,.9)'); g.fillStyle = gr; g.fillRect(x, y + 372, 512, 140);
      g.fillStyle = '#fff'; g.font = '600 31px ' + FONT; g.fillText(f.t, x + 30, y + 478);
    }
    g.restore();
    if (i < 5) { g.lineWidth = 2; g.strokeStyle = f.gold ? 'rgba(233,210,162,.55)' : 'rgba(255,255,255,.16)'; rrect(x + 1, y + 1, 510, 510, 21); g.stroke(); }
  }
  function upload() {
    try {
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, atex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      atlasOk = true;
    } catch (e) { }
    gl.activeTexture(gl.TEXTURE0);
  }
  (function () {
    atex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, atex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.activeTexture(gl.TEXTURE0); gl.uniform1i(u('uFaces'), 2);
    if (NOCUBE) return;
    try { atlas = document.createElement('canvas'); atlas.width = 2048; atlas.height = 1024; ag = atlas.getContext('2d'); } catch (e) { ag = null; }
    if (!ag) return;
    for (var i = 0; i < 6; i++) tile(i);
    upload();
    setTimeout(function () {                         // 截圖晚一點再載，不擋第一個畫面
      FACES.forEach(function (f, i) {
        if (!f.img) return;
        var im = new Image(); im.onload = function () { f.im = im; tile(i); upload(); wake(); }; im.src = f.img;
      });
    }, 250);
  })();
  // 現在哪一樣在正面：四個側面各拿第幾格、下面那顆按鈕寫什麼
  function faces() {
    var L = list(), N = L.length, nb = Math.round(Q.ang / HP);
    if (nb === Q.nb && N === Q.nl) return;
    Q.nb = nb; Q.nl = N;
    for (var j = 0; j < 4; j++) { var r = ((j - nb) % 4 + 4) % 4; if (r === 3) r = -1; Q.fi[j] = L[(((nb + r) % N) + N) % N]; }
    var fr = L[((nb % N) + N) % N];
    if (fr !== Q.front) {
      Q.front = fr;
      if (capEl) { var f = FACES[fr]; capEl.setAttribute('href', f.href); capEl.className = 'cube-cap' + (f.gold ? ' gold' : '') + (Q.cap ? '' : ' off'); capEl.innerHTML = '<b></b><span></span><svg aria-hidden="true"><use href="#chev"/></svg>'; capEl.firstChild.textContent = f.t; capEl.childNodes[1].textContent = f.gold ? '立即報名' : f.s; }
    }
  }
  function turn(dur) { Q.fa = Q.ang; Q.ta = Q.n * HP + TILT; Q.mt = 0; Q.md = dur; Q.mv = 1; }
  function spin(dt) {
    if (!Q.drag) {
      if (Q.mv) { Q.mt += dt; Q.ang = Q.fa + (Q.ta - Q.fa) * ez(Q.mt / Q.md); if (Q.mt >= Q.md) { Q.mv = 0; Q.ang = Q.ta; } }   // 慢慢起步、慢慢停，不衝過頭
      else if (G.st === 'rest' && C.hw > .9) { Q.hold -= dt; if (Q.hold <= 0) { Q.n++; turn(1.25); Q.hold = 3; } }
    }
    faces();
  }
  if (cubeEl) {
    var P = null;
    var pEnd = function () {
      if (!P) return; var was = P.drag, v = P.v; P = null;
      if (was) { Q.drag = 0; var a = (Q.ang - TILT) / HP, n = Math.round(a - v * .4); Q.n = Math.max(Math.floor(a), Math.min(Math.ceil(a), n)); turn(.55); Q.hold = 5; Q.moved = performance.now(); wake(); }
    };
    cubeEl.addEventListener('pointerdown', function (e) { if (G.kind !== 'cube' || G.st === 'dive') return; P = { id: e.pointerId, x: e.clientX, y: e.clientY, a: Q.ang, lx: e.clientX, lt: performance.now(), v: 0, drag: 0 }; });
    cubeEl.addEventListener('pointermove', function (e) {
      if (!P || e.pointerId !== P.id) return;
      var dx = e.clientX - P.x, dy = e.clientY - P.y, now = performance.now();
      if (!P.drag) { if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { P.drag = 1; Q.drag = 1; Q.mv = 0; try { cubeEl.setPointerCapture(P.id); } catch (er) { } } else return; }
      P.v = (e.clientX - P.lx) / Math.max(8, now - P.lt); P.lx = e.clientX; P.lt = now;
      Q.ang = P.a - dx / Math.max(160, Z.w) * HP * 1.15; wake();      // 往左撥＝下一面從右邊轉過來
    });
    cubeEl.addEventListener('pointerup', pEnd); cubeEl.addEventListener('pointercancel', pEnd);
    var open = function (e) {
      if (performance.now() - Q.moved < 350 || !capEl) return;
      if (Q.front === 0 && !t7on()) { Q.nb = 1e9; faces(); return; }
      capEl.click();
    };
    cubeEl.addEventListener('click', open);                             // 點一下放 click，不放 pointerup（手機上才不會跟滑動打架）
    cubeEl.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { Q.n = Math.round((Q.ang - TILT) / HP) + (e.key === 'ArrowRight' ? 1 : -1); turn(.7); Q.hold = 5; wake(); } });
    if (capEl) capEl.addEventListener('click', function (e) { if (Q.front === 0 && !t7on()) { e.preventDefault(); Q.nb = 1e9; faces(); } });
  }

  /* ---- 首屏：鏡頭怎麼擺，立方體才會剛好落在網頁幫它留的那一格（#cube）裡，大小也對；網頁往上滑它就跟著往上 ---- */
  function fit() {
    var Hc = cv.clientHeight || window.innerHeight, zw, py;
    if (Z.ok) { zw = Z.w; py = Z.cy - window.pageYOffset; } else { zw = (cv.clientWidth || 390) * .64; py = Hc * .62; }
    var D = Math.max(6, Math.min(15, KD * Hc / zw)), uvy = Math.max(-1.3, Math.min(1.3, (Hc - 2 * py) / Hc));
    return { d: D, hd: D * Math.cos(LOOK), y: CUBEY + D * Math.sin(LOOK), poff: -Math.atan(uvy / 1.55) };
  }
  // 換到 key 這個地方（鑽過立方體的那一下，或剛打開網頁）：排法、天色、顏色一次換掉，那一下有閃光蓋住
  function place(key) {
    var s = SC[key] || SC.faq;
    F.key = key; F.s = s; F.t = 0;
    F.row = Math.round((C.z + (s.ahead || 0)) / CZ - .5);
    C.dawn = s.dawn; C.wet = s.wet || 0; X.on = 0;
    for (var i = 0; i < 3; i++) { C.top[i] = s.top[i]; C.hor[i] = s.hor[i]; C.glow[i] = s.glow[i]; C.eg[i] = s.eg[i]; C.kg = s.kg; C.up[i] = (s.up || UP)[i]; C.dn[i] = (s.dn || DN)[i]; }
  }
  // 換頁：同一批 K 棒照 WAY 那個方向，一格一格降下去再升成新的地方；鏡頭、天色慢慢跟過去
  function morph(key) {
    X.on = 1; X.t = 0; X.w = WAY[key] || 1; X.s = F.s; X.key = F.key; X.row = F.row; X.ft = F.t;
    F.key = key; F.s = SC[key] || SC.faq; F.row = Math.round((C.z + (F.s.ahead || 0)) / CZ - .5); F.t = -1.5;   // 大門、計數器這種會自己動的，等它升起來才開始
    if (G.on) { G.st = 'fall'; G.t = 0; }
  }
  function spawnCube() {
    var f = fit();
    G.on = 1; G.kind = 'cube'; G.st = 'rise'; G.t = 0; G.rise = 0; G.fill = 1; G.sink = 1; G.zon = 0; G.sw = 0; G.hw = CUBE; C.hd = f.hd; G.z = C.z + f.hd;
    Q.n = Math.round((Q.ang - TILT) / HP); Q.ang = Q.n * HP + TILT - 1.1; Q.hold = G.n ? 3.4 : 6; Q.nb = 1e9; turn(1.7);   // 一邊長大一邊轉進來
    if (G.n++ === 0 && C.t < .5) C.lit = -20;        // 剛打開網頁：城市先暗著，立方體長好了才從它往外一圈圈亮
  }
  // 第一次離開首屏：前面長一根水晶 K 棒出來鑽（有立方體就鑽立方體正面那一面）
  function startDive() {
    dived = true;
    if (!(G.on && G.kind === 'cube')) {
      G.row = Math.ceil((C.z + 6.5 + C.speed * .35) / CZ - .5); G.z = (G.row + .5) * CZ;
      G.on = 1; G.kind = 'portal'; G.hw = .72; G.rise = 0; G.fill = 0; G.sink = 1; G.zon = 1;
    }
    G.st = 'dive'; G.t = 0; G.sw = 0;
    G.d0 = Math.max(.5, G.z - G.hw - C.z); G.y0 = C.y; G.p0 = C.pitch + C.poff; G.x0 = C.xb; C.hw = 0; C.poff = 0;
    G.yt = G.kind === 'cube' ? CUBEY : Math.max(2.2, Math.min(8.2, C.y));
    G.a0 = Q.ang; G.a1 = Math.round(Q.ang / HP) * HP; Q.mv = 0; Q.drag = 0;
  }

  function step(dt) {
    C.t += dt; F.t += dt;
    if (T.key !== F.key) {
      if (C.t < .8 && G.st !== 'dive') { G.on = 0; G.st = 'off'; G.kind = ''; G.zon = 0; place(T.key); }   // 剛打開：直接在那個地方，不用鑽
      else if (G.st !== 'dive' && !X.on) { if (!dived && (F.key === 'hero' || F.key === 'mhero')) startDive(); else morph(T.key); }
    }
    if (X.on) { X.t += dt * (T.key !== F.key ? 2.2 : 1); X.ft += dt; if (X.t >= TDUR) X.on = 0; }   // 滑很快：這一段加速換完，再直接換到最後停的那一頁
    if (!NOCUBE && F.key === 'hero' && T.key === 'hero' && !G.on && (!X.on || X.t > TDUR * .7)) spawnCube();
    var k1 = 1 - Math.exp(-dt / .55), k2 = 1 - Math.exp(-dt / .4), kc = 1 - Math.exp(-dt / .7), i;
    C.dim += (T.dim - C.dim) * (1 - Math.exp(-dt / .45));
    C.boost += (0 - C.boost) * (1 - Math.exp(-dt / .5));
    if (RUSH) { RUSH += dt; C.boost = 58 * ez((RUSH - 1) / .7); k1 = k2 = 1 - Math.exp(-dt / .12); }
    var vt = 0, tau = .35, free = true, d = G.on ? G.z - G.hw - C.z : 1e3, tf = -1;   // d＝鏡頭到巨棒正面還有多遠
    if (G.st === 'dive') {
      G.t += dt;
      if (G.kind === 'cube') G.rise += (1 - G.rise) * (1 - Math.exp(-dt / .14));
      else { G.rise = ez(G.t / .32); G.fill = ez((G.t - .08) / .4); G.sink = 1 - ez(G.t / .22); }
      var vin = Math.max(3.6, G.hw / .2);
      if (!G.sw) {
        free = false;
        if (d > 0) {                                  // 衝過去：高度、角度都照「還剩多遠」走，到正面的時候剛好對正
          var kd = ez(1 - d / G.d0);
          C.y = G.y0 + (G.yt - G.y0) * kd; C.pitch = G.p0 * (1 - kd); C.xb = G.x0 * (1 - kd);
          if (G.kind === 'cube') Q.ang = G.a0 + (G.a1 - G.a0) * kd;
          vt = Math.min(26, 4 + d * 2.6); tau = .25; tf = Math.max(2.5, d + G.hw);
        } else {                                      // 在水晶裡面：慢下來，越往中間越亮
          C.y = G.yt; C.pitch = 0; C.xb = 0; if (G.kind === 'cube') Q.ang = G.a1;
          vt = vin; tau = .1; F.flash = Math.max(F.flash, ez(-d / G.hw));
          if (d <= -G.hw) { place(T.key); G.sw = 1; F.flash = 1; C.y2 = C.y; C.pitch2 = 0; }   // 到正中間：換地方
        }
        if (G.kind === 'cube') faces();
      } else {
        if (d > -2 * G.hw) { vt = vin; tau = .1; free = false; }
        if (d < -2 * G.hw - .4) { G.on = 0; G.st = 'off'; G.kind = ''; G.zon = 0; }
      }
    }
    var s = F.s, hero = F.key === 'hero', f = hero ? fit() : null;
    if (free) {
      var ty = hero ? f.y : s.yw && cv.clientWidth > cv.clientHeight ? s.yw : s.y, tp = hero ? -LOOK : s.pitch;
      C.y2 += (ty - C.y2) * k1; C.y += (C.y2 - C.y) * k2;            // 兩段追：起步和停下都是緩的
      C.pitch2 += (tp - C.pitch2) * k1; C.pitch += (C.pitch2 - C.pitch) * k2;
      C.xb += ((C.y > 9.4 ? s.x || 0 : 0) - C.xb) * k1;            // 飛得比 K 棒高了才往旁邊挪，不會擦到
      C.hw += ((hero ? 1 : 0) - C.hw) * (1 - Math.exp(-dt / .5));
      vt = s.speed + C.boost;
      if (s.rest) { vt = Math.max(0, Math.min(s.speed, ((F.row + .5) * CZ - s.rest - C.z) * .9)); tau = .3; }   // 飛到它前面就停
    }
    if (hero) { C.hd += (f.hd - C.hd) * k1; C.poff = f.poff * C.hw; if (tf < 0) tf = f.d; } else C.poff = 0;
    if (tf < 0) tf = s.foc || C.y * FOCK;
    C.foc += (tf - C.foc) * (1 - Math.exp(-dt / .3));
    for (i = 0; i < 3; i++) { C.top[i] += (s.top[i] - C.top[i]) * kc; C.hor[i] += (s.hor[i] - C.hor[i]) * kc; C.glow[i] += (s.glow[i] - C.glow[i]) * kc; C.eg[i] += (s.eg[i] - C.eg[i]) * kc; if (!i) C.kg += (s.kg - C.kg) * kc; }
    for (i = 0; i < 3; i++) { C.up[i] += ((s.up || UP)[i] - C.up[i]) * kc; C.dn[i] += ((s.dn || DN)[i] - C.dn[i]) * kc; }
    C.dawn += (s.dawn - C.dawn) * kc; C.wet += ((s.wet || 0) - C.wet) * kc;
    C.speed += (vt - C.speed) * (1 - Math.exp(-dt / tau));
    C.z += C.speed * dt;
    if (G.on && G.kind === 'cube' && G.st !== 'dive') {              // 立方體跟著鏡頭往前滑，一直在同一個位置
      G.t += dt; if (G.st === 'rise') { G.rise = ez(G.t / 1.6); if (G.t >= 1.6) G.st = 'rest'; } else if (G.st === 'fall') { G.rise *= Math.exp(-dt / .22); if (G.rise < .01) { G.on = 0; G.st = 'off'; G.kind = ''; } }
      G.z = C.z + C.hd; spin(dt);
    }
    if (C.z > PERIOD) { C.z -= PERIOD; C.litC[1] -= PERIOD; G.z -= PERIOD; G.row -= 128; F.row -= 128; X.row -= 128; }
    F.bz = G.on && G.kind === 'cube' ? G.z : C.z + C.hd;
    var cap = G.on && G.kind === 'cube' && G.st !== 'dive' && G.st !== 'fall' && G.rise > .5 ? 1 : 0;   // 立方體不在的時候，下面那顆按鈕也收起來
    if (cap !== Q.cap) { Q.cap = cap; if (capEl) capEl.classList.toggle('off', !cap); }
    C.x = C.xb + Math.sin(C.t * .07) * .22 * (1 - C.hw);
    if (G.st !== 'dive' || G.sw) F.flash *= Math.exp(-dt / .3);
    var near = G.st === 'dive' && d < 2.6 && d > -2 * G.hw - .2;
    G.warp += ((near ? 1 : 0) - G.warp) * (1 - Math.exp(-dt / (near ? .14 : .4)));
    // 燈：從 litC 往外一圈圈亮出去
    if (C.lit < 0) { if (!(hero && G.on && G.st === 'rise' && G.t < 1.2)) { C.lit = 0; C.litC[0] = 0; C.litC[1] = G.on ? G.z : C.z + 16; } }
    else if (C.lit < ALL_LIT) C.lit = Math.min(ALL_LIT, C.lit + dt * (26 + C.lit * .9));
    else C.litC[1] = C.z + 16;
    if (RUSH) { var ru = ez((RUSH - 1.12) / .62); C.litC[0] = 0; C.litC[1] = C.z + 40; C.lit = 58 * (1 - ru) + .01; C.dawn = s.dawn * (1 + ru * 1.4); }   // 光一排一排往前收，收進黑卡
    // 會員：酒紅金從鏡頭腳下往外掃
    var mt = T.member ? 1 : 0;
    C.mode += (mt - C.mode) * (1 - Math.exp(-dt / .25));
    if (mt) C.modeR = Math.min(240, C.modeR + dt * 95); else C.modeR = Math.max(-10, C.modeR - dt * 160);
  }

  var W = 0, H = 0, CW = 0, CH = 0, scale = 1, slow = 0;       // W、H＝算光的那張；CW、CH＝畫布
  function size() {
    var w = cv.clientWidth || window.innerWidth, h = cv.clientHeight || window.innerHeight;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var s = Math.min(dpr, Math.sqrt(820000 / (w * h)));               // 最多畫 82 萬點，再多眼睛也分不出來
    var nw = Math.max(64, Math.round(w * s * scale)), nh = Math.max(64, Math.round(h * s * scale)), cw = Math.max(64, Math.round(w * s)), ch = Math.max(64, Math.round(h * s));
    if (nw === W && nh === H && (!dof || (cw === CW && ch === CH))) return;
    W = nw; H = nh; target();
    if (!dof) { cw = W; ch = H; }                                       // 沒有第二道的手機：直接畫在畫布上，畫布只好跟著變小
    if (cw !== CW || ch !== CH) { CW = cw; CH = ch; cv.width = CW; cv.height = CH; }
  }
  function draw() {
    var s = F.s, cube = G.on && G.kind === 'cube', lo, top, hw;
    if (dof) gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.viewport(0, 0, W, H);
    gl.uniform1f(u('uFocus'), C.foc); gl.uniform1f(u('uAp'), dof ? AP : 0);
    gl.uniform2f(u('uRes'), W, H); gl.uniform1f(u('uTime'), C.t % 3600);
    gl.uniform3f(u('uCam'), C.x, C.y, C.z); gl.uniform1f(u('uPitch'), C.pitch + C.poff); gl.uniform1f(u('uYaw'), Math.sin(C.t * .05) * .05 * (1 - C.hw));
    gl.uniform1f(u('uLit'), C.lit); gl.uniform2f(u('uLitC'), C.litC[0], C.litC[1]);
    gl.uniform1f(u('uModeR'), C.modeR); gl.uniform1f(u('uMode'), C.modeR > -9 ? 1 : 0); gl.uniform1f(u('uDim'), C.dim); gl.uniform1f(u('uDawn'), C.dawn);
    gl.uniform3fv(u('uTop'), C.top); gl.uniform3fv(u('uHor'), C.hor); gl.uniform3fv(u('uGlow'), C.glow);
    var hz = NOCUBE ? -1e5 : F.bz;
    gl.uniform3f(u('uTr'), Math.min(1, X.t / TDUR), X.w, X.on); gl.uniform1f(u('uFb'), X.s.form); gl.uniform3f(u('uFc'), X.key === 'hero' ? hz : X.row, C.z / CZ, X.ft);
    gl.uniform1f(u('uForm'), s.form); gl.uniform3f(u('uFa'), F.key === 'hero' ? hz : F.row, C.z / CZ, F.t);   // 沒有立方體：首屏不用讓出中間那條路
    if (cube) { var cy = CUBEY + Math.sin(C.t * .7) * .05; hw = CUBE * G.rise; lo = cy - hw; top = cy + hw; }
    else { hw = G.hw; lo = .04; top = lo + (9.7 - lo) * G.rise; }
    gl.uniform4f(u('uG'), G.z, lo, top, G.on && G.rise > .004 ? 1 : 0); gl.uniform1f(u('uGw'), hw);
    gl.uniform4f(u('uGf'), cube ? top + 1 : lo - 1.2 + (top - lo + 1.8) * G.fill, cube ? 1 : ez((G.fill - .9) / .1), cube ? .3 + .7 * G.rise : G.fill, top);
    gl.uniform3f(u('uGs'), G.row, G.row, G.zon ? G.sink : 1); gl.uniform1f(u('uGz'), G.zon ? 1 : 0);
    var ga = cube ? Q.ang : 0; gl.uniform2f(u('uGr'), Math.cos(ga), Math.sin(ga));
    gl.uniform1f(u('uFace'), cube && atlasOk ? 1 : 0); gl.uniform1f(u('uSty'), Math.max(STY, 0)); gl.uniform4f(u('uFi'), Q.fi[0], Q.fi[1], Q.fi[2], Q.fi[3]);
    var mm = Math.min(1, Math.max(0, C.mode));
    gl.uniform3fv(u('uHl'), mixc(LK1.hl, LK0.hl, mm)); gl.uniform3fv(u('uWp'), mixc(LK1.wp, LK0.wp, mm)); gl.uniform4fv(u('uCr'), mixc(LK1.gs, LK0.gs, mm));
    gl.uniform3fv(u('uEg'), C.eg); gl.uniform1f(u('uKg'), C.kg); gl.uniform3fv(u('uUq'), AU ? LK0.uq : LK1.uq); gl.uniform3fv(u('uDq'), AU ? LK0.dq : LK1.dq); gl.uniform3fv(u('uRt'), AU ? [1.2, .86, .5] : [.4, .78, 1.3]); gl.uniform3fv(u('uVt'), AU ? [1.25, 1., .78] : [.8, 1.04, 1.45]);
    gl.uniform1f(u('uWet'), C.wet); gl.uniform3fv(u('uCoreC'), CORE);
    gl.uniform3fv(u('uUp'), C.up); gl.uniform3fv(u('uDn'), C.dn); gl.uniform3fv(u('uUpM'), UPM); gl.uniform3fv(u('uDnM'), DNM);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (dof) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, CW, CH); gl.useProgram(pg2);
      gl.uniform1i(u2('uT'), 1); gl.uniform2f(u2('uRes'), CW, CH); gl.uniform1f(u2('uTime'), C.t % 3600); gl.uniform1f(u2('uWarp'), G.warp);
      if (C.mode > .5) gl.uniform4f(u2('uFl'), 1, .86, .62, F.flash * .24); else gl.uniform4f(u2('uFl'), .5, .74, 1, F.flash * .24);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(pg);
    }
  }

  var last = 0, raf = 0, acc = 0, nfr = 0, avg = 16;
  var shown = false;
  function frame(t) {
    if (!shown) { shown = true; setTimeout(function () { root.setAttribute('data-city-ready', ''); }, 30); }
    raf = 0;
    var dt = last ? (t - last) / 1000 : .016; last = t;
    if (dt > .1) dt = .1;
    // 手機太慢就自動把解析度降一級（連續一秒多都慢才降，不來回跳）
    acc += dt; nfr++;
    if (nfr >= 40) { avg = acc / nfr * 1000; acc = 0; nfr = 0; if (avg > 24 && scale > .5) { slow++; if (slow >= 2) { scale *= .8; slow = 0; size(); } } else slow = 0; }
    if (reduce && T.key !== F.key) { place(T.key); for (var q = 0; q < 160; q++) step(.05); }   // 設定「減少動態效果」的人：直接擺好，不演過場
    step(dt); draw();
    if (document.hidden || reduce || HOLD) return;
    // 沒在滑的時候一秒約 60 張（120Hz 的手機省一半）；在滑、鏡頭在飛的時候照螢幕跑滿
    raf = 1; if (t - lt > 2500) setTimeout(function () { requestAnimationFrame(frame); }, 10); else requestAnimationFrame(frame);
  }
  function tilt(f) { return -Math.atan((1 - 2 * Math.max(.12, Math.min(.7, f))) / 1.55); }   // 地平線放在畫面由上往下 f 的地方，鏡頭要低頭幾度
  function settle() { var s = SC[FIX]; if (!s) return; HOLD = window.OXHOLD ? 1 : 0; if (window.OXFX && window.OXFX.f) s.pitch = tilt(window.OXFX.f); place(FIX); C.y = C.y2 = s.yw && cv.clientWidth > cv.clientHeight ? s.yw : s.y; C.pitch = C.pitch2 = s.pitch; C.foc = s.foc; C.speed = s.speed; C.hw = 0; C.lit = ALL_LIT; if (AU) { C.mode = 1; C.modeR = 240; } }
  if (FIX) settle();
  function wake() { if (!raf && !HOLD) { last = 0; raf = requestAnimationFrame(frame); } }

  /* ---- 現在滑到哪一頁。每頁開頭的大標題那一屏背景全亮，內容卡片進到畫面中間只暗一點點。
     首屏比較特別：立方體那一格滑到畫面上面四分之一，就算離開首屏（鏡頭鑽進立方體） ---- */
  var secs = [], ly = 0, lt = 0;
  function measure() {
    if (FIX) return;
    secs = [];
    var mode = root.getAttribute('data-mode') === 'member';
    var list = document.querySelectorAll('main > section');
    for (var i = 0; i < list.length; i++) {
      var s = list[i]; if (s.offsetParent === null) continue;
      var key = s.id || (s.classList.contains('hero-m') ? 'mhero' : s.classList.contains('hero') ? 'hero' : s.classList.contains('outro') ? 'outro' : 'faq');
      if (mode && (key === 'faq' || key === 'outro' || key === 'partners')) key = 'm' + key;
      var r = s.getBoundingClientRect(), top = r.top + window.pageYOffset;
      var st = s.querySelector('.scene');                                // 大景那一屏
      var est = st && root.classList.contains('lay') && !s.classList.contains('hero') && !s.classList.contains('ld');   // 這段還沒排（about.js 的「0」）
      var sb = est ? top + window.innerHeight : st ? st.getBoundingClientRect().bottom + window.pageYOffset : (key === 'outro' || key === 'moutro' ? top + r.height : top);
      if (key === 'hero') sb = Math.max(sb, top + window.innerHeight * .75);
      secs.push({ key: key, top: top, bottom: top + r.height, stage: sb });
    }
    T.member = mode ? 1 : 0;
    var cr = cubeEl && cubeEl.offsetParent !== null ? cubeEl.getBoundingClientRect() : null;
    Z.ok = cr && cr.width > 40 ? 1 : 0;
    if (Z.ok) { Z.cy = cr.top + window.pageYOffset + cr.height / 2; Z.w = Math.min(cr.width, cr.height * .88); }
    locate();
  }
  function locate() {
    var vh = window.innerHeight, y = window.pageYOffset, c = y + vh * .5;
    for (var i = 0; i < secs.length; i++) {
      var s = secs[i];
      if (c < s.bottom || i === secs.length - 1) {
        var key = s.key;
        if (key === 'hero' && Z.ok && secs[i + 1] && Z.cy - y <= vh * .25) key = secs[i + 1].key;
        T.key = SC[key] ? key : 'faq';
        T.dim = c < s.stage - vh * .12 ? 0 : 1;
        break;
      }
    }
  }
  function onScroll() {
    var now = performance.now(), y = window.pageYOffset;
    if (lt) { var v = (y - ly) / Math.max(8, now - lt) * 1000; C.boost = Math.max(-1.5, Math.min(5, C.boost * .6 + v / 700)); }
    ly = y; lt = now;
    locate(); wake();
  }
  root.setAttribute('data-city', 'on');                              // 先開，網頁才會把立方體那一格排出來給 measure 量
  if (!FIX && document.querySelector('main > section')) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', measure);
    window.addEventListener('ox:laid', function () { measure(); wake(); });
    if (window.MutationObserver) new MutationObserver(function () { setTimeout(function () { measure(); if (T.key !== F.key) wake(); }, 60); }).observe(root, { attributes: true, attributeFilter: ['data-mode'] });
    measure();
  }
  var rt = 0, lw = 0;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () { if (Math.abs(window.innerWidth - lw) > 2 || !('ontouchstart' in window)) { lw = window.innerWidth; size(); } measure(); wake(); }, 160); // 手機網址列收合只改高度，不重建畫布
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
  lw = window.innerWidth; size();
  if (reduce) { for (var ri = 0; ri < 200; ri++) step(.05); C.lit = ALL_LIT; draw(); root.setAttribute('data-city-ready', ''); } else { C.lit = ALL_LIT; wake(); }   // 底下先放的靜態圖是全亮的，接上去才不會暗一下

  // 測試用：go＝像滑過去一樣（會鑽）、jump＝直接擺到那個地方、snap＝快轉到停下來的樣子
  window.OXCITY = {
    aim: function (f) { var s = SC[FIX]; if (!s) return; s.pitch = tilt(f); if (!shown || reduce) C.pitch = C.pitch2 = s.pitch; wake(); },   // 地平線對準黑卡
    rush: function (on) { if (reduce) return; RUSH = on ? 1 : 0; if (!on) { C.boost = 0; C.speed = 0; C.lit = 0; C.litC[0] = 0; C.litC[1] = C.z + 15; } wake(); },
    hold: function (on) { HOLD = on ? 1 : 0; if (!on) wake(); },
    go: function (key, dim, member) { T.key = key; T.dim = dim || 0; T.member = member ? 1 : 0; wake(); },
    jump: function (key, member) { T.key = key; T.member = member ? 1 : 0; G.on = 0; G.st = 'off'; G.kind = ''; G.zon = 0; F.flash = 0; place(key); C.lit = ALL_LIT; wake(); },
    snap: function (n) { for (var i = 0; i < (n || 400); i++) step(.05); draw(); },
    info: function () { var e = gl.getExtension('WEBGL_debug_renderer_info'); return { gpu: e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : '', w: W, h: H, scale: scale, ms: avg, key: T.key, at: F.key, dim: T.dim, lit: C.lit, g: G.kind + '/' + G.st, front: Q.front }; },
    bench: function (n) { var px = new Uint8Array(4), t = performance.now(); for (var i = 0; i < n; i++) { draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); } return (performance.now() - t) / n; },
    step: function (dt, n) { for (var i = 0; i < (n || 1); i++) step(dt); draw(); },
    C: C, T: T, F: F, SC: SC, G: G, Q: Q, Z: Z
  };
  }
  }
})();
