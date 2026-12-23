/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
var e=`// This Pine Script® code is subject to the terms of the Mozilla Public License 2.0 at https://mozilla.org/MPL/2.0/\r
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
                table.cell(hud, 1, 5, gapTxt,                             text_color=gapCol, text_size=tSize, bgcolor=bgRow, text_halign=text.align_right, text_font_family=font.family_monospace)`;export{e as default};