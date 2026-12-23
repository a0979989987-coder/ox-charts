/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`//@version=5\r
// 原版是 Pine v2「MA Cross」，OX 引擎只跑 v5／v6 → 照原邏輯改寫成 v5：\r
// study→indicator、sma→ta.sma、cross→ta.cross、style=cross→plot.style_cross、blue→color.blue；\r
// 第二個輸入原本標題打成「MA 1」，改成「MA 2」；v2 的 fill 預設是半透明 → color.new(..., 80)\r
indicator(title="MA Cross", overlay=true)\r
len1 = input.int(title="MA 1", defval=50)\r
len2 = input.int(title="MA 2", defval=100)\r
\r
sh = ta.sma(close, len1)\r
ln = ta.sma(close, len2)\r
p1 = plot(sh, color=color.blue)\r
p2 = plot(ln, color=color.green)\r
plot(ta.cross(sh, ln) ? sh : na, style=plot.style_cross, linewidth=4, color=color.black)\r
\r
mycol = sh > ln ? color.lime : color.red\r
fill(p1, p2, color=color.new(mycol, 80))\r
`;export{e as default};