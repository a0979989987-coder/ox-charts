/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`// This Pine Script® code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
// © win1081402（W.AIgo）　12/30 作者自己開源給 OX，以下照原文\r
\r
//@version=6\r
// ═════════════════════════════════════════════════════════════════════════════\r
// EMA Value-Pocket & Climax Strategy Pro [W.AIgo]\r
// Orthogonal Dual-Regime Quantitative Strategy & Research Framework\r
// ═════════════════════════════════════════════════════════════════════════════\r
strategy(\r
     title                   = "EMA Value-Pocket & Climax Strategy Pro [W.AIgo]",\r
     shorttitle              = "EVPC Pro [W.AIgo]",\r
     overlay                 = true,\r
     initial_capital         = 10000,\r
     default_qty_type        = strategy.cash,\r
     default_qty_value       = 1000,\r
     currency                = currency.USDT,\r
     commission_type         = strategy.commission.percent,\r
     commission_value        = 0.05,\r
     slippage                = 2,\r
     pyramiding              = 0,\r
     process_orders_on_close = false,\r
     calc_on_every_tick      = false,\r
     max_bars_back           = 5000,\r
     max_lines_count         = 500,\r
     max_labels_count        = 500,\r
     max_boxes_count         = 200)\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 1. 核心體制與均線結構參數 (Inputs)\r
// ═════════════════════════════════════════════════════════════════════════════\r
string GRP_CORE = "═══ 核心架構：雙棲引擎與均線組 ═══"\r
string i_engineMode      = input.string("雙棲全開 (順勢回踩 + 極值反轉)", "策略引擎運作模式", options = ["雙棲全開 (順勢回踩 + 極值反轉)", "僅順勢回踩主引擎", "僅不對稱極值副引擎"], group = GRP_CORE)\r
string i_tradeDir        = input.string("多空雙向", "允許交易方向", options = ["多空雙向", "僅做多", "僅做空"], group = GRP_CORE)\r
string i_sizingMode      = input.string("單利固定本金 (研究推薦)", "資金倉位計算模式", options = ["單利固定本金 (研究推薦)", "動態淨值複利 (實盤模擬)"], group = GRP_CORE, tooltip = "單利模式固定以初始本金計算 1R，方便精準評估分模組期望值與消除後期複利偏誤")\r
int    i_emaFastLen      = input.int(20, "短期回踩價值均線 (EMA Fast)", minval = 5, group = GRP_CORE)\r
int    i_emaMidLen       = input.int(52, "中期結構防守均線 (EMA Mid)", minval = 20, group = GRP_CORE)\r
int    i_emaSlowLen      = input.int(200, "長期多空分界中軸 (EMA Slow)", minval = 80, group = GRP_CORE)\r
int    i_atrLen          = input.int(14, "波動率基準週期 (ATR)", minval = 5, group = GRP_CORE)\r
\r
string GRP_TREND = "═══ 模組一：順勢回踩主引擎 (Trend Pullback) ═══"\r
float  i_trendBandMin    = input.float(0.8, "順勢雲帶最小展開門檻 (ATR)", minval = 0.2, step = 0.1, group = GRP_TREND, tooltip = "|EMA20 - EMA200| / ATR 達標才確認趨勢展開")\r
float  i_pbZoneAtr       = input.float(0.50, "EMA20 回踩價值口袋容差 (ATR)", minval = 0.10, step = 0.05, group = GRP_TREND, tooltip = "多頭低點回落至 EMA20 + 此倍數 ATR 以內（且不破 EMA200、收在 EMA52 上方）視為進入價值口袋")\r
int    i_pbLookback      = input.int(3, "回踩記憶窗口根數 (Bars)", minval = 1, maxval = 8, group = GRP_TREND)\r
float  i_trendMaxChase   = input.float(1.6, "防追高殺低：收盤離 EMA20 上限 (ATR)", minval = 0.8, step = 0.1, group = GRP_TREND)\r
int    i_pbSlLookback    = input.int(3, "順勢結構止損回溯極值根數", minval = 2, maxval = 10, group = GRP_TREND)\r
float  i_trendTp1R       = input.float(2.0, "順勢 TP1 減倉 / 保本觸發目標 (R)", minval = 0.8, step = 0.1, group = GRP_TREND)\r
float  i_trendTp1Qty     = input.float(25.0, "順勢 TP1 減倉比例 (%，0 = 不減倉純推保本)", minval = 0.0, maxval = 90.0, step = 5.0, group = GRP_TREND, tooltip = "設為 0 時，觸及 TP1 不平倉，僅將止損推至保本並啟動尾倉追蹤")\r
string i_trailMode       = input.string("EMA52 結構收破出場", "順勢 TP2 尾倉追蹤模式", options = ["ATR 吊燈移動止損 (Chandelier)", "EMA52 結構收破出場", "雙重混合追蹤 (吊燈 + EMA52)"], group = GRP_TREND)\r
float  i_chandMult       = input.float(2.8, "吊燈移動止損距離倍數 (ATR)", minval = 1.5, step = 0.1, group = GRP_TREND)\r
int    i_trendTimeStop   = input.int(18, "順勢單滯留時間止損 (Bars，0 = 關閉)", minval = 0, maxval = 100, group = GRP_TREND)\r
\r
string GRP_REV = "═══ 模組二：不對稱極值副引擎 (Climax Reversion) ═══"\r
float  i_kExtLong        = input.float(5.0, "逆勢做多極端乖離門檻 -k_long (ATR)", minval = 2.0, step = 0.1, group = GRP_REV, tooltip = "加密貨幣崩盤易連環清算，做多門檻拉嚴過濾半山腰接刀")\r
float  i_kExtShort       = input.float(3.8, "逆勢做空極端乖離門檻 +k_short (ATR)", minval = 2.0, step = 0.1, group = GRP_REV)\r
float  i_kBandRev        = input.float(2.0, "逆勢通道展開門檻 k_band (ATR)", minval = 0.5, step = 0.1, group = GRP_REV)\r
bool   i_useRsiClimax    = input.bool(true, "啟用 RSI 極值動能衰竭確認", group = GRP_REV)\r
int    i_rsiLen          = input.int(14, "RSI 週期", minval = 5, group = GRP_REV)\r
float  i_rsiOversold     = input.float(28.0, "逆勢做多 RSI 超賣上限", minval = 10.0, maxval = 45.0, step = 1.0, group = GRP_REV)\r
float  i_rsiOverbought   = input.float(72.0, "逆勢做空 RSI 超買下限", minval = 55.0, maxval = 90.0, step = 1.0, group = GRP_REV)\r
float  i_pinTailRatio    = input.float(0.60, "掃損 Pin Bar 承接/拒絕收盤比例", minval = 0.50, maxval = 0.90, step = 0.05, group = GRP_REV)\r
float  i_pinMinAtr       = input.float(0.80, "掃損 Pin Bar 最小振幅 (ATR)", minval = 0.30, step = 0.05, group = GRP_REV)\r
int    i_sweepLen        = input.int(3, "局部流動性掃損回溯根數", minval = 1, maxval = 15, group = GRP_REV)\r
int    i_lookbackB       = input.int(3, "極值記憶最小回溯窗口 (Bars)", minval = 1, maxval = 12, group = GRP_REV, tooltip = "實際回溯窗口會自動與暴走冷卻根數對齊 (>= 冷卻+3)，避免解封時極值記憶流失")\r
float  i_revTp1R         = input.float(1.2, "逆勢 TP1 固定減倉 / 保本目標 (R)", minval = 0.8, step = 0.1, group = GRP_REV, tooltip = "固定以結構風險倍數鎖利並推進保本")\r
float  i_revTp1Qty       = input.float(50.0, "逆勢 TP1 減倉比例 (%，0 = 不減倉純推保本)", minval = 0.0, maxval = 90.0, step = 5.0, group = GRP_REV)\r
float  i_revTp2MaxR      = input.float(2.0, "逆勢 TP2 封頂目標 (R，與 EMA52 取近)", minval = 1.2, step = 0.1, group = GRP_REV)\r
int    i_revTimeStop     = input.int(8, "逆勢單滯留時間止損 (Bars，0 = 關閉)", minval = 0, maxval = 60, group = GRP_REV)\r
\r
string GRP_RISK = "═══ 風控防線：手續費防線與雙軌熔斷 ═══"\r
int    i_adxLen          = input.int(14, "ADX 趨勢強度週期", minval = 5, group = GRP_RISK)\r
float  i_adxMax          = input.float(35.0, "逆勢禁單 ADX 加速閾值", minval = 15.0, step = 1.0, group = GRP_RISK)\r
float  i_panicAtrMult    = input.float(2.5, "極端長實體暴走判定倍數 (TR / ATR)", minval = 1.5, step = 0.1, group = GRP_RISK)\r
int    i_panicCooldown   = input.int(2, "暴走觸發冷卻根數 (0 = 關閉)", minval = 0, maxval = 15, group = GRP_RISK)\r
float  i_slBufAtr        = input.float(0.35, "結構止損緩衝墊 m_buf (ATR)", minval = 0.05, step = 0.05, group = GRP_RISK)\r
float  i_maxSlAtr        = input.float(3.2, "最大止損寬度上限 (ATR)", minval = 1.2, step = 0.1, group = GRP_RISK)\r
string i_feeGuardMode    = input.string("淨目標倍率 (推薦，防窄止損誤殺)", "手續費攔截防線模式", options = ["淨目標倍率 (推薦，防窄止損誤殺)", "嚴格止損費用佔比 (原版 c_max)", "關閉手續費攔截 (純訊號研究)"], group = GRP_RISK)\r
float  i_feeRtPct        = input.float(0.14, "預估雙邊手續費+滑價 f_rt (%)", minval = 0.02, step = 0.01, group = GRP_RISK)\r
float  i_minTpFeeMult    = input.float(5.0, "[淨目標模式] TP1 空間至少為雙邊費用倍數", minval = 2.0, maxval = 20.0, step = 0.5, group = GRP_RISK, tooltip = "確保 TP1 毛利至少為雙邊成本的 N 倍 (5x 代表手續費吃掉不超過 TP1 的 20%)")\r
float  i_maxFeeRatioPct  = input.float(15.0, "[原版模式] 單筆手續費風險佔比上限 c_max (%)", minval = 5.0, maxval = 50.0, step = 1.0, group = GRP_RISK)\r
float  i_riskPct         = input.float(1.0, "單筆固定風險比例 r_risk (%)", minval = 0.1, maxval = 5.0, step = 0.1, group = GRP_RISK)\r
float  i_maxLeverage     = input.float(20.0, "單筆最大名目槓桿上限 (x)", minval = 1.0, maxval = 100.0, step = 1.0, group = GRP_RISK)\r
int    i_maxTrendLoss    = input.int(3, "順勢同向連續止損鎖定門檻 (0 = 關閉)", minval = 0, maxval = 10, group = GRP_RISK)\r
int    i_maxRevLoss      = input.int(2, "逆勢同向連續止損鎖定門檻 (0 = 關閉)", minval = 0, maxval = 10, group = GRP_RISK)\r
float  i_unlockDev       = input.float(1.5, "逆勢連損解鎖乖離門檻 (ATR)", minval = 0.5, step = 0.1, group = GRP_RISK)\r
bool   i_usePeriodLock   = input.bool(true, "啟用日內 / 週內已實現虧損停機", group = GRP_RISK)\r
float  i_maxDailyLossR   = input.float(3.0, "單日已實現虧損停機門檻 (R)", minval = 1.0, step = 0.5, group = GRP_RISK)\r
float  i_maxWeeklyLossR  = input.float(6.0, "單週已實現虧損停機門檻 (R)", minval = 2.0, step = 0.5, group = GRP_RISK)\r
\r
string GRP_UI = "═══ 視覺與戰術面板設定 ═══"\r
bool   i_showHud         = input.bool(true, "顯示戰術監控 HUD 面板", group = GRP_UI)\r
bool   i_showTradeBox    = input.bool(true, "繪製進出場風報比與移動止損標尺", group = GRP_UI)\r
bool   i_showBlocked     = input.bool(false, "標記遭濾網攔截之原始訊號", group = GRP_UI)\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 2. 賽博暗黑霓虹色票與輔助函式 (Cyberpunk Dark-Neon Design System)\r
// ═════════════════════════════════════════════════════════════════════════════\r
color COL_CYAN    = #00F5D4\r
color COL_MAGENTA = #FF2A85\r
color COL_AMBER   = #FFB800\r
color COL_SKY     = #38BDF8\r
color COL_TEXT    = #E2E8F0\r
color COL_MUTED   = #8B9BB4\r
color COL_BG_HUD  = color.new(#090D16, 12)\r
color COL_BORDER  = color.new(#00F5D4, 65)\r
\r
f_energyBar(float normRatio, int totalSlots) =>\r
    int filled = math.round(math.max(0.0, math.min(1.0, normRatio)) * totalSlots)\r
    string out = ""\r
    for i = 0 to totalSlots - 1\r
        out += i < filled ? "▰" : "▱"\r
    out\r
\r
f_minReqStopPct(float tp1R, string mode, float rtFee, float maxFeeRatio, float minTpMult) =>\r
    float req = 0.0\r
    if mode == "嚴格止損費用佔比 (原版 c_max)"\r
        req := rtFee / math.max(1e-6, maxFeeRatio)\r
    else if mode == "淨目標倍率 (推薦，防窄止損誤殺)"\r
        req := (minTpMult * rtFee) / math.max(0.1, tp1R)\r
    req\r
\r
f_passFeeGuard(float stopPct, float tp1R, string mode, float rtFee, float maxFeeRatio, float minTpMult) =>\r
    stopPct > 0 and stopPct >= f_minReqStopPct(tp1R, mode, rtFee, maxFeeRatio, minTpMult)\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 3. 全域指標序列預先計算 (避免條件分支呼叫狀態型 ta.* 函式)\r
// ═════════════════════════════════════════════════════════════════════════════\r
float emaFast         = ta.ema(close, i_emaFastLen)\r
float emaMid          = ta.ema(close, i_emaMidLen)\r
float emaSlow         = ta.ema(close, i_emaSlowLen)\r
float atrVal          = ta.atr(i_atrLen)\r
float trVal           = ta.tr(true)\r
float rsiVal          = ta.rsi(close, i_rsiLen)\r
[diPlus, diMinus, adxVal] = ta.dmi(i_adxLen, i_adxLen)\r
\r
bool  validData       = not na(emaFast) and not na(emaMid) and not na(emaSlow) and not na(atrVal) and atrVal > 0 and not na(adxVal) and not na(rsiVal)\r
float dAtr            = validData ? (close - emaSlow) / atrVal : 0.0\r
float dAtrLow         = validData ? (low - emaSlow) / atrVal : 0.0\r
float dAtrHigh        = validData ? (high - emaSlow) / atrVal : 0.0\r
float sBand           = validData ? (emaFast - emaSlow) / atrVal : 0.0\r
float lowDistFastAtr  = validData ? (low - emaFast) / atrVal : 999.0\r
float highDistFastAtr = validData ? (emaFast - high) / atrVal : 999.0\r
\r
float minLowDistFast  = ta.lowest(lowDistFastAtr, i_pbLookback)\r
float minHighDistFast = ta.lowest(highDistFastAtr, i_pbLookback)\r
float pbSwingLow      = ta.lowest(low, i_pbSlLookback)\r
float pbSwingHigh     = ta.highest(high, i_pbSlLookback)\r
\r
int   effExtLookback   = math.max(i_lookbackB, i_panicCooldown > 0 ? i_panicCooldown + 3 : i_lookbackB)\r
int   effRsiLookback   = math.max(2, i_panicCooldown > 0 ? i_panicCooldown + 3 : 2)\r
float minDAtrWindow    = ta.lowest(dAtr, effExtLookback)\r
float maxDAtrWindow    = ta.highest(dAtr, effExtLookback)\r
float minDAtrLowWindow = ta.lowest(dAtrLow, effExtLookback)\r
float maxDAtrHighWin   = ta.highest(dAtrHigh, effExtLookback)\r
float prevSweepLow     = ta.lowest(low[1], i_sweepLen)\r
float prevSweepHigh    = ta.highest(high[1], i_sweepLen)\r
float minRsiWindow     = ta.lowest(rsiVal, effRsiLookback)\r
float maxRsiWindow     = ta.highest(rsiVal, effRsiLookback)\r
\r
float fRt             = i_feeRtPct * 0.01\r
float cMax            = i_maxFeeRatioPct * 0.01\r
float effRevTp2R      = math.max(i_revTp1R + 0.2, i_revTp2MaxR)\r
bool  isFixedCap      = i_sizingMode == "單利固定本金 (研究推薦)"\r
float riskBaseEq      = isFixedCap ? strategy.initial_capital : strategy.equity\r
int   tfSec           = nz(timeframe.in_seconds(), 900)\r
int   tfMs            = math.max(60000, tfSec * 1000)\r
\r
// 波動率可行空間即時診斷 (檢查手續費下限與最大止損上限是否重疊)\r
float maxSlPctNow     = validData and close > 0 ? (i_maxSlAtr * atrVal) / close : 0.0\r
float minReqTrendPct  = f_minReqStopPct(i_trendTp1R, i_feeGuardMode, fRt, cMax, i_minTpFeeMult)\r
float minReqRevPct    = f_minReqStopPct(i_revTp1R, i_feeGuardMode, fRt, cMax, i_minTpFeeMult)\r
bool  isEmptySetTrend = validData and minReqTrendPct > maxSlPctNow\r
bool  isEmptySetRev   = validData and minReqRevPct > maxSlPctNow\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 4. 帳戶狀態、已實現回撤停機、雙軌連損熔斷鎖與分模組統計\r
// ═════════════════════════════════════════════════════════════════════════════\r
var float peakEquity      = strategy.initial_capital\r
var float maxDdPct        = 0.0\r
peakEquity := math.max(peakEquity, strategy.equity)\r
float curDdPct            = peakEquity > 0 ? (peakEquity - strategy.equity) / peakEquity * 100.0 : 0.0\r
maxDdPct   := math.max(maxDdPct, curDdPct)\r
\r
float realizedEq          = strategy.initial_capital + strategy.netprofit\r
var float dayStartRealEq  = strategy.initial_capital\r
var float weekStartRealEq = strategy.initial_capital\r
if timeframe.change("1D")\r
    dayStartRealEq := realizedEq\r
if timeframe.change("1W")\r
    weekStartRealEq := realizedEq\r
\r
float periodBaseDay       = isFixedCap ? strategy.initial_capital : math.max(1e-6, dayStartRealEq)\r
float periodBaseWeek      = isFixedCap ? strategy.initial_capital : math.max(1e-6, weekStartRealEq)\r
float dayUnitR            = math.max(1e-6, periodBaseDay * i_riskPct * 0.01)\r
float weekUnitR           = math.max(1e-6, periodBaseWeek * i_riskPct * 0.01)\r
float dayPnLR             = (realizedEq - dayStartRealEq) / dayUnitR\r
float weekPnLR            = (realizedEq - weekStartRealEq) / weekUnitR\r
bool  dayLockActive       = tfSec < 86400 and dayPnLR <= -i_maxDailyLossR\r
bool  weekLockActive      = tfSec < 604800 and weekPnLR <= -i_maxWeeklyLossR\r
\r
// 單筆完整持倉週期追蹤變數 (Engine: 1 = 順勢回踩, 2 = 極值反轉)\r
var int    pendingDir      = 0\r
var int    pendingEngine   = 0\r
var string pendingEntryId  = ""\r
var float  pendingSL       = na\r
var float  pendingDist     = na\r
var float  pendingTp1      = na\r
var float  pendingTp2      = na\r
var float  pendingRiskCash = 0.0\r
var float  netBeforeEntry  = 0.0\r
var int    closedCntBefore = 0\r
\r
var int    activeDir       = 0\r
var int    activeEngine    = 0\r
var string activeEntryId   = ""\r
var float  activeEntry     = na\r
var float  activeSL        = na\r
var float  activeTrailSL   = na\r
var float  activeTp1       = na\r
var float  activeTp2       = na\r
var float  activeR         = na\r
var float  activeRiskCash  = 0.0\r
var float  peakSinceEntry  = na\r
var float  initPosQty      = 0.0\r
var float  netAtPosOpen    = 0.0\r
var int    closedCntAtOpen = 0\r
var bool   tp1Hit          = false\r
var int    barsInTrade     = 0\r
\r
// 雙軌獨立連損計數與鎖定狀態\r
var int    trendLossLong    = 0\r
var int    trendLossShort   = 0\r
var bool   trendLongLocked  = false\r
var bool   trendShortLocked = false\r
\r
var int    revLossLong      = 0\r
var int    revLossShort     = 0\r
var bool   revLongLocked    = false\r
var bool   revShortLocked   = false\r
\r
// 子模組獨立統計 (含真實單筆 R 累積，供 HUD 即時檢視)\r
var int    trendSetups     = 0\r
var int    trendWins       = 0\r
var float  trendNetPnL     = 0.0\r
var float  trendTotalR     = 0.0\r
var int    revSetups       = 0\r
var int    revWins         = 0\r
var float  revNetPnL       = 0.0\r
var float  revTotalR       = 0.0\r
\r
// 6 維互斥攔截計數器 (僅統計允許方向之原始訊號)\r
var int    cntBlkFee       = 0\r
var int    cntBlkSlWide    = 0\r
var int    cntBlkSpace     = 0\r
var int    cntBlkPanic     = 0\r
var int    cntBlkAdx       = 0\r
var int    cntBlkLock      = 0\r
\r
// 戰術標尺繪圖物件 (xloc.bar_time)\r
var line   lnEntry         = na\r
var line   lnSL            = na\r
var line   lnTP1           = na\r
var line   lnTP2           = na\r
var box    bxRisk          = na\r
var box    bxReward        = na\r
\r
// 情況 A：正常跨根持倉平倉結算\r
if strategy.position_size == 0 and strategy.position_size[1] != 0\r
    float tradePnL = strategy.netprofit - netAtPosOpen\r
    float tradeR   = activeRiskCash > 0 ? tradePnL / activeRiskCash : 0.0\r
    if activeEngine == 1\r
        trendSetups += 1\r
        trendNetPnL += tradePnL\r
        trendTotalR += tradeR\r
        if tradePnL > 0\r
            trendWins += 1\r
        if activeDir == 1\r
            trendLossLong := tradePnL < 0 ? trendLossLong + 1 : 0\r
            if i_maxTrendLoss > 0 and trendLossLong >= i_maxTrendLoss\r
                trendLongLocked := true\r
        else if activeDir == -1\r
            trendLossShort := tradePnL < 0 ? trendLossShort + 1 : 0\r
            if i_maxTrendLoss > 0 and trendLossShort >= i_maxTrendLoss\r
                trendShortLocked := true\r
    else if activeEngine == 2\r
        revSetups += 1\r
        revNetPnL += tradePnL\r
        revTotalR += tradeR\r
        if tradePnL > 0\r
            revWins += 1\r
        if activeDir == 1\r
            revLossLong := tradePnL < 0 ? revLossLong + 1 : 0\r
            if i_maxRevLoss > 0 and revLossLong >= i_maxRevLoss\r
                revLongLocked := true\r
        else if activeDir == -1\r
            revLossShort := tradePnL < 0 ? revLossShort + 1 : 0\r
            if i_maxRevLoss > 0 and revLossShort >= i_maxRevLoss\r
                revShortLocked := true\r
\r
    if not na(lnEntry)\r
        line.set_x2(lnEntry, time)\r
        line.set_x2(lnSL, time)\r
        line.set_x2(lnTP1, time)\r
        line.set_x2(lnTP2, time)\r
        box.set_right(bxRisk, time)\r
        box.set_right(bxReward, time)\r
        lnEntry  := na\r
        lnSL     := na\r
        lnTP1    := na\r
        lnTP2    := na\r
        bxRisk   := na\r
        bxReward := na\r
\r
    activeDir      := 0\r
    activeEngine   := 0\r
    activeEntryId  := ""\r
    activeRiskCash := 0.0\r
    tp1Hit         := false\r
    barsInTrade    := 0\r
    initPosQty     := 0.0\r
\r
// 情況 B：進場當根 K 線內直接走完開平倉 (Same-bar Round-Trip)\r
if strategy.position_size == 0 and strategy.position_size[1] == 0 and pendingDir != 0 and strategy.closedtrades > closedCntBefore\r
    float sameBarPnL = strategy.netprofit - netBeforeEntry\r
    float sameBarR   = pendingRiskCash > 0 ? sameBarPnL / pendingRiskCash : 0.0\r
    if pendingEngine == 1\r
        trendSetups += 1\r
        trendNetPnL += sameBarPnL\r
        trendTotalR += sameBarR\r
        if sameBarPnL > 0\r
            trendWins += 1\r
        if pendingDir == 1\r
            trendLossLong := sameBarPnL < 0 ? trendLossLong + 1 : 0\r
            if i_maxTrendLoss > 0 and trendLossLong >= i_maxTrendLoss\r
                trendLongLocked := true\r
        else if pendingDir == -1\r
            trendLossShort := sameBarPnL < 0 ? trendLossShort + 1 : 0\r
            if i_maxTrendLoss > 0 and trendLossShort >= i_maxTrendLoss\r
                trendShortLocked := true\r
    else if pendingEngine == 2\r
        revSetups += 1\r
        revNetPnL += sameBarPnL\r
        revTotalR += sameBarR\r
        if sameBarPnL > 0\r
            revWins += 1\r
        if pendingDir == 1\r
            revLossLong := sameBarPnL < 0 ? revLossLong + 1 : 0\r
            if i_maxRevLoss > 0 and revLossLong >= i_maxRevLoss\r
                revLongLocked := true\r
        else if pendingDir == -1\r
            revLossShort := sameBarPnL < 0 ? revLossShort + 1 : 0\r
            if i_maxRevLoss > 0 and revLossShort >= i_maxRevLoss\r
                revShortLocked := true\r
    pendingDir      := 0\r
    pendingEngine   := 0\r
    pendingRiskCash := 0.0\r
\r
// 雙軌獨立解鎖條件\r
if trendLongLocked and validData and (close < emaMid or sBand < i_trendBandMin)\r
    trendLongLocked := false\r
    trendLossLong   := 0\r
\r
if trendShortLocked and validData and (close > emaMid or sBand > -i_trendBandMin)\r
    trendShortLocked := false\r
    trendLossShort   := 0\r
\r
if revLongLocked and validData and (high >= emaFast or math.abs(dAtr) < i_unlockDev)\r
    revLongLocked := false\r
    revLossLong   := 0\r
\r
if revShortLocked and validData and (low <= emaFast or math.abs(dAtr) < i_unlockDev)\r
    revShortLocked := false\r
    revLossShort   := 0\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 5. 持倉動態管理：順勢結構線 / 吊燈追蹤 vs 逆勢 EMA52 快速鎖利\r
// ═════════════════════════════════════════════════════════════════════════════\r
bool useChandTrail = i_trailMode == "ATR 吊燈移動止損 (Chandelier)" or i_trailMode == "雙重混合追蹤 (吊燈 + EMA52)"\r
bool useEmaBreak   = i_trailMode == "EMA52 結構收破出場" or i_trailMode == "雙重混合追蹤 (吊燈 + EMA52)"\r
\r
if strategy.position_size != 0\r
    if strategy.position_size[1] == 0\r
        activeDir       := strategy.position_size > 0 ? 1 : -1\r
        activeEngine    := pendingEngine != 0 ? pendingEngine : 1\r
        activeEntryId   := pendingEntryId != "" ? pendingEntryId : (activeDir == 1 ? "順勢回踩多" : "順勢回踩空")\r
        activeEntry     := strategy.position_avg_price\r
        activeSL        := pendingSL\r
        activeTrailSL   := pendingSL\r
        bool validSlDir  = (activeDir == 1 and activeEntry > activeSL) or (activeDir == -1 and activeEntry < activeSL)\r
        activeR         := validSlDir ? math.max(syminfo.mintick, math.abs(activeEntry - activeSL)) : math.max(syminfo.mintick, nz(pendingDist, atrVal))\r
        activeTp1       := pendingTp1\r
        activeTp2       := pendingTp2\r
        activeRiskCash  := pendingRiskCash > 0 ? pendingRiskCash : math.max(1e-6, riskBaseEq * (i_riskPct * 0.01))\r
        peakSinceEntry  := activeDir == 1 ? high : low\r
        initPosQty      := math.abs(strategy.position_size)\r
        netAtPosOpen    := netBeforeEntry\r
        closedCntAtOpen := strategy.closedtrades\r
        barsInTrade     := 1\r
        bool isZeroQty0  = (activeEngine == 1 and i_trendTp1Qty <= 0.0) or (activeEngine == 2 and i_revTp1Qty <= 0.0)\r
        tp1Hit          := isZeroQty0 ? (activeDir == 1 ? high >= activeTp1 : low <= activeTp1) : (strategy.closedtrades > closedCntBefore)\r
        pendingDir      := 0\r
        pendingEngine   := 0\r
        pendingRiskCash := 0.0\r
\r
        if i_showTradeBox\r
            int xEnd = time + tfMs * 6\r
            color themeCol = activeEngine == 2 ? COL_AMBER : (activeDir == 1 ? COL_CYAN : COL_MAGENTA)\r
            float initVisTarget = activeEngine == 1 ? (activeDir == 1 ? activeEntry + 3.0 * activeR : activeEntry - 3.0 * activeR) : activeTp2\r
            lnEntry  := line.new(time, activeEntry, xEnd, activeEntry, xloc = xloc.bar_time, color = color.new(COL_TEXT, 20), width = 1)\r
            lnSL     := line.new(time, activeSL, xEnd, activeSL, xloc = xloc.bar_time, color = color.new(COL_MAGENTA, 15), style = line.style_dashed, width = 1)\r
            lnTP1    := line.new(time, activeTp1, xEnd, activeTp1, xloc = xloc.bar_time, color = color.new(themeCol, 25), style = line.style_dotted, width = 1)\r
            lnTP2    := line.new(time, initVisTarget, xEnd, initVisTarget, xloc = xloc.bar_time, color = themeCol, width = 2)\r
            bxRisk   := box.new(time, math.max(activeEntry, activeSL), xEnd, math.min(activeEntry, activeSL), xloc = xloc.bar_time, border_color = color.new(COL_MAGENTA, 75), bgcolor = color.new(COL_MAGENTA, 88))\r
            bxReward := box.new(time, math.max(activeEntry, initVisTarget), xEnd, math.min(activeEntry, initVisTarget), xloc = xloc.bar_time, border_color = color.new(themeCol, 75), bgcolor = color.new(themeCol, 88))\r
    else\r
        barsInTrade    += 1\r
        peakSinceEntry := activeDir == 1 ? math.max(peakSinceEntry, high) : math.min(peakSinceEntry, low)\r
        bool isZeroQty  = (activeEngine == 1 and i_trendTp1Qty <= 0.0) or (activeEngine == 2 and i_revTp1Qty <= 0.0)\r
        if not tp1Hit\r
            if isZeroQty\r
                if (activeDir == 1 and high >= activeTp1) or (activeDir == -1 and low <= activeTp1)\r
                    tp1Hit := true\r
            else if strategy.closedtrades > closedCntAtOpen or math.abs(strategy.position_size) < initPosQty * 0.98\r
                tp1Hit := true\r
\r
    float beSL   = activeDir == 1 ? activeEntry * (1.0 + fRt) : activeEntry * (1.0 - fRt)\r
    float currSL = activeSL\r
    float visTop = activeTp2\r
\r
    // --- 分支 A：順勢回踩單動態追蹤 (TP1 鎖利/推保本 + 尾倉單向棘輪吊燈 / EMA52 破線) ---\r
    if activeEngine == 1\r
        if activeDir == 1\r
            float chandSL = peakSinceEntry - i_chandMult * atrVal\r
            if tp1Hit\r
                float nextSL  = useChandTrail ? math.max(beSL, chandSL) : beSL\r
                activeTrailSL := math.max(activeTrailSL, nextSL)\r
            currSL := tp1Hit ? activeTrailSL : activeSL\r
            visTop := math.max(activeEntry + 3.0 * activeR, peakSinceEntry)\r
\r
            if not tp1Hit and i_trendTp1Qty > 0.0\r
                strategy.exit("TL_TP1", from_entry = activeEntryId, qty_percent = i_trendTp1Qty, limit = activeTp1, stop = currSL, comment_profit = "TP1減倉", comment_loss = "結構止損")\r
            strategy.exit("TL_RUN", from_entry = activeEntryId, stop = currSL, comment_loss = tp1Hit ? "移動鎖利" : "結構止損")\r
\r
            if tp1Hit and useEmaBreak and close < emaMid\r
                strategy.close(activeEntryId, comment = "跌破EMA52")\r
        else if activeDir == -1\r
            float chandSL = peakSinceEntry + i_chandMult * atrVal\r
            if tp1Hit\r
                float nextSL  = useChandTrail ? math.min(beSL, chandSL) : beSL\r
                activeTrailSL := math.min(activeTrailSL, nextSL)\r
            currSL := tp1Hit ? activeTrailSL : activeSL\r
            visTop := math.min(activeEntry - 3.0 * activeR, peakSinceEntry)\r
\r
            if not tp1Hit and i_trendTp1Qty > 0.0\r
                strategy.exit("TS_TP1", from_entry = activeEntryId, qty_percent = i_trendTp1Qty, limit = activeTp1, stop = currSL, comment_profit = "TP1減倉", comment_loss = "結構止損")\r
            strategy.exit("TS_RUN", from_entry = activeEntryId, stop = currSL, comment_loss = tp1Hit ? "移動鎖利" : "結構止損")\r
\r
            if tp1Hit and useEmaBreak and close > emaMid\r
                strategy.close(activeEntryId, comment = "站上EMA52")\r
\r
        bool trendLossFloat = activeDir == 1 ? close < activeEntry : close > activeEntry\r
        if i_trendTimeStop > 0 and barsInTrade >= i_trendTimeStop and not tp1Hit and trendLossFloat\r
            strategy.close(activeEntryId, comment = "順勢時間止損")\r
\r
    // --- 分支 B：不對稱極值逆勢單管理 (固定 TP1 減倉推保本 + TP2 鎖定 EMA52 與封頂 R 取近) ---\r
    else if activeEngine == 2\r
        currSL := tp1Hit ? beSL : activeSL\r
        if activeDir == 1\r
            float capTp2L = activeEntry + effRevTp2R * activeR\r
            float dynTp2L = emaMid > activeTp1 ? math.min(emaMid, capTp2L) : capTp2L\r
            dynTp2L := math.max(activeTp1 + syminfo.mintick, dynTp2L)\r
            visTop  := dynTp2L\r
\r
            if not tp1Hit and i_revTp1Qty > 0.0\r
                strategy.exit("RL_TP1", from_entry = activeEntryId, qty_percent = i_revTp1Qty, limit = activeTp1, stop = currSL, comment_profit = "逆勢TP1", comment_loss = "結構止損")\r
            strategy.exit("RL_TP2", from_entry = activeEntryId, limit = dynTp2L, stop = currSL, comment_profit = "回歸EMA52", comment_loss = tp1Hit ? "保本出場" : "結構止損")\r
            if tp1Hit and close >= emaMid and close >= beSL\r
                strategy.close(activeEntryId, comment = "觸及EMA52")\r
        else if activeDir == -1\r
            float capTp2S = activeEntry - effRevTp2R * activeR\r
            float dynTp2S = emaMid < activeTp1 ? math.max(emaMid, capTp2S) : capTp2S\r
            dynTp2S := math.min(activeTp1 - syminfo.mintick, dynTp2S)\r
            visTop  := dynTp2S\r
\r
            if not tp1Hit and i_revTp1Qty > 0.0\r
                strategy.exit("RS_TP1", from_entry = activeEntryId, qty_percent = i_revTp1Qty, limit = activeTp1, stop = currSL, comment_profit = "逆勢TP1", comment_loss = "結構止損")\r
            strategy.exit("RS_TP2", from_entry = activeEntryId, limit = dynTp2S, stop = currSL, comment_profit = "回歸EMA52", comment_loss = tp1Hit ? "保本出場" : "結構止損")\r
            if tp1Hit and close <= emaMid and close <= beSL\r
                strategy.close(activeEntryId, comment = "觸及EMA52")\r
\r
        bool revLossFloat = activeDir == 1 ? close < activeEntry : close > activeEntry\r
        if i_revTimeStop > 0 and barsInTrade >= i_revTimeStop and not tp1Hit and revLossFloat\r
            strategy.close(activeEntryId, comment = "逆勢時間止損")\r
\r
    // 同步更新戰術標尺與移動止損線視覺顏色\r
    if not na(lnEntry)\r
        int xProj = time + tfMs * 4\r
        bool slInProfit = (activeDir == 1 and currSL > activeEntry) or (activeDir == -1 and currSL < activeEntry)\r
        line.set_x2(lnEntry, xProj)\r
        line.set_x2(lnSL, xProj)\r
        line.set_y1(lnSL, currSL)\r
        line.set_y2(lnSL, currSL)\r
        line.set_color(lnSL, slInProfit ? COL_CYAN : color.new(COL_MAGENTA, 15))\r
        line.set_x2(lnTP1, xProj)\r
        line.set_x2(lnTP2, xProj)\r
        line.set_y1(lnTP2, visTop)\r
        line.set_y2(lnTP2, visTop)\r
        box.set_right(bxRisk, xProj)\r
        box.set_right(bxReward, xProj)\r
        box.set_top(bxReward, math.max(activeEntry, visTop))\r
        box.set_bottom(bxReward, math.min(activeEntry, visTop))\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 6. 雙體制訊號引擎運算 (收盤確認、零重繪、順勢優先分流)\r
// ═════════════════════════════════════════════════════════════════════════════\r
float candleRange = high - low\r
\r
// --- 極端長實體暴走冷卻更新 ---\r
var int lastBearPanicBar = -99999\r
var int lastBullPanicBar = -99999\r
bool bearPanicNow = validData and candleRange > 0 and trVal > i_panicAtrMult * atrVal and close < open and (close - low) / candleRange <= 0.25\r
bool bullPanicNow = validData and candleRange > 0 and trVal > i_panicAtrMult * atrVal and close > open and (high - close) / candleRange <= 0.25\r
if bearPanicNow\r
    lastBearPanicBar := bar_index\r
if bullPanicNow\r
    lastBullPanicBar := bar_index\r
\r
bool bearPanicCool   = i_panicCooldown > 0 and (bar_index - lastBearPanicBar) <= i_panicCooldown\r
bool bullPanicCool   = i_panicCooldown > 0 and (bar_index - lastBullPanicBar) <= i_panicCooldown\r
bool adxAccelerating = validData and adxVal > i_adxMax and adxVal > adxVal[1]\r
\r
bool enableTrend     = i_engineMode == "雙棲全開 (順勢回踩 + 極值反轉)" or i_engineMode == "僅順勢回踩主引擎"\r
bool enableRev       = i_engineMode == "雙棲全開 (順勢回踩 + 極值反轉)" or i_engineMode == "僅不對稱極值副引擎"\r
bool allowLongDir    = i_tradeDir == "多空雙向" or i_tradeDir == "僅做多"\r
bool allowShortDir   = i_tradeDir == "多空雙向" or i_tradeDir == "僅做空"\r
bool periodPass      = not i_usePeriodLock or (not dayLockActive and not weekLockActive)\r
\r
// -----------------------------------------------------------------------------\r
// [模組一] 順勢回踩訊號判定 (EMA 20 > 52 > 200 多空排列 + 回踩價值口袋收復)\r
// -----------------------------------------------------------------------------\r
bool bullTrendStack  = validData and emaFast > emaMid and emaMid > emaSlow and sBand >= i_trendBandMin\r
bool bearTrendStack  = validData and emaFast < emaMid and emaMid < emaSlow and sBand <= -i_trendBandMin\r
\r
bool pbTouchLong     = minLowDistFast <= i_pbZoneAtr and low > emaSlow and close > emaMid and ((close - emaFast) / atrVal <= i_trendMaxChase)\r
bool pbTouchShort    = minHighDistFast <= i_pbZoneAtr and high < emaSlow and close < emaMid and ((emaFast - close) / atrVal <= i_trendMaxChase)\r
\r
bool pbPinLong       = lowDistFastAtr <= i_pbZoneAtr and candleRange >= 0.5 * atrVal and (close - low) / candleRange >= 0.55 and close >= emaFast\r
bool pbEngLong       = close > open and close >= emaFast and (close > high[1] or (close[1] < open[1] and close > open[1]))\r
\r
bool pbPinShort      = highDistFastAtr <= i_pbZoneAtr and candleRange >= 0.5 * atrVal and (high - close) / candleRange >= 0.55 and close <= emaFast\r
bool pbEngShort      = close < open and close <= emaFast and (close < low[1] or (close[1] > open[1] and close < open[1]))\r
\r
bool rawTrendLong    = enableTrend and bullTrendStack and pbTouchLong and (pbPinLong or pbEngLong)\r
bool rawTrendShort   = enableTrend and bearTrendStack and pbTouchShort and (pbPinShort or pbEngShort)\r
\r
float slTrendLong    = pbSwingLow - i_slBufAtr * atrVal\r
float distTrendLong  = close - slTrendLong\r
float pctTrendLong   = close > 0 ? distTrendLong / close : 0.0\r
bool  slWideTrLong   = distTrendLong > 0 and distTrendLong <= i_maxSlAtr * atrVal\r
bool  feeTrLong      = f_passFeeGuard(pctTrendLong, i_trendTp1R, i_feeGuardMode, fRt, cMax, i_minTpFeeMult)\r
bool  panicTrLong    = not bearPanicCool\r
bool  lockTrLong     = (i_maxTrendLoss == 0 or not trendLongLocked) and periodPass and strategy.equity > 0\r
\r
float slTrendShort   = pbSwingHigh + i_slBufAtr * atrVal\r
float distTrendShort = slTrendShort - close\r
float pctTrendShort  = close > 0 ? distTrendShort / close : 0.0\r
bool  slWideTrShort  = distTrendShort > 0 and distTrendShort <= i_maxSlAtr * atrVal\r
bool  feeTrShort     = f_passFeeGuard(pctTrendShort, i_trendTp1R, i_feeGuardMode, fRt, cMax, i_minTpFeeMult)\r
bool  panicTrShort   = not bullPanicCool\r
bool  lockTrShort    = (i_maxTrendLoss == 0 or not trendShortLocked) and periodPass and strategy.equity > 0\r
\r
// -----------------------------------------------------------------------------\r
// [模組二] 不對稱極值反轉訊號判定 (同步冷卻記憶窗 + 防追反彈尾段)\r
// -----------------------------------------------------------------------------\r
bool revExtLongA     = minDAtrLowWindow <= -i_kExtLong and sBand <= -i_kBandRev and close < emaFast\r
bool revExtShortA    = maxDAtrHighWin >= i_kExtShort and sBand >= i_kBandRev and close > emaFast\r
bool revExtLongB     = minDAtrWindow <= -i_kExtLong and sBand <= -i_kBandRev and close < emaFast\r
bool revExtShortB    = maxDAtrWindow >= i_kExtShort and sBand >= i_kBandRev and close > emaFast\r
\r
bool rsiPassLong     = not i_useRsiClimax or minRsiWindow <= i_rsiOversold\r
bool rsiPassShort    = not i_useRsiClimax or maxRsiWindow >= i_rsiOverbought\r
\r
bool revPinLong      = validData and candleRange >= i_pinMinAtr * atrVal and low < prevSweepLow and (close - low) / candleRange >= i_pinTailRatio\r
bool revPinShort     = validData and candleRange >= i_pinMinAtr * atrVal and high > prevSweepHigh and (high - close) / candleRange >= i_pinTailRatio\r
bool revEngLong      = validData and close > open and close > high[1]\r
bool revEngShort     = validData and close < open and close < low[1]\r
\r
bool rawRevLong      = enableRev and rsiPassLong and ((revExtLongA and revPinLong) or (revExtLongB and revEngLong))\r
bool rawRevShort     = enableRev and rsiPassShort and ((revExtShortA and revPinShort) or (revExtShortB and revEngShort))\r
\r
float slRevLong      = math.min(low, low[1]) - i_slBufAtr * atrVal\r
float distRevLong    = close - slRevLong\r
float pctRevLong     = close > 0 ? distRevLong / close : 0.0\r
bool  slWideRevLong  = distRevLong > 0 and distRevLong <= i_maxSlAtr * atrVal\r
bool  feeRevLong     = f_passFeeGuard(pctRevLong, i_revTp1R, i_feeGuardMode, fRt, cMax, i_minTpFeeMult)\r
bool  spaceRevLong   = (emaMid - close) >= i_revTp1R * distRevLong\r
bool  panicRevLong   = not bearPanicCool\r
bool  adxRevLong     = not adxAccelerating\r
bool  lockRevLong    = (i_maxRevLoss == 0 or not revLongLocked) and periodPass and strategy.equity > 0\r
\r
float slRevShort     = math.max(high, high[1]) + i_slBufAtr * atrVal\r
float distRevShort   = slRevShort - close\r
float pctRevShort    = close > 0 ? distRevShort / close : 0.0\r
bool  slWideRevShort = distRevShort > 0 and distRevShort <= i_maxSlAtr * atrVal\r
bool  feeRevShort    = f_passFeeGuard(pctRevShort, i_revTp1R, i_feeGuardMode, fRt, cMax, i_minTpFeeMult)\r
bool  spaceRevShort  = (close - emaMid) >= i_revTp1R * distRevShort\r
bool  panicRevShort  = not bullPanicCool\r
bool  adxRevShort    = not adxAccelerating\r
bool  lockRevShort   = (i_maxRevLoss == 0 or not revShortLocked) and periodPass and strategy.equity > 0\r
\r
// --- 最終開倉路由決策 (順勢優先，零衝突) ---\r
bool isFlat          = strategy.position_size == 0\r
bool enterTrendLong  = isFlat and allowLongDir and rawTrendLong and lockTrLong and panicTrLong and slWideTrLong and feeTrLong\r
bool enterTrendShort = isFlat and not enterTrendLong and allowShortDir and rawTrendShort and lockTrShort and panicTrShort and slWideTrShort and feeTrShort\r
bool enterRevLong    = isFlat and not enterTrendLong and not enterTrendShort and allowLongDir and rawRevLong and lockRevLong and panicRevLong and adxRevLong and slWideRevLong and feeRevLong and spaceRevLong\r
bool enterRevShort   = isFlat and not enterTrendLong and not enterTrendShort and not enterRevLong and allowShortDir and rawRevShort and lockRevShort and panicRevShort and adxRevShort and slWideRevShort and feeRevShort and spaceRevShort\r
\r
// --- 6 維互斥攔截原因統計 (僅針對允許方向且未成交的原始訊號) ---\r
if isFlat and allowLongDir and rawTrendLong and not enterTrendLong\r
    if not lockTrLong\r
        cntBlkLock += 1\r
    else if not panicTrLong\r
        cntBlkPanic += 1\r
    else if not slWideTrLong\r
        cntBlkSlWide += 1\r
    else if not feeTrLong\r
        cntBlkFee += 1\r
\r
if isFlat and allowShortDir and rawTrendShort and not enterTrendShort and not enterTrendLong\r
    if not lockTrShort\r
        cntBlkLock += 1\r
    else if not panicTrShort\r
        cntBlkPanic += 1\r
    else if not slWideTrShort\r
        cntBlkSlWide += 1\r
    else if not feeTrShort\r
        cntBlkFee += 1\r
\r
if isFlat and allowLongDir and rawRevLong and not enterRevLong and not enterTrendLong and not enterTrendShort\r
    if not lockRevLong\r
        cntBlkLock += 1\r
    else if not panicRevLong\r
        cntBlkPanic += 1\r
    else if not adxRevLong\r
        cntBlkAdx += 1\r
    else if not slWideRevLong\r
        cntBlkSlWide += 1\r
    else if not feeRevLong\r
        cntBlkFee += 1\r
    else if not spaceRevLong\r
        cntBlkSpace += 1\r
\r
if isFlat and allowShortDir and rawRevShort and not enterRevShort and not enterTrendLong and not enterTrendShort and not enterRevLong\r
    if not lockRevShort\r
        cntBlkLock += 1\r
    else if not panicRevShort\r
        cntBlkPanic += 1\r
    else if not adxRevShort\r
        cntBlkAdx += 1\r
    else if not slWideRevShort\r
        cntBlkSlWide += 1\r
    else if not feeRevShort\r
        cntBlkFee += 1\r
    else if not spaceRevShort\r
        cntBlkSpace += 1\r
\r
// -----------------------------------------------------------------------------\r
// 執行委託下單與首根保護掛單 (t+1 開盤成交；支援單利／複利與 0% 純推保本)\r
// -----------------------------------------------------------------------------\r
if enterTrendLong\r
    float riskCash = riskBaseEq * (i_riskPct * 0.01)\r
    float notional = math.min(riskCash / (pctTrendLong + fRt), strategy.equity * i_maxLeverage)\r
    float orderQty = close > 0 and syminfo.pointvalue > 0 ? notional / (close * syminfo.pointvalue) : 0.0\r
    float initTp1  = close + i_trendTp1R * distTrendLong\r
    if orderQty > 0\r
        pendingDir      := 1\r
        pendingEngine   := 1\r
        pendingEntryId  := "順勢回踩多"\r
        pendingSL       := slTrendLong\r
        pendingDist     := distTrendLong\r
        pendingTp1      := initTp1\r
        pendingTp2      := close + 3.0 * distTrendLong\r
        pendingRiskCash := math.max(1e-6, riskCash)\r
        netBeforeEntry  := strategy.netprofit\r
        closedCntBefore := strategy.closedtrades\r
\r
        strategy.entry("順勢回踩多", strategy.long, qty = orderQty, comment = "順勢回踩多")\r
        if i_trendTp1Qty > 0.0\r
            strategy.exit("TL_TP1", from_entry = "順勢回踩多", qty_percent = i_trendTp1Qty, limit = initTp1, stop = slTrendLong, comment_profit = "TP1減倉", comment_loss = "結構止損")\r
        strategy.exit("TL_RUN", from_entry = "順勢回踩多", stop = slTrendLong, comment_loss = "結構止損")\r
\r
if enterTrendShort\r
    float riskCash = riskBaseEq * (i_riskPct * 0.01)\r
    float notional = math.min(riskCash / (pctTrendShort + fRt), strategy.equity * i_maxLeverage)\r
    float orderQty = close > 0 and syminfo.pointvalue > 0 ? notional / (close * syminfo.pointvalue) : 0.0\r
    float initTp1  = close - i_trendTp1R * distTrendShort\r
    if orderQty > 0\r
        pendingDir      := -1\r
        pendingEngine   := 1\r
        pendingEntryId  := "順勢回踩空"\r
        pendingSL       := slTrendShort\r
        pendingDist     := distTrendShort\r
        pendingTp1      := initTp1\r
        pendingTp2      := close - 3.0 * distTrendShort\r
        pendingRiskCash := math.max(1e-6, riskCash)\r
        netBeforeEntry  := strategy.netprofit\r
        closedCntBefore := strategy.closedtrades\r
\r
        strategy.entry("順勢回踩空", strategy.short, qty = orderQty, comment = "順勢回踩空")\r
        if i_trendTp1Qty > 0.0\r
            strategy.exit("TS_TP1", from_entry = "順勢回踩空", qty_percent = i_trendTp1Qty, limit = initTp1, stop = slTrendShort, comment_profit = "TP1減倉", comment_loss = "結構止損")\r
        strategy.exit("TS_RUN", from_entry = "順勢回踩空", stop = slTrendShort, comment_loss = "結構止損")\r
\r
if enterRevLong\r
    float riskCash = riskBaseEq * (i_riskPct * 0.01)\r
    float notional = math.min(riskCash / (pctRevLong + fRt), strategy.equity * i_maxLeverage)\r
    float orderQty = close > 0 and syminfo.pointvalue > 0 ? notional / (close * syminfo.pointvalue) : 0.0\r
    float initTp1  = close + i_revTp1R * distRevLong\r
    float capTp2   = close + effRevTp2R * distRevLong\r
    float initTp2  = math.max(initTp1 + syminfo.mintick, emaMid > initTp1 ? math.min(emaMid, capTp2) : capTp2)\r
    if orderQty > 0\r
        pendingDir      := 1\r
        pendingEngine   := 2\r
        pendingEntryId  := "極值反轉多"\r
        pendingSL       := slRevLong\r
        pendingDist     := distRevLong\r
        pendingTp1      := initTp1\r
        pendingTp2      := initTp2\r
        pendingRiskCash := math.max(1e-6, riskCash)\r
        netBeforeEntry  := strategy.netprofit\r
        closedCntBefore := strategy.closedtrades\r
\r
        strategy.entry("極值反轉多", strategy.long, qty = orderQty, comment = "極值反轉多")\r
        if i_revTp1Qty > 0.0\r
            strategy.exit("RL_TP1", from_entry = "極值反轉多", qty_percent = i_revTp1Qty, limit = initTp1, stop = slRevLong, comment_profit = "逆勢TP1", comment_loss = "結構止損")\r
        strategy.exit("RL_TP2", from_entry = "極值反轉多", limit = initTp2, stop = slRevLong, comment_profit = "回歸EMA52", comment_loss = "結構止損")\r
\r
if enterRevShort\r
    float riskCash = riskBaseEq * (i_riskPct * 0.01)\r
    float notional = math.min(riskCash / (pctRevShort + fRt), strategy.equity * i_maxLeverage)\r
    float orderQty = close > 0 and syminfo.pointvalue > 0 ? notional / (close * syminfo.pointvalue) : 0.0\r
    float initTp1  = close - i_revTp1R * distRevShort\r
    float capTp2   = close - effRevTp2R * distRevShort\r
    float initTp2  = math.min(initTp1 - syminfo.mintick, emaMid < initTp1 ? math.max(emaMid, capTp2) : capTp2)\r
    if orderQty > 0\r
        pendingDir      := -1\r
        pendingEngine   := 2\r
        pendingEntryId  := "極值反轉空"\r
        pendingSL       := slRevShort\r
        pendingDist     := distRevShort\r
        pendingTp1      := initTp1\r
        pendingTp2      := initTp2\r
        pendingRiskCash := math.max(1e-6, riskCash)\r
        netBeforeEntry  := strategy.netprofit\r
        closedCntBefore := strategy.closedtrades\r
\r
        strategy.entry("極值反轉空", strategy.short, qty = orderQty, comment = "極值反轉空")\r
        if i_revTp1Qty > 0.0\r
            strategy.exit("RS_TP1", from_entry = "極值反轉空", qty_percent = i_revTp1Qty, limit = initTp1, stop = slRevShort, comment_profit = "逆勢TP1", comment_loss = "結構止損")\r
        strategy.exit("RS_TP2", from_entry = "極值反轉空", limit = initTp2, stop = slRevShort, comment_profit = "回歸EMA52", comment_loss = "結構止損")\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 7. 雙層霓虹曲線、價值回踩雲帶與分級訊號標記\r
// ═════════════════════════════════════════════════════════════════════════════\r
color slowBaseCol = close >= emaSlow ? COL_CYAN : COL_MAGENTA\r
plot(emaSlow, "EMA 200 光暈層", color = color.new(slowBaseCol, 78), linewidth = 6)\r
pSlow = plot(emaSlow, "EMA 200 長期中軸", color = slowBaseCol, linewidth = 2)\r
pMid  = plot(emaMid, "EMA 52 結構防線", color = color.new(COL_SKY, 25), linewidth = 1)\r
pFast = plot(emaFast, "EMA 20 回踩價值軸", color = color.new(COL_TEXT, 35), linewidth = 1)\r
\r
color valuePocketCol = bullTrendStack ? color.new(COL_CYAN, 82) : bearTrendStack ? color.new(COL_MAGENTA, 82) : color.new(COL_MUTED, 95)\r
color macroCloudCol  = emaMid > emaSlow ? color.new(COL_CYAN, 91) : color.new(COL_MAGENTA, 91)\r
fill(pFast, pMid, color = valuePocketCol, title = "EMA 20-52 順勢回踩價值口袋")\r
fill(pMid, pSlow, color = macroCloudCol, title = "EMA 52-200 宏觀趨勢雲帶")\r
\r
plotshape(enterTrendLong, title = "順勢回踩多", style = shape.triangleup, location = location.belowbar, color = COL_CYAN, size = size.tiny, text = "順多", textcolor = COL_CYAN)\r
plotshape(enterTrendShort, title = "順勢回踩空", style = shape.triangledown, location = location.abovebar, color = COL_MAGENTA, size = size.tiny, text = "順空", textcolor = COL_MAGENTA)\r
plotshape(enterRevLong, title = "極值反轉多", style = shape.diamond, location = location.belowbar, color = COL_AMBER, size = size.tiny, text = "逆多", textcolor = COL_AMBER)\r
plotshape(enterRevShort, title = "極值反轉空", style = shape.diamond, location = location.abovebar, color = COL_AMBER, size = size.tiny, text = "逆空", textcolor = COL_AMBER)\r
\r
bool blockedLong  = isFlat and allowLongDir and (rawTrendLong or rawRevLong) and not enterTrendLong and not enterRevLong\r
bool blockedShort = isFlat and allowShortDir and (rawTrendShort or rawRevShort) and not enterTrendShort and not enterRevShort\r
plotshape(i_showBlocked and blockedLong, title = "多頭攔截標記", style = shape.xcross, location = location.belowbar, color = color.new(COL_MUTED, 35), size = size.tiny)\r
plotshape(i_showBlocked and blockedShort, title = "空頭攔截標記", style = shape.xcross, location = location.abovebar, color = color.new(COL_MUTED, 35), size = size.tiny)\r
\r
// ═════════════════════════════════════════════════════════════════════════════\r
// 8. 緊湊型雙棲戰術監控 HUD 面板 (Tactical Telemetry HUD)\r
// ═════════════════════════════════════════════════════════════════════════════\r
var table hud = table.new(position.top_right, 2, 11, bgcolor = COL_BG_HUD, border_color = COL_BORDER, border_width = 1, frame_color = COL_BORDER, frame_width = 1)\r
\r
if (barstate.islastconfirmedhistory or barstate.islast) and i_showHud\r
    string regimeStr = dAtr <= -i_kExtLong ? "極端恐慌超賣區" : dAtr >= i_kExtShort ? "極端噴出超買區" : bullTrendStack ? "多頭順勢推進區" : bearTrendStack ? "空頭順勢推進區" : "均線糾纏盤整區"\r
    color  regimeCol = (dAtr <= -i_kExtLong or dAtr >= i_kExtShort) ? COL_AMBER : bullTrendStack ? COL_CYAN : bearTrendStack ? COL_MAGENTA : COL_MUTED\r
\r
    float  refK      = dAtr < 0 ? i_kExtLong : i_kExtShort\r
    string devBar    = f_energyBar(math.abs(dAtr) / math.max(0.1, refK), 8)\r
    color  devCol    = (dAtr <= -i_kExtLong or dAtr >= i_kExtShort) ? COL_AMBER : COL_TEXT\r
\r
    bool   anyEmpty  = (enableTrend and isEmptySetTrend) or (enableRev and isEmptySetRev)\r
    string capStr    = isFixedCap ? "單利研究" : "動態複利"\r
    string volStr    = anyEmpty ? "波動不足(空集合)" : "區間正常"\r
    color  volCol    = anyEmpty ? COL_AMBER : COL_CYAN\r
\r
    bool   anyLocked = trendLongLocked or trendShortLocked or revLongLocked or revShortLocked or not periodPass\r
    string lockStr   = not periodPass ? "日/週回撤停機" : (trendLongLocked or trendShortLocked) ? "順勢鎖定中" : (revLongLocked or revShortLocked) ? "逆勢鎖定中" : (bearPanicCool or bullPanicCool) ? "暴走冷卻中" : "全防線正常"\r
    color  lockCol   = (anyLocked or bearPanicCool or bullPanicCool) ? COL_AMBER : COL_CYAN\r
\r
    float  tWinRate  = trendSetups > 0 ? (trendWins * 100.0 / trendSetups) : 0.0\r
    float  rWinRate  = revSetups > 0 ? (revWins * 100.0 / revSetups) : 0.0\r
    float  tAvgR     = trendSetups > 0 ? (trendTotalR / trendSetups) : 0.0\r
    float  rAvgR     = revSetups > 0 ? (revTotalR / revSetups) : 0.0\r
    float  pfVal     = strategy.grossloss > 0 ? strategy.grossprofit / strategy.grossloss : 0.0\r
    string pfStr     = strategy.grossloss > 0 ? str.tostring(pfVal, "0.00") : "—"\r
\r
    table.cell(hud, 0, 0, "EVPC Pro [W.AIgo]", text_color = COL_CYAN, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 0, syminfo.ticker + " · " + timeframe.period, text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 1, "當前市場體制", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 1, regimeStr, text_color = regimeCol, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 2, "標準化乖離 D_ATR", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 2, str.tostring(dAtr, "+0.00;-0.00") + " " + devBar, text_color = devCol, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 3, "雲帶展開 / RSI", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 3, str.tostring(sBand, "+0.00;-0.00") + " ATR | RSI " + str.tostring(rsiVal, "0.0"), text_color = COL_TEXT, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 4, "波動空間 / 資金模式", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 4, volStr + " | " + capStr, text_color = volCol, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 5, "風控鎖 / 冷卻狀態", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 5, lockStr, text_color = lockCol, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 6, "順勢 (筆/勝/淨/期望)", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 6, str.tostring(trendSetups) + "筆 | " + str.tostring(tWinRate, "0.0") + "% | " + str.tostring(trendNetPnL, "+0;-0") + "U (" + str.tostring(tAvgR, "+0.00;-0.00") + "R)", text_color = trendNetPnL >= 0 ? COL_CYAN : COL_MAGENTA, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 7, "逆勢 (筆/勝/淨/期望)", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 7, str.tostring(revSetups) + "筆 | " + str.tostring(rWinRate, "0.0") + "% | " + str.tostring(revNetPnL, "+0;-0") + "U (" + str.tostring(rAvgR, "+0.00;-0.00") + "R)", text_color = revNetPnL >= 0 ? COL_AMBER : COL_MAGENTA, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 8, "攔截-成本 (費/寬/空)", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 8, str.tostring(cntBlkFee) + " / " + str.tostring(cntBlkSlWide) + " / " + str.tostring(cntBlkSpace), text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 9, "攔截-風控 (暴/ADX/鎖)", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 9, str.tostring(cntBlkPanic) + " / " + str.tostring(cntBlkAdx) + " / " + str.tostring(cntBlkLock), text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_right)\r
\r
    table.cell(hud, 0, 10, "總獲利因子 PF / MDD", text_color = COL_MUTED, text_size = size.tiny, text_halign = text.align_left)\r
    table.cell(hud, 1, 10, pfStr + " | -" + str.tostring(maxDdPct, "0.0") + "%", text_color = pfVal >= 1.3 ? COL_CYAN : COL_MAGENTA, text_size = size.tiny, text_halign = text.align_right)\r
`;export{e as default};