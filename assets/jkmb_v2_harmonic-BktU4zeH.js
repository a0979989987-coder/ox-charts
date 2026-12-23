/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`// This Pine Script™ code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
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
            row += 1`;export{e as default};