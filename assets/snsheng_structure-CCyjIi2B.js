/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`//@version=5\r
// ─────────────────────────────────────────────────────────────\r
// Snsheng 雙極結構（有效回檔）\r
// 作者：Snsheng｜雙極交易法｜OX Trading 原創指標\r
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
`;export{e as default};