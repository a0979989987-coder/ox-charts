/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`//@version=5\r
// ─────────────────────────────────────────────────────────────\r
// Snsheng 123 進場\r
// 作者：Snsheng｜雙極交易法｜OX Trading 原創指標\r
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
alertcondition(sig1Short, "1：多轉空（收盤跌破回調低點）", "Snsheng 123：收盤跌破多頭最後一個底＝1，還不能空，等 123")\r
`;export{e as default};