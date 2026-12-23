/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`// This Pine Script® code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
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
`;export{e as default};