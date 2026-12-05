const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./data-DOyl_z8W.js","./rolldown-runtime-XKyaHtl9.js","./react-DpdTmLWO.js","./tickers-DwbqTdJ8.js","./bitget-QCyg8SpR.js","./i18n-BV1WkFrm.js","./tw-mtBNwFDn.js","./market-BszruS6W.js","./exchanges-Dobim5Be.js","./feed-WdBQz4pa.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-XKyaHtl9.js";import{a as t,i as n,r}from"./react-DpdTmLWO.js";import{a as i,c as a,d as o,i as s,l as c,t as l,u,v as d,y as f}from"./bitget-QCyg8SpR.js";import{c as p,h as m,v as h}from"./tw-mtBNwFDn.js";function g(e){let t=e===`dark`,n=t?`#FFFFFF`:`#000000`,r=t?`#0F0F0F`:`#FFFFFF`;return{symbol:{colorPrevClose:!1,body:{visible:!0,up:r,down:n},borders:{visible:!0,up:n,down:n},wick:{visible:!0,up:n,down:n},bars:{up:n,down:n,thin:!0,openTicks:!0},line:{color:`#2962FF`,width:2,style:`solid`},area:{line:`#2962FF`,width:2,top:`rgba(41, 98, 255, 0.28)`,bottom:`rgba(41, 98, 255, 0.05)`},baseline:{level:50,width:2,topLine:`#089981`,topFill1:`rgba(8, 153, 129, 0.28)`,topFill2:`rgba(8, 153, 129, 0.05)`,bottomLine:`#F23645`,bottomFill1:`rgba(242, 54, 69, 0.05)`,bottomFill2:`rgba(242, 54, 69, 0.28)`},columns:{up:`rgba(8, 153, 129, 0.5)`,down:`rgba(242, 54, 69, 0.5)`},highlow:{body:`#2962FF`,border:`#2962FF`},precision:`default`,timezone:`Asia/Taipei`,special:{boxMode:`atr`,atrLen:14,box:0,lines:3,range:0,reversal:3}},status:{logo:!0,title:!0,titleMode:`desc`,chartValues:!0,barChange:!0,volume:!0,lastDayChange:!1,indTitles:!0,indInputs:!0,indValues:!0,background:!0,bgOpacity:50},scales:{currencyUnit:!0,scaleModes:!1,lockRatio:!1,placement:`auto`,noOverlap:!0,plusButton:!0,countdown:!0,symbolLabel:`valueLine`,highLow:!1,prevClose:!1,indicatorsLabels:!0,dayOfWeek:!0,dateFormat:`yy/MM/dd`,time24h:!0,dfv:2},canvas:{bgType:`solid`,bg:r,bg2:t?`#0F0F0F`:`#FFFFFF`,grid:`none`,gridV:t?`rgba(242, 242, 242, 0.06)`:`rgba(42, 46, 57, 0.06)`,gridH:t?`rgba(242, 242, 242, 0.06)`:`rgba(42, 46, 57, 0.06)`,paneSep:t?`#2E2E2E`:`#E0E3EB`,crosshair:{color:t?`#999999`:`#9598A1`,width:1,style:`dashed`},watermark:{visible:!0,color:t?`rgba(255, 255, 255, 0.06)`:`rgba(19, 23, 34, 0.06)`,showInterval:!0,showDesc:!0},scaleText:t?`#DBDBDB`:`#131722`,scaleFont:12,scaleLines:t?`rgba(242, 242, 242, 0.12)`:`rgba(42, 46, 57, 0.14)`,navButtons:`hover`,paneButtons:`hover`,marginTop:10,marginBottom:8,marginRight:10},trading:{showBuySell:!0,showExecutions:!0,pnlMode:`money`,quickSize:1e3},alertCfg:{lineColor:`#FF9800`,onlyActive:!0,sound:!0,autoHide:!0,soundId:`ding`,soundSec:0,volume:100,popup:!0,v:2},events:{sessionBreaks:!1,sessionColor:t?`rgba(255,255,255,0.25)`:`rgba(41,98,255,0.35)`,sessionStyle:`dashed`}}}function _(e,t){let n=g(t),r=(e,t)=>{if(t==null||typeof e!=`object`||Array.isArray(e))return t??e;let n={};for(let i of Object.keys(e))n[i]=t&&typeof t==`object`&&i in t?r(e[i],t[i]):e[i];return n},i=r(n,e),a=e?.alertCfg;a&&!a.v&&((!a.soundId||a.soundId===`chime`&&(a.soundSec??10)===10)&&(i.alertCfg.soundId=`ding`,i.alertCfg.soundSec=0),(a.volume??90)===90&&(i.alertCfg.volume=100)),i.alertCfg.v=2;let o=e?.scales;return!o||o.dfv||o.dateFormat&&o.dateFormat!==`dd MMM 'yy`||(i.scales.dateFormat=`yy/MM/dd`),i.scales.dfv=2,i}var v=[{v:`close`,n:[`收盤價`,`收盘价`,`close`]},{v:`open`,n:[`開盤價`,`开盘价`,`open`]},{v:`high`,n:[`最高價`,`最高价`,`high`]},{v:`low`,n:[`最低價`,`最低价`,`low`]},{v:`hl2`,n:[`hl2`,`hl2`,`hl2`]},{v:`hlc3`,n:[`hlc3`,`hlc3`,`hlc3`]},{v:`ohlc4`,n:[`ohlc4`,`ohlc4`,`ohlc4`]},{v:`hlcc4`,n:[`hlcc4`,`hlcc4`,`hlcc4`]}],y=e=>e!==e,b=(e,t=0)=>e===e?e:t,x=e=>Array(e).fill(NaN);function S(e,t){switch(t){case`open`:return e.map(e=>e.open);case`high`:return e.map(e=>e.high);case`low`:return e.map(e=>e.low);case`hl2`:return e.map(e=>(e.high+e.low)/2);case`hlc3`:return e.map(e=>(e.high+e.low+e.close)/3);case`ohlc4`:return e.map(e=>(e.open+e.high+e.low+e.close)/4);case`hlcc4`:return e.map(e=>(e.high+e.low+e.close+e.close)/4);case`volume`:return e.map(e=>e.volume);default:return e.map(e=>e.close)}}var C=e=>e.map(e=>e.close),w=e=>e.map(e=>e.high),T=e=>e.map(e=>e.low),E=e=>e.map(e=>e.volume);function ee(e,t=1){let n=x(e.length);for(let r=t;r<e.length;r++)n[r]=e[r-t];return n}function D(e,t=1){let n=x(e.length);for(let r=t;r<e.length;r++)n[r]=e[r]-e[r-t];return n}var te=D;function O(e,t){let n=x(e.length),r=0,i=0;for(let a=0;a<e.length;a++)y(e[a])?i++:r+=e[a],a>=t&&(y(e[a-t])?i--:r-=e[a-t]),a>=t-1&&i===0&&(n[a]=r);return n}function k(e,t){return O(e,t).map(e=>e/t)}function A(e,t){let n=2/(t+1),r=x(e.length),i=NaN;for(let t=0;t<e.length;t++){let a=e[t];y(a)?r[t]=NaN:(i=y(i)?a:n*a+(1-n)*i,r[t]=i)}return r}function j(e,t){let n=1/t,r=x(e.length),i=k(e,t),a=NaN;for(let t=0;t<e.length;t++)y(a)?y(i[t])||(a=i[t],r[t]=a):(y(e[t])||(a=n*e[t]+(1-n)*a),r[t]=a);return r}function ne(e,t){let n=x(e.length),r=t*(t+1)/2;for(let i=t-1;i<e.length;i++){let a=0,o=!0;for(let n=0;n<t;n++){let r=e[i-n];if(y(r)){o=!1;break}a+=r*(t-n)}o&&(n[i]=a/r)}return n}function re(e){let t=x(e.length);for(let n=3;n<e.length;n++)t[n]=e[n-3]/6+e[n-2]*2/6+e[n-1]*2/6+e[n]/6;return t}function ie(e,t,n){let r=k(e.map((e,n)=>e*t[n]),n),i=k(t,n);return r.map((e,t)=>e/i[t])}function ae(e,t){let n=ne(e,Math.floor(t/2)),r=ne(e,t);return ne(n.map((e,t)=>2*e-r[t]),Math.floor(Math.sqrt(t)))}function oe(e,t,n=!0){let r=x(e.length),i=k(e,t);for(let a=t-1;a<e.length;a++){if(y(i[a]))continue;let o=0;for(let n=0;n<t;n++){let t=e[a-n]-i[a];o+=t*t}r[a]=Math.sqrt(o/(n?t:t-1))}return r}function se(e,t){let n=x(e.length),r=k(e,t);for(let i=t-1;i<e.length;i++){if(y(r[i]))continue;let a=0;for(let n=0;n<t;n++)a+=Math.abs(e[i-n]-r[i]);n[i]=a/t}return n}function ce(e,t){let n=x(e.length);for(let r=t-1;r<e.length;r++){let i=-1/0;for(let n=0;n<t;n++)e[r-n]>i&&(i=e[r-n]);n[r]=i===-1/0?NaN:i}return n}function le(e,t){let n=x(e.length);for(let r=t-1;r<e.length;r++){let i=1/0;for(let n=0;n<t;n++)e[r-n]<i&&(i=e[r-n]);n[r]=i===1/0?NaN:i}return n}function ue(e,t){let n=x(e.length);for(let r=t-1;r<e.length;r++){let i=-1/0,a=0;for(let n=0;n<t;n++)e[r-n]>i&&(i=e[r-n],a=-n);n[r]=a}return n}function de(e,t){let n=x(e.length);for(let r=t-1;r<e.length;r++){let i=1/0,a=0;for(let n=0;n<t;n++)e[r-n]<i&&(i=e[r-n],a=-n);n[r]=a}return n}function fe(e,t=!0){return e.map((n,r)=>{if(r===0)return t?n.high-n.low:NaN;let i=e[r-1].close;return Math.max(n.high-n.low,Math.abs(n.high-i),Math.abs(n.low-i))})}function pe(e,t){return j(fe(e,!0),t)}function me(e,t){let n=e.map((t,n)=>n===0?NaN:Math.max(t-e[n-1],0)),r=e.map((t,n)=>n===0?NaN:Math.max(e[n-1]-t,0)),i=j(n,t),a=j(r,t);return i.map((e,t)=>{let n=a[t];return y(e)||y(n)?NaN:n===0?100:e===0?0:100-100/(1+e/n)})}function he(e,t,n,r){let i=ce(t,r),a=le(n,r);return e.map((e,t)=>100*(e-a[t])/(i[t]-a[t]))}function ge(e,t){let n=k(e,t),r=se(e,t);return e.map((e,t)=>(e-n[t])/(.015*r[t]))}function _e(e){let t=0;return e.map(e=>t+=b(e))}function ve(e,t,n=0){let r=x(e.length);for(let i=t-1;i<e.length;i++){let a=0,o=0,s=0,c=0,l=!0;for(let n=0;n<t;n++){let r=e[i-t+1+n];if(y(r)){l=!1;break}a+=n,o+=r,s+=n*r,c+=n*n}if(!l)continue;let u=(t*s-a*o)/(t*c-a*a),d=(o-u*a)/t;r[i]=d+u*(t-1-n)}return r}function ye(e,t,n){let r=x(e.length);for(let i=n-1;i<e.length;i++){let a=0,o=0,s=0,c=0,l=0;for(let r=0;r<n;r++){let n=e[i-r],u=t[i-r];a+=n,o+=u,s+=n*n,c+=u*u,l+=n*u}let u=l/n-a/n*(o/n),d=s/n-(a/n)**2,f=c/n-(o/n)**2;r[i]=u/Math.sqrt(d*f)}return r}function be(e,t,n){let r=x(e.length);for(let i=t+n;i<e.length;i++){let a=i-n,o=e[a],s=!0;for(let n=1;n<=t&&s;n++)e[a-n]>=o&&(s=!1);for(let t=1;t<=n&&s;t++)e[a+t]>o&&(s=!1);s&&(r[i]=o)}return r}function xe(e,t,n){let r=x(e.length);for(let i=t+n;i<e.length;i++){let a=i-n,o=e[a],s=!0;for(let n=1;n<=t&&s;n++)e[a-n]<=o&&(s=!1);for(let t=1;t<=n&&s;t++)e[a+t]<o&&(s=!1);s&&(r[i]=o)}return r}function Se(e,t){let n=x(e.length);for(let r=t;r<e.length;r++){let i=0;for(let n=1;n<=t;n++)e[r-n]<=e[r]&&i++;n[r]=i/t*100}return n}function Ce(e,t){return e.map((n,r)=>r>0&&n>t[r]&&e[r-1]<=t[r-1])}function we(e,t){return e.map((n,r)=>r>0&&n<t[r]&&e[r-1]>=t[r-1])}var Te=[{v:`SMA`,n:[`SMA`,`SMA`,`SMA`]},{v:`EMA`,n:[`EMA`,`EMA`,`EMA`]},{v:`SMMA (RMA)`,n:[`SMMA (RMA)`,`SMMA (RMA)`,`SMMA (RMA)`]},{v:`WMA`,n:[`WMA`,`WMA`,`WMA`]},{v:`VWMA`,n:[`VWMA`,`VWMA`,`VWMA`]}];function Ee(e,t,n,r){switch(e){case`EMA`:return A(t,n);case`SMMA (RMA)`:case`RMA`:return j(t,n);case`WMA`:return ne(t,n);case`VWMA`:return r?ie(t,r,n):k(t,n);case`HMA`:return ae(t,n);default:return k(t,n)}}function M(e,t){if(!t)return e;let n=x(e.length);for(let r=0;r<e.length;r++){let i=r+t;i>=0&&i<e.length&&(n[i]=e[r])}return n}var De=(e,t)=>e.map((e,n)=>e+t[n]),Oe=(e,t)=>e.map((e,n)=>e-t[n]),ke=(e,t)=>e.map(e=>e*t),Ae=e({LIB_A:()=>Ye}),N=e=>Array(e).fill(NaN),je=e=>[e,e,e],Me=(e,t,n,r=1,i)=>({id:e,name:t,type:`int`,def:n,min:r,max:i}),Ne=(e,t,n,r=0,i=.01,a)=>({id:e,name:t,type:`float`,def:n,min:r,step:i,max:a}),Pe=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),P=(e=`close`,t=`src`)=>({id:t,name:[`來源`,`来源`,`Source`],type:`source`,def:e,options:v}),F=(e,t=`len`)=>Me(t,[`長度`,`长度`,`Length`],e,1),Fe=()=>Me(`offset`,[`位移`,`位移`,`Offset`],0,-500,500),I=(e,t,n,r=1,i=`line`,a={})=>({id:e,name:typeof t==`string`?je(t):t,type:i,color:n,width:r,...a}),L=(e,t,n=`#787B86`,r=`dashed`)=>({id:e,name:je(String(t)),value:t,color:n,style:r}),Ie=(e=`type`,t=`SMA`)=>({id:e,name:[`均線類型`,`均线类型`,`MA Type`],type:`select`,def:t,options:Te}),Le=(e,t,n=`EMA`)=>({id:e,name:t,type:`select`,def:n,options:Te.slice(0,2)}),Re=e=>{let t=NaN;return e.map(e=>(e===e&&(t=e),t))},ze=(e,t)=>e.map((n,r)=>r<t?NaN:100*(n-e[r-t])/e[r-t]),Be=e=>Array.from({length:e},(e,t)=>t),Ve=`#26A69A`,He=`#EF5350`,R=`#2962FF`,z=`#FF6D00`;function Ue(e,t,n,r,i,a,o=[]){return{id:e,name:t,short:n,cat:`ma`,overlay:!0,inputs:[F(r),P(),...o,Fe()],plots:[I(`ma`,n,i)],calc:(e,t)=>({ma:M(a(S(e,t.src),t.len,e,t),t.offset)})}}function We(e,t,n,r,i,a,o,s,c,l,u){return{id:e,name:t,short:n,cat:`ma`,overlay:!0,inputs:[Me(`len1`,[`${s} 長度`,`${s} 长度`,`${s} Length`],r),Me(`len2`,[`${c} 長度`,`${c} 长度`,`${c} Length`],i),P()],plots:[I(`s`,s,l),I(`l`,c,u),I(`x`,`交叉`,R,4,`circles`)],calc:(e,t)=>{let n=S(e,t.src),r=a(n,t.len1),i=o(n,t.len2),s=Ce(r,i),c=we(r,i);return{s:r,l:i,x:r.map((e,t)=>s[t]||c[t]?e:NaN)}}}}function Ge(e,t,n,r){let i=e.length,a=N(i),o=NaN,s=NaN,c=NaN,l=!1;for(let u=1;u<i;u++){let i=e[u],d=!1;u===1&&(i.close>e[0].close?(l=!0,s=i.high,o=e[0].low):(l=!1,s=i.low,o=e[0].high),d=!0,c=t),o+=c*(s-o),l?o>i.low&&(d=!0,l=!1,o=Math.max(i.high,s),s=i.low,c=t):o<i.high&&(d=!0,l=!0,o=Math.min(i.low,s),s=i.high,c=t),d||(l?i.high>s&&(s=i.high,c=Math.min(c+n,r)):i.low<s&&(s=i.low,c=Math.min(c+n,r))),l?(o=Math.min(o,e[u-1].low),u>1&&(o=Math.min(o,e[u-2].low))):(o=Math.max(o,e[u-1].high),u>1&&(o=Math.max(o,e[u-2].high))),a[u]=o}return a}function Ke(e,t,n){let r=e.length,i=N(r),a=N(r);for(let t=1;t<r;t++)i[t]=e[t].high-e[t-1].high,a[t]=e[t-1].low-e[t].low;let o=i.map((e,t)=>t===0?NaN:e>a[t]&&e>0?e:0),s=a.map((e,t)=>t===0?NaN:e>i[t]&&e>0?e:0),c=j(fe(e,!1),t),l=j(o,t),u=j(s,t),d=Re(l.map((e,t)=>100*e/c[t])),f=Re(u.map((e,t)=>100*e/c[t]));return{plus:d,minus:f,adx:j(d.map((e,t)=>{let n=e+f[t];return Math.abs(e-f[t])/(n===0?1:n)}),n).map(e=>100*e)}}var qe=e=>{let t=S(e,`hl2`);return Oe(k(t,5),k(t,34))},Je=e=>e.map((t,n)=>t===t?n>0&&t-e[n-1]<=0?He:Ve:void 0),Ye=[Ue(`ma`,[`移動平均線`,`移动平均线`,`Moving Average`],`MA`,9,R,(e,t,n,r)=>Ee(r.type,e,t,E(n)),[Ie()]),Ue(`ema`,[`指數移動平均線`,`指数移动平均线`,`Moving Average Exponential`],`EMA`,9,R,(e,t)=>A(e,t)),Ue(`wma`,[`加權移動平均線`,`加权移动平均线`,`Weighted Moving Average`],`WMA`,9,R,(e,t)=>ne(e,t)),Ue(`smma`,[`平滑移動平均線`,`平滑移动平均线`,`Smoothed Moving Average`],`SMMA`,7,`#673AB7`,(e,t)=>j(e,t)),Ue(`dema`,[`雙指數移動平均線`,`双指数移动平均线`,`Double EMA`],`DEMA`,9,`#43A047`,(e,t)=>{let n=A(e,t),r=A(n,t);return n.map((e,t)=>2*e-r[t])}),Ue(`tema`,[`三重指數移動平均線`,`三重指数移动平均线`,`Triple EMA`],`TEMA`,9,`#43A047`,(e,t)=>{let n=A(e,t),r=A(n,t),i=A(r,t);return n.map((e,t)=>3*(e-r[t])+i[t])}),Ue(`hma`,[`赫爾移動平均線`,`赫尔移动平均线`,`Hull Moving Average`],`HMA`,9,R,(e,t)=>ae(e,t)),Ue(`alma`,[`Arnaud Legoux 移動平均線`,`Arnaud Legoux 移动平均线`,`Arnaud Legoux Moving Average`],`ALMA`,9,R,(e,t,n,r)=>{let i=+r.almaOffset,a=+r.sigma,o=Math.floor(i*(t-1)),s=t/a,c=[],l=0;for(let e=0;e<t;e++){let t=Math.exp(-((e-o)**2)/(2*s*s));c.push(t),l+=t}let u=N(e.length);for(let n=t-1;n<e.length;n++){let r=0;for(let i=0;i<t;i++)r+=e[n-(t-1)+i]*c[i];u[n]=r/l}return u},[Ne(`almaOffset`,[`偏移`,`偏移`,`Offset (Gauss)`],.85,0,.01),Ne(`sigma`,[`Sigma`,`Sigma`,`Sigma`],6,.01,.1)]),{id:`lsma`,name:[`最小平方移動平均線`,`最小二乘移动平均线`,`Least Squares Moving Average`],short:`LSMA`,cat:`ma`,overlay:!0,inputs:[F(25),Me(`lsOffset`,[`位移`,`位移`,`Offset`],0,-500,500),P()],plots:[I(`ma`,`LSMA`,R)],calc:(e,t)=>({ma:ve(S(e,t.src),t.len,t.lsOffset)})},Ue(`vwma`,[`成交量加權移動平均線`,`成交量加权移动平均线`,`Volume Weighted Moving Average`],`VWMA`,20,R,(e,t,n)=>ie(e,E(n),t)),Ue(`mcginley`,[`麥金利動態線`,`麦金利动态线`,`McGinley Dynamic`],`McGinley`,14,R,(e,t)=>{let n=A(e,t),r=N(e.length);for(let i=0;i<e.length;i++){let a=i>0?r[i-1]:NaN;r[i]=a===a?a+(e[i]-a)/(t*(e[i]/a)**4):n[i]}return r}),{id:`ma_ribbon`,name:[`移動平均線帶`,`移动平均线带`,`Moving Average Ribbon`],short:`MARibbon`,cat:`ma`,overlay:!0,inputs:[Ie(`type`,`SMA`),P(),F(20,`len1`),F(25,`len2`),F(30,`len3`),F(35,`len4`)],plots:[I(`m1`,`MA #1`,`#F23645`),I(`m2`,`MA #2`,`#FF9800`),I(`m3`,`MA #3`,`#4CAF50`),I(`m4`,`MA #4`,R)],calc:(e,t)=>{let n=S(e,t.src),r=E(e);return{m1:Ee(t.type,n,t.len1,r),m2:Ee(t.type,n,t.len2,r),m3:Ee(t.type,n,t.len3,r),m4:Ee(t.type,n,t.len4,r)}}},We(`ma_cross`,[`均線交叉`,`均线交叉`,`MA Cross`],`MA Cross`,9,21,k,k,`短 MA`,`長 MA`,`#43A047`,`#F23645`),We(`ma_ema_cross`,[`MA 與 EMA 交叉`,`MA 与 EMA 交叉`,`MA with EMA Cross`],`MA/EMA Cross`,9,21,k,A,`MA`,`EMA`,`#43A047`,`#F23645`),We(`ema_cross`,[`EMA 交叉`,`EMA 交叉`,`EMA Cross`],`EMA Cross`,9,21,A,A,`短 EMA`,`長 EMA`,`#43A047`,`#F23645`),{id:`gmma`,name:[`顧比複合移動平均線`,`顾比复合移动平均线`,`Guppy Multiple Moving Average`],short:`GMMA`,cat:`ma`,overlay:!0,inputs:[P(),F(3,`s1`),F(5,`s2`),F(8,`s3`),F(10,`s4`),F(12,`s5`),F(15,`s6`),F(30,`l1`),F(35,`l2`),F(40,`l3`),F(45,`l4`),F(50,`l5`),F(60,`l6`)],plots:[I(`s1`,`Short 1`,`#00BCD4`),I(`s2`,`Short 2`,`#26C6DA`),I(`s3`,`Short 3`,`#4DD0E1`),I(`s4`,`Short 4`,`#2196F3`),I(`s5`,`Short 5`,`#42A5F5`),I(`s6`,`Short 6`,`#2962FF`),I(`l1`,`Long 1`,`#FF9800`),I(`l2`,`Long 2`,`#FF7043`),I(`l3`,`Long 3`,`#F4511E`),I(`l4`,`Long 4`,`#EF5350`),I(`l5`,`Long 5`,`#E53935`),I(`l6`,`Long 6`,`#B71C1C`)],calc:(e,t)=>{let n=S(e,t.src),r={};for(let e of[`s1`,`s2`,`s3`,`s4`,`s5`,`s6`,`l1`,`l2`,`l3`,`l4`,`l5`,`l6`])r[e]=A(n,t[e]);return r}},{id:`ichimoku`,name:[`一目均衡表`,`一目均衡表`,`Ichimoku Cloud`],short:`Ichimoku Cloud`,cat:`trend`,overlay:!0,inputs:[F(9,`conv`),F(26,`base`),F(52,`spanB`),F(26,`disp`)],plots:[I(`conv`,[`轉換線`,`转换线`,`Conversion Line`],R),I(`base`,[`基準線`,`基准线`,`Base Line`],`#B71C1C`),I(`lag`,[`遲行線`,`迟行线`,`Lagging Span`],`#43A047`),I(`a`,[`先行帶 A`,`先行带 A`,`Leading Span A`],`#A5D6A7`),I(`b`,[`先行帶 B`,`先行带 B`,`Leading Span B`],`#EF9A9A`)],fills:[{id:`cloud`,name:[`雲`,`云`,`Cloud`],a:`a`,b:`b`,color:`rgba(67,160,71,0.1)`,color2:`rgba(244,67,54,0.1)`}],calc:(e,t)=>{let n=w(e),r=T(e),i=e=>De(le(r,e),ce(n,e)).map(e=>e/2),a=i(t.conv),o=i(t.base),s=a.map((e,t)=>(e+o[t])/2),c=i(t.spanB),l=t.disp;return{conv:a,base:o,lag:M(C(e),-(l-1)),a:M(s,l-1),b:M(c,l-1)}}},{id:`psar`,name:[`拋物線轉向指標`,`抛物线转向指标`,`Parabolic SAR`],short:`SAR`,cat:`trend`,overlay:!0,inputs:[Ne(`start`,[`起始`,`起始`,`Start`],.02,.001,.001),Ne(`inc`,[`增量`,`增量`,`Increment`],.02,.001,.001),Ne(`max`,[`最大值`,`最大值`,`Maximum`],.2,.01,.01)],plots:[I(`sar`,`SAR`,R,1,`circles`)],calc:(e,t)=>({sar:Ge(e,t.start,t.inc,t.max)})},{id:`supertrend`,name:[`超級趨勢`,`超级趋势`,`Supertrend`],short:`Supertrend`,cat:`trend`,overlay:!0,inputs:[F(10,`atrLen`),Ne(`factor`,[`係數`,`系数`,`Factor`],3,.01,.01)],plots:[I(`up`,[`上升趨勢`,`上升趋势`,`Up Trend`],`#089981`,2),I(`down`,[`下降趨勢`,`下降趋势`,`Down Trend`],`#F23645`,2)],calc:(e,t)=>{let n=e.length,r=+t.factor,i=pe(e,t.atrLen),a=N(n),o=N(n),s=0,c=0,l=NaN,u=NaN,d=NaN;for(let t=0;t<n;t++){let n=(e[t].high+e[t].low)/2,f=e[t].close,p=n+r*i[t],m=n-r*i[t];m=m>s||u<s?m:s,p=p<c||u>c?p:c;let h;h=d===d?l===c?f>p?-1:1:f<m?1:-1:1;let g=h===-1?m:p;i[t]===i[t]&&(h<0?a[t]=g:o[t]=g),s=m===m?m:0,c=p===p?p:0,l=g,u=f,d=i[t]}return{up:a,down:o}}},{id:`alligator`,name:[`威廉鱷魚線`,`威廉鳄鱼线`,`Williams Alligator`],short:`Alligator`,cat:`trend`,overlay:!0,inputs:[F(13,`jawLen`),Me(`jawOff`,[`下頷位移`,`下颌位移`,`Jaw Offset`],8,-500,500),F(8,`teethLen`),Me(`teethOff`,[`牙齒位移`,`牙齿位移`,`Teeth Offset`],5,-500,500),F(5,`lipsLen`),Me(`lipsOff`,[`嘴唇位移`,`嘴唇位移`,`Lips Offset`],3,-500,500)],plots:[I(`jaw`,[`下頷`,`下颌`,`Jaw`],R),I(`teeth`,[`牙齒`,`牙齿`,`Teeth`],`#E91E63`),I(`lips`,[`嘴唇`,`嘴唇`,`Lips`],`#66BB6A`)],calc:(e,t)=>{let n=S(e,`hl2`);return{jaw:M(j(n,t.jawLen),t.jawOff),teeth:M(j(n,t.teethLen),t.teethOff),lips:M(j(n,t.lipsLen),t.lipsOff)}}},{id:`cks`,name:[`錢德克羅停損`,`钱德克罗停损`,`Chande Kroll Stop`],short:`ChandeKrollStop`,cat:`trend`,overlay:!0,inputs:[F(10,`p`),Ne(`x`,[`ATR 倍數`,`ATR 倍数`,`ATR Multiplier`],1,0,.1),F(9,`q`)],plots:[I(`short`,[`停損空`,`停损空`,`Stop Short`],R),I(`long`,[`停損多`,`停损多`,`Stop Long`],z)],calc:(e,t)=>{let n=pe(e,t.p),r=ce(w(e),t.p).map((e,r)=>e-t.x*n[r]),i=le(T(e),t.p).map((e,r)=>e+t.x*n[r]),a=e=>e.map(e=>isFinite(e)?e:NaN);return{short:a(ce(r,t.q)),long:a(le(i,t.q))}}},{id:`vstop`,name:[`波動停損`,`波动停损`,`Volatility Stop`],short:`VStop`,cat:`trend`,overlay:!0,inputs:[F(20),P(),Ne(`mult`,[`倍數`,`倍数`,`Multiplier`],2,.1,.1)],plots:[I(`up`,[`上升`,`上升`,`Uptrend`],`#089981`,2,`cross`),I(`down`,[`下降`,`下降`,`Downtrend`],`#F23645`,2,`cross`)],calc:(e,t)=>{let n=S(e,t.src),r=e.length,i=pe(e,t.len),a=fe(e,!1),o=N(r),s=N(r),c=n[0],l=n[0],u=!0,d=NaN;for(let e=0;e<r;e++){let r=i[e]*t.mult,f=r===r?r:a[e];c=Math.max(c,n[e]),l=Math.min(l,n[e]);let p=u?Math.max(d,c-f):Math.min(d,l+f);d=p===p?p:n[e];let m=n[e]-d>=0;m!==u&&(c=n[e],l=n[e],d=m?c-f:l+f),u=m,d===d&&(u?o[e]=d:s[e]=d)}return{up:o,down:s}}},{id:`vortex`,name:[`渦旋指標`,`涡旋指标`,`Vortex Indicator`],short:`VI`,cat:`trend`,overlay:!1,inputs:[F(14)],plots:[I(`p`,`VI +`,R),I(`m`,`VI -`,`#E91E63`)],calc:(e,t)=>{let n=e.length,r=N(n),i=N(n);for(let t=1;t<n;t++)r[t]=Math.abs(e[t].high-e[t-1].low),i[t]=Math.abs(e[t].low-e[t-1].high);let a=O(fe(e,!0),t.len),o=O(r,t.len),s=O(i,t.len);return{p:o.map((e,t)=>e/a[t]),m:s.map((e,t)=>e/a[t])}}},{id:`aroon`,name:[`阿隆指標`,`阿隆指标`,`Aroon`],short:`Aroon`,cat:`trend`,overlay:!1,inputs:[F(14)],plots:[I(`up`,[`上線`,`上线`,`Upper`],`#FB8C00`),I(`down`,[`下線`,`下线`,`Lower`],R)],calc:(e,t)=>{let n=t.len,r=ue(w(e),n+1),i=de(T(e),n+1);return{up:r.map(e=>100*(e+n)/n),down:i.map(e=>100*(e+n)/n)}}},{id:`adx`,name:[`平均趨向指標`,`平均趋向指标`,`Average Directional Index`],short:`ADX`,cat:`trend`,overlay:!1,inputs:[F(14,`adxLen`),F(14,`diLen`)],plots:[I(`adx`,`ADX`,`#F23645`)],calc:(e,t)=>({adx:Ke(e,t.diLen,t.adxLen).adx})},{id:`dmi`,name:[`趨向指標`,`趋向指标`,`Directional Movement Index`],short:`DMI`,cat:`trend`,overlay:!1,inputs:[F(14,`diLen`),F(14,`adxLen`)],plots:[I(`plus`,`+DI`,R),I(`minus`,`-DI`,z),I(`adx`,`ADX`,`#F23645`)],calc:(e,t)=>{let n=Ke(e,t.diLen,t.adxLen);return{plus:n.plus,minus:n.minus,adx:n.adx}}},{id:`trend_strength`,name:[`趨勢強度指標`,`趋势强度指标`,`Trend Strength Index`],short:`TSI`,cat:`trend`,overlay:!1,inputs:[F(14),P()],plots:[I(`v`,`TSI`,R)],hlines:[L(`h1`,.5),L(`h0`,0,`#787B86`,`dotted`),L(`h2`,-.5)],calc:(e,t)=>({v:ye(S(e,t.src),Be(e.length),t.len)})},{id:`bbp`,name:[`多空力量`,`多空力量`,`Bull Bear Power`],short:`BBP`,cat:`trend`,overlay:!1,inputs:[F(13)],plots:[I(`v`,`BBP`,Ve,1,`columns`)],calc:(e,t)=>{let n=A(C(e),t.len),r=e.map((e,t)=>e.high-n[t]+(e.low-n[t]));return{v:{v:r,c:r.map(e=>e===e?e>=0?Ve:He:void 0)}}}},{id:`rsi`,name:[`相對強弱指標`,`相对强弱指标`,`Relative Strength Index`],short:`RSI`,cat:`momentum`,overlay:!1,inputs:[F(14),P()],plots:[I(`rsi`,`RSI`,`#7E57C2`)],hlines:[L(`up`,70),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,30)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(126,87,194,0.1)`}],range:[0,100],calc:(e,t)=>({rsi:me(S(e,t.src),t.len)})},{id:`stoch`,name:[`隨機指標`,`随机指标`,`Stochastic`],short:`Stoch`,cat:`momentum`,overlay:!1,inputs:[F(14,`k`),F(3,`d`),F(3,`smooth`)],plots:[I(`k`,`%K`,R),I(`d`,`%D`,z)],hlines:[L(`up`,80),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,20)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=k(he(C(e),w(e),T(e),t.k),t.smooth);return{k:n,d:k(n,t.d)}}},{id:`kd`,name:[`KD 指標（台灣算法）`,`KD 指标（台湾算法）`,`KD (Taiwan)`],short:`KD`,cat:`momentum`,overlay:!1,inputs:[F(9,`n`),F(3,`k`),F(3,`d`)],plots:[I(`k`,`K`,R),I(`d`,`D`,z)],hlines:[L(`up`,80),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,20)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=he(C(e),w(e),T(e),t.n),r=e.length,i=Array(r).fill(NaN),a=Array(r).fill(NaN),o=50,s=50;for(let e=0;e<r;e++)isFinite(n[e])&&(o=o*(t.k-1)/t.k+n[e]/t.k,s=s*(t.d-1)/t.d+o/t.d,i[e]=o,a[e]=s);return{k:i,d:a}}},{id:`stochrsi`,name:[`隨機相對強弱指標`,`随机相对强弱指标`,`Stochastic RSI`],short:`Stoch RSI`,cat:`momentum`,overlay:!1,inputs:[F(3,`smoothK`),F(3,`smoothD`),F(14,`rsiLen`),F(14,`stochLen`),P()],plots:[I(`k`,`%K`,R),I(`d`,`%D`,z)],hlines:[L(`up`,80),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,20)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=me(S(e,t.src),t.rsiLen),r=k(he(n,n,n,t.stochLen),t.smoothK);return{k:r,d:k(r,t.smoothD)}}},{id:`smi`,name:[`隨機動量指數`,`随机动量指数`,`Stochastic Momentum Index`],short:`SMI`,cat:`momentum`,overlay:!1,inputs:[F(10,`lenK`),F(3,`lenD`),F(3,`lenEma`)],plots:[I(`smi`,`SMI`,R),I(`ema`,[`SMI 基於 EMA`,`SMI 基于 EMA`,`SMI-based EMA`],z)],hlines:[L(`up`,40),L(`lo`,-40)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],calc:(e,t)=>{let n=ce(w(e),t.lenK),r=le(T(e),t.lenK),i=n.map((e,t)=>e-r[t]),a=A(A(e.map((e,t)=>e.close-(n[t]+r[t])/2),t.lenD),t.lenD),o=A(A(i,t.lenD),t.lenD),s=a.map((e,t)=>o[t]===o[t]?o[t]===0?0:e/(o[t]/2)*100:NaN);return{smi:s,ema:A(s,t.lenEma)}}},{id:`macd`,name:[`平滑異同移動平均線`,`指数平滑异同移动平均线`,`MACD`],short:`MACD`,cat:`momentum`,overlay:!1,inputs:[F(12,`fast`),F(26,`slow`),P(),F(9,`sig`),Le(`oscType`,[`震盪 MA 類型`,`震荡 MA 类型`,`Oscillator MA Type`]),Le(`sigType`,[`訊號 MA 類型`,`信号 MA 类型`,`Signal Line MA Type`])],plots:[I(`hist`,[`柱狀圖`,`柱状图`,`Histogram`],Ve,1,`columns`),I(`macd`,`MACD`,R),I(`signal`,[`訊號`,`信号`,`Signal`],z)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=S(e,t.src),r=Oe(Ee(t.oscType,n,t.fast),Ee(t.oscType,n,t.slow)),i=Ee(t.sigType,r,t.sig),a=Oe(r,i);return{hist:{v:a,c:a.map((e,t)=>{if(e!==e)return;let n=(t>0?a[t-1]:NaN)<e;return e>=0?n?`#26A69A`:`#B2DFDB`:n?`#FFCDD2`:`#FF5252`})},macd:r,signal:i}}},{id:`ppo`,name:[`價格震盪指標`,`价格震荡指标`,`Price Oscillator`],short:`PPO`,cat:`momentum`,overlay:!1,inputs:[F(10,`short`),F(21,`long`),P(),Pe(`exp`,[`使用指數 MA`,`使用指数 MA`,`Use Exponential MA`],!0)],plots:[I(`ppo`,`PPO`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=S(e,t.src),r=t.exp?A:k,i=r(n,t.short),a=r(n,t.long);return{ppo:i.map((e,t)=>(e-a[t])/a[t]*100)}}},{id:`roc`,name:[`變動率`,`变动率`,`Rate Of Change`],short:`ROC`,cat:`momentum`,overlay:!1,inputs:[F(9),P()],plots:[I(`roc`,`ROC`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>({roc:ze(S(e,t.src),t.len)})},{id:`mom`,name:[`動量指標`,`动量指标`,`Momentum`],short:`MOM`,cat:`momentum`,overlay:!1,inputs:[F(10),P()],plots:[I(`mom`,`MOM`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>({mom:te(S(e,t.src),t.len)})},{id:`cci`,name:[`順勢指標`,`顺势指标`,`Commodity Channel Index`],short:`CCI`,cat:`momentum`,overlay:!1,inputs:[F(20),P(`hlc3`)],plots:[I(`cci`,`CCI`,R)],hlines:[L(`up`,100),L(`mid`,0,`#787B86`,`dotted`),L(`lo`,-100)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],calc:(e,t)=>({cci:ge(S(e,t.src),t.len)})},{id:`willr`,name:[`威廉指標`,`威廉指标`,`Williams %R`],short:`%R`,cat:`momentum`,overlay:!1,inputs:[F(14)],plots:[I(`r`,`%R`,`#7E57C2`)],hlines:[L(`up`,-20),L(`mid`,-50,`#787B86`,`dotted`),L(`lo`,-80)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(126,87,194,0.1)`}],range:[-100,0],calc:(e,t)=>{let n=ce(w(e),t.len),r=le(T(e),t.len);return{r:e.map((e,t)=>100*(e.close-n[t])/(n[t]-r[t]))}}},{id:`ao`,name:[`動量震盪指標`,`动量震荡指标`,`Awesome Oscillator`],short:`AO`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`ao`,`AO`,Ve,1,`columns`)],calc:e=>{let t=qe(e);return{ao:{v:t,c:Je(t)}}}},{id:`ac`,name:[`加速震盪指標`,`加速震荡指标`,`Accelerator Oscillator`],short:`AC`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`ac`,`AC`,Ve,1,`columns`)],calc:e=>{let t=qe(e),n=Oe(t,k(t,5));return{ac:{v:n,c:Je(n)}}}},{id:`uo`,name:[`終極震盪指標`,`终极震荡指标`,`Ultimate Oscillator`],short:`UO`,cat:`momentum`,overlay:!1,inputs:[F(7,`fast`),F(14,`mid`),F(28,`slow`)],plots:[I(`uo`,`UO`,`#F23645`)],calc:(e,t)=>{let n=e.length,r=N(n),i=N(n);for(let t=1;t<n;t++){let n=e[t-1].close,a=Math.max(e[t].high,n),o=Math.min(e[t].low,n);r[t]=e[t].close-o,i[t]=a-o}let a=e=>{let t=O(r,e),n=O(i,e);return t.map((e,t)=>e/n[t])},o=a(t.fast),s=a(t.mid),c=a(t.slow);return{uo:o.map((e,t)=>100*(4*e+2*s[t]+c[t])/7)}}},{id:`trix`,name:[`三重指數平滑均線`,`三重指数平滑均线`,`TRIX`],short:`TRIX`,cat:`momentum`,overlay:!1,inputs:[F(18)],plots:[I(`trix`,`TRIX`,`#F23645`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>({trix:D(A(A(A(C(e).map(Math.log),t.len),t.len),t.len)).map(e=>1e4*e)})},{id:`tsi`,name:[`真實強弱指數`,`真实强弱指数`,`True Strength Index`],short:`TSI`,cat:`momentum`,overlay:!1,inputs:[F(25,`long`),F(13,`short`),F(13,`sig`),P()],plots:[I(`tsi`,`TSI`,R),I(`sig`,[`訊號`,`信号`,`Signal`],`#E91E63`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=D(S(e,t.src)),r=e=>A(A(e,t.long),t.short),i=r(n),a=r(n.map(Math.abs)),o=i.map((e,t)=>100*e/a[t]);return{tsi:o,sig:A(o,t.sig)}}},{id:`kst`,name:[`確然指標`,`确然指标`,`Know Sure Thing`],short:`KST`,cat:`momentum`,overlay:!1,inputs:[F(10,`r1`),F(15,`r2`),F(20,`r3`),F(30,`r4`),F(10,`s1`),F(10,`s2`),F(10,`s3`),F(15,`s4`),F(9,`sig`)],plots:[I(`kst`,`KST`,`#089981`),I(`sig`,[`訊號`,`信号`,`Signal`],`#F23645`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=C(e),r=(e,t)=>k(ze(n,e),t),i=r(t.r1,t.s1),a=r(t.r2,t.s2),o=r(t.r3,t.s3),s=r(t.r4,t.s4),c=i.map((e,t)=>e+2*a[t]+3*o[t]+4*s[t]);return{kst:c,sig:k(c,t.sig)}}},{id:`fisher`,name:[`費雪轉換`,`费雪转换`,`Fisher Transform`],short:`Fisher`,cat:`momentum`,overlay:!1,inputs:[F(9)],plots:[I(`fisher`,`Fisher`,R),I(`trigger`,`Trigger`,z)],hlines:[L(`h1`,1.5),L(`h2`,.75),L(`h0`,0,`#787B86`,`dotted`),L(`h3`,-.75),L(`h4`,-1.5)],calc:(e,t)=>{let n=S(e,`hl2`),r=e.length,i=ce(n,t.len),a=le(n,t.len),o=e=>e>.99?.999:e<-.99?-.999:e,s=N(r),c=0,l=0;for(let e=0;e<r;e++){let t=c===c?c:0;c=o(.66*((n[e]-a[e])/(i[e]-a[e])-.5)+.67*t);let r=l===l?l:0;l=.5*Math.log((1+c)/(1-c))+.5*r,s[e]=l}return{fisher:s.map((e,t)=>i[t]===i[t]?e:NaN),trigger:ee(s,1).map((e,t)=>i[t]===i[t]?e:NaN)}}},{id:`coppock`,name:[`估波曲線`,`估波曲线`,`Coppock Curve`],short:`Coppock`,cat:`momentum`,overlay:!1,inputs:[F(10,`wma`),F(14,`longRoc`),F(11,`shortRoc`),P()],plots:[I(`v`,`Coppock`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=S(e,t.src),r=ze(n,t.longRoc),i=ze(n,t.shortRoc);return{v:ne(r.map((e,t)=>e+i[t]),t.wma)}}},{id:`cmo`,name:[`錢德動量擺動指標`,`钱德动量摆动指标`,`Chande Momentum Oscillator`],short:`ChandeMO`,cat:`momentum`,overlay:!1,inputs:[F(9),P()],plots:[I(`cmo`,`ChandeMO`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=D(S(e,t.src)),r=O(n.map(e=>Math.max(e,0)),t.len),i=O(n.map(e=>Math.max(-e,0)),t.len);return{cmo:r.map((e,t)=>100*(e-i[t])/(e+i[t]))}}},{id:`crsi`,name:[`康納斯 RSI`,`康纳斯 RSI`,`Connors RSI`],short:`CRSI`,cat:`momentum`,overlay:!1,inputs:[F(3,`rsiLen`),F(2,`udLen`),F(100,`rocLen`),P()],plots:[I(`crsi`,`CRSI`,R)],hlines:[L(`up`,70),L(`lo`,30)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=S(e,t.src),r=n.length,i=Array(r).fill(0);for(let e=0;e<r;e++){let t=e>0?i[e-1]:0,r=e>0&&n[e]===n[e-1],a=e>0&&n[e]>n[e-1];i[e]=r?0:a?t<=0?1:t+1:t>=0?-1:t-1}let a=me(n,t.rsiLen),o=me(i,t.udLen),s=Se(ze(n,1),t.rocLen);return{crsi:a.map((e,t)=>(e+o[t]+s[t])/3)}}},{id:`dpo`,name:[`去趨勢價格震盪指標`,`去趋势价格震荡指标`,`Detrended Price Oscillator`],short:`DPO`,cat:`momentum`,overlay:!1,inputs:[F(21),Pe(`centered`,[`置中`,`居中`,`Centered`],!1)],plots:[I(`dpo`,`DPO`,`#43A047`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=C(e),r=Math.floor(t.len/2)+1,i=k(n,t.len);return t.centered?{dpo:M(ee(n,r).map((e,t)=>e-i[t]),-r)}:{dpo:n.map((e,t)=>e-ee(i,r)[t])}}},{id:`rvgi`,name:[`相對活力指數`,`相对活力指数`,`Relative Vigor Index`],short:`RVGI`,cat:`momentum`,overlay:!1,inputs:[F(10)],plots:[I(`rvgi`,`RVGI`,`#089981`),I(`sig`,[`訊號`,`信号`,`Signal`],`#F23645`)],calc:(e,t)=>{let n=k(re(e.map(e=>e.close-e.open)),t.len),r=k(re(e.map(e=>e.high-e.low)),t.len),i=n.map((e,t)=>e/r[t]);return{rvgi:i,sig:re(i)}}},{id:`rci`,name:[`順位相關指標`,`顺位相关指标`,`Rank Correlation Index`],short:`RCI`,cat:`momentum`,overlay:!1,inputs:[F(9),P()],plots:[I(`rci`,`RCI`,R)],hlines:[L(`up`,80),L(`zero`,0,`#787B86`,`dotted`),L(`lo`,-80)],calc:(e,t)=>{let n=S(e,t.src),r=t.len,i=N(n.length);for(let e=r-1;e<n.length;e++){let t=0,a=!0;for(let i=0;i<r&&a;i++){let o=n[e-i];if(o!==o){a=!1;break}let s=0,c=0;for(let t=0;t<r;t++){let r=n[e-t];r>o?s++:r===o&&c++}let l=s+(c+1)/2,u=i+1-l;t+=u*u}a&&(i[e]=(1-6*t/(r*(r*r-1)))*100)}return{rci:i}}},{id:`special_k`,name:[`普林特殊 K 指標`,`普林特殊 K 指标`,`Pring's Special K`],short:`SK`,cat:`momentum`,overlay:!1,inputs:[P()],plots:[I(`sk`,`Special K`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=S(e,t.src),r=[[10,10,1],[15,10,2],[20,10,3],[30,15,4],[40,50,1],[65,65,2],[75,75,3],[100,100,4],[195,130,1],[265,130,2],[390,130,3],[530,195,4]],i=N(n.length).fill(0);for(let[e,t,a]of r){let r=k(ze(n,e),t);i=i.map((e,t)=>e+a*r[t])}return{sk:i}}},{id:`pmo`,name:[`價格動量震盪指標`,`价格动量震荡指标`,`Price Momentum Oscillator`],short:`PMO`,cat:`momentum`,overlay:!1,inputs:[F(35,`l1`),F(20,`l2`),F(10,`sig`),P()],plots:[I(`pmo`,`PMO`,R),I(`sig`,[`訊號`,`信号`,`Signal`],z)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=S(e,t.src),r=A(A(n.map((e,t)=>t===0?NaN:100*(e/n[t-1]-1)),t.l1).map(e=>e*10),t.l2);return{pmo:r,sig:A(r,t.sig)}}},{id:`chop_zone`,name:[`震盪區域`,`震荡区域`,`Chop Zone`],short:`Chop Zone`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`z`,`Chop Zone`,`#FDD835`,1,`columns`)],range:[0,1],calc:e=>{let t=e.length,n=ce(w(e),34),r=le(T(e),34),i=A(C(e),34),a=Array(t).fill(void 0);for(let o=1;o<t;o++){if(n[o]!==n[o]||i[o-1]!==i[o-1])continue;let t=25/(n[o]-r[o])*r[o],s=(e[o].high+e[o].low+e[o].close)/3,c=(i[o-1]-i[o])/s*t,l=Math.sqrt(1+c*c),u=Math.round(Math.acos(1/l)*180/Math.PI),d=c>0?-u:u;a[o]=d>=5?`#26C6DA`:d>=3.57?`#43A047`:d>=2.14?`#A5D6A7`:d>=.71?`#C0CA33`:d<=-5?`#D50000`:d<=-3.57?`#E91E63`:d<=-2.14?`#FF6D00`:d<=-.71?`#FFB74D`:`#FDD835`}return{z:{v:a.map(e=>e?1:NaN),c:a}}}},{id:`chop`,name:[`波動指數（震盪指標）`,`波动指数（震荡指标）`,`Choppiness Index`],short:`CHOP`,cat:`momentum`,overlay:!1,inputs:[F(14)],plots:[I(`chop`,`CHOP`,R)],hlines:[L(`up`,61.8),L(`lo`,38.2)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],calc:(e,t)=>{let n=O(fe(e,!0),t.len),r=ce(w(e),t.len),i=le(T(e),t.len);return{chop:n.map((e,n)=>100*Math.log10(e/(r[n]-i[n]))/Math.log10(t.len))}}},{id:`woodies_cci`,name:[`伍迪 CCI`,`伍迪 CCI`,`Woodies CCI`],short:`Woodies CCI`,cat:`momentum`,overlay:!1,inputs:[F(14,`len`),F(6,`turbo`)],plots:[I(`cci`,`CCI`,Ve,1,`columns`),I(`turbo`,`Turbo CCI`,z)],hlines:[L(`h2`,200,`#787B86`,`dotted`),L(`h1`,100),L(`h0`,0,`#787B86`,`dotted`),L(`l1`,-100),L(`l2`,-200,`#787B86`,`dotted`)],calc:(e,t)=>{let n=S(e,`hlc3`),r=ge(n,t.len),i=ge(n,t.turbo),a=0,o=0;return{cci:{v:r,c:r.map(e=>{if(e!==e)return;let t=e>0?1:-1;return a=t===o?a+1:1,o=t,a<=5?`#9598A1`:t>0?Ve:He})},turbo:i}}},{id:`smi_ergodic`,name:[`SMI 遍歷指標`,`SMI 遍历指标`,`SMI Ergodic Indicator`],short:`SMII`,cat:`momentum`,overlay:!1,inputs:[F(5,`short`),F(20,`long`),F(5,`sig`)],plots:[I(`erg`,`SMI Ergodic`,R),I(`sig`,[`訊號`,`信号`,`Signal`],z)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=D(C(e)),r=e=>A(A(e,t.long),t.short),i=r(n),a=r(n.map(Math.abs)),o=i.map((e,t)=>100*e/a[t]);return{erg:o,sig:A(o,t.sig)}}},{id:`smio`,name:[`SMI 遍歷震盪指標`,`SMI 遍历震荡指标`,`SMI Ergodic Oscillator`],short:`SMIO`,cat:`momentum`,overlay:!1,inputs:[F(5,`short`),F(20,`long`),F(5,`sig`)],plots:[I(`osc`,`Oscillator`,`#F23645`,1,`histogram`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=D(C(e)),r=e=>A(A(e,t.long),t.short),i=r(n),a=r(n.map(Math.abs)),o=i.map((e,t)=>100*e/a[t]);return{osc:Oe(o,A(o,t.sig))}}},{id:`bop`,name:[`力量平衡`,`力量平衡`,`Balance of Power`],short:`BOP`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`bop`,`BOP`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:e=>({bop:e.map(e=>e.high===e.low?NaN:(e.close-e.open)/(e.high-e.low))})}],Xe=e({LIB_B:()=>dt}),B=(e,t,n)=>[e,t,n],V=e=>Array(e).fill(NaN),H=(e,t,n,r=1,i)=>({id:e,name:t,type:`int`,def:n,min:r,max:i}),Ze=(e,t,n,r=0,i=.1)=>({id:e,name:t,type:`float`,def:n,min:r,step:i}),Qe=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),U=(e=`close`)=>({id:`src`,name:B(`來源`,`来源`,`Source`),type:`source`,def:e,options:v}),$e=()=>({id:`offset`,name:B(`偏移`,`偏移`,`Offset`),type:`int`,def:0,min:-500,max:500}),et=(e,t,n,r)=>({id:e,name:t,type:`select`,def:n,options:r.map(([e,t])=>({v:e,n:t}))}),tt=(e=`maType`,t=`SMA`,n=B(`均線類型`,`均线类型`,`MA Type`))=>({id:e,name:n,type:`select`,def:t,options:Te}),W=B(`長度`,`长度`,`Length`),nt=B(`倍數`,`倍数`,`Mult`),G=(e,t,n,r,i=1,a={})=>({id:e,name:t,type:n,color:r,width:i,...a});function rt(e,t){let n=V(e.length);for(let r=t-1;r<e.length;r++){let i=-1/0,a=!0;for(let n=0;n<t;n++){let t=e[r-n];if(t!==t){a=!1;break}t>i&&(i=t)}a&&(n[r]=i)}return n}function it(e,t){let n=V(e.length);for(let r=t-1;r<e.length;r++){let i=1/0,a=!0;for(let n=0;n<t;n++){let t=e[r-n];if(t!==t){a=!1;break}t<i&&(i=t)}a&&(n[r]=i)}return n}function at(e){let t=[];for(let n=Math.max(1,e.length-60);n<e.length;n++)t.push(e[n].time-e[n-1].time);return t.length?(t.sort((e,t)=>e-t),t[Math.floor(t.length/2)]):864e5}function ot(e,t){if(!(e.volume>=0))return NaN;if(t===`dir`)return e.close>e.open?e.volume:e.close<e.open?-e.volume:0;let n=e.high-e.low;return n>0?(e.close-e.low-(e.high-e.close))/n*e.volume:0}function st(e,t){let n=Math.floor(e/864e5);switch(t){case`W`:return Math.floor((n+3)/7);case`M`:{let t=new Date(e);return t.getUTCFullYear()*12+t.getUTCMonth()}case`Q`:{let t=new Date(e);return t.getUTCFullYear()*4+Math.floor(t.getUTCMonth()/3)}case`Y`:return new Date(e).getUTCFullYear();default:return n}}var ct=e=>e>0?1:e<0?-1:e===0?0:NaN,lt=e=>_e(e.map(e=>e.close===e.high&&e.close===e.low||e.high===e.low?0:(2*e.close-e.low-e.high)/(e.high-e.low)*e.volume)),K=`#089981`,q=`#F23645`,J=`#2962FF`,ut=`#FF6D00`,Y=`#787B86`,dt=[{id:`volume`,name:B(`成交量`,`成交量`,`Volume`),short:`Vol`,cat:`volume`,overlay:!1,inputs:[H(`maLen`,B(`成交量均線長度`,`成交量均线长度`,`Volume MA Length`),20),Qe(`colorPrev`,B(`依前一根收盤價上色`,`依前一根收盘价上色`,`Color Based on Previous Close`),!1)],plots:[G(`vol`,B(`成交量`,`成交量`,`Volume`),`columns`,`rgba(8,153,129,0.5)`),G(`ma`,B(`成交量均線`,`成交量均线`,`Volume MA`),`line`,J,1,{hidden:!0})],calc(e,t){let n=E(e),r=`rgba(8,153,129,0.5)`,i=`rgba(242,54,69,0.5)`;return{vol:{v:n,c:e.map((n,a)=>t.colorPrev?a===0||n.close-e[a-1].close>=0?r:i:n.open<n.close?r:i)},ma:k(n,t.maLen??20)}}},{id:`bb`,name:B(`布林帶`,`布林带`,`Bollinger Bands`),short:`BB`,cat:`volatility`,overlay:!0,inputs:[H(`len`,W,20),tt(`maType`,`SMA`,B(`基準均線類型`,`基准均线类型`,`Basis MA Type`)),U(),Ze(`mult`,B(`標準差倍數`,`标准差倍数`,`StdDev`),2,.001),$e()],plots:[G(`basis`,B(`中線`,`中线`,`Basis`),`line`,J),G(`upper`,B(`上軌`,`上轨`,`Upper`),`line`,q),G(`lower`,B(`下軌`,`下轨`,`Lower`),`line`,K)],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.05)`}],calc(e,t){let n=S(e,t.src),r=t.len,i=Ee(t.maType,n,r,E(e)),a=ke(oe(n,r),t.mult),o=t.offset||0;return{basis:M(i,o),upper:M(De(i,a),o),lower:M(Oe(i,a),o)}}},{id:`bbpb`,name:B(`布林帶 %B`,`布林带 %B`,`Bollinger Bands %B`),short:`BB %B`,cat:`volatility`,overlay:!1,precision:4,inputs:[H(`len`,W,20),tt(`maType`,`SMA`,B(`基準均線類型`,`基准均线类型`,`Basis MA Type`)),U(),Ze(`mult`,B(`標準差倍數`,`标准差倍数`,`StdDev`),2,.001)],plots:[G(`pb`,B(`%B`,`%B`,`%B`),`line`,`#26A69A`)],hlines:[{id:`h1`,name:B(`上限`,`上限`,`Upper Band`),value:1,color:Y,style:`dashed`},{id:`h5`,name:B(`中線`,`中线`,`Middle Band`),value:.5,color:Y,style:`dotted`},{id:`h0`,name:B(`下限`,`下限`,`Lower Band`),value:0,color:Y,style:`dashed`}],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`h1`,b:`h0`,color:`rgba(38,166,154,0.1)`}],calc(e,t){let n=S(e,t.src),r=t.len,i=Ee(t.maType,n,r,E(e)),a=ke(oe(n,r),t.mult);return{pb:n.map((e,t)=>(e-(i[t]-a[t]))/(2*a[t]))}}},{id:`bbw`,name:B(`布林帶寬度`,`布林带宽度`,`Bollinger BandWidth`),short:`BBW`,cat:`volatility`,overlay:!1,precision:4,inputs:[H(`len`,W,20),U(),Ze(`mult`,B(`標準差倍數`,`标准差倍数`,`StdDev`),2,.001),H(`hiLen`,B(`最高擴張長度`,`最高扩张长度`,`Highest Expansion Length`),125),H(`loLen`,B(`最低收縮長度`,`最低收缩长度`,`Lowest Contraction Length`),125)],plots:[G(`bbw`,B(`布林帶寬度`,`布林带宽度`,`BBW`),`line`,`#2962FF`),G(`hi`,B(`最高擴張`,`最高扩张`,`Highest Expansion`),`line`,q),G(`lo`,B(`最低收縮`,`最低收缩`,`Lowest Contraction`),`line`,K)],calc(e,t){let n=S(e,t.src),r=t.len,i=k(n,r),a=ke(oe(n,r),t.mult),o=i.map((e,t)=>(e+a[t]-(e-a[t]))/e);return{bbw:o,hi:rt(o,t.hiLen),lo:it(o,t.loLen)}}},{id:`kc`,name:B(`肯特納通道`,`肯特纳通道`,`Keltner Channels`),short:`KC`,cat:`volatility`,overlay:!0,inputs:[H(`len`,W,20),Ze(`mult`,nt,2,0),U(),Qe(`useExp`,B(`使用指數移動平均`,`使用指数移动平均`,`Use Exponential MA`),!0),et(`style`,B(`通道類型`,`通道类型`,`Bands Style`),`Average True Range`,[[`Average True Range`,B(`平均真實波幅`,`平均真实波幅`,`Average True Range`)],[`True Range`,B(`真實波幅`,`真实波幅`,`True Range`)],[`Range`,B(`區間`,`区间`,`Range`)]]),H(`atrLen`,B(`ATR 長度`,`ATR 长度`,`ATR Length`),10)],plots:[G(`basis`,B(`中線`,`中线`,`Basis`),`line`,J),G(`upper`,B(`上軌`,`上轨`,`Upper`),`line`,J),G(`lower`,B(`下軌`,`下轨`,`Lower`),`line`,J)],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=S(e,t.src),r=t.len,i=t.useExp?A(n,r):k(n,r),a;return a=t.style===`True Range`?fe(e):t.style===`Range`?j(e.map(e=>e.high-e.low),t.atrLen):pe(e,t.atrLen),{basis:i,upper:i.map((e,n)=>e+a[n]*t.mult),lower:i.map((e,n)=>e-a[n]*t.mult)}}},{id:`dc`,name:B(`唐奇安通道`,`唐奇安通道`,`Donchian Channels`),short:`DC`,cat:`volatility`,overlay:!0,inputs:[H(`len`,W,20),$e()],plots:[G(`lower`,B(`下軌`,`下轨`,`Lower`),`line`,J),G(`upper`,B(`上軌`,`上轨`,`Upper`),`line`,J),G(`basis`,B(`中線`,`中线`,`Basis`),`line`,ut)],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=ce(w(e),t.len),r=le(T(e),t.len),i=t.offset||0;return{lower:M(r,i),upper:M(n,i),basis:M(n.map((e,t)=>(e+r[t])/2),i)}}},{id:`env`,name:B(`包絡線`,`包络线`,`Envelope`),short:`Env`,cat:`volatility`,overlay:!0,inputs:[H(`len`,W,20),U(),Ze(`pct`,B(`百分比`,`百分比`,`Percent`),10,0,.1),Qe(`exp`,B(`指數`,`指数`,`Exponential`),!1)],plots:[G(`basis`,B(`中線`,`中线`,`Basis`),`line`,ut),G(`upper`,B(`上軌`,`上轨`,`Upper`),`line`,J),G(`lower`,B(`下軌`,`下轨`,`Lower`),`line`,J)],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=S(e,t.src),r=t.pct/100,i=t.exp?A(n,t.len):k(n,t.len);return{basis:i,upper:i.map(e=>e*(1+r)),lower:i.map(e=>e*(1-r))}}},{id:`atr`,name:B(`平均真實波幅`,`平均真实波幅`,`Average True Range`),short:`ATR`,cat:`volatility`,overlay:!1,inputs:[H(`len`,W,14),et(`smoothing`,B(`平滑`,`平滑`,`Smoothing`),`RMA`,[[`RMA`,B(`RMA`,`RMA`,`RMA`)],[`SMA`,B(`SMA`,`SMA`,`SMA`)],[`EMA`,B(`EMA`,`EMA`,`EMA`)],[`WMA`,B(`WMA`,`WMA`,`WMA`)]])],plots:[G(`atr`,B(`ATR`,`ATR`,`ATR`),`line`,`#B71C1C`)],calc(e,t){let n=fe(e,!0),r=t.len;return{atr:(t.smoothing===`SMA`?k:t.smoothing===`EMA`?A:t.smoothing===`WMA`?ne:j)(n,r)}}},{id:`hv`,name:B(`歷史波動率`,`历史波动率`,`Historical Volatility`),short:`HV`,cat:`volatility`,overlay:!1,inputs:[H(`len`,W,10,2)],plots:[G(`hv`,B(`HV`,`HV`,`HV`),`line`,J)],calc(e,t){let n=C(e),r=n.map((e,t)=>t===0?NaN:Math.log(e/n[t-1])),i=at(e)<864e5?1:7,a=100*Math.sqrt(365/i);return{hv:oe(r,t.len).map(e=>e*a)}}},{id:`rvi`,name:B(`相對波動率指標`,`相对波动率指标`,`Relative Volatility Index`),short:`RVI`,cat:`volatility`,overlay:!1,inputs:[H(`len`,W,10),$e()],plots:[G(`rvi`,B(`RVI`,`RVI`,`RVI`),`line`,`#7E57C2`)],hlines:[{id:`u`,name:B(`上限`,`上限`,`Upper Band`),value:80,color:Y,style:`dashed`},{id:`m`,name:B(`中線`,`中线`,`Middle Band`),value:50,color:Y,style:`dotted`},{id:`l`,name:B(`下限`,`下限`,`Lower Band`),value:20,color:Y,style:`dashed`}],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`u`,b:`l`,color:`rgba(126,87,194,0.1)`}],range:[0,100],calc(e,t){let n=C(e),r=oe(n,t.len),i=D(n),a=A(r.map((e,t)=>i[t]<=0?0:e),14),o=A(r.map((e,t)=>i[t]>0?0:e),14);return{rvi:M(a.map((e,t)=>e/(e+o[t])*100),t.offset||0)}}},{id:`ulcer`,name:B(`潰瘍指數`,`溃疡指数`,`Ulcer Index`),short:`UI`,cat:`volatility`,overlay:!1,inputs:[U(),H(`len`,W,14)],plots:[G(`ui`,B(`潰瘍指數`,`溃疡指数`,`Ulcer Index`),`line`,q)],calc(e,t){let n=S(e,t.src),r=ce(n,t.len);return{ui:k(n.map((e,t)=>100*(e-r[t])/r[t]).map(e=>e*e),t.len).map(Math.sqrt)}}},{id:`mass`,name:B(`質量指數`,`质量指数`,`Mass Index`),short:`MASS`,cat:`volatility`,overlay:!1,inputs:[H(`len`,W,10)],plots:[G(`mi`,B(`質量指數`,`质量指数`,`Mass Index`),`line`,J)],hlines:[{id:`a`,name:B(`反轉凸起觸發線`,`反转凸起触发线`,`Reversal Bulge Trigger`),value:27,color:K,style:`dashed`},{id:`b`,name:B(`反轉凸起退出線`,`反转凸起退出线`,`Reversal Bulge Exit`),value:26.5,color:q,style:`dashed`}],calc(e,t){let n=A(e.map(e=>e.high-e.low),9),r=A(n,9);return{mi:O(n.map((e,t)=>e/r[t]),t.len)}}},{id:`stddev`,name:B(`標準差`,`标准差`,`Standard Deviation`),short:`StdDev`,cat:`volatility`,overlay:!1,inputs:[H(`len`,W,20),U(),et(`stat`,B(`統計方式`,`统计方式`,`Statistics`),`Population`,[[`Population`,B(`母體`,`总体`,`Population`)],[`Sample`,B(`樣本`,`样本`,`Sample`)]]),$e()],plots:[G(`sd`,B(`標準差`,`标准差`,`StdDev`),`line`,K)],calc(e,t){return{sd:M(oe(S(e,t.src),t.len,t.stat!==`Sample`),t.offset||0)}}},{id:`cvol`,name:B(`佳慶波動率`,`佳庆波动率`,`Chaikin Volatility`),short:`CV`,cat:`volatility`,overlay:!1,inputs:[H(`len`,W,10),H(`roc`,B(`變動率長度`,`变动率长度`,`Rate of Change Length`),10)],plots:[G(`cv`,B(`佳慶波動率`,`佳庆波动率`,`Chaikin Volatility`),`line`,J)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=A(e.map(e=>e.high-e.low),t.len),r=t.roc;return{cv:n.map((e,t)=>t<r?NaN:100*(e-n[t-r])/n[t-r])}}},{id:`stderr`,name:B(`標準誤差`,`标准误差`,`Standard Error`),short:`SE`,cat:`volatility`,overlay:!1,inputs:[U(),H(`len`,W,21,2)],plots:[G(`se`,B(`標準誤差`,`标准误差`,`Standard Error`),`line`,`#2962FF`)],calc(e,t){return{se:oe(S(e,t.src),t.len).map(e=>e/Math.sqrt(t.len))}}},{id:`stderr_bands`,name:B(`標準誤差帶`,`标准误差带`,`Standard Error Bands`),short:`SEB`,cat:`volatility`,overlay:!0,inputs:[U(),H(`len`,B(`線性回歸長度`,`线性回归长度`,`Linear Regression Length`),21,2),H(`smooth`,B(`平滑週期`,`平滑周期`,`Smoothing Period`),3),Ze(`mult`,nt,2,0)],plots:[G(`basis`,B(`中線`,`中线`,`Basis`),`line`,ut),G(`upper`,B(`上軌`,`上轨`,`Upper`),`line`,J),G(`lower`,B(`下軌`,`下轨`,`Lower`),`line`,J)],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=S(e,t.src),r=k(ve(n,t.len,0),t.smooth),i=k(oe(n,t.len).map(e=>e/Math.sqrt(t.len)),t.smooth);return{basis:r,upper:r.map((e,n)=>e+t.mult*i[n]),lower:r.map((e,n)=>e-t.mult*i[n])}}},{id:`vol_osc`,name:B(`成交量震盪指標`,`成交量震荡指标`,`Volume Oscillator`),short:`Vol Osc`,cat:`volume`,overlay:!1,inputs:[H(`short`,B(`短期長度`,`短期长度`,`Short Length`),5),H(`long`,B(`長期長度`,`长期长度`,`Long Length`),10)],plots:[G(`osc`,B(`震盪指標`,`震荡指标`,`Oscillator`),`line`,K)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=E(e),r=A(n,t.short),i=A(n,t.long);return{osc:r.map((e,t)=>100*(e-i[t])/i[t])}}},{id:`obv`,name:B(`能量潮`,`能量潮`,`On Balance Volume`),short:`OBV`,cat:`volume`,overlay:!1,inputs:[],plots:[G(`obv`,B(`OBV`,`OBV`,`OnBalanceVolume`),`line`,J)],calc(e){let t=D(C(e));return{obv:_e(e.map((e,n)=>ct(t[n])*e.volume))}}},{id:`ad`,name:B(`累積/派發`,`累积/派发`,`Accumulation/Distribution`),short:`A/D`,cat:`volume`,overlay:!1,inputs:[],plots:[G(`ad`,B(`累積/派發`,`累积/派发`,`Accumulation/Distribution`),`line`,J)],calc(e){return{ad:lt(e)}}},{id:`cmf`,name:B(`佳慶資金流量`,`佳庆资金流量`,`Chaikin Money Flow`),short:`CMF`,cat:`volume`,overlay:!1,precision:4,inputs:[H(`len`,W,20)],plots:[G(`cmf`,B(`CMF`,`CMF`,`CMF`),`line`,`#43A047`)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=O(e.map(e=>e.close===e.high&&e.close===e.low||e.high===e.low?0:(2*e.close-e.low-e.high)/(e.high-e.low)*e.volume),t.len),r=O(E(e),t.len);return{cmf:n.map((e,t)=>e/r[t])}}},{id:`chaikin_osc`,name:B(`佳慶震盪指標`,`佳庆震荡指标`,`Chaikin Oscillator`),short:`Chaikin Osc`,cat:`volume`,overlay:!1,inputs:[H(`fast`,B(`快線長度`,`快线长度`,`Fast Length`),3),H(`slow`,B(`慢線長度`,`慢线长度`,`Slow Length`),10)],plots:[G(`osc`,B(`佳慶震盪指標`,`佳庆震荡指标`,`Chaikin Osc`),`line`,`#EF5350`)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=lt(e);return{osc:Oe(A(n,t.fast),A(n,t.slow))}}},{id:`mfi`,name:B(`資金流量指標`,`资金流量指标`,`Money Flow Index`),short:`MFI`,cat:`volume`,overlay:!1,inputs:[H(`len`,W,14)],plots:[G(`mfi`,B(`MFI`,`MFI`,`MFI`),`line`,`#7E57C2`)],hlines:[{id:`u`,name:B(`上限`,`上限`,`Overbought`),value:80,color:Y,style:`dashed`},{id:`l`,name:B(`下限`,`下限`,`Oversold`),value:20,color:Y,style:`dashed`}],fills:[{id:`bg`,name:B(`背景`,`背景`,`Background`),a:`u`,b:`l`,color:`rgba(126,87,194,0.1)`}],range:[0,100],calc(e,t){let n=S(e,`hlc3`),r=D(n),i=E(e),a=O(n.map((e,t)=>i[t]*(r[t]<=0?0:e)),t.len),o=O(n.map((e,t)=>i[t]*(r[t]>=0?0:e)),t.len);return{mfi:a.map((e,t)=>o[t]===0?100:100-100/(1+e/o[t]))}}},{id:`netvol`,name:B(`淨成交量`,`净成交量`,`Net Volume`),short:`Net Volume`,cat:`volume`,overlay:!1,inputs:[U()],plots:[G(`nv`,B(`淨成交量`,`净成交量`,`Net Volume`),`columns`,K)],calc(e,t){let n=D(S(e,t.src)),r=e.map((e,t)=>n[t]>0?e.volume:n[t]<0?-e.volume:n[t]===0?0:NaN);return{nv:{v:r,c:r.map(e=>e>0?K:e<0?q:Y)}}}},{id:`vdelta`,name:B(`成交量差（估算）`,`成交量差（估算）`,`Volume Delta (est.)`),short:`Volume Delta`,cat:`volume`,overlay:!1,inputs:[et(`method`,B(`計算方式`,`计算方式`,`Method`),`range`,[[`range`,B(`收盤位置`,`收盘位置`,`Close location`)],[`dir`,B(`K 線方向`,`K 线方向`,`Bar direction`)]])],plots:[G(`d`,B(`成交量差`,`成交量差`,`Delta`),`columns`,K)],calc(e,t){let n=e.map(e=>ot(e,t.method));return{d:{v:n,c:n.map(e=>e>0?K:e<0?q:Y)}}}},{id:`cvd`,name:B(`累積成交量差（估算）`,`累积成交量差（估算）`,`Cumulative Volume Delta (est.)`),short:`CVD`,cat:`volume`,overlay:!1,inputs:[et(`anchor`,B(`多久歸零`,`多久归零`,`Anchor Period`),`Session`,[[`None`,B(`不歸零`,`不归零`,`None`)],[`Session`,B(`每天`,`每天`,`Session`)],[`Week`,B(`每週`,`每周`,`Week`)],[`Month`,B(`每月`,`每月`,`Month`)]]),et(`method`,B(`計算方式`,`计算方式`,`Method`),`range`,[[`range`,B(`收盤位置`,`收盘位置`,`Close location`)],[`dir`,B(`K 線方向`,`K 线方向`,`Bar direction`)]])],plots:[G(`cvd`,B(`CVD`,`CVD`,`CVD`),`line`,J,2)],calc(e,t){let n=t.anchor===`Week`?`W`:t.anchor===`Month`?`M`:`D`,r=V(e.length),i=NaN,a=0;for(let o=0;o<e.length;o++){if(t.anchor!==`None`){let t=st(e[o].time,n);t!==i&&(i=t,a=0)}let s=ot(e[o],t.method);s===s&&(a+=s),r[o]=a}return{cvd:r}}},{id:`klinger`,name:B(`克林格震盪指標`,`克林格震荡指标`,`Klinger Oscillator`),short:`KO`,cat:`volume`,overlay:!1,inputs:[H(`fast`,B(`快線長度`,`快线长度`,`Fast Length`),34),H(`slow`,B(`慢線長度`,`慢线长度`,`Slow Length`),55),H(`trig`,B(`訊號長度`,`信号长度`,`Trigger Length`),13)],plots:[G(`kvo`,B(`克林格震盪指標`,`克林格震荡指标`,`Klinger Oscillator`),`line`,J),G(`sig`,B(`訊號`,`信号`,`Signal`),`line`,ut)],calc(e,t){let n=D(S(e,`hlc3`)),r=e.map((e,t)=>n[t]>=0?e.volume:n[t]<0?-e.volume:NaN),i=Oe(A(r,t.fast),A(r,t.slow));return{kvo:i,sig:A(i,t.trig)}}},{id:`efi`,name:B(`艾達強力指標`,`艾达强力指标`,`Elder's Force Index`),short:`EFI`,cat:`volume`,overlay:!1,inputs:[H(`len`,W,13)],plots:[G(`efi`,B(`強力指標`,`强力指标`,`EFI`),`line`,q)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){return{efi:A(D(C(e)).map((t,n)=>t*e[n].volume),t.len)}}},{id:`eom`,name:B(`簡易波動指標`,`简易波动指标`,`Ease Of Movement`),short:`EOM`,cat:`volume`,overlay:!1,inputs:[H(`len`,W,14),H(`div`,B(`除數`,`除数`,`Divisor`),1e4)],plots:[G(`eom`,B(`EOM`,`EOM`,`EOM`),`line`,q)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=D(S(e,`hl2`));return{eom:k(e.map((e,r)=>t.div*n[r]*(e.high-e.low)/e.volume),t.len)}}},{id:`pvt`,name:B(`價量趨勢`,`价量趋势`,`Price Volume Trend`),short:`PVT`,cat:`volume`,overlay:!1,inputs:[],plots:[G(`pvt`,B(`PVT`,`PVT`,`PVT`),`line`,J)],calc(e){let t=D(C(e));return{pvt:_e(e.map((n,r)=>r===0?NaN:t[r]/e[r-1].close*n.volume))}}},{id:`nvi`,name:B(`負量指標`,`负量指标`,`Negative Volume Index`),short:`NVI`,cat:`volume`,overlay:!1,inputs:[H(`len`,B(`EMA 長度`,`EMA 长度`,`EMA Length`),255)],plots:[G(`nvi`,B(`NVI`,`NVI`,`NVI`),`line`,J),G(`ma`,B(`NVI 均線`,`NVI 均线`,`NVI EMA`),`line`,ut)],calc(e,t){let n=1e3,r=e.map((t,r)=>(r>0&&t.volume<e[r-1].volume&&(n+=n*((t.close-e[r-1].close)/e[r-1].close)),n));return{nvi:r,ma:A(r,t.len)}}},{id:`pvi`,name:B(`正量指標`,`正量指标`,`Positive Volume Index`),short:`PVI`,cat:`volume`,overlay:!1,inputs:[H(`len`,B(`EMA 長度`,`EMA 长度`,`EMA Length`),255)],plots:[G(`pvi`,B(`PVI`,`PVI`,`PVI`),`line`,J),G(`ma`,B(`PVI 均線`,`PVI 均线`,`PVI EMA`),`line`,ut)],calc(e,t){let n=1e3,r=e.map((t,r)=>(r>0&&t.volume>e[r-1].volume&&(n+=n*((t.close-e[r-1].close)/e[r-1].close)),n));return{pvi:r,ma:A(r,t.len)}}},{id:`pvo`,name:B(`成交量變動百分比震盪`,`成交量变动百分比震荡`,`Percentage Volume Oscillator`),short:`PVO`,cat:`volume`,overlay:!1,inputs:[H(`short`,B(`快線長度`,`快线长度`,`Short Length`),12),H(`long`,B(`慢線長度`,`慢线长度`,`Long Length`),26),H(`sig`,B(`訊號長度`,`信号长度`,`Signal Length`),9)],plots:[G(`hist`,B(`柱狀圖`,`柱状图`,`Histogram`),`histogram`,`#26A69A`),G(`pvo`,B(`PVO`,`PVO`,`PVO`),`line`,J),G(`signal`,B(`訊號`,`信号`,`Signal`),`line`,ut)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=E(e),r=A(n,t.short),i=A(n,t.long),a=r.map((e,t)=>(e-i[t])/i[t]*100),o=A(a,t.sig),s=a.map((e,t)=>e-o[t]);return{hist:{v:s,c:s.map((e,t)=>e>=0?t>0&&e>s[t-1]?`#26A69A`:`#B2DFDB`:t>0&&e>s[t-1]?`#FFCDD2`:`#FF5252`)},pvo:a,signal:o}}},{id:`vwap`,name:B(`成交量加權平均價`,`成交量加权平均价`,`VWAP`),short:`VWAP`,cat:`volume`,overlay:!0,inputs:[et(`anchor`,B(`錨定期間`,`锚定期间`,`Anchor Period`),`Session`,[[`Session`,B(`時段`,`时段`,`Session`)],[`Week`,B(`週`,`周`,`Week`)],[`Month`,B(`月`,`月`,`Month`)],[`Year`,B(`年`,`年`,`Year`)]]),U(`hlc3`),$e(),Qe(`b1`,B(`通道 #1`,`通道 #1`,`Bands #1`),!0),Ze(`m1`,B(`通道 #1 倍數`,`通道 #1 倍数`,`Bands Multiplier #1`),1,.001),Qe(`b2`,B(`通道 #2`,`通道 #2`,`Bands #2`),!1),Ze(`m2`,B(`通道 #2 倍數`,`通道 #2 倍数`,`Bands Multiplier #2`),2,.001),Qe(`b3`,B(`通道 #3`,`通道 #3`,`Bands #3`),!1),Ze(`m3`,B(`通道 #3 倍數`,`通道 #3 倍数`,`Bands Multiplier #3`),3,.001)],plots:[G(`vwap`,B(`VWAP`,`VWAP`,`VWAP`),`line`,J),G(`u1`,B(`上軌 #1`,`上轨 #1`,`Upper Band #1`),`line`,`#4CAF50`),G(`l1`,B(`下軌 #1`,`下轨 #1`,`Lower Band #1`),`line`,`#4CAF50`),G(`u2`,B(`上軌 #2`,`上轨 #2`,`Upper Band #2`),`line`,`#808000`),G(`l2`,B(`下軌 #2`,`下轨 #2`,`Lower Band #2`),`line`,`#808000`),G(`u3`,B(`上軌 #3`,`上轨 #3`,`Upper Band #3`),`line`,`#00897B`),G(`l3`,B(`下軌 #3`,`下轨 #3`,`Lower Band #3`),`line`,`#00897B`)],fills:[{id:`f1`,name:B(`通道 #1 背景`,`通道 #1 背景`,`Bands Fill #1`),a:`u1`,b:`l1`,color:`rgba(76,175,80,0.05)`},{id:`f2`,name:B(`通道 #2 背景`,`通道 #2 背景`,`Bands Fill #2`),a:`u2`,b:`l2`,color:`rgba(128,128,0,0.05)`},{id:`f3`,name:B(`通道 #3 背景`,`通道 #3 背景`,`Bands Fill #3`),a:`u3`,b:`l3`,color:`rgba(0,137,123,0.05)`}],calc(e,t){let n=t.anchor===`Week`?`W`:t.anchor===`Month`?`M`:t.anchor===`Year`?`Y`:`D`,r=S(e,t.src),i=e.length,a=V(i),o=V(i),s=NaN,c=0,l=0,u=0;for(let t=0;t<i;t++){let i=st(e[t].time,n);i!==s&&(s=i,c=0,l=0,u=0);let d=e[t].volume,f=r[t];c+=d,l+=f*d,u+=f*f*d;let p=l/c;a[t]=p,o[t]=Math.sqrt(Math.max(u/c-p*p,0))}let d=t.offset||0,f={vwap:M(a,d)},p=(e,t,n)=>M(e?a.map((e,r)=>e+n*t*o[r]):V(i),d);return f.u1=p(t.b1,t.m1,1),f.l1=p(t.b1,t.m1,-1),f.u2=p(t.b2,t.m2,1),f.l2=p(t.b2,t.m2,-1),f.u3=p(t.b3,t.m3,1),f.l3=p(t.b3,t.m3,-1),f}},{id:`avgprice`,name:B(`平均價格`,`平均价格`,`Average Price`),short:`AvgPrice`,cat:`other`,overlay:!0,inputs:[],plots:[G(`v`,B(`平均價格`,`平均价格`,`Average Price`),`line`,J)],calc(e){return{v:S(e,`ohlc4`)}}},{id:`medprice`,name:B(`中間價`,`中间价`,`Median Price`),short:`MedPrice`,cat:`other`,overlay:!0,inputs:[],plots:[G(`v`,B(`中間價`,`中间价`,`Median Price`),`line`,`#43A047`)],calc(e){return{v:S(e,`hl2`)}}},{id:`typprice`,name:B(`典型價格`,`典型价格`,`Typical Price`),short:`TypPrice`,cat:`other`,overlay:!0,inputs:[],plots:[G(`v`,B(`典型價格`,`典型价格`,`Typical Price`),`line`,ut)],calc(e){return{v:S(e,`hlc3`)}}},{id:`linreg`,name:B(`線性回歸曲線`,`线性回归曲线`,`Linear Regression Curve`),short:`LinReg`,cat:`trend`,overlay:!0,inputs:[H(`len`,W,100),$e(),U()],plots:[G(`lr`,B(`線性回歸曲線`,`线性回归曲线`,`Linear Regression Curve`),`line`,`#2962FF`)],calc(e,t){return{lr:M(ve(S(e,t.src),t.len,0),t.offset||0)}}},{id:`linreg_slope`,name:B(`線性回歸斜率`,`线性回归斜率`,`Linear Regression Slope`),short:`LRS`,cat:`trend`,overlay:!1,precision:4,inputs:[H(`len`,W,14),U()],plots:[G(`slope`,B(`斜率`,`斜率`,`Slope`),`line`,`#EF5350`)],hlines:[{id:`z`,name:B(`零線`,`零线`,`Zero`),value:0,color:Y,style:`dashed`}],calc(e,t){let n=S(e,t.src);return{slope:Oe(ve(n,t.len,0),ve(n,t.len,1))}}},{id:`pivots_hl`,name:B(`轉折點高低`,`转折点高低`,`Pivot Points High Low`),short:`Pivots HL`,cat:`other`,overlay:!0,inputs:[H(`left`,B(`左側 K 線數`,`左侧 K 线数`,`Pivot Length Left`),10),H(`right`,B(`右側 K 線數`,`右侧 K 线数`,`Pivot Length Right`),10)],plots:[G(`hi`,B(`轉折高點`,`转折高点`,`Pivot High`),`circles`,q,3),G(`lo`,B(`轉折低點`,`转折低点`,`Pivot Low`),`circles`,K,3)],calc(e,t){let n=e.length,r=t.right,i=be(w(e),t.left,r),a=xe(T(e),t.left,r),o=V(n),s=V(n);for(let e=0;e<n;e++)i[e]===i[e]&&e-r>=0&&(o[e-r]=i[e]),a[e]===a[e]&&e-r>=0&&(s[e-r]=a[e]);return{hi:o,lo:s}}},{id:`pivot_std`,name:B(`標準樞軸點`,`标准枢轴点`,`Pivot Points Standard`),short:`Pivots`,cat:`other`,overlay:!0,inputs:[et(`type`,B(`類型`,`类型`,`Type`),`Traditional`,[[`Traditional`,B(`傳統`,`传统`,`Traditional`)],[`Fibonacci`,B(`斐波那契`,`斐波那契`,`Fibonacci`)],[`Woodie`,B(`Woodie`,`Woodie`,`Woodie`)],[`Classic`,B(`經典`,`经典`,`Classic`)],[`DM`,B(`DM`,`DM`,`DM`)],[`Camarilla`,B(`Camarilla`,`Camarilla`,`Camarilla`)]]),et(`tf`,B(`樞軸時間框架`,`枢轴时间框架`,`Pivots Timeframe`),`Auto`,[[`Auto`,B(`自動`,`自动`,`Auto`)],[`D`,B(`日`,`日`,`Daily`)],[`W`,B(`週`,`周`,`Weekly`)],[`M`,B(`月`,`月`,`Monthly`)],[`Y`,B(`年`,`年`,`Yearly`)]])],plots:[G(`p`,B(`P`,`P`,`P`),`step`,`#FB8C00`),G(`r1`,B(`R1`,`R1`,`R1`),`step`,q),G(`r2`,B(`R2`,`R2`,`R2`),`step`,q),G(`r3`,B(`R3`,`R3`,`R3`),`step`,q),G(`r4`,B(`R4`,`R4`,`R4`),`step`,q),G(`r5`,B(`R5`,`R5`,`R5`),`step`,q),G(`s1`,B(`S1`,`S1`,`S1`),`step`,K),G(`s2`,B(`S2`,`S2`,`S2`),`step`,K),G(`s3`,B(`S3`,`S3`,`S3`),`step`,K),G(`s4`,B(`S4`,`S4`,`S4`),`step`,K),G(`s5`,B(`S5`,`S5`,`S5`),`step`,K)],calc(e,t){let n=e.length,r=[`p`,`r1`,`r2`,`r3`,`r4`,`r5`,`s1`,`s2`,`s3`,`s4`,`s5`],i={};for(let e of r)i[e]=V(n);if(!n)return i;let a=t.tf;if(a===`Auto`||!a){let t=at(e);a=t<864e5?t<=9e5?`D`:`W`:t<6048e5?`M`:`Y`}let o=t.type||`Traditional`,s=(e,t)=>{let{h:n,l:r,c:i}=e,a=n-r,s=NaN,c=(n+r+i)/3,l={p:s,r1:s,r2:s,r3:s,r4:s,r5:s,s1:s,s2:s,s3:s,s4:s,s5:s};switch(o){case`Fibonacci`:l.p=c,l.r1=c+.382*a,l.r2=c+.618*a,l.r3=c+a,l.r4=c+1.382*a,l.r5=c+1.618*a,l.s1=c-.382*a,l.s2=c-.618*a,l.s3=c-a,l.s4=c-1.382*a,l.s5=c-1.618*a;break;case`Woodie`:c=(n+r+t*2)/4,l.p=c,l.r1=c*2-r,l.r2=c+a,l.r3=n+2*(c-r),l.r4=l.r3+a,l.s1=c*2-n,l.s2=c-a,l.s3=r-2*(n-c),l.s4=l.s3-a;break;case`Classic`:l.p=c,l.r1=c*2-r,l.r2=c+a,l.r3=c+a*2,l.r4=c+a*3,l.r5=c+a*4,l.s1=c*2-n,l.s2=c-a,l.s3=c-a*2,l.s4=c-a*3,l.s5=c-a*4;break;case`DM`:{let t=e.c<e.o?n+2*r+i:e.c>e.o?2*n+r+i:n+r+2*i;l.p=t/4,l.r1=t/2-r,l.s1=t/2-n;break}case`Camarilla`:{let e=1.1*a;l.p=c,l.r1=i+e/12,l.r2=i+e/6,l.r3=i+e/4,l.r4=i+e/2,l.r5=n/r*i,l.s1=i-e/12,l.s2=i-e/6,l.s3=i-e/4,l.s4=i-e/2,l.s5=i-(l.r5-i);break}default:l.p=c,l.r1=c*2-r,l.r2=c+a,l.r3=c*2+(n-2*r),l.r4=c*3+(n-3*r),l.r5=c*4+(n-4*r),l.s1=c*2-n,l.s2=c-a,l.s3=c*2-(2*n-r),l.s4=c*3-(3*n-r),l.s5=c*4-(4*n-r)}return l},c=NaN,l=null,u=null,d=null;for(let t=0;t<n;t++){let n=e[t],o=st(n.time,a);if(o===c?u&&(u.h=Math.max(u.h,n.high),u.l=Math.min(u.l,n.low),u.c=n.close):(c=o,l=u,u={o:n.open,h:n.high,l:n.low,c:n.close},d=l?s(l,n.open):null),d)for(let e of r)i[e][t]=d[e]}return i}},{id:`wk52`,name:B(`52 週高低`,`52 周高低`,`52 Week High/Low`),short:`52W H/L`,cat:`other`,overlay:!0,inputs:[H(`weeks`,B(`週數`,`周数`,`Weeks`),52)],plots:[G(`hi`,B(`52 週最高`,`52 周最高`,`52 Week High`),`line`,K),G(`lo`,B(`52 週最低`,`52 周最低`,`52 Week Low`),`line`,q)],calc(e,t){let n=e.length,r=(t.weeks||52)*7*864e5,i=V(n),a=V(n),o=0;for(let t=0;t<n;t++){for(;e[o].time<=e[t].time-r;)o++;let n=-1/0,s=1/0;for(let r=o;r<=t;r++)e[r].high>n&&(n=e[r].high),e[r].low<s&&(s=e[r].low);i[t]=n,a[t]=s}return{hi:i,lo:a}}},{id:`zigzag`,name:B(`之字轉向`,`之字转向`,`Zig Zag`),short:`ZigZag`,cat:`other`,overlay:!0,inputs:[Ze(`dev`,B(`偏差 (%)`,`偏差 (%)`,`Deviation (%)`),5,1e-5,.1),H(`depth`,B(`深度`,`深度`,`Depth`),10,2)],plots:[G(`zz`,B(`之字轉向`,`之字转向`,`Zig Zag`),`line`,J,2)],calc(e,t){let n=e.length,r=t.dev/100,i=t.depth,a=V(n);if(n<2)return{zz:a};let o=[],s=0,c=0,l=0,u=0,d=0;for(let t=1;t<n;t++){let n=e[t];l===0?(n.high>e[s].high&&(s=t),n.low<e[c].low&&(c=t),n.high>=e[c].low*(1+r)&&c<t?(o.push({i:c,p:e[c].low}),l=1,u=t,d=n.high):n.low<=e[s].high*(1-r)&&s<t&&(o.push({i:s,p:e[s].high}),l=-1,u=t,d=n.low)):l===1?n.high>d?(d=n.high,u=t):n.low<=d*(1-r)&&u-o[o.length-1].i>=i&&(o.push({i:u,p:d}),l=-1,d=n.low,u=t):n.low<d?(d=n.low,u=t):n.high>=d*(1+r)&&u-o[o.length-1].i>=i&&(o.push({i:u,p:d}),l=1,d=n.high,u=t)}l!==0&&o.push({i:u,p:d});for(let e=0;e+1<o.length;e++){let t=o[e],n=o[e+1];for(let e=t.i;e<=n.i;e++)a[e]=n.i===t.i?n.p:t.p+(n.p-t.p)*(e-t.i)/(n.i-t.i)}return{zz:a}}},{id:`fractal`,name:B(`威廉碎形`,`威廉分形`,`Williams Fractal`),short:`Fractals`,cat:`other`,overlay:!0,inputs:[H(`n`,B(`週期`,`周期`,`Periods`),2)],plots:[G(`up`,B(`向上碎形`,`向上分形`,`Up Fractal`),`circles`,K,3),G(`dn`,B(`向下碎形`,`向下分形`,`Down Fractal`),`circles`,q,3)],calc(e,t){let n=t.n,r=e.length,i=V(r),a=V(r),o=t=>e[t].high,s=t=>e[t].low;for(let e=n;e+n<r;e++){let t=!0,r=!0;for(let i=1;i<=n;i++)o(e+i)<o(e)||(t=!1),s(e+i)>s(e)||(r=!1);let c=t=>{for(let n=1;n<=t;n++)if(e-n<0||!(o(e-n)<=o(e)))return!1;for(let r=1;r<=n;r++){let n=e-r-t;if(n<0||!(o(n)<o(e)))return!1}return!0},l=t=>{for(let n=1;n<=t;n++)if(e-n<0||!(s(e-n)>=s(e)))return!1;for(let r=1;r<=n;r++){let n=e-r-t;if(n<0||!(s(n)>s(e)))return!1}return!0};t&&(c(0)||c(1)||c(2)||c(3)||c(4))&&(i[e]=o(e)),r&&(l(0)||l(1)||l(2)||l(3)||l(4))&&(a[e]=s(e))}return{up:i,dn:a}}},{id:`moon`,name:B(`月相`,`月相`,`Moon Phases`),short:`Moon`,cat:`other`,overlay:!0,inputs:[Qe(`showNew`,B(`顯示新月`,`显示新月`,`Show New Moon`),!0),Qe(`showFull`,B(`顯示滿月`,`显示满月`,`Show Full Moon`),!0)],plots:[G(`newm`,B(`新月`,`新月`,`New Moon`),`circles`,`#B2B5BE`,4),G(`full`,B(`滿月`,`满月`,`Full Moon`),`circles`,`#FFEB3B`,4)],calc(e,t){let n=e.length,r=V(n),i=V(n);if(!n)return{newm:r,full:i};let a=Math.PI/180,o=e=>Math.sin(e*a),s=(e,t)=>{let n=e/1236.85,r=2451550.09766+29.530588861*e+15437e-8*n*n-15e-8*n**3+73e-11*n**4,i=1-.002516*n-74e-7*n*n,a=2.5534+29.1053567*e-14e-7*n*n,s=201.5643+385.81693528*e+.0107582*n*n,c=160.7108+390.67050284*e-.0016118*n*n,l=124.7746-1.56375588*e+.0020672*n*n,u=t?-.40614*o(s)+.17302*i*o(a)+.01614*o(2*s)+.01043*o(2*c)+.00734*i*o(s-a)-.00515*i*o(s+a)+.00209*i*i*o(2*a):-.4072*o(s)+.17241*i*o(a)+.01608*o(2*s)+.01039*o(2*c)+.00739*i*o(s-a)-.00514*i*o(s+a)+.00208*i*i*o(2*a),d=-.00111*o(s-2*c)-57e-5*o(s+2*c)+56e-5*i*o(2*s+a)-42e-5*o(3*s)+42e-5*i*o(a+2*c)+38e-5*i*o(a-2*c)-24e-5*i*o(2*s-a)-17e-5*o(l)-7e-5*o(s+2*a)+4e-5*o(2*s-2*c)+4e-5*o(3*a)+3e-5*o(s+a-2*c)+3e-5*o(2*s+2*c)-3e-5*o(s+a+2*c)+3e-5*o(s-a+2*c)-2e-5*o(s-a-2*c)-2e-5*o(3*s+a)+2e-5*o(4*s);return r+=u+d,(r-2440587.5)*864e5-69e3},c=at(e),l=e[0].time,u=e[n-1].time+c,d=Math.floor((l/864e5+2440587.5-2451550.09766)/29.530588861)-1,f=Math.ceil((u/864e5+2440587.5-2451550.09766)/29.530588861)+1,p=t=>{if(t<l||t>=u)return-1;let r=0,i=n-1;for(;r<i;){let n=r+i+1>>1;e[n].time<=t?r=n:i=n-1}return t<e[r].time+c?r:-1};for(let n=d;n<=f;n++){if(t.showNew){let t=p(s(n,!1));t>=0&&(r[t]=e[t].low)}if(t.showFull){let t=p(s(n+.5,!0));t>=0&&(i[t]=e[t].high)}}return{newm:r,full:i}}}],ft={symbol:``,ivMs:36e5};function pt(e){e&&(ft=e)}function mt(){return ft}var ht=`https://api.bitget.com`,gt=`https://fapi.binance.com`,_t=`https://api.bybit.com`,vt=new Set;function yt(e){return vt.add(e),()=>{vt.delete(e)}}var bt=new Map;async function xt(e){try{let t=await fetch(e);return t.ok?await t.json():null}catch{return null}}var X={m5:3e5,m15:9e5,m30:18e5,h1:36e5,h2:72e5,h4:144e5,h6:216e5,h12:432e5,d1:864e5};function St(e,t){let n=t[0][1];for(let[r,i]of t)r<=e&&(n=i);return n}var Ct=e=>St(e,[[X.m5,`5m`],[X.m15,`15m`],[X.m30,`30m`],[X.h1,`1h`],[X.h2,`2h`],[X.h4,`4h`],[X.h6,`6h`],[X.h12,`12h`],[X.d1,`1d`]]),wt=e=>St(e,[[X.m5,`5min`],[X.m15,`15min`],[X.m30,`30min`],[X.h1,`1h`],[X.h4,`4h`],[X.d1,`1d`]]),Tt=e=>St(e,[[X.m5,`5m`],[X.m15,`15m`],[X.m30,`30m`],[X.h1,`1h`],[X.h2,`2h`],[X.h4,`4h`],[X.h6,`6h`],[X.h12,`12h`],[X.d1,`1d`]]),Et=e=>(e.sort((e,t)=>e[0]-t[0]),[e.map(e=>e[0]),e.map(e=>e[1])]);function Dt(e,t,n){if(n!==`auto`)return n;let r=c(t);return r===`okx`||r===`bitget`&&e===`oi`?`binance`:r}async function Ot(e,t,n,r){let i=[];if(t===`binance`)e===`oi`&&(i=(await xt(`${gt}/futures/data/openInterestHist?symbol=${n}&period=${Ct(r)}&limit=500`)||[]).map(e=>[+e.timestamp,+e.sumOpenInterest])),e===`lsr`&&(i=(await xt(`${gt}/futures/data/globalLongShortAccountRatio?symbol=${n}&period=${Ct(r)}&limit=500`)||[]).map(e=>[+e.timestamp,+e.longShortRatio])),e===`funding`&&(i=(await xt(`${gt}/fapi/v1/fundingRate?symbol=${n}&limit=1000`)||[]).map(e=>[+e.fundingTime,+e.fundingRate]));else if(t===`bybit`){if(e===`oi`){let e=``;for(let t=0;t<3;t++){let t=await xt(`${_t}/v5/market/open-interest?category=linear&symbol=${n}&intervalTime=${wt(r)}&limit=200${e?`&cursor=${encodeURIComponent(e)}`:``}`);if(i.push(...(t?.result?.list||[]).map(e=>[+e.timestamp,+e.openInterest])),e=t?.result?.nextPageCursor||``,!e)break}}e===`lsr`&&(i=((await xt(`${_t}/v5/market/account-ratio?category=linear&symbol=${n}&period=${wt(r)}&limit=500`))?.result?.list||[]).map(e=>[+e.timestamp,+e.sellRatio?+e.buyRatio/e.sellRatio:NaN])),e===`funding`&&(i=((await xt(`${_t}/v5/market/funding/history?category=linear&symbol=${n}&limit=200`))?.result?.list||[]).map(e=>[+e.fundingRateTimestamp,+e.fundingRate]))}else if(t===`bitget`&&(e===`lsr`&&(i=((await xt(`${ht}/api/v2/mix/market/account-long-short?symbol=${n}&period=${Tt(r)}`))?.data||[]).map(e=>[+e.ts,+e.longShortAccountRatio])),e===`funding`))for(let e=1;e<=3;e++){let t=(await xt(`${ht}/api/v2/mix/market/history-fund-rate?symbol=${n}&productType=USDT-FUTURES&pageSize=100&pageNo=${e}`))?.data||[];if(i.push(...t.map(e=>[+e.fundingTime,+e.fundingRate])),t.length<100)break}if(i=i.filter(e=>isFinite(e[0])&&isFinite(e[1])),!i.length)return null;let[a,o]=Et(i);return{t:a,v:o,src:t}}function kt(e,t,n,r=`auto`){let i=Dt(e,t,r),a=o(t)||u(t),s=`${a.base}${a.quote===`USDC`&&i!==`bitget`?`USDT`:a.quote}`,c=`${e}|${i}|${s}|${e===`funding`?0:n}`,l=bt.get(c);if(!l||!l.busy&&Date.now()-l.at>3e5){let t={at:Date.now(),s:l?.s??null,busy:!0};bt.set(c,t),Ot(e,i,s,n).then(e=>{t.s=e??t.s,t.busy=!1,t.at=Date.now(),vt.forEach(e=>e())}).catch(()=>{t.busy=!1})}return bt.get(c)?.s??null}function At(e,t,n=1/0){let r=Array(t.length).fill(NaN);if(!e||!e.t.length)return r;let i=0;for(let a=0;a<t.length;a++){let o=t[a];for(;i+1<e.t.length&&e.t[i+1]<=o;)i++;e.t[i]<=o&&o-e.t[i]<=n&&(r[a]=e.v[i])}return r}var jt=e({DERIV_INDICATORS:()=>Ft}),Z=(e,t,n)=>[e,t,n],Mt={id:`src`,name:Z(`資料來源`,`数据来源`,`Data source`),type:`select`,def:`auto`,options:[{v:`auto`,n:Z(`自動（這個交易所，沒有就用幣安）`,`自动（这个交易所，没有就用币安）`,`Auto`)},{v:`binance`,n:Z(`幣安`,`币安`,`Binance`)},{v:`bybit`,n:Z(`Bybit`,`Bybit`,`Bybit`)},{v:`bitget`,n:Z(`Bitget`,`Bitget`,`Bitget`)}]},Nt=(e,t,n,r,i=2)=>({id:e,name:t,type:n,color:r,width:i}),Pt=(e,t,n)=>{let r=mt(),i=kt(e,r.symbol,r.ivMs,n);return{s:i,v:At(i,t.map(e=>e.time))}},Ft=[{id:`open_interest`,name:Z(`未平倉量`,`未平仓量`,`Open Interest`),short:`OI`,cat:`volume`,overlay:!1,inputs:[Mt],plots:[Nt(`oi`,Z(`未平倉量`,`未平仓量`,`Open Interest`),`line`,`#2962FF`)],precision:2,calc(e,t){return{oi:Pt(`oi`,e,t.src).v}}},{id:`funding_rate`,name:Z(`資金費率`,`资金费率`,`Funding Rate`),short:`Funding`,cat:`other`,overlay:!1,inputs:[Mt],plots:[Nt(`fr`,Z(`資金費率 %`,`资金费率 %`,`Funding rate %`),`columns`,`#089981`,1)],hlines:[{id:`zero`,name:Z(`零軸`,`零轴`,`Zero`),value:0,color:`#787B86`,style:`dashed`}],precision:4,calc(e,t){let{v:n}=Pt(`funding`,e,t.src),r=n.map(e=>e*100);return{fr:{v:r,c:r.map(e=>e>=0?`#089981`:`#F23645`)}}}},{id:`long_short_ratio`,name:Z(`多空比（帳戶數）`,`多空比（账户数）`,`Long/Short Ratio (accounts)`),short:`L/S`,cat:`other`,overlay:!1,inputs:[Mt],plots:[Nt(`lsr`,Z(`多空比`,`多空比`,`Long/Short`),`line`,`#FF9800`)],hlines:[{id:`one`,name:Z(`1（多空一樣多）`,`1（多空一样多）`,`1`),value:1,color:`#787B86`,style:`dashed`}],precision:3,calc(e,t){return{lsr:Pt(`lsr`,e,t.src).v}}}],It=e({LIB_FOOTPRINT:()=>Jt}),Lt=20,Rt=10,zt=150,Bt=180,Vt=class{s;ivMs;bars=new Map;oldest=1/0;loading=!1;done=!1;failed=!1;seen=new Set;lastId;pages=0;unsub=null;refs=0;listeners=new Set;constructor(e,t){this.s=e,this.ivMs=t}bucket(e){return Math.floor(e/this.ivMs)*this.ivMs}add(e,t,n,r,i){if(!(n>0)||!(r>0)||!Number.isFinite(t))return;if(e){if(this.seen.has(e))return;this.seen.add(e),this.seen.size>4e5&&this.seen.clear()}let a=this.bucket(t),o=this.bars.get(a);o||(o={cells:new Map,b:0,s:0},this.bars.set(a,o));let s=o.cells.get(n);s||(s={b:0,s:0},o.cells.set(n,s)),i?(s.b+=r,o.b+=r):(s.s+=r,o.s+=r),t<this.oldest&&(this.oldest=t)}emit(){for(let e of this.listeners)e()}retain(){if(this.refs++>0)return;let e=this.s;this.unsub=s.subscribeTrades(e.market===`spot`?`spot`:`futures`,e.instId,e=>{for(let t of e)this.add(String(t.tradeId??``),+t.ts,+t.price,+t.size,String(t.side).toLowerCase()===`buy`);this.emit()}),this.more(Lt)}release(){--this.refs>0||(this.unsub?.(),this.unsub=null,Ht.delete(Ut(this.s,this.ivMs)))}async more(e){let t=this.ivMs<=3e5?zt:60;if(this.loading||this.done||this.pages>=t)return;this.loading=!0,this.emit();let n=this.s.market===`spot`?`https://api.bitget.com/api/v2/spot/market/fills-history`:`https://api.bitget.com/api/v2/mix/market/fills-history`;try{for(let r=0;r<e&&this.pages<t&&this.refs>0;r++){let e=new URLSearchParams({symbol:this.s.instId,limit:`1000`});this.s.market!==`spot`&&e.set(`productType`,`USDT-FUTURES`),this.lastId&&e.set(`idLessThan`,this.lastId),await l(),r&&await new Promise(e=>setTimeout(e,Bt));let t=null;for(let r=0;r<3&&!t;r++)try{let i=await fetch(`${n}?${e}`);if(i.status===429){await new Promise(e=>setTimeout(e,800*(r+1)));continue}t=await i.json()}catch{await new Promise(e=>setTimeout(e,500*(r+1)))}let i=Array.isArray(t?.data)?t.data:[];if(!t){this.failed=!0;break}if(!i.length){this.done=!0;break}for(let e of i)this.add(String(e.tradeId),+e.ts,+e.price,+e.size,String(e.side).toLowerCase()===`buy`);if(this.lastId=String(i[i.length-1].tradeId),this.pages++,i.length<1e3){this.done=!0;break}this.emit()}}finally{this.loading=!1,this.emit()}}},Ht=new Map,Ut=(e,t)=>`${e.id}|${t}`;function Wt(e,t){let n=o(e);if(!n)return null;if(a(n)!==`bitget`||n.market===`stock`)return`unsupported`;let r=Ut(n,t),i=Ht.get(r);return i||(i=new Vt(n,t),Ht.set(r,i)),i}var Gt=e=>{let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1?1:n<=2?2:n<=5?5:10)*t},Kt=e=>e>=1e6?(e/1e6).toFixed(1)+`M`:e>=1e4?(e/1e3).toFixed(0)+`K`:e>=1e3?(e/1e3).toFixed(1)+`K`:e>=100?e.toFixed(0):e>=10?e.toFixed(1):e>=1?e.toFixed(2):e>0?e.toPrecision(2):`0`,qt=class{series=null;chart=null;req=null;bars=[];timeOf=e=>e;hidden=!1;ratio=3;data=null;onData=()=>this.req?.();lastAsk=0;zoomed=!1;attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate}detached(){this.bind(null),this.series=null,this.chart=null}bind(e){e!==this.data&&(this.data&&this.data!==`unsupported`&&(this.data.listeners.delete(this.onData),this.data.release()),this.data=e,e&&e!==`unsupported`&&(e.listeners.add(this.onData),e.retain()))}update(e,t,n,r,i){this.bars=t,this.timeOf=n,this.hidden=r;let a=+i?.inputs?.ratio;this.ratio=a>=1.1&&a<=20?a:3;let o=mt();if(this.bind(o.symbol?Wt(o.symbol,o.ivMs):null),!this.zoomed&&this.chart&&this.data&&this.data!==`unsupported`){this.zoomed=!0;let e=this.chart.timeScale();e.options().barSpacing<40&&(e.applyOptions({barSpacing:64}),e.scrollToRealTime())}this.req?.()}paneViews(){return[{zOrder:()=>`top`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>{let n=this.series,r=this.chart,i=this.data;if(this.hidden||!n||!r||!this.bars.length)return;let a=r.options(),o=/^#?(0|1|2)/.test(String(a.layout?.background?.color||`#fff`).replace(`#`,``))||String(a.layout?.textColor||``).toLowerCase().startsWith(`#d`),s=n=>{e.font=`13px sans-serif`;let r=e.measureText(n).width+24,i=Math.max(8,(t.width-r)/2);e.fillStyle=o?`rgba(42,46,57,0.92)`:`rgba(255,255,255,0.94)`,e.strokeStyle=`rgba(41,98,255,0.6)`,e.lineWidth=1,e.beginPath(),e.roundRect?e.roundRect(i,54,r,26,13):e.rect(i,54,r,26),e.fill(),e.stroke(),e.fillStyle=o?`#D1D4DC`:`#131722`,e.textAlign=`left`,e.textBaseline=`middle`,e.fillText(n,i+12,67)},c=Number.isFinite(i&&i!==`unsupported`?i.oldest:NaN)?Math.max(0,Math.round((Date.now()-i.oldest)/6e4)):0;if(i===`unsupported`){s(`足跡圖目前只支援 Bitget 的加密貨幣（換成 Bitget 的商品就看得到）`);return}if(!i)return;let l=r.timeScale(),u=l.getVisibleLogicalRange();if(!u)return;let d=l.options().barSpacing,f=Math.max(0,Math.floor(u.from)),p=Math.min(this.bars.length-1,Math.ceil(u.to));if(d<34){if(d>=16){e.font=`10px sans-serif`,e.textAlign=`center`,e.textBaseline=`top`;for(let t=f;t<=p;t++){let r=this.bars[t],a=i.bars.get(r.time);if(!a)continue;let o=l.timeToCoordinate(this.timeOf(t)),s=n.priceToCoordinate(r.low);if(o==null||s==null)continue;let c=a.b-a.s;e.fillStyle=c>=0?`#089981`:`#F23645`,e.fillText((c>=0?`+`:`−`)+Kt(Math.abs(c)),o,s+4)}}s(i.loading?`足跡圖：載入成交中…（已抓最近 ${c} 分鐘）`:`足跡圖：把 K 線放大（每根夠寬）就會顯示每個價位的買賣量`);return}f<=p&&this.bars[f].time<i.oldest&&!i.loading&&!i.done&&Date.now()-this.lastAsk>1500&&(this.lastAsk=Date.now(),i.more(Rt));let m=n.coordinateToPrice(0),h=n.coordinateToPrice(100);if(m==null||h==null)return;let g=Gt(Math.abs(m-h)/100*13),_=Math.min(d*.92,220),v=_/2,y=String(a.layout?.background?.color||(o?`#131722`:`#ffffff`)),b=0;for(let t=f;t<=p;t++){let r=this.bars[t],a=i.bars.get(r.time);if(!a)continue;let s=r.time<i.oldest,c=l.timeToCoordinate(this.timeOf(t));if(c==null)continue;let u=new Map;for(let[e,t]of a.cells){let n=Math.floor(e/g)*g,r=u.get(n);r?(r.b+=t.b,r.s+=t.s):u.set(n,{b:t.b,s:t.s})}let d=0,f=NaN;for(let[e,t]of u){let n=t.b+t.s;n>d&&(d=n,f=e)}if(!d)continue;let p=n.priceToCoordinate(Math.max(...u.keys())+g),m=n.priceToCoordinate(Math.min(...u.keys()));if(p==null||m==null)continue;e.fillStyle=y,e.fillRect(c-v-1,p-1,_+2,m-p+2);let h=Math.abs((n.priceToCoordinate(g)??0)-(n.priceToCoordinate(0)??0)),x=Math.max(8,Math.min(12,h-3));e.font=`${x}px sans-serif`,e.textBaseline=`middle`;for(let[t,r]of u){let i=n.priceToCoordinate(t+g),a=n.priceToCoordinate(t);if(i==null||a==null)continue;let s=Math.max(1,a-i-1),l=(i+a)/2;if(e.fillStyle=`rgba(242,54,69,${(.08+.5*(r.s/d)).toFixed(3)})`,e.fillRect(c-v,i,v-.5,s),e.fillStyle=`rgba(8,153,129,${(.08+.5*(r.b/d)).toFixed(3)})`,e.fillRect(c+.5,i,v-.5,s),t===f&&(e.strokeStyle=`#F7A600`,e.lineWidth=1.5,e.strokeRect(c-v+.5,i+.5,_-1,s-1)),h>=9&&_>=50){let t=r.s>=this.ratio*Math.max(r.b,1e-12)&&r.s>0,n=r.b>=this.ratio*Math.max(r.s,1e-12)&&r.b>0;e.font=`${t?`bold `:``}${x}px sans-serif`,e.textAlign=`right`,e.fillStyle=t?`#F23645`:o?`#D1D4DC`:`#131722`,e.fillText(Kt(r.s),c-3,l),e.font=`${n?`bold `:``}${x}px sans-serif`,e.textAlign=`left`,e.fillStyle=n?`#089981`:o?`#D1D4DC`:`#131722`,e.fillText(Kt(r.b),c+3,l)}}let S=n.priceToCoordinate(r.open),C=n.priceToCoordinate(r.close),w=n.priceToCoordinate(r.high),T=n.priceToCoordinate(r.low);if(S!=null&&C!=null&&w!=null&&T!=null){let t=r.close>=r.open?`#089981`:`#F23645`,n=c-v-4;e.strokeStyle=t,e.lineWidth=1,e.beginPath(),e.moveTo(n,w),e.lineTo(n,T),e.stroke(),e.fillStyle=t,e.fillRect(n-1.5,Math.min(S,C),3,Math.max(1,Math.abs(C-S)))}let E=a.b-a.s;e.font=`bold ${Math.min(12,Math.max(9,x))}px sans-serif`,e.textAlign=`center`,e.textBaseline=`top`,e.fillStyle=E>=0?`#089981`:`#F23645`,e.fillText(`Δ `+(E>=0?`+`:`−`)+Kt(Math.abs(E)),c,m+3),s&&(e.setLineDash([4,3]),e.strokeStyle=o?`rgba(209,212,220,0.6)`:`rgba(19,23,34,0.45)`,e.lineWidth=1,e.strokeRect(c-v-.5,p-.5,_+1,m-p+1),e.setLineDash([]),e.font=`10px sans-serif`,e.textBaseline=`bottom`,e.fillStyle=o?`#D1D4DC`:`#131722`,e.fillText(`部分`,c,p-2)),b++}i.loading?s(`足跡圖：載入成交中…（已抓最近 ${c} 分鐘）`):i.ivMs>9e5?s(`足跡圖：大週期只抓得到最近一段成交（虛線＝不完整），建議用 1～15 分鐘看`):!b&&i.failed&&s(`足跡圖：成交資料抓不到，等一下會再試`)})})}]}},Jt=[{id:`footprint`,name:[`足跡圖（訂單流）`,`足迹图（订单流）`,`Footprint (Order Flow)`],short:`Footprint`,cat:`volume`,overlay:!0,inputs:[{id:`ratio`,name:[`失衡倍數（一邊是另一邊的幾倍就上色）`,`失衡倍数`,`Imbalance ratio`],type:`float`,def:3,min:1.1,max:20,step:.1}],plots:[{id:`fp`,name:[`足跡圖`,`足迹图`,`Footprint`],type:`line`,color:`rgba(0,0,0,0)`,carrier:!0}],calc(e){return{fp:e.map(e=>e.close)}},prim:()=>new qt}];function Yt(e){let t=e.length,n=[],r=Array(t).fill(NaN);if(t<=5)return{ev:n,d0:0,key:r};let i=-1/0,a=1/0;for(let t=0;t<5;t++)i=Math.max(i,e[t].high),a=Math.min(a,e[t].low);let o=0,s=5;for(let n=5;n<t;n++){let t=e[n].high>i,r=e[n].low<a;if(t&&r?o=e[n].close>=e[n].open?1:-1:t?o=1:r&&(o=-1),o){s=n;break}}if(!o)return{ev:n,d0:0,key:r};let c=o,l=t=>o>0?e[t].high:-e[t].low,u=t=>o>0?e[t].low:-e[t].high,d=t=>o>0?e[t].open:-e[t].open,f=t=>o>0?e[t].close:-e[t].close,p=(t,n)=>o>0?n===`H`?e[t].high:e[t].low:n===`H`?e[t].low:e[t].high,m=()=>o,h=0;for(let e=1;e<=s;e++)u(e)<u(h)&&(h=e);n.push({k:`S`,i:h,p:p(h,`L`),d:m()});let g=h,_=h;for(let e=h;e<=s;e++)l(e)>=l(_)&&(_=e);let v=`seek`,y=-1,b=-1,x=!1,S=(e,t)=>{n.push({k:x?`T`:`B`,i:e,p:p(t,`H`),d:x?-o:o,top:t,frm:t}),x=!1},C=s+1;for(;C<t;){if(v===`seek`){if(l(C)>l(_)){if(u(C)<u(_)&&C>_){if(f(C)>=d(C))n.push({k:`H`,i:_,p:p(_,`H`),d:m()}),n.push({k:`L`,i:C,p:p(C,`L`),d:m()}),S(C,_),g=C,_=C;else{y=C,b=C,v=`pull`,n.push({k:`H`,i:C,p:p(C,`H`),d:m()});continue}}else _=C}else if(l(C)===l(_))_=C;else if(u(C)<u(_)){y=_,b=C,v=`pull`,n.push({k:`H`,i:_,p:p(_,`H`),d:m()});continue}}else if(l(C)>l(y)&&C>y){let e=u(C)<u(b),t=f(C)>=d(C);if(e&&t&&(b=C),n.push({k:`L`,i:b,p:p(b,`L`),d:m()}),S(C,y),g=b,_=C,v=`seek`,e&&!t){y=C,b=C,v=`pull`,n.push({k:`H`,i:C,p:p(C,`H`),d:m()});continue}}else if(u(C)<u(b)&&(b=C),u(C)<u(g)){if(n.push({k:`P`,i:C,p:p(g,`L`),d:m(),frm:g}),o=-o,_=C,C>y){_=y+1;for(let e=y+1;e<=C;e++)l(e)>=l(_)&&(_=e)}g=y,v=`seek`,x=!0}r[C]=p(g,`L`),C++}let w=0;for(let e of n)(e.k===`S`||e.k===`H`||e.k===`L`)&&e.i>w&&(w=e.i);return v===`seek`&&_>w?n.push({k:`M`,i:_,p:p(_,`H`),d:m()}):v===`pull`&&b>y&&n.push({k:`L`,i:b,p:p(b,`L`),d:m(),tent:!0}),{ev:n,d0:c,key:r}}var Xt={S:0,H:1,L:2},Zt=e=>e.k===`S`?e.d<0:e.k===`H`==e.d>0;function Qt(e,t,n){let r=e.filter(e=>e.k in Xt&&(t||!e.tent)).sort((e,t)=>{if(e.i!==t.i)return e.i-t.i;let r=!n[e.i]||n[e.i].close>=n[e.i].open,i=Zt(e);return i===Zt(t)?Xt[e.k]-Xt[t.k]:r?i?1:-1:i?-1:1}),i=[];for(let e of r){let t=i[i.length-1];t&&Zt(t)===Zt(e)?(Zt(e)?e.p>=t.p:e.p<=t.p)&&(i[i.length-1]=e):i.push(e)}return i}var $t=e({OX_INDICATORS:()=>on,engulfAt:()=>rn,engulfMarks:()=>an}),Q=(e,t,n)=>[e,t,n],en=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),tn=(e,t,n,r,i=1,a={})=>({id:e,name:t,type:n,color:r,width:i,...a}),nn=(e,t,n)=>({id:e,name:t,type:`text`,def:n});function rn(e,t,n){let r=e[t-1],i=e[t];if(!r||!i)return 0;let a=r.close>r.open,o=r.close<r.open,s=i.close>i.open,c=i.close<i.open,l=n===`whole`;return s&&o&&i.open<=(l?r.low:r.close)&&i.close>=(l?r.high:r.open)?1:c&&a&&i.open>=(l?r.high:r.close)&&i.close<=(l?r.low:r.open)?-1:0}function an(e,t,n){let r=e.length,i=new Int8Array(r),a=0;for(let o=0;o<r;o++){let r=Math.abs(e[o].close-e[o].open);if(o>=1){let s=rn(e,o,t),c=a/Math.min(o,20);s&&(!(n>0)||r>=c*n)&&(i[o]=s)}a+=r,o>=20&&(a-=Math.abs(e[o-20].close-e[o-20].open))}return i}var on=[{id:`ox_engulf`,name:Q(`吞噬 K 線（紅吞／黑吞）`,`吞噬 K 线（红吞／黑吞）`,`Engulfing candles`),short:`吞噬`,cat:`trend`,overlay:!0,inputs:[{id:`mode`,name:Q(`怎麼算吞噬`,`怎么算吞噬`,`Rule`),type:`select`,def:`body`,options:[{v:`body`,n:Q(`實體蓋過前一根的實體`,`实体盖过前一根的实体`,`Body engulfs prior body`)},{v:`whole`,n:Q(`實體蓋過前一根整根（含影線）`,`实体盖过前一根整根（含影线）`,`Body engulfs prior full range`)}]},{id:`minBody`,name:Q(`吞噬那根的實體至少是平均的幾倍（0＝不篩）`,`吞噬那根的实体至少是平均的几倍（0＝不筛）`,`Min body vs 20-bar average (0 = off)`),type:`float`,def:1,min:0,max:10,step:.1},en(`bull`,Q(`標多頭吞噬`,`标多头吞噬`,`Mark bullish`),!0),en(`bear`,Q(`標空頭吞噬`,`标空头吞噬`,`Mark bearish`),!0),nn(`bullText`,Q(`多頭吞噬寫什麼`,`多头吞噬写什么`,`Bullish label`),`紅吞`),nn(`bearText`,Q(`空頭吞噬寫什麼`,`空头吞噬写什么`,`Bearish label`),`黑吞`)],plots:[tn(`bu`,Q(`多頭吞噬`,`多头吞噬`,`Bullish engulfing`),`line`,`#F23645`,1,{carrier:!0}),tn(`be`,Q(`空頭吞噬`,`空头吞噬`,`Bearish engulfing`),`line`,`#089981`,1,{carrier:!0})],calc(e,t){let n=e.length,r=Array(n).fill(NaN),i=Array(n).fill(NaN),a=an(e,String(t.mode),+t.minBody);for(let t=1;t<n;t++)a[t]>0?r[t]=e[t].low:a[t]<0&&(i[t]=e[t].high);return{bu:r,be:i}},shapes(e,t){let n={lines:[],labels:[]},r=String(t.bullText??`紅吞`),i=String(t.bearText??`黑吞`),a=an(e,String(t.mode),+t.minBody);for(let o=1;o<e.length;o++){let s=a[o],c=`▲\n${r}`,l=`${i}\n▼`;s>0&&t.bull&&n.labels.push({plot:`bu`,i:o,p:e[o].low,text:[c,c,c],pos:`below`}),s<0&&t.bear&&n.labels.push({plot:`be`,i:o,p:e[o].high,text:[l,l,l],pos:`above`})}return n}},{id:`ox_structure`,name:Q(`OX 結構（有效回檔）`,`OX 结构（有效回调）`,`OX Structure (Valid Pullback)`),short:`OX結構`,cat:`trend`,overlay:!0,inputs:[en(`labels`,Q(`顯示文字（頂、底、平衡、轉向）`,`显示文字（顶、底、平衡、转向）`,`Show labels`),!1),en(`tent`,Q(`畫到最新還沒確認的那段`,`画到最新还没确认的那段`,`Draw the unconfirmed last leg`),!0)],plots:[tn(`st`,Q(`結構線`,`结构线`,`Structure`),`line`,`#E57373`,2,{carrier:!0}),tn(`lvl`,Q(`頂／底的橫線`,`顶／底的横线`,`Swing levels`),`line`,`#9598a1`,1,{carrier:!0,hidden:!0}),tn(`bal`,Q(`平衡（破最後一個底／頂）`,`平衡（破最后一个底／顶）`,`Balance`),`line`,`#f57c00`,1,{carrier:!0,hidden:!0}),tn(`turn`,Q(`轉向確認`,`转向确认`,`Turn confirmed`),`line`,`#9c27b0`,1,{carrier:!0,hidden:!0}),tn(`key`,Q(`關鍵位（破了就平衡）`,`关键位（破了就平衡）`,`Key level`),`step`,`#f57c00`,1,{hidden:!0})],calc(e,t){let n=e.length,r=Array(n).fill(NaN),{ev:i,key:a}=Yt(e),o=Qt(i,!!t.tent,e);for(let e=0;e+1<o.length;e++){let t=o[e],n=o[e+1];for(let e=t.i;e<=n.i;e++)r[e]=n.i===t.i?n.p:t.p+(n.p-t.p)*(e-t.i)/(n.i-t.i)}return{st:r,key:a}},shapes(e,t){let n=e.length,r={lines:[],labels:[]},{ev:i}=Yt(e);if(!i.length)return r;let a=Qt(i,!!t.tent,e),o=new Set(a);for(let e=0;e+1<a.length;e++){let t=a[e],n=a[e+1];r.lines.push({plot:`st`,i1:t.i,p1:t.p,i2:n.i,p2:n.p,style:n.tent?`dashed`:`solid`})}let s=a[a.length-1],c={};for(let e of i)(e.k===`B`||e.k===`T`)&&e.top!=null&&(c[e.top]=e.i);for(let e of i)e.k===`P`&&e.frm!=null&&c[e.frm]==null&&(c[e.frm]=e.i);for(let e of i){let i=e.d>0;if(e.k===`H`)r.lines.push({plot:`lvl`,i1:e.i,p1:e.p,i2:c[e.i]??n-1,p2:e.p,style:`dashed`}),t.labels&&o.has(e)&&r.labels.push({plot:`st`,i:e.i,p:e.p,text:i?Q(`頂`,`顶`,`H`):Q(`底`,`底`,`L`),pos:i?`above`:`below`});else if(e.k===`L`){if(e.tent&&!t.tent)continue;t.labels&&o.has(e)&&r.labels.push({plot:`st`,i:e.i,p:e.p,text:e.tent?i?Q(`回檔中`,`回调中`,`pullback`):Q(`反彈中`,`反弹中`,`bounce`):i?Q(`底`,`底`,`L`):Q(`頂`,`顶`,`H`),pos:i?`below`:`above`})}else e.k===`S`?t.labels&&o.has(e)&&r.labels.push({plot:`st`,i:e.i,p:e.p,text:Q(`起點`,`起点`,`Start`),pos:i?`below`:`above`}):e.k===`P`?(r.lines.push({plot:`bal`,i1:e.frm??e.i,p1:e.p,i2:e.i,p2:e.p,style:`dashed`}),t.labels&&r.labels.push({plot:`bal`,i:e.i,p:e.p,text:Q(`平衡`,`平衡`,`Balance`),pos:i?`below`:`above`,pri:2})):e.k===`T`?(r.lines.push({plot:`turn`,i1:e.frm??e.i,p1:e.p,i2:e.i,p2:e.p,style:`dashed`}),t.labels&&r.labels.push({plot:`turn`,i:e.i,p:e.p,text:i?Q(`轉空`,`转空`,`Turn ↓`):Q(`轉多`,`转多`,`Turn ↑`),pos:i?`below`:`above`,pri:3})):e.k===`M`&&t.tent&&s&&r.lines.push({plot:`st`,i1:s.i,p1:s.p,i2:e.i,p2:e.p,style:`dashed`})}return r}}],sn=e({VPVR:()=>un}),cn={rows:24,va:70,width:30,side:`right`,up:`rgba(33,150,243,0.28)`,down:`rgba(251,192,45,0.28)`,vaUp:`rgba(33,150,243,0.62)`,vaDown:`rgba(251,192,45,0.62)`,poc:`#F23645`,showPoc:!0},ln=class{series=null;chart=null;req=null;bars=[];hidden=!1;inp=cn;attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate}detached(){this.series=null,this.chart=null}update(e,t,n,r,i){this.bars=t,this.hidden=r,this.inp={...cn,...i?.inputs||{}},this.req?.()}updateAllViews(){}paneViews(){return[{zOrder:()=>`bottom`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>this.draw(e,t.width))})}]}draw(e,t){let n=this.chart,r=this.bars;if(this.hidden||!this.series||!n||!r.length)return;let i=this.series;try{let e=n.panes()[0]?.getSeries().find(e=>e!==this.series);e&&(i=e)}catch{}let a=n.timeScale().getVisibleLogicalRange();if(!a)return;let o=Math.max(0,Math.ceil(a.from)),s=Math.min(r.length-1,Math.floor(a.to));if(s<o)return;let c=1/0,l=-1/0;for(let e=o;e<=s;e++){let t=r[e];t.low<c&&(c=t.low),t.high>l&&(l=t.high)}if(!(l>c))return;let u=Math.max(4,Math.min(200,Math.round(this.inp.rows)||24)),d=(l-c)/u,f=new Float64Array(u),p=new Float64Array(u);for(let e=o;e<=s;e++){let t=r[e];if(!(t.volume>0))continue;let n=Math.max(0,Math.min(u-1,Math.floor((t.low-c)/d))),i=Math.max(0,Math.min(u-1,Math.floor((t.high-c)/d))),a=t.volume/(i-n+1),o=t.close>=t.open?f:p;for(let e=n;e<=i;e++)o[e]+=a}let m=Array.from(f,(e,t)=>e+p[t]),h=Math.max(...m);if(!(h>0))return;let g=m.indexOf(h),_=m.reduce((e,t)=>e+t,0),v=m[g],y=g,b=g,x=_*Math.max(0,Math.min(100,this.inp.va))/100;for(;v<x&&(y>0||b<u-1);)(b<u-1?m[b+1]:-1)>=(y>0?m[y-1]:-1)?(b++,v+=m[b]):(y--,v+=m[y]);let S=n.timeScale().width()||t,C=S*Math.max(5,Math.min(100,this.inp.width))/100,w=this.inp.side!==`left`;for(let t=0;t<u;t++){let n=i.priceToCoordinate(c+d*(t+1)),r=i.priceToCoordinate(c+d*t);if(n==null||r==null)continue;let a=Math.max(1,r-n-1),o=t>=y&&t<=b,s=f[t]/h*C,l=p[t]/h*C;w?(e.fillStyle=o?this.inp.vaUp:this.inp.up,e.fillRect(S-s-l,n,s,a),e.fillStyle=o?this.inp.vaDown:this.inp.down,e.fillRect(S-l,n,l,a)):(e.fillStyle=o?this.inp.vaUp:this.inp.up,e.fillRect(0,n,s,a),e.fillStyle=o?this.inp.vaDown:this.inp.down,e.fillRect(s,n,l,a))}if(this.inp.showPoc){let t=i.priceToCoordinate(c+d*(g+.5));t!=null&&(e.strokeStyle=this.inp.poc,e.lineWidth=1,e.beginPath(),e.moveTo(0,Math.round(t)+.5),e.lineTo(S,Math.round(t)+.5),e.stroke())}}},un=[{id:`vpvr`,name:[`可見範圍成交量分佈圖`,`可见范围成交量分布图`,`Visible Range Volume Profile`],short:`VPVR`,cat:`volume`,overlay:!0,inputs:[{id:`rows`,name:[`列數`,`行数`,`Row size`],type:`int`,def:24,min:4,max:200},{id:`va`,name:[`價值區成交量 %`,`价值区成交量 %`,`Value area volume %`],type:`int`,def:70,min:0,max:100},{id:`width`,name:[`寬度（佔圖表 %）`,`宽度（占图表 %）`,`Width (% of chart)`],type:`int`,def:30,min:5,max:100},{id:`side`,name:[`位置`,`位置`,`Placement`],type:`select`,def:`right`,options:[{v:`right`,n:[`右邊`,`右边`,`Right`]},{v:`left`,n:[`左邊`,`左边`,`Left`]}]},{id:`showPoc`,name:[`顯示 POC`,`显示 POC`,`Show POC`],type:`bool`,def:!0},{id:`up`,name:[`上漲量`,`上涨量`,`Up volume`],type:`color`,def:cn.up,group:`style`},{id:`down`,name:[`下跌量`,`下跌量`,`Down volume`],type:`color`,def:cn.down,group:`style`},{id:`vaUp`,name:[`價值區上漲量`,`价值区上涨量`,`Value area up`],type:`color`,def:cn.vaUp,group:`style`},{id:`vaDown`,name:[`價值區下跌量`,`价值区下跌量`,`Value area down`],type:`color`,def:cn.vaDown,group:`style`},{id:`poc`,name:[`POC 顏色`,`POC 颜色`,`POC color`],type:`color`,def:cn.poc,group:`style`}],plots:[{id:`vp`,name:[`VPVR`,`VPVR`,`VPVR`],type:`line`,color:`#2962FF`,carrier:!0}],calc:e=>({vp:Array(e.length).fill(NaN)}),prim:()=>new ln}];function dn(e,t){if(!Number.isFinite(t))return null;let n=Math.floor(t),r=t-n,i=e.logicalToCoordinate(n);if(i==null||!r)return i;let a=e.logicalToCoordinate(n+1);return a==null?i:i+(a-i)*r}var fn=`-apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif`,pn={auto:12,tiny:9,small:11,normal:13,large:17,huge:24},mn={auto:8,tiny:7,small:10,normal:14,large:20,huge:30};function $(e){if(!e)return null;if(e.length===9&&e[0]===`#`){let t=parseInt(e.slice(7,9),16);return t===0?null:t===255?e.slice(0,7):`rgba(${parseInt(e.slice(1,3),16)},${parseInt(e.slice(3,5),16)},${parseInt(e.slice(5,7),16)},${(t/255).toFixed(3)})`}return e}var hn=(e,t)=>e===`dashed`?[t*4,t*3]:e===`dotted`?[t,t*2]:[],gn=class{series=null;chart=null;req=null;p=null;bars=[];hidden=!1;def=null;attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate}detached(){this.series=null,this.chart=null}update(e,t,n,r,i,a){this.p=e||null,this.bars=t,this.hidden=r,this.def=a,this.req?.()}paneViews(){return[{zOrder:()=>`bottom`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>this.draw(e,t.width,t.height,!1))})},{zOrder:()=>`top`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>this.draw(e,t.width,t.height,!0))})}]}autoscaleInfo(e,t){let n=this.p;if(!n||this.hidden||this.def?.overlay)return null;let r=1/0,i=-1/0,a=e=>{e===e&&isFinite(e)&&(e<r&&(r=e),e>i&&(i=e))};for(let e of n.res.hlines)a(e.price);let o=Math.max(0,Math.floor(e)),s=Math.min(this.bars.length-1,Math.ceil(t));for(let e=o;e<=s;e++){let t=n.idx[e];if(!(t<0)){for(let e of n.res.candles)a(e.h[t]),a(e.l[t]);n.res.shapes.forEach((e,r)=>{n.meta?.shapes[r]?.location===`absolute`&&a(e.v[t])})}}return r===1/0?null:{priceRange:{minValue:r,maxValue:i}}}draw(e,t,n,r){let i=this.p,a=this.series,o=this.chart;if(!i||!a||!o||this.hidden)return;let s=o.timeScale(),c=s.getVisibleLogicalRange();if(!c)return;let l=this.bars,u=l.length,d=s.options().barSpacing||6,f=e=>dn(s,e),p=e=>e===e?a.priceToCoordinate(e):null,m=Math.max(0,Math.floor(c.from)-2),h=Math.min(u-1,Math.ceil(c.to)+2),g=i.res,_=i.meta,v=e=>i.idx[e],y=i.delta,b=!!this.def?.overlay,x=u>1?l[u-1].time-l[u-2].time:6e4,S=e=>{if(!u)return NaN;if(e>=l[u-1].time)return u-1+(e-l[u-1].time)/x;if(e<=l[0].time)return(e-l[0].time)/x;let t=0,n=u-1;for(;n-t>1;){let r=t+n>>1;l[r].time<=e?t=r:n=r}return t+(e-l[t].time)/Math.max(1,l[n].time-l[t].time)},C=(e,t)=>f(t===`bt`?S(e):e+y);if(e.save(),r){g.hlines.forEach((n,r)=>{let i=_?.hlines[r];if(!i||i.price!==null||!(i.display&1))return;let a=p(n.price),o=$(n.color);a!=null&&o&&(e.strokeStyle=o,e.lineWidth=n.width,e.setLineDash(hn(n.style,1)),e.beginPath(),e.moveTo(0,a),e.lineTo(t,a),e.stroke(),e.setLineDash([]))}),b&&this.drawBarColors(e,m,h,f,p,v,d),this.drawCandles(e,m,h,f,p,v,d);for(let n of g.drawings)n.kind===`line`?this.drawLine(e,n,C,p,t):n.kind===`polyline`?this.drawPolyline(e,n,C,p):n.kind===`box`&&this.drawBox(e,n,C,p,t,!0);this.drawShapes(e,n,m,h,f,p,v,b);for(let t of g.drawings)t.kind===`label`&&this.drawLabel(e,t,C,p,y,b);g.strategy&&this.drawOrders(e,m,h,f,p,y);for(let r of g.drawings)r.kind===`table`&&this.drawTable(e,r,t,n)}else{this.drawBg(e,n,m,h,f,v,d),this.drawFills(e,m,h,f,p,v);for(let n of g.drawings)n.kind===`linefill`?this.drawLinefill(e,n,C,p,t):n.kind===`box`&&this.drawBox(e,n,C,p,t,!1)}e.restore()}drawBg(e,t,n,r,i,a,o){for(let s of this.p.res.bgs)for(let c=n;c<=r;c++){let n=a(c);if(n<0)continue;let r=$(s[n]);if(!r)continue;let l=i(c);l!=null&&(e.fillStyle=r,e.fillRect(Math.round(l-o/2),0,Math.ceil(o)+1,t))}}valOf(e,t){let n=this.p.res;return e?e.hk===`plot`?n.plots[e.k]?.v[t]??NaN:e.hk===`hline`?n.hlines[e.k]?.price??NaN:NaN:NaN}drawFills(e,t,n,r,i,a){let o=this.p.res,s=this.p.meta;o.fills.forEach((o,c)=>{if(!o.a||!o.b||s&&!(s.fills[c]?.display&1))return;let l=o.a.hk===`hline`&&o.b.hk===`hline`,u=null;for(let s=t;s<=n;s++){let t=a(s);if(t<0){u=null;continue}let n=r(s),c=i(this.valOf(o.a,t)),l=i(this.valOf(o.b,t));if(n==null||c==null||l==null)u=null;else{if(u){let r=null;if(o.g){let n=i(o.g.tv[t]),a=i(o.g.bv[t]),s=$(o.g.tc[t]),c=$(o.g.bc[t]);if(n!=null&&a!=null&&(s||c)&&n!==a){let t=e.createLinearGradient(0,n,0,a);t.addColorStop(0,s||`rgba(0,0,0,0)`),t.addColorStop(1,c||`rgba(0,0,0,0)`),r=t}}else r=$(o.c?o.c[t]:null);r&&(e.fillStyle=r,e.beginPath(),e.moveTo(u.x,u.ya),e.lineTo(n,c),e.lineTo(n,l),e.lineTo(u.x,u.yb),e.closePath(),e.fill())}u={x:n,ya:c,yb:l}}}if(l&&o.c){let t=a(n)>=0?a(n):0,r=i(this.valOf(o.a,t)),s=i(this.valOf(o.b,t)),c=$(o.c[t]??o.c.find(e=>e)??null);if(r!=null&&s!=null&&c){e.fillStyle=c;let t=e.canvas.width;e.fillRect(0,Math.min(r,s),t,Math.abs(s-r))}}})}drawBarColors(e,t,n,r,i,a,o){let s=this.p.res;if(!s.barcolors.length)return;let c=Math.max(1,Math.floor(o*.7));for(let o=t;o<=n;o++){let t=a(o);if(t<0)continue;let n=null;for(let e of s.barcolors)e[t]&&(n=e[t]);let l=$(n);if(!l)continue;let u=this.bars[o],d=r(o),f=i(u.open),p=i(u.close),m=i(u.high),h=i(u.low);d!=null&&f!=null&&p!=null&&m!=null&&h!=null&&(e.fillStyle=l,e.strokeStyle=l,e.lineWidth=1,e.beginPath(),e.moveTo(Math.round(d)+.5,m),e.lineTo(Math.round(d)+.5,h),e.stroke(),e.fillRect(Math.round(d-c/2),Math.min(f,p),c,Math.max(1,Math.abs(p-f))))}}drawCandles(e,t,n,r,i,a,o){let s=this.p.res,c=this.p.meta,l=Math.max(1,Math.floor(o*.7));s.candles.forEach((o,s)=>{if(c&&!(c.candles[s]?.display&1))return;let u=c?.candles[s]?.kind===`bar`;for(let s=t;s<=n;s++){let t=a(s);if(t<0)continue;let n=r(s),c=i(o.o[t]),d=i(o.h[t]),f=i(o.l[t]),p=i(o.c[t]);if(n==null||c==null||d==null||f==null||p==null)continue;let m=$(o.col[t]);if(!m)continue;let h=Math.round(n)+.5;if(e.lineWidth=1,e.strokeStyle=u?m:$(o.wick[t])||m,e.beginPath(),e.moveTo(h,d),e.lineTo(h,f),e.stroke(),u)e.beginPath(),e.moveTo(h-l/2,c),e.lineTo(h,c),e.moveTo(h,p),e.lineTo(h+l/2,p),e.stroke();else{e.fillStyle=m;let r=Math.min(c,p),i=Math.max(1,Math.abs(p-c));e.fillRect(Math.round(n-l/2),r,l,i);let a=$(o.border[t]);a&&a!==m&&(e.strokeStyle=a,e.strokeRect(Math.round(n-l/2)+.5,r+.5,l-1,i-1))}}})}shape(e,t,n,r,i,a,o){let s=i/2;switch(e.fillStyle=a,e.strokeStyle=a,e.lineWidth=Math.max(1,i/7),e.beginPath(),t){case`triangleup`:e.moveTo(n,r-s),e.lineTo(n+s,r+s*.8),e.lineTo(n-s,r+s*.8),e.closePath(),e.fill();break;case`triangledown`:e.moveTo(n,r+s),e.lineTo(n+s,r-s*.8),e.lineTo(n-s,r-s*.8),e.closePath(),e.fill();break;case`circle`:e.arc(n,r,s*.8,0,Math.PI*2),e.fill();break;case`square`:e.fillRect(n-s*.8,r-s*.8,s*1.6,s*1.6);break;case`diamond`:e.moveTo(n,r-s),e.lineTo(n+s,r),e.lineTo(n,r+s),e.lineTo(n-s,r),e.closePath(),e.fill();break;case`cross`:e.moveTo(n-s,r),e.lineTo(n+s,r),e.moveTo(n,r-s),e.lineTo(n,r+s),e.stroke();break;case`xcross`:e.moveTo(n-s*.8,r-s*.8),e.lineTo(n+s*.8,r+s*.8),e.moveTo(n+s*.8,r-s*.8),e.lineTo(n-s*.8,r+s*.8),e.stroke();break;case`flag`:e.moveTo(n-s*.6,r+s),e.lineTo(n-s*.6,r-s),e.lineTo(n+s,r-s*.5),e.lineTo(n-s*.6,r),e.stroke(),e.fill();break;case`arrowup`:case`arrowdown`:{let i=t===`arrowup`?-1:1;e.moveTo(n,r+i*s),e.lineTo(n+s*.7,r),e.lineTo(n+s*.25,r),e.lineTo(n+s*.25,r-i*s),e.lineTo(n-s*.25,r-i*s),e.lineTo(n-s*.25,r),e.lineTo(n-s*.7,r),e.closePath(),e.fill();break}default:e.arc(n,r,s*.6,0,Math.PI*2),e.fill()}}text(e,t,n,r,i,a,o,s){let c=String(t).split(`
`);e.font=`${i}px ${fn}`,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`;let l=i*1.25,u=c.length*l,d=s===`top`?r+l/2:s===`bottom`?r-u+l/2:r-u/2+l/2;for(let t of c)e.fillText(t,n,d),d+=l}drawShapes(e,t,n,r,i,a,o,s){let c=this.p.res,l=this.p.meta;l&&c.shapes.forEach((c,u)=>{let d=l.shapes[u];if(!d||!(d.display&1))return;let f=mn[d.size]??8,p=0;if(d.kind===`arrow`)for(let e=n;e<=r;e++){let t=o(e);if(t>=0){let e=Math.abs(c.v[t]);e===e&&e>p&&(p=e)}}for(let l=n;l<=r;l++){let n=o(l-d.offset);if(l-d.offset<0||n===void 0||n<0)continue;let r=c.v[n];if(r!==r||d.kind===`arrow`&&r===0)continue;let u=i(l);if(u==null)continue;let m=this.bars[l],h=$(c.c?c.c[n]:d.color)||(d.kind===`arrow`?$(r>0?d.colorup:d.colordown):null);if(!h)continue;let g=d.location;d.kind===`arrow`&&(g=r>0?`belowbar`:`abovebar`),s||g!==`abovebar`&&g!==`belowbar`||(g=g===`abovebar`?`top`:`bottom`);let _,v;switch(g){case`abovebar`:_=a(m.high),v=-1;break;case`belowbar`:_=a(m.low),v=1;break;case`top`:_=0,v=1;break;case`bottom`:_=t,v=-1;break;default:_=a(r),v=-1}if(_==null)continue;let y=$(c.tc?c.tc[n]:d.textcolor)||h;if(d.kind===`arrow`){let t=5+(p?Math.abs(r)/p:1)*35,n=_+v*4,i=n+v*t;e.strokeStyle=h,e.fillStyle=h,e.lineWidth=2,e.beginPath(),e.moveTo(u,i),e.lineTo(u,n+v*5),e.stroke(),e.beginPath(),e.moveTo(u,n),e.lineTo(u+4,n+v*7),e.lineTo(u-4,n+v*7),e.closePath(),e.fill();continue}if(d.kind===`shape`&&(d.style===`labelup`||d.style===`labeldown`)){let t=d.style===`labelup`,n=g===`abovebar`||g===`belowbar`?_+v*4:_;this.bubble(e,d.text,u,n,t?`label_up`:`label_down`,h,y,pn[d.size===`auto`?`small`:d.size]??11);continue}let b=g===`absolute`?_:_+v*(f/2+4);d.kind===`char`?(e.font=`${f+2}px ${fn}`,e.fillStyle=h,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(d.char,u,b)):this.shape(e,d.style,u,b,f,h,v<0),d.text&&this.text(e,d.text,u,b+v*(f/2+3),pn[d.size===`auto`?`small`:d.size]??11,y,`center`,v<0?`bottom`:`top`)}})}bubble(e,t,n,r,i,a,o,s){let c=String(t||``).split(`
`);e.font=`${s}px ${fn}`;let l=Math.max(...c.map(t=>e.measureText(t).width),t?0:4),u=s*1.25,d=l+12,f=c.length*u+6*1.2,p=n-d/2,m=r-f-6;i===`label_up`?m=r+6:i===`label_left`?(p=n+6,m=r-f/2):i===`label_right`?(p=n-d-6,m=r-f/2):i===`label_center`?m=r-f/2:i===`label_lower_left`?(p=n+3,m=r-f-3):i===`label_lower_right`?(p=n-d-3,m=r-f-3):i===`label_upper_left`?(p=n+3,m=r+3):i===`label_upper_right`&&(p=n-d-3,m=r+3),e.fillStyle=a,e.beginPath(),e.moveTo(p+3,m),e.lineTo(p+d-3,m),e.quadraticCurveTo(p+d,m,p+d,m+3),e.lineTo(p+d,m+f-3),e.quadraticCurveTo(p+d,m+f,p+d-3,m+f),e.lineTo(p+3,m+f),e.quadraticCurveTo(p,m+f,p,m+f-3),e.lineTo(p,m+3),e.quadraticCurveTo(p,m,p+3,m),e.fill(),e.beginPath(),i===`label_down`?(e.moveTo(n-6,m+f),e.lineTo(n,r),e.lineTo(n+6,m+f)):i===`label_up`?(e.moveTo(n-6,m),e.lineTo(n,r),e.lineTo(n+6,m)):i===`label_left`?(e.moveTo(p,r-6),e.lineTo(n,r),e.lineTo(p,r+6)):i===`label_right`&&(e.moveTo(p+d,r-6),e.lineTo(n,r),e.lineTo(p+d,r+6)),e.fill(),t&&this.text(e,t,p+d/2,m+f/2,s,o,`center`,`middle`)}drawLabel(e,t,n,r,i,a){let o=n(t.x,t.xloc);if(o==null)return;let s,c=t.xloc===`bt`?-1:Math.round(t.x+i),l=c>=0?this.bars[c]:void 0;if(s=t.yloc===`abovebar`&&l&&a?(r(l.high)??0)-4:t.yloc===`belowbar`&&l&&a?(r(l.low)??0)+4:r(t.y),s==null)return;let u=pn[t.size]??12,d=$(t.color),f=$(t.textcolor)||`#ffffff`,p=t.yloc===`abovebar`&&t.style===`label_down`?`label_down`:t.yloc===`belowbar`&&t.style===`label_down`?`label_up`:t.style;if(p.startsWith(`label_`)){d?this.bubble(e,t.text,o,s,p,d,f,u):t.text&&this.text(e,t.text,o,s,u,f,`center`,`middle`);return}if(p===`none`||p===`text_outline`){if(p===`text_outline`&&d){e.font=`${u}px ${fn}`,e.strokeStyle=d,e.lineWidth=3,e.lineJoin=`round`,e.textAlign=`center`,e.textBaseline=`middle`;for(let[n,r]of String(t.text).split(`
`).entries())e.strokeText(r,o,s+n*u*1.25)}t.text&&this.text(e,t.text,o,s,u,$(t.textcolor)||d||`#000`,`center`,`middle`);return}let m=mn[t.size]??10;d&&this.shape(e,p,o,s,m,d,!0);let h=t.yloc===`belowbar`||p===`triangleup`||p===`arrowup`;t.text&&this.text(e,t.text,o,s+(h?1:-1)*(m/2+3),u,f===`#ffffff`&&d?d:f,`center`,h?`top`:`bottom`)}drawLine(e,t,n,r,i){let a=n(t.x1,t.xloc),o=n(t.x2,t.xloc),s=r(t.y1),c=r(t.y2),l=$(t.color);if(a==null||o==null||s==null||c==null||!l)return;let u=t.extend;if(u!==`none`&&a!==o){let e=(c-s)/(o-a),t=Math.min(a,o)===a;(u===`left`||u===`both`)&&(t?(s+=e*(-i-a),a=-i):(c+=e*(-i-o),o=-i)),(u===`right`||u===`both`)&&(t?(c+=e*(2*i-o),o=2*i):(s+=e*(2*i-a),a=2*i))}else u!==`none`&&a===o&&(s=-1e4,c=1e4);e.strokeStyle=l,e.lineWidth=t.width||1,e.setLineDash(hn(t.style,t.width||1)),e.beginPath(),e.moveTo(a,s),e.lineTo(o,c),e.stroke(),e.setLineDash([]);let d=(n,r,i,a)=>{let o=Math.atan2(a-r,i-n),s=6+(t.width||1)*2;e.fillStyle=l,e.beginPath(),e.moveTo(i,a),e.lineTo(i-s*Math.cos(o-.45),a-s*Math.sin(o-.45)),e.lineTo(i-s*Math.cos(o+.45),a-s*Math.sin(o+.45)),e.closePath(),e.fill()};(t.style===`arrow_right`||t.style===`arrow_both`)&&d(a,s,o,c),(t.style===`arrow_left`||t.style===`arrow_both`)&&d(o,c,a,s)}drawPolyline(e,t,n,r){let i=t.points.map(e=>[n(e.x,t.xloc),r(e.y)]).filter(e=>e[0]!=null&&e[1]!=null);if(i.length<2)return;if(e.beginPath(),e.moveTo(i[0][0],i[0][1]),t.curved){for(let t=1;t<i.length-1;t++){let n=(i[t][0]+i[t+1][0])/2,r=(i[t][1]+i[t+1][1])/2;e.quadraticCurveTo(i[t][0],i[t][1],n,r)}e.lineTo(i[i.length-1][0],i[i.length-1][1])}else for(let t=1;t<i.length;t++)e.lineTo(i[t][0],i[t][1]);t.closed&&e.closePath();let a=$(t.fill_color);a&&(e.fillStyle=a,e.fill());let o=$(t.line_color);o&&(e.strokeStyle=o,e.lineWidth=t.line_width||1,e.setLineDash(hn(t.line_style,t.line_width||1)),e.stroke(),e.setLineDash([]))}drawLinefill(e,t,n,r,i){let a=t.line1,o=t.line2,s=$(t.color);if(!a||!o||a.del||o.del||!s)return;let c=e=>{let t=n(e.x1,e.xloc),a=n(e.x2,e.xloc),o=r(e.y1),s=r(e.y2);if(t==null||a==null||o==null||s==null)return null;t>a&&([t,a,o,s]=[a,t,s,o]);let c=a===t?0:(s-o)/(a-t);return(e.extend===`right`||e.extend===`both`)&&(s+=c*(i-a),a=i),(e.extend===`left`||e.extend===`both`)&&(o+=c*(0-t),t=0),[t,o,a,s]},l=c(a),u=c(o);l&&u&&(e.fillStyle=s,e.beginPath(),e.moveTo(l[0],l[1]),e.lineTo(l[2],l[3]),e.lineTo(u[2],u[3]),e.lineTo(u[0],u[1]),e.closePath(),e.fill())}drawBox(e,t,n,r,i,a){let o=n(t.left,t.xloc),s=n(t.right,t.xloc),c=r(t.top),l=r(t.bottom);if(o==null||s==null||c==null||l==null)return;(t.extend===`left`||t.extend===`both`)&&(o=Math.min(o,s,0)),(t.extend===`right`||t.extend===`both`)&&(s=Math.max(o,s,i));let u=Math.min(o,s),d=Math.min(c,l),f=Math.abs(s-o),p=Math.abs(l-c);if(!a){let n=$(t.bgcolor);n&&(e.fillStyle=n,e.fillRect(u,d,f,p));return}let m=$(t.border_color);if(m&&t.border_width>0&&(e.strokeStyle=m,e.lineWidth=t.border_width,e.setLineDash(hn(t.border_style,t.border_width)),e.strokeRect(u,d,f,p),e.setLineDash([])),t.text){let n=t.text_size===`auto`?Math.max(8,Math.min(14,p/3)):pn[t.text_size]??12,r=$(t.text_color)||`#000`,i=t.text_halign===`left`?`left`:t.text_halign===`right`?`right`:`center`,a=i===`left`?u+4:i===`right`?u+f-4:u+f/2,o=t.text_valign===`top`?d+3:t.text_valign===`bottom`?d+p-3:d+p/2;e.save(),e.beginPath(),e.rect(u,d,f,p),e.clip(),this.text(e,t.text,a,o,n,r,i,t.text_valign===`top`?`top`:t.text_valign===`bottom`?`bottom`:`middle`),e.restore()}}drawTable(e,t,n,r){let i=t.columns,a=t.rows,o=Array(i).fill(0),s=Array(a).fill(0),c=t.cells||{},l=e=>pn[e.text_size]??12;for(let[t,u]of Object.entries(c)){let[c,d]=t.split(`,`).map(Number);if(c>=i||d>=a)continue;let f=l(u);e.font=`${f}px ${fn}`;let p=String(u.text||``).split(`
`),m=Math.max(0,...p.map(t=>e.measureText(t).width)),h=u.width>0?n*u.width/100:m+12,g=u.height>0?r*u.height/100:p.length*f*1.25+8;o[c]=Math.max(o[c],h),s[d]=Math.max(s[d],g)}let u=o.reduce((e,t)=>e+t,0),d=s.reduce((e,t)=>e+t,0);if(!u||!d)return;let f=t.frame_width||0,p=t.position||`top_right`,m=p.endsWith(`left`)?8:p.endsWith(`center`)?(n-u)/2:n-u-8,h=p.startsWith(`top`)?8:p.startsWith(`middle`)?(r-d)/2:r-d-8,g=$(t.bgcolor);g&&(e.fillStyle=g,e.fillRect(m,h,u,d));let _=h;for(let t=0;t<a;t++){let n=m;for(let r=0;r<i;r++){let i=c[r+`,`+t];if(i){let a=$(i.bgcolor);if(a&&(e.fillStyle=a,e.fillRect(n,_,o[r],s[t])),i.text){let a=i.text_halign===`left`?`left`:i.text_halign===`right`?`right`:`center`,c=a===`left`?n+6:a===`right`?n+o[r]-6:n+o[r]/2;this.text(e,i.text,c,_+s[t]/2,l(i),$(i.text_color)||`#000`,a,`middle`)}}n+=o[r]}_+=s[t]}let v=$(t.border_color);if(v&&t.border_width>0){e.strokeStyle=v,e.lineWidth=t.border_width,e.beginPath();let n=h;for(let t=1;t<a;t++)n+=s[t-1],e.moveTo(m,n),e.lineTo(m+u,n);let r=m;for(let t=1;t<i;t++)r+=o[t-1],e.moveTo(r,h),e.lineTo(r,h+d);e.stroke()}let y=$(t.frame_color);y&&f>0&&(e.strokeStyle=y,e.lineWidth=f,e.strokeRect(m,h,u,d))}drawOrders(e,t,n,r,i,a){let o=this.p.res.strategy;if(!o)return;let s=new Map;e.font=`11px ${fn}`;for(let c of o.fills){let o=c.bar+a;if(o<t||o>n)continue;let l=this.bars[o],u=r(o);if(!l||u==null)continue;let d=c.qty>0,f=o+(d?`b`:`s`),p=s.get(f)||0;s.set(f,p+1);let m=d?`#2962FF`:`#E91E63`,h=i(d?l.low:l.high);if(h==null)continue;let g=d?1:-1,_=h+g*(6+p*34);e.fillStyle=m,e.beginPath(),e.moveTo(u,_),e.lineTo(u+5,_+g*7),e.lineTo(u-5,_+g*7),e.closePath(),e.fill();let v=Math.abs(c.qty),y=(d?`+`:`-`)+(v>=100?v.toFixed(0):v>=1?+v.toFixed(3):+v.toPrecision(3)),b=(c.comment||c.id||``).slice(0,30);e.textAlign=`center`,e.textBaseline=d?`top`:`bottom`,e.fillText(b,u,_+g*9),e.fillText(y,u,_+g*21)}}},_n=[{id:`dev-snsheng-structure`,name:`Snsheng 雙極結構`,code:`//@version=5\r
// ─────────────────────────────────────────────────────────────\r
// Snsheng 雙極結構（有效回檔）\r
// 作者：Snsheng（林永盛）｜雙極交易法｜OX Trading 原創指標\r
// © Snsheng — 歡迎使用、改寫；轉貼請註明作者 Snsheng\r
//\r
// 怎麼畫（多頭寫法，空頭全部反過來）：\r
// 1. 一路追最高的那根 K；之後有一根的低點（影線）跌破「最高那根」的低點＝有效回檔，那根就是「頂」\r
// 2. 價格（影線）突破頂的那一刻，回檔裡最低的那一點才是「底」；回檔中間的小起伏不畫\r
// 3. 吞噬棒（同一根又創新高、又跌破前一根最高棒的低點）算一次有效回檔：收紅＝先下後上，收黑＝先上後下\r
// 4. 跌破最後一個底＝「平衡」，線直接換方向畫；換方向後第一次順向突破＝「轉向」確認\r
// 關鍵位：多頭是最後一個底、空頭是最後一個頂，被破就是平衡\r
// ─────────────────────────────────────────────────────────────\r
indicator("Snsheng 雙極結構", shorttitle="Snsheng 結構", overlay=true, max_bars_back=5000, max_lines_count=500, max_labels_count=500)\r
\r
showLines = input.bool(true, "結構線（頂和底直接連）")\r
showBreak = input.bool(true, "突破橫線（頂／底拉到被突破的那根）")\r
showTags = input.bool(true, "標示平衡、轉向")\r
showKey = input.bool(false, "關鍵位（被破就是平衡）")\r
showTail = input.bool(true, "最右邊還沒確認的那段（虛線）")\r
upCol = input.color(#089981, "多頭顏色")\r
dnCol = input.color(#F23645, "空頭顏色")\r
\r
// ── 方向空間：多頭照原價，空頭把價格翻成負的，同一套邏輯 ──\r
fH(int k, int d) => d > 0 ? high[bar_index - k] : -low[bar_index - k]\r
fL(int k, int d) => d > 0 ? low[bar_index - k] : -high[bar_index - k]\r
fO(int k, int d) => d > 0 ? open[bar_index - k] : -open[bar_index - k]\r
fC(int k, int d) => d > 0 ? close[bar_index - k] : -close[bar_index - k]\r
realH(int k, int d) => d > 0 ? high[bar_index - k] : low[bar_index - k]\r
realL(int k, int d) => d > 0 ? low[bar_index - k] : high[bar_index - k]\r
\r
var int dir = 0\r
var float rh = na\r
var float rl = na\r
var int s = 0\r
var int lastLow = 0\r
var int m = 0\r
var int ph = 0          // 0＝追頂、1＝回檔中\r
var int T = -1\r
var int pmin = -1\r
var bool fresh = false\r
var bool started = false\r
\r
// 結構線：記最後一個點（第幾根、價格、是不是高點 1／0）和最後一段線；用陣列存，函式裡才改得到\r
var float[] LP = array.from(-1.0, 0.0, 0.0)\r
var line[] SEG = array.new_line(1)\r
var line tail = na\r
\r
addPt(int i, float p, bool hi) =>\r
    if showLines\r
        li = int(array.get(LP, 0))\r
        lp = array.get(LP, 1)\r
        lhi = array.get(LP, 2) > 0\r
        if li < 0\r
            array.set(LP, 0, i)\r
            array.set(LP, 1, p)\r
            array.set(LP, 2, hi ? 1.0 : 0.0)\r
        else if lhi == hi\r
            // 連續兩個同方向的點：留比較極端的\r
            if hi ? p >= lp : p <= lp\r
                array.set(LP, 0, i)\r
                array.set(LP, 1, p)\r
                seg = array.get(SEG, 0)\r
                if not na(seg)\r
                    line.set_xy2(seg, i, p)\r
        else\r
            array.set(SEG, 0, line.new(li, lp, i, p, color=hi ? upCol : dnCol, width=2))\r
            array.set(LP, 0, i)\r
            array.set(LP, 1, p)\r
            array.set(LP, 2, hi ? 1.0 : 0.0)\r
\r
isHighPt(string k, int d) => k == "S" ? d < 0 : ((k == "H") == (d > 0))\r
\r
evBalance = false\r
evTurn = false\r
evBreakUp = false\r
evBreakDn = false\r
\r
if bar_index < 5\r
    rh := na(rh) ? high : math.max(rh, high)\r
    rl := na(rl) ? low : math.min(rl, low)\r
else if not started\r
    up = high > rh\r
    dn = low < rl\r
    if up and dn\r
        dir := close >= open ? 1 : -1\r
    else if up\r
        dir := 1\r
    else if dn\r
        dir := -1\r
    if dir != 0\r
        started := true\r
        i0 = bar_index\r
        s := 0\r
        for k = 1 to i0\r
            if fL(k, dir) < fL(s, dir)\r
                s := k\r
        addPt(s, realL(s, dir), isHighPt("S", dir))\r
        lastLow := s\r
        m := s\r
        for k = s to i0\r
            if fH(k, dir) >= fH(m, dir)\r
                m := k\r
        ph := 0\r
        T := -1\r
        pmin := -1\r
        fresh := false\r
else\r
    i = bar_index\r
    again = true\r
    guard = 0\r
    while again and guard < 4\r
        again := false\r
        guard += 1\r
        if ph == 0\r
            if fH(i, dir) > fH(m, dir)\r
                if fL(i, dir) < fL(m, dir) and i > m\r
                    // 吞噬棒\r
                    if fC(i, dir) >= fO(i, dir)\r
                        addPt(m, realH(m, dir), isHighPt("H", dir))\r
                        addPt(i, realL(i, dir), isHighPt("L", dir))\r
                        if showBreak\r
                            line.new(m, realH(m, dir), i, realH(m, dir), color=color.new(dir > 0 ? upCol : dnCol, 40), style=line.style_dotted)\r
                        if fresh\r
                            evTurn := true\r
                        else\r
                            evBreakUp := dir > 0\r
                            evBreakDn := dir < 0\r
                        fresh := false\r
                        lastLow := i\r
                        m := i\r
                    else\r
                        T := i\r
                        pmin := i\r
                        ph := 1\r
                        addPt(i, realH(i, dir), isHighPt("H", dir))\r
                        again := true\r
                else\r
                    m := i\r
            else if fH(i, dir) == fH(m, dir)\r
                m := i\r
            else if fL(i, dir) < fL(m, dir)\r
                T := m\r
                pmin := i\r
                ph := 1\r
                addPt(m, realH(m, dir), isHighPt("H", dir))\r
                again := true\r
        else if fH(i, dir) > fH(T, dir) and i > T\r
            deep = fL(i, dir) < fL(pmin, dir)\r
            red = fC(i, dir) >= fO(i, dir)\r
            if deep and red\r
                pmin := i\r
            addPt(pmin, realL(pmin, dir), isHighPt("L", dir))\r
            if showBreak\r
                line.new(T, realH(T, dir), i, realH(T, dir), color=color.new(dir > 0 ? upCol : dnCol, 40), style=line.style_dotted)\r
            if fresh\r
                evTurn := true\r
            else\r
                evBreakUp := dir > 0\r
                evBreakDn := dir < 0\r
            fresh := false\r
            lastLow := pmin\r
            m := i\r
            ph := 0\r
            if deep and not red\r
                T := i\r
                pmin := i\r
                ph := 1\r
                addPt(i, realH(i, dir), isHighPt("H", dir))\r
                again := true\r
        else\r
            if fL(i, dir) < fL(pmin, dir)\r
                pmin := i\r
            if fL(i, dir) < fL(lastLow, dir)\r
                // 跌破最後一個底＝平衡，線直接換方向畫\r
                if showTags\r
                    label.new(i, realL(lastLow, dir), "平衡", style=dir > 0 ? label.style_label_up : label.style_label_down, color=color.new(dir > 0 ? dnCol : upCol, 15), textcolor=color.white, size=size.small)\r
                evBalance := true\r
                dir := -dir\r
                m := i\r
                if i > T\r
                    m := T + 1\r
                    for k = T + 1 to i\r
                        if fH(k, dir) >= fH(m, dir)\r
                            m := k\r
                lastLow := T\r
                ph := 0\r
                fresh := true\r
    if evTurn and showTags\r
        label.new(i, dir > 0 ? low : high, "轉向", style=dir > 0 ? label.style_label_up : label.style_label_down, color=color.new(dir > 0 ? upCol : dnCol, 15), textcolor=color.white, size=size.small)\r
\r
keyLv = started and bar_index > 5 ? realL(lastLow, dir) : na\r
plot(keyLv, "關鍵位", color=dir > 0 ? upCol : dnCol, display=display.none)   // 數值給快訊、資料視窗用\r
// 每個平衡價各畫一條水平線（換成新的就另起一條，不畫直的、斜的連接線）\r
var line kSeg = na\r
if showKey and not na(keyLv)\r
    if na(keyLv[1]) or keyLv != keyLv[1]\r
        kSeg := line.new(bar_index, keyLv, bar_index, keyLv, color=color.new(dir > 0 ? upCol : dnCol, 30), width=1)\r
    else\r
        line.set_x2(kSeg, bar_index)\r
\r
\r
// 最右邊還沒確認的那段：虛線連到現在的極值\r
lpI = int(array.get(LP, 0))\r
if barstate.islast and showLines and showTail and lpI >= 0 and started\r
    j = ph == 0 ? m : pmin\r
    if j > lpI\r
        hi = ph == 0 ? isHighPt("H", dir) : isHighPt("L", dir)\r
        p = ph == 0 ? realH(j, dir) : realL(j, dir)\r
        line.delete(tail)\r
        if hi != (array.get(LP, 2) > 0)\r
            tail := line.new(lpI, array.get(LP, 1), j, p, color=color.new(hi ? upCol : dnCol, 30), width=2, style=line.style_dashed)\r
\r
alertcondition(evBalance, "平衡（破關鍵位）", "Snsheng 結構：破了關鍵位＝平衡，線換方向")\r
alertcondition(evTurn, "轉向確認", "Snsheng 結構：換方向後第一次順向突破＝轉向確認")\r
alertcondition(evBreakUp, "多頭延續（突破頂）", "Snsheng 結構：多頭突破頂，趨勢延續")\r
alertcondition(evBreakDn, "空頭延續（跌破底）", "Snsheng 結構：空頭跌破底，趨勢延續")\r
`,updated:0,author:`Snsheng`,license:`OX Trading 原創`,url:`https://oxtrading.app/`,desc:[`有效回檔畫頂和底、突破拉橫線，標出平衡和轉向；可設快訊`,`有效回档画顶和底、突破拉横线，标出平衡和转向；可设警报`,`Valid-pullback swing structure with balance / reversal tags and alerts`]},{id:`dev-snsheng-123`,name:`Snsheng 123 進場`,code:`//@version=5\r
// ─────────────────────────────────────────────────────────────\r
// Snsheng 123 進場\r
// 作者：Snsheng（林永盛）｜雙極交易法｜OX Trading 原創指標\r
// © Snsheng — 歡迎使用、改寫；轉貼請註明作者 Snsheng\r
//\r
// 碰到支撐壓力不馬上做，等小級別走出 123 才進：\r
// 1＝收盤破了反方向最後一次有效回檔的高點（空轉多）／低點（多轉空）——這時還不能進\r
// 2＝之後的回檔低點（不能破反轉前的底）\r
// 3＝收盤再突破 1 那段的高點，才進場；止損放 2\r
// 圖上：O＝做多進場（白底藍字）、X＝做空進場（黑底白字）、水平線＝止損（放在 2）\r
// 結構（有效回檔、看影線）跟「Snsheng 雙極結構」同一套；1 和 3 看收盤\r
// ─────────────────────────────────────────────────────────────\r
indicator("Snsheng 123 進場", shorttitle="Snsheng 123", overlay=true, max_bars_back=5000, max_lines_count=300, max_labels_count=500)\r
show1 = input.bool(true, "標出 1（反轉，還不能進）")\r
showStop = input.bool(true, "畫止損線（放在 2）")\r
stopLen = input.int(8, "止損線往右畫幾根", minval=1, maxval=50, display=display.none)\r
upCol = input.color(#2962FF, "做多（1、2）顏色")\r
dnCol = input.color(#131722, "做空（1、2）顏色")\r
oCol = input.color(#2962FF, "做多 O 的字")\r
oBg = input.color(#C4D7FF, "做多 O 的底")\r
xBg = input.color(#131722, "做空 X 的底")\r
stopCol = input.color(#787B86, "止損線")\r
showLines = false\r
showBreak = false\r
showTags = false\r
\r
// ── 方向空間：多頭照原價，空頭把價格翻成負的，同一套邏輯 ──\r
fH(int k, int d) => d > 0 ? high[bar_index - k] : -low[bar_index - k]\r
fL(int k, int d) => d > 0 ? low[bar_index - k] : -high[bar_index - k]\r
fO(int k, int d) => d > 0 ? open[bar_index - k] : -open[bar_index - k]\r
fC(int k, int d) => d > 0 ? close[bar_index - k] : -close[bar_index - k]\r
realH(int k, int d) => d > 0 ? high[bar_index - k] : low[bar_index - k]\r
realL(int k, int d) => d > 0 ? low[bar_index - k] : high[bar_index - k]\r
\r
var int dir = 0\r
var float rh = na\r
var float rl = na\r
var int s = 0\r
var int lastLow = 0\r
var int m = 0\r
var int ph = 0          // 0＝追頂、1＝回檔中\r
var int T = -1\r
var int pmin = -1\r
var bool fresh = false\r
var bool started = false\r
\r
// 結構線：記最後一個點（第幾根、價格、是不是高點 1／0）和最後一段線；用陣列存，函式裡才改得到\r
var float[] LP = array.from(-1.0, 0.0, 0.0)\r
var line[] SEG = array.new_line(1)\r
var line tail = na\r
\r
addPt(int i, float p, bool hi) =>\r
    if showLines\r
        li = int(array.get(LP, 0))\r
        lp = array.get(LP, 1)\r
        lhi = array.get(LP, 2) > 0\r
        if li < 0\r
            array.set(LP, 0, i)\r
            array.set(LP, 1, p)\r
            array.set(LP, 2, hi ? 1.0 : 0.0)\r
        else if lhi == hi\r
            // 連續兩個同方向的點：留比較極端的\r
            if hi ? p >= lp : p <= lp\r
                array.set(LP, 0, i)\r
                array.set(LP, 1, p)\r
                seg = array.get(SEG, 0)\r
                if not na(seg)\r
                    line.set_xy2(seg, i, p)\r
        else\r
            array.set(SEG, 0, line.new(li, lp, i, p, color=hi ? upCol : dnCol, width=2))\r
            array.set(LP, 0, i)\r
            array.set(LP, 1, p)\r
            array.set(LP, 2, hi ? 1.0 : 0.0)\r
\r
isHighPt(string k, int d) => k == "S" ? d < 0 : ((k == "H") == (d > 0))\r
\r
evBalance = false\r
evTurn = false\r
evBreakUp = false\r
evBreakDn = false\r
\r
if bar_index < 5\r
    rh := na(rh) ? high : math.max(rh, high)\r
    rl := na(rl) ? low : math.min(rl, low)\r
else if not started\r
    up = high > rh\r
    dn = low < rl\r
    if up and dn\r
        dir := close >= open ? 1 : -1\r
    else if up\r
        dir := 1\r
    else if dn\r
        dir := -1\r
    if dir != 0\r
        started := true\r
        i0 = bar_index\r
        s := 0\r
        for k = 1 to i0\r
            if fL(k, dir) < fL(s, dir)\r
                s := k\r
        addPt(s, realL(s, dir), isHighPt("S", dir))\r
        lastLow := s\r
        m := s\r
        for k = s to i0\r
            if fH(k, dir) >= fH(m, dir)\r
                m := k\r
        ph := 0\r
        T := -1\r
        pmin := -1\r
        fresh := false\r
else\r
    i = bar_index\r
    again = true\r
    guard = 0\r
    while again and guard < 4\r
        again := false\r
        guard += 1\r
        if ph == 0\r
            if fH(i, dir) > fH(m, dir)\r
                if fL(i, dir) < fL(m, dir) and i > m\r
                    // 吞噬棒\r
                    if fC(i, dir) >= fO(i, dir)\r
                        addPt(m, realH(m, dir), isHighPt("H", dir))\r
                        addPt(i, realL(i, dir), isHighPt("L", dir))\r
                        if showBreak\r
                            line.new(m, realH(m, dir), i, realH(m, dir), color=color.new(dir > 0 ? upCol : dnCol, 40), style=line.style_dotted)\r
                        if fresh\r
                            evTurn := true\r
                        else\r
                            evBreakUp := dir > 0\r
                            evBreakDn := dir < 0\r
                        fresh := false\r
                        lastLow := i\r
                        m := i\r
                    else\r
                        T := i\r
                        pmin := i\r
                        ph := 1\r
                        addPt(i, realH(i, dir), isHighPt("H", dir))\r
                        again := true\r
                else\r
                    m := i\r
            else if fH(i, dir) == fH(m, dir)\r
                m := i\r
            else if fL(i, dir) < fL(m, dir)\r
                T := m\r
                pmin := i\r
                ph := 1\r
                addPt(m, realH(m, dir), isHighPt("H", dir))\r
                again := true\r
        else if fH(i, dir) > fH(T, dir) and i > T\r
            deep = fL(i, dir) < fL(pmin, dir)\r
            red = fC(i, dir) >= fO(i, dir)\r
            if deep and red\r
                pmin := i\r
            addPt(pmin, realL(pmin, dir), isHighPt("L", dir))\r
            if showBreak\r
                line.new(T, realH(T, dir), i, realH(T, dir), color=color.new(dir > 0 ? upCol : dnCol, 40), style=line.style_dotted)\r
            if fresh\r
                evTurn := true\r
            else\r
                evBreakUp := dir > 0\r
                evBreakDn := dir < 0\r
            fresh := false\r
            lastLow := pmin\r
            m := i\r
            ph := 0\r
            if deep and not red\r
                T := i\r
                pmin := i\r
                ph := 1\r
                addPt(i, realH(i, dir), isHighPt("H", dir))\r
                again := true\r
        else\r
            if fL(i, dir) < fL(pmin, dir)\r
                pmin := i\r
            if fL(i, dir) < fL(lastLow, dir)\r
                // 跌破最後一個底＝平衡，線直接換方向畫\r
                if showTags\r
                    label.new(i, realL(lastLow, dir), "平衡", style=dir > 0 ? label.style_label_up : label.style_label_down, color=color.new(dir > 0 ? dnCol : upCol, 15), textcolor=color.white, size=size.small)\r
                evBalance := true\r
                dir := -dir\r
                m := i\r
                if i > T\r
                    m := T + 1\r
                    for k = T + 1 to i\r
                        if fH(k, dir) >= fH(m, dir)\r
                            m := k\r
                lastLow := T\r
                ph := 0\r
                fresh := true\r
    if evTurn and showTags\r
        label.new(i, dir > 0 ? low : high, "轉向", style=dir > 0 ? label.style_label_up : label.style_label_down, color=color.new(dir > 0 ? upCol : dnCol, 15), textcolor=color.white, size=size.small)\r
\r
keyLv = started and bar_index > 5 ? realL(lastLow, dir) : na\r
\r
// ── 123 法則 ──\r
// 做多：空頭的關鍵位＝最後一次有效反彈的高點。收盤站上它＝「1」（空轉多）→ 往上走出一段、開始回檔，回檔低點＝「2」（不能跌破反轉前的底）\r
//      → 收盤再突破「1 那段的高點」＝「3」才進場，止損放 2。做空全部反過來。\r
var float bearKey = na\r
var int bearKeyBar = 0\r
var bool bearArmed = false\r
var float bullKey = na\r
var int bullKeyBar = 0\r
var bool bullArmed = false\r
if started and bar_index > 5\r
    if dir < 0 and (na(bearKey) or keyLv != bearKey)\r
        bearKey := keyLv\r
        bearKeyBar := lastLow\r
        bearArmed := true\r
    if dir > 0 and (na(bullKey) or keyLv != bullKey)\r
        bullKey := keyLv\r
        bullKeyBar := lastLow\r
        bullArmed := true\r
\r
// 做多那一組\r
var int lp = 0\r
var float lBottom = na\r
var float lLeg = na\r
var int lLegBar = 0\r
var bool lPull = false\r
var float l2 = na\r
var int l2Bar = 0\r
// 做空那一組\r
var int sp = 0\r
var float sTop = na\r
var float sLeg = na\r
var int sLegBar = 0\r
var bool sPull = false\r
var float s2 = na\r
var int s2Bar = 0\r
\r
sig1Long = false\r
sig1Short = false\r
sigLong = false\r
sigShort = false\r
float e2 = na\r
int e2Bar = 0\r
i = bar_index\r
\r
// 做多\r
if lp == 1\r
    if low < lBottom\r
        lp := 0\r
    else if lPull and close > lLeg\r
        sigLong := true\r
        e2 := l2\r
        e2Bar := l2Bar\r
        lp := 0\r
    else if not lPull and high >= lLeg\r
        lLeg := high\r
        lLegBar := i\r
    else if i > lLegBar\r
        lPull := true\r
        if na(l2) or low < l2\r
            l2 := low\r
            l2Bar := i\r
if bearArmed and not na(bearKey) and close > bearKey\r
    bearArmed := false\r
    sig1Long := true\r
    lp := 1\r
    lBottom := low\r
    for k = bearKeyBar to i\r
        lBottom := math.min(lBottom, low[i - k])\r
    lLeg := high\r
    lLegBar := i\r
    lPull := false\r
    l2 := na\r
    sp := 0\r
\r
// 做空\r
if sp == 1\r
    if high > sTop\r
        sp := 0\r
    else if sPull and close < sLeg\r
        sigShort := true\r
        e2 := s2\r
        e2Bar := s2Bar\r
        sp := 0\r
    else if not sPull and low <= sLeg\r
        sLeg := low\r
        sLegBar := i\r
    else if i > sLegBar\r
        sPull := true\r
        if na(s2) or high > s2\r
            s2 := high\r
            s2Bar := i\r
if bullArmed and not na(bullKey) and close < bullKey\r
    bullArmed := false\r
    sig1Short := true\r
    sp := 1\r
    sTop := high\r
    for k = bullKeyBar to i\r
        sTop := math.max(sTop, high[i - k])\r
    sLeg := low\r
    sLegBar := i\r
    sPull := false\r
    s2 := na\r
    lp := 0\r
\r
if sig1Long and show1\r
    label.new(i, low, "1", style=label.style_label_up, color=color.new(upCol, 40), textcolor=color.white, size=size.tiny)\r
if sig1Short and show1\r
    label.new(i, high, "1", style=label.style_label_down, color=color.new(dnCol, 40), textcolor=color.white, size=size.tiny)\r
if sigLong\r
    label.new(e2Bar, e2, "2", style=label.style_label_up, color=color.new(upCol, 40), textcolor=color.white, size=size.tiny)\r
    label.new(i, low, "O", style=label.style_label_up, color=oBg, textcolor=oCol, size=size.normal)\r
    if showStop\r
        line.new(e2Bar, e2, i + stopLen, e2, color=stopCol, width=2)\r
if sigShort\r
    label.new(e2Bar, e2, "2", style=label.style_label_down, color=color.new(dnCol, 40), textcolor=color.white, size=size.tiny)\r
    label.new(i, high, "X", style=label.style_label_down, color=xBg, textcolor=color.white, size=size.normal)\r
    if showStop\r
        line.new(e2Bar, e2, i + stopLen, e2, color=stopCol, width=2)\r
\r
alertcondition(sigLong, "123 做多（3 收盤突破）", "Snsheng 123：收盤突破 1 那段的高點，做多，止損放 2")\r
alertcondition(sigShort, "123 做空（3 收盤跌破）", "Snsheng 123：收盤跌破 1 那段的低點，做空，止損放 2")\r
alertcondition(sig1Long, "1：空轉多（收盤站上反彈高點）", "Snsheng 123：收盤站上空頭最後一次反彈的高點＝1，還不能買，等 123")\r
alertcondition(sig1Short, "1：多轉空（收盤跌破回檔低點）", "Snsheng 123：收盤跌破多頭最後一個底＝1，還不能空，等 123")\r
`,updated:0,author:`Snsheng`,license:`OX Trading 原創`,url:`https://oxtrading.app/`,desc:[`反轉後走出 123 才進：O 做多、X 做空，止損畫在 2；可設快訊`,`反转后走出 123 才进：O 做多、X 做空，止损画在 2`,`1-2-3 entries after a reversal: O long, X short, stop at 2`]},{id:`dev-snsheng-balance`,name:`Snsheng 平衡價`,code:`//@version=5\r
// ─────────────────────────────────────────────────────────────\r
// Snsheng 平衡價\r
// 作者：Snsheng（林永盛）｜雙極交易法｜OX Trading 原創指標\r
// © Snsheng — 歡迎使用、改寫；轉貼請註明作者 Snsheng\r
//\r
// 多頭的平衡價＝最後一個底（跌破就平衡）；空頭的平衡價＝最後一個頂（站上就平衡）\r
// 平衡不等於轉向：破了先叫平衡，之後再做出更低的頂、再破低才算轉空\r
// 結構跟「Snsheng 雙極結構」同一套\r
// ─────────────────────────────────────────────────────────────\r
indicator("Snsheng 平衡價", shorttitle="Snsheng 平衡", overlay=true, max_bars_back=5000, max_lines_count=500, max_labels_count=50)\r
showTable = input.bool(true, "下方中間顯示結構和平衡價")\r
nearPct = input.float(1.0, "接近平衡價的快訊：差幾 % 以內", minval=0.1, step=0.1, display=display.none)\r
upCol = input.color(#089981, "多頭顏色")\r
dnCol = input.color(#F23645, "空頭顏色")\r
showLines = false\r
showBreak = false\r
showTags = false\r
\r
// ── 方向空間：多頭照原價，空頭把價格翻成負的，同一套邏輯 ──\r
fH(int k, int d) => d > 0 ? high[bar_index - k] : -low[bar_index - k]\r
fL(int k, int d) => d > 0 ? low[bar_index - k] : -high[bar_index - k]\r
fO(int k, int d) => d > 0 ? open[bar_index - k] : -open[bar_index - k]\r
fC(int k, int d) => d > 0 ? close[bar_index - k] : -close[bar_index - k]\r
realH(int k, int d) => d > 0 ? high[bar_index - k] : low[bar_index - k]\r
realL(int k, int d) => d > 0 ? low[bar_index - k] : high[bar_index - k]\r
\r
var int dir = 0\r
var float rh = na\r
var float rl = na\r
var int s = 0\r
var int lastLow = 0\r
var int m = 0\r
var int ph = 0          // 0＝追頂、1＝回檔中\r
var int T = -1\r
var int pmin = -1\r
var bool fresh = false\r
var bool started = false\r
\r
// 結構線：記最後一個點（第幾根、價格、是不是高點 1／0）和最後一段線；用陣列存，函式裡才改得到\r
var float[] LP = array.from(-1.0, 0.0, 0.0)\r
var line[] SEG = array.new_line(1)\r
var line tail = na\r
\r
addPt(int i, float p, bool hi) =>\r
    if showLines\r
        li = int(array.get(LP, 0))\r
        lp = array.get(LP, 1)\r
        lhi = array.get(LP, 2) > 0\r
        if li < 0\r
            array.set(LP, 0, i)\r
            array.set(LP, 1, p)\r
            array.set(LP, 2, hi ? 1.0 : 0.0)\r
        else if lhi == hi\r
            // 連續兩個同方向的點：留比較極端的\r
            if hi ? p >= lp : p <= lp\r
                array.set(LP, 0, i)\r
                array.set(LP, 1, p)\r
                seg = array.get(SEG, 0)\r
                if not na(seg)\r
                    line.set_xy2(seg, i, p)\r
        else\r
            array.set(SEG, 0, line.new(li, lp, i, p, color=hi ? upCol : dnCol, width=2))\r
            array.set(LP, 0, i)\r
            array.set(LP, 1, p)\r
            array.set(LP, 2, hi ? 1.0 : 0.0)\r
\r
isHighPt(string k, int d) => k == "S" ? d < 0 : ((k == "H") == (d > 0))\r
\r
evBalance = false\r
evTurn = false\r
evBreakUp = false\r
evBreakDn = false\r
\r
if bar_index < 5\r
    rh := na(rh) ? high : math.max(rh, high)\r
    rl := na(rl) ? low : math.min(rl, low)\r
else if not started\r
    up = high > rh\r
    dn = low < rl\r
    if up and dn\r
        dir := close >= open ? 1 : -1\r
    else if up\r
        dir := 1\r
    else if dn\r
        dir := -1\r
    if dir != 0\r
        started := true\r
        i0 = bar_index\r
        s := 0\r
        for k = 1 to i0\r
            if fL(k, dir) < fL(s, dir)\r
                s := k\r
        addPt(s, realL(s, dir), isHighPt("S", dir))\r
        lastLow := s\r
        m := s\r
        for k = s to i0\r
            if fH(k, dir) >= fH(m, dir)\r
                m := k\r
        ph := 0\r
        T := -1\r
        pmin := -1\r
        fresh := false\r
else\r
    i = bar_index\r
    again = true\r
    guard = 0\r
    while again and guard < 4\r
        again := false\r
        guard += 1\r
        if ph == 0\r
            if fH(i, dir) > fH(m, dir)\r
                if fL(i, dir) < fL(m, dir) and i > m\r
                    // 吞噬棒\r
                    if fC(i, dir) >= fO(i, dir)\r
                        addPt(m, realH(m, dir), isHighPt("H", dir))\r
                        addPt(i, realL(i, dir), isHighPt("L", dir))\r
                        if showBreak\r
                            line.new(m, realH(m, dir), i, realH(m, dir), color=color.new(dir > 0 ? upCol : dnCol, 40), style=line.style_dotted)\r
                        if fresh\r
                            evTurn := true\r
                        else\r
                            evBreakUp := dir > 0\r
                            evBreakDn := dir < 0\r
                        fresh := false\r
                        lastLow := i\r
                        m := i\r
                    else\r
                        T := i\r
                        pmin := i\r
                        ph := 1\r
                        addPt(i, realH(i, dir), isHighPt("H", dir))\r
                        again := true\r
                else\r
                    m := i\r
            else if fH(i, dir) == fH(m, dir)\r
                m := i\r
            else if fL(i, dir) < fL(m, dir)\r
                T := m\r
                pmin := i\r
                ph := 1\r
                addPt(m, realH(m, dir), isHighPt("H", dir))\r
                again := true\r
        else if fH(i, dir) > fH(T, dir) and i > T\r
            deep = fL(i, dir) < fL(pmin, dir)\r
            red = fC(i, dir) >= fO(i, dir)\r
            if deep and red\r
                pmin := i\r
            addPt(pmin, realL(pmin, dir), isHighPt("L", dir))\r
            if showBreak\r
                line.new(T, realH(T, dir), i, realH(T, dir), color=color.new(dir > 0 ? upCol : dnCol, 40), style=line.style_dotted)\r
            if fresh\r
                evTurn := true\r
            else\r
                evBreakUp := dir > 0\r
                evBreakDn := dir < 0\r
            fresh := false\r
            lastLow := pmin\r
            m := i\r
            ph := 0\r
            if deep and not red\r
                T := i\r
                pmin := i\r
                ph := 1\r
                addPt(i, realH(i, dir), isHighPt("H", dir))\r
                again := true\r
        else\r
            if fL(i, dir) < fL(pmin, dir)\r
                pmin := i\r
            if fL(i, dir) < fL(lastLow, dir)\r
                // 跌破最後一個底＝平衡，線直接換方向畫\r
                if showTags\r
                    label.new(i, realL(lastLow, dir), "平衡", style=dir > 0 ? label.style_label_up : label.style_label_down, color=color.new(dir > 0 ? dnCol : upCol, 15), textcolor=color.white, size=size.small)\r
                evBalance := true\r
                dir := -dir\r
                m := i\r
                if i > T\r
                    m := T + 1\r
                    for k = T + 1 to i\r
                        if fH(k, dir) >= fH(m, dir)\r
                            m := k\r
                lastLow := T\r
                ph := 0\r
                fresh := true\r
    if evTurn and showTags\r
        label.new(i, dir > 0 ? low : high, "轉向", style=dir > 0 ? label.style_label_up : label.style_label_down, color=color.new(dir > 0 ? upCol : dnCol, 15), textcolor=color.white, size=size.small)\r
\r
keyLv = started and bar_index > 5 ? realL(lastLow, dir) : na\r
plot(keyLv, "平衡價", color=dir > 0 ? upCol : dnCol, display=display.none)   // 數值給快訊、資料視窗用；圖上畫的是下面的水平線\r
// 每個平衡價各畫一條水平線（換成新的就另起一條，不畫直的、斜的連接線）\r
var line kSeg = na\r
if not na(keyLv)\r
    if na(keyLv[1]) or keyLv != keyLv[1]\r
        kSeg := line.new(bar_index, keyLv, bar_index, keyLv, color=color.new(dir > 0 ? upCol : dnCol, 20), width=2)\r
    else\r
        line.set_x2(kSeg, bar_index)\r
\r
\r
// ── 現在的平衡價：多頭＝最後一個底（跌破就平衡）、空頭＝最後一個頂（站上就平衡）──\r
dist = na(keyLv) ? na : (keyLv - close) / close * 100\r
var line kl = na\r
var label kb = na\r
var table tb = table.new(position.bottom_center, 1, 2, bgcolor=color.new(color.black, 20), border_width=0)\r
if barstate.islast and not na(keyLv)\r
    line.delete(kl)\r
    label.delete(kb)\r
    kl := line.new(bar_index, keyLv, bar_index + 12, keyLv, color=dir > 0 ? upCol : dnCol, width=2)\r
    txt = (dir > 0 ? "跌破 " : "站上 ") + str.tostring(keyLv, format.mintick) + " 就平衡（距離 " + str.tostring(math.abs(dist), "#.##") + "%）"\r
    kb := label.new(bar_index + 12, keyLv, txt, style=label.style_label_left, color=color.new(dir > 0 ? upCol : dnCol, 80), textcolor=dir > 0 ? upCol : dnCol, size=size.small)\r
    if showTable\r
        table.cell(tb, 0, 0, dir > 0 ? "多頭結構" : "空頭結構", text_color=color.white, bgcolor=dir > 0 ? upCol : dnCol, text_size=size.small)\r
        table.cell(tb, 0, 1, txt, text_color=color.white, text_size=size.small)\r
\r
near = not na(dist) and math.abs(dist) <= nearPct\r
alertcondition(evBalance, "破平衡價", "Snsheng 平衡價：破了平衡價，結構換方向")\r
alertcondition(near and not near[1], "接近平衡價", "Snsheng 平衡價：價格離平衡價不到設定的 %")\r
`,updated:0,author:`Snsheng`,license:`OX Trading 原創`,url:`https://oxtrading.app/`,desc:[`現在跌破／站上多少就平衡、離現價幾 %；可設破平衡、接近平衡的快訊`,`现在跌破／站上多少就平衡、离现价几 %`,`Current balance level and distance, with alerts`]},{id:`dev-sr-breakout`,name:`SR Breakout & Imbalance Pro [W.AIgo]`,code:`// This Pine Script® code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
// © win1081402\r
\r
//@version=6\r
indicator("SR Breakout & Imbalance Pro [W.AIgo]", "SR-Breakout Pro [W.AIgo]", overlay=true, max_boxes_count=150, max_lines_count=200, max_labels_count=500)\r
\r
// =============================================================================\r
// 1. INPUTS & GLOBAL CONFIGURATION\r
// =============================================================================\r
const string GRP_GEN = "🌐 Global & Crypto Rhythm Preset"\r
const string GRP_SR  = "⚡ MTF Structure Engine (S/R & One-Shot Flip)"\r
const string GRP_FLT = "🛡️ 4-Gate Breakout Quality Filters"\r
const string GRP_GAP = "🌌 Dual-Mode Imbalance Engine (FVG / Classic Gap)"\r
const string GRP_VIS = "🎨 Cyber-Neon Depth & HUD Terminal"\r
const string GRP_ALT = "🔔 Event-Driven JSON Webhooks"\r
\r
// --- Global & Rhythm Presets ---\r
string i_lang         = input.string("English", "Display Language (HUD & Tags)", options=["English", "繁體中文"], group=GRP_GEN, tooltip="Switches HUD and chart tag language. JSON webhook payloads always remain standardized ASCII English.")\r
string i_presetMode   = input.string("Auto (15m / 1H / 4H)", "Rhythm Preset Mode", options=["Auto (15m / 1H / 4H)", "Manual Override"], group=GRP_GEN, tooltip="Auto-adapts pivot lengths, decay, body break %, ATR/Vol multipliers, and FVG thresholds to crypto intraday/swing/trend timeframes.")\r
\r
// --- MTF Structure Engine ---\r
int    i_ltfLeft      = input.int(9,     "LTF Pivot Left (Manual)",         minval=2, maxval=50,   group=GRP_SR)\r
int    i_ltfRight     = input.int(3,     "LTF Pivot Right (Manual)",        minval=1, maxval=20,   group=GRP_SR)\r
bool   i_useHtf       = input.bool(true, "Enable Higher-Timeframe S/R",     group=GRP_SR)\r
bool   i_autoHtf      = input.bool(true, "Auto-Match HTF Timeframe",        group=GRP_SR, tooltip="1m→15m | 5m/15m→1H | 30m/1H→4H | 4H→1D. Disable to force manual HTF.")\r
string i_manualHtf    = input.timeframe("240", "Manual HTF Timeframe",      group=GRP_SR)\r
int    i_htfLeft      = input.int(8,     "HTF Pivot Left",                  minval=2, maxval=30,   group=GRP_SR)\r
int    i_htfRight     = input.int(2,     "HTF Pivot Right",                 minval=1, maxval=15,   group=GRP_SR)\r
float  i_zoneAtrMult  = input.float(0.20,"Zone Thickness (ATR Mult)",       minval=0.05, maxval=1.5, step=0.02, group=GRP_SR)\r
float  i_mergeAtrMult = input.float(0.55,"Cluster Merge Tolerance (ATR)",   minval=0.10, maxval=2.5, step=0.05, group=GRP_SR, tooltip="Merges overlapping same-side levels into a single [+N] nested zone.")\r
int    i_decayBars    = input.int(140,   "Zone Decay Period (Manual Bars)", minval=20, maxval=1000, group=GRP_SR)\r
int    i_maxLevels    = input.int(12,    "Max Active Zones (FIFO Cap)",     minval=4,  maxval=30,   group=GRP_SR)\r
bool   i_oneShotFlip  = input.bool(true, "One-Shot Polarity Flip & Clear",  group=GRP_SR, tooltip="Flips broken levels once on decisive break without re-signaling; destroys immediately if the flip fails.")\r
\r
// --- 4-Gate Breakout Filters ---\r
float  i_minBodyBreak = input.float(0.38,"Gate ① Min Body Break % (Manual)",minval=0.0, maxval=1.0, step=0.05, group=GRP_FLT)\r
bool   i_useAtrFilter = input.bool(true, "Gate ② ATR Volatility Expansion", group=GRP_FLT)\r
float  i_atrMult      = input.float(1.08,"└ Min TR / ATR Ratio (Manual)",   minval=0.5, maxval=3.0, step=0.05, group=GRP_FLT)\r
bool   i_useVolFilter = input.bool(true, "Gate ③ Volume Confirmation",      group=GRP_FLT, tooltip="Gracefully bypasses without score penalty on volume-less symbols.")\r
int    i_volLen       = input.int(20,    "└ Volume MA Length",              minval=5,   maxval=100, group=GRP_FLT)\r
float  i_volMult      = input.float(1.15,"└ Min Vol / MA Ratio (Manual)",   minval=0.5, maxval=5.0, step=0.05, group=GRP_FLT)\r
bool   i_useHtfFilter = input.bool(true, "Gate ④ HTF Structural Alignment", group=GRP_FLT)\r
int    i_minStrength  = input.int(44,    "Min Breakout Strength (Manual)",  minval=0,   maxval=95,  group=GRP_FLT)\r
\r
// --- Dual-Mode Imbalance Engine ---\r
bool   i_useGap        = input.bool(true, "Enable Smart Gap / FVG Engine",  group=GRP_GAP)\r
string i_gapMode       = input.string("Auto", "Imbalance Detection Mode",   options=["Auto", "SMC FVG", "Classic Gap"], group=GRP_GAP, tooltip="Auto uses 3-bar SMC FVG on 24/7 crypto spot & perps, and Classic Session Gaps on FX/Equities/Commodities.")\r
bool   i_gapUseHtf     = input.bool(true, "Sync HTF Imbalances",            group=GRP_GAP)\r
float  i_minGapAtr     = input.float(0.35,"Min Imbalance Size (Manual ATR)",minval=0.1, maxval=2.0, step=0.05, group=GRP_GAP)\r
float  i_gapVolSpike   = input.float(1.45,"Breakaway Volume Spike Mult",    minval=1.0, maxval=4.0, step=0.05, group=GRP_GAP)\r
int    i_trendMaturity = input.int(16,    "Exhaustion Trend Maturity (Bars)",minval=5,  maxval=80,  group=GRP_GAP)\r
int    i_maxGaps       = input.int(5,     "Max Unmitigated Imbalances",     minval=2,   maxval=16,  group=GRP_GAP)\r
\r
// --- Visuals & HUD Terminal ---\r
bool   i_useGlow       = input.bool(true, "Dual-Layer Neon Glow (Key Zones)",group=GRP_VIS)\r
int    i_glowWidth     = input.int(6,     "└ Glow Spread Width (px)",        minval=3,  maxval=12,  group=GRP_VIS)\r
int    i_glowAlpha     = input.int(84,    "└ Glow Softness (Transparency)",  minval=65, maxval=94,  group=GRP_VIS)\r
bool   i_distFade      = input.bool(true, "Proximity Depth Fading",          group=GRP_VIS, tooltip="Automatically dims distant levels (>2.5 ATR) to keep focus on live price action.")\r
bool   i_colorBrkBar   = input.bool(true, "Highlight Breakout Candles",      group=GRP_VIS)\r
bool   i_showLabels    = input.bool(true, "Show Price & Level Score Tags",   group=GRP_VIS)\r
bool   i_fadeStrength  = input.bool(true, "Fade Signal Badges by Strength",  group=GRP_VIS)\r
string i_hudMode       = input.string("Full (6-Row)", "HUD Layout Mode",     options=["Full (6-Row)", "Mini (3-Row)", "Off"], group=GRP_VIS)\r
string i_hudPos        = input.string("Top Right", "HUD Anchor Position",    options=["Top Right", "Bottom Right", "Top Left", "Bottom Left"], group=GRP_VIS)\r
string i_hudScale      = input.string("Micro (0.7x)", "HUD Scale",           options=["Micro (0.7x)", "Compact (0.8x)", "Standard (1.0x)"], group=GRP_VIS)\r
color  c_bull          = input.color(#00F5D4, "Aurora Cyan (Support / Bull)",group=GRP_VIS)\r
color  c_bear          = input.color(#FF2E63, "Neon Crimson (Resist / Bear)",group=GRP_VIS)\r
color  c_flip          = input.color(#FFB800, "Cyber Amber (Flip / Magnetic)",group=GRP_VIS)\r
color  c_gapBreak      = input.color(#00BBF9, "Gap: Breakaway",              group=GRP_VIS)\r
color  c_gapRun        = input.color(#FF9F1C, "Gap: Runaway",                group=GRP_VIS)\r
color  c_gapExh        = input.color(#F15BB5, "Gap: Exhaustion",             group=GRP_VIS)\r
\r
// --- Event-Driven Webhooks ---\r
bool   i_alertLtf      = input.bool(true, "Emit LTF Breakout JSON Alert",    group=GRP_ALT)\r
bool   i_alertHtf      = input.bool(true, "Emit HTF Breakout JSON Alert",    group=GRP_ALT)\r
\r
// =============================================================================\r
// 2. PINE v6 USER-DEFINED TYPES & METHODS (ZERO-LEAK LIFECYCLE)\r
// =============================================================================\r
type SRLevel\r
    float price\r
    float top\r
    float bot\r
    int   startTime\r
    int   lastTouchBar\r
    bool  isRes\r
    bool  isHtf\r
    bool  isFlipped\r
    int   nestedCount\r
    float score\r
    bool  isMagnetic\r
    box   zBox\r
    line  gLine\r
    line  cLine\r
    label zLbl\r
\r
type GapZone\r
    float top\r
    float bot\r
    int   startTime\r
    int   dir        //  1 = Bull, -1 = Bear\r
    int   gapType    //  1 = Breakaway, 2 = Runaway, 3 = Exhaustion\r
    bool  isHtf\r
    box   gBox\r
\r
method clearDrawings(SRLevel this) =>\r
    if not na(this.zBox)\r
        box.delete(this.zBox)\r
        this.zBox := box(na)\r
    if not na(this.gLine)\r
        line.delete(this.gLine)\r
        this.gLine := line(na)\r
    if not na(this.cLine)\r
        line.delete(this.cLine)\r
        this.cLine := line(na)\r
    if not na(this.zLbl)\r
        label.delete(this.zLbl)\r
        this.zLbl := label(na)\r
\r
method clearDrawings(GapZone this) =>\r
    if not na(this.gBox)\r
        box.delete(this.gBox)\r
        this.gBox := box(na)\r
\r
// =============================================================================\r
// 3. PURE HELPER FUNCTIONS (SIMPLE-QUALIFIER SAFE)\r
// =============================================================================\r
f_resolve_htf(int _sec) =>\r
    string autoTf = switch\r
        _sec <= 60    => "15"\r
        _sec <= 900   => "60"\r
        _sec <= 3600  => "240"\r
        _sec <= 14400 => "D"\r
        _sec <= 86400 => "W"\r
        => "M"\r
    i_autoHtf ? autoTf : i_manualHtf\r
\r
f_fmt_tf(string _tf) =>\r
    switch _tf\r
        "1"    => "1M"\r
        "3"    => "3M"\r
        "5"    => "5M"\r
        "15"   => "15M"\r
        "30"   => "30M"\r
        "45"   => "45M"\r
        "60"   => "1H"\r
        "120"  => "2H"\r
        "180"  => "3H"\r
        "240"  => "4H"\r
        "360"  => "6H"\r
        "720"  => "12H"\r
        "D"    => "1D"\r
        "1D"   => "1D"\r
        "W"    => "1W"\r
        "1W"   => "1W"\r
        "M"    => "1MO"\r
        => _tf\r
\r
f_alpha(int _base, int _add) =>\r
    math.max(0, math.min(96, _base + _add))\r
\r
f_energy_bar(float _score) =>\r
    int filled = int(math.round(math.max(0.0, math.min(100.0, _score)) / 20.0))\r
    switch filled\r
        5 => "▰▰▰▰▰"\r
        4 => "▰▰▰▰▱"\r
        3 => "▰▰▰▱▱"\r
        2 => "▰▰▱▱▱"\r
        1 => "▰▱▱▱▱"\r
        => "▱▱▱▱▱"\r
\r
f_hud_pos(string _p) =>\r
    switch _p\r
        "Top Right"    => position.top_right\r
        "Bottom Right" => position.bottom_right\r
        "Top Left"     => position.top_left\r
        => position.bottom_left\r
\r
f_hud_size(string _s) =>\r
    switch _s\r
        "Micro (0.7x)"   => size.tiny\r
        "Compact (0.8x)" => size.small\r
        => size.normal\r
\r
f_classify_gap(int _gDir, int _tDir, int _tMat, float _volR, bool _hasVol) =>\r
    bool volSpike = not _hasVol or (_volR >= i_gapVolSpike)\r
    int  gType    = 2\r
    if _tMat >= i_trendMaturity and _gDir == _tDir\r
        gType := 3\r
    else if (_tMat <= 5 or _gDir != _tDir) and volSpike\r
        gType := 1\r
    gType\r
\r
// =============================================================================\r
// 4. ADAPTIVE RHYTHM RESOLVER (100% SIMPLE TYPES FOR STATIC PERFORMANCE)\r
// =============================================================================\r
bool   isZh         = i_lang == "繁體中文"\r
bool   isStdChart   = chart.is_standard\r
int    rawCurSec    = timeframe.in_seconds(timeframe.period)\r
int    curSec       = na(rawCurSec) ? 60 : rawCurSec\r
bool   isAutoPreset = i_presetMode == "Auto (15m / 1H / 4H)"\r
int    tfTier       = curSec <= 1800 ? 1 : curSec <= 7200 ? 2 : 3\r
\r
string presetCode   = not isAutoPreset ? "MANUAL" : tfTier == 1 ? "15M_SNIPER" : tfTier == 2 ? "1H_SWING" : "4H_TREND"\r
string presetBadge  = not isAutoPreset ? (isZh ? "手動模式" : "MANUAL") : tfTier == 1 ? (isZh ? "15M 狙擊" : "15M SNIPER") : tfTier == 2 ? (isZh ? "1H 波段" : "1H SWING") : (isZh ? "4H+ 趨勢" : "4H+ TREND")\r
\r
int    effLtfLeft   = not isAutoPreset ? i_ltfLeft      : tfTier == 1 ? 10   : tfTier == 2 ? 9    : 8\r
int    effLtfRight  = not isAutoPreset ? i_ltfRight     : tfTier == 1 ? 3    : tfTier == 2 ? 3    : 2\r
int    effDecayBars = not isAutoPreset ? i_decayBars    : tfTier == 1 ? 130  : tfTier == 2 ? 140  : 110\r
float  effMinBody   = not isAutoPreset ? i_minBodyBreak : tfTier == 1 ? 0.42 : tfTier == 2 ? 0.38 : 0.32\r
float  effAtrMult   = not isAutoPreset ? i_atrMult      : tfTier == 1 ? 1.12 : tfTier == 2 ? 1.08 : 1.02\r
float  effVolMult   = not isAutoPreset ? i_volMult      : tfTier == 1 ? 1.25 : tfTier == 2 ? 1.15 : 1.10\r
int    effMinStr    = not isAutoPreset ? i_minStrength  : tfTier == 1 ? 48   : tfTier == 2 ? 44   : 38\r
float  effMinGapAtr = not isAutoPreset ? i_minGapAtr    : tfTier == 1 ? 0.40 : tfTier == 2 ? 0.35 : 0.30\r
\r
string effHtf       = f_resolve_htf(curSec)\r
string effHtfLabel  = f_fmt_tf(effHtf)\r
int    rawHtfSec    = timeframe.in_seconds(effHtf)\r
int    htfSec       = na(rawHtfSec) ? 0 : rawHtfSec\r
bool   validHtf     = i_useHtf and (htfSec > curSec)\r
string reqTf        = validHtf ? effHtf : timeframe.period\r
int    barMs        = math.max(curSec * 1000, 60000)\r
\r
// Auto-routes both crypto spot ("crypto") and crypto perpetuals ("swap") to SMC FVG\r
bool isFvgMode = switch i_gapMode\r
    "SMC FVG"     => true\r
    "Classic Gap" => false\r
    => syminfo.type == "crypto" or syminfo.type == "swap"\r
\r
// =============================================================================\r
// 5. CORE SERIES & ZERO-REPAINT HTF ENGINE\r
// =============================================================================\r
float atr        = ta.atr(14)\r
float tr         = ta.tr(true)\r
float volMa      = ta.sma(nz(volume, 0.0), i_volLen)\r
bool  volValid   = not na(volume) and volume > 0 and not na(volMa) and volMa > 0\r
float volRatio   = volValid ? (volume / volMa) : 1.0\r
\r
float ltfPh      = ta.pivothigh(high, effLtfLeft, effLtfRight)\r
float ltfPl      = ta.pivotlow(low,   effLtfLeft, effLtfRight)\r
int   ltfPivTime = time[effLtfRight]\r
int   ltfPhTime  = not na(ltfPh) ? ltfPivTime : na\r
int   ltfPlTime  = not na(ltfPl) ? ltfPivTime : na\r
\r
// Top-level history caching (prevents v6 short-circuit evaluation warnings)\r
float prevClose  = close[1]\r
float prevH1     = high[1]\r
float prevL1     = low[1]\r
float prevH2     = high[2]\r
float prevL2     = low[2]\r
int   prevT1     = time[1]\r
\r
// LTF Trend Maturity (EMA 10 / 30 / 52 full alignment)\r
float ema10     = ta.ema(close, 10)\r
float ema30     = ta.ema(close, 30)\r
float ema52     = ta.ema(close, 52)\r
var int ltfTDir = 0\r
var int ltfTMat = 0\r
int curTDir     = (ema10 > ema30 and ema30 > ema52) ? 1 : (ema10 < ema30 and ema30 < ema52) ? -1 : 0\r
if barstate.isconfirmed\r
    if curTDir == 0\r
        ltfTDir := 0\r
        ltfTMat := 0\r
    else if curTDir == ltfTDir\r
        ltfTMat += 1\r
    else\r
        ltfTDir := curTDir\r
        ltfTMat := 1\r
\r
// Encapsulated HTF Engine: explicit [1] offset + lookahead_on guarantees 100% zero repainting\r
f_htf_engine(bool _useFvg, float _minGapMult) =>\r
    float _atr  = ta.atr(14)\r
    float _vMa  = ta.sma(nz(volume, 0.0), i_volLen)\r
    bool  _vOk  = not na(volume) and volume > 0 and not na(_vMa) and _vMa > 0\r
    float _vR   = _vOk ? (volume / _vMa) : 1.0\r
\r
    float _ph   = ta.pivothigh(high, i_htfLeft, i_htfRight)\r
    float _pl   = ta.pivotlow(low,   i_htfLeft, i_htfRight)\r
    int   _pivT = time[i_htfRight]\r
    int   _phT  = not na(_ph) ? _pivT : na\r
    int   _plT  = not na(_pl) ? _pivT : na\r
\r
    float _h1   = high[1]\r
    float _l1   = low[1]\r
    float _h2   = high[2]\r
    float _l2   = low[2]\r
    int   _t1   = time[1]\r
\r
    var float _lastPH = na\r
    var float _prevPH = na\r
    var float _lastPL = na\r
    var float _prevPL = na\r
    var int   _bias   = 0\r
\r
    if not na(_ph)\r
        _prevPH := _lastPH\r
        _lastPH := _ph\r
    if not na(_pl)\r
        _prevPL := _lastPL\r
        _lastPL := _pl\r
\r
    if not na(_lastPH) and not na(_prevPH) and not na(_lastPL) and not na(_prevPL)\r
        if _lastPH > _prevPH and _lastPL > _prevPL\r
            _bias := 1\r
        else if _lastPH < _prevPH and _lastPL < _prevPL\r
            _bias := -1\r
        else if close > _lastPH\r
            _bias := 1\r
        else if close < _lastPL\r
            _bias := -1\r
    else if not na(_lastPH) and close > _lastPH\r
        _bias := 1\r
    else if not na(_lastPL) and close < _lastPL\r
        _bias := -1\r
\r
    float _e10    = ta.ema(close, 10)\r
    float _e30    = ta.ema(close, 30)\r
    float _e52    = ta.ema(close, 52)\r
    var int _tDir = 0\r
    var int _tMat = 0\r
    int _cDir     = (_e10 > _e30 and _e30 > _e52) ? 1 : (_e10 < _e30 and _e30 < _e52) ? -1 : 0\r
    if _cDir == 0\r
        _tDir := 0\r
        _tMat := 0\r
    else if _cDir == _tDir\r
        _tMat += 1\r
    else\r
        _tDir := _cDir\r
        _tMat := 1\r
\r
    float _gTop = na\r
    float _gBot = na\r
    int   _gDir = 0\r
    int   _gT   = na\r
    float _minG = nz(_atr, 0.0) * _minGapMult\r
\r
    if _useFvg\r
        if low > _h2 and (low - _h2) >= _minG\r
            _gTop := low\r
            _gBot := _h2\r
            _gDir := 1\r
            _gT   := _t1\r
        else if high < _l2 and (_l2 - high) >= _minG\r
            _gTop := _l2\r
            _gBot := high\r
            _gDir := -1\r
            _gT   := _t1\r
    else\r
        if low > _h1 and (low - _h1) >= _minG\r
            _gTop := low\r
            _gBot := _h1\r
            _gDir := 1\r
            _gT   := time\r
        else if high < _l1 and (_l1 - high) >= _minG\r
            _gTop := _l1\r
            _gBot := high\r
            _gDir := -1\r
            _gT   := time\r
\r
    [_ph[1], _phT[1], _pl[1], _plT[1], _atr[1], _bias[1], time[1], _gTop[1], _gBot[1], _gDir[1], _gT[1], _vR[1], _vOk[1], _tDir[1], _tMat[1]]\r
\r
[htfPh, htfPhTime, htfPl, htfPlTime, htfAtrVal, htfBiasRaw, htfBarTime, htfGapTop, htfGapBot, htfGapDir, htfGapTime, htfGapVolR, htfVolOk, htfTDir, htfTMat] =\r
     request.security(syminfo.tickerid, reqTf, f_htf_engine(isFvgMode, effMinGapAtr), gaps=barmerge.gaps_off, lookahead=barmerge.lookahead_on)\r
\r
bool htfTimeChanged = ta.change(htfBarTime) != 0\r
bool isNewHtf       = validHtf and not na(htfBarTime) and htfTimeChanged\r
int  htfBias        = validHtf ? nz(htfBiasRaw, 0) : 0\r
\r
// =============================================================================\r
// 6. DETERMINISTIC STATE MACHINE (CONFIRMED BARS ONLY — ZERO REPAINT)\r
// =============================================================================\r
var array<SRLevel> srLevels = array.new<SRLevel>()\r
var array<GapZone> gapZones = array.new<GapZone>()\r
\r
var int   lastBrkDir   = 0\r
var float lastBrkStr   = 0.0\r
var bool  lastBrkIsHtf = false\r
var bool  hasGateEval  = false\r
var bool  g1Pass       = false\r
var bool  g2Pass       = false\r
var bool  g3Pass       = false\r
var bool  g4Pass       = false\r
var int   activeMagCnt = 0\r
\r
color brkBarCol = na\r
\r
// Registers or clusters a confirmed pivot; handles confirmation-lag pre-breach cleanly\r
f_add_or_merge_sr(array<SRLevel> _levels, float _price, int _startTime, bool _isRes, bool _isHtf, float _refAtr) =>\r
    float halfBand    = math.max(_refAtr * i_zoneAtrMult, syminfo.mintick * 2)\r
    float mergeTol    = _refAtr * i_mergeAtrMult\r
    bool  preBreached = (_isRes and close > _price + halfBand) or (not _isRes and close < _price - halfBand)\r
\r
    if not preBreached or i_oneShotFlip\r
        bool effIsRes   = preBreached ? not _isRes : _isRes\r
        bool effFlipped = preBreached\r
        bool merged     = false\r
        int  sz         = _levels.size()\r
\r
        if not effFlipped and sz > 0\r
            for i = 0 to sz - 1\r
                SRLevel lvl = _levels.get(i)\r
                if lvl.isRes == effIsRes and not lvl.isFlipped and math.abs(lvl.price - _price) <= mergeTol\r
                    float newCnt = float(lvl.nestedCount + 1)\r
                    lvl.price        := (lvl.price * float(lvl.nestedCount) + _price) / newCnt\r
                    lvl.nestedCount  += 1\r
                    lvl.isHtf        := lvl.isHtf or _isHtf\r
                    lvl.startTime    := math.min(lvl.startTime, _startTime)\r
                    lvl.lastTouchBar := bar_index\r
                    float maxHalf     = halfBand * 1.55\r
                    lvl.top          := math.min(math.max(lvl.top, _price + halfBand), lvl.price + maxHalf)\r
                    lvl.bot          := math.max(math.min(lvl.bot, _price - halfBand), lvl.price - maxHalf)\r
                    merged           := true\r
                    break\r
\r
        if not merged\r
            if sz >= i_maxLevels\r
                SRLevel oldLvl = _levels.shift()\r
                oldLvl.clearDrawings()\r
            _levels.push(SRLevel.new(\r
                 price        = _price,\r
                 top          = _price + halfBand,\r
                 bot          = _price - halfBand,\r
                 startTime    = _startTime,\r
                 lastTouchBar = bar_index,\r
                 isRes        = effIsRes,\r
                 isHtf        = _isHtf,\r
                 isFlipped    = effFlipped,\r
                 nestedCount  = 1,\r
                 score        = 0.0,\r
                 isMagnetic   = false,\r
                 zBox         = box(na),\r
                 gLine        = line(na),\r
                 cLine        = line(na),\r
                 zLbl         = label(na)\r
             ))\r
\r
// Registers an imbalance; optionally validates/trims against arrival bar for HTF zones\r
f_add_gap(array<GapZone> _gaps, float _top, float _bot, int _startTime, int _dir, int _gType, bool _isHtf, bool _checkCurrentBar) =>\r
    float adjTop = _top\r
    float adjBot = _bot\r
    bool  alive  = true\r
\r
    if _checkCurrentBar\r
        if _dir == 1\r
            if low <= adjBot\r
                alive := false\r
            else if low < adjTop\r
                adjTop := low\r
        else\r
            if high >= adjTop\r
                alive := false\r
            else if high > adjBot\r
                adjBot := high\r
\r
    if alive and adjTop > adjBot\r
        if _gaps.size() >= i_maxGaps\r
            GapZone oldG = _gaps.shift()\r
            oldG.clearDrawings()\r
        _gaps.push(GapZone.new(\r
             top       = adjTop,\r
             bot       = adjBot,\r
             startTime = _startTime,\r
             dir       = _dir,\r
             gapType   = _gType,\r
             isHtf     = _isHtf,\r
             gBox      = box(na)\r
         ))\r
\r
if isStdChart and barstate.isconfirmed and not na(atr)\r
    // --- A. Register Confirmed LTF / HTF Pivots ---\r
    if not na(ltfPh) and not na(ltfPhTime)\r
        f_add_or_merge_sr(srLevels, ltfPh, ltfPhTime, true, false, atr)\r
    if not na(ltfPl) and not na(ltfPlTime)\r
        f_add_or_merge_sr(srLevels, ltfPl, ltfPlTime, false, false, atr)\r
\r
    if isNewHtf\r
        float refHtfAtr = nz(htfAtrVal, atr)\r
        if not na(htfPh) and not na(htfPhTime)\r
            f_add_or_merge_sr(srLevels, htfPh, htfPhTime, true, true, refHtfAtr)\r
        if not na(htfPl) and not na(htfPlTime)\r
            f_add_or_merge_sr(srLevels, htfPl, htfPlTime, false, true, refHtfAtr)\r
\r
    // --- B. Imbalance Mitigation Trimming & Detection ---\r
    if i_useGap\r
        int gSz = gapZones.size()\r
        if gSz > 0\r
            for i = gSz - 1 to 0\r
                GapZone g = gapZones.get(i)\r
                if g.dir == 1\r
                    if low <= g.bot\r
                        g.clearDrawings()\r
                        gapZones.remove(i)\r
                    else if low < g.top\r
                        g.top := low\r
                else\r
                    if high >= g.top\r
                        g.clearDrawings()\r
                        gapZones.remove(i)\r
                    else if high > g.bot\r
                        g.bot := high\r
\r
        float minLtfGap = atr * effMinGapAtr\r
        if isFvgMode\r
            if not na(prevH2) and low > prevH2 and (low - prevH2) >= minLtfGap\r
                int gType = f_classify_gap(1, ltfTDir, ltfTMat, volRatio, volValid)\r
                f_add_gap(gapZones, low, prevH2, prevT1, 1, gType, false, false)\r
            else if not na(prevL2) and high < prevL2 and (prevL2 - high) >= minLtfGap\r
                int gType = f_classify_gap(-1, ltfTDir, ltfTMat, volRatio, volValid)\r
                f_add_gap(gapZones, prevL2, high, prevT1, -1, gType, false, false)\r
        else\r
            if not na(prevH1) and low > prevH1 and (low - prevH1) >= minLtfGap\r
                int gType = f_classify_gap(1, ltfTDir, ltfTMat, volRatio, volValid)\r
                f_add_gap(gapZones, low, prevH1, time, 1, gType, false, false)\r
            else if not na(prevL1) and high < prevL1 and (prevL1 - high) >= minLtfGap\r
                int gType = f_classify_gap(-1, ltfTDir, ltfTMat, volRatio, volValid)\r
                f_add_gap(gapZones, prevL1, high, time, -1, gType, false, false)\r
\r
        if i_gapUseHtf and isNewHtf and nz(htfGapDir, 0) != 0 and not na(htfGapTop) and not na(htfGapBot) and not na(htfGapTime)\r
            int hType = f_classify_gap(htfGapDir, nz(htfTDir, 0), nz(htfTMat, 0), nz(htfGapVolR, 1.0), htfVolOk)\r
            f_add_gap(gapZones, htfGapTop, htfGapBot, htfGapTime, htfGapDir, hType, true, true)\r
\r
    // --- C. Breakout Evaluation, 4-Gate Filter & Sweep-Proof One-Shot Flip ---\r
    int   bullCnt   = 0\r
    int   bearCnt   = 0\r
    bool  bullHtf   = false\r
    bool  bearHtf   = false\r
    float bullPrice = na\r
    float bearPrice = na\r
\r
    float bodySize    = math.abs(close - open)\r
    bool  passAtrBase = not i_useAtrFilter or (tr >= atr * effAtrMult)\r
    bool  passVolBase = not i_useVolFilter or not volValid or (volume >= volMa * effVolMult)\r
\r
    int sSz = srLevels.size()\r
    if sSz > 0\r
        for i = sSz - 1 to 0\r
            SRLevel lvl = srLevels.get(i)\r
\r
            if high >= lvl.bot and low <= lvl.top\r
                lvl.lastTouchBar := bar_index\r
            if (bar_index - lvl.lastTouchBar) > effDecayBars\r
                lvl.clearDrawings()\r
                srLevels.remove(i)\r
                continue\r
\r
            bool bullCross = lvl.isRes and close > lvl.top and (prevClose <= lvl.top or open <= lvl.top)\r
            bool bearCross = not lvl.isRes and close < lvl.bot and (prevClose >= lvl.bot or open >= lvl.bot)\r
            bool bullClean = lvl.isRes and open > lvl.top and close > lvl.top\r
            bool bearClean = not lvl.isRes and open < lvl.bot and close < lvl.bot\r
\r
            if bullCross or bearCross or bullClean or bearClean\r
                // Flipped zones are strictly one-shot: re-break destroys immediately\r
                if lvl.isFlipped\r
                    lvl.clearDrawings()\r
                    srLevels.remove(i)\r
                    continue\r
\r
                bool  isBull  = bullCross or bullClean\r
                int   bDir    = isBull ? 1 : -1\r
                float bodyOut = isBull ? (close > open ? (close - math.max(open, lvl.top)) : 0.0) : (close < open ? (math.min(open, lvl.bot) - close) : 0.0)\r
                float bRatio  = bodySize > 0 ? math.max(0.0, bodyOut / bodySize) : 0.0\r
\r
                bool passBody = bRatio >= effMinBody\r
                bool passHtf  = not i_useHtfFilter or (htfBias == 0) or (bDir == htfBias)\r
\r
                if bullCross or bearCross\r
                    hasGateEval := true\r
                    g1Pass      := passBody\r
                    g2Pass      := passAtrBase\r
                    g3Pass      := passVolBase\r
                    g4Pass      := passHtf\r
\r
                if (bullCross or bearCross) and passBody and passAtrBase and passVolBase and passHtf\r
                    if bDir == 1\r
                        bullCnt += 1\r
                        if lvl.isHtf or not bullHtf\r
                            if lvl.isHtf\r
                                bullHtf := true\r
                            bullPrice := lvl.price\r
                    else\r
                        bearCnt += 1\r
                        if lvl.isHtf or not bearHtf\r
                            if lvl.isHtf\r
                                bearHtf := true\r
                            bearPrice := lvl.price\r
\r
                // Sweep-proof: flip only on decisive body breach or full-bar acceptance\r
                if passBody or bullClean or bearClean\r
                    if i_oneShotFlip\r
                        lvl.isRes        := not lvl.isRes\r
                        lvl.isFlipped    := true\r
                        lvl.startTime    := time\r
                        lvl.lastTouchBar := bar_index\r
                        lvl.clearDrawings()\r
                    else\r
                        lvl.clearDrawings()\r
                        srLevels.remove(i)\r
\r
    // --- D. Resolve Dominant Direction, Score Strength & Emit JSON Webhook ---\r
    int   barBrkCount = 0\r
    int   barBrkDir   = 0\r
    bool  barBrkIsHtf = false\r
    float barBrkPrice = na\r
\r
    if bullCnt > 0 and bearCnt > 0\r
        bool pickBull = close >= open\r
        barBrkDir   := pickBull ? 1 : -1\r
        barBrkCount := pickBull ? bullCnt : bearCnt\r
        barBrkIsHtf := pickBull ? bullHtf : bearHtf\r
        barBrkPrice := pickBull ? bullPrice : bearPrice\r
    else if bullCnt > 0\r
        barBrkDir   := 1\r
        barBrkCount := bullCnt\r
        barBrkIsHtf := bullHtf\r
        barBrkPrice := bullPrice\r
    else if bearCnt > 0\r
        barBrkDir   := -1\r
        barBrkCount := bearCnt\r
        barBrkIsHtf := bearHtf\r
        barBrkPrice := bearPrice\r
\r
    if barBrkCount > 0\r
        float fVolat   = math.min(1.0, (tr / math.max(atr, syminfo.mintick)) / 2.0)\r
        float rng      = math.max(high - low, syminfo.mintick)\r
        float fClv     = barBrkDir == 1 ? ((close - low) / rng) : ((high - close) / rng)\r
        float fVol     = volValid ? math.min(1.0, volRatio / 2.5) : 0.0\r
        float fMulti   = (barBrkIsHtf ? 0.6 : 0.0) + (barBrkCount > 1 ? 0.4 : 0.0)\r
\r
        float wTotal   = 35.0 + 30.0 + (volValid ? 20.0 : 0.0) + 15.0\r
        float strength = math.round(((fVolat * 35.0 + fClv * 30.0 + (volValid ? fVol * 20.0 : 0.0) + fMulti * 15.0) / wTotal) * 100.0)\r
\r
        if strength >= effMinStr\r
            lastBrkDir   := barBrkDir\r
            lastBrkStr   := strength\r
            lastBrkIsHtf := barBrkIsHtf\r
\r
            bool   isPrime = strength >= 70\r
            int    alpha   = i_fadeStrength ? int(math.round(56.0 - (strength / 100.0) * 48.0)) : 10\r
            color  baseCol = barBrkDir == 1 ? c_bull : c_bear\r
            string tagTxt  = (isPrime ? "✦ " : "") + (barBrkDir == 1 ? "▲ " : "▼ ") + (barBrkIsHtf ? "HTF " : "") + str.tostring(strength, "#") + (barBrkCount > 1 ? " ×" + str.tostring(barBrkCount) : "")\r
\r
            label.new(\r
                 x         = bar_index,\r
                 y         = barBrkDir == 1 ? low : high,\r
                 text      = tagTxt,\r
                 xloc      = xloc.bar_index,\r
                 yloc      = barBrkDir == 1 ? yloc.belowbar : yloc.abovebar,\r
                 color     = color.new(#070B14, math.min(alpha + 12, 78)),\r
                 textcolor = color.new(baseCol, math.max(alpha - 12, 0)),\r
                 style     = barBrkDir == 1 ? label.style_label_up : label.style_label_down,\r
                 size      = isPrime ? size.small : size.tiny\r
             )\r
\r
            if i_colorBrkBar\r
                brkBarCol := color.new(baseCol, isPrime ? 8 : 34)\r
\r
            bool shouldAlert = (barBrkIsHtf and i_alertHtf) or (not barBrkIsHtf and i_alertLtf)\r
            if shouldAlert\r
                string dirStr  = barBrkDir == 1 ? "BULL_BREAKOUT" : "BEAR_BREAKDOWN"\r
                string srcStr  = barBrkIsHtf ? "HTF_" + effHtfLabel : "LTF_" + f_fmt_tf(timeframe.period)\r
                string biasStr = htfBias == 1 ? "BULL" : htfBias == -1 ? "BEAR" : "NEUTRAL"\r
                string payload = '{"brand":"W.AIgo","indicator":"SR_Breakout_Pro","preset":"' + presetCode + '","ticker":"' + syminfo.ticker + '","tf":"' + timeframe.period + '","event":"' + dirStr + '","source":"' + srcStr + '","price":' + str.tostring(close) + ',"broken_level":' + str.tostring(barBrkPrice) + ',"strength":' + str.tostring(strength, "#") + ',"multi_break":' + str.tostring(barBrkCount) + ',"htf_bias":"' + biasStr + '"}'\r
                alert(payload, alert.freq_once_per_bar_close)\r
\r
    // --- E. Pre-Compute Magnetic Confluence Once Per Closed Bar ---\r
    activeMagCnt := 0\r
    int curSrSz  = srLevels.size()\r
    int curGapSz = gapZones.size()\r
    if curSrSz > 0\r
        for i = 0 to curSrSz - 1\r
            SRLevel lvl = srLevels.get(i)\r
            bool ov = false\r
            if i_useGap and curGapSz > 0\r
                for j = 0 to curGapSz - 1\r
                    GapZone g = gapZones.get(j)\r
                    if g.bot <= lvl.top and g.top >= lvl.bot\r
                        ov := true\r
                        break\r
            lvl.isMagnetic := ov\r
            if ov\r
                activeMagCnt += 1\r
\r
barcolor(brkBarCol)\r
\r
// =============================================================================\r
// 7. DEFERRED VISUAL PIPELINE & MICRO-TERMINAL HUD (barstate.islast ONLY)\r
// =============================================================================\r
bool      hudEnabled = i_hudMode != "Off"\r
bool      isMiniHud  = i_hudMode == "Mini (3-Row)"\r
int       hudRows    = not isStdChart ? 2 : isMiniHud ? 3 : 6\r
var table hud        = (hudEnabled or not isStdChart) ? table.new(f_hud_pos(i_hudPos), 2, hudRows, bgcolor=color.new(#070B14, 10), border_color=color.new(#1E293B, 35), border_width=1, frame_color=color.new(c_bull, 52), frame_width=1) : table(na)\r
var bool  warnSet    = false\r
\r
if barstate.islast\r
    string tSize = f_hud_size(i_hudScale)\r
\r
    if not isStdChart\r
        if not na(hud) and not warnSet\r
            table.merge_cells(hud, 0, 0, 1, 0)\r
            table.merge_cells(hud, 0, 1, 1, 1)\r
            table.cell(hud, 0, 0, isZh ? "⚠️ SR-BREAKOUT PRO [W.AIgo] 已暫停" : "⚠️ SR-BREAKOUT PRO [W.AIgo] PAUSED", text_color=c_flip, text_size=tSize, bgcolor=color.new(#261704, 8), text_formatting=text.format_bold)\r
            table.cell(hud, 0, 1, isZh ? "僅支援標準 K 線（已封鎖 Heikin Ashi / Renko 合成價）" : "Standard Candles Only (Synthetic Charts Blocked)", text_color=color.new(#E2E8F0, 5), text_size=size.tiny, bgcolor=color.new(#070B14, 10))\r
            warnSet := true\r
    else\r
        float safeAtr = math.max(nz(atr, syminfo.mintick), syminfo.mintick)\r
        int   extLtf  = time + barMs * 5\r
        int   extHtf  = time + barMs * 12\r
        int   extGap  = time + barMs * 7\r
\r
        // --- A. Render Unmitigated Imbalances ---\r
        string lastGapShort = isZh ? "無活躍區" : "NONE"\r
        color  lastGapCol   = color.new(#94A3B8, 15)\r
\r
        int gSz = gapZones.size()\r
        if i_useGap and gSz > 0\r
            for i = 0 to gSz - 1\r
                GapZone g     = gapZones.get(i)\r
                float   gMid  = (g.top + g.bot) * 0.5\r
                float   gAtr  = math.abs(close - gMid) / safeAtr\r
                int     gFade = i_distFade ? int(math.round(math.min(1.0, math.max(0.0, (gAtr - 2.5) / 5.0)) * 18.0)) : 0\r
                color   gCol  = g.gapType == 1 ? c_gapBreak : g.gapType == 2 ? c_gapRun : c_gapExh\r
                string  gName = isZh ? (g.gapType == 1 ? "啟動" : g.gapType == 2 ? "中繼" : "竭盡") : (g.gapType == 1 ? "BRK" : g.gapType == 2 ? "RUN" : "EXH")\r
                string  gTag  = gName + (g.isHtf ? " [HTF]" : "")\r
                int     gBgA  = f_alpha(g.isHtf ? 86 : 92, gFade)\r
                int     gBdA  = f_alpha(g.isHtf ? 52 : 76, gFade)\r
                int     gTxA  = f_alpha(g.isHtf ? 18 : 38, gFade)\r
\r
                if na(g.gBox)\r
                    g.gBox := box.new(\r
                         left         = g.startTime,\r
                         top          = g.top,\r
                         right        = extGap,\r
                         bottom       = g.bot,\r
                         xloc         = xloc.bar_time,\r
                         bgcolor      = color.new(gCol, gBgA),\r
                         border_color = color.new(gCol, gBdA),\r
                         border_style = g.isHtf ? line.style_solid : line.style_dotted,\r
                         border_width = 1,\r
                         text         = gTag,\r
                         text_color   = color.new(gCol, gTxA),\r
                         text_size    = size.tiny,\r
                         text_halign  = text.align_right,\r
                         text_valign  = text.align_center\r
                     )\r
                else\r
                    box.set_right(g.gBox, extGap)\r
                    box.set_top(g.gBox, g.top)\r
                    box.set_bottom(g.gBox, g.bot)\r
                    box.set_bgcolor(g.gBox, color.new(gCol, gBgA))\r
                    box.set_border_color(g.gBox, color.new(gCol, gBdA))\r
                    box.set_text_color(g.gBox, color.new(gCol, gTxA))\r
\r
                if i == gSz - 1\r
                    lastGapShort := gTag + (isFvgMode ? " FVG" : " GAP")\r
                    lastGapCol   := gCol\r
\r
        // --- B. Score & Render 4-Depth Cyber-Glow S/R Zones ---\r
        float nearResPrice = na\r
        float nearSupPrice = na\r
        int   sSz          = srLevels.size()\r
\r
        if sSz > 0\r
            for i = 0 to sSz - 1\r
                SRLevel lvl = srLevels.get(i)\r
\r
                float sBias = (not lvl.isRes and htfBias == 1) or (lvl.isRes and htfBias == -1) ? 35.0 : htfBias == 0 ? 18.0 : 5.0\r
                float dAtr  = math.abs(close - lvl.price) / safeAtr\r
                float sProx = math.max(0.0, 1.0 - dAtr / 6.0) * 30.0\r
                float sConf = (lvl.isHtf ? 15.0 : 5.0) + math.min(10.0, float(lvl.nestedCount - 1) * 5.0)\r
                float sMag  = lvl.isMagnetic ? 10.0 : 0.0\r
                lvl.score  := math.round(sBias + sProx + sConf + sMag)\r
\r
                if lvl.isRes and lvl.price >= close\r
                    if na(nearResPrice) or lvl.price < nearResPrice\r
                        nearResPrice := lvl.price\r
                if not lvl.isRes and lvl.price <= close\r
                    if na(nearSupPrice) or lvl.price > nearSupPrice\r
                        nearSupPrice := lvl.price\r
\r
                bool   isKey    = lvl.isHtf or lvl.isFlipped or lvl.isMagnetic\r
                int    distFade = i_distFade ? int(math.round(math.min(1.0, math.max(0.0, (dAtr - 2.5) / 5.0)) * 26.0)) : 0\r
                int    lvlExt   = lvl.isHtf ? extHtf : extLtf\r
                color  zCol     = lvl.isFlipped ? c_flip : (lvl.isRes ? c_bear : c_bull)\r
\r
                int    bgT      = f_alpha(lvl.isHtf ? 84 : lvl.isFlipped ? 87 : 93, distFade)\r
                int    bdT      = f_alpha(lvl.isMagnetic ? 22 : lvl.isHtf ? 38 : lvl.isFlipped ? 48 : 80, distFade)\r
                int    coreT    = f_alpha(lvl.isHtf ? 10 : lvl.isFlipped ? 18 : 54, distFade)\r
                int    glowT    = f_alpha(lvl.isMagnetic ? i_glowAlpha - 6 : i_glowAlpha, distFade)\r
                string lSty     = lvl.isFlipped ? line.style_dashed : (lvl.isHtf ? line.style_solid : line.style_dotted)\r
\r
                if na(lvl.zBox)\r
                    lvl.zBox := box.new(lvl.startTime, lvl.top, lvlExt, lvl.bot, xloc=xloc.bar_time, bgcolor=color.new(zCol, bgT), border_color=color.new(zCol, bdT), border_width=1)\r
                else\r
                    box.set_lefttop(lvl.zBox, lvl.startTime, lvl.top)\r
                    box.set_rightbottom(lvl.zBox, lvlExt, lvl.bot)\r
                    box.set_bgcolor(lvl.zBox, color.new(zCol, bgT))\r
                    box.set_border_color(lvl.zBox, color.new(zCol, bdT))\r
\r
                if i_useGlow and isKey\r
                    if na(lvl.gLine)\r
                        lvl.gLine := line.new(lvl.startTime, lvl.price, lvlExt, lvl.price, xloc=xloc.bar_time, color=color.new(zCol, glowT), style=line.style_solid, width=i_glowWidth)\r
                    else\r
                        line.set_xy1(lvl.gLine, lvl.startTime, lvl.price)\r
                        line.set_xy2(lvl.gLine, lvlExt, lvl.price)\r
                        line.set_color(lvl.gLine, color.new(zCol, glowT))\r
                        line.set_width(lvl.gLine, i_glowWidth)\r
                else if not na(lvl.gLine)\r
                    line.delete(lvl.gLine)\r
                    lvl.gLine := line(na)\r
\r
                if na(lvl.cLine)\r
                    lvl.cLine := line.new(lvl.startTime, lvl.price, lvlExt, lvl.price, xloc=xloc.bar_time, color=color.new(zCol, coreT), style=lSty, width=lvl.isHtf ? 2 : 1)\r
                else\r
                    line.set_xy1(lvl.cLine, lvl.startTime, lvl.price)\r
                    line.set_xy2(lvl.cLine, lvlExt, lvl.price)\r
                    line.set_color(lvl.cLine, color.new(zCol, coreT))\r
\r
                if i_showLabels\r
                    string roleStr = (lvl.isHtf ? "HTF " : "") + (lvl.isFlipped ? "Flip " : "") + (lvl.isRes ? "Res" : "Sup")\r
                    string tagStr  = roleStr + " · " + str.tostring(lvl.price, format.mintick) + (lvl.nestedCount > 1 ? " [+" + str.tostring(lvl.nestedCount) + "]" : "") + (lvl.isMagnetic ? " ◈" : "") + " [" + str.tostring(lvl.score, "#") + "]"\r
                    color  lblBg   = color.new(#070B14, f_alpha(lvl.isHtf ? 18 : 36, distFade))\r
                    color  lblTx   = color.new(zCol, f_alpha(lvl.isHtf ? 4 : 28, distFade))\r
                    if na(lvl.zLbl)\r
                        lvl.zLbl := label.new(lvlExt, lvl.price, tagStr, xloc=xloc.bar_time, yloc=yloc.price, color=lblBg, textcolor=lblTx, style=label.style_label_left, size=size.tiny)\r
                    else\r
                        label.set_xy(lvl.zLbl, lvlExt, lvl.price)\r
                        label.set_text(lvl.zLbl, tagStr)\r
                        label.set_color(lvl.zLbl, lblBg)\r
                        label.set_textcolor(lvl.zLbl, lblTx)\r
\r
        // --- C. Render Zero-Thrash Micro-Terminal HUD ---\r
        if hudEnabled and not na(hud)\r
            color bgHdr  = color.new(#0D1526, 6)\r
            color bgRow  = color.new(#070B14, 12)\r
            color bgAlt  = color.new(#0B1120, 12)\r
            color cMuted = color.new(#94A3B8, 12)\r
            color cText  = color.new(#E2E8F0, 4)\r
\r
            bool   atCap    = sSz >= i_maxLevels\r
            string capTxt   = atCap ? " · CAP" : ""\r
            string biasTxt  = not validHtf ? (isZh ? "未啟用" : "OFF") : htfBias == 1 ? (isZh ? "▲ 多頭 · " : "▲ BULL · ") + effHtfLabel : htfBias == -1 ? (isZh ? "▼ 空頭 · " : "▼ BEAR · ") + effHtfLabel : (isZh ? "◆ 盤整 · " : "◆ RNG · ") + effHtfLabel\r
            color  biasCol  = not validHtf ? cMuted : htfBias == 1 ? c_bull : htfBias == -1 ? c_bear : c_flip\r
\r
            string strTxt   = lastBrkDir == 0 ? (isZh ? "等待破位" : "STANDBY") : (lastBrkDir == 1 ? "▲ " : "▼ ") + (lastBrkIsHtf ? "HTF " : "") + str.tostring(lastBrkStr, "#") + " " + f_energy_bar(lastBrkStr)\r
            color  strCol   = lastBrkDir == 1 ? c_bull : lastBrkDir == -1 ? c_bear : cMuted\r
\r
            string gL1      = isZh ? "體" : "B"\r
            string gL2      = isZh ? "波" : "A"\r
            string gL3      = isZh ? "量" : "V"\r
            string gL4      = isZh ? "勢" : "H"\r
            string gatesTxt = gL1 + (g1Pass ? "● " : "○ ") + gL2 + (g2Pass ? "● " : "○ ") + gL3 + (g3Pass ? "● " : "○ ") + gL4 + (g4Pass ? "●" : "○")\r
            color  gatesCol = not hasGateEval ? cMuted : (g1Pass and g2Pass and g3Pass and g4Pass) ? c_bull : c_flip\r
\r
            string magTxt   = activeMagCnt > 0 ? " · ◈×" + str.tostring(activeMagCnt) : ""\r
            string gapTxt   = not i_useGap ? (isZh ? "已關閉" : "OFF") : lastGapShort + magTxt\r
            color  gapCol   = not i_useGap ? cMuted : activeMagCnt > 0 ? c_flip : lastGapCol\r
\r
            // Row 0: Brand Header + Preset Badge\r
            table.cell(hud, 0, 0, "◈ W.AIgo · SR PRO",     text_color=c_bull, text_size=tSize, bgcolor=bgHdr, text_halign=text.align_left,  text_formatting=text.format_bold)\r
            table.cell(hud, 1, 0, presetBadge + capTxt,    text_color=atCap ? c_flip : cText, text_size=tSize, bgcolor=bgHdr, text_halign=text.align_right, text_font_family=font.family_monospace)\r
\r
            if isMiniHud\r
                // Mini 3-Row Mode\r
                table.cell(hud, 0, 1, biasTxt,  text_color=biasCol,  text_size=tSize, bgcolor=bgRow, text_halign=text.align_left,  text_font_family=font.family_monospace)\r
                table.cell(hud, 1, 1, strTxt,   text_color=strCol,   text_size=tSize, bgcolor=bgRow, text_halign=text.align_right, text_font_family=font.family_monospace)\r
                table.cell(hud, 0, 2, gatesTxt, text_color=gatesCol, text_size=tSize, bgcolor=bgAlt, text_halign=text.align_left,  text_font_family=font.family_monospace)\r
                table.cell(hud, 1, 2, gapTxt,   text_color=gapCol,   text_size=tSize, bgcolor=bgAlt, text_halign=text.align_right, text_font_family=font.family_monospace)\r
            else\r
                // Full 6-Row Terminal Mode\r
                string rTxt = not na(nearResPrice) ? "R " + str.tostring(nearResPrice, format.mintick) : "R —"\r
                string sTxt = not na(nearSupPrice) ? "S " + str.tostring(nearSupPrice, format.mintick) : "S —"\r
\r
                table.cell(hud, 0, 1, isZh ? "大週期結構" : "HTF BIAS",  text_color=cMuted, text_size=tSize, bgcolor=bgRow, text_halign=text.align_left)\r
                table.cell(hud, 1, 1, biasTxt,                            text_color=biasCol,text_size=tSize, bgcolor=bgRow, text_halign=text.align_right, text_font_family=font.family_monospace)\r
\r
                table.cell(hud, 0, 2, isZh ? "最近阻 / 支" : "NEAR R/S",  text_color=cMuted, text_size=tSize, bgcolor=bgAlt, text_halign=text.align_left)\r
                table.cell(hud, 1, 2, rTxt + " │ " + sTxt,                text_color=cText,  text_size=tSize, bgcolor=bgAlt, text_halign=text.align_right, text_font_family=font.family_monospace)\r
\r
                table.cell(hud, 0, 3, isZh ? "最新突破"   : "BREAKOUT",   text_color=cMuted, text_size=tSize, bgcolor=bgRow, text_halign=text.align_left)\r
                table.cell(hud, 1, 3, strTxt,                             text_color=strCol, text_size=tSize, bgcolor=bgRow, text_halign=text.align_right, text_font_family=font.family_monospace)\r
\r
                table.cell(hud, 0, 4, isZh ? "四道閘門"   : "4-GATES",    text_color=cMuted, text_size=tSize, bgcolor=bgAlt, text_halign=text.align_left)\r
                table.cell(hud, 1, 4, gatesTxt,                           text_color=gatesCol,text_size=tSize,bgcolor=bgAlt, text_halign=text.align_right, text_font_family=font.family_monospace)\r
\r
                table.cell(hud, 0, 5, isZh ? "失衡 / 磁吸" : "IMBALANCE", text_color=cMuted, text_size=tSize, bgcolor=bgRow, text_halign=text.align_left)\r
                table.cell(hud, 1, 5, gapTxt,                             text_color=gapCol, text_size=tSize, bgcolor=bgRow, text_halign=text.align_right, text_font_family=font.family_monospace)`,updated:0,author:`win1081402（W.AIgo）`,license:`MPL-2.0`,url:`https://tw.tradingview.com/script/HKV2Go6X/`,desc:[`支撐壓力區突破＋跳空缺口（失衡區），附資訊表`,`支撑压力区突破＋跳空缺口（失衡区），附信息表`,`S/R zone breakouts + imbalance gaps, with HUD table`]},{id:`dev-jkmb-v2`,name:`【JKMB V2】諧波共振掃描器 [W.AIgo]`,code:`// This Pine Script™ code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
// © W.AIgo | Runze Capital (Open-Source Community Edition)\r
//\r
// =================================================================================================\r
//   【JKMB V2】諧波共振掃描器 — 開源旗艦版 (Harmonic Resonance Scanner [W.AIgo])\r
// =================================================================================================\r
//   核心架構特色 (Architecture Highlights)：\r
//     1. 三層平行多尺度掃描 (1x / 2x / 4x ZigZag) — 同時捕獲短線結構與跨日大格局\r
//     2. 跳點窮舉與包絡線防穿刺驗證 (Leg Containment) — 過濾雜訊回踩與假突破畸形型態\r
//     3. 完整 9 大諧波家族 (含 Mode 0 標準五點 / Mode 1 賽福 XC 基準 / Mode 2 獨立 AB=CD)\r
//     4. 實戰風控模型 — 8% 動能確認緩衝進場、AD/CD 最大跨度黃金目標、D 點極值外側剛性止損\r
//     5. 狙擊焦點高亮與自動灰霧降噪 (Focus Mode) — 舊型態退化為深階衰竭色，保持裸 K 銳利度\r
//     6. Bar Replay 重播零崩潰防護 — 預快取 chart.point 座標 + 5,000 根強制歷史緩衝\r
//\r
//   警報設定指南 (Alert Setup)：\r
//     建立 TradingView 警報時，條件請選擇本指標的「任何 alert() 函數呼叫 (Any alert() function call)」，\r
//     系統將於 K 棒收線確認後自動推播型態成立、進場、TP1/TP2 達標與止損通知（完全無重繪）。\r
// =================================================================================================\r
\r
//@version=6\r
indicator(\r
     title               = "【JKMB V2】諧波共振掃描器 [W.AIgo]",\r
     shorttitle          = "JKMB V2 Harmonic",\r
     overlay             = true,\r
     max_lines_count     = 500,\r
     max_labels_count    = 500,\r
     max_polylines_count = 100,\r
     max_bars_back       = 5000\r
 )\r
\r
// 強制綁定最高規格歷史緩衝區，確保大格局型態在重播交易 (Bar Replay) 快轉時零溢位\r
max_bars_back(high,  5000)\r
max_bars_back(low,   5000)\r
max_bars_back(close, 5000)\r
max_bars_back(time,  5000)\r
\r
// =================================================================================================\r
// 00. 視覺設計常數 (Cyberpunk Matte Glassmorphism Palette)\r
// =================================================================================================\r
const string G_SETUP    = "01. 掃描引擎與結構深度 (Engine & Scale)"\r
const string G_PATTERNS = "02. 諧波家族開關 (Harmonic Patterns)"\r
const string G_RISK     = "03. 進出場與風控比例 (Execution & Risk)"\r
const string G_VIEW     = "04. Cyberpunk 視覺與 HUD 面板 (Visuals & HUD)"\r
const string G_ALERT    = "05. 無重繪警報推播 (Confirmed Alerts)"\r
\r
const color C_BG_DARK   = #0B0F19   // 霧面玻璃深邃午夜底色\r
const color C_BG_HEADER = #131B2E   // HUD 頂部戰術橫幅底色\r
const color C_BORDER    = #2A344B   // 冷冽鋼鐵灰藍細邊框\r
const color C_GOLD      = #FFD700   // 狙擊焦點璀璨金\r
const color C_CYAN      = #00E5FF   // 持倉推進電光藍\r
const color C_AMBER     = #FFB74D   // TP1 達標後保本出場琥珀色\r
const color C_MUTED     = #64748B   // 次要輔助標籤灰\r
const color C_TEXT      = #E2E8F0   // 主要高亮冷白字\r
\r
// =================================================================================================\r
// 01. 使用者輸入參數 (Inputs with Compact Layout & Tooltips)\r
// =================================================================================================\r
// --- 模組 01：掃描引擎 ---\r
int   depth          = input.int(8, "ZigZag 基礎靈敏度", minval = 3, maxval = 50, group = G_SETUP, inline = "zz", tooltip = "控制基礎波段轉折點抓取的左右 K 棒門檻。數值越小越靈敏，越大越偏向大波段。")\r
int   confirmBars    = input.int(2, "確認 K 棒", minval = 1, maxval = 20, group = G_SETUP, inline = "zz", tooltip = "轉折點 D 形成後需等待的右側確認 K 棒數，用於確保零重繪。")\r
bool  multiscale     = input.bool(true, "開啟三層平行尺度掃描 (1x / 2x / 4x 深度)", group = G_SETUP, tooltip = "同步運行基礎深度、2 倍深度與 4 倍深度三條掃描軌道，在同一張圖表兼顧短線與跨日大格局。")\r
int   pivotMemory    = input.int(60, "轉折記憶庫", minval = 20, maxval = 150, group = G_SETUP, inline = "mem", tooltip = "每條掃描軌道保留的歷史轉折點數量。擴大此值有助於捕獲大跨度諧波。")\r
int   candidateLimit = input.int(120, "候選上限", minval = 20, maxval = 300, group = G_SETUP, inline = "mem", tooltip = "單次轉折更新最多窮舉驗證的幾何組合上限，用於保護圖表載入效能。")\r
float errorPct       = input.float(8.0, "斐波那契比率容錯率 (%)", minval = 1.0, maxval = 20.0, step = 0.5, group = G_SETUP, tooltip = "各段諧波比率允許的上下誤差百分比，預設 8% 兼顧結構嚴謹度與實戰觸發率。")\r
int   minSize        = input.int(15, "型態跨度 (最少 / 最多 K 棒)", minval = 5, maxval = 300, group = G_SETUP, inline = "span", tooltip = "限制諧波從起點 (X 或 A) 到終點 D 的 K 棒總數範圍。")\r
int   maxSize        = input.int(800, "", minval = 50, maxval = 3000, group = G_SETUP, inline = "span")\r
int   maxActive      = input.int(5, "圖表保留型態數", minval = 1, maxval = 15, group = G_SETUP, inline = "gc", tooltip = "圖表與 HUD 面板最多同時保留的最新型態數，超過自動釋放最舊物件。")\r
int   maxAge         = input.int(600, "過期 K 棒", minval = 50, maxval = 3000, group = G_SETUP, inline = "gc", tooltip = "型態成立後超過此 K 棒數將自動回收，維持盤面整潔。")\r
\r
// --- 模組 02：諧波家族 ---\r
bool useGartley   = input.bool(true, "加特利 (Gartley)",     group = G_PATTERNS, inline = "p1")\r
bool useButterfly = input.bool(true, "蝴蝶 (Butterfly)",     group = G_PATTERNS, inline = "p1")\r
bool useBat       = input.bool(true, "蝙蝠 (Bat)",           group = G_PATTERNS, inline = "p2")\r
bool useAltBat    = input.bool(true, "交替蝙蝠 (Alt Bat)",   group = G_PATTERNS, inline = "p2")\r
bool useCrab      = input.bool(true, "螃蟹 (Crab)",          group = G_PATTERNS, inline = "p3")\r
bool useDeepCrab  = input.bool(true, "深海蟹 (Deep Crab)",   group = G_PATTERNS, inline = "p3")\r
bool useCypher    = input.bool(true, "賽福 (Cypher)",        group = G_PATTERNS, inline = "p4")\r
bool useShark     = input.bool(true, "鯊魚 (Shark)",         group = G_PATTERNS, inline = "p4")\r
bool useABCD      = input.bool(true, "四點對稱 (AB=CD)",     group = G_PATTERNS, inline = "p5")\r
\r
// --- 模組 03：進出場與風控 ---\r
float entryPct  = input.float(8.0,  "進場緩衝 % (依波段跨度)",   minval = 0.0,  maxval = 99.0,  step = 0.1, group = G_RISK, tooltip = "D 點反轉後回走完整波段跨度 (max|AD,CD|) 的此比例才觸發進場，避免接飛刀與針尖造假勝率。")\r
float t1Pct     = input.float(38.2, "目標 TP1 / TP2 %",         minval = 1.0,  maxval = 300.0, step = 0.1, group = G_RISK, inline = "tp", tooltip = "依黃金分割比例自 D 點計算第一與第二止盈目標位。")\r
float t2Pct     = input.float(88.6, "",                         minval = 2.0,  maxval = 500.0, step = 0.1, group = G_RISK, inline = "tp")\r
float manualPct = input.float(1.0,  "止損緩衝 % (D 點極值外側)", minval = 0.01, maxval = 50.0,  step = 0.1, group = G_RISK, tooltip = "強制錨定於 D 點極值外側的保護止損距離，杜絕大週期止損倒掛問題。")\r
\r
// --- 模組 04：Cyberpunk 雙階漸層與 HUD ---\r
color longColor    = input.color(#00F5D4, "看多色票 (賽博青 / 深暗青)",   group = G_VIEW, inline = "cLong",  tooltip = "多頭主色用於右翼高光與目標位；深階色用於左翼蓄能漸層與舊型態退場。")\r
color longDeep     = input.color(#007769, "",                             group = G_VIEW, inline = "cLong")\r
color shortColor   = input.color(#FF2A85, "看空色票 (霓虹洋紅 / 深紫紅)", group = G_VIEW, inline = "cShort", tooltip = "空頭主色用於右翼高光與止損位；深階色用於左翼蓄能漸層與舊型態退場。")\r
color shortDeep    = input.color(#7A1141, "",                             group = G_VIEW, inline = "cShort")\r
bool  focusMode    = input.bool(true, "🎯 狙擊焦點高亮 (舊型態自動退化為深階灰霧)", group = G_VIEW, tooltip = "開啟後僅讓最新主力型態保持高彩度與進出場雷達標線，舊型態自動收起雜線降噪。")\r
bool  showBeam     = input.bool(true, "D 點垂直共振光束",       group = G_VIEW, inline = "v1")\r
bool  showGuides   = input.bool(true, "內部測量虛線",           group = G_VIEW, inline = "v1")\r
bool  showRatios   = input.bool(true, "諧波比率小字",           group = G_VIEW, inline = "v2")\r
bool  showIcons    = input.bool(true, "進出場雷達標線 (🎯/🛑)", group = G_VIEW, inline = "v2")\r
int   fillAlpha    = input.int(82, "區塊 / 線條透明度", minval = 0, maxval = 100, group = G_VIEW, inline = "alpha")\r
int   lineAlpha    = input.int(15, "",                  minval = 0, maxval = 100, group = G_VIEW, inline = "alpha")\r
int   lineWidth    = input.int(1, "線粗 / 樣式", minval = 1, maxval = 4, group = G_VIEW, inline = "style")\r
string patternStyle = input.string("Dashed", "", options = ["Solid", "Dashed", "Dotted"], group = G_VIEW, inline = "style")\r
int   levelLength  = input.int(18, "雷達標線向右延伸 (K棒數)", minval = 5, maxval = 50, group = G_VIEW)\r
bool  showPanel    = input.bool(true, "霧面玻璃 HUD 面板", group = G_VIEW, inline = "hud")\r
string panelPos    = input.string("左下 (Bottom Left)", "", options = ["左下 (Bottom Left)", "右下 (Bottom Right)"], group = G_VIEW, inline = "hud")\r
\r
// --- 模組 05：無重繪警報 ---\r
bool alertForm  = input.bool(true, "型態成立警報",     group = G_ALERT, inline = "a1")\r
bool alertEntry = input.bool(true, "觸發進場 (Entry)", group = G_ALERT, inline = "a1")\r
bool alertTP    = input.bool(true, "達標止盈 (TP1/2)", group = G_ALERT, inline = "a2")\r
bool alertSL    = input.bool(true, "觸發止損 (SL)",    group = G_ALERT, inline = "a2")\r
\r
// =================================================================================================\r
// 02. 資料結構定義 (User-Defined Types)\r
// =================================================================================================\r
\r
//@type 諧波比率規則定義結構\r
//@field name 顯示名稱\r
//@field enabled 是否啟用掃描\r
//@field b0 AB/XA 比率下限\r
//@field b1 AB/XA 比率上限\r
//@field c0 BC/AB (或賽福 XC/XA) 比率下限\r
//@field c1 BC/AB (或賽福 XC/XA) 比率上限\r
//@field e0 CD/BC 延伸下限\r
//@field e1 CD/BC 延伸上限\r
//@field d0 主基準投射下限 (Mode 0: AD/XA, Mode 1: CD/XC, Mode 2: CD/AB)\r
//@field d1 主基準投射上限\r
//@field mode 數學引擎模式 (0 = 標準五點 XABCD, 1 = 賽福 XC 基準, 2 = 獨立四點 AB=CD)\r
type Rule\r
    string name\r
    bool   enabled\r
    float  b0\r
    float  b1\r
    float  c0\r
    float  c1\r
    float  e0\r
    float  e1\r
    float  d0\r
    float  d1\r
    int    mode\r
\r
//@type 轉折點結構 (誕生當下即快取 chart.point 座標，徹底規避重播模式歷史偏移溢位)\r
//@field price 轉折極值價格\r
//@field idx 對應 K 棒索引 (bar_index)\r
//@field sign 轉折方向 (+1 = 波段高點, -1 = 波段低點)\r
//@field cp 預先封裝的 chart.point 繪圖座標\r
type Pivot\r
    float       price\r
    int         idx\r
    int         sign\r
    chart.point cp\r
\r
//@type 單一尺度波段轉折軌道\r
//@field points 依時間排序的轉折點滾動陣列\r
type Swing\r
    array<Pivot> points\r
\r
//@type 通過包絡線檢查的五點候選幾何組合\r
type Candidate\r
    Pivot x\r
    Pivot a\r
    Pivot b\r
    Pivot c\r
    Pivot d\r
\r
//@type 成型諧波型態實例 (封裝交易點位、生命週期狀態機與全部圖形物件)\r
type Pattern\r
    string          name\r
    string          key\r
    int             mode\r
    int             side        // +1 = 看多 (Bullish), -1 = 看空 (Bearish)\r
    int             born        // 確認成立當下的 bar_index\r
    int             state       // 0 = 待命進場, 1 = 持倉推進, 2 = 達標 TP1, 3 = 完勝 TP2, -1 = 止損/保本結束\r
    float           entry\r
    float           t1\r
    float           t2\r
    float           stop\r
    Pivot           px\r
    Pivot           pa\r
    Pivot           pb\r
    Pivot           pc\r
    Pivot           pd\r
    array<line>     legs\r
    array<line>     guides\r
    array<label>    ratioTags\r
    array<polyline> fills\r
    array<line>     levels\r
    array<label>    levelTags\r
    line            beam      = na\r
    label           nameTag   = na\r
    color           ink       = na\r
    color           deepInk   = na\r
    bool            reachedT1 = false\r
    bool            dimmed    = false\r
\r
// =================================================================================================\r
// 03. 全域持久狀態初始化 (Persistent State)\r
// =================================================================================================\r
var array<Rule>    rules    = array.new<Rule>()\r
var array<Swing>   swings   = array.new<Swing>()\r
var array<Pattern> patterns = array.new<Pattern>()\r
var array<string>  seen     = array.new<string>()\r
\r
if barstate.isfirst\r
    // 註冊 9 大諧波規則 (優先順序：嚴格五點諧波優先於四點 AB=CD)\r
    array.push(rules, Rule.new("加特利 (Gartley)",   useGartley,   0.618, 0.618, 0.382, 0.886, 1.130, 1.618, 0.786, 0.786, 0))\r
    array.push(rules, Rule.new("蝴蝶 (Butterfly)",   useButterfly, 0.786, 0.786, 0.382, 0.886, 1.618, 2.618, 1.270, 1.618, 0))\r
    array.push(rules, Rule.new("蝙蝠 (Bat)",         useBat,       0.382, 0.500, 0.382, 0.886, 1.618, 2.618, 0.886, 0.886, 0))\r
    array.push(rules, Rule.new("螃蟹 (Crab)",        useCrab,      0.382, 0.618, 0.382, 0.886, 2.240, 3.618, 1.618, 1.618, 0))\r
    array.push(rules, Rule.new("交替蝙蝠 (Alt Bat)", useAltBat,    0.236, 0.382, 0.382, 0.886, 2.000, 3.618, 1.130, 1.130, 0))\r
    array.push(rules, Rule.new("深海蟹 (Deep Crab)", useDeepCrab,  0.886, 0.886, 0.382, 0.886, 2.000, 3.618, 1.618, 1.618, 0))\r
    array.push(rules, Rule.new("賽福 (Cypher)",      useCypher,    0.382, 0.618, 1.130, 1.414, 0.000, 0.000, 0.786, 0.786, 1))\r
    array.push(rules, Rule.new("鯊魚 (Shark)",       useShark,     0.382, 0.618, 1.128, 1.618, 1.618, 2.236, 0.886, 1.130, 0))\r
    array.push(rules, Rule.new("AB=CD",              useABCD,      0.000, 0.000, 0.618, 0.886, 1.130, 1.618, 1.000, 1.000, 2))\r
\r
    // 初始化 3 條平行多尺度轉折軌道 (Scale 0: 1x, Scale 1: 2x, Scale 2: 4x)\r
    for scale = 0 to 2\r
        array.push(swings, Swing.new(array.new<Pivot>()))\r
\r
// =================================================================================================\r
// 04. 工具函式與物件方法 (Helper Functions & OOP Methods)\r
// =================================================================================================\r
\r
//@function 將下拉選單字串轉換為 Pine 線段樣式\r
f_lineStyle(string s) =>\r
    s == "Solid" ? line.style_solid : s == "Dashed" ? line.style_dashed : line.style_dotted\r
\r
//@function 檢查目標比率是否落在容錯區間內\r
f_inBand(float value, float lo, float hi) =>\r
    float tol = errorPct / 100.0\r
    value >= lo * (1.0 - tol) and value <= hi * (1.0 + tol)\r
\r
//@function 寫入已觸發型態鍵值並維持固定記憶體上限 (O(1) 滑動視窗)\r
f_recordSeen(string k) =>\r
    array.push(seen, k)\r
    if array.size(seen) > 600\r
        array.shift(seen)\r
\r
//@function 更新單一尺度波段轉折點，並於確認當下快取 chart.point 座標\r
//@returns 若發生新轉折或極值刷新則回傳 true\r
method update(Swing this, float ph, float pl) =>\r
    bool changed = false\r
    if (not na(ph)) != (not na(pl)) and bar_index >= confirmBars\r
        int   sg    = not na(ph) ? 1 : -1\r
        float price = sg == 1 ? ph : pl\r
        int   pIdx  = bar_index - confirmBars\r
        Pivot pt    = Pivot.new(price = price, idx = pIdx, sign = sg, cp = chart.point.from_index(pIdx, price))\r
        int   n     = array.size(this.points)\r
        if n == 0\r
            array.push(this.points, pt)\r
            changed := true\r
        else\r
            Pivot prev = array.get(this.points, n - 1)\r
            if pt.idx > prev.idx\r
                if sg == prev.sign\r
                    if (price - prev.price) * sg > 0\r
                        array.set(this.points, n - 1, pt)\r
                        changed := true\r
                else if (price - prev.price) * sg > syminfo.mintick\r
                    array.push(this.points, pt)\r
                    changed := true\r
        if array.size(this.points) > pivotMemory\r
            array.shift(this.points)\r
    changed\r
\r
//@function 包絡線防穿刺檢查：確認兩轉折點間的所有中間極值皆被包含在該腿高低區間內\r
method legContained(Swing this, int fromIndex, int toIndex) =>\r
    Pivot left  = array.get(this.points, fromIndex)\r
    Pivot right = array.get(this.points, toIndex)\r
    float lo    = math.min(left.price, right.price) - syminfo.mintick * 0.1\r
    float hi    = math.max(left.price, right.price) + syminfo.mintick * 0.1\r
    bool  ok    = true\r
    if toIndex - fromIndex > 1\r
        for k = fromIndex + 1 to toIndex - 1\r
            float v = array.get(this.points, k).price\r
            if v < lo or v > hi\r
                ok := false\r
                break\r
    ok\r
\r
//@function 自最新轉折點 D 向左進行四層跳點窮舉，篩選合法候選結構並受 candidateLimit 效能熔斷保護\r
method findCandidates(Swing this) =>\r
    array<Candidate> result = array.new<Candidate>()\r
    int di = array.size(this.points) - 1\r
    if di >= 4\r
        Pivot dPt = array.get(this.points, di)\r
        for cg = 0 to int(math.floor((di - 4) / 2))\r
            if array.size(result) >= candidateLimit\r
                break\r
            int ci = di - 1 - 2 * cg\r
            if not this.legContained(ci, di)\r
                continue\r
            for bg = 0 to int(math.floor((ci - 3) / 2))\r
                if array.size(result) >= candidateLimit\r
                    break\r
                int bi = ci - 1 - 2 * bg\r
                if not this.legContained(bi, ci)\r
                    continue\r
                for ag = 0 to int(math.floor((bi - 2) / 2))\r
                    if array.size(result) >= candidateLimit\r
                        break\r
                    int ai = bi - 1 - 2 * ag\r
                    if not this.legContained(ai, bi)\r
                        continue\r
                    Pivot aPt   = array.get(this.points, ai)\r
                    int   span4 = dPt.idx - aPt.idx\r
                    for xg = 0 to int(math.floor((ai - 1) / 2))\r
                        if array.size(result) >= candidateLimit\r
                            break\r
                        int xi = ai - 1 - 2 * xg\r
                        if xi >= 0 and this.legContained(xi, ai)\r
                            Pivot xPt   = array.get(this.points, xi)\r
                            int   span5 = dPt.idx - xPt.idx\r
                            bool  ok5   = span5 >= minSize and span5 <= maxSize\r
                            bool  ok4   = useABCD and span4 >= minSize and span4 <= maxSize\r
                            if ok5 or ok4\r
                                array.push(result, Candidate.new(\r
                                     x = xPt,\r
                                     a = aPt,\r
                                     b = array.get(this.points, bi),\r
                                     c = array.get(this.points, ci),\r
                                     d = dPt\r
                                 ))\r
    result\r
\r
//@function 計算單一諧波規則之 PRZ 潛在反轉數學交集區間 [lo, hi]\r
f_calcPRZ(Rule r, float x, float a, float b, float c, int side) =>\r
    float xa   = math.abs(a - x)\r
    float ab   = math.abs(b - a)\r
    float bc   = math.abs(c - b)\r
    float xc   = math.abs(c - x)\r
    float tol  = errorPct / 100.0\r
    bool  geom = (a - b) * side > 0 and (c - b) * side > 0\r
    bool  ok   = ab > syminfo.mintick and bc > syminfo.mintick and geom and (r.mode == 2 or xa > syminfo.mintick)\r
    ok := ok and (r.mode == 2 or ((a - x) * side > 0 and (r.b1 > 1 or (b - x) * side > 0) and f_inBand(ab / xa, r.b0, r.b1)))\r
    ok := ok and (r.mode == 1 ? (c - a) * side > 0 and f_inBand(xc / xa, r.c0, r.c1) : (r.c1 > 1 or (a - c) * side > 0) and f_inBand(bc / ab, r.c0, r.c1))\r
\r
    float unit   = r.mode == 0 ? xa : r.mode == 1 ? xc : ab\r
    float anchor = r.mode == 0 ? a : c\r
    float q0     = anchor - side * unit * r.d0 * (1.0 - tol)\r
    float q1     = anchor - side * unit * r.d1 * (1.0 + tol)\r
    float lo     = math.min(q0, q1)\r
    float hi     = math.max(q0, q1)\r
\r
    if r.mode != 1\r
        float e0 = c - side * bc * r.e0 * (1.0 - tol)\r
        float e1 = c - side * bc * r.e1 * (1.0 + tol)\r
        lo := math.max(lo, math.min(e0, e1))\r
        hi := math.min(hi, math.max(e0, e1))\r
\r
    [ok and lo <= hi, lo, hi]\r
\r
//@function 繪製單一暗黑毛玻璃膠囊比率標籤\r
f_addRatioTag(Pattern p, Pivot u, Pivot v, float ratio, color col) =>\r
    int   cx = int(math.round((u.idx + v.idx) / 2.0))\r
    float cy = (u.price + v.price) / 2.0\r
    array.push(p.ratioTags, label.new(\r
         x         = cx,\r
         y         = cy,\r
         text      = str.tostring(ratio, "0.###"),\r
         style     = label.style_label_center,\r
         color     = color.new(C_BG_DARK, 20),\r
         textcolor = color.new(col, 5),\r
         size      = size.tiny\r
     ))\r
\r
//@function 狙擊焦點降噪器：將舊型態退化為深階衰竭色 (#007769 / #7A1141) 並收起延伸雜線\r
method dim(Pattern this) =>\r
    if not this.dimmed\r
        this.dimmed := true\r
        // 收起右側雷達價位線與標籤\r
        for ln in this.levels\r
            line.delete(ln)\r
        array.clear(this.levels)\r
        for lb in this.levelTags\r
            label.delete(lb)\r
        array.clear(this.levelTags)\r
        // 收起內部測量虛線與比率小字\r
        for gl in this.guides\r
            line.delete(gl)\r
        array.clear(this.guides)\r
        for rt in this.ratioTags\r
            label.delete(rt)\r
        array.clear(this.ratioTags)\r
        // 弱化 D 點垂直光束\r
        if not na(this.beam)\r
            line.set_color(this.beam, color.new(this.deepInk, 85))\r
            line.set_style(this.beam, line.style_dotted)\r
        // 邊界線與雙翼切換為深階衰竭色 (使用預先快取座標，零緩衝查詢)\r
        color dimLegCol = color.new(this.deepInk, 45)\r
        for ln in this.legs\r
            line.set_color(ln, dimLegCol)\r
            line.set_width(ln, 1)\r
        for lf in this.fills\r
            polyline.delete(lf)\r
        array.clear(this.fills)\r
        Pivot p1 = this.mode == 2 ? this.pa : this.px\r
        Pivot p2 = this.mode == 2 ? this.pb : this.pa\r
        Pivot p3 = this.mode == 2 ? this.pc : this.pb\r
        if bar_index - p1.idx < 4800\r
            array.push(this.fills, polyline.new(array.from(p1.cp, p2.cp, p3.cp), closed = true, line_color = na, fill_color = color.new(this.deepInk, 92)))\r
            array.push(this.fills, polyline.new(array.from(this.pb.cp, this.pc.cp, this.pd.cp), closed = true, line_color = na, fill_color = color.new(this.deepInk, 89)))\r
        // 主標籤退居低干擾暗黑膠囊\r
        if not na(this.nameTag)\r
            label.set_text(this.nameTag, "● " + this.name + (this.side == 1 ? " ▲" : " ▼"))\r
            label.set_color(this.nameTag, color.new(C_BG_DARK, 30))\r
            label.set_textcolor(this.nameTag, color.new(this.ink, 30))\r
\r
//@function 推進諧波五階段生命週期狀態機，並於收線確認時觸發無重繪警報\r
method track(Pattern this, float h, float l, bool canAlert) =>\r
    if this.state >= 0 and this.state < 3\r
        int  prevState = this.state\r
        bool prevT1    = this.reachedT1\r
\r
        if this.state == 0\r
            bool hitSL = this.side == 1 ? l <= this.stop  : h >= this.stop\r
            bool hitEn = this.side == 1 ? h >= this.entry : l <= this.entry\r
            if hitSL\r
                this.state := -1\r
            else if hitEn\r
                this.state := 1\r
                // 進場當根若直接順向突破目標位，立即記錄達標並隔離當根反向影線誤殺\r
                if (this.side == 1 ? h >= this.t1 : l <= this.t1)\r
                    this.reachedT1 := true\r
                    this.state     := 2\r
                if (this.side == 1 ? h >= this.t2 : l <= this.t2)\r
                    this.state := 3\r
        else if this.state == 1 or this.state == 2\r
            bool hitSL = this.side == 1 ? l <= this.stop : h >= this.stop\r
            bool hitT1 = this.side == 1 ? h >= this.t1   : l <= this.t1\r
            bool hitT2 = this.side == 1 ? h >= this.t2   : l <= this.t2\r
            if hitSL\r
                this.state := -1\r
            else\r
                if hitT1\r
                    this.reachedT1 := true\r
                    if this.state < 2\r
                        this.state := 2\r
                if hitT2\r
                    this.state := 3\r
\r
        if canAlert\r
            string dirStr = this.side == 1 ? "做多 ▲" : "做空 ▼"\r
            string header = "【JKMB 諧波訊號】" + syminfo.ticker + " (" + timeframe.period + ") - " + this.name + " [" + dirStr + "] "\r
            if prevState == 0 and this.state >= 1 and alertEntry\r
                alert(header + "⚡ 已觸發進場 | Entry: " + str.tostring(this.entry, format.mintick) + " | TP1: " + str.tostring(this.t1, format.mintick) + " | SL: " + str.tostring(this.stop, format.mintick), alert.freq_once_per_bar_close)\r
            if not prevT1 and this.reachedT1 and alertTP\r
                alert(header + "🎯 已達標 TP1 (" + str.tostring(this.t1, format.mintick) + ")", alert.freq_once_per_bar_close)\r
            if prevState != 3 and this.state == 3 and alertTP\r
                alert(header + "🚀 已完勝 TP2 (" + str.tostring(this.t2, format.mintick) + ")", alert.freq_once_per_bar_close)\r
            if prevState != -1 and this.state == -1 and alertSL\r
                string slNote = this.reachedT1 ? "🛡️ TP1 達標後回落出場" : "🛑 已觸發止損"\r
                alert(header + slNote + " (" + str.tostring(this.stop, format.mintick) + ")", alert.freq_once_per_bar_close)\r
\r
//@function 回傳 HUD 面板用即時狀態文字與專屬霓虹色碼\r
method getStatus(Pattern this) =>\r
    string txt = "● 待命進場"\r
    color  col = C_GOLD\r
    if this.state == 1\r
        txt := "● 持倉推進"\r
        col := C_CYAN\r
    else if this.state == 2\r
        txt := "● 達標 TP1"\r
        col := longColor\r
    else if this.state == 3\r
        txt := "● 完勝 TP2"\r
        col := longColor\r
    else if this.state == -1\r
        txt := this.reachedT1 ? "● 保本出場" : "● 觸發止損"\r
        col := this.reachedT1 ? C_AMBER : shortColor\r
    [txt, col]\r
\r
//@function 完整釋放型態旗下所有繪圖物件 (嚴格垃圾回收)\r
method destroy(Pattern this) =>\r
    if not na(this.beam)\r
        line.delete(this.beam)\r
    if not na(this.nameTag)\r
        label.delete(this.nameTag)\r
    for lf in this.fills\r
        polyline.delete(lf)\r
    for ln in this.legs\r
        line.delete(ln)\r
    for gl in this.guides\r
        line.delete(gl)\r
    for rt in this.ratioTags\r
        label.delete(rt)\r
    for lv in this.levels\r
        line.delete(lv)\r
    for lt in this.levelTags\r
        label.delete(lt)\r
\r
//@function 建構、渲染並啟動追蹤一個全新諧波型態實例\r
f_createPattern(Rule r, Candidate cand, string key) =>\r
    if focusMode and array.size(patterns) > 0\r
        for oldP in patterns\r
            oldP.dim()\r
\r
    Pivot x    = cand.x\r
    Pivot a    = cand.a\r
    Pivot b    = cand.b\r
    Pivot c    = cand.c\r
    Pivot d    = cand.d\r
    int   side = -d.sign\r
\r
    // 計算實戰進出場點位：取 AD 與 CD 最大跨度兼容賽福/鯊魚，止損強制錨定 D 點極值外側\r
    float span = math.max(math.abs(a.price - d.price), math.abs(c.price - d.price))\r
    float en   = math.round_to_mintick(d.price + side * span * entryPct / 100.0)\r
    float sl   = math.round_to_mintick(d.price - side * math.abs(d.price) * manualPct / 100.0)\r
    float t1   = math.round_to_mintick(d.price + side * span * t1Pct / 100.0)\r
    float t2   = math.round_to_mintick(d.price + side * span * t2Pct / 100.0)\r
\r
    color col     = side == 1 ? longColor : shortColor\r
    color deepCol = side == 1 ? longDeep  : shortDeep\r
\r
    Pattern p = Pattern.new(\r
         name      = r.name,\r
         key       = key,\r
         mode      = r.mode,\r
         side      = side,\r
         born      = bar_index,\r
         state     = 0,\r
         entry     = en,\r
         t1        = t1,\r
         t2        = t2,\r
         stop      = sl,\r
         px        = x,\r
         pa        = a,\r
         pb        = b,\r
         pc        = c,\r
         pd        = d,\r
         legs      = array.new<line>(),\r
         guides    = array.new<line>(),\r
         ratioTags = array.new<label>(),\r
         fills     = array.new<polyline>(),\r
         levels    = array.new<line>(),\r
         levelTags = array.new<label>(),\r
         ink       = col,\r
         deepInk   = deepCol\r
     )\r
\r
    // 1. D 點垂直共振微光束\r
    if showBeam\r
        p.beam := line.new(d.idx, sl, d.idx, t2, color = color.new(col, 62), width = 1, style = line.style_dashed)\r
\r
    // 2. 諧波邊界線段 (左翼深淺過渡色 ➔ 右翼主色高光；AB=CD 自動省略 X-A)\r
    string lStyle   = f_lineStyle(patternStyle)\r
    color  lineCol1 = color.new(color.from_gradient(55, 0, 100, deepCol, col), lineAlpha)\r
    color  lineCol2 = color.new(col, lineAlpha)\r
    if r.mode != 2\r
        array.push(p.legs, line.new(x.idx, x.price, a.idx, a.price, color = lineCol1, width = lineWidth, style = lStyle))\r
    array.push(p.legs, line.new(a.idx, a.price, b.idx, b.price, color = lineCol1, width = lineWidth, style = lStyle))\r
    array.push(p.legs, line.new(b.idx, b.price, c.idx, c.price, color = lineCol2, width = lineWidth, style = lStyle))\r
    array.push(p.legs, line.new(c.idx, c.price, d.idx, d.price, color = lineCol2, width = lineWidth, style = lStyle))\r
\r
    // 3. 內部測量虛線\r
    if showGuides\r
        color guideCol = color.new(col, 50)\r
        if r.mode != 2\r
            array.push(p.guides, line.new(x.idx, x.price, b.idx, b.price, color = guideCol, width = 1, style = line.style_dotted))\r
            array.push(p.guides, line.new(x.idx, x.price, d.idx, d.price, color = guideCol, width = 1, style = line.style_dotted))\r
        array.push(p.guides, line.new(a.idx, a.price, c.idx, c.price, color = guideCol, width = 1, style = line.style_dotted))\r
        array.push(p.guides, line.new(b.idx, b.price, d.idx, d.price, color = guideCol, width = 1, style = line.style_dotted))\r
\r
    // 4. 斐波那契比率暗黑膠囊小字\r
    if showRatios\r
        float ab = math.abs(a.price - b.price)\r
        float bc = math.abs(b.price - c.price)\r
        float cd = math.abs(c.price - d.price)\r
        float xa = math.abs(a.price - x.price)\r
        float xc = math.abs(c.price - x.price)\r
        if r.mode != 2\r
            f_addRatioTag(p, x, b, xa > 0 ? ab / xa : 0.0, col)\r
            float endRatio = r.mode == 1 ? (xc > 0 ? cd / xc : 0.0) : (xa > 0 ? math.abs(a.price - d.price) / xa : 0.0)\r
            f_addRatioTag(p, x, d, endRatio, col)\r
        float acRatio = r.mode == 1 ? (xa > 0 ? xc / xa : 0.0) : (ab > 0 ? bc / ab : 0.0)\r
        f_addRatioTag(p, a, c, acRatio, col)\r
        f_addRatioTag(p, b, d, bc > 0 ? cd / bc : 0.0, col)\r
\r
    // 5. 雙三角翼「蓄能 ➔ 爆發」漸層填充 (使用預先快取座標點)\r
    Pivot p1 = r.mode == 2 ? a : x\r
    Pivot p2 = r.mode == 2 ? b : a\r
    Pivot p3 = r.mode == 2 ? c : b\r
    if bar_index - p1.idx < 4800\r
        color wingLeft  = color.new(color.from_gradient(35, 0, 100, deepCol, col), math.min(95, fillAlpha + 3))\r
        color wingRight = color.new(col, fillAlpha)\r
        array.push(p.fills, polyline.new(array.from(p1.cp, p2.cp, p3.cp), closed = true, line_color = na, fill_color = wingLeft))\r
        array.push(p.fills, polyline.new(array.from(b.cp,  c.cp,  d.cp),  closed = true, line_color = na, fill_color = wingRight))\r
\r
    // 6. D 點狙擊焦點主標籤\r
    p.nameTag := label.new(\r
         x         = d.idx,\r
         y         = d.price,\r
         text      = "🎯 " + r.name + " │ " + (side == 1 ? "▲ 多" : "▼ 空"),\r
         style     = side == 1 ? label.style_label_upper_right : label.style_label_lower_right,\r
         color     = color.new(C_BG_DARK, 12),\r
         textcolor = C_GOLD,\r
         size      = size.small\r
     )\r
\r
    // 7. 進出場雷達標線與價位膠囊\r
    if showIcons\r
        int   rEdge  = d.idx + levelLength\r
        color pillBg = color.new(C_BG_DARK, 12)\r
        array.push(p.levels, line.new(d.idx, en, rEdge, en, color = color.new(C_GOLD,     15), width = 1, style = line.style_dashed))\r
        array.push(p.levels, line.new(d.idx, t1, rEdge, t1, color = color.new(longColor,  20), width = 1, style = line.style_dotted))\r
        array.push(p.levels, line.new(d.idx, t2, rEdge, t2, color = color.new(longColor,  20), width = 1, style = line.style_dotted))\r
        array.push(p.levels, line.new(d.idx, sl, rEdge, sl, color = color.new(shortColor, 20), width = 1, style = line.style_dotted))\r
\r
        array.push(p.levelTags, label.new(rEdge, en, "⚡ EN │ "  + str.tostring(en, format.mintick), style = label.style_label_left, textcolor = C_GOLD,     color = pillBg, size = size.small))\r
        array.push(p.levelTags, label.new(rEdge, t1, "🎯 TP1 │ " + str.tostring(t1, format.mintick), style = label.style_label_left, textcolor = longColor,  color = pillBg, size = size.small))\r
        array.push(p.levelTags, label.new(rEdge, t2, "🚀 TP2 │ " + str.tostring(t2, format.mintick), style = label.style_label_left, textcolor = longColor,  color = pillBg, size = size.small))\r
        array.push(p.levelTags, label.new(rEdge, sl, "🛑 SL │ "  + str.tostring(sl, format.mintick), style = label.style_label_left, textcolor = shortColor, color = pillBg, size = size.small))\r
\r
    // 8. 型態成立推播\r
    if alertForm\r
        string dirStr = side == 1 ? "做多 ▲" : "做空 ▼"\r
        alert("【JKMB 諧波成立】" + syminfo.ticker + " (" + timeframe.period + ") 出現 " + r.name + " [" + dirStr + "] | Entry: " + str.tostring(en, format.mintick) + " | TP1: " + str.tostring(t1, format.mintick) + " | TP2: " + str.tostring(t2, format.mintick) + " | SL: " + str.tostring(sl, format.mintick), alert.freq_once_per_bar_close)\r
\r
    // 9. 無縫回溯 D 點確認期間 (confirmBars) 的 K 棒狀態\r
    int lookback = math.min(bar_index - d.idx, math.min(bar_index, 500))\r
    if lookback >= 0\r
        float dClose = close[lookback]\r
        if (side == 1 and dClose >= en) or (side == -1 and dClose <= en)\r
            p.state := 1\r
    if lookback >= 1\r
        for k = lookback - 1 to 0\r
            p.track(high[k], low[k], k == 0)\r
\r
    p\r
\r
// =================================================================================================\r
// 05. 主掃描迴圈與垃圾回收 (Main Execution & Garbage Collection)\r
// =================================================================================================\r
float ph1 = ta.pivothigh(high, depth,     confirmBars), float pl1 = ta.pivotlow(low, depth,     confirmBars)\r
float ph2 = ta.pivothigh(high, depth * 2, confirmBars), float pl2 = ta.pivotlow(low, depth * 2, confirmBars)\r
float ph3 = ta.pivothigh(high, depth * 4, confirmBars), float pl3 = ta.pivotlow(low, depth * 4, confirmBars)\r
\r
if barstate.isconfirmed\r
    // 步驟 1：推進所有活躍型態的狀態機 (收線確認，允許發送警報)\r
    for existing in patterns\r
        if bar_index > existing.born\r
            existing.track(high, low, true)\r
\r
    // 步驟 2：多尺度平行掃描新諧波結構\r
    for scale = 0 to (multiscale ? 2 : 0)\r
        Swing sw = array.get(swings, scale)\r
        float ph = scale == 0 ? ph1 : scale == 1 ? ph2 : ph3\r
        float pl = scale == 0 ? pl1 : scale == 1 ? pl2 : pl3\r
\r
        if sw.update(ph, pl) and array.size(sw.points) >= 5\r
            for cand in sw.findCandidates()\r
                int    side = -cand.d.sign\r
                string key5 = str.tostring(cand.x.idx) + ":" + str.tostring(cand.a.idx) + ":" + str.tostring(cand.b.idx) + ":" + str.tostring(cand.c.idx) + ":" + str.tostring(cand.d.idx)\r
                string key4 = "ABCD:" + str.tostring(cand.a.idx) + ":" + str.tostring(cand.b.idx) + ":" + str.tostring(cand.c.idx) + ":" + str.tostring(cand.d.idx)\r
\r
                if not array.includes(seen, key5)\r
                    for r in rules\r
                        if r.enabled\r
                            int spanBars = r.mode == 2 ? (cand.d.idx - cand.a.idx) : (cand.d.idx - cand.x.idx)\r
                            if spanBars < minSize or spanBars > maxSize\r
                                continue\r
                            string activeKey = r.mode == 2 ? key4 : key5\r
                            if array.includes(seen, activeKey)\r
                                continue\r
                            [valid, lo, hi] = f_calcPRZ(r, cand.x.price, cand.a.price, cand.b.price, cand.c.price, side)\r
                            if valid and cand.d.price >= lo and cand.d.price <= hi\r
                                Pattern newP = f_createPattern(r, cand, activeKey)\r
                                array.push(patterns, newP)\r
                                f_recordSeen(key5)\r
                                f_recordSeen(key4)\r
                                break\r
\r
    // 步驟 3：嚴格物件垃圾回收\r
    int idx = 0\r
    while idx < array.size(patterns)\r
        Pattern old = array.get(patterns, idx)\r
        if (bar_index - old.born > maxAge) or (array.size(patterns) - idx > maxActive)\r
            old.destroy()\r
            array.remove(patterns, idx)\r
        else\r
            idx += 1\r
\r
// 盤中即時預覽狀態更新 (不提前誤發警報)\r
if not barstate.isconfirmed\r
    for existing in patterns\r
        if bar_index > existing.born\r
            existing.track(high, low, false)\r
\r
// =================================================================================================\r
// 06. 機構級霧面玻璃擬態 HUD 儀表板 (Matte Glassmorphism HUD)\r
// =================================================================================================\r
string posStr = panelPos == "左下 (Bottom Left)" ? position.bottom_left : position.bottom_right\r
var table panel = table.new(\r
     position     = posStr,\r
     columns      = 6,\r
     rows         = maxActive + 2,\r
     bgcolor      = color.new(C_BG_DARK, 12),\r
     frame_color  = C_BORDER,\r
     frame_width  = 1,\r
     border_color = color.new(C_BORDER, 35),\r
     border_width = 1\r
 )\r
\r
if barstate.islast and showPanel\r
    table.clear(panel, 0, 0, 5, maxActive + 1)\r
\r
    int totalP    = array.size(patterns)\r
    int activeCnt = 0\r
    int winCnt    = 0\r
    if totalP > 0\r
        for i = 0 to totalP - 1\r
            Pattern tmp = array.get(patterns, i)\r
            if tmp.state == 0 or tmp.state == 1\r
                activeCnt += 1\r
            if tmp.reachedT1 or tmp.state == 2 or tmp.state == 3\r
                winCnt += 1\r
\r
    // Row 0：戰術 HUD 頂部橫幅\r
    table.cell(panel, 0, 0, "❖ JKMB V2 諧波共振雷達 [W.AIgo]", text_color = longColor, bgcolor = color.new(C_BG_HEADER, 5), text_halign = text.align_left, text_size = size.small)\r
    table.merge_cells(panel, 0, 0, 2, 0)\r
    string statTxt = "🎯 活躍: " + str.tostring(activeCnt) + "  │  🏆 達標: " + str.tostring(winCnt) + "/" + str.tostring(totalP)\r
    table.cell(panel, 3, 0, statTxt, text_color = C_GOLD, bgcolor = color.new(C_BG_HEADER, 5), text_halign = text.align_right, text_size = size.small)\r
    table.merge_cells(panel, 3, 0, 5, 0)\r
\r
    // Row 1：極簡欄位表頭\r
    array<string> heads = array.from("焦點 / 型態", "多空共振", "進場 (Entry)", "目標 (TP1)", "止損 (SL)", "即時狀態")\r
    for j = 0 to 5\r
        table.cell(panel, j, 1, array.get(heads, j), text_color = C_MUTED, bgcolor = color.new(C_BG_HEADER, 20), text_size = size.small)\r
\r
    // Row 2+：型態數據列或待命提示列\r
    if totalP == 0\r
        table.cell(panel, 0, 2, "📡 掃描引擎待命中 — 尚未偵測到符合比率之有效諧波結構", text_color = C_MUTED, bgcolor = color.new(C_BG_DARK, 15), text_size = size.small)\r
        table.merge_cells(panel, 0, 2, 5, 2)\r
    else\r
        int row = 2\r
        for i = totalP - 1 to 0\r
            if row > maxActive + 1\r
                break\r
            Pattern p       = array.get(patterns, i)\r
            bool    isFocus = (i == totalP - 1)\r
            color   sideCol = p.side == 1 ? longColor : shortColor\r
            color   deepBg  = p.side == 1 ? color.new(longDeep, 78) : color.new(shortDeep, 78)\r
            color   rowBg   = isFocus ? deepBg : color.new(C_BG_DARK, 15)\r
            color   nameCol = isFocus ? C_GOLD : C_TEXT\r
            string  nameStr = (isFocus ? "🎯 " : "   ") + p.name\r
            string  dirStr  = p.side == 1 ? "● ▲ 看多" : "● ▼ 看空"\r
            [statusTxt, statusCol] = p.getStatus()\r
\r
            table.cell(panel, 0, row, nameStr,                            text_color = nameCol,               bgcolor = rowBg, text_halign = text.align_left, text_size = size.small)\r
            table.cell(panel, 1, row, dirStr,                             text_color = sideCol,               bgcolor = rowBg, text_size = size.small)\r
            table.cell(panel, 2, row, str.tostring(p.entry, format.mintick), text_color = isFocus ? C_GOLD : C_TEXT, bgcolor = rowBg, text_size = size.small)\r
            table.cell(panel, 3, row, str.tostring(p.t1,    format.mintick), text_color = longColor,          bgcolor = rowBg, text_size = size.small)\r
            table.cell(panel, 4, row, str.tostring(p.stop,  format.mintick), text_color = shortColor,         bgcolor = rowBg, text_size = size.small)\r
            table.cell(panel, 5, row, statusTxt,                          text_color = statusCol,             bgcolor = rowBg, text_size = size.small)\r
            row += 1`,updated:0,author:`W.AIgo | Runze Capital（win1081402）`,license:`MPL-2.0`,url:`https://tw.tradingview.com/script/8oUctERX/`,desc:[`9 種諧波形態掃描（加特利、蝙蝠、螃蟹…），標進場、止盈、止損`,`9 种谐波形态扫描，标进场、止盈、止损`,`Scans 9 harmonic patterns with entry, targets and stop`]},{id:`dev-smc-ote`,name:`SMC Structure, Liquidity & OTE Pro [W.AIgo]`,code:`// This Pine Script® code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
// © win1081402\r
\r
//@version=6\r
indicator(\r
     title = "SMC Structure, Liquidity & OTE Pro [W.AIgo]",\r
     shorttitle = "SMC OTE Pro [W.AIgo]",\r
     overlay = true,\r
     max_boxes_count = 500,\r
     max_lines_count = 500,\r
     max_labels_count = 500,\r
     max_bars_back = 5000\r
 )\r
\r
// ════════════════════════════════════════════════════════════════\r
// SMC Structure, Liquidity & OTE Pro [W.AIgo]\r
// Institutional Market Structure, Liquidity & Dealing Range Engine\r
//\r
// Architecture Overview:\r
// 1. Mechanical Directional-Inclusion Stroke Engine:\r
// Merges inside/outside bars directionally and extracts strict\r
// non-repainting swing pivots without fixed-lookback pivot lag.\r
// 2. Protected Strong/Weak Structure & 2nd-Wave Shift (LH+LL / HL+HH):\r
// Distinguishes true BOS/CHoCH from pullback Inducement (IDM)\r
// while preventing stale historical anchor lockups.\r
// 3. Multi-Tier Zone Engine (OB -> Breaker, FVG -> Wireframe IFVG):\r
// Overlap-deduplicated with independent FIFO tier memory caps.\r
// 4. Dynamic Dealing Range & Configurable OTE Alerts:\r
// Dedicated right-margin ruler with scale-aware anti-collision\r
// solver, bilingual telemetry HUD, and anti-spam alerts.\r
//\r
// Concept Credits:\r
// Terminology (BOS, CHoCH, Order Blocks, Breaker Blocks, FVG/IFVG,\r
// Inducement, Liquidity Pools, Premium/Discount & OTE) builds upon\r
// classical Richard D. Wyckoff market structure principles and\r
// modern institutional price action frameworks (ICT / SMC).\r
// All architecture, UDT engines, layout resolvers, and Pine v6\r
// code in this script are original work.\r
// ════════════════════════════════════════════════════════════════\r
\r
// ── 1. USER-DEFINED TYPES & METHODS ─────────────────────────────\r
type MergedBar\r
    float h\r
    float l\r
    int t\r
    int b\r
    int seq\r
\r
type PivotRef\r
    float price\r
    int t\r
\r
type StructObj\r
    line ln\r
    label lbl\r
\r
type ZoneObj\r
    box bx\r
    line midL\r
    label lbl\r
    float top\r
    float bot\r
    int dir // 1 = Bullish, -1 = Bearish\r
    int state // OB: 0 Fresh, 1 Tested, 2 Fresh BB, 3 Tested BB | FVG: 0 Fresh, 1 IFVG\r
\r
type LiqObj\r
    line ln\r
    label lbl\r
    float price\r
    int dir // 1 = Buy-Side (EQH), -1 = Sell-Side (EQL)\r
    bool active\r
\r
method destroy(StructObj this) =>\r
    if not na(this.ln)\r
        line.delete(this.ln)\r
    if not na(this.lbl)\r
        label.delete(this.lbl)\r
\r
method destroy(ZoneObj this) =>\r
    if not na(this.bx)\r
        box.delete(this.bx)\r
    if not na(this.midL)\r
        line.delete(this.midL)\r
    if not na(this.lbl)\r
        label.delete(this.lbl)\r
\r
method destroy(LiqObj this) =>\r
    if not na(this.ln)\r
        line.delete(this.ln)\r
    if not na(this.lbl)\r
        label.delete(this.lbl)\r
\r
// ── 2. INPUTS ───────────────────────────────────────────────────\r
grpH = "1 · Higher Timeframe Context (HTF)"\r
useHtf = input.bool(true, "Enable HTF Bias Filter", group = grpH, tooltip = "Evaluates strictly confirmed higher-timeframe structure and range position (zero realtime repainting).")\r
htfTf = input.timeframe("240", "HTF Timeframe", group = grpH)\r
htfLen = input.int(8, "HTF Pivot Sensitivity", minval = 3, maxval = 30, group = grpH)\r
\r
grpS = "2 · Mechanical Market Structure & IDM"\r
biStrict = input.string("Standard (5-Bar)", "Stroke Strictness", options = ["Agile (4-Bar)", "Standard (5-Bar)", "Filtered (6-Bar)"], group = grpS, tooltip = "Minimum merged-bar separation required to confirm a mechanical swing stroke.")\r
swingAtr = input.float(1.2, "Min Swing Amplitude (ATR Ratio)", minval = 0.2, maxval = 5.0, step = 0.1, group = grpS, tooltip = "Higher values filter out shallow chop and focus on major structural legs.")\r
showSwing = input.bool(true, "Show Major Structure (BOS / CHoCH)", group = grpS)\r
showStrong = input.bool(true, "Show Protected Anchor (STRONG H/L)", group = grpS)\r
showIdm = input.bool(true, "Show Inducement (IDM)", group = grpS)\r
showInt = input.bool(false, "Show Internal Structure (iBOS / CISD)", group = grpS)\r
showBal = input.bool(false, "Show Institutional Balance Range", group = grpS, tooltip = "Highlights 3-stroke structural overlap ranges where liquidity accumulates.")\r
keepStruct = input.int(12, "Max Structure Events", minval = 4, maxval = 40, group = grpS)\r
\r
grpO = "3 · Order Blocks & Breaker Blocks"\r
showOB = input.bool(true, "Show Order Blocks (OB)", group = grpO)\r
showBB = input.bool(true, "Convert Violated OB to Breaker (BB)", group = grpO)\r
obMode = input.string("Extreme Origin", "OB Origin Algorithm", options = ["Extreme Origin", "Displacement Origin"], group = grpO, tooltip = "Extreme Origin locates the opposite candle at the true wave extreme; Displacement Origin locates the candle preceding strong expansion.")\r
obLookback = input.int(40, "Origin Search Cap (Bars)", minval = 5, maxval = 120, group = grpO)\r
keepOB = input.int(4, "Max Active Order Blocks", minval = 1, maxval = 12, group = grpO)\r
keepBB = input.int(2, "Max Breaker Blocks", minval = 0, maxval = 8, group = grpO)\r
\r
grpG = "4 · Fair Value Gaps & Inversions"\r
showFvg = input.bool(true, "Show FVG / IFVG (Hiding Keeps Scoring Active)", group = grpG)\r
showInv = input.bool(true, "Track Inversions (Wireframe IFVG)", group = grpG)\r
fvgMinAtr = input.float(0.25, "Min Gap Threshold (ATR Ratio)", step = 0.05, minval = 0.0, group = grpG)\r
keepFvg = input.int(4, "Max Active FVGs", minval = 1, maxval = 12, group = grpG)\r
keepInv = input.int(2, "Max Inverted IFVGs", minval = 0, maxval = 8, group = grpG)\r
\r
grpL = "5 · Liquidity Pools (EQH / EQL)"\r
showLiq = input.bool(true, "Show Equal Highs/Lows & Sweeps", group = grpL)\r
eqTol = input.float(0.22, "Equal Level Tolerance (ATR Ratio)", step = 0.02, minval = 0.05, group = grpL)\r
sweepDecay = input.int(30, "Sweep Status Decay Window (Bars)", minval = 10, maxval = 100, group = grpL)\r
keepLiq = input.int(4, "Max Active Liquidity Pools", minval = 1, maxval = 12, group = grpL)\r
keepSwept = input.int(2, "Max Historical Swept Markers", minval = 0, maxval = 6, group = grpL)\r
\r
grpPD = "6 · Dealing Range, OTE & Right-Margin Layout"\r
showPd = input.bool(true, "Show Right-Margin P/D + OTE Ruler", group = grpPD)\r
oteLowPct = input.float(0.618, "OTE Start Retracement", minval = 0.50, maxval = 0.95, step = 0.001, group = grpPD, tooltip = "Retracement start ratio from the active impulse extreme (e.g., 0.605 or 0.618). Syncs with both Ruler and HUD.")\r
oteHighPct = input.float(0.705, "OTE End Retracement", minval = 0.50, maxval = 0.99, step = 0.001, group = grpPD, tooltip = "Deep retracement bound from the active impulse extreme (e.g., 0.705 or 0.786).")\r
oteAlertBy = input.string("Wick Touch (Realtime)", "OTE Alert Trigger Mode", options = ["Wick Touch (Realtime)", "Confirmed Close"], group = grpPD, tooltip = "Wick Touch fires immediately when price enters OTE (pair with 'Once Per Bar'); Confirmed Close waits for bar close inside OTE (pair with 'Once Per Bar Close').")\r
zoneExt = input.int(5, "Zone Right Extension (Bars)", minval = 2, maxval = 20, group = grpPD)\r
rulerGap = input.int(9, "Ruler Safe Gap (Bars)", minval = 3, maxval = 24, group = grpPD)\r
rulerWidth = input.int(6, "Ruler Width (Bars)", minval = 3, maxval = 20, group = grpPD)\r
\r
grpV = "7 · Visuals & Telemetry HUD"\r
hudLang = input.string("English", "HUD Language", options = ["English", "繁體中文"], group = grpV)\r
chartLblSize = input.string("Small", "Chart Label Size", options = ["Tiny", "Small", "Normal"], group = grpV, tooltip = "Scales on-chart labels (BOS/CHoCH, STRONG H/L, OB/BB/FVG, Liquidity & P/D + OTE Ruler) and automatically adjusts anti-collision spacing.")\r
colBull = input.color(#00F5D4, "Bullish Accent", group = grpV)\r
colBear = input.color(#FF2E63, "Bearish Accent", group = grpV)\r
colBB = input.color(#A855F7, "Breaker / IFVG Accent", group = grpV)\r
colGold = input.color(#FFB800, "OTE / IDM Accent", group = grpV)\r
colBal = input.color(#38BDF8, "Balance Range Accent", group = grpV)\r
colMute = input.color(#64748B, "Neutral Slate", group = grpV)\r
showDash = input.bool(true, "Show Telemetry HUD", group = grpV)\r
dashPos = input.string("Top Right", "HUD Position", options = ["Top Right", "Top Left", "Bottom Right", "Bottom Left"], group = grpV)\r
dashSize = input.string("0.8x (Small)", "HUD Font Scale", options = ["0.7x (Compact)", "0.8x (Small)", "1.0x (Normal)"], group = grpV, tooltip = "Scales Telemetry HUD text size: 0.7x (Tiny), 0.8x (Small — default), or 1.0x (Normal).")\r
\r
// ── 3. GLOBAL SERIES & HELPER FUNCTIONS ─────────────────────────\r
float rawAtr = ta.atr(14)\r
float barRng = math.max(high - low, syminfo.mintick)\r
float atr = nz(rawAtr, barRng)\r
float baseAtr = math.max(atr, nz(ta.sma(atr, 50), atr))\r
float volSma = ta.sma(volume, 20)\r
float visRng100 = ta.highest(high, 100) - ta.lowest(low, 100)\r
float visRng20 = ta.highest(high, 20) - ta.lowest(low, 20)\r
float visRng = nz(visRng100, nz(visRng20, baseAtr * 10.0))\r
[_, _, rawMacdH] = ta.macd(close, 12, 26, 9)\r
float macdHist = nz(rawMacdH, 0.0)\r
\r
bool isZh = hudLang == "繁體中文"\r
string lblSize = chartLblSize == "Tiny" ? size.tiny : chartLblSize == "Normal" ? size.normal : size.small\r
string subLblSize = chartLblSize == "Normal" ? size.small : size.tiny\r
float sepMult = chartLblSize == "Tiny" ? 1.0 : chartLblSize == "Normal" ? 1.65 : 1.3\r
int extraGap = chartLblSize == "Normal" ? 3 : 0\r
\r
float oteMin = math.min(oteLowPct, oteHighPct)\r
float oteMax = math.max(oteLowPct, oteHighPct)\r
int tfSec = timeframe.in_seconds(timeframe.period)\r
int htfSec = timeframe.in_seconds(htfTf)\r
bool htfValid = useHtf and htfSec > tfSec and tfSec > 0\r
int barMs = (na(tfSec) or tfSec <= 0) ? (bar_index > 0 ? math.max(time - time[1], 60000) : 60000) : tfSec * 1000\r
int zoneExtT = time + barMs * zoneExt\r
int rulerStart = time + barMs * (zoneExt + rulerGap + extraGap)\r
int rulerEnd = time + barMs * (zoneExt + rulerGap + extraGap + rulerWidth)\r
int minSeqGap = biStrict == "Agile (4-Bar)" ? 3 : biStrict == "Filtered (6-Bar)" ? 5 : 4\r
\r
f_midTime(int t1, int t2) =>\r
    t1 + int((t2 - t1) / 2)\r
\r
f_progBar(int sc) =>\r
    int filled = math.min(5, math.max(0, int(math.round(sc / 20.0))))\r
    string out = ""\r
    for i = 1 to 5\r
        out += i <= filled ? "▰" : "▱"\r
    out\r
\r
f_overlapRatio(float t1, float b1, float t2, float b2) =>\r
    float inter = math.max(0.0, math.min(t1, t2) - math.max(b1, b2))\r
    float minH = math.max(math.min(t1 - b1, t2 - b2), syminfo.mintick)\r
    inter / minH\r
\r
f_countZoneTier(array<ZoneObj> arr, int threshold, bool geq) =>\r
    int cnt = 0\r
    for z in arr\r
        bool match = geq ? (z.state >= threshold) : (z.state < threshold)\r
        if match\r
            cnt += 1\r
    cnt\r
\r
f_capZoneTier(array<ZoneObj> arr, int threshold, bool geq, int maxKeep) =>\r
    while f_countZoneTier(arr, threshold, geq) > maxKeep\r
        int delIdx = -1\r
        for i = 0 to arr.size() - 1\r
            ZoneObj z = arr.get(i)\r
            bool match = geq ? (z.state >= threshold) : (z.state < threshold)\r
            if match\r
                delIdx := i\r
                break\r
        if delIdx >= 0\r
            ZoneObj dead = arr.remove(delIdx)\r
            dead.destroy()\r
        else\r
            break\r
\r
f_countActiveLiq(array<LiqObj> arr) =>\r
    int cnt = 0\r
    for lq in arr\r
        if lq.active\r
            cnt += 1\r
    cnt\r
\r
f_resolveY(float rawY, array<float> usedY, float sep) =>\r
    float y = rawY\r
    if usedY.size() > 0\r
        for step = 0 to 10\r
            bool clash = false\r
            for uY in usedY\r
                if math.abs(y - uY) < sep\r
                    clash := true\r
                    break\r
            if not clash\r
                break\r
            float offset = (int(step / 2) + 1) * sep\r
            y := (step % 2 == 0) ? (rawY + offset) : (rawY - offset)\r
    usedY.push(y)\r
    y\r
\r
// ── 4. STRICTLY NON-REPAINTING HTF BIAS ENGINE ──────────────────\r
f_htfCalc(int len) =>\r
    var float hHigh = na\r
    var float hLow = na\r
    var int hDir = 0\r
    float ph = ta.pivothigh(high, len, len)\r
    float pl = ta.pivotlow(low, len, len)\r
    if not na(ph)\r
        hHigh := ph\r
    if not na(pl)\r
        hLow := pl\r
    if not na(hHigh) and close > hHigh\r
        hDir := 1\r
    else if not na(hLow) and close < hLow\r
        hDir := -1\r
    float rngH = ta.highest(high, len * 3)\r
    float rngL = ta.lowest(low, len * 3)\r
    float hPd = (not na(rngH) and not na(rngL) and rngH > rngL) ? (close - rngL) / (rngH - rngL) : 0.5\r
    // Lock to last confirmed HTF bar during realtime to prevent intrabar repainting\r
    int outDir = barstate.isrealtime ? nz(hDir[1], hDir) : hDir\r
    float outPd = barstate.isrealtime ? nz(hPd[1], hPd) : hPd\r
    [outDir, outPd]\r
\r
[htfDirRaw, htfPdRaw] = request.security(syminfo.tickerid, htfTf, f_htfCalc(htfLen), gaps = barmerge.gaps_off, lookahead = barmerge.lookahead_off)\r
int htfDir = htfValid ? nz(htfDirRaw, 0) : 0\r
float htfPd = htfValid ? htfPdRaw : na\r
\r
// ── 5. MECHANICAL DIRECTIONAL-INCLUSION STROKE ENGINE ───────────\r
var array<MergedBar> mBars = array.new<MergedBar>()\r
var int mCounter = 0\r
var int mDir = 1\r
\r
var int stDir = 0\r
var float stStartP = na\r
var int stStartBar = na\r
var float stEndP = na\r
var int stEndT = na\r
var int stEndBar = na\r
var int stEndSeq = na\r
var float stEndOpp = na\r
\r
// Stroke-level Orderflow Energy\r
var float curUpEnergy = 0.0\r
var float prevUpEnergy = 0.0\r
var float curDnEnergy = 0.0\r
var float prevDnEnergy = 0.0\r
\r
// Confirmed Stroke Endpoints (for Balance Range overlap)\r
var array<PivotRef> cHighs = array.new<PivotRef>()\r
var array<PivotRef> cLows = array.new<PivotRef>()\r
\r
bool newPivotHigh = false\r
float pivHighP = na\r
int pivHighT = na\r
int pivHighBar = na\r
float pivHighAmp = 0.0\r
int pivHighSpan = 0\r
\r
bool newPivotLow = false\r
float pivLowP = na\r
int pivLowT = na\r
int pivLowBar = na\r
float pivLowAmp = 0.0\r
int pivLowSpan = 0\r
\r
// Internal Structure (CISD / iBOS)\r
var float intHigh = na\r
var bool intHighBroken = false\r
var float intLow = na\r
var bool intLowBroken = false\r
var int iDir = 0\r
\r
if barstate.isconfirmed\r
    if stDir == 1\r
        curUpEnergy += math.max(0.0, macdHist)\r
    else if stDir == -1\r
        curDnEnergy += math.max(0.0, -macdHist)\r
\r
    if mBars.size() == 0\r
        mCounter += 1\r
        mBars.push(MergedBar.new(high, low, time, bar_index, mCounter))\r
    else\r
        int lastIdx = mBars.size() - 1\r
        MergedBar prevM = mBars.get(lastIdx)\r
        bool isIncl = (high <= prevM.h and low >= prevM.l) or (high >= prevM.h and low <= prevM.l)\r
        if isIncl\r
            if mBars.size() >= 2\r
                MergedBar ppM = mBars.get(lastIdx - 1)\r
                if prevM.h > ppM.h\r
                    mDir := 1\r
                else if prevM.h < ppM.h\r
                    mDir := -1\r
            if mDir == 1\r
                if high >= prevM.h\r
                    prevM.t := time\r
                    prevM.b := bar_index\r
                prevM.h := math.max(prevM.h, high)\r
                prevM.l := math.max(prevM.l, low)\r
            else\r
                if low <= prevM.l\r
                    prevM.t := time\r
                    prevM.b := bar_index\r
                prevM.h := math.min(prevM.h, high)\r
                prevM.l := math.min(prevM.l, low)\r
        else\r
            mDir := high > prevM.h ? 1 : -1\r
            mCounter += 1\r
            mBars.push(MergedBar.new(high, low, time, bar_index, mCounter))\r
            if mBars.size() > 60\r
                mBars.shift()\r
\r
            if mBars.size() >= 3\r
                int n = mBars.size()\r
                MergedBar b1 = mBars.get(n - 3)\r
                MergedBar b2 = mBars.get(n - 2)\r
                MergedBar b3 = mBars.get(n - 1)\r
                bool isTop = b2.h > b1.h and b2.h > b3.h and b2.l > b1.l and b2.l > b3.l\r
                bool isBot = b2.l < b1.l and b2.l < b3.l and b2.h < b1.h and b2.h < b3.h\r
\r
                if stDir == 0\r
                    if isTop\r
                        stDir := 1\r
                        stStartP := low\r
                        stStartBar := bar_index\r
                        stEndP := b2.h\r
                        stEndT := b2.t\r
                        stEndBar := b2.b\r
                        stEndSeq := b2.seq\r
                        stEndOpp := b2.l\r
                    else if isBot\r
                        stDir := -1\r
                        stStartP := high\r
                        stStartBar := bar_index\r
                        stEndP := b2.l\r
                        stEndT := b2.t\r
                        stEndBar := b2.b\r
                        stEndSeq := b2.seq\r
                        stEndOpp := b2.h\r
                else if stDir == 1\r
                    if isTop and b2.h >= stEndP\r
                        stEndP := b2.h\r
                        stEndT := b2.t\r
                        stEndBar := b2.b\r
                        stEndSeq := b2.seq\r
                        stEndOpp := b2.l\r
                    else if isBot and (b2.seq - stEndSeq) >= minSeqGap and b2.l < stEndP and b2.h < stEndP and b2.l < stEndOpp\r
                        newPivotHigh := true\r
                        pivHighP := stEndP\r
                        pivHighT := stEndT\r
                        pivHighBar := stEndBar\r
                        pivHighAmp := not na(stStartP) ? math.abs(stEndP - stStartP) : atr * 2.0\r
                        pivHighSpan := not na(stStartBar) ? math.abs(stEndBar - stStartBar) : 8\r
                        intHigh := stEndP\r
                        intHighBroken := false\r
                        cHighs.push(PivotRef.new(stEndP, stEndT))\r
                        if cHighs.size() > 6\r
                            cHighs.shift()\r
                        prevUpEnergy := curUpEnergy\r
                        curUpEnergy := 0.0\r
                        curDnEnergy := math.max(0.0, -macdHist)\r
                        stDir := -1\r
                        stStartP := stEndP\r
                        stStartBar := stEndBar\r
                        stEndP := b2.l\r
                        stEndT := b2.t\r
                        stEndBar := b2.b\r
                        stEndSeq := b2.seq\r
                        stEndOpp := b2.h\r
                else if stDir == -1\r
                    if isBot and b2.l <= stEndP\r
                        stEndP := b2.l\r
                        stEndT := b2.t\r
                        stEndBar := b2.b\r
                        stEndSeq := b2.seq\r
                        stEndOpp := b2.h\r
                    else if isTop and (b2.seq - stEndSeq) >= minSeqGap and b2.h > stEndP and b2.l > stEndP and b2.h > stEndOpp\r
                        newPivotLow := true\r
                        pivLowP := stEndP\r
                        pivLowT := stEndT\r
                        pivLowBar := stEndBar\r
                        pivLowAmp := not na(stStartP) ? math.abs(stStartP - stEndP) : atr * 2.0\r
                        pivLowSpan := not na(stStartBar) ? math.abs(stEndBar - stStartBar) : 8\r
                        intLow := stEndP\r
                        intLowBroken := false\r
                        cLows.push(PivotRef.new(stEndP, stEndT))\r
                        if cLows.size() > 6\r
                            cLows.shift()\r
                        prevDnEnergy := curDnEnergy\r
                        curDnEnergy := 0.0\r
                        curUpEnergy := math.max(0.0, macdHist)\r
                        stDir := 1\r
                        stStartP := stEndP\r
                        stStartBar := stEndBar\r
                        stEndP := b2.h\r
                        stEndT := b2.t\r
                        stEndBar := b2.b\r
                        stEndSeq := b2.seq\r
                        stEndOpp := b2.l\r
\r
// Institutional Balance Range (3-Stroke Overlap Geometry)\r
float balHigh = na\r
float balLow = na\r
int balTime = na\r
bool inBalance = false\r
if cHighs.size() >= 2 and cLows.size() >= 2\r
    int chN = cHighs.size()\r
    int clN = cLows.size()\r
    PivotRef ch1 = cHighs.get(chN - 1), PivotRef ch2 = cHighs.get(chN - 2)\r
    PivotRef cl1 = cLows.get(clN - 1), PivotRef cl2 = cLows.get(clN - 2)\r
    float zg = math.min(ch1.price, ch2.price)\r
    float zd = math.max(cl1.price, cl2.price)\r
    if zg > zd\r
        balHigh := zg\r
        balLow := zd\r
        balTime := math.min(ch2.t, cl2.t)\r
        inBalance := close <= zg and close >= zd\r
\r
bool sellExhausted = (prevDnEnergy > 0 and curDnEnergy > 0 and curDnEnergy < prevDnEnergy * 0.78 and stDir == -1) or (stDir == 1 and prevDnEnergy > 0 and curUpEnergy > prevDnEnergy * 0.65)\r
bool buyExhausted = (prevUpEnergy > 0 and curUpEnergy > 0 and curUpEnergy < prevUpEnergy * 0.78 and stDir == 1) or (stDir == -1 and prevUpEnergy > 0 and curDnEnergy > prevUpEnergy * 0.65)\r
\r
// ── 6. MARKET STRUCTURE & PULLBACK EXTREME STATE ────────────────\r
var int sDir = 0\r
var float strongHigh = na\r
var int strongHighTime = na\r
var float strongLow = na\r
var int strongLowTime = na\r
\r
var float targetHigh = na\r
var int targetHighTime = na\r
var bool targetHighBroken = false\r
var bool targetHighSwept = false\r
var float targetLow = na\r
var int targetLowTime = na\r
var bool targetLowBroken = false\r
var bool targetLowSwept = false\r
\r
var float impMaxHigh = na\r
var int impMaxTime = na\r
var int impMaxBar = na\r
var float impMinLow = na\r
var int impMinTime = na\r
var int impMinBar = na\r
\r
var float pbLowP = na\r
var int pbLowT = na\r
var int pbLowBar = na\r
var float pbHighP = na\r
var int pbHighT = na\r
var int pbHighBar = na\r
\r
// 2nd-Wave Structural Reversal Traps (LH+LL / HL+HH)\r
var float pendLowP = na\r
var int pendLowT = na\r
var float chochFloorP = na\r
var int chochFloorT = na\r
var float lhOriginP = na\r
var int lhOriginT = na\r
var int lhOriginBar = na\r
\r
var float pendHighP = na\r
var int pendHighT = na\r
var float chochCeilP = na\r
var int chochCeilT = na\r
var float hlOriginP = na\r
var int hlOriginT = na\r
var int hlOriginBar = na\r
\r
// OTE Alert Anti-Spam Edge Memory\r
var bool wasInBullOte = false\r
var bool wasInBearOte = false\r
\r
// Inducement (IDM)\r
var float idmPrice = na\r
var int idmTime = na\r
var int idmDir = 0\r
var bool idmSwept = false\r
var line idmLine = na\r
var label idmLabel = na\r
\r
// Protected Anchor & Balance Visuals\r
var line protLine = na\r
var label protLabel = na\r
var box balBox = na\r
\r
// Typed Object Collections\r
var array<PivotRef> histH = array.new<PivotRef>()\r
var array<PivotRef> histL = array.new<PivotRef>()\r
var array<StructObj> stList = array.new<StructObj>()\r
var array<label> inLabels = array.new<label>()\r
var array<ZoneObj> obList = array.new<ZoneObj>()\r
var array<ZoneObj> fvgList = array.new<ZoneObj>()\r
var array<LiqObj> lqList = array.new<LiqObj>()\r
var array<label> swLabels = array.new<label>()\r
var array<line> pdL = array.new<line>()\r
var array<box> pdB = array.new<box>()\r
var array<label> pdT = array.new<label>()\r
\r
var int lastBuySweepBar = -10000\r
var int lastSellSweepBar = -10000\r
var int lastSweepLabBar = -10000\r
var string lastEvent = "—"\r
\r
// Per-Bar Event Flags\r
bool evBosBull = false\r
bool evBosBear = false\r
bool evChochBull = false\r
bool evChochBear = false\r
bool evIdmSweep = false\r
bool evSweepBuy = false\r
bool evSweepSell = false\r
bool evInvFvg = false\r
bool evObTouchB = false\r
bool evObTouchS = false\r
\r
// Continuously track impulse extremes & pullback origins\r
if na(impMaxHigh) or high > impMaxHigh\r
    impMaxHigh := high\r
    impMaxTime := time\r
    impMaxBar := bar_index\r
    if sDir == 1\r
        pbLowP := low\r
        pbLowT := time\r
        pbLowBar := bar_index\r
else if sDir == 1 and (na(pbLowP) or low < pbLowP)\r
    pbLowP := low\r
    pbLowT := time\r
    pbLowBar := bar_index\r
\r
if na(impMinLow) or low < impMinLow\r
    impMinLow := low\r
    impMinTime := time\r
    impMinBar := bar_index\r
    if sDir == -1\r
        pbHighP := high\r
        pbHighT := time\r
        pbHighBar := bar_index\r
else if sDir == -1 and (na(pbHighP) or high > pbHighP)\r
    pbHighP := high\r
    pbHighT := time\r
    pbHighBar := bar_index\r
\r
// ── 7. OB ORIGIN FINDER & DEDUPLICATED ZONE CREATOR ─────────────\r
f_findOrigin(bool bull_, int extremeBar_) =>\r
    int maxSafe = math.min(bar_index, 4500)\r
    int idx = na\r
    if obMode == "Extreme Origin" and not na(extremeBar_)\r
        int rawOff = bar_index - extremeBar_\r
        int center = math.min(math.max(1, rawOff), math.min(obLookback * 2, maxSafe))\r
        int loScan = math.max(1, center - 3)\r
        int hiScan = math.min(maxSafe, center + 3)\r
        for b = loScan to hiScan\r
            if bull_ ? close[b] < open[b] : close[b] > open[b]\r
                idx := b\r
                break\r
        if na(idx) and center >= 1 and center <= maxSafe\r
            idx := center\r
    else\r
        int limit = math.min(obLookback, maxSafe)\r
        for b = 1 to limit\r
            bool opp = bull_ ? close[b] < open[b] : close[b] > open[b]\r
            bool disp = b >= 1 ? math.abs(close[b - 1] - open[b - 1]) >= atr * 0.7 : false\r
            if opp and disp\r
                idx := b\r
                break\r
        if na(idx)\r
            for b = 1 to limit\r
                if bull_ ? close[b] < open[b] : close[b] > open[b]\r
                    idx := b\r
                    break\r
    idx\r
\r
f_makeOB(bool bull_, int extremeBar_) =>\r
    int idx = f_findOrigin(bull_, extremeBar_)\r
    if not na(idx) and idx >= 1 and idx <= math.min(bar_index, 4500)\r
        float oT = high[idx]\r
        float oB = low[idx]\r
        float oM = math.avg(oT, oB)\r
        int t0 = time[idx]\r
        int dirVal = bull_ ? 1 : -1\r
        // Deduplicate overlapping primary OBs of same polarity (retain freshest)\r
        if obList.size() > 0\r
            for k = obList.size() - 1 to 0\r
                ZoneObj ex = obList.get(k)\r
                if ex.state < 2 and ex.dir == dirVal\r
                    if f_overlapRatio(oT, oB, ex.top, ex.bot) >= 0.45\r
                        ZoneObj dead = obList.remove(k)\r
                        dead.destroy()\r
        float rv = (na(volume[idx]) or na(volSma[idx]) or volSma[idx] <= 0) ? na : volume[idx] / volSma[idx]\r
        string tag = (bull_ ? "OB+" : "OB-") + (na(rv) ? "" : " " + str.tostring(rv, "#.0") + "x")\r
        color c = bull_ ? colBull : colBear\r
        box bx = showOB ? box.new(t0, oT, zoneExtT, oB, xloc = xloc.bar_time, border_color = color.new(c, 20), border_width = 1, bgcolor = color.new(c, 86)) : box(na)\r
        line ml = showOB ? line.new(t0, oM, zoneExtT, oM, xloc = xloc.bar_time, color = color.new(c, 55), style = line.style_dotted, width = 1) : line(na)\r
        label lb = showOB ? label.new(zoneExtT, oM, tag, xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = color.new(c, 5), size = lblSize) : label(na)\r
        obList.push(ZoneObj.new(bx, ml, lb, oT, oB, dirVal, 0))\r
\r
f_liqExists(float lvl, int dir_) =>\r
    bool found = false\r
    for lq in lqList\r
        if lq.dir == dir_ and math.abs(lq.price - lvl) <= baseAtr * eqTol * 2.2\r
            found := true\r
            break\r
    found\r
\r
// ── 8. PROMOTE MECHANICAL PIVOTS TO SWING / 2ND-WAVE / IDM / LIQ ──\r
if newPivotHigh\r
    bool isMajorH = pivHighAmp >= atr * swingAtr or pivHighSpan >= 8 or sDir == 0\r
    if showLiq and histH.size() > 0\r
        for j = histH.size() - 1 to 0\r
            PivotRef ref = histH.get(j)\r
            if math.abs(pivHighP - ref.price) <= baseAtr * eqTol and pivHighT > ref.t\r
                float lvl = math.max(pivHighP, ref.price)\r
                if not f_liqExists(lvl, 1)\r
                    line ln = line.new(ref.t, lvl, zoneExtT, lvl, xloc = xloc.bar_time, color = color.new(colBear, 20), style = line.style_dotted, width = 1)\r
                    label lb = label.new(zoneExtT, lvl, "EQH · BSL", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = color.new(colBear, 5), size = lblSize)\r
                    lqList.push(LiqObj.new(ln, lb, lvl, 1, true))\r
                break\r
    histH.push(PivotRef.new(pivHighP, pivHighT))\r
    if histH.size() > 6\r
        histH.shift()\r
\r
    if sDir == 0\r
        targetHigh := pivHighP\r
        targetHighTime := pivHighT\r
        targetHighBroken := false\r
        targetHighSwept := false\r
        strongHigh := pivHighP\r
        strongHighTime := pivHighT\r
    else if sDir == 1 and isMajorH\r
        if na(targetHigh) or pivHighP >= targetHigh or targetHighBroken\r
            targetHigh := pivHighP\r
            targetHighTime := pivHighT\r
            targetHighBroken := false\r
            targetHighSwept := false\r
            pendLowP := na\r
            chochFloorP := na\r
        else if not na(pendLowP) and pivHighP < targetHigh\r
            chochFloorP := pendLowP\r
            chochFloorT := pendLowT\r
            lhOriginP := pivHighP\r
            lhOriginT := pivHighT\r
            lhOriginBar := pivHighBar\r
    else if sDir == -1 and isMajorH\r
        if not na(strongHigh) and pivHighP < strongHigh\r
            pendHighP := pivHighP\r
            pendHighT := pivHighT\r
            if not targetLowBroken\r
                idmPrice := pivHighP\r
                idmTime := pivHighT\r
                idmDir := -1\r
                idmSwept := false\r
                if showIdm\r
                    if not na(idmLine)\r
                        line.delete(idmLine)\r
                    if not na(idmLabel)\r
                        label.delete(idmLabel)\r
                    idmLine := line.new(pivHighT, pivHighP, zoneExtT, pivHighP, xloc = xloc.bar_time, color = color.new(colGold, 25), style = line.style_dotted, width = 1)\r
                    idmLabel := label.new(zoneExtT, pivHighP, "IDM", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = colGold, size = lblSize)\r
\r
if newPivotLow\r
    bool isMajorL = pivLowAmp >= atr * swingAtr or pivLowSpan >= 8 or sDir == 0\r
    if showLiq and histL.size() > 0\r
        for j = histL.size() - 1 to 0\r
            PivotRef ref = histL.get(j)\r
            if math.abs(pivLowP - ref.price) <= baseAtr * eqTol and pivLowT > ref.t\r
                float lvl = math.min(pivLowP, ref.price)\r
                if not f_liqExists(lvl, -1)\r
                    line ln = line.new(ref.t, lvl, zoneExtT, lvl, xloc = xloc.bar_time, color = color.new(colBull, 20), style = line.style_dotted, width = 1)\r
                    label lb = label.new(zoneExtT, lvl, "EQL · SSL", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = color.new(colBull, 5), size = lblSize)\r
                    lqList.push(LiqObj.new(ln, lb, lvl, -1, true))\r
                break\r
    histL.push(PivotRef.new(pivLowP, pivLowT))\r
    if histL.size() > 6\r
        histL.shift()\r
\r
    if sDir == 0\r
        targetLow := pivLowP\r
        targetLowTime := pivLowT\r
        targetLowBroken := false\r
        targetLowSwept := false\r
        strongLow := pivLowP\r
        strongLowTime := pivLowT\r
    else if sDir == -1 and isMajorL\r
        if na(targetLow) or pivLowP <= targetLow or targetLowBroken\r
            targetLow := pivLowP\r
            targetLowTime := pivLowT\r
            targetLowBroken := false\r
            targetLowSwept := false\r
            pendHighP := na\r
            chochCeilP := na\r
        else if not na(pendHighP) and pivLowP > targetLow\r
            chochCeilP := pendHighP\r
            chochCeilT := pendHighT\r
            hlOriginP := pivLowP\r
            hlOriginT := pivLowT\r
            hlOriginBar := pivLowBar\r
    else if sDir == 1 and isMajorL\r
        if not na(strongLow) and pivLowP > strongLow\r
            pendLowP := pivLowP\r
            pendLowT := pivLowT\r
            if not targetHighBroken\r
                idmPrice := pivLowP\r
                idmTime := pivLowT\r
                idmDir := 1\r
                idmSwept := false\r
                if showIdm\r
                    if not na(idmLine)\r
                        line.delete(idmLine)\r
                    if not na(idmLabel)\r
                        label.delete(idmLabel)\r
                    idmLine := line.new(pivLowT, pivLowP, zoneExtT, pivLowP, xloc = xloc.bar_time, color = color.new(colGold, 25), style = line.style_dotted, width = 1)\r
                    idmLabel := label.new(zoneExtT, pivLowP, "IDM", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = colGold, size = lblSize)\r
\r
// Maintain Active IDM & Check Sweep\r
if not na(idmPrice) and not idmSwept\r
    if not na(idmLine)\r
        line.set_x2(idmLine, zoneExtT)\r
    if not na(idmLabel)\r
        label.set_x(idmLabel, zoneExtT)\r
    if barstate.isconfirmed\r
        bool sweptNow = (idmDir == 1 and low < idmPrice) or (idmDir == -1 and high > idmPrice)\r
        if sweptNow\r
            idmSwept := true\r
            evIdmSweep := true\r
            if idmDir == 1\r
                lastSellSweepBar := bar_index\r
            else\r
                lastBuySweepBar := bar_index\r
            if not na(idmLine)\r
                line.set_x2(idmLine, time + barMs)\r
                line.set_color(idmLine, color.new(colMute, 60))\r
            if not na(idmLabel)\r
                label.set_x(idmLabel, time + barMs)\r
                label.set_text(idmLabel, "IDM ✕")\r
                label.set_textcolor(idmLabel, color.new(colMute, 35))\r
\r
// ── 9. STRUCTURE BREAKS (NON-REPAINTING + CLEAN STATE RESET) ────\r
if barstate.isconfirmed\r
    // A. Bullish Break Evaluation\r
    bool bullByStrong = sDir == -1 and not na(strongHigh) and close > strongHigh\r
    bool bullBy2Wave = sDir == -1 and not bullByStrong and not na(chochCeilP) and close > chochCeilP\r
    bool bullByBos = sDir != -1 and not na(targetHigh) and not targetHighBroken and close > targetHigh\r
\r
    if bullByStrong or bullBy2Wave or bullByBos\r
        bool isCh = bullByStrong or bullBy2Wave\r
        float brkLvl = bullByStrong ? strongHigh : bullBy2Wave ? chochCeilP : targetHigh\r
        int brkTime = bullByStrong ? strongHighTime : bullBy2Wave ? chochCeilT : targetHighTime\r
        float newStrL = bullBy2Wave ? nz(hlOriginP, low) : bullByStrong ? nz(impMinLow, low) : nz(pbLowP, low)\r
        int newStrLT = bullBy2Wave ? nz(hlOriginT, time) : bullByStrong ? nz(impMinTime, time) : nz(pbLowT, time)\r
        int origBar = bullBy2Wave ? hlOriginBar : bullByStrong ? impMinBar : pbLowBar\r
\r
        if isCh\r
            evChochBull := true\r
            lastEvent := "CHoCH ↑"\r
        else\r
            evBosBull := true\r
            lastEvent := "BOS ↑"\r
        if showSwing and not na(brkTime)\r
            line sl = line.new(brkTime, brkLvl, time, brkLvl, xloc = xloc.bar_time, color = color.new(colBull, 0), width = isCh ? 2 : 1, style = isCh ? line.style_dashed : line.style_solid)\r
            label sb = label.new(f_midTime(brkTime, time), brkLvl, isCh ? "CHoCH" : "BOS", xloc = xloc.bar_time, style = label.style_label_down, color = color.new(color.black, 100), textcolor = colBull, size = lblSize)\r
            stList.push(StructObj.new(sl, sb))\r
        f_makeOB(true, origBar)\r
\r
        if not na(idmLine)\r
            line.delete(idmLine)\r
            idmLine := na\r
        if not na(idmLabel)\r
            label.delete(idmLabel)\r
            idmLabel := na\r
        idmPrice := na\r
        idmTime := na\r
        idmDir := 0\r
        idmSwept := false\r
\r
        wasInBullOte := false\r
        wasInBearOte := false\r
        strongLow := newStrL\r
        strongLowTime := newStrLT\r
        sDir := 1\r
        targetHigh := na\r
        targetHighTime := na\r
        targetHighBroken := true\r
        targetHighSwept := false\r
        targetLow := na\r
        targetLowTime := na\r
        pendLowP := na\r
        chochFloorP := na\r
        pendHighP := na\r
        chochCeilP := na\r
        impMaxHigh := high\r
        impMaxTime := time\r
        impMaxBar := bar_index\r
        pbLowP := low\r
        pbLowT := time\r
        pbLowBar := bar_index\r
\r
    // B. Bearish Break Evaluation\r
    bool bearByStrong = sDir == 1 and not na(strongLow) and close < strongLow\r
    bool bearBy2Wave = sDir == 1 and not bearByStrong and not na(chochFloorP) and close < chochFloorP\r
    bool bearByBos = sDir != 1 and not na(targetLow) and not targetLowBroken and close < targetLow\r
\r
    if bearByStrong or bearBy2Wave or bearByBos\r
        bool isCh = bearByStrong or bearBy2Wave\r
        float brkLvl = bearByStrong ? strongLow : bearBy2Wave ? chochFloorP : targetLow\r
        int brkTime = bearByStrong ? strongLowTime : bearBy2Wave ? chochFloorT : targetLowTime\r
        float newStrH = bearBy2Wave ? nz(lhOriginP, high) : bearByStrong ? nz(impMaxHigh, high) : nz(pbHighP, high)\r
        int newStrHT = bearBy2Wave ? nz(lhOriginT, time) : bearByStrong ? nz(impMaxTime, time) : nz(pbHighT, time)\r
        int origBar = bearBy2Wave ? lhOriginBar : bearByStrong ? impMaxBar : pbHighBar\r
\r
        if isCh\r
            evChochBear := true\r
            lastEvent := "CHoCH ↓"\r
        else\r
            evBosBear := true\r
            lastEvent := "BOS ↓"\r
        if showSwing and not na(brkTime)\r
            line sl = line.new(brkTime, brkLvl, time, brkLvl, xloc = xloc.bar_time, color = color.new(colBear, 0), width = isCh ? 2 : 1, style = isCh ? line.style_dashed : line.style_solid)\r
            label sb = label.new(f_midTime(brkTime, time), brkLvl, isCh ? "CHoCH" : "BOS", xloc = xloc.bar_time, style = label.style_label_up, color = color.new(color.black, 100), textcolor = colBear, size = lblSize)\r
            stList.push(StructObj.new(sl, sb))\r
        f_makeOB(false, origBar)\r
\r
        if not na(idmLine)\r
            line.delete(idmLine)\r
            idmLine := na\r
        if not na(idmLabel)\r
            label.delete(idmLabel)\r
            idmLabel := na\r
        idmPrice := na\r
        idmTime := na\r
        idmDir := 0\r
        idmSwept := false\r
\r
        wasInBullOte := false\r
        wasInBearOte := false\r
        strongHigh := newStrH\r
        strongHighTime := newStrHT\r
        sDir := -1\r
        targetLow := na\r
        targetLowTime := na\r
        targetLowBroken := true\r
        targetLowSwept := false\r
        targetHigh := na\r
        targetHighTime := na\r
        pendHighP := na\r
        chochCeilP := na\r
        pendLowP := na\r
        chochFloorP := na\r
        impMinLow := low\r
        impMinTime := time\r
        impMinBar := bar_index\r
        pbHighP := high\r
        pbHighT := time\r
        pbHighBar := bar_index\r
\r
    // C. Internal Structure (CISD / iBOS)\r
    if not na(intHigh) and not intHighBroken and close > intHigh\r
        if showInt\r
            inLabels.push(label.new(time, intHigh, iDir == -1 ? "cisd↑" : "ibos↑", xloc = xloc.bar_time, style = label.style_label_down, color = color.new(color.black, 100), textcolor = color.new(colBull, 25), size = subLblSize))\r
        iDir := 1\r
        intHighBroken := true\r
    if not na(intLow) and not intLowBroken and close < intLow\r
        if showInt\r
            inLabels.push(label.new(time, intLow, iDir == 1 ? "cisd↓" : "ibos↓", xloc = xloc.bar_time, style = label.style_label_up, color = color.new(color.black, 100), textcolor = color.new(colBear, 25), size = subLblSize))\r
        iDir := -1\r
        intLowBroken := true\r
\r
    // D. Single-Swing Liquidity Sweeps (Weightless Minimalist Style)\r
    if not na(targetHigh) and not targetHighBroken and not targetHighSwept and high > targetHigh and close < targetHigh and bar_index - lastSweepLabBar >= 6\r
        evSweepBuy := true\r
        targetHighSwept := true\r
        lastSweepLabBar := bar_index\r
        lastBuySweepBar := bar_index\r
        if showLiq\r
            swLabels.push(label.new(time, high, "✕ BSL", xloc = xloc.bar_time, style = label.style_label_down, color = color.new(color.black, 100), textcolor = color.new(colBear, 5), size = lblSize))\r
    if not na(targetLow) and not targetLowBroken and not targetLowSwept and low < targetLow and close > targetLow and bar_index - lastSweepLabBar >= 6\r
        evSweepSell := true\r
        targetLowSwept := true\r
        lastSweepLabBar := bar_index\r
        lastSellSweepBar := bar_index\r
        if showLiq\r
            swLabels.push(label.new(time, low, "✕ SSL", xloc = xloc.bar_time, style = label.style_label_up, color = color.new(color.black, 100), textcolor = color.new(colBull, 5), size = lblSize))\r
\r
// ── 10. EQUAL LEVEL LIFECYCLE + STALE SWEEP PURGE ───────────────\r
for lq in lqList\r
    if lq.active\r
        line.set_x2(lq.ln, zoneExtT)\r
        label.set_x(lq.lbl, zoneExtT)\r
        if barstate.isconfirmed\r
            if lq.dir == 1\r
                if high > lq.price and close < lq.price\r
                    line.set_x2(lq.ln, time + barMs)\r
                    line.set_color(lq.ln, color.new(colMute, 60))\r
                    line.set_style(lq.ln, line.style_dashed)\r
                    label.set_x(lq.lbl, time + barMs)\r
                    label.set_text(lq.lbl, "EQH ✕")\r
                    label.set_textcolor(lq.lbl, color.new(colMute, 35))\r
                    lq.active := false\r
                    evSweepBuy := true\r
                    lastBuySweepBar := bar_index\r
                else if close > lq.price\r
                    line.set_x2(lq.ln, time)\r
                    line.set_color(lq.ln, color.new(colMute, 78))\r
                    label.set_text(lq.lbl, "")\r
                    lq.active := false\r
            else\r
                if low < lq.price and close > lq.price\r
                    line.set_x2(lq.ln, time + barMs)\r
                    line.set_color(lq.ln, color.new(colMute, 60))\r
                    line.set_style(lq.ln, line.style_dashed)\r
                    label.set_x(lq.lbl, time + barMs)\r
                    label.set_text(lq.lbl, "EQL ✕")\r
                    label.set_textcolor(lq.lbl, color.new(colMute, 35))\r
                    lq.active := false\r
                    evSweepSell := true\r
                    lastSellSweepBar := bar_index\r
                else if close < lq.price\r
                    line.set_x2(lq.ln, time)\r
                    line.set_color(lq.ln, color.new(colMute, 78))\r
                    label.set_text(lq.lbl, "")\r
                    lq.active := false\r
\r
int inactiveCnt = 0\r
if lqList.size() > 0\r
    for i = lqList.size() - 1 to 0\r
        if not lqList.get(i).active\r
            inactiveCnt += 1\r
            if inactiveCnt > keepSwept\r
                LiqObj dead = lqList.remove(i)\r
                dead.destroy()\r
\r
// ── 11. DECOUPLED FVG + WIREFRAME IFVG ENGINE ───────────────────\r
bool rawBullG = bar_index >= 2 and low > high[2] and (low - high[2]) >= atr * fvgMinAtr\r
bool rawBearG = bar_index >= 2 and high < low[2] and (low[2] - high) >= atr * fvgMinAtr\r
\r
if barstate.isconfirmed and (rawBullG or rawBearG)\r
    float gT = rawBullG ? low : low[2]\r
    float gB = rawBullG ? high[2] : high\r
    float gM = math.avg(gT, gB)\r
    color gC = rawBullG ? colBull : colBear\r
    box fb = showFvg ? box.new(time[2], gT, zoneExtT, gB, xloc = xloc.bar_time, border_color = color.new(gC, 65), border_width = 1, bgcolor = color.new(gC, 92)) : box(na)\r
    line fm = showFvg ? line.new(time[2], gM, zoneExtT, gM, xloc = xloc.bar_time, color = color.new(gC, 70), style = line.style_dotted, width = 1) : line(na)\r
    label fl = showFvg ? label.new(zoneExtT, gM, rawBullG ? "FVG+" : "FVG-", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = color.new(gC, 30), size = lblSize) : label(na)\r
    fvgList.push(ZoneObj.new(fb, fm, fl, gT, gB, rawBullG ? 1 : -1, 0))\r
\r
if fvgList.size() > 0\r
    for i = fvgList.size() - 1 to 0\r
        ZoneObj fg = fvgList.get(i)\r
        if not na(fg.bx)\r
            box.set_right(fg.bx, zoneExtT)\r
        if not na(fg.midL)\r
            line.set_x2(fg.midL, zoneExtT)\r
        if not na(fg.lbl)\r
            label.set_x(fg.lbl, zoneExtT)\r
        bool killed = false\r
        if barstate.isconfirmed\r
            if fg.state == 0 and fg.dir == 1 and close < fg.bot\r
                if showInv and keepInv > 0\r
                    fg.dir := -1\r
                    fg.state := 1\r
                    evInvFvg := true\r
                    if not na(fg.bx)\r
                        box.set_bgcolor(fg.bx, color.new(colBB, 100))\r
                        box.set_border_color(fg.bx, color.new(colBB, 48))\r
                        box.set_border_style(fg.bx, line.style_dotted)\r
                    if not na(fg.midL)\r
                        line.delete(fg.midL)\r
                        fg.midL := line(na)\r
                    if not na(fg.lbl)\r
                        label.set_text(fg.lbl, "IFVG-")\r
                        label.set_textcolor(fg.lbl, color.new(colBB, 25))\r
                else\r
                    killed := true\r
            else if fg.state == 0 and fg.dir == -1 and close > fg.top\r
                if showInv and keepInv > 0\r
                    fg.dir := 1\r
                    fg.state := 1\r
                    evInvFvg := true\r
                    if not na(fg.bx)\r
                        box.set_bgcolor(fg.bx, color.new(colBB, 100))\r
                        box.set_border_color(fg.bx, color.new(colBB, 48))\r
                        box.set_border_style(fg.bx, line.style_dotted)\r
                    if not na(fg.midL)\r
                        line.delete(fg.midL)\r
                        fg.midL := line(na)\r
                    if not na(fg.lbl)\r
                        label.set_text(fg.lbl, "IFVG+")\r
                        label.set_textcolor(fg.lbl, color.new(colBB, 25))\r
                else\r
                    killed := true\r
            else if fg.state == 1 and fg.dir == -1 and close > fg.top\r
                killed := true\r
            else if fg.state == 1 and fg.dir == 1 and close < fg.bot\r
                killed := true\r
        if killed\r
            ZoneObj dead = fvgList.remove(i)\r
            dead.destroy()\r
\r
// ── 12. OB -> DEDUPLICATED BREAKER BLOCK LIFECYCLE ──────────────\r
if obList.size() > 0\r
    for i = obList.size() - 1 to 0\r
        ZoneObj ob = obList.get(i)\r
        if not na(ob.bx)\r
            box.set_right(ob.bx, zoneExtT)\r
        if not na(ob.midL)\r
            line.set_x2(ob.midL, zoneExtT)\r
        if not na(ob.lbl)\r
            label.set_x(ob.lbl, zoneExtT)\r
\r
        bool killed = false\r
        if barstate.isconfirmed\r
            if ob.dir == 1\r
                if close < ob.bot\r
                    if ob.state < 2 and showBB and keepBB > 0\r
                        bool dupBB = false\r
                        for k = 0 to obList.size() - 1\r
                            if k != i\r
                                ZoneObj other = obList.get(k)\r
                                if other.state >= 2 and other.dir == -1 and f_overlapRatio(ob.top, ob.bot, other.top, other.bot) >= 0.45\r
                                    dupBB := true\r
                                    break\r
                        if dupBB\r
                            killed := true\r
                        else\r
                            ob.dir := -1\r
                            ob.state := 2\r
                            if not na(ob.bx)\r
                                box.set_bgcolor(ob.bx, color.new(colBB, 92))\r
                                box.set_border_color(ob.bx, color.new(colBB, 32))\r
                                box.set_border_style(ob.bx, line.style_dashed)\r
                            if not na(ob.midL)\r
                                line.set_color(ob.midL, color.new(colBB, 65))\r
                            if not na(ob.lbl)\r
                                label.set_text(ob.lbl, "BB-")\r
                                label.set_textcolor(ob.lbl, color.new(colBB, 15))\r
                    else\r
                        killed := true\r
                else if low <= ob.top\r
                    if ob.state == 0 or ob.state == 2\r
                        ob.state := ob.state + 1\r
                        evObTouchB := true\r
                        if not na(ob.bx)\r
                            box.set_bgcolor(ob.bx, color.new(ob.state >= 2 ? colBB : colBull, ob.state >= 2 ? 88 : 80))\r
            else\r
                if close > ob.top\r
                    if ob.state < 2 and showBB and keepBB > 0\r
                        bool dupBB = false\r
                        for k = 0 to obList.size() - 1\r
                            if k != i\r
                                ZoneObj other = obList.get(k)\r
                                if other.state >= 2 and other.dir == 1 and f_overlapRatio(ob.top, ob.bot, other.top, other.bot) >= 0.45\r
                                    dupBB := true\r
                                    break\r
                        if dupBB\r
                            killed := true\r
                        else\r
                            ob.dir := 1\r
                            ob.state := 2\r
                            if not na(ob.bx)\r
                                box.set_bgcolor(ob.bx, color.new(colBB, 92))\r
                                box.set_border_color(ob.bx, color.new(colBB, 32))\r
                                box.set_border_style(ob.bx, line.style_dashed)\r
                            if not na(ob.midL)\r
                                line.set_color(ob.midL, color.new(colBB, 65))\r
                            if not na(ob.lbl)\r
                                label.set_text(ob.lbl, "BB+")\r
                                label.set_textcolor(ob.lbl, color.new(colBB, 15))\r
                    else\r
                        killed := true\r
                else if high >= ob.bot\r
                    if ob.state == 0 or ob.state == 2\r
                        ob.state := ob.state + 1\r
                        evObTouchS := true\r
                        if not na(ob.bx)\r
                            box.set_bgcolor(ob.bx, color.new(ob.state >= 2 ? colBB : colBear, ob.state >= 2 ? 88 : 80))\r
        if killed\r
            ZoneObj dead = obList.remove(i)\r
            dead.destroy()\r
\r
// ── 13. INDEPENDENT TIER MEMORY CAPS (DRY FIFO MANAGER) ─────────\r
while stList.size() > keepStruct\r
    StructObj dead = stList.shift()\r
    dead.destroy()\r
\r
while inLabels.size() > keepStruct\r
    label.delete(inLabels.shift())\r
\r
f_capZoneTier(obList, 2, false, keepOB)\r
f_capZoneTier(obList, 2, true, keepBB)\r
f_capZoneTier(fvgList, 1, false, keepFvg)\r
f_capZoneTier(fvgList, 1, true, keepInv)\r
\r
while f_countActiveLiq(lqList) > keepLiq\r
    int delIdx = -1\r
    for i = 0 to lqList.size() - 1\r
        if lqList.get(i).active\r
            delIdx := i\r
            break\r
    if delIdx >= 0\r
        LiqObj dead = lqList.remove(delIdx)\r
        dead.destroy()\r
    else\r
        break\r
\r
while swLabels.size() > math.max(2, keepSwept)\r
    label.delete(swLabels.shift())\r
\r
// ── 14. DEALING RANGE, CONFIGURABLE OTE, ALERTS & LAYOUT ────────\r
float dealHigh = sDir == 1 ? math.max(nz(targetHigh, impMaxHigh), nz(impMaxHigh, high)) : sDir == -1 ? strongHigh : targetHigh\r
float dealLow = sDir == 1 ? strongLow : sDir == -1 ? math.min(nz(targetLow, impMinLow), nz(impMinLow, low)) : targetLow\r
float dealRng = (not na(dealHigh) and not na(dealLow) and dealHigh > dealLow) ? (dealHigh - dealLow) : na\r
float pdPos = not na(dealRng) ? math.max(0.0, math.min(1.0, (close - dealLow) / dealRng)) : na\r
\r
float bullOteTop = not na(dealRng) ? (dealHigh - dealRng * oteMin) : na\r
float bullOteBot = not na(dealRng) ? (dealHigh - dealRng * oteMax) : na\r
float bearOteTop = not na(dealRng) ? (dealLow + dealRng * oteMax) : na\r
float bearOteBot = not na(dealRng) ? (dealLow + dealRng * oteMin) : na\r
\r
bool inBullOte = sDir == 1 and not na(dealRng) and close <= bullOteTop and close >= bullOteBot\r
bool inBearOte = sDir == -1 and not na(dealRng) and close >= bearOteBot and close <= bearOteTop\r
\r
// Edge-Triggered Anti-Spam OTE Entry Alerts\r
bool useWickOte = oteAlertBy == "Wick Touch (Realtime)"\r
bool rawOteBull = sDir == 1 and not na(dealRng) and (useWickOte ? (low <= bullOteTop and high >= bullOteBot) : inBullOte)\r
bool rawOteBear = sDir == -1 and not na(dealRng) and (useWickOte ? (high >= bearOteBot and low <= bearOteTop) : inBearOte)\r
bool justBroke = evBosBull or evBosBear or evChochBull or evChochBear\r
bool evOteBull = not justBroke and rawOteBull and not wasInBullOte and (useWickOte or barstate.isconfirmed)\r
bool evOteBear = not justBroke and rawOteBear and not wasInBearOte and (useWickOte or barstate.isconfirmed)\r
\r
if barstate.isconfirmed\r
    wasInBullOte := rawOteBull\r
    wasInBearOte := rawOteBear\r
\r
if barstate.islast\r
    // A. Scale-Aware Right-Margin Label Anti-Collision Pass (Priority: OB > BB > Liq/IDM > FVG > IFVG)\r
    float minSep = math.max(math.max(baseAtr * 0.55, visRng * 0.026) * sepMult, syminfo.mintick * 10.0)\r
    array<float> usedY = array.new<float>()\r
\r
    for ob in obList\r
        if ob.state < 2 and not na(ob.lbl)\r
            label.set_y(ob.lbl, f_resolveY(math.avg(ob.top, ob.bot), usedY, minSep))\r
    for ob in obList\r
        if ob.state >= 2 and not na(ob.lbl)\r
            label.set_y(ob.lbl, f_resolveY(math.avg(ob.top, ob.bot), usedY, minSep))\r
    for lq in lqList\r
        if lq.active and not na(lq.lbl)\r
            label.set_y(lq.lbl, f_resolveY(lq.price, usedY, minSep))\r
    if not na(idmPrice) and not idmSwept and not na(idmLabel)\r
        label.set_y(idmLabel, f_resolveY(idmPrice, usedY, minSep))\r
    for fg in fvgList\r
        if fg.state == 0 and not na(fg.lbl)\r
            label.set_y(fg.lbl, f_resolveY(math.avg(fg.top, fg.bot), usedY, minSep))\r
    for fg in fvgList\r
        if fg.state == 1 and not na(fg.lbl)\r
            label.set_y(fg.lbl, f_resolveY(math.avg(fg.top, fg.bot), usedY, minSep))\r
\r
    // B. P/D + Configurable OTE Ruler in Dedicated Right Lane\r
    while pdB.size() > 0\r
        box.delete(pdB.shift())\r
    while pdL.size() > 0\r
        line.delete(pdL.shift())\r
    while pdT.size() > 0\r
        label.delete(pdT.shift())\r
    if showPd and not na(dealRng)\r
        float eq = math.avg(dealHigh, dealLow)\r
        float oteTop = sDir == -1 ? bearOteTop : bullOteTop\r
        float oteBot = sDir == -1 ? bearOteBot : bullOteBot\r
        color oteCol = sDir == -1 ? colBear : colBull\r
        pdL.push(line.new(rulerStart, dealHigh, rulerStart, dealLow, xloc = xloc.bar_time, color = color.new(colMute, 55), style = line.style_solid, width = 1))\r
        pdL.push(line.new(rulerStart, dealHigh, rulerEnd, dealHigh, xloc = xloc.bar_time, color = color.new(colBear, 25), style = line.style_solid, width = 1))\r
        pdL.push(line.new(rulerStart, eq, rulerEnd, eq, xloc = xloc.bar_time, color = color.new(colMute, 15), style = line.style_dashed, width = 1))\r
        pdL.push(line.new(rulerStart, dealLow, rulerEnd, dealLow, xloc = xloc.bar_time, color = color.new(colBull, 25), style = line.style_solid, width = 1))\r
        pdB.push(box.new(rulerStart, oteTop, rulerEnd, oteBot, xloc = xloc.bar_time, border_color = color.new(colGold, 35), border_style = line.style_dotted, bgcolor = color.new(oteCol, 86)))\r
        pdT.push(label.new(rulerEnd, dealHigh, "PREM", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = color.new(colBear, 5), size = lblSize))\r
        pdT.push(label.new(rulerEnd, eq, "EQ 50%", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = colMute, size = lblSize))\r
        pdT.push(label.new(rulerEnd, math.avg(oteTop, oteBot), "OTE", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = colGold, size = lblSize))\r
        pdT.push(label.new(rulerEnd, dealLow, "DISC", xloc = xloc.bar_time, style = label.style_label_left, color = color.new(color.black, 100), textcolor = color.new(colBull, 5), size = lblSize))\r
\r
    // C. Protected Strong Anchor\r
    if not na(protLine)\r
        line.delete(protLine)\r
    if not na(protLabel)\r
        label.delete(protLabel)\r
    if showStrong\r
        int protEnd = time + barMs * 2\r
        if sDir == 1 and not na(strongLow) and not na(strongLowTime)\r
            protLine := line.new(strongLowTime, strongLow, protEnd, strongLow, xloc = xloc.bar_time, color = color.new(colBull, 35), style = line.style_dashed, width = 1)\r
            protLabel := label.new(protEnd, strongLow, "STRONG LOW", xloc = xloc.bar_time, style = label.style_label_up, color = color.new(color.black, 100), textcolor = color.new(colBull, 15), size = lblSize)\r
        else if sDir == -1 and not na(strongHigh) and not na(strongHighTime)\r
            protLine := line.new(strongHighTime, strongHigh, protEnd, strongHigh, xloc = xloc.bar_time, color = color.new(colBear, 35), style = line.style_dashed, width = 1)\r
            protLabel := label.new(protEnd, strongHigh, "STRONG HIGH", xloc = xloc.bar_time, style = label.style_label_down, color = color.new(color.black, 100), textcolor = color.new(colBear, 15), size = lblSize)\r
\r
    // D. Institutional Balance Range\r
    if not na(balBox)\r
        box.delete(balBox)\r
    if showBal and not na(balHigh) and not na(balLow) and not na(balTime)\r
        balBox := box.new(balTime, balHigh, zoneExtT, balLow, xloc = xloc.bar_time, border_color = color.new(colBal, 55), border_style = line.style_dashed, border_width = 1, bgcolor = color.new(colBal, 94), text = "BALANCE", text_size = lblSize, text_color = color.new(colBal, 35), text_halign = text.align_left, text_valign = text.align_top)\r
\r
// ── 15. BILINGUAL TELEMETRY HUD & MARKET INTERPRETATION ─────────\r
bool demandNear = false\r
bool supplyNear = false\r
int cntOBBull = 0\r
int cntOBBear = 0\r
int cntBB = 0\r
\r
for ob in obList\r
    if ob.state >= 2\r
        cntBB += 1\r
    else if ob.dir == 1\r
        cntOBBull += 1\r
    else\r
        cntOBBear += 1\r
    if ob.dir == 1 and close >= ob.bot - atr * 0.5 and close <= ob.top + atr * 3.0\r
        demandNear := true\r
    if ob.dir == -1 and close <= ob.top + atr * 0.5 and close >= ob.bot - atr * 3.0\r
        supplyNear := true\r
\r
bool bullFvgNear = false\r
bool bearFvgNear = false\r
int cntFvg = 0\r
int cntIfvg = 0\r
for fg in fvgList\r
    if fg.state == 0\r
        cntFvg += 1\r
    else\r
        cntIfvg += 1\r
    if fg.dir == 1 and close >= fg.bot - atr * 0.5 and close <= fg.top + atr * 3.5\r
        bullFvgNear := true\r
    if fg.dir == -1 and close <= fg.top + atr * 0.5 and close >= fg.bot - atr * 3.5\r
        bearFvgNear := true\r
\r
bool sellSweptRecent = bar_index - lastSellSweepBar <= sweepDecay\r
bool buySweptRecent = bar_index - lastBuySweepBar <= sweepDecay\r
string liqStatus = sellSweptRecent and lastSellSweepBar >= lastBuySweepBar ? (isZh ? "賣方已獵殺 (SSL)" : "SSL Swept") : buySweptRecent ? (isZh ? "買方已獵殺 (BSL)" : "BSL Swept") : (isZh ? "靜置待獵殺" : "Resting")\r
\r
int alignScore = 0\r
if sDir != 0 and not na(pdPos)\r
    bool bullBias = sDir == 1\r
    alignScore += (htfValid ? (htfDir == sDir) : (iDir == sDir)) ? 20 : 0\r
    alignScore += ((bullBias and pdPos <= 0.5) or (not bullBias and pdPos >= 0.5)) ? 20 : 0\r
    alignScore += (inBullOte or inBearOte) ? 10 : 0\r
    alignScore += (bullBias ? demandNear : supplyNear) ? 20 : 0\r
    alignScore += (bullBias ? bullFvgNear : bearFvgNear) ? 10 : 0\r
    alignScore += (bullBias ? (sellSweptRecent or (idmSwept and idmDir == 1)) : (buySweptRecent or (idmSwept and idmDir == -1))) ? 10 : 0\r
    alignScore += (bullBias ? (sellExhausted or iDir == 1) : (buyExhausted or iDir == -1)) ? 10 : 0\r
\r
string flowTxt = isZh ? "動能平衡" : "Balanced"\r
color flowCol = colMute\r
if sDir == 1\r
    if sellExhausted\r
        flowTxt := isZh ? "賣壓衰竭 · 買盤承接" : "Sell Exhausted · Absorbing"\r
        flowCol := colBull\r
    else if buyExhausted\r
        flowTxt := isZh ? "推升鈍化 · 留意回調" : "Buy Fading · Pullback Risk"\r
        flowCol := colGold\r
    else if stDir == 1\r
        flowTxt := isZh ? "多頭推進中" : "Bullish Expansion"\r
        flowCol := colBull\r
    else\r
        flowTxt := isZh ? "結構回調測試" : "Pullback Retest"\r
        flowCol := colMute\r
else if sDir == -1\r
    if buyExhausted\r
        flowTxt := isZh ? "買壓衰竭 · 賣盤壓制" : "Buy Exhausted · Distributing"\r
        flowCol := colBear\r
    else if sellExhausted\r
        flowTxt := isZh ? "下殺鈍化 · 留意反彈" : "Sell Fading · Bounce Risk"\r
        flowCol := colGold\r
    else if stDir == -1\r
        flowTxt := isZh ? "空頭推進中" : "Bearish Expansion"\r
        flowCol := colBear\r
    else\r
        flowTxt := isZh ? "結構反彈測試" : "Retracement Retest"\r
        flowCol := colMute\r
\r
string readTxt = isZh ? "盤整蓄勢 · 等待結構突破" : "Ranging · Awaiting Break"\r
if sDir == 1\r
    if inBullOte\r
        readTxt := isZh ? "進入 OTE 黃金區 · 觀察 OB 承接反應" : "Inside OTE · Watch Demand Reaction"\r
    else if not na(pdPos) and pdPos <= 0.5\r
        readTxt := sellSweptRecent ? (isZh ? "折價區＋流動性已掃 · 聚焦需求區" : "Discount + Sweep · Focus Demand") : (isZh ? "進入折價區 · 留意 IDM 與需求測試" : "In Discount · Watch IDM & Demand")\r
    else\r
        readTxt := inBalance ? (isZh ? "溢價平衡區震盪 · 靜待回調折價" : "Premium Balance · Wait Discount") : (isZh ? "處於溢價區 · 耐心等待回調折價" : "In Premium · Patience for Discount")\r
else if sDir == -1\r
    if inBearOte\r
        readTxt := isZh ? "進入 OTE 黃金區 · 觀察 OB 壓制反應" : "Inside OTE · Watch Supply Reaction"\r
    else if not na(pdPos) and pdPos >= 0.5\r
        readTxt := buySweptRecent ? (isZh ? "溢價區＋流動性已掃 · 聚焦供給區" : "Premium + Sweep · Focus Supply") : (isZh ? "進入溢價區 · 留意 IDM 與供給測試" : "In Premium · Watch IDM & Supply")\r
    else\r
        readTxt := inBalance ? (isZh ? "折價平衡區震盪 · 靜待反彈溢價" : "Discount Balance · Wait Premium") : (isZh ? "處於折價區 · 耐心等待反彈溢價" : "In Discount · Patience for Premium")\r
\r
string dPos = dashPos == "Top Left" ? position.top_left : dashPos == "Bottom Right" ? position.bottom_right : dashPos == "Bottom Left" ? position.bottom_left : position.top_right\r
string tSize = dashSize == "0.7x (Compact)" ? size.tiny : dashSize == "1.0x (Normal)" ? size.normal : size.small\r
color bgDark = color.new(#0B0E14, 10)\r
color bgHead = color.new(#111827, 4)\r
color bdGlow = color.new(sDir == 1 ? colBull : sDir == -1 ? colBear : colMute, 45)\r
color bdGrid = color.new(#1E293B, 35)\r
color txMain = color.new(#F1F5F9, 0)\r
color txSub = color.new(#94A3B8, 10)\r
\r
var table hud = table.new(dPos, 2, 9, bgcolor = bgDark, frame_color = bdGlow, frame_width = 1, border_color = bdGrid, border_width = 1)\r
\r
if showDash and barstate.islast\r
    string htfStr = not useHtf ? (isZh ? "已關閉" : "Off") : not htfValid ? (isZh ? "請調大 HTF" : "HTF <= Chart") : (htfDir == 1 ? (isZh ? "多頭" : "Bullish") : htfDir == -1 ? (isZh ? "空頭" : "Bearish") : (isZh ? "形成中" : "Forming")) + (na(htfPd) ? "" : (htfPd < 0.5 ? (isZh ? " · 折價" : " · Disc") : (isZh ? " · 溢價" : " · Prem")))\r
    color htfCol = not useHtf ? colMute : not htfValid ? colGold : htfDir == 1 ? colBull : htfDir == -1 ? colBear : txMain\r
\r
    string swStr = (sDir == 1 ? (isZh ? "多頭保護" : "Bull Protected") : sDir == -1 ? (isZh ? "空頭保護" : "Bear Protected") : (isZh ? "形成中" : "Forming")) + " · " + lastEvent\r
    string intStr = iDir == 1 ? (isZh ? "內部多" : "Int Bull") : iDir == -1 ? (isZh ? "內部空" : "Int Bear") : "—"\r
    string idmStr = idmSwept ? (isZh ? "IDM 已掃" : "IDM Swept") : not na(idmPrice) ? (isZh ? "IDM 待掃" : "IDM Active") : (isZh ? "IDM 醞釀中" : "IDM Forming")\r
    color idmCol = idmSwept ? colGold : not na(idmPrice) ? txMain : colMute\r
\r
    string pdStr = na(pdPos) ? "—" : (inBullOte or inBearOte ? (isZh ? "OTE 黃金區 · " : "OTE Zone · ") : pdPos < 0.5 ? (isZh ? "折價區 · " : "Discount · ") : (isZh ? "溢價區 · " : "Premium · ")) + str.tostring(pdPos * 100, "#") + "%"\r
    color pdCol = na(pdPos) ? txMain : (inBullOte or inBearOte) ? colGold : pdPos < 0.5 ? colBull : colBear\r
    color scCol = alignScore >= 80 ? colGold : alignScore >= 60 ? colBull : txMain\r
\r
    table.cell(hud, 0, 0, "◈ SMC OTE PRO [W.AIgo]", bgcolor = bgHead, text_color = colBull, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 0, f_progBar(alignScore), bgcolor = bgHead, text_color = scCol, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 1, isZh ? "HTF 偏向" : "HTF Bias", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 1, htfStr, text_color = htfCol, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 2, isZh ? "主結構 Swing" : "Major Swing", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 2, swStr, text_color = sDir == 1 ? colBull : sDir == -1 ? colBear : txMain, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 3, isZh ? "次結構 / IDM" : "Internal / IDM", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 3, intStr + " · " + idmStr, text_color = idmCol, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 4, isZh ? "波段區間 P/D" : "Dealing Range", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 4, pdStr, text_color = pdCol, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 5, isZh ? "流動性狀態" : "Liquidity", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 5, liqStatus, text_color = (not sellSweptRecent and not buySweptRecent) ? txMain : colGold, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 6, isZh ? "訂單流動能" : "Orderflow", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 6, flowTxt, text_color = flowCol, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 7, isZh ? "活躍區塊" : "Active Zones", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 7, "OB " + str.tostring(cntOBBull) + "/" + str.tostring(cntOBBear) + " · BB " + str.tostring(cntBB) + " · G " + str.tostring(cntFvg) + "+" + str.tostring(cntIfvg), text_color = txMain, text_size = tSize, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 8, isZh ? "盤面解讀" : "Context Read", text_color = txSub, text_size = tSize, text_halign = text.align_left)\r
    table.cell(hud, 1, 8, readTxt, text_color = alignScore >= 80 ? colGold : txMain, text_size = tSize, text_halign = text.align_right)\r
\r
// ── 16. STRUCTURAL, LIQUIDITY & OTE ALERTS ──────────────────────\r
alertcondition(evOteBull or evOteBear, "SMC · OTE Zone Entry (Any)", "Price entered the active dealing range OTE pocket. Monitor OB & liquidity reaction.")\r
alertcondition(evOteBull, "SMC · Bullish OTE Entry", "Price retraced into the bullish discount OTE pocket. Watch demand zones.")\r
alertcondition(evOteBear, "SMC · Bearish OTE Entry", "Price rallied into the bearish premium OTE pocket. Watch supply zones.")\r
alertcondition(evBosBull, "SMC · Bullish BOS", "Confirmed bullish Break of Structure above weak high.")\r
alertcondition(evBosBear, "SMC · Bearish BOS", "Confirmed bearish Break of Structure below weak low.")\r
alertcondition(evChochBull, "SMC · Bullish CHoCH", "Confirmed bullish Change of Character — structure shifted bullish.")\r
alertcondition(evChochBear, "SMC · Bearish CHoCH", "Confirmed bearish Change of Character — structure shifted bearish.")\r
alertcondition(evIdmSweep, "SMC · Inducement (IDM) Swept", "Internal inducement liquidity was swept. Monitor extreme origin zones.")\r
alertcondition(evSweepBuy, "SMC · Buy-Side Liquidity Swept", "Resting buy-side liquidity (BSL / EQH) was swept and rejected.")\r
alertcondition(evSweepSell, "SMC · Sell-Side Liquidity Swept", "Resting sell-side liquidity (SSL / EQL) was swept and rejected.")\r
alertcondition(evInvFvg, "SMC · IFVG Inversion", "Fair Value Gap violated and flipped into a wireframe Inversion FVG.")\r
alertcondition(evObTouchB, "SMC · Demand OB / BB Tap", "Price tapped an active bullish Order Block or Breaker Block.")\r
alertcondition(evObTouchS, "SMC · Supply OB / BB Tap", "Price tapped an active bearish Order Block or Breaker Block.")\r
`,updated:0,author:`win1081402（W.AIgo）`,license:`MPL-2.0`,url:`https://tw.tradingview.com/script/HQd6Ak5N/`,desc:[`SMC 結構（BOS／CHoCH）、訂單塊、FVG、流動性掃單、溢價折價區＋OTE`,`SMC 结构（BOS／CHoCH）、订单块、FVG、流动性扫单、溢价折价区＋OTE`,`SMC structure (BOS/CHoCH), order blocks, FVGs, liquidity sweeps, premium/discount + OTE`]}],vn=e=>e.startsWith(`dev-`),yn=e=>_n.find(t=>t.id===e),bn=2e5,xn=t(()=>({ver:0,errors:{},logs:{},editor:{open:!1,id:null,tab:`editor`,height:320},testerUid:null})),Sn=()=>xn.setState(e=>({ver:e.ver+1})),Cn=new Set,wn=()=>{Sn();for(let e of Cn)try{e()}catch(e){console.error(e)}},Tn=()=>jr.getState().pineScripts||[],En=e=>yn(e)||Tn().find(t=>t.id===e);function Dn(e){if(e.code.length>2e5)throw Error(`程式太長（上限 ${bn/1e3}K 字）`);let t=Tn();if(t.reduce((t,n)=>t+(n.id===e.id?0:n.code.length),0)+e.code.length>15e5||!e.id&&t.length>=100)throw Error(`腳本太多了（最多 100 支、合計 150 萬字），請先刪掉不用的`);let n=(e.id&&!vn(e.id)?e.id:``)||`p`+Date.now().toString(36)+Math.random().toString(36).slice(2,6),r={id:n,name:(e.name||`My script`).slice(0,80),code:e.code,updated:Date.now()},i=t.findIndex(e=>e.id===n);return jr.getState().set({pineScripts:i>=0?t.map(e=>e.id===n?r:e):[r,...t]}),r}function On(e){jr.getState().set({pineScripts:Tn().filter(t=>t.id!==e)})}function kn(e){let t=/^\s*(?:indicator|strategy|study)\s*\(/m.exec(e);if(!t)return``;let n=t.index+t[0].length,r=1,i=``,a=n;for(;n<e.length&&r>0;n++){let t=e[n];i?t===`\\`?n++:t===i&&(i=``):t===`"`||t===`'`?i=t:t===`(`?r++:t===`)`&&r--}let o=e.slice(a,n-1),s=/\btitle\s*=\s*(["'])((?:\\.|(?!\1).)*)\1/.exec(o);if(s)return s[2];let c=/^\s*(["'])((?:\\.|(?!\1).)*)\1/.exec(o);return c?c[2]:``}var An=e=>/^\s*strategy\s*\(/m.test(e),jn=null,Mn=null;function Nn(){return jn?Promise.resolve(jn):Mn||=d(()=>import(`./runtime-Q11XHWs2.js`).then(e=>jn=e),[],import.meta.url)}var Pn=new Map;function Fn(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}var In=e=>[e,e,e];function Ln(e){switch(e){case`linebr`:return{type:`line`,join:!1};case`stepline`:case`stepline_diamond`:return{type:`step`,join:!0};case`steplinebr`:return{type:`step`,join:!1};case`histogram`:return{type:`histogram`,join:!1};case`columns`:return{type:`columns`,join:!1};case`circles`:return{type:`circles`,join:!1};case`cross`:return{type:`cross`,join:!1};case`area`:return{type:`area`,join:!0};case`areabr`:return{type:`area`,join:!1};default:return{type:`line`,join:!0}}}var Rn=[``,`1`,`3`,`5`,`15`,`30`,`60`,`120`,`240`,`360`,`720`,`D`,`3D`,`W`,`M`],zn=e=>e===``?`圖表週期`:/^\d+$/.test(e)?+e>=60&&e%60==0?`${e/60} 小時`:`${e} 分`:e.replace(/^(\d*)D$/,(e,t)=>`${t||1} 天`).replace(/^(\d*)W$/,(e,t)=>`${t||1} 週`).replace(/^(\d*)M$/,(e,t)=>`${t||1} 個月`);function Bn(e){return e.inputs.map(e=>{let t={id:e.id,name:In(e.title||e.id),def:e.def,group:e.group,inline:e.inline,tooltip:e.tooltip,...e.display!=null&&!(e.display&8)?{noLegend:!0}:{}};switch(e.kind){case`int`:case`float`:case`price`:return e.options?{...t,type:`select`,options:e.options.map(e=>({v:e.v,n:In(e.n)}))}:{...t,type:e.kind===`int`?`int`:`float`,min:e.min,max:e.max,step:e.step};case`bool`:return{...t,type:`bool`};case`source`:return{...t,type:`source`,options:v};case`color`:return{...t,type:`color`};case`timeframe`:{let n=e.options?.map(e=>String(e.v))||Rn;return n.includes(String(e.def))||n.unshift(String(e.def)),{...t,type:`select`,options:n.map(e=>({v:e,n:In(zn(e))}))}}case`time`:return{...t,type:`time`};case`string`:case`session`:case`enum`:return e.options?{...t,type:`select`,options:e.options.map(e=>({v:e.v,n:In(e.n)}))}:{...t,type:`text`};default:return{...t,type:`text`}}})}function Vn(e,t,n,r){let i=n?n.title:kn(t.code)||t.name,a=[{id:`_c`,name:In(`—`),type:`line`,color:`#00000000`,carrier:!0}];n&&n.plots.forEach((e,t)=>{let n=Ln(e.style);a.push({id:`p`+t,name:In(e.title),type:n.type,join:n.join,color:e.color?_r(e.color):`rgba(0,0,0,0)`,width:e.width,style:e.linestyle===`dashed`?`dashed`:e.linestyle===`dotted`?`dotted`:`solid`,hidden:!(e.display&1)})});let o=[];return n&&n.hlines.forEach((e,t)=>{e.price!==null&&e.display&1&&o.push({id:`h`+t,name:In(e.title),value:e.price,color:e.color?_r(e.color):`rgba(0,0,0,0)`,style:e.style===`solid`?`solid`:e.style===`dotted`?`dotted`:`dashed`})}),{id:`pine:`+e,name:In(i),short:n?n.shorttitle||n.title:i,cat:`other`,overlay:n?n.overlay:/\boverlay\s*=\s*true/.test(t.code),inputs:n?Bn(n):[],plots:a,hlines:o,precision:n?.precision??void 0,calc:(t,n,r)=>mr(e,t,n,r),prim:()=>new gn,pine:{id:e,strategy:n?n.kind===`strategy`:An(t.code),err:()=>xn.getState().errors[e]||(r?{msg:r,line:0}:null)}}}function Hn(e){let t=e.slice(5),n=En(t);if(!n)return;let r=Pn.get(t);if(r&&r.code===n.code)return r.def;let i={code:n.code,def:Vn(t,n,null,null),meta:null,err:null};return Pn.set(t,i),Nn().then(e=>{let n=En(t);if(!n||n.code!==i.code||Pn.get(t)!==i)return;let r=null,a=null;try{r=e.analyze(n.code)}catch(e){a=e?.message||String(e),Un(t,{msg:a,line:e?.line||0})}r&&Un(t,null),Pn.set(t,{code:n.code,def:Vn(t,n,r,a),meta:r,err:a}),wn()}),i.def}function Un(e,t){let n=xn.getState().errors[e];JSON.stringify(n||null)!==JSON.stringify(t)&&xn.setState(n=>({errors:{...n.errors,[e]:t}}))}function Wn(e){let t=a(e),n=i.find(e=>e.id===t)?.prefix||`BITGET`,r=e.id.includes(`:`)?e.id.split(`:`)[1]:e.id,o=t===`twse`||t===`tpex`,s=e.minMove||10**-(e.pricePrecision||2);return{tickerid:`${n}:${r}`,ticker:r,prefix:n,root:e.base,type:o?e.kind===`etf`?`fund`:`stock`:e.rwa?`stock`:`crypto`,currency:o?`TWD`:e.quote||`USDT`,basecurrency:o?``:e.base,description:e.name||`${e.base} / ${e.quote}`,mintick:s,pricescale:Math.round(1/s),minmove:1,pointvalue:1,timezone:o?`Asia/Taipei`:`Etc/UTC`,session:o?`0900-1330`:`24x7`,volumetype:`base`}}function Gn(e){let t=h(e)||{unit:`m`,n:60},n=t.n;if(t.unit===`S`)return{period:n+`S`,mult:n,unit:`S`,secs:n};if(t.unit===`m`)return{period:String(n),mult:n,unit:`m`,secs:n*60};let r=t.unit===`D`?n*86400:t.unit===`W`?n*604800:n*2592e3;return{period:(n===1?``:String(n))+t.unit,mult:n,unit:t.unit,secs:r}}function Kn(e,t){let n=e.replace(/^HA:/,``),r;if(!n.includes(`:`))r=t.id.includes(`:`)?t.id.split(`:`)[0]+`:`+n:n;else{let[e,t]=n.split(`:`);r=e.toUpperCase()===`BITGET`?t:`${e.toUpperCase()}:${t}`}return o(r)||u(r)}var qn=e=>/^\d+$/.test(e)||/^\d+[SDWM]$/.test(e)?e:`1`+e;function Jn(e,t){let n=e.length,r={n,t:Array(n),tc:Array(n),o:Array(n),h:Array(n),l:Array(n),c:Array(n),v:Array(n)};for(let i=0;i<n;i++){let a=e[i];r.t[i]=a.time,r.o[i]=a.open,r.h[i]=a.high,r.l[i]=a.low,r.c[i]=a.close,r.v[i]=a.volume,r.tc[i]=i+1<n?e[i+1].time:a.time+t}return r}var Yn=new Map,Xn=new Map,Zn=new Map,Qn=new Map,$n=new Map,er=null,tr=null,nr=0,rr=0,ir=0;function ar(){return er||(er=new Worker(new URL(new URL(`worker-COGDHfib.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),er.onmessage=e=>lr(e.data),er.onerror=e=>{console.error(`pine worker`,e),lr({id:rr,ok:!1,err:{msg:`背景執行出錯`,line:0}})},er)}function or(e=0){ir||=window.setTimeout(()=>{ir=0,sr()},e)}function sr(){if(tr)return;let e=null,t=1/0,n=Date.now();for(let r of Xn.values()){let i=Yn.get(r.key);if(i&&i.sig===r.sig){Xn.delete(r.key);continue}let a=i?Math.max(400,i.ms*3):0,o=(Zn.get(r.key)||0)+a;if(o<=n){e=r;break}t=Math.min(t,o-n)}e?(Xn.delete(e.key),cr(e)):t<1/0&&or(t)}function cr(e,t={}){tr=e,Zn.set(e.key,Date.now());let n=++rr,r=ar();for(let[e,n]of $n)e in t||(t[e]=n.bars);r.postMessage({id:n,code:e.code,inputs:e.inputs,bars:e.bars,sym:e.sym,tf:e.tf,data:t,realtime:e.realtime,maxMs:15e3}),clearTimeout(nr),nr=window.setTimeout(()=>{er?.terminate(),er=null,lr({id:n,ok:!1,err:{msg:`腳本跑太久，已停止（超過 15 秒）`,line:0}})},19e3),e.reqId=n}async function lr(e){let t=tr;if(!t||t.reqId!==e.id)return;if(clearTimeout(nr),e.ok&&e.res&&e.res.need.length&&!t.fetched){t.fetched=!0,await ur(e.res.need,t.chartSym),cr(t);return}tr=null;let n=Yn.get(t.key);Yn.set(t.key,{sig:t.sig,times:t.bars.t,res:e.ok?e.res:n?.res||null,err:e.ok?null:e.err||{msg:`錯誤`,line:0},at:Date.now(),ms:e.res?.ms??50}),Un(t.id,e.ok?null:e.err||null),e.ok&&e.res&&xn.setState(n=>({logs:{...n.logs,[t.id]:e.res.logs}})),wn(),or(0)}async function ur(e,t){let{barsFor:n}=await d(async()=>{let{barsFor:e}=await import(`./data-DOyl_z8W.js`).then(e=>e.t);return{barsFor:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url);await Promise.all(e.slice(0,12).map(async e=>{let[r,i]=e.split(`|`),a=r.replace(/^HA:/,``),o=`${a}|${i}`,s=$n.get(o);if(!(s&&Date.now()-s.at<6e4))try{let e=Kn(a,t),r=qn(i),s=h(r),c=await n(e,r,1e3);c.length&&$n.set(o,{at:Date.now(),bars:Jn(c,s?s.unit===`M`?2592e6*s.n:m(s):864e5)})}catch(t){console.warn(`pine security fetch`,e,t)}}))}function dr(e){let t=e.slice(5);return Hn(e)&&Pn.get(t)?.meta?.alerts.map(e=>({title:e.title,message:e.message}))||[]}function fr(e,t,n,r,i){let a=e.slice(5),s=En(a);if(!s||!r.length)return null;let c=o(t)||u(t),l=h(n),d=l?l.unit===`M`?2592e6*l.n:m(l):36e5,f=`alert|${a}|${Fn(s.code)}|${JSON.stringify(i)}|${t}|${n}`,p=r[r.length-1],g=`${r.length}:${r[0].time}:${p.time}:${p.close}:${p.high}:${p.low}`,_=Yn.get(f);if(_&&_.sig===g||(Xn.set(f,{key:f,id:a,code:s.code,inputs:i,bars:Jn(r,d),sym:Wn(c),tf:Gn(n),chartSym:c,realtime:p.time+d>Date.now(),sig:g}),or(0)),!_?.res)return null;let v=_.res;return{plots:v.plots.map(e=>{let t=e.v[e.v.length-1];return typeof t==`number`?t:NaN}),alerts:v.alerts.map(e=>!!e.on),bar:_.times[_.times.length-1]??0}}var pr={};function mr(e,t,n,r){let i=En(e),a=mt();if(!i||!t.length)return pr;let s=o(a.symbol)||u(a.symbol),c=a.interval||`60`,l=`${e}|${Fn(i.code)}|${JSON.stringify(n)}|${a.symbol}|${c}`;r&&Qn.set(r,l);let d=t[t.length-1],f=`${t.length}:${t[0].time}:${d.time}:${d.close}:${d.high}:${d.low}:${d.volume}`,p=Yn.get(l);if(!p||p.sig!==f){let r=a.ivMs||36e5;Xn.set(l,{key:l,id:e,code:i.code,inputs:n,bars:Jn(t,r),sym:Wn(s),tf:Gn(c),chartSym:s,realtime:d.time+r>Date.now(),sig:f}),or(0)}return!p||!p.res?pr:hr(p,t,Pn.get(e)?.meta||null)}function hr(e,t,n){let r=e.res,i=t.length,a=e.times,o=new Int32Array(i).fill(-1),s=0;for(let e=0;e<i;e++){let n=t[e].time;for(;s<a.length&&a[s]<n;)s++;s<a.length&&a[s]===n&&(o[e]=s)}let c=0;{let e=a[0],n=0,r=i;for(;n<r;){let i=n+r>>1;t[i].time<e?n=i+1:r=i}c=n}let l={};r.plots.forEach((e,t)=>{let r=n?.plots[t]?.offset||0,a=Array(i).fill(NaN),s=e.c?Array(i).fill(void 0):null;for(let t=0;t<i;t++){let n=o[t-r]??-1;if(!(t-r<0||t-r>=i||n<0)&&(a[t]=e.v[n],s&&e.c)){let r=e.c[n];s[t]=r===void 0?void 0:r===null?`rgba(0,0,0,0)`:_r(r)}}l[`p`+t]=s?{v:a,c:s}:a});let u=Array(i).fill(NaN);if(n?.overlay)for(let e=0;e<i;e++)u[e]=t[e].close;else{let e=Object.keys(l).map(e=>l[e]).map(e=>Array.isArray(e)?e:e.v).find(e=>e.some(e=>e===e)),t=r.hlines.find(e=>e.price===e.price)?.price;for(let n=0;n<i;n++)u[n]=e?e[n]:t??0}return l._c=u,l.__pine={res:r,meta:n,delta:c,idx:o},l}function gr(e){let t=Qn.get(e),n=t?Yn.get(t):void 0;return n?{res:n.res,err:n.err,at:n.at}:null}function _r(e){if(!e)return`rgba(0,0,0,0)`;if(e.length===9&&e[0]===`#`){let t=t=>parseInt(e.slice(t,t+2),16),n=t(7)/255;return n>=.999?`#`+e.slice(1,7):`rgba(${t(1)},${t(3)},${t(5)},${+n.toFixed(3)})`}return e}var vr=Object.assign({"./lib_a.ts":Ae,"./lib_b.ts":Xe,"./lib_deriv.ts":jt,"./lib_footprint.ts":It,"./lib_ox.ts":$t,"./lib_vpvr.ts":sn}),yr=[];for(let e of Object.values(vr))for(let t of Object.values(e))if(Array.isArray(t))for(let e of t)e&&typeof e==`object`&&`calc`in e&&`id`in e&&yr.push(e);var br=new Map(yr.map(e=>[e.id,e]));function xr(e){return e.startsWith(`pine:`)?Hn(e):br.get(e)}function Sr(e){let t=wr(e.id),n={};for(let r of e.inputs)n[r.id]=t?.inputs?.[r.id]??r.def;return n}var Cr=`oxc.studyDefaults`;function wr(e){try{return JSON.parse(localStorage.getItem(Cr)||`{}`)[e]||null}catch{return null}}function Tr(e,t){try{let n=JSON.parse(localStorage.getItem(Cr)||`{}`);n[e]=t,localStorage.setItem(Cr,JSON.stringify(n))}catch{}}function Er(e){try{let t=JSON.parse(localStorage.getItem(Cr)||`{}`);delete t[e],localStorage.setItem(Cr,JSON.stringify(t))}catch{}}var Dr=[`1`,`5`,`15`,`60`,`240`,`1D`,`1W`],Or=[`1S`,`5S`,`15S`,`30S`,`1`,`3`,`5`,`15`,`30`,`45`,`60`,`120`,`240`,`480`,`1D`,`1W`,`1M`],kr=(()=>{try{let e=new URLSearchParams(location.search).get(`pop`);return e&&/^[a-z0-9]{4,24}$/.test(e)?e:null}catch{return null}})(),Ar={symbol:`BTCUSDT.P`,interval:`240`,chartType:`candles`,showVolume:!0,scaleMode:`regular`,autoScale:!0,invert:!1,studies:[]},jr=t()(n((e,t)=>({lang:`zh-TW`,theme:`light`,charts:[Ar],active:0,favIntervals:[...Dr],favChartTypes:[`candles`],settings:g(`light`),rightPanel:`watchlist`,rightWidth:340,watchlist:[{name:`crypto`,symbols:[`XAUTUSDT.P`,`BTCUSDT.P`,`BTCUSDT`,`ETHUSDT.P`,`COAIUSDT.P`,`WLDUSDT.P`,`AVAXUSDT.P`,`ENAUSDT.P`,`XRPUSDT.P`,`SOLUSDT.P`,`PEPEUSDT.P`,`ENSUSDT.P`,`ADAUSDT.P`]}],cursor:`cross`,magnet:`off`,stayDrawing:!1,lockDrawings:!1,hideDrawings:!1,recentSymbols:[],customIntervals:[],favTools:[`trendline`,`hline`,`hray`,`parallel`,`vline`,`fibret`,`gannbox`,`long`,`short`,`pricerange`,`frvp`,`avp`,`arrowup`,`path`,`arrowdown`],showFavBar:!1,favBarPos:null,flags:{},savedLists:[],wlId:`main`,wlName:`觀察清單`,wlSort:`manual`,favBarDir:{mobile:`v`,desktop:`h`},favStudies:[`ox_structure`,`rsi`,`macd`,`bb`,`ema`,`ma`,`vwap`],layout:`1`,sync:{symbol:!0,interval:!1,crosshair:!0,time:!1},layouts:{},layoutId:null,layoutName:``,studyTemplates:{},pineScripts:[],startMobile:`chart`,startDesktop:`chart`,notifMute:[],recentCharts:[{symbol:`BTCUSDT.P`,interval:`240`}],tabs:[],tabId:``,rightPanel2:null,rightSplit:.55,toggleFavTool:n=>{let r=t().favTools;e({favTools:r.includes(n)?r.filter(e=>e!==n):[...r,n]})},set:t=>e(t),setChart:(n,r)=>{let i=r??t().active,a=t().charts.slice(),o=a[i];if(a[i]={...a[i],...n},/^(twse|tpex)$/.test(c(a[i].symbol))){let e=h(a[i].interval)?.unit||``,t=a[i].symbol.slice(a[i].symbol.indexOf(`:`)+1);(e===`S`||e===`m`&&p(t)===!1)&&(a[i].interval=`1D`,(n.interval||n.symbol)&&(n={...n,interval:`1D`}))}n.symbol&&n.symbol!==o.symbol&&o.compares?.length&&!n.compares&&(a[i].compares=Lr(o.symbol,n.symbol,o.compares));let s=t().sync;if(r===void 0&&a.length>1)for(let e=0;e<a.length;e++)e!==i&&(s.symbol&&n.symbol&&(a[e]={...a[e],symbol:n.symbol}),s.interval&&n.interval&&(a[e]={...a[e],interval:n.interval}));let l={charts:a};if(i===t().active&&(o.symbol!==a[i].symbol||o.interval!==a[i].interval)){let e={symbol:a[i].symbol,interval:a[i].interval};l.recentCharts=[e,...t().recentCharts.filter(t=>t.symbol!==e.symbol||t.interval!==e.interval)].slice(0,12)}e(l)},setSettings:t=>e({settings:t}),setTheme:n=>{let r=g(n),i=t().settings;e({theme:n,settings:{...i,canvas:{...r.canvas,grid:i.canvas.grid,watermark:{...r.canvas.watermark,visible:i.canvas.watermark.visible,showInterval:i.canvas.watermark.showInterval,showDesc:i.canvas.watermark.showDesc}},symbol:{...i.symbol,body:r.symbol.body,borders:r.symbol.borders,wick:r.symbol.wick,bars:r.symbol.bars}}})},toggleFavInterval:n=>{let r=t().favIntervals;e({favIntervals:r.includes(n)?r.filter(e=>e!==n):[...r,n]})},addRecent:n=>{e({recentSymbols:[n,...t().recentSymbols.filter(e=>e!==n)].slice(0,12)})}}),{name:kr?`oxc.pop.`+kr:`oxc.state.v1`,storage:r(()=>f),version:1,partialize:e=>{let{set:t,setChart:n,setSettings:r,setTheme:i,toggleFavInterval:a,addRecent:o,toggleFavTool:s,...c}=e;return c},merge:(e,t)=>{let n=e||{};if(kr&&!e)try{let e=JSON.parse(localStorage.getItem(`oxc.state.v1`)||`null`)?.state;if(e){let t=(Array.isArray(e.tabs)?e.tabs:[]).find(e=>e?.id===kr);n={...e,tabs:[],tabId:``,...t?{charts:t.charts,layout:t.layout,active:t.active,...t.sync?{sync:t.sync}:{},layoutId:t.layoutId??null,layoutName:t.layoutName??``}:{}}}}catch{}n=Br(n),Array.isArray(n.favIntervals)&&n.favIntervals.join()===Or.join()&&(n={...n,favIntervals:[...Dr]});let r=n.theme===`dark`?`dark`:`light`,i=n.favStudies;try{Array.isArray(i)&&!localStorage.getItem(`oxc.oxFav1`)&&(i.includes(`ox_structure`)||(i=[`ox_structure`,...i]),localStorage.setItem(`oxc.oxFav1`,`1`))}catch{}let a=Array.isArray(n.charts)?n.charts.map(e=>Rr(e)):void 0;return{...t,...n,...a?{charts:a}:{},...i?{favStudies:i}:{},settings:_(n.settings,r)}}}));function Mr(e){let t=xr(e);if(!t)return;let n=jr.getState(),r=n.charts[n.active],i=wr(e),a={uid:Math.random().toString(36).slice(2,9),type:e,inputs:Sr(t),plots:i?.plots||{},visible:!0},o=(r.studies||[]).filter(t=>t.type===e);if(o.length&&t.cat===`ma`&&t.plots.length===1&&t.plots[0].id===`ma`&&typeof a.inputs.len==`number`){let e=new Set(o.map(e=>Number(e.inputs?.len))),t=[9,21,55,100,200].find(t=>!e.has(t));t&&(a.inputs={...a.inputs,len:t});let n=[`#FF9800`,`#F23645`,`#089981`,`#9C27B0`,`#00BCD4`];a.plots={...a.plots,ma:{...a.plots?.ma||{},color:n[(o.length-1)%n.length]}}}n.setChart({studies:[...r.studies||[],a]})}function Nr(e,t){let n=jr.getState(),r=n.charts[n.active];n.setChart({studies:(r.studies||[]).map(n=>n.uid===e?{...n,...t}:n)})}function Pr(e){let t=jr.getState(),n=t.charts[t.active];t.setChart({studies:(n.studies||[]).filter(t=>t.uid!==e)})}function Fr(){jr.getState().setChart({studies:[]})}var Ir=[];function Lr(e,t,n){let r=o(e)||u(e),i=o(t)||u(t),a=`${i.base}${i.quote}${i.market===`futures`?`.P`:``}`,s=[];for(let e of n){if((o(e.symbol)||u(e.symbol)).base!==r.base){s.push(e);continue}let n=(e.symbol.includes(`:`)?e.symbol.slice(0,e.symbol.indexOf(`:`)+1):``)+a;n!==t&&o(n)&&!s.some(e=>e.symbol===n)&&s.push({...e,symbol:n})}return s}function Rr(e){let t=e.compares;if(!t||t.length<2)return e;let n=e=>(o(e)||u(e)).base,r=e=>e.includes(`:`)?e.slice(e.indexOf(`:`)+1):e,i=n(t[0].symbol);return i===n(e.symbol)||!t.every(e=>n(e.symbol)===i)||new Set(t.map(e=>r(e.symbol))).size!==1?e:{...e,compares:Lr(t[0].symbol,e.symbol,t)}}function zr(e){return e&&Array.isArray(e.studies)&&e.studies.some(e=>e?.uid===`oxs0`)?{...e,studies:e.studies.filter(e=>e?.uid!==`oxs0`)}:e}function Br(e){if(!e||typeof e!=`object`)return e;let t={...e};return Array.isArray(t.charts)&&(t.charts=t.charts.map(zr)),Array.isArray(t.tabs)&&(t.tabs=t.tabs.map(e=>e&&Array.isArray(e.charts)?{...e,charts:e.charts.map(zr)}:e)),t.layouts&&typeof t.layouts==`object`&&(t.layouts=Object.fromEntries(Object.entries(t.layouts).map(([e,t])=>[e,t&&Array.isArray(t.charts)?{...t,charts:t.charts.map(zr)}:t]))),t}export{yt as A,Dn as C,Zt as D,dn as E,pe as M,g as N,Yt as O,_ as P,gr as S,_n as T,An as _,Fr as a,Cn as b,jr as c,xr as d,Tr as f,kn as g,En as h,Br as i,pt as j,Qt as k,yr as l,On as m,kr as n,Pr as o,bn as p,Mr as r,Nr as s,Ir as t,Er as u,Nn as v,xn as w,fr as x,dr as y};