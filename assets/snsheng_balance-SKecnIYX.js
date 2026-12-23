/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`//@version=5\r
// ─────────────────────────────────────────────────────────────\r
// Snsheng 平衡價\r
// 作者：Snsheng｜雙極交易法｜OX Trading 原創指標\r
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
`;export{e as default};