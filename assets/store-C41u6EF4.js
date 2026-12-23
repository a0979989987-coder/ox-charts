const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./exchanges-Bo2qVCYT.js","./rolldown-runtime-BCiCTKAo.js","./data-C9Qwan6t.js","./react-KEMAEj3_.js","./tickers-B_tgglJf.js","./i18n-BT8C_zgd.js","./preload-helper-DclECHGd.js","./feed-CyyCy7cn.js"])))=>i.map(i=>d[i]);
/*! © 2026 OX Trading (Snsheng) — https://oxtrading.app — All rights reserved. 未經書面授權，禁止複製、修改、反編譯、散布。 */
import{r as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,r}from"./react-KEMAEj3_.js";import{i,t as a}from"./i18n-BT8C_zgd.js";import{_ as o,b as s,d as c,f as l,m as u,p as d,r as f,s as p,t as m,u as h,x as g}from"./exchanges-Bo2qVCYT.js";import{t as _}from"./preload-helper-DclECHGd.js";import{H as v,N as y,O as b}from"./clubApi-DMnm6HPZ.js";import{u as x}from"./t7promo-CjpMIr41.js";import{l as S}from"./keep-DRcXE1Ih.js";var C=new Set,ee=4e3;function te(e,t,n,r=0){for(let i of[...C].reverse()){if(!i.tips.length)continue;let a=i.paneEl();if(!a||!(n instanceof Node)||!a.contains(n))continue;let o=a.getBoundingClientRect(),s=e-o.left,c=t-o.top;for(let e=i.tips.length-1;e>=0;e--){let t=i.tips[e];if(s>=t.x-r&&s<=t.x+t.w+r&&c>=t.y-r&&c<=t.y+t.h+r)return{x:o.left+t.x,y:o.top+t.y,w:t.w,h:t.h,text:t.text.slice(0,ee)}}}return null}var w=`oxc-kv`,ne=`kv`,T=null;function re(){return T||=new Promise(e=>{try{let t=indexedDB.open(w,1);t.onupgradeneeded=()=>t.result.createObjectStore(ne),t.onsuccess=()=>e(t.result),t.onerror=()=>e(null),t.onblocked=()=>e(null)}catch{e(null)}}),T}async function ie(e){let t=await re();if(t)return new Promise(n=>{try{let r=t.transaction(ne,`readonly`).objectStore(ne).get(e);r.onsuccess=()=>n(r.result),r.onerror=()=>n(void 0)}catch{n(void 0)}})}async function ae(e,t){let n=await re();n&&await new Promise(r=>{try{let i=n.transaction(ne,`readwrite`);i.objectStore(ne).put(t,e),i.oncomplete=()=>r(),i.onerror=()=>r(),i.onabort=()=>r()}catch{r()}})}function oe(e){try{let t=[];for(let n=0;n<localStorage.length;n++){let r=localStorage.key(n)||``;r!==e&&(r.startsWith(`oxc.bc.`)||r.startsWith(`oxc.symbols.`)||r.startsWith(`oxc.pop.`))&&t.push(r)}t.forEach(e=>localStorage.removeItem(e))}catch{}}function se(e,t){try{return localStorage.setItem(e,t),!0}catch{}oe(e);try{return localStorage.setItem(e,t),!0}catch{return!1}}var ce=null,le=!1;function E(e){ce=e}var ue={getItem:e=>{try{return localStorage.getItem(e)}catch{return null}},setItem:(e,t)=>{if(!se(e,t)&&ce&&!le){le=!0;try{ce()}catch{}}},removeItem:e=>{try{localStorage.removeItem(e)}catch{}}},de={PAXG:{k:`gold`,n:`PAX Gold`,zh:`PAX Gold`,r:`GLOBAL`,d:`paxos.com`},XAUT:{k:`gold`,n:`Tether Gold`,zh:`Tether Gold`,r:`GLOBAL`,d:`tether.to`},TSLA:{k:`stock`,n:`Tesla`,zh:`特斯拉`,r:`US`,d:`tesla.com`},CRCL:{k:`stock`,n:`Circle Internet Group`,zh:`Circle`,r:`US`,d:`circle.com`},NVDA:{k:`stock`,n:`NVIDIA`,zh:`輝達`,r:`US`,d:`nvidia.com`},GOOGL:{k:`stock`,n:`Alphabet (Google)`,zh:`Alphabet 谷歌`,r:`US`,d:`google.com`},AAPL:{k:`stock`,n:`Apple`,zh:`蘋果`,r:`US`,d:`apple.com`},AMZN:{k:`stock`,n:`Amazon`,zh:`亞馬遜`,r:`US`,d:`amazon.com`},META:{k:`stock`,n:`Meta Platforms`,zh:`Meta`,r:`US`,d:`meta.com`},MCD:{k:`stock`,n:`McDonald's`,zh:`麥當勞`,r:`US`,d:`mcdonalds.com`},MSTR:{k:`stock`,n:`Strategy (MicroStrategy)`,zh:`Strategy`,r:`US`,d:`strategy.com`},COIN:{k:`stock`,n:`Coinbase`,zh:`Coinbase`,r:`US`,d:`coinbase.com`},HOOD:{k:`stock`,n:`Robinhood`,zh:`Robinhood`,r:`US`,d:`robinhood.com`},ARM:{k:`stock`,n:`Arm Holdings`,zh:`安謀`,r:`US`,d:`arm.com`},ASML:{k:`stock`,n:`ASML`,zh:`艾司摩爾`,r:`EU`,d:`asml.com`},BABA:{k:`stock`,n:`Alibaba`,zh:`阿里巴巴`,r:`CN`,d:`alibaba.com`},INTC:{k:`stock`,n:`Intel`,zh:`英特爾`,r:`US`,d:`intel.com`},IBM:{k:`stock`,n:`IBM`,zh:`IBM`,r:`US`,d:`ibm.com`},APP:{k:`stock`,n:`AppLovin`,zh:`AppLovin`,r:`US`,d:`applovin.com`},GE:{k:`stock`,n:`GE Aerospace`,zh:`奇異航太`,r:`US`,d:`geaerospace.com`},ORCL:{k:`stock`,n:`Oracle`,zh:`甲骨文`,r:`US`,d:`oracle.com`},PLTR:{k:`stock`,n:`Palantir`,zh:`Palantir`,r:`US`,d:`palantir.com`},GME:{k:`stock`,n:`GameStop`,zh:`遊戲驛站`,r:`US`,d:`gamestop.com`},MRVL:{k:`stock`,n:`Marvell Technology`,zh:`邁威爾`,r:`US`,d:`marvell.com`},MSFT:{k:`stock`,n:`Microsoft`,zh:`微軟`,r:`US`,d:`microsoft.com`},NFLX:{k:`stock`,n:`Netflix`,zh:`網飛`,r:`US`,d:`netflix.com`},FUTU:{k:`stock`,n:`Futu Holdings`,zh:`富途控股`,r:`CN`,d:`futuholdings.com`},JD:{k:`stock`,n:`JD.com`,zh:`京東`,r:`CN`,d:`jd.com`},RDDT:{k:`stock`,n:`Reddit`,zh:`Reddit`,r:`US`,d:`redditinc.com`},QQQ:{k:`etf`,n:`Invesco QQQ Trust`,zh:`納斯達克100 ETF`,r:`US`,d:`invesco.com`},CSCO:{k:`stock`,n:`Cisco`,zh:`思科`,r:`US`,d:`cisco.com`},PEP:{k:`stock`,n:`PepsiCo`,zh:`百事`,r:`US`,d:`pepsico.com`},ACNSTOCK:{k:`stock`,n:`Accenture`,zh:`埃森哲`,r:`US`,d:`accenture.com`},MA:{k:`stock`,n:`Mastercard`,zh:`萬事達卡`,r:`US`,d:`mastercard.com`},UNH:{k:`stock`,n:`UnitedHealth Group`,zh:`聯合健康`,r:`US`,d:`unitedhealthgroup.com`},LLY:{k:`stock`,n:`Eli Lilly`,zh:`禮來`,r:`US`,d:`lilly.com`},XAU:{k:`cmdty`,n:`Gold`,zh:`黃金`,r:`GLOBAL`,d:``},XAG:{k:`cmdty`,n:`Silver`,zh:`白銀`,r:`GLOBAL`,d:``},XPT:{k:`cmdty`,n:`Platinum`,zh:`鉑金`,r:`GLOBAL`,d:``},XPD:{k:`cmdty`,n:`Palladium`,zh:`鈀金`,r:`GLOBAL`,d:``},AVGO:{k:`stock`,n:`Broadcom`,zh:`博通`,r:`US`,d:`broadcom.com`},MU:{k:`stock`,n:`Micron Technology`,zh:`美光`,r:`US`,d:`micron.com`},SPY:{k:`etf`,n:`SPDR S&P 500 ETF`,zh:`標普500 ETF`,r:`US`,d:`ssga.com`},COST:{k:`stock`,n:`Costco`,zh:`好市多`,r:`US`,d:`costco.com`},WMT:{k:`stock`,n:`Walmart`,zh:`沃爾瑪`,r:`US`,d:`walmart.com`},TSM:{k:`stock`,n:`TSMC (ADR)`,zh:`台積電 ADR`,r:`TW`,d:`tsmc.com`},COPPER:{k:`cmdty`,n:`Copper`,zh:`銅`,r:`GLOBAL`,d:``},COP:{k:`stock`,n:`ConocoPhillips`,zh:`康菲石油`,r:`US`,d:`conocophillips.com`},XOM:{k:`stock`,n:`Exxon Mobil`,zh:`埃克森美孚`,r:`US`,d:`exxonmobil.com`},OXY:{k:`stock`,n:`Occidental Petroleum`,zh:`西方石油`,r:`US`,d:`oxy.com`},CL:{k:`cmdty`,n:`WTI Crude Oil`,zh:`WTI 原油`,r:`GLOBAL`,d:``},EWJ:{k:`etf`,n:`iShares MSCI Japan ETF`,zh:`iShares 日本 ETF`,r:`JP`,d:`ishares.com`},EWY:{k:`etf`,n:`iShares MSCI South Korea ETF`,zh:`iShares 南韓 ETF`,r:`KR`,d:`ishares.com`},EWT:{k:`etf`,n:`iShares MSCI Taiwan ETF`,zh:`iShares 台灣 ETF`,r:`TW`,d:`ishares.com`},KWEB:{k:`etf`,n:`KraneShares CSI China Internet ETF`,zh:`KraneShares 中國互聯網 ETF`,r:`CN`,d:`kraneshares.com`},TQQQ:{k:`etf`,n:`ProShares UltraPro QQQ`,zh:`ProShares 三倍做多納指 ETF`,r:`US`,d:`proshares.com`},SQQQ:{k:`etf`,n:`ProShares UltraPro Short QQQ`,zh:`ProShares 三倍做空納指 ETF`,r:`US`,d:`proshares.com`},BZ:{k:`cmdty`,n:`Brent Crude Oil`,zh:`布蘭特原油`,r:`GLOBAL`,d:``},NATGAS:{k:`cmdty`,n:`Natural Gas`,zh:`天然氣`,r:`GLOBAL`,d:``},RKLB:{k:`stock`,n:`Rocket Lab`,zh:`火箭實驗室`,r:`US`,d:`rocketlabusa.com`},BA:{k:`stock`,n:`Boeing`,zh:`波音`,r:`US`,d:`boeing.com`},SOXL:{k:`etf`,n:`Direxion Daily Semiconductor Bull 3X`,zh:`Direxion 三倍做多費半 ETF`,r:`US`,d:`direxion.com`},SOXS:{k:`etf`,n:`Direxion Daily Semiconductor Bear 3X`,zh:`Direxion 三倍做空費半 ETF`,r:`US`,d:`direxion.com`},INDA:{k:`etf`,n:`iShares MSCI India ETF`,zh:`iShares 印度 ETF`,r:`IN`,d:`ishares.com`},EWH:{k:`etf`,n:`iShares MSCI Hong Kong ETF`,zh:`iShares 香港 ETF`,r:`HK`,d:`ishares.com`},FLY:{k:`stock`,n:`Firefly Aerospace`,zh:`Firefly Aerospace`,r:`US`,d:`fireflyspace.com`},SNDK:{k:`stock`,n:`Sandisk`,zh:`閃迪`,r:`US`,d:`sandisk.com`},LITE:{k:`stock`,n:`Lumentum`,zh:`Lumentum`,r:`US`,d:`lumentum.com`},AMD:{k:`stock`,n:`AMD`,zh:`超微`,r:`US`,d:`amd.com`},AMAT:{k:`stock`,n:`Applied Materials`,zh:`應用材料`,r:`US`,d:`appliedmaterials.com`},STXSTOCK:{k:`stock`,n:`Seagate Technology`,zh:`希捷`,r:`US`,d:`seagate.com`},AAOI:{k:`stock`,n:`Applied Optoelectronics`,zh:`AAOI`,r:`US`,d:`ao-inc.com`},COHR:{k:`stock`,n:`Coherent`,zh:`Coherent`,r:`US`,d:`coherent.com`},BE:{k:`stock`,n:`Bloom Energy`,zh:`Bloom Energy`,r:`US`,d:`bloomenergy.com`},NBIS:{k:`stock`,n:`Nebius Group`,zh:`Nebius`,r:`EU`,d:`nebius.com`},IONQ:{k:`stock`,n:`IonQ`,zh:`IonQ`,r:`US`,d:`ionq.com`},OKLO:{k:`stock`,n:`Oklo`,zh:`Oklo`,r:`US`,d:`oklo.com`},MP:{k:`stock`,n:`MP Materials`,zh:`MP Materials`,r:`US`,d:`mpmaterials.com`},CRDO:{k:`stock`,n:`Credo Technology`,zh:`Credo`,r:`US`,d:`credosemi.com`},CRWV:{k:`stock`,n:`CoreWeave`,zh:`CoreWeave`,r:`US`,d:`coreweave.com`},APLD:{k:`stock`,n:`Applied Digital`,zh:`Applied Digital`,r:`US`,d:`applieddigital.com`},KLAC:{k:`stock`,n:`KLA Corporation`,zh:`科磊`,r:`US`,d:`kla.com`},AXTI:{k:`stock`,n:`AXT Inc`,zh:`AXT`,r:`US`,d:`axt.com`},LWLG:{k:`stock`,n:`Lightwave Logic`,zh:`Lightwave Logic`,r:`US`,d:`lightwavelogic.com`},KOPN:{k:`stock`,n:`Kopin`,zh:`Kopin`,r:`US`,d:`kopin.com`},DRAM:{k:`etf`,n:`Roundhill Memory ETF`,zh:`Roundhill 記憶體 ETF`,r:`US`,d:`roundhillinvestments.com`},USAR:{k:`stock`,n:`USA Rare Earth`,zh:`USA Rare Earth`,r:`US`,d:`usarareearth.com`},NIO:{k:`stock`,n:`NIO`,zh:`蔚來`,r:`CN`,d:`nio.com`},CBRS:{k:`stock`,n:`Cerebras Systems`,zh:`Cerebras`,r:`US`,d:`cerebras.ai`},INFQ:{k:`stock`,n:`Infleqtion`,zh:`Infleqtion`,r:`US`,d:`infleqtion.com`},VRT:{k:`stock`,n:`Vertiv`,zh:`Vertiv`,r:`US`,d:`vertiv.com`},ETN:{k:`stock`,n:`Eaton`,zh:`伊頓`,r:`US`,d:`eaton.com`},NOKSTOCK:{k:`stock`,n:`Nokia`,zh:`諾基亞`,r:`EU`,d:`nokia.com`},OUST:{k:`stock`,n:`Ouster`,zh:`Ouster`,r:`US`,d:`ouster.com`},POET:{k:`stock`,n:`POET Technologies`,zh:`POET`,r:`US`,d:`poet-technologies.com`},ONDS:{k:`stock`,n:`Ondas Holdings`,zh:`Ondas`,r:`US`,d:`ondas.com`},RDW:{k:`stock`,n:`Redwire`,zh:`Redwire`,r:`US`,d:`redwirespace.com`},QCOM:{k:`stock`,n:`Qualcomm`,zh:`高通`,r:`US`,d:`qualcomm.com`},WDC:{k:`stock`,n:`Western Digital`,zh:`威騰電子`,r:`US`,d:`westerndigital.com`},SMCI:{k:`stock`,n:`Super Micro Computer`,zh:`美超微`,r:`US`,d:`supermicro.com`},ASTS:{k:`stock`,n:`AST SpaceMobile`,zh:`AST SpaceMobile`,r:`US`,d:`ast-science.com`},SPCX:{k:`pre`,n:`SpaceX`,zh:`SpaceX`,r:`US`,d:`spacex.com`},NDX100:{k:`index`,n:`Nasdaq 100`,zh:`那斯達克100`,r:`US`,d:``},SP500:{k:`index`,n:`S&P 500`,zh:`標普500`,r:`US`,d:``},JOBY:{k:`stock`,n:`Joby Aviation`,zh:`Joby Aviation`,r:`US`,d:`jobyaviation.com`},ACHR:{k:`stock`,n:`Archer Aviation`,zh:`Archer Aviation`,r:`US`,d:`archer.com`},RGTI:{k:`stock`,n:`Rigetti Computing`,zh:`Rigetti`,r:`US`,d:`rigetti.com`},QBTS:{k:`stock`,n:`D-Wave Quantum`,zh:`D-Wave`,r:`US`,d:`dwavequantum.com`},QUBT:{k:`stock`,n:`Quantum Computing Inc`,zh:`Quantum Computing`,r:`US`,d:`quantumcomputinginc.com`},ARQQ:{k:`stock`,n:`Arqit Quantum`,zh:`Arqit Quantum`,r:`EU`,d:`arqit.uk`},BRKB:{k:`stock`,n:`Berkshire Hathaway (B)`,zh:`波克夏 B`,r:`US`,d:`berkshirehathaway.com`},PANW:{k:`stock`,n:`Palo Alto Networks`,zh:`派拓網路`,r:`US`,d:`paloaltonetworks.com`},OPENAI:{k:`pre`,n:`OpenAI`,zh:`OpenAI`,r:`US`,d:`openai.com`},SNOW:{k:`stock`,n:`Snowflake`,zh:`Snowflake`,r:`US`,d:`snowflake.com`},DELL:{k:`stock`,n:`Dell Technologies`,zh:`戴爾`,r:`US`,d:`dell.com`},QNTSTOCK:{k:`stock`,n:`Quantinuum`,zh:`Quantinuum`,r:`US`,d:`quantinuum.com`},EVEX:{k:`stock`,n:`Eve Holding`,zh:`Eve`,r:`US`,d:`eveairmobility.com`},KTOS:{k:`stock`,n:`Kratos Defense`,zh:`Kratos`,r:`US`,d:`kratosdefense.com`},DFEN:{k:`etf`,n:`Direxion Daily Aerospace & Defense Bull 3X`,zh:`Direxion 三倍做多航太國防 ETF`,r:`US`,d:`direxion.com`},AVAV:{k:`stock`,n:`AeroVironment`,zh:`AeroVironment`,r:`US`,d:`avinc.com`},AXON:{k:`stock`,n:`Axon Enterprise`,zh:`Axon`,r:`US`,d:`axon.com`},LMT:{k:`stock`,n:`Lockheed Martin`,zh:`洛克希德馬丁`,r:`US`,d:`lockheedmartin.com`},RTXSTOCK:{k:`stock`,n:`RTX`,zh:`雷神技術`,r:`US`,d:`rtx.com`},NOC:{k:`stock`,n:`Northrop Grumman`,zh:`諾斯洛普格魯曼`,r:`US`,d:`northropgrumman.com`},NOW:{k:`stock`,n:`ServiceNow`,zh:`ServiceNow`,r:`US`,d:`servicenow.com`},NTAP:{k:`stock`,n:`NetApp`,zh:`NetApp`,r:`US`,d:`netapp.com`},SKHYNIX:{k:`stock`,n:`SK hynix`,zh:`SK 海力士`,r:`KR`,d:`skhynix.com`},SAMSUNG:{k:`stock`,n:`Samsung Electronics`,zh:`三星電子`,r:`KR`,d:`samsung.com`},HYUNDAI:{k:`stock`,n:`Hyundai Motor`,zh:`現代汽車`,r:`KR`,d:`hyundai.com`},ANT:{k:`pre`,n:`Anthropic`,zh:`Anthropic`,r:`US`,d:`anthropic.com`},SITM:{k:`stock`,n:`SiTime`,zh:`SiTime`,r:`US`,d:`sitime.com`},SMR:{k:`stock`,n:`NuScale Power`,zh:`NuScale`,r:`US`,d:`nuscalepower.com`},BBSTOCK:{k:`stock`,n:`BlackBerry`,zh:`黑莓`,r:`US`,d:`blackberry.com`},KIOXIA:{k:`stock`,n:`Kioxia`,zh:`鎧俠`,r:`JP`,d:`kioxia.com`},TOKYOEL:{k:`stock`,n:`Tokyo Electron`,zh:`東京威力科創`,r:`JP`,d:`tel.com`},SUMIELEC:{k:`stock`,n:`Sumitomo Electric`,zh:`住友電工`,r:`JP`,d:`sumitomoelectric.com`},ADVANTEST:{k:`stock`,n:`Advantest`,zh:`愛德萬測試`,r:`JP`,d:`advantest.com`},LASERTEC:{k:`stock`,n:`Lasertec`,zh:`雷泰克`,r:`JP`,d:`lasertec.co.jp`},DOOSENER:{k:`stock`,n:`Doosan Enerbility`,zh:`斗山重工`,r:`KR`,d:`doosanenerbility.com`},DOOSBOT:{k:`stock`,n:`Doosan Robotics`,zh:`斗山機器人`,r:`KR`,d:`doosanrobotics.com`},PL:{k:`stock`,n:`Planet Labs`,zh:`Planet Labs`,r:`US`,d:`planet.com`},CIEN:{k:`stock`,n:`Ciena`,zh:`Ciena`,r:`US`,d:`ciena.com`},AMC:{k:`stock`,n:`AMC Entertainment`,zh:`AMC 院線`,r:`US`,d:`amctheatres.com`},MDB:{k:`stock`,n:`MongoDB`,zh:`MongoDB`,r:`US`,d:`mongodb.com`},TWLO:{k:`stock`,n:`Twilio`,zh:`Twilio`,r:`US`,d:`twilio.com`},DXYZ:{k:`etf`,n:`Destiny Tech100`,zh:`Destiny Tech100`,r:`US`,d:`destiny.xyz`},ADBE:{k:`stock`,n:`Adobe`,zh:`奧多比`,r:`US`,d:`adobe.com`},IREN:{k:`stock`,n:`IREN`,zh:`IREN`,r:`US`,d:`iren.com`},SPIR:{k:`stock`,n:`Spire Global`,zh:`Spire Global`,r:`US`,d:`spire.com`},SATL:{k:`stock`,n:`Satellogic`,zh:`Satellogic`,r:`US`,d:`satellogic.com`},BX:{k:`stock`,n:`Blackstone`,zh:`黑石`,r:`US`,d:`blackstone.com`},HPE:{k:`stock`,n:`Hewlett Packard Enterprise`,zh:`慧與`,r:`US`,d:`hpe.com`},CRWD:{k:`stock`,n:`CrowdStrike`,zh:`CrowdStrike`,r:`US`,d:`crowdstrike.com`},IWM:{k:`etf`,n:`iShares Russell 2000 ETF`,zh:`iShares 羅素2000 ETF`,r:`US`,d:`ishares.com`},SIMO:{k:`stock`,n:`Silicon Motion`,zh:`慧榮科技`,r:`TW`,d:`siliconmotion.com`},GLW:{k:`stock`,n:`Corning`,zh:`康寧`,r:`US`,d:`corning.com`},TSEM:{k:`stock`,n:`Tower Semiconductor`,zh:`高塔半導體`,r:`GLOBAL`,d:`towersemi.com`},OSS:{k:`stock`,n:`One Stop Systems`,zh:`One Stop Systems`,r:`US`,d:`onestopsystems.com`},AEHR:{k:`stock`,n:`Aehr Test Systems`,zh:`Aehr Test`,r:`US`,d:`aehr.com`},V:{k:`stock`,n:`Visa`,zh:`Visa`,r:`US`,d:`visa.com`},ABNB:{k:`stock`,n:`Airbnb`,zh:`愛彼迎`,r:`US`,d:`airbnb.com`},CMCSA:{k:`stock`,n:`Comcast`,zh:`康卡斯特`,r:`US`,d:`corporate.comcast.com`},KO:{k:`stock`,n:`Coca-Cola`,zh:`可口可樂`,r:`US`,d:`coca-colacompany.com`},FOXA:{k:`stock`,n:`Fox Corporation`,zh:`福斯`,r:`US`,d:`foxcorporation.com`},MAR:{k:`stock`,n:`Marriott International`,zh:`萬豪`,r:`US`,d:`marriott.com`},NKE:{k:`stock`,n:`Nike`,zh:`耐吉`,r:`US`,d:`nike.com`},BUD:{k:`stock`,n:`Anheuser-Busch InBev`,zh:`百威英博`,r:`EU`,d:`ab-inbev.com`},CCL:{k:`stock`,n:`Carnival`,zh:`嘉年華郵輪`,r:`US`,d:`carnivalcorp.com`},DKNG:{k:`stock`,n:`DraftKings`,zh:`DraftKings`,r:`US`,d:`draftkings.com`},UVXY:{k:`etf`,n:`ProShares Ultra VIX Short-Term Futures`,zh:`ProShares 做多 VIX ETF`,r:`US`,d:`proshares.com`},BMNR:{k:`stock`,n:`BitMine Immersion Technologies`,zh:`BitMine`,r:`US`,d:`bitminetech.io`},ISRG:{k:`stock`,n:`Intuitive Surgical`,zh:`直覺外科`,r:`US`,d:`intuitive.com`},SGOV:{k:`etf`,n:`iShares 0-3 Month Treasury Bond ETF`,zh:`iShares 0-3月美債 ETF`,r:`US`,d:`ishares.com`},XLU:{k:`etf`,n:`Utilities Select Sector SPDR`,zh:`公用事業 ETF`,r:`US`,d:`ssga.com`},XLK:{k:`etf`,n:`Technology Select Sector SPDR`,zh:`科技類股 ETF`,r:`US`,d:`ssga.com`},ROK:{k:`stock`,n:`Rockwell Automation`,zh:`羅克韋爾自動化`,r:`US`,d:`rockwellautomation.com`},SMH:{k:`etf`,n:`VanEck Semiconductor ETF`,zh:`VanEck 半導體 ETF`,r:`US`,d:`vaneck.com`},CGNX:{k:`stock`,n:`Cognex`,zh:`康耐視`,r:`US`,d:`cognex.com`},FLNC:{k:`stock`,n:`Fluence Energy`,zh:`Fluence`,r:`US`,d:`fluenceenergy.com`},XNDU:{k:`stock`,n:`Xanadu Quantum Technologies`,zh:`Xanadu`,r:`US`,d:`xanadu.ai`},LRCX:{k:`stock`,n:`Lam Research`,zh:`科林研發`,r:`US`,d:`lamresearch.com`},ALAB:{k:`stock`,n:`Astera Labs`,zh:`Astera Labs`,r:`US`,d:`asteralabs.com`},MUU:{k:`etf`,n:`Direxion Daily MU Bull 2X`,zh:`Direxion 兩倍做多美光 ETF`,r:`US`,d:`direxion.com`},TER:{k:`stock`,n:`Teradyne`,zh:`泰瑞達`,r:`US`,d:`teradyne.com`},KORU:{k:`etf`,n:`Direxion Daily South Korea Bull 3X`,zh:`Direxion 三倍做多南韓 ETF`,r:`KR`,d:`direxion.com`},APD:{k:`stock`,n:`Air Products`,zh:`空氣產品`,r:`US`,d:`airproducts.com`},LIN:{k:`stock`,n:`Linde`,zh:`林德`,r:`EU`,d:`linde.com`},FLEX:{k:`stock`,n:`Flex`,zh:`偉創力`,r:`US`,d:`flex.com`},ADI:{k:`stock`,n:`Analog Devices`,zh:`亞德諾`,r:`US`,d:`analog.com`},GS:{k:`stock`,n:`Goldman Sachs`,zh:`高盛`,r:`US`,d:`goldmansachs.com`},CAT:{k:`stock`,n:`Caterpillar`,zh:`開拓重工`,r:`US`,d:`cat.com`},JPM:{k:`stock`,n:`JPMorgan Chase`,zh:`摩根大通`,r:`US`,d:`jpmorganchase.com`},GEV:{k:`stock`,n:`GE Vernova`,zh:`GE Vernova`,r:`US`,d:`gevernova.com`},STRC:{k:`stock`,n:`Strategy Stretch Preferred`,zh:`Strategy 特別股 STRC`,r:`US`,d:`strategy.com`},MINIMAX:{k:`pre`,n:`MiniMax`,zh:`MiniMax`,r:`CN`,d:`minimax.io`},ZHIPU:{k:`pre`,n:`Zhipu AI`,zh:`智譜 AI`,r:`CN`,d:`zhipuai.cn`},MVLL:{k:`etf`,n:`GraniteShares 2x Long MRVL Daily ETF`,zh:`GraniteShares 兩倍做多邁威爾 ETF`,r:`US`,d:`graniteshares.com`},SONY:{k:`stock`,n:`Sony Group (ADR)`,zh:`索尼`,r:`JP`,d:`sony.com`},RAM:{k:`etf`,n:`RAM (memory theme)`,zh:`RAM`,r:`US`,d:``},WEN:{k:`stock`,n:`Wendy's`,zh:`溫蒂漢堡`,r:`US`,d:`wendys.com`},AAL:{k:`stock`,n:`American Airlines`,zh:`美國航空`,r:`US`,d:`aa.com`},VOO:{k:`etf`,n:`Vanguard S&P 500 ETF`,zh:`Vanguard 標普500 ETF`,r:`US`,d:`vanguard.com`},SOXX:{k:`etf`,n:`iShares Semiconductor ETF`,zh:`iShares 半導體 ETF`,r:`US`,d:`ishares.com`},TXN:{k:`stock`,n:`Texas Instruments`,zh:`德州儀器`,r:`US`,d:`ti.com`},BAC:{k:`stock`,n:`Bank of America`,zh:`美國銀行`,r:`US`,d:`bankofamerica.com`},CRM:{k:`stock`,n:`Salesforce`,zh:`賽富時`,r:`US`,d:`salesforce.com`},AMKR:{k:`stock`,n:`Amkor Technology`,zh:`艾克爾`,r:`US`,d:`amkor.com`},PDD:{k:`stock`,n:`PDD Holdings`,zh:`拼多多`,r:`CN`,d:`pddholdings.com`},ASX:{k:`stock`,n:`ASE Technology (ADR)`,zh:`日月光 ADR`,r:`TW`,d:`aseglobal.com`},TENCENT:{k:`stock`,n:`Tencent`,zh:`騰訊`,r:`CN`,d:`tencent.com`},GIGADEVICE:{k:`stock`,n:`GigaDevice`,zh:`兆易創新`,r:`CN`,d:`gigadevice.com`},SMIC:{k:`stock`,n:`SMIC`,zh:`中芯國際`,r:`CN`,d:`smics.com`},POPMART:{k:`stock`,n:`Pop Mart`,zh:`泡泡瑪特`,r:`HK`,d:`popmart.com`},XIAOMI:{k:`stock`,n:`Xiaomi`,zh:`小米`,r:`CN`,d:`mi.com`},MEITUAN:{k:`stock`,n:`Meituan`,zh:`美團`,r:`CN`,d:`meituan.com`},NETEASE:{k:`stock`,n:`NetEase`,zh:`網易`,r:`CN`,d:`netease.com`},SKHY:{k:`stock`,n:`SK hynix (US)`,zh:`SK 海力士 (美股)`,r:`KR`,d:`skhynix.com`},DIASTOCK:{k:`etf`,n:`SPDR Dow Jones Industrial Average ETF`,zh:`道瓊工業 ETF`,r:`US`,d:`ssga.com`},TTWO:{k:`stock`,n:`Take-Two Interactive`,zh:`Take-Two`,r:`US`,d:`take2games.com`},ECHO:{k:`stock`,n:`ECHO`,zh:`ECHO`,r:`US`,d:``},DISK:{k:`etf`,n:`DISK (storage theme)`,zh:`DISK`,r:`US`,d:``},CONL:{k:`etf`,n:`GraniteShares 2x Long COIN Daily ETF`,zh:`GraniteShares 兩倍做多 Coinbase ETF`,r:`US`,d:`graniteshares.com`},KSTR:{k:`etf`,n:`KraneShares SSE STAR Market 50 ETF`,zh:`KraneShares 科創50 ETF`,r:`CN`,d:`kraneshares.com`},BSP:{k:`stock`,n:`BSP`,zh:`BSP`,r:`US`,d:``},EUV:{k:`stock`,n:`EUV`,zh:`EUV`,r:`US`,d:``},FWDI:{k:`stock`,n:`Forward Industries`,zh:`Forward Industries`,r:`US`,d:`forwardindustries.com`},MSTU:{k:`etf`,n:`T-Rex 2X Long MSTR Daily Target ETF`,zh:`T-Rex 兩倍做多 Strategy ETF`,r:`US`,d:`t-rexetfs.com`},BNC:{k:`stock`,n:`CEA Industries (BNB treasury)`,zh:`CEA Industries`,r:`US`,d:`ceaindustries.com`},KUAISHOU:{k:`stock`,n:`Kuaishou`,zh:`快手`,r:`CN`,d:`kuaishou.com`},INTW:{k:`etf`,n:`GraniteShares 2x Long INTC Daily ETF`,zh:`GraniteShares 兩倍做多英特爾 ETF`,r:`US`,d:`graniteshares.com`},SNXX:{k:`etf`,n:`SNXX (2x SNDK)`,zh:`SNXX`,r:`US`,d:``},BOT:{k:`etf`,n:`BOT (robotics theme)`,zh:`BOT`,r:`US`,d:``},XBI:{k:`etf`,n:`SPDR S&P Biotech ETF`,zh:`SPDR 生技 ETF`,r:`US`,d:`ssga.com`},TM:{k:`stock`,n:`Toyota Motor (ADR)`,zh:`豐田汽車`,r:`JP`,d:`toyota.com`},MUFG:{k:`stock`,n:`Mitsubishi UFJ Financial (ADR)`,zh:`三菱日聯金融`,r:`JP`,d:`mufg.jp`},CPNG:{k:`stock`,n:`Coupang`,zh:`酷澎`,r:`KR`,d:`coupang.com`},NVDL:{k:`etf`,n:`GraniteShares 2x Long NVDA Daily ETF`,zh:`GraniteShares 兩倍做多輝達 ETF`,r:`US`,d:`graniteshares.com`},TSLL:{k:`etf`,n:`Direxion Daily TSLA Bull 2X`,zh:`Direxion 兩倍做多特斯拉 ETF`,r:`US`,d:`direxion.com`},GGLL:{k:`etf`,n:`Direxion Daily GOOGL Bull 2X`,zh:`Direxion 兩倍做多谷歌 ETF`,r:`US`,d:`direxion.com`},AMZU:{k:`etf`,n:`Direxion Daily AMZN Bull 2X`,zh:`Direxion 兩倍做多亞馬遜 ETF`,r:`US`,d:`direxion.com`},METU:{k:`etf`,n:`Direxion Daily META Bull 2X`,zh:`Direxion 兩倍做多 Meta ETF`,r:`US`,d:`direxion.com`},AAPU:{k:`etf`,n:`Direxion Daily AAPL Bull 2X`,zh:`Direxion 兩倍做多蘋果 ETF`,r:`US`,d:`direxion.com`},MSFU:{k:`etf`,n:`Direxion Daily MSFT Bull 2X`,zh:`Direxion 兩倍做多微軟 ETF`,r:`US`,d:`direxion.com`},TZA:{k:`etf`,n:`Direxion Daily Small Cap Bear 3X`,zh:`Direxion 三倍做空小型股 ETF`,r:`US`,d:`direxion.com`},MINIMAXHKD:{k:`stock`,n:`MiniMax (HK)`,zh:`MiniMax 港股`,r:`HK`,d:`minimax.io`},XIAOMIHKD:{k:`stock`,n:`Xiaomi (HK)`,zh:`小米集團 港股`,r:`HK`,d:`mi.com`},TENCENTHKD:{k:`stock`,n:`Tencent (HK)`,zh:`騰訊控股 港股`,r:`HK`,d:`tencent.com`},ZHIPUHKD:{k:`stock`,n:`Zhipu AI (HK)`,zh:`智譜 港股`,r:`HK`,d:`zhipuai.cn`},SHAZ:{k:`stock`,n:`SHAZ`,zh:`SHAZ`,r:`US`,d:``},SOFI:{k:`stock`,n:`SoFi Technologies`,zh:`SoFi`,r:`US`,d:`sofi.com`},PENG:{k:`stock`,n:`Penguin Solutions`,zh:`Penguin Solutions`,r:`US`,d:`penguinsolutions.com`},TMF:{k:`etf`,n:`Direxion Daily 20+ Year Treasury Bull 3X`,zh:`Direxion 三倍做多長天期美債 ETF`,r:`US`,d:`direxion.com`},TBT:{k:`etf`,n:`ProShares UltraShort 20+ Year Treasury`,zh:`ProShares 兩倍做空長天期美債 ETF`,r:`US`,d:`proshares.com`},BITO:{k:`etf`,n:`ProShares Bitcoin ETF`,zh:`ProShares 比特幣策略 ETF`,r:`US`,d:`proshares.com`},XLV:{k:`etf`,n:`Health Care Select Sector SPDR`,zh:`醫療保健類股 ETF`,r:`US`,d:`ssga.com`},IBB:{k:`etf`,n:`iShares Biotechnology ETF`,zh:`iShares 生技 ETF`,r:`US`,d:`ishares.com`},GILD:{k:`stock`,n:`Gilead Sciences`,zh:`吉利德`,r:`US`,d:`gilead.com`},BOTZ:{k:`etf`,n:`Global X Robotics & AI ETF`,zh:`Global X 機器人與 AI ETF`,r:`US`,d:`globalxetfs.com`},SKDD:{k:`etf`,n:`SKDD (SK hynix leveraged)`,zh:`SKDD`,r:`KR`,d:``},SKUU:{k:`etf`,n:`SKUU (SK hynix leveraged)`,zh:`SKUU`,r:`KR`,d:``},KR200:{k:`index`,n:`KOSPI 200`,zh:`韓國 KOSPI 200`,r:`KR`,d:``},JMKE:{k:`etf`,n:`JMKE`,zh:`JMKE`,r:`US`,d:``},GFS:{k:`stock`,n:`GlobalFoundries`,zh:`格羅方德`,r:`US`,d:`gf.com`},SPCH:{k:`etf`,n:`SPCH`,zh:`SPCH`,r:`US`,d:``},SSPC:{k:`etf`,n:`SSPC`,zh:`SSPC`,r:`US`,d:``},BKNG:{k:`stock`,n:`Booking Holdings`,zh:`繽客`,r:`US`,d:`bookingholdings.com`},ZM:{k:`stock`,n:`Zoom`,zh:`Zoom`,r:`US`,d:`zoom.com`},AMGN:{k:`stock`,n:`Amgen`,zh:`安進`,r:`US`,d:`amgen.com`},PYPL:{k:`stock`,n:`PayPal`,zh:`PayPal`,r:`US`,d:`paypal.com`},SHOP:{k:`stock`,n:`Shopify`,zh:`Shopify`,r:`US`,d:`shopify.com`},EWZ:{k:`etf`,n:`iShares MSCI Brazil ETF`,zh:`iShares 巴西 ETF`,r:`GLOBAL`,d:`ishares.com`},VST:{k:`stock`,n:`Vistra`,zh:`Vistra`,r:`US`,d:`vistracorp.com`},XLE:{k:`etf`,n:`Energy Select Sector SPDR`,zh:`能源類股 ETF`,r:`US`,d:`ssga.com`},MOONSHOT:{k:`pre`,n:`Moonshot AI (Kimi)`,zh:`月之暗面 Kimi`,r:`CN`,d:`moonshot.cn`},DDOG:{k:`stock`,n:`Datadog`,zh:`Datadog`,r:`US`,d:`datadoghq.com`},UBER:{k:`stock`,n:`Uber`,zh:`優步`,r:`US`,d:`uber.com`},MELI:{k:`stock`,n:`MercadoLibre`,zh:`MercadoLibre`,r:`GLOBAL`,d:`mercadolibre.com`},CSOPSK2LHKD:{k:`etf`,n:`CSOP SK hynix Daily (2x) Leveraged`,zh:`南方東英兩倍做多 SK 海力士`,r:`HK`,d:`csopasset.com`},CSOPSS2LHKD:{k:`etf`,n:`CSOP Samsung Daily (2x) Leveraged`,zh:`南方東英兩倍做多三星`,r:`HK`,d:`csopasset.com`},ANET:{k:`stock`,n:`Arista Networks`,zh:`Arista`,r:`US`,d:`arista.com`},LENOVOHKD:{k:`stock`,n:`Lenovo (HK)`,zh:`聯想集團 港股`,r:`HK`,d:`lenovo.com`},NAVER:{k:`stock`,n:`Naver`,zh:`Naver`,r:`KR`,d:`navercorp.com`},LGELECTRONICS:{k:`stock`,n:`LG Electronics`,zh:`LG 電子`,r:`KR`,d:`lg.com`},HANMI:{k:`stock`,n:`Hanmi Semiconductor`,zh:`韓美半導體`,r:`KR`,d:`hanmisemi.com`},SAMSUNGEM:{k:`stock`,n:`Samsung Electro-Mechanics`,zh:`三星電機`,r:`KR`,d:`samsungsem.com`},ZHONGJI:{k:`stock`,n:`Zhongji Innolight`,zh:`中際旭創`,r:`CN`,d:`innolight.com`},CXMT:{k:`pre`,n:`ChangXin Memory (CXMT)`,zh:`長鑫存儲`,r:`CN`,d:`cxmt.com`},GDX:{k:`etf`,n:`VanEck Gold Miners ETF`,zh:`VanEck 黃金礦業 ETF`,r:`US`,d:`vaneck.com`},LYTE:{k:`stock`,n:`LYTE`,zh:`LYTE`,r:`US`,d:``},NET:{k:`stock`,n:`Cloudflare`,zh:`Cloudflare`,r:`US`,d:`cloudflare.com`},UNITREE:{k:`pre`,n:`Unitree Robotics`,zh:`宇樹科技`,r:`CN`,d:`unitree.com`},MRNA:{k:`stock`,n:`Moderna`,zh:`莫德納`,r:`US`,d:`modernatx.com`},TEM:{k:`stock`,n:`Tempus AI`,zh:`Tempus AI`,r:`US`,d:`tempus.com`},MRK:{k:`stock`,n:`Merck`,zh:`默克`,r:`US`,d:`merck.com`},DE:{k:`stock`,n:`Deere & Company`,zh:`強鹿`,r:`US`,d:`deere.com`},HSI:{k:`index`,n:`Hang Seng Index`,zh:`恆生指數`,r:`HK`,d:``},JP225:{k:`index`,n:`Nikkei 225`,zh:`日經225`,r:`JP`,d:``},DJT:{k:`stock`,n:`Trump Media & Technology Group`,zh:`川普媒體`,r:`US`,d:`tmtgcorp.com`},MARA:{k:`stock`,n:`MARA Holdings`,zh:`MARA`,r:`US`,d:`mara.com`},PURR:{k:`stock`,n:`Hyperliquid Strategies`,zh:`Hyperliquid Strategies`,r:`US`,d:`hyperliquidstrategies.com`},HPQ:{k:`stock`,n:`HP Inc`,zh:`惠普`,r:`US`,d:`hp.com`},SHEIN:{k:`pre`,n:`SHEIN`,zh:`希音`,r:`CN`,d:`shein.com`},OKTA:{k:`stock`,n:`Okta`,zh:`Okta`,r:`US`,d:`okta.com`},VEEV:{k:`stock`,n:`Veeva Systems`,zh:`Veeva`,r:`US`,d:`veeva.com`},SHEINHKD:{k:`stock`,n:`SHEIN (HK)`,zh:`希音 港股`,r:`HK`,d:`shein.com`},NVS:{k:`stock`,n:`Novartis`,zh:`諾華`,r:`EU`,d:`novartis.com`},GTLB:{k:`stock`,n:`GitLab`,zh:`GitLab`,r:`US`,d:`gitlab.com`},ZS:{k:`stock`,n:`Zscaler`,zh:`Zscaler`,r:`US`,d:`zscaler.com`},TEAM:{k:`stock`,n:`Atlassian`,zh:`Atlassian`,r:`US`,d:`atlassian.com`},GPRO:{k:`stock`,n:`GoPro`,zh:`GoPro`,r:`US`,d:`gopro.com`},BYD:{k:`stock`,n:`BYD`,zh:`比亞迪`,r:`CN`,d:`byd.com`},SOFTBANK:{k:`stock`,n:`SoftBank Group`,zh:`軟銀集團`,r:`JP`,d:`group.softbank`},H100:{k:`cmdty`,n:`NVIDIA H100 GPU Rental Price`,zh:`輝達 H100 算力租金`,r:`GLOBAL`,d:``},B200:{k:`cmdty`,n:`NVIDIA B200 GPU Rental Price`,zh:`輝達 B200 算力租金`,r:`GLOBAL`,d:``},EURUSD:{k:`fx`,n:`EUR/USD`,zh:`歐元/美元`,r:`EU`,d:``},USDJPY:{k:`fx`,n:`USD/JPY`,zh:`美元/日圓`,r:`JP`,d:``},GBPUSD:{k:`fx`,n:`GBP/USD`,zh:`英鎊/美元`,r:`EU`,d:``},FCX:{k:`stock`,n:`Freeport-McMoRan`,zh:`自由港麥克莫蘭`,r:`US`,d:`fcx.com`},BHP:{k:`stock`,n:`BHP Group`,zh:`必和必拓`,r:`GLOBAL`,d:`bhp.com`},RIO:{k:`stock`,n:`Rio Tinto`,zh:`力拓`,r:`GLOBAL`,d:`riotinto.com`},VALE:{k:`stock`,n:`Vale`,zh:`淡水河谷`,r:`GLOBAL`,d:`vale.com`},CVXSTOCK:{k:`stock`,n:`Chevron`,zh:`雪佛龍`,r:`US`,d:`chevron.com`},QLD:{k:`etf`,n:`ProShares Ultra QQQ`,zh:`ProShares 兩倍做多納指 ETF`,r:`US`,d:`proshares.com`},IBIT:{k:`etf`,n:`iShares Bitcoin Trust ETF`,zh:`iShares 比特幣信託 ETF`,r:`US`,d:`ishares.com`},CLSK:{k:`stock`,n:`CleanSpark`,zh:`CleanSpark`,r:`US`,d:`cleanspark.com`},SDGR:{k:`stock`,n:`Schrödinger`,zh:`Schrödinger`,r:`US`,d:`schrodinger.com`},GNRC:{k:`stock`,n:`Generac`,zh:`Generac`,r:`US`,d:`generac.com`},PATH:{k:`stock`,n:`UiPath`,zh:`UiPath`,r:`US`,d:`uipath.com`},CYPH:{k:`stock`,n:`Cypherpunk Technologies`,zh:`Cypherpunk`,r:`US`,d:``},HUT:{k:`stock`,n:`Hut 8`,zh:`Hut 8`,r:`US`,d:`hut8.com`},AGPU:{k:`stock`,n:`Axe Compute`,zh:`Axe Compute`,r:`US`,d:``},TLT:{k:`etf`,n:`iShares 20+ Year Treasury Bond ETF`,zh:`iShares 20年期以上美債 ETF`,r:`US`,d:`ishares.com`},JEPQ:{k:`etf`,n:`JPMorgan Nasdaq Equity Premium Income ETF`,zh:`摩根那斯達克收益 ETF`,r:`US`,d:`am.jpmorgan.com`},CORZ:{k:`stock`,n:`Core Scientific`,zh:`Core Scientific`,r:`US`,d:`corescientific.com`},BLSH:{k:`stock`,n:`Bullish`,zh:`Bullish`,r:`US`,d:`bullish.com`},SECZ:{k:`stock`,n:`SECZ`,zh:`SECZ`,r:`US`,d:``},USDBRL:{k:`fx`,n:`USD/BRL`,zh:`美元/巴西雷亞爾`,r:`GLOBAL`,d:``},OURA:{k:`pre`,n:`Oura`,zh:`Oura`,r:`EU`,d:`ouraring.com`},URNM:{k:`etf`,n:`Sprott Uranium Miners ETF`,zh:`Sprott 鈾礦業 ETF`,r:`US`,d:`sprott.com`},POLYMARKET:{k:`pre`,n:`Polymarket`,zh:`Polymarket`,r:`US`,d:`polymarket.com`},TWST:{k:`stock`,n:`Twist Bioscience`,zh:`Twist Bioscience`,r:`US`,d:`twistbioscience.com`},CVNA:{k:`stock`,n:`Carvana`,zh:`Carvana`,r:`US`,d:`carvana.com`},CRML:{k:`stock`,n:`Critical Metals`,zh:`Critical Metals`,r:`GLOBAL`,d:`criticalmetals.eu`},BWET:{k:`etf`,n:`Breakwave Tanker Shipping ETF`,zh:`Breakwave 油輪運價 ETF`,r:`US`,d:`breakwaveadvisors.com`},KOD:{k:`stock`,n:`Kodiak Sciences`,zh:`Kodiak Sciences`,r:`US`,d:`kodiak.com`},RUM:{k:`stock`,n:`Rumble`,zh:`Rumble`,r:`US`,d:`rumble.com`},AKAM:{k:`stock`,n:`Akamai`,zh:`Akamai`,r:`US`,d:`akamai.com`},USDESTOCK:{k:`stock`,n:`USDE`,zh:`USDE`,r:`US`,d:``},VKTX:{k:`stock`,n:`Viking Therapeutics`,zh:`Viking Therapeutics`,r:`US`,d:`vikingtherapeutics.com`},PCVX:{k:`stock`,n:`Vaxcyte`,zh:`Vaxcyte`,r:`US`,d:`vaxcyte.com`},XP:{k:`stock`,n:`XP Inc`,zh:`XP Inc`,r:`GLOBAL`,d:`xpi.com.br`},CEG:{k:`stock`,n:`Constellation Energy`,zh:`Constellation Energy`,r:`US`,d:`constellationenergy.com`},SBUX:{k:`stock`,n:`Starbucks`,zh:`星巴克`,r:`US`,d:`starbucks.com`},LEN:{k:`stock`,n:`Lennar`,zh:`Lennar`,r:`US`,d:`lennar.com`},HD:{k:`stock`,n:`Home Depot`,zh:`家得寶`,r:`US`,d:`homedepot.com`},KAKAO:{k:`stock`,n:`Kakao`,zh:`Kakao`,r:`KR`,d:`kakaocorp.com`},KBFG:{k:`stock`,n:`KB Financial Group`,zh:`KB 金融`,r:`KR`,d:`kbfg.com`},SSBIOLOGICS:{k:`stock`,n:`Samsung Biologics`,zh:`三星生物製劑`,r:`KR`,d:`samsungbiologics.com`},LGENERGY:{k:`stock`,n:`LG Energy Solution`,zh:`LG 新能源`,r:`KR`,d:`lgensol.com`},KIA:{k:`stock`,n:`Kia`,zh:`起亞`,r:`KR`,d:`kia.com`},SNPS:{k:`stock`,n:`Synopsys`,zh:`新思科技`,r:`US`,d:`synopsys.com`},ZCSH:{k:`etf`,n:`Grayscale Zcash (ZCSH)`,zh:`Grayscale Zcash`,r:`US`,d:`grayscale.com`},MURATA:{k:`stock`,n:`Murata Manufacturing`,zh:`村田製作所`,r:`JP`,d:`murata.com`},JPMUFG:{k:`stock`,n:`Mitsubishi UFJ Financial (Tokyo)`,zh:`三菱日聯金融 日股`,r:`JP`,d:`mufg.jp`},TOYOTA:{k:`stock`,n:`Toyota Motor (Tokyo)`,zh:`豐田汽車 日股`,r:`JP`,d:`toyota.com`},TAIYOYUDEN:{k:`stock`,n:`Taiyo Yuden`,zh:`太陽誘電`,r:`JP`,d:`yuden.co.jp`},JPSONY:{k:`stock`,n:`Sony Group (Tokyo)`,zh:`索尼 日股`,r:`JP`,d:`sony.com`},FASTRETAILING:{k:`stock`,n:`Fast Retailing`,zh:`迅銷 (優衣庫)`,r:`JP`,d:`fastretailing.com`},JIO:{k:`pre`,n:`Jio Platforms`,zh:`Jio Platforms`,r:`IN`,d:`jio.com`},TWTSM:{k:`stock`,n:`TSMC (Taiwan 2330)`,zh:`台積電 台股`,r:`TW`,d:`tsmc.com`},TWDELTA:{k:`stock`,n:`Delta Electronics (Taiwan 2308)`,zh:`台達電 台股`,r:`TW`,d:`deltaww.com`},TWASX:{k:`stock`,n:`ASE Technology Holding (Taiwan 3711)`,zh:`日月光投控 台股`,r:`TW`,d:`aseglobal.com`},TWUMC:{k:`stock`,n:`United Microelectronics (Taiwan 2303)`,zh:`聯電 台股`,r:`TW`,d:`umc.com`},NANYA:{k:`stock`,n:`Nanya Technology`,zh:`南亞科`,r:`TW`,d:`nanya.com`},WINBOND:{k:`stock`,n:`Winbond Electronics`,zh:`華邦電`,r:`TW`,d:`winbond.com`},YAGEO:{k:`stock`,n:`Yageo`,zh:`國巨`,r:`TW`,d:`yageo.com`},WALSIN:{k:`stock`,n:`Walsin Technology`,zh:`華新科`,r:`TW`,d:`passivecomponent.com`},MDT:{k:`stock`,n:`Medtronic`,zh:`美敦力`,r:`US`,d:`medtronic.com`},CSTOCK:{k:`stock`,n:`Citigroup`,zh:`花旗集團`,r:`US`,d:`citigroup.com`},BP:{k:`stock`,n:`BP`,zh:`英國石油`,r:`EU`,d:`bp.com`},VLO:{k:`stock`,n:`Valero Energy`,zh:`Valero`,r:`US`,d:`valero.com`},ELICE:{k:`stock`,n:`ELICE`,zh:`ELICE`,r:`KR`,d:``},EBAY:{k:`stock`,n:`eBay`,zh:`eBay`,r:`US`,d:`ebayinc.com`},IBKR:{k:`stock`,n:`Interactive Brokers`,zh:`盈透證券`,r:`US`,d:`interactivebrokers.com`},HLT:{k:`stock`,n:`Hilton`,zh:`希爾頓`,r:`US`,d:`hilton.com`},MSCI:{k:`stock`,n:`MSCI`,zh:`MSCI`,r:`US`,d:`msci.com`},ABBV:{k:`stock`,n:`AbbVie`,zh:`艾伯維`,r:`US`,d:`abbvie.com`},HONHAI:{k:`stock`,n:`Hon Hai (Foxconn)`,zh:`鴻海`,r:`TW`,d:`foxconn.com`},MEDIATEK:{k:`stock`,n:`MediaTek`,zh:`聯發科`,r:`TW`,d:`mediatek.com`},DHR:{k:`stock`,n:`Danaher`,zh:`丹納赫`,r:`US`,d:`danaher.com`},TSTOCK:{k:`stock`,n:`AT&T`,zh:`AT&T`,r:`US`,d:`att.com`},SPOT:{k:`stock`,n:`Spotify`,zh:`Spotify`,r:`EU`,d:`spotify.com`},PG:{k:`stock`,n:`Procter & Gamble`,zh:`寶僑`,r:`US`,d:`pg.com`},CSX:{k:`stock`,n:`CSX`,zh:`CSX`,r:`US`,d:`csx.com`},EIDO:{k:`etf`,n:`iShares MSCI Indonesia ETF`,zh:`iShares 印尼 ETF`,r:`GLOBAL`,d:`ishares.com`},STM:{k:`stock`,n:`STMicroelectronics`,zh:`意法半導體`,r:`EU`,d:`st.com`},EQT:{k:`stock`,n:`EQT`,zh:`EQT`,r:`US`,d:`eqt.com`},ITUB:{k:`stock`,n:`Itau Unibanco`,zh:`Itau Unibanco`,r:`GLOBAL`,d:`itau.com.br`},DASHSTOCK:{k:`stock`,n:`DoorDash`,zh:`DoorDash`,r:`US`,d:`doordash.com`},NU:{k:`stock`,n:`Nu Holdings`,zh:`Nu Holdings`,r:`GLOBAL`,d:`nubank.com.br`},PBR:{k:`stock`,n:`Petrobras`,zh:`巴西國家石油`,r:`GLOBAL`,d:`petrobras.com.br`},CLS:{k:`stock`,n:`Celestica`,zh:`Celestica`,r:`US`,d:`celestica.com`},FTNT:{k:`stock`,n:`Fortinet`,zh:`飛塔`,r:`US`,d:`fortinet.com`},EWZS:{k:`etf`,n:`iShares MSCI Brazil Small-Cap ETF`,zh:`iShares 巴西小型股 ETF`,r:`GLOBAL`,d:`ishares.com`},PFE:{k:`stock`,n:`Pfizer`,zh:`輝瑞`,r:`US`,d:`pfizer.com`},HINDUNILVR:{k:`stock`,n:`Hindustan Unilever`,zh:`Hindustan Unilever`,r:`IN`,d:`hul.co.in`},LT:{k:`stock`,n:`Larsen & Toubro`,zh:`Larsen & Toubro`,r:`IN`,d:`larsentoubro.com`},ITC:{k:`stock`,n:`ITC Limited`,zh:`ITC`,r:`IN`,d:`itcportal.com`},BHARTIARTL:{k:`stock`,n:`Bharti Airtel`,zh:`Bharti Airtel`,r:`IN`,d:`airtel.in`},TCS:{k:`stock`,n:`Tata Consultancy Services`,zh:`塔塔諮詢`,r:`IN`,d:`tcs.com`},INFY:{k:`stock`,n:`Infosys`,zh:`印孚瑟斯`,r:`IN`,d:`infosys.com`},SBIN:{k:`stock`,n:`State Bank of India`,zh:`印度國家銀行`,r:`IN`,d:`sbi.co.in`},ICICIBANK:{k:`stock`,n:`ICICI Bank`,zh:`ICICI 銀行`,r:`IN`,d:`icicibank.com`},HDFCBANK:{k:`stock`,n:`HDFC Bank`,zh:`HDFC 銀行`,r:`IN`,d:`hdfcbank.com`},RELIANCE:{k:`stock`,n:`Reliance Industries`,zh:`信實工業`,r:`IN`,d:`ril.com`},MO:{k:`stock`,n:`Altria`,zh:`奧馳亞`,r:`US`,d:`altria.com`},LNG:{k:`stock`,n:`Cheniere Energy`,zh:`Cheniere`,r:`US`,d:`cheniere.com`},FISV:{k:`stock`,n:`Fiserv`,zh:`Fiserv`,r:`US`,d:`fiserv.com`},MS:{k:`stock`,n:`Morgan Stanley`,zh:`摩根士丹利`,r:`US`,d:`morganstanley.com`},KMB:{k:`stock`,n:`Kimberly-Clark`,zh:`金百利克拉克`,r:`US`,d:`kimberly-clark.com`},FRHC:{k:`stock`,n:`Freedom Holding`,zh:`Freedom Holding`,r:`US`,d:`freedomholdingcorp.com`},DXY:{k:`index`,n:`US Dollar Index`,zh:`美元指數`,r:`US`,d:``},NEM:{k:`stock`,n:`Newmont`,zh:`紐蒙特`,r:`US`,d:`newmont.com`},CCJ:{k:`stock`,n:`Cameco`,zh:`Cameco`,r:`US`,d:`cameco.com`},ARTY:{k:`etf`,n:`iShares Future AI & Tech ETF`,zh:`iShares 未來 AI 與科技 ETF`,r:`US`,d:`ishares.com`},IGV:{k:`etf`,n:`iShares Expanded Tech-Software Sector ETF`,zh:`iShares 軟體 ETF`,r:`US`,d:`ishares.com`},JNJ:{k:`stock`,n:`Johnson & Johnson`,zh:`強生`,r:`US`,d:`jnj.com`},AMDL:{k:`etf`,n:`GraniteShares 2x Long AMD Daily ETF`,zh:`GraniteShares 兩倍做多超微 ETF`,r:`US`,d:`graniteshares.com`},ANTO:{k:`etf`,n:`ANTO`,zh:`ANTO`,r:`US`,d:``},ANTD:{k:`etf`,n:`ANTD`,zh:`ANTD`,r:`US`,d:``},RIVN:{k:`stock`,n:`Rivian`,zh:`Rivian`,r:`US`,d:`rivian.com`},NVO:{k:`stock`,n:`Novo Nordisk`,zh:`諾和諾德`,r:`EU`,d:`novonordisk.com`},DIS:{k:`stock`,n:`Disney`,zh:`迪士尼`,r:`US`,d:`thewaltdisneycompany.com`}};function fe(e){return de[e]||de[e+`STOCK`]||null}var pe=e=>fe(e.base)?.k||e.cat||`stock`,me={EUR:`歐元`,USD:`美元`,GBP:`英鎊`,JPY:`日圓`,AUD:`澳幣`,CAD:`加幣`,CHF:`瑞郎`,NZD:`紐幣`,TWD:`台幣`,CNH:`人民幣`,SGD:`新幣`,HKD:`港幣`,KRW:`韓元`,BRL:`巴西里拉`,MXN:`墨西哥披索`,ZAR:`南非幣`,TRY:`土耳其里拉`,SEK:`瑞典克朗`,NOK:`挪威克朗`,DKK:`丹麥克朗`,PLN:`波蘭茲羅提`,INR:`印度盧比`,THB:`泰銖`,IDR:`印尼盾`,ILS:`以色列謝克爾`,ARS:`阿根廷披索`,RUB:`盧布`},he=e=>/^[A-Z]{6}$/.test(e)&&!!me[e.slice(0,3)]&&!!me[e.slice(3)],ge=e=>`${me[e.slice(0,3)]||e.slice(0,3)} / ${me[e.slice(3)]||e.slice(3)}`;function _e(e){return!!e&&e.market===`spot`&&/^(r[A-Z0-9]|pre[A-Z])/.test(e.base)}function ve(e){return!!e&&(!!e.rwa||_e(e)||e.kind===`fx`||e.kind===`bond`)}function ye(e){if(e.kind===`fx`)return`fx`;if(e.kind===`bond`)return`bond`;if(!e.rwa)return null;let t=pe(e);return t===`fx`?`fx`:t===`cmdty`||t===`gold`?`cmdty`:t===`index`?`index`:`us`}var be={US:[`美股`,`美股`,`US`],TW:[`台股`,`台股`,`TW`],KR:[`韓股`,`韩股`,`KR`],JP:[`日股`,`日股`,`JP`],HK:[`港股`,`港股`,`HK`],CN:[`陸股`,`陆股`,`CN`],IN:[`印度股`,`印度股`,`IN`],EU:[`歐股`,`欧股`,`EU`]};function xe(e){let t=fe(e.base),n=pe(e);if(n===`fx`)return i(`外匯 合約`,`外汇 合约`,`Forex perp`);if(n===`cmdty`||n===`gold`)return i(`商品 合約`,`商品 合约`,`Commodity perp`);if(n===`index`)return i(`指數 合約`,`指数 合约`,`Index perp`);if(n===`pre`)return i(`未上市 合約`,`未上市 合约`,`Pre-IPO perp`);let r=be[t?.r||`US`]||be.US;return`${i(...r)} ${n===`etf`?`ETF`:i(`合約`,`合约`,`perp`)}`}function Se(e){let t=fe(e.base);if(!t)return`${he(e.base)?ge(e.base):e.name||e.base} · ${xe(e).replace(` `,``)}`;let n=/[一-鿿]/.test(t.zh),r=`${t.zh} ${t.n}`;return`${a()===`en`||!n?t.n:r.length<=22?r:t.zh} · ${xe(e).replace(` `,``)}`}var Ce=e=>fe(e)?.zh||(he(e)?ge(e):``),we=`https://zczdxepbrczuyoobafep.supabase.co/functions/v1/ox-relay`,Te=`https://api.bitget.com`,Ee=new Set([`/api/v2/mix/market/candles`,`/api/v2/spot/market/candles`,`/api/v2/mix/market/history-candles`,`/api/v2/spot/market/history-candles`,`/api/v2/mix/market/tickers`,`/api/v2/spot/market/tickers`,`/api/v2/mix/market/contracts`,`/api/v2/spot/public/symbols`]),De=`oxc-bg-relay`,Oe=3500,ke=18e5,Ae=3e5,je=(()=>{try{return+(localStorage.getItem(De)||0)||0}catch{return 0}})(),Me=0;function Ne(){return je>Date.now()}function Pe(e){je=e?Date.now()+ke:0;try{e?localStorage.setItem(De,String(je)):localStorage.removeItem(De)}catch{}}function Fe(e){return`${we}?p=${encodeURIComponent(e.pathname)}${e.search?`&`+e.search.slice(1):``}`}function Ie(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(),t);return fetch(e,{signal:n.signal}).finally(()=>clearTimeout(r))}var Le=e=>e.status===403||e.status===451||e.status>=500,Re=e=>e.status===200||e.status===429||e.status===400;function ze(){Date.now()-Me<Ae||(Me=Date.now(),Ie(`${Te}/api/v2/public/time`,5e3).then(e=>{e.ok&&Pe(!1)},()=>{Pe(!0)}))}async function Be(e,t=12e3){let n;try{n=new URL(e)}catch{return Ie(e,t)}if(n.origin!==Te||!Ee.has(n.pathname))return Ie(e,t);if(Ne()){ze();try{let e=await Ie(Fe(n),t);if(Re(e))return e}catch{}let r=await Ie(e,t);return Le(r)||Pe(!1),r}return new Promise((r,i)=>{let a=!1,o=!1,s=!1,c=!1,l=!1,u=null,d=null,f=0,p=e=>{a||(a=!0,clearTimeout(f),r(e))},m=()=>{a||!o||c&&!s||(a=!0,clearTimeout(f),d?r(d):i(u??Error(`bitget unreachable`)))},h=()=>{c||a||(c=!0,Ie(Fe(n),t).then(e=>{if(!Re(e))throw Error(`relay `+e.status);a||(l=!0,o&&Pe(!0),p(e))}).catch(e=>{s=!0,u||=e,m()}))};f=setTimeout(h,Oe),Ie(e,t).then(e=>{Le(e)?(d=e,o=!0,l&&Pe(!0),h(),m()):p(e)},e=>{u=e,o=!0,l&&Pe(!0),h(),m()})})}var Ve=[{id:`bitget`,name:`Bitget`,prefix:`BITGET`,color:`#00f0ff`},{id:`binance`,name:`Binance`,prefix:`BINANCE`,color:`#f0b90b`},{id:`okx`,name:`OKX`,prefix:`OKX`,color:`#000000`},{id:`bybit`,name:`Bybit`,prefix:`BYBIT`,color:`#e91e63`},{id:`bingx`,name:`BingX`,prefix:`BINGX`,color:`#2a54ff`},{id:`twse`,name:`上市`,prefix:`TWSE`,color:`#d32f2f`},{id:`tpex`,name:`上櫃`,prefix:`TPEX`,color:`#ef6c00`},{id:`kraken`,name:`Kraken`,prefix:`KRAKEN`,color:`#5741d9`},{id:`gate`,name:`Gate`,prefix:`GATEIO`,color:`#2354e6`},{id:`hyperliquid`,name:`Hyperliquid`,prefix:`HYPERLIQUID`,color:`#50d2c1`},{id:`pionex`,name:`Pionex 派網`,prefix:`PIONEX`,color:`#ff7a1a`},{id:`ust`,name:`美債`,prefix:`TVC`,color:`#3f6fd8`}],He=e=>e?.exchange||`bitget`;function Ue(e){let t=e.includes(`:`)?e.slice(0,e.indexOf(`:`)).toUpperCase():`BITGET`;return Ve.find(e=>e.prefix===t)?.id||`bitget`}var We=e=>Ve.find(t=>t.id===e)?.name||`Bitget`,Ge=e=>e.includes(`:`)?e.slice(e.indexOf(`:`)+1):e,Ke=`https://api.bitget.com`,qe={BTC:`Bitcoin`,ETH:`Ethereum`,SOL:`Solana`,XRP:`XRP`,BNB:`BNB`,DOGE:`Dogecoin`,ADA:`Cardano`,TRX:`TRON`,TON:`Toncoin`,AVAX:`Avalanche`,SHIB:`Shiba Inu`,DOT:`Polkadot`,LINK:`Chainlink`,BCH:`Bitcoin Cash`,LTC:`Litecoin`,NEAR:`NEAR Protocol`,UNI:`Uniswap`,APT:`Aptos`,SUI:`Sui`,PEPE:`Pepe`,ETC:`Ethereum Classic`,ICP:`Internet Computer`,FIL:`Filecoin`,ARB:`Arbitrum`,OP:`Optimism`,ATOM:`Cosmos`,XLM:`Stellar`,HBAR:`Hedera`,INJ:`Injective`,AAVE:`Aave`,MKR:`Maker`,RNDR:`Render`,RENDER:`Render`,IMX:`Immutable`,STX:`Stacks`,SEI:`Sei`,TIA:`Celestia`,WLD:`Worldcoin`,ENA:`Ethena`,ONDO:`Ondo`,JUP:`Jupiter`,WIF:`dogwifhat`,BONK:`Bonk`,FET:`Artificial Superintelligence Alliance`,TAO:`Bittensor`,TRUMP:`Official Trump`,HYPE:`Hyperliquid`,BGB:`Bitget Token`,XAUT:`Tether Gold`,PAXG:`PAX Gold`,ENS:`Ethereum Name Service`,CRV:`Curve DAO`,LDO:`Lido DAO`,ALGO:`Algorand`,VET:`VeChain`,SAND:`The Sandbox`,MANA:`Decentraland`,AXS:`Axie Infinity`,GALA:`Gala`,APE:`ApeCoin`,DYDX:`dYdX`,GMX:`GMX`,PENDLE:`Pendle`,ORDI:`ORDI`,KAS:`Kaspa`,FLOKI:`FLOKI`,NOT:`Notcoin`,POL:`POL`,MATIC:`Polygon`,XMR:`Monero`,ZEC:`Zcash`,EOS:`EOS`,COAI:`ChainOpera AI`,ASTER:`Aster`,VIRTUAL:`Virtuals Protocol`,S:`Sonic`,BERA:`Berachain`},Je={USDT:`TetherUS`,USDC:`USD Coin`,BTC:`Bitcoin`,ETH:`Ethereum`};function Ye(e){return qe[e]||e}var Xe={EUR:`歐元`,USD:`美元`,GBP:`英鎊`,JPY:`日圓`,AUD:`澳幣`,CAD:`加幣`,CHF:`瑞郎`,NZD:`紐幣`,TWD:`台幣`,CNH:`人民幣`};function Ze(e){if(e.rwa)return Se(e);if(e.kind===`bond`)return`${e.name||e.base}（收盤後資料）`;if(e.kind===`fx`){let t=e.base.slice(0,3),n=e.base.slice(3);return`${Xe[t]||t} / ${Xe[n]||n}（外匯現貨）`}if(e.market===`stock`)return(e.name||e.base)+(e.kind===`etf`?` ETF`:/^(TXF|TMF)/.test(e.base)?`（期交所・收盤後資料）`:e.kind===`index`?`（台股指數）`:``);let t=`${Ye(e.base)} / ${Je[e.quote]||e.quote}`;return e.market===`futures`?`${t} PERPETUAL CONTRACT`:t}function Qe(e){let t=String(e);if(t.includes(`e-`))return parseInt(t.split(`e-`)[1],10);let n=t.indexOf(`.`);return n<0?0:t.length-n-1}var $e=null,et=null,tt=`oxc.symbols.v2`,nt=new Map,rt=new Map,it=null,at=null,ot=new Set;function st(e){return ot.add(e),()=>{ot.delete(e)}}function ct(){it=null,at=null,ot.forEach(e=>e())}function lt(){return $e||[]}var ut=e=>`oxc.symbols.${e}.${e===`hyperliquid`?`v3`:`v2`}`,dt=[`binance`,`okx`,`bybit`,`bingx`,`twse`,`tpex`,`kraken`,`gate`,`hyperliquid`,`pionex`,`ust`];(async()=>{try{for(let e of Object.keys(localStorage))e.startsWith(`oxc.symbols.`)&&localStorage.removeItem(e)}catch{}let e=await ie(tt);e&&Array.isArray(e.list)&&!$e&&($e=e.list);for(let e of dt){let t=await ie(ut(e));t&&Array.isArray(t.list)&&!nt.has(e)&&nt.set(e,t.list)}ct()})();function ft(e){return nt.get(e)||[]}function pt(){if(at)return at;let e=lt(),t=dt.flatMap(ft),n=new Set;return at=(t.length?e.concat(t):e).filter(e=>!n.has(e.id)&&(n.add(e.id),!0)),at}var mt=new Map;function ht(e){if(e===`bitget`)return _t();let t=rt.get(e);if(t)return t;let n=mt.get(e);if(n&&!nt.has(e)&&Date.now()-n.at<Math.min(18e5,3e4*2**(n.n-1)))return Promise.resolve([]);let r=(async()=>{let t=await ie(ut(e));if(t&&Array.isArray(t.list)&&Date.now()-t.at<864e5)return nt.set(e,t.list),ct(),Date.now()-t.at>(e===`twse`||e===`tpex`||e===`ust`?9e5:108e5)&&_(async()=>{let{ADAPTERS:e}=await import(`./exchanges-Bo2qVCYT.js`).then(e=>e.n);return{ADAPTERS:e}},__vite__mapDeps([0,1]),import.meta.url).then(({ADAPTERS:t})=>t[e].loadSymbols()).then(t=>{t.length&&(nt.set(e,t),ae(ut(e),{at:Date.now(),list:t}),ct())}).catch(()=>{}),t.list;let{ADAPTERS:n}=await _(async()=>{let{ADAPTERS:e}=await import(`./exchanges-Bo2qVCYT.js`).then(e=>e.n);return{ADAPTERS:e}},__vite__mapDeps([0,1]),import.meta.url),r=await n[e].loadSymbols().catch(()=>[]);return r.length?mt.delete(e):mt.set(e,{at:Date.now(),n:(mt.get(e)?.n||0)+1}),r.length&&(nt.set(e,r),ae(ut(e),{at:Date.now(),list:r}),ct()),nt.get(e)||r})();return rt.set(e,r),r.finally(()=>rt.delete(e)),r}function gt(){return Promise.all(Ve.map(e=>ht(e.id)))}function _t(){return et||(et=(async()=>{let e=await ie(tt);if(e&&Array.isArray(e.list)&&Date.now()-e.at<216e5)return $e=e.list,ct(),$e;let[t,n]=await Promise.all([Be(`${Ke}/api/v2/spot/public/symbols`,15e3).then(e=>e.json()).catch(()=>null),Be(`${Ke}/api/v2/mix/market/contracts?productType=USDT-FUTURES`,15e3).then(e=>e.json()).catch(()=>null)]),r=[];for(let e of n?.data||[]){if(e.symbolStatus&&e.symbolStatus!==`normal`)continue;let t=parseInt(e.pricePlace,10)||0,n=parseFloat(e.priceEndStep||`1`)||1;r.push({id:`${e.symbol}.P`,instId:e.symbol,market:`futures`,base:e.baseCoin,quote:e.quoteCoin,pricePrecision:t,minMove:n/10**t,volumePrecision:parseInt(e.volumePlace,10)||0,...e.isRwa===`YES`?{rwa:!0}:{}})}for(let e of t?.data||[]){if(e.status&&e.status!==`online`)continue;let t=parseInt(e.pricePrecision,10)||0;r.push({id:e.symbol,instId:e.symbol,market:`spot`,base:e.baseCoin,quote:e.quoteCoin,pricePrecision:t,minMove:10**-t,volumePrecision:parseInt(e.quantityPrecision,10)||Qe(e.minTradeAmount||0)})}return r.length&&($e=r,ae(tt,{at:Date.now(),list:r}),ct()),$e||r})(),et.finally(()=>{et=null}),et)}function vt(e){if(!it){it=new Map;for(let e of pt())if(it.set(e.id,e),e.exchange===`bingx`&&e.rwa){let t=`BINGX:`+e.instId.replace(`-`,``)+`.P`;it.has(t)||it.set(t,e)}}let t=it.get(e);if(!t&&e.includes(`:`)){let t=Ue(e);t!==`bitget`&&!nt.has(t)&&ht(t)}return t}function yt(e){let t=Ue(e),n=Ge(e);if(t===`twse`||t===`tpex`)return{id:e,instId:n,market:`stock`,base:n,quote:`TWD`,pricePrecision:2,minMove:.01,volumePrecision:0,exchange:t,name:n,.../^(TAIEX|TWOI|TXFN?|TMFN?)$/.test(n)?{kind:`index`}:{}};if(t===`ust`)return c(n);if(t===`kraken`)return{id:e,instId:n,market:`spot`,base:n,quote:n.slice(3),pricePrecision:5,minMove:1e-5,volumePrecision:0,exchange:t,kind:`fx`,name:`${n.slice(0,3)}/${n.slice(3)}`};let r=n.endsWith(`.P`),i=r?n.slice(0,-2):n,a=i.endsWith(`USDT`)?`USDT`:i.endsWith(`USDC`)?`USDC`:i.endsWith(`USD`)?`USD`:`USDT`,o=i.slice(0,i.length-a.length)||`BTC`;return{id:e,instId:t===`okx`?`${o}-${a}${r?`-SWAP`:``}`:t===`coinbase`||t===`bingx`?`${o}-${a}`:t===`gate`?`${o}_${a}`:t===`hyperliquid`?o:t===`pionex`?`${o}_${a}${r?`_PERP`:``}`:i,market:r?`futures`:`spot`,base:o,quote:a,pricePrecision:1,minMove:.1,volumePrecision:4,...t===`bitget`?{}:{exchange:t}}}var bt=new Set([`bitget`,`binance`,`okx`,`gate`,`kraken`]);function xt(e,t){if(t.unit===`D`||t.unit===`W`||t.unit===`M`)return!0;let n=He(e);if(t.unit===`S`)return bt.has(n)&&e.market!==`stock`;if(n===`twse`||n===`tpex`)return h(e.instId)!==!1;let r=g(t).source;if(n===`bitget`)return e.market!==`stock`&&!!d[e.market===`spot`?`spot`:`futures`][r];let i=m[n];return!i||i.hasSource(e,r)}var St=e=>vt(e)||yt(e);function Ct(e,t){let n=s(t);if(!n)return!1;try{return xt(St(e),n)}catch{return!0}}function wt(e,t){if(Ct(e,t))return t;let n=s(t);if(!n)return`1D`;let r=Math.log(o(n)),i=`1D`,a=1/0;for(let t of l)for(let c of t.items){let t=s(c);if(!Ct(e,c))continue;let l=Math.abs(Math.log(o(t))-r)-(o(t)>o(n)?1e-6:0);l<a&&(a=l,i=c)}return i}function Tt(e){let t=e===`dark`,n=t?`#FFFFFF`:`#000000`,r=t?`#0F0F0F`:`#FFFFFF`;return{symbol:{colorPrevClose:!1,body:{visible:!0,up:r,down:n},borders:{visible:!0,up:n,down:n},wick:{visible:!0,up:n,down:n},bars:{up:n,down:n,thin:!0,openTicks:!0},line:{color:`#2962FF`,width:2,style:`solid`},area:{line:`#2962FF`,width:2,top:`rgba(41, 98, 255, 0.28)`,bottom:`rgba(41, 98, 255, 0.05)`},baseline:{level:50,width:2,topLine:`#089981`,topFill1:`rgba(8, 153, 129, 0.28)`,topFill2:`rgba(8, 153, 129, 0.05)`,bottomLine:`#F23645`,bottomFill1:`rgba(242, 54, 69, 0.05)`,bottomFill2:`rgba(242, 54, 69, 0.28)`},columns:{up:`rgba(8, 153, 129, 0.5)`,down:`rgba(242, 54, 69, 0.5)`},volUp:``,volDown:``,highlow:{body:`#2962FF`,border:`#2962FF`},precision:`default`,adjDiv:!1,timezone:`Asia/Taipei`,special:{boxMode:`atr`,atrLen:14,box:0,lines:3,range:0,reversal:3}},status:{logo:!0,title:!0,titleMode:`desc`,chartValues:!0,barChange:!0,volume:!0,lastDayChange:!1,indTitles:!0,indInputs:!0,indValues:!0,background:!0,bgOpacity:50,ink:``},scales:{currencyUnit:!0,scaleModes:!1,lockRatio:!1,placement:`auto`,noOverlap:!0,plusButton:!0,countdown:!0,symbolLabel:`valueLine`,highLow:!1,prevClose:!1,indicatorsLabels:!0,hlColor:``,keepView:!0,dayOfWeek:!0,dateFormat:`yy/MM/dd`,time24h:!0,dfv:2},canvas:{bgType:`solid`,bg:r,bg2:t?`#0F0F0F`:`#FFFFFF`,grid:`none`,gridV:t?`rgba(242, 242, 242, 0.06)`:`rgba(42, 46, 57, 0.06)`,gridH:t?`rgba(242, 242, 242, 0.06)`:`rgba(42, 46, 57, 0.06)`,paneSep:t?`#2E2E2E`:`#E0E3EB`,crosshair:{color:t?`#999999`:`#9598A1`,width:1,style:`dashed`},watermark:{visible:!0,color:t?`rgba(255, 255, 255, 0.06)`:`rgba(19, 23, 34, 0.06)`,showInterval:!0,showDesc:!0},scaleText:t?`#DBDBDB`:`#131722`,scaleFont:12,scaleLines:t?`rgba(242, 242, 242, 0.12)`:`rgba(42, 46, 57, 0.14)`,navButtons:`hover`,paneButtons:`hover`,marginTop:10,marginBottom:8,marginRight:10},trading:{showBuySell:!0,showExecutions:!0,pnlMode:`money`,quickSize:1e3},alertCfg:{lineColor:`#FF9800`,onlyActive:!0,sound:!0,autoHide:!0,soundId:`ding`,soundSec:0,volume:100,popup:!0,v:2},events:{sessionBreaks:!1,sessionColor:t?`rgba(255,255,255,0.25)`:`rgba(41,98,255,0.35)`,sessionStyle:`dashed`}}}function Et(e,t){let n=Tt(t),r=(e,t)=>{if(t==null||typeof e!=`object`||Array.isArray(e))return t??e;let n={};for(let i of Object.keys(e))n[i]=t&&typeof t==`object`&&i in t?r(e[i],t[i]):e[i];return n},i=r(n,e),a=e?.alertCfg;a&&!a.v&&((!a.soundId||a.soundId===`chime`&&(a.soundSec??10)===10)&&(i.alertCfg.soundId=`ding`,i.alertCfg.soundSec=0),(a.volume??90)===90&&(i.alertCfg.volume=100)),i.alertCfg.v=2;let o=e?.scales;return!o||o.dfv||o.dateFormat&&o.dateFormat!==`dd MMM 'yy`||(i.scales.dateFormat=`yy/MM/dd`),i.scales.dfv=2,i}var Dt=[{v:`close`,n:[`收盤價`,`收盘价`,`close`]},{v:`open`,n:[`開盤價`,`开盘价`,`open`]},{v:`high`,n:[`最高價`,`最高价`,`high`]},{v:`low`,n:[`最低價`,`最低价`,`low`]},{v:`hl2`,n:[`hl2`,`hl2`,`hl2`]},{v:`hlc3`,n:[`hlc3`,`hlc3`,`hlc3`]},{v:`ohlc4`,n:[`ohlc4`,`ohlc4`,`ohlc4`]},{v:`hlcc4`,n:[`hlcc4`,`hlcc4`,`hlcc4`]}];function Ot(e,t,n){return!n||!!(t?.[n]??e.inputs.find(e=>e.id===n)?.def)}var kt=e=>e!==e,At=(e,t=0)=>e===e?e:t,D=e=>Array(e).fill(NaN);function O(e,t){switch(t){case`open`:return e.map(e=>e.open);case`high`:return e.map(e=>e.high);case`low`:return e.map(e=>e.low);case`hl2`:return e.map(e=>(e.high+e.low)/2);case`hlc3`:return e.map(e=>(e.high+e.low+e.close)/3);case`ohlc4`:return e.map(e=>(e.open+e.high+e.low+e.close)/4);case`hlcc4`:return e.map(e=>(e.high+e.low+e.close+e.close)/4);case`volume`:return e.map(e=>e.volume);default:return e.map(e=>e.close)}}var k=e=>e.map(e=>e.close),jt=e=>e.map(e=>e.high),Mt=e=>e.map(e=>e.low),Nt=e=>e.map(e=>e.volume);function Pt(e,t=1){let n=D(e.length);for(let r=t;r<e.length;r++)n[r]=e[r-t];return n}function Ft(e,t=1){let n=D(e.length);for(let r=t;r<e.length;r++)n[r]=e[r]-e[r-t];return n}var It=Ft;function Lt(e,t){let n=D(e.length),r=0,i=0;for(let a=0;a<e.length;a++)kt(e[a])?i++:r+=e[a],a>=t&&(kt(e[a-t])?i--:r-=e[a-t]),a>=t-1&&i===0&&(n[a]=r);return n}function A(e,t){return Lt(e,t).map(e=>e/t)}function j(e,t){let n=2/(t+1),r=D(e.length),i=NaN;for(let t=0;t<e.length;t++){let a=e[t];kt(a)?r[t]=NaN:(i=kt(i)?a:n*a+(1-n)*i,r[t]=i)}return r}function Rt(e,t){let n=1/t,r=D(e.length),i=A(e,t),a=NaN;for(let t=0;t<e.length;t++)kt(a)?kt(i[t])||(a=i[t],r[t]=a):(kt(e[t])||(a=n*e[t]+(1-n)*a),r[t]=a);return r}function zt(e,t){let n=D(e.length),r=t*(t+1)/2;for(let i=t-1;i<e.length;i++){let a=0,o=!0;for(let n=0;n<t;n++){let r=e[i-n];if(kt(r)){o=!1;break}a+=r*(t-n)}o&&(n[i]=a/r)}return n}function Bt(e){let t=D(e.length);for(let n=3;n<e.length;n++)t[n]=e[n-3]/6+e[n-2]*2/6+e[n-1]*2/6+e[n]/6;return t}function Vt(e,t,n){let r=A(e.map((e,n)=>e*t[n]),n),i=A(t,n);return r.map((e,t)=>e/i[t])}function Ht(e,t){let n=zt(e,Math.floor(t/2)),r=zt(e,t);return zt(n.map((e,t)=>2*e-r[t]),Math.floor(Math.sqrt(t)))}function Ut(e,t,n=!0){let r=D(e.length),i=A(e,t);for(let a=t-1;a<e.length;a++){if(kt(i[a]))continue;let o=0;for(let n=0;n<t;n++){let t=e[a-n]-i[a];o+=t*t}r[a]=Math.sqrt(o/(n?t:t-1))}return r}function Wt(e,t){let n=D(e.length),r=A(e,t);for(let i=t-1;i<e.length;i++){if(kt(r[i]))continue;let a=0;for(let n=0;n<t;n++)a+=Math.abs(e[i-n]-r[i]);n[i]=a/t}return n}function Gt(e,t){let n=D(e.length);for(let r=t-1;r<e.length;r++){let i=-1/0;for(let n=0;n<t;n++)e[r-n]>i&&(i=e[r-n]);n[r]=i===-1/0?NaN:i}return n}function Kt(e,t){let n=D(e.length);for(let r=t-1;r<e.length;r++){let i=1/0;for(let n=0;n<t;n++)e[r-n]<i&&(i=e[r-n]);n[r]=i===1/0?NaN:i}return n}function qt(e,t){let n=D(e.length);for(let r=t-1;r<e.length;r++){let i=-1/0,a=0;for(let n=0;n<t;n++)e[r-n]>i&&(i=e[r-n],a=-n);n[r]=a}return n}function Jt(e,t){let n=D(e.length);for(let r=t-1;r<e.length;r++){let i=1/0,a=0;for(let n=0;n<t;n++)e[r-n]<i&&(i=e[r-n],a=-n);n[r]=a}return n}function Yt(e,t=!0){return e.map((n,r)=>{if(r===0)return t?n.high-n.low:NaN;let i=e[r-1].close;return Math.max(n.high-n.low,Math.abs(n.high-i),Math.abs(n.low-i))})}function Xt(e,t){return Rt(Yt(e,!0),t)}function Zt(e,t){let n=e.map((t,n)=>n===0?NaN:Math.max(t-e[n-1],0)),r=e.map((t,n)=>n===0?NaN:Math.max(e[n-1]-t,0)),i=Rt(n,t),a=Rt(r,t);return i.map((e,t)=>{let n=a[t];return kt(e)||kt(n)?NaN:n===0?100:e===0?0:100-100/(1+e/n)})}function Qt(e,t,n,r){let i=Gt(t,r),a=Kt(n,r);return e.map((e,t)=>100*(e-a[t])/(i[t]-a[t]))}function $t(e,t){let n=A(e,t),r=Wt(e,t);return e.map((e,t)=>(e-n[t])/(.015*r[t]))}function en(e){let t=0;return e.map(e=>t+=At(e))}function tn(e,t,n=0){let r=D(e.length);for(let i=t-1;i<e.length;i++){let a=0,o=0,s=0,c=0,l=!0;for(let n=0;n<t;n++){let r=e[i-t+1+n];if(kt(r)){l=!1;break}a+=n,o+=r,s+=n*r,c+=n*n}if(!l)continue;let u=(t*s-a*o)/(t*c-a*a),d=(o-u*a)/t;r[i]=d+u*(t-1-n)}return r}function nn(e,t,n){let r=D(e.length);for(let i=n-1;i<e.length;i++){let a=0,o=0,s=0,c=0,l=0;for(let r=0;r<n;r++){let n=e[i-r],u=t[i-r];a+=n,o+=u,s+=n*n,c+=u*u,l+=n*u}let u=l/n-a/n*(o/n),d=s/n-(a/n)**2,f=c/n-(o/n)**2;r[i]=u/Math.sqrt(d*f)}return r}function rn(e,t,n){let r=D(e.length);for(let i=t+n;i<e.length;i++){let a=i-n,o=e[a],s=!0;for(let n=1;n<=t&&s;n++)e[a-n]>=o&&(s=!1);for(let t=1;t<=n&&s;t++)e[a+t]>o&&(s=!1);s&&(r[i]=o)}return r}function an(e,t,n){let r=D(e.length);for(let i=t+n;i<e.length;i++){let a=i-n,o=e[a],s=!0;for(let n=1;n<=t&&s;n++)e[a-n]<=o&&(s=!1);for(let t=1;t<=n&&s;t++)e[a+t]<o&&(s=!1);s&&(r[i]=o)}return r}function on(e,t){let n=D(e.length);for(let r=t;r<e.length;r++){let i=0;for(let n=1;n<=t;n++)e[r-n]<=e[r]&&i++;n[r]=i/t*100}return n}function sn(e,t){return e.map((n,r)=>r>0&&n>t[r]&&e[r-1]<=t[r-1])}function cn(e,t){return e.map((n,r)=>r>0&&n<t[r]&&e[r-1]>=t[r-1])}var ln=[{v:`SMA`,n:[`SMA`,`SMA`,`SMA`]},{v:`EMA`,n:[`EMA`,`EMA`,`EMA`]},{v:`SMMA (RMA)`,n:[`SMMA (RMA)`,`SMMA (RMA)`,`SMMA (RMA)`]},{v:`WMA`,n:[`WMA`,`WMA`,`WMA`]},{v:`VWMA`,n:[`VWMA`,`VWMA`,`VWMA`]}];function un(e,t,n,r){switch(e){case`EMA`:return j(t,n);case`SMMA (RMA)`:case`RMA`:return Rt(t,n);case`WMA`:return zt(t,n);case`VWMA`:return r?Vt(t,r,n):A(t,n);case`HMA`:return Ht(t,n);default:return A(t,n)}}function M(e,t){if(!t)return e;let n=D(e.length);for(let r=0;r<e.length;r++){let i=r+t;i>=0&&i<e.length&&(n[i]=e[r])}return n}var dn=(e,t)=>e.map((e,n)=>e+t[n]),fn=(e,t)=>e.map((e,n)=>e-t[n]),pn=(e,t)=>e.map(e=>e*t),mn=5,hn=5,gn=5,_n=60,vn=`#26A69A`,yn=`#EF5350`,bn=()=>({id:`div`,name:[`標出背離`,`标出背离`,`Show Divergence`],type:`bool`,def:!1,tooltip:`頂背離、底背離自動連線`}),xn=()=>({id:`cross`,name:[`標出黃金／死亡交叉`,`标出金叉／死叉`,`Show Crosses`],type:`bool`,def:!1}),Sn=(e,t,n,r,i=1)=>({id:e,name:t,type:`line`,color:n,width:i,carrier:!0,showIf:r}),Cn=()=>[Sn(`bull`,[`底背離`,`底背离`,`Bullish Divergence`],vn,`div`,2),Sn(`bear`,[`頂背離`,`顶背离`,`Bearish Divergence`],yn,`div`,2)],wn=()=>[Sn(`gx`,[`黃金交叉`,`金叉`,`Golden Cross`],vn,`cross`),Sn(`dx`,[`死亡交叉`,`死叉`,`Death Cross`],yn,`cross`)];function Tn(e,t,n,r={lines:[],labels:[]}){if(!n||t.length<12)return r;let i=an(e,mn,hn),a=rn(e,mn,hn),o=-1;for(let n=0;n<t.length;n++){if(i[n]!==i[n])continue;let a=n-hn;o>=0&&a-o-1>=gn&&a-o-1<=_n&&e[a]>e[o]&&t[a].low<t[o].low&&(r.lines.push({plot:`bull`,i1:o,p1:e[o],i2:a,p2:e[a]}),r.labels.push({plot:`bull`,i:a,p:e[a],text:[`底背離`,`底背离`,`Bull`],pos:`below`,pri:2})),o=a}o=-1;for(let n=0;n<t.length;n++){if(a[n]!==a[n])continue;let i=n-hn;o>=0&&i-o-1>=gn&&i-o-1<=_n&&e[i]<e[o]&&t[i].high>t[o].high&&(r.lines.push({plot:`bear`,i1:o,p1:e[o],i2:i,p2:e[i]}),r.labels.push({plot:`bear`,i,p:e[i],text:[`頂背離`,`顶背离`,`Bear`],pos:`above`,pri:2})),o=i}return r}function En(e,t){return{...e,inputs:[...e.inputs,bn()],plots:[...e.plots,...Cn()],shapes:(n,r)=>{if(!r.div)return{lines:[],labels:[]};let i=e.calc(n,r)[t];return Tn(Array.isArray(i)?i:i?.v||[],n,!0)}}}function Dn(e,t,n,r={lines:[],labels:[]}){if(!n)return r;for(let n=1;n<e.length;n++){let i=e[n-1],a=t[n-1],o=e[n],s=t[n];i===i&&a===a&&o===o&&s===s&&(i<=a&&o>s?r.labels.push({plot:`gx`,i:n,p:Math.min(o,s),text:[`▲`,`▲`,`▲`],pos:`below`,pri:1}):i>=a&&o<s&&r.labels.push({plot:`dx`,i:n,p:Math.max(o,s),text:[`▼`,`▼`,`▼`],pos:`above`,pri:1}))}return r}var On=e({LIB_A:()=>Xn}),kn=e=>Array(e).fill(NaN),An=e=>[e,e,e],N=(e,t,n,r=1,i)=>({id:e,name:t,type:`int`,def:n,min:r,max:i}),jn=(e,t,n,r=0,i=.01,a)=>({id:e,name:t,type:`float`,def:n,min:r,step:i,max:a}),Mn=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),P=(e=`close`,t=`src`)=>({id:t,name:[`來源`,`来源`,`Source`],type:`source`,def:e,options:Dt}),F=(e,t=`len`)=>N(t,[`長度`,`长度`,`Length`],e,1),Nn=()=>N(`offset`,[`位移`,`位移`,`Offset`],0,-500,500),Pn=[[1,34,55,`#00BCD4`,`rgba(0,188,212,0.12)`],[2,72,84,`#4CAF50`,`rgba(76,175,80,0.12)`],[3,233,250,`#E91E63`,`rgba(233,30,99,0.10)`],[4,377,400,`#795548`,`rgba(121,85,72,0.12)`],[5,1e3,1100,`#3F51B5`,`rgba(63,81,181,0.10)`],[6,21,26,`#8BC34A`,`rgba(139,195,74,0.12)`]],I=(e,t,n,r=1,i=`line`,a={})=>({id:e,name:typeof t==`string`?An(t):t,type:i,color:n,width:r,...a}),L=(e,t,n=`#787B86`,r=`dashed`)=>({id:e,name:An(String(t)),value:t,color:n,style:r}),Fn=(e=`type`,t=`SMA`)=>({id:e,name:[`均線類型`,`均线类型`,`MA Type`],type:`select`,def:t,options:ln}),In=(e,t,n=`EMA`)=>({id:e,name:t,type:`select`,def:n,options:ln.slice(0,2)}),Ln=e=>{let t=NaN;return e.map(e=>(e===e&&(t=e),t))},Rn=(e,t)=>e.map((n,r)=>r<t?NaN:100*(n-e[r-t])/e[r-t]),zn=e=>Array.from({length:e},(e,t)=>t),Bn=`#26A69A`,Vn=`#EF5350`,R=`#2962FF`,Hn=`#FF6D00`;function Un(e,t){let n=Qt(k(e),jt(e),Mt(e),t.n),r=e.length,i=Array(r).fill(NaN),a=Array(r).fill(NaN),o=50,s=50;for(let e=0;e<r;e++)isFinite(n[e])&&(o=o*(t.k-1)/t.k+n[e]/t.k,s=s*(t.d-1)/t.d+o/t.d,i[e]=o,a[e]=s);return{k:i,d:a}}function Wn(e,t,n,r,i,a,o=[]){return{id:e,name:t,short:n,cat:`ma`,overlay:!0,inputs:[F(r),P(),...o,Nn()],plots:[I(`ma`,n,i)],calc:(e,t)=>({ma:M(a(O(e,t.src),t.len,e,t),t.offset)})}}function Gn(e,t,n,r,i,a,o,s,c,l,u){return{id:e,name:t,short:n,cat:`ma`,overlay:!0,inputs:[N(`len1`,[`${s} 長度`,`${s} 长度`,`${s} Length`],r),N(`len2`,[`${c} 長度`,`${c} 长度`,`${c} Length`],i),P()],plots:[I(`s`,s,l),I(`l`,c,u),I(`x`,`交叉`,R,4,`circles`)],calc:(e,t)=>{let n=O(e,t.src),r=a(n,t.len1),i=o(n,t.len2),s=sn(r,i),c=cn(r,i);return{s:r,l:i,x:r.map((e,t)=>s[t]||c[t]?e:NaN)}}}}function Kn(e,t,n,r){let i=e.length,a=kn(i),o=NaN,s=NaN,c=NaN,l=!1;for(let u=1;u<i;u++){let i=e[u],d=!1;u===1&&(i.close>e[0].close?(l=!0,s=i.high,o=e[0].low):(l=!1,s=i.low,o=e[0].high),d=!0,c=t),o+=c*(s-o),l?o>i.low&&(d=!0,l=!1,o=Math.max(i.high,s),s=i.low,c=t):o<i.high&&(d=!0,l=!0,o=Math.min(i.low,s),s=i.high,c=t),d||(l?i.high>s&&(s=i.high,c=Math.min(c+n,r)):i.low<s&&(s=i.low,c=Math.min(c+n,r))),l?(o=Math.min(o,e[u-1].low),u>1&&(o=Math.min(o,e[u-2].low))):(o=Math.max(o,e[u-1].high),u>1&&(o=Math.max(o,e[u-2].high))),a[u]=o}return a}function qn(e,t,n){let r=e.length,i=kn(r),a=kn(r);for(let t=1;t<r;t++)i[t]=e[t].high-e[t-1].high,a[t]=e[t-1].low-e[t].low;let o=i.map((e,t)=>t===0?NaN:e>a[t]&&e>0?e:0),s=a.map((e,t)=>t===0?NaN:e>i[t]&&e>0?e:0),c=Rt(Yt(e,!1),t),l=Rt(o,t),u=Rt(s,t),d=Ln(l.map((e,t)=>100*e/c[t])),f=Ln(u.map((e,t)=>100*e/c[t]));return{plus:d,minus:f,adx:Rt(d.map((e,t)=>{let n=e+f[t];return Math.abs(e-f[t])/(n===0?1:n)}),n).map(e=>100*e)}}var Jn=e=>{let t=O(e,`hl2`);return fn(A(t,5),A(t,34))},Yn=e=>e.map((t,n)=>t===t?n>0&&t-e[n-1]<=0?Vn:Bn:void 0),Xn=[Wn(`ma`,[`移動平均線`,`移动平均线`,`Moving Average`],`MA`,9,R,(e,t,n,r)=>un(r.type,e,t,Nt(n)),[Fn()]),Wn(`ema`,[`指數移動平均線`,`指数移动平均线`,`Moving Average Exponential`],`EMA`,9,R,(e,t)=>j(e,t)),Wn(`wma`,[`加權移動平均線`,`加权移动平均线`,`Weighted Moving Average`],`WMA`,9,R,(e,t)=>zt(e,t)),Wn(`smma`,[`平滑移動平均線`,`平滑移动平均线`,`Smoothed Moving Average`],`SMMA`,7,`#673AB7`,(e,t)=>Rt(e,t)),Wn(`dema`,[`雙指數移動平均線`,`双指数移动平均线`,`Double EMA`],`DEMA`,9,`#43A047`,(e,t)=>{let n=j(e,t),r=j(n,t);return n.map((e,t)=>2*e-r[t])}),Wn(`tema`,[`三重指數移動平均線`,`三重指数移动平均线`,`Triple EMA`],`TEMA`,9,`#43A047`,(e,t)=>{let n=j(e,t),r=j(n,t),i=j(r,t);return n.map((e,t)=>3*(e-r[t])+i[t])}),Wn(`hma`,[`赫爾移動平均線`,`赫尔移动平均线`,`Hull Moving Average`],`HMA`,9,R,(e,t)=>Ht(e,t)),Wn(`alma`,[`Arnaud Legoux 移動平均線`,`Arnaud Legoux 移动平均线`,`Arnaud Legoux Moving Average`],`ALMA`,9,R,(e,t,n,r)=>{let i=+r.almaOffset,a=+r.sigma,o=i*(t-1),s=t/a,c=[],l=0;for(let e=0;e<t;e++){let t=Math.exp(-((e-o)**2)/(2*s*s));c.push(t),l+=t}let u=kn(e.length);for(let n=t-1;n<e.length;n++){let r=0;for(let i=0;i<t;i++)r+=e[n-(t-1)+i]*c[i];u[n]=r/l}return u},[jn(`almaOffset`,[`偏移`,`偏移`,`Offset (Gauss)`],.85,0,.01),jn(`sigma`,[`Sigma`,`Sigma`,`Sigma`],6,.01,.1)]),{id:`lsma`,name:[`最小平方移動平均線`,`最小二乘移动平均线`,`Least Squares Moving Average`],short:`LSMA`,cat:`ma`,overlay:!0,inputs:[F(25),N(`lsOffset`,[`位移`,`位移`,`Offset`],0,-500,500),P()],plots:[I(`ma`,`LSMA`,R)],calc:(e,t)=>({ma:tn(O(e,t.src),t.len,t.lsOffset)})},Wn(`vwma`,[`成交量加權移動平均線`,`成交量加权移动平均线`,`Volume Weighted Moving Average`],`VWMA`,20,R,(e,t,n)=>Vt(e,Nt(n),t)),Wn(`mcginley`,[`麥金利動態線`,`麦金利动态线`,`McGinley Dynamic`],`McGinley`,14,R,(e,t)=>{let n=j(e,t),r=kn(e.length);for(let i=0;i<e.length;i++){let a=i>0?r[i-1]:NaN;r[i]=a===a?a+(e[i]-a)/(t*(e[i]/a)**4):n[i]}return r}),{id:`ma_ribbon`,name:[`移動平均線帶`,`移动平均线带`,`Moving Average Ribbon`],short:`MARibbon`,cat:`ma`,overlay:!0,inputs:[Fn(`type`,`SMA`),P(),F(20,`len1`),F(50,`len2`),F(100,`len3`),F(200,`len4`)],plots:[I(`m1`,`MA #1`,`#F23645`),I(`m2`,`MA #2`,`#FF9800`),I(`m3`,`MA #3`,`#4CAF50`),I(`m4`,`MA #4`,R)],calc:(e,t)=>{let n=O(e,t.src),r=Nt(e);return{m1:un(t.type,n,t.len1,r),m2:un(t.type,n,t.len2,r),m3:un(t.type,n,t.len3,r),m4:un(t.type,n,t.len4,r)}}},Gn(`ma_cross`,[`均線交叉`,`均线交叉`,`MA Cross`],`MA Cross`,9,21,A,A,`短 MA`,`長 MA`,`#43A047`,`#F23645`),Gn(`ma_ema_cross`,[`MA 與 EMA 交叉`,`MA 与 EMA 交叉`,`MA with EMA Cross`],`MA/EMA Cross`,9,21,A,j,`MA`,`EMA`,`#43A047`,`#F23645`),Gn(`ema_cross`,[`EMA 交叉`,`EMA 交叉`,`EMA Cross`],`EMA Cross`,9,21,j,j,`短 EMA`,`長 EMA`,`#43A047`,`#F23645`),{id:`vegas`,name:[`維加斯通道`,`维加斯通道`,`Vegas Tunnel`],short:`Vegas`,cat:`ma`,overlay:!0,inputs:[P(),N(`lf`,[`過濾線 EMA`,`过滤线 EMA`,`Filter EMA`],12),Mn(`qon`,[`快通道`,`快通道`,`Fast tunnel`],!0),{...N(`qa`,[`快通道 快`,`快通道 快`,`Fast tunnel fast`],12),showIf:`qon`},{...N(`qb`,[`快通道 慢`,`快通道 慢`,`Fast tunnel slow`],13),showIf:`qon`},N(`a1`,[`通道一 快`,`通道一 快`,`Tunnel 1 fast`],144),N(`b1`,[`通道一 慢`,`通道一 慢`,`Tunnel 1 slow`],169),Mn(`mon`,[`慢通道`,`慢通道`,`Slow tunnel`],!0),{...N(`ma`,[`慢通道 快`,`慢通道 快`,`Slow tunnel fast`],288),showIf:`mon`},{...N(`mb`,[`慢通道 慢`,`慢通道 慢`,`Slow tunnel slow`],338),showIf:`mon`},N(`a2`,[`通道二 快`,`通道二 快`,`Tunnel 2 fast`],576),N(`b2`,[`通道二 慢`,`通道二 慢`,`Tunnel 2 slow`],676),...Pn.flatMap(([e,t,n])=>[{...Mn(`c${e}on`,[`自訂通道 ${e}`,`自定通道 ${e}`,`Custom tunnel ${e}`],!1),showIf:`c${e}on`},{...N(`c${e}a`,[`自訂通道 ${e} 快`,`自定通道 ${e} 快`,`Custom ${e} fast`],t),showIf:`c${e}on`},{...N(`c${e}b`,[`自訂通道 ${e} 慢`,`自定通道 ${e} 慢`,`Custom ${e} slow`],n),showIf:`c${e}on`}])],addSlot:{on:Pn.map(([e])=>`c${e}on`),label:[`新增通道`,`新增通道`,`Add tunnel`]},plots:[I(`f`,[`過濾線`,`过滤线`,`Filter`],`#FFB300`),I(`qa`,[`快通道 快`,`快通道 快`,`Fast tunnel fast`],`#FF9800`,1,`line`,{showIf:`qon`}),I(`qb`,[`快通道 慢`,`快通道 慢`,`Fast tunnel slow`],`#FF9800`,1,`line`,{showIf:`qon`}),I(`t1a`,[`通道一 快`,`通道一 快`,`Tunnel 1 fast`],`#2962FF`),I(`t1b`,[`通道一 慢`,`通道一 慢`,`Tunnel 1 slow`],`#2962FF`),I(`ma`,[`慢通道 快`,`慢通道 快`,`Slow tunnel fast`],`#9C27B0`,1,`line`,{showIf:`mon`}),I(`mb`,[`慢通道 慢`,`慢通道 慢`,`Slow tunnel slow`],`#9C27B0`,1,`line`,{showIf:`mon`}),I(`t2a`,[`通道二 快`,`通道二 快`,`Tunnel 2 fast`],`#F23645`),I(`t2b`,[`通道二 慢`,`通道二 慢`,`Tunnel 2 slow`],`#F23645`),...Pn.flatMap(([e,,,t])=>[I(`c${e}a`,[`自訂通道 ${e} 快`,`自定通道 ${e} 快`,`Custom ${e} fast`],t,1,`line`,{showIf:`c${e}on`}),I(`c${e}b`,[`自訂通道 ${e} 慢`,`自定通道 ${e} 慢`,`Custom ${e} slow`],t,1,`line`,{showIf:`c${e}on`})])],fills:[{id:`q`,name:[`快通道`,`快通道`,`Fast tunnel`],a:`qa`,b:`qb`,color:`rgba(255,152,0,0.16)`,showIf:`qon`},{id:`t1`,name:[`通道一`,`通道一`,`Tunnel 1`],a:`t1a`,b:`t1b`,color:`rgba(41,98,255,0.14)`},{id:`m`,name:[`慢通道`,`慢通道`,`Slow tunnel`],a:`ma`,b:`mb`,color:`rgba(156,39,176,0.12)`,showIf:`mon`},{id:`t2`,name:[`通道二`,`通道二`,`Tunnel 2`],a:`t2a`,b:`t2b`,color:`rgba(242,54,69,0.12)`},...Pn.map(([e,,,t,n])=>({id:`c${e}`,name:[`自訂通道 ${e}`,`自定通道 ${e}`,`Custom tunnel ${e}`],a:`c${e}a`,b:`c${e}b`,color:n,showIf:`c${e}on`}))],calc:(e,t)=>{let n=O(e,t.src),r=()=>kn(e.length),i={f:j(n,t.lf),t1a:j(n,t.a1),t1b:j(n,t.b1),t2a:j(n,t.a2),t2b:j(n,t.b2)};i.qa=t.qon?j(n,t.qa):r(),i.qb=t.qon?j(n,t.qb):r(),i.ma=t.mon?j(n,t.ma):r(),i.mb=t.mon?j(n,t.mb):r();for(let[e]of Pn){let a=!!t[`c${e}on`];i[`c${e}a`]=a?j(n,t[`c${e}a`]):r(),i[`c${e}b`]=a?j(n,t[`c${e}b`]):r()}return i}},{id:`gmma`,name:[`顧比複合移動平均線`,`顾比复合移动平均线`,`Guppy Multiple Moving Average`],short:`GMMA`,cat:`ma`,overlay:!0,inputs:[P(),F(3,`s1`),F(5,`s2`),F(8,`s3`),F(10,`s4`),F(12,`s5`),F(15,`s6`),F(30,`l1`),F(35,`l2`),F(40,`l3`),F(45,`l4`),F(50,`l5`),F(60,`l6`)],plots:[I(`s1`,`Short 1`,`#00BCD4`),I(`s2`,`Short 2`,`#26C6DA`),I(`s3`,`Short 3`,`#4DD0E1`),I(`s4`,`Short 4`,`#2196F3`),I(`s5`,`Short 5`,`#42A5F5`),I(`s6`,`Short 6`,`#2962FF`),I(`l1`,`Long 1`,`#FF9800`),I(`l2`,`Long 2`,`#FF7043`),I(`l3`,`Long 3`,`#F4511E`),I(`l4`,`Long 4`,`#EF5350`),I(`l5`,`Long 5`,`#E53935`),I(`l6`,`Long 6`,`#B71C1C`)],calc:(e,t)=>{let n=O(e,t.src),r={};for(let e of[`s1`,`s2`,`s3`,`s4`,`s5`,`s6`,`l1`,`l2`,`l3`,`l4`,`l5`,`l6`])r[e]=j(n,t[e]);return r}},{id:`ichimoku`,name:[`一目均衡表`,`一目均衡表`,`Ichimoku Cloud`],short:`Ichimoku Cloud`,cat:`trend`,overlay:!0,inputs:[F(9,`conv`),F(26,`base`),F(52,`spanB`),F(26,`disp`)],plots:[I(`conv`,[`轉換線`,`转换线`,`Conversion Line`],R),I(`base`,[`基準線`,`基准线`,`Base Line`],`#B71C1C`),I(`lag`,[`遲行線`,`迟行线`,`Lagging Span`],`#43A047`),I(`a`,[`先行帶 A`,`先行带 A`,`Leading Span A`],`#A5D6A7`),I(`b`,[`先行帶 B`,`先行带 B`,`Leading Span B`],`#EF9A9A`)],fills:[{id:`cloud`,name:[`雲`,`云`,`Cloud`],a:`a`,b:`b`,color:`rgba(67,160,71,0.1)`,color2:`rgba(244,67,54,0.1)`}],calc:(e,t)=>{let n=jt(e),r=Mt(e),i=e=>dn(Kt(r,e),Gt(n,e)).map(e=>e/2),a=i(t.conv),o=i(t.base),s=a.map((e,t)=>(e+o[t])/2),c=i(t.spanB),l=t.disp;return{conv:a,base:o,lag:M(k(e),-(l-1)),a:M(s,l-1),b:M(c,l-1)}}},{id:`psar`,name:[`拋物線轉向指標`,`抛物线转向指标`,`Parabolic SAR`],short:`SAR`,cat:`trend`,overlay:!0,inputs:[jn(`start`,[`起始`,`起始`,`Start`],.02,.001,.001),jn(`inc`,[`增量`,`增量`,`Increment`],.02,.001,.001),jn(`max`,[`最大值`,`最大值`,`Maximum`],.2,.01,.01)],plots:[I(`sar`,`SAR`,R,1,`circles`)],calc:(e,t)=>({sar:Kn(e,t.start,t.inc,t.max)})},{id:`supertrend`,name:[`超級趨勢`,`超级趋势`,`Supertrend`],short:`Supertrend`,cat:`trend`,overlay:!0,inputs:[F(10,`atrLen`),jn(`factor`,[`係數`,`系数`,`Factor`],3,.01,.01)],plots:[I(`up`,[`上升趨勢`,`上升趋势`,`Up Trend`],`#089981`,2),I(`down`,[`下降趨勢`,`下降趋势`,`Down Trend`],`#F23645`,2)],calc:(e,t)=>{let n=e.length,r=+t.factor,i=Xt(e,t.atrLen),a=kn(n),o=kn(n),s=0,c=0,l=NaN,u=NaN,d=NaN;for(let t=0;t<n;t++){let n=(e[t].high+e[t].low)/2,f=e[t].close,p=n+r*i[t],m=n-r*i[t];m=m>s||u<s?m:s,p=p<c||u>c?p:c;let h;h=d===d?l===c?f>p?-1:1:f<m?1:-1:1;let g=h===-1?m:p;i[t]===i[t]&&(h<0?a[t]=g:o[t]=g),s=m===m?m:0,c=p===p?p:0,l=g,u=f,d=i[t]}return{up:a,down:o}}},{id:`alligator`,name:[`威廉鱷魚線`,`威廉鳄鱼线`,`Williams Alligator`],short:`Alligator`,cat:`trend`,overlay:!0,inputs:[F(13,`jawLen`),N(`jawOff`,[`下頷位移`,`下颌位移`,`Jaw Offset`],8,-500,500),F(8,`teethLen`),N(`teethOff`,[`牙齒位移`,`牙齿位移`,`Teeth Offset`],5,-500,500),F(5,`lipsLen`),N(`lipsOff`,[`嘴唇位移`,`嘴唇位移`,`Lips Offset`],3,-500,500)],plots:[I(`jaw`,[`下頷`,`下颌`,`Jaw`],R),I(`teeth`,[`牙齒`,`牙齿`,`Teeth`],`#E91E63`),I(`lips`,[`嘴唇`,`嘴唇`,`Lips`],`#66BB6A`)],calc:(e,t)=>{let n=O(e,`hl2`);return{jaw:M(Rt(n,t.jawLen),t.jawOff),teeth:M(Rt(n,t.teethLen),t.teethOff),lips:M(Rt(n,t.lipsLen),t.lipsOff)}}},{id:`cks`,name:[`錢德克羅停損`,`钱德克罗停损`,`Chande Kroll Stop`],short:`ChandeKrollStop`,cat:`trend`,overlay:!0,inputs:[F(10,`p`),jn(`x`,[`ATR 倍數`,`ATR 倍数`,`ATR Multiplier`],1,0,.1),F(9,`q`)],plots:[I(`short`,[`停損空`,`停损空`,`Stop Short`],R),I(`long`,[`停損多`,`停损多`,`Stop Long`],Hn)],calc:(e,t)=>{let n=Xt(e,t.p),r=Gt(jt(e),t.p).map((e,r)=>e-t.x*n[r]),i=Kt(Mt(e),t.p).map((e,r)=>e+t.x*n[r]),a=e=>e.map(e=>isFinite(e)?e:NaN);return{short:a(Gt(r,t.q)),long:a(Kt(i,t.q))}}},{id:`vstop`,name:[`波動停損`,`波动停损`,`Volatility Stop`],short:`VStop`,cat:`trend`,overlay:!0,inputs:[F(20),P(),jn(`mult`,[`倍數`,`倍数`,`Multiplier`],2,.1,.1)],plots:[I(`up`,[`上升`,`上升`,`Uptrend`],`#089981`,2,`cross`),I(`down`,[`下降`,`下降`,`Downtrend`],`#F23645`,2,`cross`)],calc:(e,t)=>{let n=O(e,t.src),r=e.length,i=Xt(e,t.len),a=Yt(e,!1),o=kn(r),s=kn(r),c=n[0],l=n[0],u=!0,d=NaN;for(let e=0;e<r;e++){let r=i[e]*t.mult,f=r===r?r:a[e];c=Math.max(c,n[e]),l=Math.min(l,n[e]);let p=u?Math.max(d,c-f):Math.min(d,l+f);d=p===p?p:n[e];let m=n[e]-d>=0;m!==u&&(c=n[e],l=n[e],d=m?c-f:l+f),u=m,d===d&&(u?o[e]=d:s[e]=d)}return{up:o,down:s}}},{id:`vortex`,name:[`渦旋指標`,`涡旋指标`,`Vortex Indicator`],short:`VI`,cat:`trend`,overlay:!1,inputs:[F(14)],plots:[I(`p`,`VI +`,R),I(`m`,`VI -`,`#E91E63`)],calc:(e,t)=>{let n=e.length,r=kn(n),i=kn(n);for(let t=1;t<n;t++)r[t]=Math.abs(e[t].high-e[t-1].low),i[t]=Math.abs(e[t].low-e[t-1].high);let a=Lt(Yt(e,!0),t.len),o=Lt(r,t.len),s=Lt(i,t.len);return{p:o.map((e,t)=>e/a[t]),m:s.map((e,t)=>e/a[t])}}},{id:`aroon`,name:[`阿隆指標`,`阿隆指标`,`Aroon`],short:`Aroon`,cat:`trend`,overlay:!1,inputs:[F(14)],plots:[I(`up`,[`上線`,`上线`,`Upper`],`#FB8C00`),I(`down`,[`下線`,`下线`,`Lower`],R)],calc:(e,t)=>{let n=t.len,r=qt(jt(e),n+1),i=Jt(Mt(e),n+1);return{up:r.map(e=>100*(e+n)/n),down:i.map(e=>100*(e+n)/n)}}},{id:`adx`,name:[`平均趨向指標`,`平均趋向指标`,`Average Directional Index`],short:`ADX`,cat:`trend`,overlay:!1,inputs:[F(14,`adxLen`),F(14,`diLen`)],plots:[I(`adx`,`ADX`,`#F23645`)],calc:(e,t)=>({adx:qn(e,t.diLen,t.adxLen).adx})},{id:`dmi`,name:[`趨向指標`,`趋向指标`,`Directional Movement Index`],short:`DMI`,cat:`trend`,overlay:!1,inputs:[F(14,`diLen`),F(14,`adxLen`)],plots:[I(`plus`,`+DI`,R),I(`minus`,`-DI`,Hn),I(`adx`,`ADX`,`#F23645`)],calc:(e,t)=>{let n=qn(e,t.diLen,t.adxLen);return{plus:n.plus,minus:n.minus,adx:n.adx}}},{id:`trend_strength`,name:[`趨勢強度指標`,`趋势强度指标`,`Trend Strength Index`],short:`TSI`,cat:`trend`,overlay:!1,inputs:[F(14),P()],plots:[I(`v`,`TSI`,R)],hlines:[L(`h1`,.5),L(`h0`,0,`#787B86`,`dotted`),L(`h2`,-.5)],calc:(e,t)=>({v:nn(O(e,t.src),zn(e.length),t.len)})},{id:`bbp`,name:[`多空力量`,`多空力量`,`Bull Bear Power`],short:`BBP`,cat:`trend`,overlay:!1,inputs:[F(13)],plots:[I(`v`,`BBP`,Bn,1,`columns`)],calc:(e,t)=>{let n=j(k(e),t.len),r=e.map((e,t)=>e.high-n[t]+(e.low-n[t]));return{v:{v:r,c:r.map(e=>e===e?e>=0?Bn:Vn:void 0)}}}},{id:`rsi`,name:[`相對強弱指標`,`相对强弱指标`,`Relative Strength Index`],short:`RSI`,cat:`momentum`,overlay:!1,inputs:[F(14),P(),bn()],plots:[I(`rsi`,`RSI`,`#7E57C2`),...Cn()],hlines:[L(`up`,70),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,30)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(126,87,194,0.1)`}],range:[0,100],calc:(e,t)=>({rsi:Zt(O(e,t.src),t.len)}),shapes:(e,t)=>Tn(t.div?Zt(O(e,t.src),t.len):[],e,!!t.div)},{id:`stoch`,name:[`隨機指標`,`随机指标`,`Stochastic`],short:`Stoch`,cat:`momentum`,overlay:!1,inputs:[F(14,`k`),F(3,`d`),F(3,`smooth`),xn(),bn()],plots:[I(`k`,`%K`,R),I(`d`,`%D`,Hn),...wn(),...Cn()],hlines:[L(`up`,80),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,20)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=A(Qt(k(e),jt(e),Mt(e),t.k),t.smooth);return{k:n,d:A(n,t.d)}},shapes:(e,t)=>{if(!t.cross&&!t.div)return{lines:[],labels:[]};let n=A(Qt(k(e),jt(e),Mt(e),t.k),t.smooth);return Tn(n,e,!!t.div,Dn(n,A(n,t.d),!!t.cross))}},{id:`kd`,name:[`KD 指標（台灣算法）`,`KD 指标（台湾算法）`,`KD (Taiwan)`],short:`KD`,cat:`momentum`,overlay:!1,inputs:[F(9,`n`),F(3,`k`),F(3,`d`),xn(),bn()],plots:[I(`k`,`K`,R),I(`d`,`D`,Hn),...wn(),...Cn()],hlines:[L(`up`,80),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,20)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>Un(e,t),shapes:(e,t)=>{if(!t.cross&&!t.div)return{lines:[],labels:[]};let{k:n,d:r}=Un(e,t);return Tn(n,e,!!t.div,Dn(n,r,!!t.cross))}},En({id:`stochrsi`,name:[`隨機相對強弱指標`,`随机相对强弱指标`,`Stochastic RSI`],short:`Stoch RSI`,cat:`momentum`,overlay:!1,inputs:[F(3,`smoothK`),F(3,`smoothD`),F(14,`rsiLen`),F(14,`stochLen`),P()],plots:[I(`k`,`%K`,R),I(`d`,`%D`,Hn)],hlines:[L(`up`,80),L(`mid`,50,`#787B86`,`dotted`),L(`lo`,20)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=Zt(O(e,t.src),t.rsiLen),r=A(Qt(n,n,n,t.stochLen),t.smoothK);return{k:r,d:A(r,t.smoothD)}}},`k`),{id:`smi`,name:[`隨機動量指數`,`随机动量指数`,`Stochastic Momentum Index`],short:`SMI`,cat:`momentum`,overlay:!1,inputs:[F(10,`lenK`),F(3,`lenD`),F(3,`lenEma`)],plots:[I(`smi`,`SMI`,R),I(`ema`,[`SMI 基於 EMA`,`SMI 基于 EMA`,`SMI-based EMA`],Hn)],hlines:[L(`up`,40),L(`lo`,-40)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],calc:(e,t)=>{let n=Gt(jt(e),t.lenK),r=Kt(Mt(e),t.lenK),i=n.map((e,t)=>e-r[t]),a=j(j(e.map((e,t)=>e.close-(n[t]+r[t])/2),t.lenD),t.lenD),o=j(j(i,t.lenD),t.lenD),s=a.map((e,t)=>o[t]===o[t]?o[t]===0?0:e/(o[t]/2)*100:NaN);return{smi:s,ema:j(s,t.lenEma)}}},{id:`macd`,name:[`平滑異同移動平均線`,`指数平滑异同移动平均线`,`MACD`],short:`MACD`,cat:`momentum`,overlay:!1,inputs:[F(12,`fast`),F(26,`slow`),P(),F(9,`sig`),In(`oscType`,[`震盪 MA 類型`,`震荡 MA 类型`,`Oscillator MA Type`]),In(`sigType`,[`訊號 MA 類型`,`信号 MA 类型`,`Signal Line MA Type`]),xn(),bn()],plots:[I(`hist`,[`柱狀圖`,`柱状图`,`Histogram`],Bn,1,`columns`),I(`macd`,`MACD`,R),I(`signal`,[`訊號`,`信号`,`Signal`],Hn),...wn(),...Cn()],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=O(e,t.src),r=fn(un(t.oscType,n,t.fast),un(t.oscType,n,t.slow)),i=un(t.sigType,r,t.sig),a=fn(r,i);return{hist:{v:a,c:a.map((e,t)=>{if(e!==e)return;let n=(t>0?a[t-1]:NaN)<e;return e>=0?n?`#26A69A`:`#B2DFDB`:n?`#FFCDD2`:`#FF5252`})},macd:r,signal:i}},shapes:(e,t)=>{if(!t.cross&&!t.div)return{lines:[],labels:[]};let n=O(e,t.src),r=fn(un(t.oscType,n,t.fast),un(t.oscType,n,t.slow));return Tn(r,e,!!t.div,Dn(r,un(t.sigType,r,t.sig),!!t.cross))}},{id:`ppo`,name:[`價格震盪指標`,`价格震荡指标`,`Price Oscillator`],short:`PPO`,cat:`momentum`,overlay:!1,inputs:[F(10,`short`),F(21,`long`),P(),Mn(`exp`,[`使用指數 MA`,`使用指数 MA`,`Use Exponential MA`],!1)],plots:[I(`ppo`,`PPO`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=O(e,t.src),r=t.exp?j:A,i=r(n,t.short),a=r(n,t.long);return{ppo:i.map((e,t)=>(e-a[t])/a[t]*100)}}},En({id:`roc`,name:[`變動率`,`变动率`,`Rate Of Change`],short:`ROC`,cat:`momentum`,overlay:!1,inputs:[F(9),P()],plots:[I(`roc`,`ROC`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>({roc:Rn(O(e,t.src),t.len)})},`roc`),En({id:`mom`,name:[`動量指標`,`动量指标`,`Momentum`],short:`MOM`,cat:`momentum`,overlay:!1,inputs:[F(10),P()],plots:[I(`mom`,`MOM`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>({mom:It(O(e,t.src),t.len)})},`mom`),En({id:`cci`,name:[`順勢指標`,`顺势指标`,`Commodity Channel Index`],short:`CCI`,cat:`momentum`,overlay:!1,inputs:[F(20),P(`hlc3`)],plots:[I(`cci`,`CCI`,R)],hlines:[L(`up`,100),L(`mid`,0,`#787B86`,`dotted`),L(`lo`,-100)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],calc:(e,t)=>({cci:$t(O(e,t.src),t.len)})},`cci`),En({id:`willr`,name:[`威廉指標`,`威廉指标`,`Williams %R`],short:`%R`,cat:`momentum`,overlay:!1,inputs:[F(14)],plots:[I(`r`,`%R`,`#7E57C2`)],hlines:[L(`up`,-20),L(`mid`,-50,`#787B86`,`dotted`),L(`lo`,-80)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(126,87,194,0.1)`}],range:[-100,0],calc:(e,t)=>{let n=Gt(jt(e),t.len),r=Kt(Mt(e),t.len);return{r:e.map((e,t)=>100*(e.close-n[t])/(n[t]-r[t]))}}},`r`),En({id:`ao`,name:[`動量震盪指標`,`动量震荡指标`,`Awesome Oscillator`],short:`AO`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`ao`,`AO`,Bn,1,`columns`)],calc:e=>{let t=Jn(e);return{ao:{v:t,c:Yn(t)}}}},`ao`),{id:`ac`,name:[`加速震盪指標`,`加速震荡指标`,`Accelerator Oscillator`],short:`AC`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`ac`,`AC`,Bn,1,`columns`)],calc:e=>{let t=Jn(e),n=fn(t,A(t,5));return{ac:{v:n,c:Yn(n)}}}},En({id:`uo`,name:[`終極震盪指標`,`终极震荡指标`,`Ultimate Oscillator`],short:`UO`,cat:`momentum`,overlay:!1,inputs:[F(7,`fast`),F(14,`mid`),F(28,`slow`)],plots:[I(`uo`,`UO`,`#F23645`)],calc:(e,t)=>{let n=e.length,r=kn(n),i=kn(n);for(let t=1;t<n;t++){let n=e[t-1].close,a=Math.max(e[t].high,n),o=Math.min(e[t].low,n);r[t]=e[t].close-o,i[t]=a-o}let a=e=>{let t=Lt(r,e),n=Lt(i,e);return t.map((e,t)=>e/n[t])},o=a(t.fast),s=a(t.mid),c=a(t.slow);return{uo:o.map((e,t)=>100*(4*e+2*s[t]+c[t])/7)}}},`uo`),{id:`trix`,name:[`三重指數平滑均線`,`三重指数平滑均线`,`TRIX`],short:`TRIX`,cat:`momentum`,overlay:!1,inputs:[F(18)],plots:[I(`trix`,`TRIX`,`#F23645`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>({trix:Ft(j(j(j(k(e).map(Math.log),t.len),t.len),t.len)).map(e=>1e4*e)})},En({id:`tsi`,name:[`真實強弱指數`,`真实强弱指数`,`True Strength Index`],short:`TSI`,cat:`momentum`,overlay:!1,inputs:[F(25,`long`),F(13,`short`),F(13,`sig`),P()],plots:[I(`tsi`,`TSI`,R),I(`sig`,[`訊號`,`信号`,`Signal`],`#E91E63`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=Ft(O(e,t.src)),r=e=>j(j(e,t.long),t.short),i=r(n),a=r(n.map(Math.abs)),o=i.map((e,t)=>100*e/a[t]);return{tsi:o,sig:j(o,t.sig)}}},`tsi`),{id:`kst`,name:[`確然指標`,`确然指标`,`Know Sure Thing`],short:`KST`,cat:`momentum`,overlay:!1,inputs:[F(10,`r1`),F(15,`r2`),F(20,`r3`),F(30,`r4`),F(10,`s1`),F(10,`s2`),F(10,`s3`),F(15,`s4`),F(9,`sig`)],plots:[I(`kst`,`KST`,`#089981`),I(`sig`,[`訊號`,`信号`,`Signal`],`#F23645`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=k(e),r=(e,t)=>A(Rn(n,e),t),i=r(t.r1,t.s1),a=r(t.r2,t.s2),o=r(t.r3,t.s3),s=r(t.r4,t.s4),c=i.map((e,t)=>e+2*a[t]+3*o[t]+4*s[t]);return{kst:c,sig:A(c,t.sig)}}},{id:`fisher`,name:[`費雪轉換`,`费雪转换`,`Fisher Transform`],short:`Fisher`,cat:`momentum`,overlay:!1,inputs:[F(9)],plots:[I(`fisher`,`Fisher`,R),I(`trigger`,`Trigger`,Hn)],hlines:[L(`h1`,1.5),L(`h2`,.75),L(`h0`,0,`#787B86`,`dotted`),L(`h3`,-.75),L(`h4`,-1.5)],calc:(e,t)=>{let n=O(e,`hl2`),r=e.length,i=Gt(n,t.len),a=Kt(n,t.len),o=e=>e>.99?.999:e<-.99?-.999:e,s=kn(r),c=0,l=0;for(let e=0;e<r;e++){let t=c===c?c:0;c=o(.66*((n[e]-a[e])/(i[e]-a[e])-.5)+.67*t);let r=l===l?l:0;l=.5*Math.log((1+c)/(1-c))+.5*r,s[e]=l}return{fisher:s.map((e,t)=>i[t]===i[t]?e:NaN),trigger:Pt(s,1).map((e,t)=>i[t]===i[t]?e:NaN)}}},{id:`coppock`,name:[`估波曲線`,`估波曲线`,`Coppock Curve`],short:`Coppock`,cat:`momentum`,overlay:!1,inputs:[F(10,`wma`),F(14,`longRoc`),F(11,`shortRoc`),P()],plots:[I(`v`,`Coppock`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=O(e,t.src),r=Rn(n,t.longRoc),i=Rn(n,t.shortRoc);return{v:zt(r.map((e,t)=>e+i[t]),t.wma)}}},{id:`cmo`,name:[`錢德動量擺動指標`,`钱德动量摆动指标`,`Chande Momentum Oscillator`],short:`ChandeMO`,cat:`momentum`,overlay:!1,inputs:[F(9),P()],plots:[I(`cmo`,`ChandeMO`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=Ft(O(e,t.src)),r=Lt(n.map(e=>Math.max(e,0)),t.len),i=Lt(n.map(e=>Math.max(-e,0)),t.len);return{cmo:r.map((e,t)=>100*(e-i[t])/(e+i[t]))}}},{id:`crsi`,name:[`康納斯 RSI`,`康纳斯 RSI`,`Connors RSI`],short:`CRSI`,cat:`momentum`,overlay:!1,inputs:[F(3,`rsiLen`),F(2,`udLen`),F(100,`rocLen`),P()],plots:[I(`crsi`,`CRSI`,R)],hlines:[L(`up`,70),L(`lo`,30)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],range:[0,100],calc:(e,t)=>{let n=O(e,t.src),r=n.length,i=Array(r).fill(0);for(let e=0;e<r;e++){let t=e>0?i[e-1]:0,r=e>0&&n[e]===n[e-1],a=e>0&&n[e]>n[e-1];i[e]=r?0:a?t<=0?1:t+1:t>=0?-1:t-1}let a=Zt(n,t.rsiLen),o=Zt(i,t.udLen),s=on(Rn(n,1),t.rocLen);return{crsi:a.map((e,t)=>(e+o[t]+s[t])/3)}}},{id:`dpo`,name:[`去趨勢價格震盪指標`,`去趋势价格震荡指标`,`Detrended Price Oscillator`],short:`DPO`,cat:`momentum`,overlay:!1,inputs:[F(21),Mn(`centered`,[`置中`,`居中`,`Centered`],!1)],plots:[I(`dpo`,`DPO`,`#43A047`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=k(e),r=Math.floor(t.len/2)+1,i=A(n,t.len);return t.centered?{dpo:M(Pt(n,r).map((e,t)=>e-i[t]),-r)}:{dpo:n.map((e,t)=>e-Pt(i,r)[t])}}},{id:`rvgi`,name:[`相對活力指數`,`相对活力指数`,`Relative Vigor Index`],short:`RVGI`,cat:`momentum`,overlay:!1,inputs:[F(10)],plots:[I(`rvgi`,`RVGI`,`#089981`),I(`sig`,[`訊號`,`信号`,`Signal`],`#F23645`)],calc:(e,t)=>{let n=A(Bt(e.map(e=>e.close-e.open)),t.len),r=A(Bt(e.map(e=>e.high-e.low)),t.len),i=n.map((e,t)=>e/r[t]);return{rvgi:i,sig:Bt(i)}}},{id:`rci`,name:[`順位相關指標`,`顺位相关指标`,`Rank Correlation Index`],short:`RCI`,cat:`momentum`,overlay:!1,inputs:[F(9),P()],plots:[I(`rci`,`RCI`,R)],hlines:[L(`up`,80),L(`zero`,0,`#787B86`,`dotted`),L(`lo`,-80)],calc:(e,t)=>{let n=O(e,t.src),r=t.len,i=kn(n.length);for(let e=r-1;e<n.length;e++){let t=0,a=!0;for(let i=0;i<r&&a;i++){let o=n[e-i];if(o!==o){a=!1;break}let s=0,c=0;for(let t=0;t<r;t++){let r=n[e-t];r>o?s++:r===o&&c++}let l=s+(c+1)/2,u=i+1-l;t+=u*u}a&&(i[e]=(1-6*t/(r*(r*r-1)))*100)}return{rci:i}}},{id:`special_k`,name:[`普林特殊 K 指標`,`普林特殊 K 指标`,`Pring's Special K`],short:`SK`,cat:`momentum`,overlay:!1,inputs:[P(),N(`sig1`,[`訊號長度 1`,`信号长度 1`,`Signal Length 1`],100),N(`sig2`,[`訊號長度 2`,`信号长度 2`,`Signal Length 2`],100)],plots:[I(`sk`,`Special K`,R),I(`sig`,[`訊號線`,`信号线`,`Signal`],Vn)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=O(e,t.src),r=[[10,10,1],[15,10,2],[20,10,3],[30,15,4],[40,50,1],[65,65,2],[75,75,3],[100,100,4],[195,130,1],[265,130,2],[390,130,3],[530,195,4]],i=kn(n.length).fill(0);for(let[e,t,a]of r){let r=A(Rn(n,e),t);i=i.map((e,t)=>e+a*r[t])}return{sk:i,sig:A(A(i,t.sig1||100),t.sig2||100)}}},{id:`pmo`,name:[`價格動量震盪指標`,`价格动量震荡指标`,`Price Momentum Oscillator`],short:`PMO`,cat:`momentum`,overlay:!1,inputs:[F(35,`l1`),F(20,`l2`),F(10,`sig`),P()],plots:[I(`pmo`,`PMO`,R),I(`sig`,[`訊號`,`信号`,`Signal`],Hn)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=O(e,t.src),r=(e,t)=>{let n=2/t,r=0;return e.map(e=>e===e?r=(e-r)*n+r:NaN)},i=r(r(n.map((e,t)=>t===0?0:100*(e/n[t-1]-1)),t.l1).map(e=>e*10),t.l2);return{pmo:i,sig:j(i,t.sig)}}},{id:`chop_zone`,name:[`震盪區域`,`震荡区域`,`Chop Zone`],short:`Chop Zone`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`z`,`Chop Zone`,`#FDD835`,1,`columns`)],range:[0,1],calc:e=>{let t=e.length,n=Gt(jt(e),30),r=Kt(Mt(e),30),i=j(k(e),34),a=Array(t).fill(void 0);for(let o=1;o<t;o++){if(n[o]!==n[o]||i[o-1]!==i[o-1])continue;let t=25/(n[o]-r[o])*r[o],s=(e[o].high+e[o].low+e[o].close)/3,c=(i[o-1]-i[o])/s*t,l=Math.sqrt(1+c*c),u=Math.round(Math.acos(1/l)*180/Math.PI),d=c>0?-u:u;a[o]=d>=5?`#26C6DA`:d>=3.57?`#43A047`:d>=2.14?`#A5D6A7`:d>=.71?`#009688`:d<=-5?`#D50000`:d<=-3.57?`#E91E63`:d<=-2.14?`#FF6D00`:d<=-.71?`#FFB74D`:`#FDD835`}return{z:{v:a.map(e=>e?1:NaN),c:a}}}},{id:`chop`,name:[`波動指數（震盪指標）`,`波动指数（震荡指标）`,`Choppiness Index`],short:`CHOP`,cat:`momentum`,overlay:!1,inputs:[F(14)],plots:[I(`chop`,`CHOP`,R)],hlines:[L(`up`,61.8),L(`lo`,38.2)],fills:[{id:`bg`,name:[`背景`,`背景`,`Background`],a:`up`,b:`lo`,color:`rgba(33,150,243,0.1)`}],calc:(e,t)=>{let n=Lt(Yt(e,!0),t.len),r=Gt(jt(e),t.len),i=Kt(Mt(e),t.len);return{chop:n.map((e,n)=>100*Math.log10(e/(r[n]-i[n]))/Math.log10(t.len))}}},{id:`woodies_cci`,name:[`伍迪 CCI`,`伍迪 CCI`,`Woodies CCI`],short:`Woodies CCI`,cat:`momentum`,overlay:!1,inputs:[F(14,`len`),F(6,`turbo`)],plots:[I(`cci`,[`CCI 柱狀`,`CCI 柱状`,`CCI Histogram`],Bn,1,`columns`),I(`turbo`,`Turbo CCI`,Bn),I(`c14`,`CCI`,Vn)],hlines:[L(`h1`,100),L(`h0`,0,`#787B86`,`dotted`),L(`l1`,-100)],calc:(e,t)=>{let n=O(e,`close`),r=$t(n,t.len),i=$t(n,t.turbo);return{cci:{v:r,c:r.map((e,t)=>{if(e!==e)return;let n=t>=5,i=t>=5;for(let e=1;e<=5&&(n||i);e++){let a=r[t-e];a>0||(n=!1),a<0||(i=!1)}return n?Bn:i?Vn:e<0?Bn:Vn})},turbo:i,c14:r}}},{id:`smi_ergodic`,name:[`SMI 遍歷指標`,`SMI 遍历指标`,`SMI Ergodic Indicator`],short:`SMII`,cat:`momentum`,overlay:!1,precision:4,inputs:[F(5,`short`),F(20,`long`),F(5,`sig`)],plots:[I(`erg`,`SMI Ergodic`,R),I(`sig`,[`訊號`,`信号`,`Signal`],Hn)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=Ft(k(e)),r=e=>j(j(e,t.long),t.short),i=r(n),a=r(n.map(Math.abs)),o=i.map((e,t)=>e/a[t]);return{erg:o,sig:j(o,t.sig)}}},{id:`smio`,name:[`SMI 遍歷震盪指標`,`SMI 遍历震荡指标`,`SMI Ergodic Oscillator`],short:`SMIO`,cat:`momentum`,overlay:!1,precision:4,inputs:[F(5,`short`),F(20,`long`),F(5,`sig`)],plots:[I(`osc`,`Oscillator`,`#F23645`,1,`histogram`)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:(e,t)=>{let n=Ft(k(e)),r=e=>j(j(e,t.long),t.short),i=r(n),a=r(n.map(Math.abs)),o=i.map((e,t)=>e/a[t]);return{osc:fn(o,j(o,t.sig))}}},{id:`bop`,name:[`力量平衡`,`力量平衡`,`Balance of Power`],short:`BOP`,cat:`momentum`,overlay:!1,inputs:[],plots:[I(`bop`,`BOP`,R)],hlines:[L(`zero`,0,`#787B86`,`dotted`)],calc:e=>({bop:e.map(e=>e.high===e.low?NaN:(e.close-e.open)/(e.high-e.low))})}],Zn={symbol:``,ivMs:36e5};function Qn(e){e&&(Zn=e)}function $n(){return Zn}var er=864e5;function tr(e,t,n,r){let i={ok0:!1,fix:null,prev:null};if(!e.length)return i;let a=e[0].time,o=t(a);if(i.ok0=t(a-n)!==o,!r||!r.length||n>=er)return i;let s=Math.floor(a/er),c=0,l=r.length;for(;c<l;){let e=c+l>>1;Math.floor(r[e].time/er)<=s?c=e+1:l=e}let u=c-1;if(u<0||Math.floor(r[u].time/er)!==s||r[u].time%er!==0)return i;let d={o:r[u].open,h:-1/0,l:1/0,c:NaN};for(;u>=0&&t(r[u].time)===o;u--){let e=r[u];d.o=e.open,e.high>d.h&&(d.h=e.high),e.low<d.l&&(d.l=e.low)}if(i.fix=d,i.ok0=!0,u>=0){let e=t(r[u].time),n=r[u],a={o:n.open,h:n.high,l:n.low,c:n.close};for(u--;u>=0&&t(r[u].time)===e;u--){let e=r[u];a.o=e.open,e.high>a.h&&(a.h=e.high),e.low<a.l&&(a.l=e.low)}i.prev=a}return i}var nr=e({LIB_B:()=>xr}),z=(e,t,n)=>[e,t,n],rr=e=>Array(e).fill(NaN),B=(e,t,n,r=1,i)=>({id:e,name:t,type:`int`,def:n,min:r,max:i}),ir=(e,t,n,r=0,i=.1)=>({id:e,name:t,type:`float`,def:n,min:r,step:i}),ar=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),or=(e=`close`)=>({id:`src`,name:z(`來源`,`来源`,`Source`),type:`source`,def:e,options:Dt}),sr=()=>({id:`offset`,name:z(`偏移`,`偏移`,`Offset`),type:`int`,def:0,min:-500,max:500}),cr=(e,t,n,r)=>({id:e,name:t,type:`select`,def:n,options:r.map(([e,t])=>({v:e,n:t}))}),lr=(e=`maType`,t=`SMA`,n=z(`均線類型`,`均线类型`,`MA Type`))=>({id:e,name:n,type:`select`,def:t,options:ln}),V=z(`長度`,`长度`,`Length`),ur=z(`倍數`,`倍数`,`Mult`),H=(e,t,n,r,i=1,a={})=>({id:e,name:t,type:n,color:r,width:i,...a});function dr(e,t){let n=rr(e.length);for(let r=t-1;r<e.length;r++){let i=-1/0,a=!0;for(let n=0;n<t;n++){let t=e[r-n];if(t!==t){a=!1;break}t>i&&(i=t)}a&&(n[r]=i)}return n}function fr(e,t){let n=rr(e.length);for(let r=t-1;r<e.length;r++){let i=1/0,a=!0;for(let n=0;n<t;n++){let t=e[r-n];if(t!==t){a=!1;break}t<i&&(i=t)}a&&(n[r]=i)}return n}function pr(e){let t=[];for(let n=Math.max(1,e.length-60);n<e.length;n++)t.push(e[n].time-e[n-1].time);return t.length?(t.sort((e,t)=>e-t),t[Math.floor(t.length/2)]):864e5}function mr(e,t){if(!(e.volume>=0))return NaN;if(t===`dir`)return e.close>e.open?e.volume:e.close<e.open?-e.volume:0;let n=e.high-e.low;return n>0?(e.close-e.low-(e.high-e.close))/n*e.volume:0}function hr(e,t){let n=Math.floor(e/864e5);switch(t){case`W`:return Math.floor((n+3)/7);case`M`:{let t=new Date(e);return t.getUTCFullYear()*12+t.getUTCMonth()}case`Q`:{let t=new Date(e);return t.getUTCFullYear()*4+Math.floor(t.getUTCMonth()/3)}case`Y`:return new Date(e).getUTCFullYear();default:return n}}var gr=e=>e>0?1:e<0?-1:e===0?0:NaN,_r=e=>en(e.map(e=>e.close===e.high&&e.close===e.low||e.high===e.low?0:(2*e.close-e.low-e.high)/(e.high-e.low)*e.volume)),vr=`#089981`,yr=`#F23645`,U=`#2962FF`,br=`#FF6D00`,W=`#787B86`,xr=[{id:`volume`,name:z(`成交量`,`成交量`,`Volume`),short:`Vol`,cat:`volume`,overlay:!1,inputs:[B(`maLen`,z(`成交量均線長度`,`成交量均线长度`,`Volume MA Length`),20),ar(`colorPrev`,z(`依前一根收盤價上色`,`依前一根收盘价上色`,`Color Based on Previous Close`),!1)],plots:[H(`vol`,z(`成交量`,`成交量`,`Volume`),`columns`,`rgba(8,153,129,0.5)`),H(`ma`,z(`成交量均線`,`成交量均线`,`Volume MA`),`line`,U,1,{hidden:!0})],calc(e,t){let n=Nt(e),r=`rgba(8,153,129,0.5)`,i=`rgba(242,54,69,0.5)`;return{vol:{v:n,c:e.map((n,a)=>t.colorPrev?a===0||n.close-e[a-1].close>=0?r:i:n.open<n.close?r:i)},ma:A(n,t.maLen??20)}}},{id:`bb`,name:z(`布林帶`,`布林带`,`Bollinger Bands`),short:`BB`,cat:`volatility`,overlay:!0,inputs:[B(`len`,V,20),lr(`maType`,`SMA`,z(`基準均線類型`,`基准均线类型`,`Basis MA Type`)),or(),ir(`mult`,z(`標準差倍數`,`标准差倍数`,`StdDev`),2,.001),sr()],plots:[H(`basis`,z(`中線`,`中线`,`Basis`),`line`,U),H(`upper`,z(`上軌`,`上轨`,`Upper`),`line`,yr),H(`lower`,z(`下軌`,`下轨`,`Lower`),`line`,vr)],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.05)`}],calc(e,t){let n=O(e,t.src),r=t.len,i=un(t.maType,n,r,Nt(e)),a=pn(Ut(n,r),t.mult),o=t.offset||0;return{basis:M(i,o),upper:M(dn(i,a),o),lower:M(fn(i,a),o)}}},{id:`bbpb`,name:z(`布林帶 %B`,`布林带 %B`,`Bollinger Bands %B`),short:`BB %B`,cat:`volatility`,overlay:!1,precision:4,inputs:[B(`len`,V,20),lr(`maType`,`SMA`,z(`基準均線類型`,`基准均线类型`,`Basis MA Type`)),or(),ir(`mult`,z(`標準差倍數`,`标准差倍数`,`StdDev`),2,.001)],plots:[H(`pb`,z(`%B`,`%B`,`%B`),`line`,`#26A69A`)],hlines:[{id:`h1`,name:z(`上限`,`上限`,`Upper Band`),value:1,color:W,style:`dashed`},{id:`h5`,name:z(`中線`,`中线`,`Middle Band`),value:.5,color:W,style:`dotted`},{id:`h0`,name:z(`下限`,`下限`,`Lower Band`),value:0,color:W,style:`dashed`}],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`h1`,b:`h0`,color:`rgba(38,166,154,0.1)`}],calc(e,t){let n=O(e,t.src),r=t.len,i=un(t.maType,n,r,Nt(e)),a=pn(Ut(n,r),t.mult);return{pb:n.map((e,t)=>(e-(i[t]-a[t]))/(2*a[t]))}}},{id:`bbw`,name:z(`布林帶寬度`,`布林带宽度`,`Bollinger BandWidth`),short:`BBW`,cat:`volatility`,overlay:!1,precision:4,inputs:[B(`len`,V,20),or(),ir(`mult`,z(`標準差倍數`,`标准差倍数`,`StdDev`),2,.001),B(`hiLen`,z(`最高擴張長度`,`最高扩张长度`,`Highest Expansion Length`),125),B(`loLen`,z(`最低收縮長度`,`最低收缩长度`,`Lowest Contraction Length`),125)],plots:[H(`bbw`,z(`布林帶寬度`,`布林带宽度`,`BBW`),`line`,`#2962FF`),H(`hi`,z(`最高擴張`,`最高扩张`,`Highest Expansion`),`line`,yr),H(`lo`,z(`最低收縮`,`最低收缩`,`Lowest Contraction`),`line`,vr)],calc(e,t){let n=O(e,t.src),r=t.len,i=A(n,r),a=pn(Ut(n,r),t.mult),o=i.map((e,t)=>(e+a[t]-(e-a[t]))/e*100);return{bbw:o,hi:dr(o,t.hiLen),lo:fr(o,t.loLen)}}},{id:`kc`,name:z(`肯特納通道`,`肯特纳通道`,`Keltner Channels`),short:`KC`,cat:`volatility`,overlay:!0,inputs:[B(`len`,V,20),ir(`mult`,ur,2,0),or(),ar(`useExp`,z(`使用指數移動平均`,`使用指数移动平均`,`Use Exponential MA`),!0),cr(`style`,z(`通道類型`,`通道类型`,`Bands Style`),`Average True Range`,[[`Average True Range`,z(`平均真實波幅`,`平均真实波幅`,`Average True Range`)],[`True Range`,z(`真實波幅`,`真实波幅`,`True Range`)],[`Range`,z(`區間`,`区间`,`Range`)]]),B(`atrLen`,z(`ATR 長度`,`ATR 长度`,`ATR Length`),10)],plots:[H(`basis`,z(`中線`,`中线`,`Basis`),`line`,U),H(`upper`,z(`上軌`,`上轨`,`Upper`),`line`,U),H(`lower`,z(`下軌`,`下轨`,`Lower`),`line`,U)],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=O(e,t.src),r=t.len,i=t.useExp?j(n,r):A(n,r),a;return a=t.style===`True Range`?Yt(e):t.style===`Range`?Rt(e.map(e=>e.high-e.low),r):Xt(e,t.atrLen),{basis:i,upper:i.map((e,n)=>e+a[n]*t.mult),lower:i.map((e,n)=>e-a[n]*t.mult)}}},{id:`dc`,name:z(`唐奇安通道`,`唐奇安通道`,`Donchian Channels`),short:`DC`,cat:`volatility`,overlay:!0,inputs:[B(`len`,V,20),sr()],plots:[H(`lower`,z(`下軌`,`下轨`,`Lower`),`line`,U),H(`upper`,z(`上軌`,`上轨`,`Upper`),`line`,U),H(`basis`,z(`中線`,`中线`,`Basis`),`line`,br)],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=Gt(jt(e),t.len),r=Kt(Mt(e),t.len),i=t.offset||0;return{lower:M(r,i),upper:M(n,i),basis:M(n.map((e,t)=>(e+r[t])/2),i)}}},{id:`env`,name:z(`包絡線`,`包络线`,`Envelope`),short:`Env`,cat:`volatility`,overlay:!0,inputs:[B(`len`,V,20),or(),ir(`pct`,z(`百分比`,`百分比`,`Percent`),10,0,.1),ar(`exp`,z(`指數`,`指数`,`Exponential`),!1)],plots:[H(`basis`,z(`中線`,`中线`,`Basis`),`line`,br),H(`upper`,z(`上軌`,`上轨`,`Upper`),`line`,U),H(`lower`,z(`下軌`,`下轨`,`Lower`),`line`,U)],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=O(e,t.src),r=t.pct/100,i=t.exp?j(n,t.len):A(n,t.len);return{basis:i,upper:i.map(e=>e*(1+r)),lower:i.map(e=>e*(1-r))}}},{id:`atr`,name:z(`平均真實波幅`,`平均真实波幅`,`Average True Range`),short:`ATR`,cat:`volatility`,overlay:!1,inputs:[B(`len`,V,14),cr(`smoothing`,z(`平滑`,`平滑`,`Smoothing`),`RMA`,[[`RMA`,z(`RMA`,`RMA`,`RMA`)],[`SMA`,z(`SMA`,`SMA`,`SMA`)],[`EMA`,z(`EMA`,`EMA`,`EMA`)],[`WMA`,z(`WMA`,`WMA`,`WMA`)]])],plots:[H(`atr`,z(`ATR`,`ATR`,`ATR`),`line`,`#B71C1C`)],calc(e,t){let n=Yt(e,!0),r=t.len;return{atr:(t.smoothing===`SMA`?A:t.smoothing===`EMA`?j:t.smoothing===`WMA`?zt:Rt)(n,r)}}},{id:`hv`,name:z(`歷史波動率`,`历史波动率`,`Historical Volatility`),short:`HV`,cat:`volatility`,overlay:!1,inputs:[B(`len`,V,10,2)],plots:[H(`hv`,z(`HV`,`HV`,`HV`),`line`,U)],calc(e,t){let n=k(e),r=n.map((e,t)=>t===0?NaN:Math.log(e/n[t-1])),i=pr(e)<=864e5?1:7,a=100*Math.sqrt(365/i);return{hv:Ut(r,t.len).map(e=>e*a)}}},{id:`rvi`,name:z(`相對波動率指標`,`相对波动率指标`,`Relative Volatility Index`),short:`RVI`,cat:`volatility`,overlay:!1,inputs:[B(`len`,V,10),sr()],plots:[H(`rvi`,z(`RVI`,`RVI`,`RVI`),`line`,`#7E57C2`)],hlines:[{id:`u`,name:z(`上限`,`上限`,`Upper Band`),value:80,color:W,style:`dashed`},{id:`m`,name:z(`中線`,`中线`,`Middle Band`),value:50,color:W,style:`dotted`},{id:`l`,name:z(`下限`,`下限`,`Lower Band`),value:20,color:W,style:`dashed`}],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`u`,b:`l`,color:`rgba(126,87,194,0.1)`}],range:[0,100],calc(e,t){let n=k(e),r=Ut(n,t.len),i=Ft(n),a=j(r.map((e,t)=>i[t]<=0?0:e),14),o=j(r.map((e,t)=>i[t]>0?0:e),14);return{rvi:M(a.map((e,t)=>e/(e+o[t])*100),t.offset||0)}}},{id:`ulcer`,name:z(`潰瘍指數`,`溃疡指数`,`Ulcer Index`),short:`UI`,cat:`volatility`,overlay:!1,inputs:[or(),B(`len`,V,14)],plots:[H(`ui`,z(`潰瘍指數`,`溃疡指数`,`Ulcer Index`),`line`,yr)],calc(e,t){let n=O(e,t.src),r=Gt(n,t.len);return{ui:A(n.map((e,t)=>100*(e-r[t])/r[t]).map(e=>e*e),t.len).map(Math.sqrt)}}},{id:`mass`,name:z(`質量指數`,`质量指数`,`Mass Index`),short:`MASS`,cat:`volatility`,overlay:!1,inputs:[B(`len`,V,10)],plots:[H(`mi`,z(`質量指數`,`质量指数`,`Mass Index`),`line`,U)],hlines:[{id:`a`,name:z(`反轉凸起觸發線`,`反转凸起触发线`,`Reversal Bulge Trigger`),value:27,color:vr,style:`dashed`},{id:`b`,name:z(`反轉凸起退出線`,`反转凸起退出线`,`Reversal Bulge Exit`),value:26.5,color:yr,style:`dashed`}],calc(e,t){let n=j(e.map(e=>e.high-e.low),9),r=j(n,9);return{mi:Lt(n.map((e,t)=>e/r[t]),t.len)}}},{id:`stddev`,name:z(`標準差`,`标准差`,`Standard Deviation`),short:`StdDev`,cat:`volatility`,overlay:!1,inputs:[B(`len`,V,20),or(),cr(`stat`,z(`統計方式`,`统计方式`,`Statistics`),`Population`,[[`Population`,z(`母體`,`总体`,`Population`)],[`Sample`,z(`樣本`,`样本`,`Sample`)]]),sr()],plots:[H(`sd`,z(`標準差`,`标准差`,`StdDev`),`line`,vr)],calc(e,t){return{sd:M(Ut(O(e,t.src),t.len,t.stat!==`Sample`),t.offset||0)}}},{id:`cvol`,name:z(`佳慶波動率`,`佳庆波动率`,`Chaikin Volatility`),short:`CV`,cat:`volatility`,overlay:!1,inputs:[B(`len`,V,10),B(`roc`,z(`變動率長度`,`变动率长度`,`Rate of Change Length`),10)],plots:[H(`cv`,z(`佳慶波動率`,`佳庆波动率`,`Chaikin Volatility`),`line`,U)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=j(e.map(e=>e.high-e.low),t.len),r=t.roc;return{cv:n.map((e,t)=>t<r?NaN:100*(e-n[t-r])/n[t-r])}}},{id:`stderr`,name:z(`標準誤差`,`标准误差`,`Standard Error`),short:`SE`,cat:`volatility`,overlay:!1,inputs:[or(),B(`len`,V,21,2)],plots:[H(`se`,z(`標準誤差`,`标准误差`,`Standard Error`),`line`,`#2962FF`)],calc(e,t){return{se:Ut(O(e,t.src),t.len).map(e=>e/Math.sqrt(t.len))}}},{id:`stderr_bands`,name:z(`標準誤差帶`,`标准误差带`,`Standard Error Bands`),short:`SEB`,cat:`volatility`,overlay:!0,inputs:[or(),B(`len`,z(`線性回歸長度`,`线性回归长度`,`Linear Regression Length`),21,2),B(`smooth`,z(`平滑週期`,`平滑周期`,`Smoothing Period`),3),ir(`mult`,ur,2,0)],plots:[H(`basis`,z(`中線`,`中线`,`Basis`),`line`,br),H(`upper`,z(`上軌`,`上轨`,`Upper`),`line`,U),H(`lower`,z(`下軌`,`下轨`,`Lower`),`line`,U)],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`upper`,b:`lower`,color:`rgba(33,150,243,0.1)`}],calc(e,t){let n=O(e,t.src),r=A(tn(n,t.len,0),t.smooth),i=A(Ut(n,t.len).map(e=>e/Math.sqrt(t.len)),t.smooth);return{basis:r,upper:r.map((e,n)=>e+t.mult*i[n]),lower:r.map((e,n)=>e-t.mult*i[n])}}},{id:`vol_osc`,name:z(`成交量震盪指標`,`成交量震荡指标`,`Volume Oscillator`),short:`Vol Osc`,cat:`volume`,overlay:!1,inputs:[B(`short`,z(`短期長度`,`短期长度`,`Short Length`),5),B(`long`,z(`長期長度`,`长期长度`,`Long Length`),10)],plots:[H(`osc`,z(`震盪指標`,`震荡指标`,`Oscillator`),`line`,vr)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=Nt(e),r=j(n,t.short),i=j(n,t.long);return{osc:r.map((e,t)=>100*(e-i[t])/i[t])}}},En({id:`obv`,name:z(`能量潮`,`能量潮`,`On Balance Volume`),short:`OBV`,cat:`volume`,overlay:!1,inputs:[],plots:[H(`obv`,z(`OBV`,`OBV`,`OnBalanceVolume`),`line`,U)],calc(e){let t=Ft(k(e));return{obv:en(e.map((e,n)=>gr(t[n])*e.volume))}}},`obv`),{id:`ad`,name:z(`累積/派發`,`累积/派发`,`Accumulation/Distribution`),short:`A/D`,cat:`volume`,overlay:!1,inputs:[],plots:[H(`ad`,z(`累積/派發`,`累积/派发`,`Accumulation/Distribution`),`line`,U)],calc(e){return{ad:_r(e)}}},En({id:`cmf`,name:z(`佳慶資金流量`,`佳庆资金流量`,`Chaikin Money Flow`),short:`CMF`,cat:`volume`,overlay:!1,precision:4,inputs:[B(`len`,V,20)],plots:[H(`cmf`,z(`CMF`,`CMF`,`CMF`),`line`,`#43A047`)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=Lt(e.map(e=>e.close===e.high&&e.close===e.low||e.high===e.low?0:(2*e.close-e.low-e.high)/(e.high-e.low)*e.volume),t.len),r=Lt(Nt(e),t.len);return{cmf:n.map((e,t)=>e/r[t])}}},`cmf`),{id:`chaikin_osc`,name:z(`佳慶震盪指標`,`佳庆震荡指标`,`Chaikin Oscillator`),short:`Chaikin Osc`,cat:`volume`,overlay:!1,inputs:[B(`fast`,z(`快線長度`,`快线长度`,`Fast Length`),3),B(`slow`,z(`慢線長度`,`慢线长度`,`Slow Length`),10)],plots:[H(`osc`,z(`佳慶震盪指標`,`佳庆震荡指标`,`Chaikin Osc`),`line`,`#EF5350`)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=_r(e);return{osc:fn(j(n,t.fast),j(n,t.slow))}}},En({id:`mfi`,name:z(`資金流量指標`,`资金流量指标`,`Money Flow Index`),short:`MFI`,cat:`volume`,overlay:!1,inputs:[B(`len`,V,14)],plots:[H(`mfi`,z(`MFI`,`MFI`,`MFI`),`line`,`#7E57C2`)],hlines:[{id:`u`,name:z(`上限`,`上限`,`Overbought`),value:80,color:W,style:`dashed`},{id:`l`,name:z(`下限`,`下限`,`Oversold`),value:20,color:W,style:`dashed`}],fills:[{id:`bg`,name:z(`背景`,`背景`,`Background`),a:`u`,b:`l`,color:`rgba(126,87,194,0.1)`}],range:[0,100],calc(e,t){let n=O(e,`hlc3`),r=Ft(n),i=Nt(e),a=Lt(n.map((e,t)=>i[t]*(r[t]<=0?0:e)),t.len),o=Lt(n.map((e,t)=>i[t]*(r[t]>=0?0:e)),t.len);return{mfi:a.map((e,t)=>o[t]===0?100:100-100/(1+e/o[t]))}}},`mfi`),{id:`netvol`,name:z(`淨成交量`,`净成交量`,`Net Volume`),short:`Net Volume`,cat:`volume`,overlay:!1,inputs:[or()],plots:[H(`nv`,z(`淨成交量`,`净成交量`,`Net Volume`),`columns`,vr)],calc(e,t){let n=Ft(O(e,t.src)),r=e.map((e,t)=>n[t]>0?e.volume:n[t]<0?-e.volume:n[t]===0?0:NaN);return{nv:{v:r,c:r.map(e=>e>0?vr:e<0?yr:W)}}}},{id:`vdelta`,name:z(`成交量差（估算）`,`成交量差（估算）`,`Volume Delta (est.)`),short:`Volume Delta`,cat:`volume`,overlay:!1,inputs:[cr(`method`,z(`計算方式`,`计算方式`,`Method`),`range`,[[`range`,z(`收盤位置`,`收盘位置`,`Close location`)],[`dir`,z(`K 線方向`,`K 线方向`,`Bar direction`)]])],plots:[H(`d`,z(`成交量差`,`成交量差`,`Delta`),`columns`,vr)],calc(e,t){let n=e.map(e=>mr(e,t.method));return{d:{v:n,c:n.map(e=>e>0?vr:e<0?yr:W)}}}},{id:`cvd`,name:z(`累積成交量差（估算）`,`累积成交量差（估算）`,`Cumulative Volume Delta (est.)`),short:`CVD`,cat:`volume`,overlay:!1,inputs:[cr(`anchor`,z(`多久歸零`,`多久归零`,`Anchor Period`),`Session`,[[`None`,z(`不歸零`,`不归零`,`None`)],[`Session`,z(`每天`,`每天`,`Session`)],[`Week`,z(`每週`,`每周`,`Week`)],[`Month`,z(`每月`,`每月`,`Month`)]]),cr(`method`,z(`計算方式`,`计算方式`,`Method`),`range`,[[`range`,z(`收盤位置`,`收盘位置`,`Close location`)],[`dir`,z(`K 線方向`,`K 线方向`,`Bar direction`)]])],plots:[H(`cvd`,z(`CVD`,`CVD`,`CVD`),`line`,U,2)],calc(e,t){let n=t.anchor===`Week`?`W`:t.anchor===`Month`?`M`:`D`,r=rr(e.length),i=NaN,a=0;for(let o=0;o<e.length;o++){if(t.anchor!==`None`){let t=hr(e[o].time,n);t!==i&&(i=t,a=0)}let s=mr(e[o],t.method);s===s&&(a+=s),r[o]=a}return{cvd:r}}},{id:`klinger`,name:z(`克林格震盪指標`,`克林格震荡指标`,`Klinger Oscillator`),short:`KO`,cat:`volume`,overlay:!1,inputs:[B(`fast`,z(`快線長度`,`快线长度`,`Fast Length`),34),B(`slow`,z(`慢線長度`,`慢线长度`,`Slow Length`),55),B(`trig`,z(`訊號長度`,`信号长度`,`Trigger Length`),13)],plots:[H(`kvo`,z(`克林格震盪指標`,`克林格震荡指标`,`Klinger Oscillator`),`line`,U),H(`sig`,z(`訊號`,`信号`,`Signal`),`line`,br)],calc(e,t){let n=Ft(O(e,`hlc3`)),r=e.map((e,t)=>n[t]>=0?e.volume:n[t]<0?-e.volume:NaN),i=fn(j(r,t.fast),j(r,t.slow));return{kvo:i,sig:j(i,t.trig)}}},{id:`efi`,name:z(`艾達強力指標`,`艾达强力指标`,`Elder's Force Index`),short:`EFI`,cat:`volume`,overlay:!1,inputs:[B(`len`,V,13)],plots:[H(`efi`,z(`強力指標`,`强力指标`,`EFI`),`line`,yr)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){return{efi:j(Ft(k(e)).map((t,n)=>t*e[n].volume),t.len)}}},{id:`eom`,name:z(`簡易波動指標`,`简易波动指标`,`Ease Of Movement`),short:`EOM`,cat:`volume`,overlay:!1,inputs:[B(`len`,V,14),B(`div`,z(`除數`,`除数`,`Divisor`),1e4)],plots:[H(`eom`,z(`EOM`,`EOM`,`EOM`),`line`,yr)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=Ft(O(e,`hl2`));return{eom:A(e.map((e,r)=>e.volume?t.div*n[r]*(e.high-e.low)/e.volume:NaN),t.len)}}},{id:`pvt`,name:z(`價量趨勢`,`价量趋势`,`Price Volume Trend`),short:`PVT`,cat:`volume`,overlay:!1,inputs:[],plots:[H(`pvt`,z(`PVT`,`PVT`,`PVT`),`line`,U)],calc(e){let t=Ft(k(e));return{pvt:en(e.map((n,r)=>r===0?NaN:t[r]/e[r-1].close*n.volume))}}},{id:`nvi`,name:z(`負量指標`,`负量指标`,`Negative Volume Index`),short:`NVI`,cat:`volume`,overlay:!1,inputs:[B(`len`,z(`EMA 長度`,`EMA 长度`,`EMA Length`),255)],plots:[H(`nvi`,z(`NVI`,`NVI`,`NVI`),`line`,U),H(`ma`,z(`NVI 均線`,`NVI 均线`,`NVI EMA`),`line`,br)],calc(e,t){let n=1e3,r=e.map((t,r)=>(r>0&&t.volume<e[r-1].volume&&(n+=n*((t.close-e[r-1].close)/e[r-1].close)),n));return{nvi:r,ma:j(r,t.len)}}},{id:`pvi`,name:z(`正量指標`,`正量指标`,`Positive Volume Index`),short:`PVI`,cat:`volume`,overlay:!1,inputs:[B(`len`,z(`EMA 長度`,`EMA 长度`,`EMA Length`),255)],plots:[H(`pvi`,z(`PVI`,`PVI`,`PVI`),`line`,U),H(`ma`,z(`PVI 均線`,`PVI 均线`,`PVI EMA`),`line`,br)],calc(e,t){let n=1e3,r=e.map((t,r)=>(r>0&&t.volume>e[r-1].volume&&(n+=n*((t.close-e[r-1].close)/e[r-1].close)),n));return{pvi:r,ma:j(r,t.len)}}},{id:`pvo`,name:z(`成交量變動百分比震盪`,`成交量变动百分比震荡`,`Percentage Volume Oscillator`),short:`PVO`,cat:`volume`,overlay:!1,inputs:[B(`short`,z(`快線長度`,`快线长度`,`Short Length`),12),B(`long`,z(`慢線長度`,`慢线长度`,`Long Length`),26),B(`sig`,z(`訊號長度`,`信号长度`,`Signal Length`),9)],plots:[H(`hist`,z(`柱狀圖`,`柱状图`,`Histogram`),`histogram`,`#26A69A`),H(`pvo`,z(`PVO`,`PVO`,`PVO`),`line`,U),H(`signal`,z(`訊號`,`信号`,`Signal`),`line`,br)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=Nt(e),r=j(n,t.short),i=j(n,t.long),a=r.map((e,t)=>(e-i[t])/i[t]*100),o=j(a,t.sig),s=a.map((e,t)=>e-o[t]);return{hist:{v:s,c:s.map((e,t)=>e>=0?t>0&&e>s[t-1]?`#26A69A`:`#B2DFDB`:t>0&&e>s[t-1]?`#FFCDD2`:`#FF5252`)},pvo:a,signal:o}}},{id:`vwap`,name:z(`成交量加權平均價`,`成交量加权平均价`,`VWAP`),short:`VWAP`,cat:`volume`,overlay:!0,inputs:[cr(`anchor`,z(`錨定期間`,`锚定期间`,`Anchor Period`),`Session`,[[`Session`,z(`時段`,`时段`,`Session`)],[`Week`,z(`週`,`周`,`Week`)],[`Month`,z(`月`,`月`,`Month`)],[`Year`,z(`年`,`年`,`Year`)]]),or(`hlc3`),sr(),ar(`b1`,z(`通道 #1`,`通道 #1`,`Bands #1`),!0),ir(`m1`,z(`通道 #1 倍數`,`通道 #1 倍数`,`Bands Multiplier #1`),1,.001),ar(`b2`,z(`通道 #2`,`通道 #2`,`Bands #2`),!1),ir(`m2`,z(`通道 #2 倍數`,`通道 #2 倍数`,`Bands Multiplier #2`),2,.001),ar(`b3`,z(`通道 #3`,`通道 #3`,`Bands #3`),!1),ir(`m3`,z(`通道 #3 倍數`,`通道 #3 倍数`,`Bands Multiplier #3`),3,.001)],plots:[H(`vwap`,z(`VWAP`,`VWAP`,`VWAP`),`line`,U),H(`u1`,z(`上軌 #1`,`上轨 #1`,`Upper Band #1`),`line`,`#4CAF50`),H(`l1`,z(`下軌 #1`,`下轨 #1`,`Lower Band #1`),`line`,`#4CAF50`),H(`u2`,z(`上軌 #2`,`上轨 #2`,`Upper Band #2`),`line`,`#808000`),H(`l2`,z(`下軌 #2`,`下轨 #2`,`Lower Band #2`),`line`,`#808000`),H(`u3`,z(`上軌 #3`,`上轨 #3`,`Upper Band #3`),`line`,`#00897B`),H(`l3`,z(`下軌 #3`,`下轨 #3`,`Lower Band #3`),`line`,`#00897B`)],fills:[{id:`f1`,name:z(`通道 #1 背景`,`通道 #1 背景`,`Bands Fill #1`),a:`u1`,b:`l1`,color:`rgba(76,175,80,0.05)`},{id:`f2`,name:z(`通道 #2 背景`,`通道 #2 背景`,`Bands Fill #2`),a:`u2`,b:`l2`,color:`rgba(128,128,0,0.05)`},{id:`f3`,name:z(`通道 #3 背景`,`通道 #3 背景`,`Bands Fill #3`),a:`u3`,b:`l3`,color:`rgba(0,137,123,0.05)`}],calc(e,t){let n=t.anchor===`Week`?`W`:t.anchor===`Month`?`M`:t.anchor===`Year`?`Y`:`D`,r=O(e,t.src),i=e.length,a=rr(i),o=rr(i),s=NaN,c=0,l=0,u=0;for(let t=0;t<i;t++){let i=hr(e[t].time,n);i!==s&&(s=i,c=0,l=0,u=0);let d=e[t].volume,f=r[t];c+=d,l+=f*d,u+=f*f*d;let p=l/c;a[t]=p,o[t]=Math.sqrt(Math.max(u/c-p*p,0))}let d=t.offset||0,f={vwap:M(a,d)},p=(e,t,n)=>M(e?a.map((e,r)=>e+n*t*o[r]):rr(i),d);return f.u1=p(t.b1,t.m1,1),f.l1=p(t.b1,t.m1,-1),f.u2=p(t.b2,t.m2,1),f.l2=p(t.b2,t.m2,-1),f.u3=p(t.b3,t.m3,1),f.l3=p(t.b3,t.m3,-1),f}},{id:`avgprice`,name:z(`平均價格`,`平均价格`,`Average Price`),short:`AvgPrice`,cat:`other`,overlay:!0,inputs:[],plots:[H(`v`,z(`平均價格`,`平均价格`,`Average Price`),`line`,U)],calc(e){return{v:O(e,`ohlc4`)}}},{id:`medprice`,name:z(`中間價`,`中间价`,`Median Price`),short:`MedPrice`,cat:`other`,overlay:!0,inputs:[],plots:[H(`v`,z(`中間價`,`中间价`,`Median Price`),`line`,`#43A047`)],calc(e){return{v:O(e,`hl2`)}}},{id:`typprice`,name:z(`典型價格`,`典型价格`,`Typical Price`),short:`TypPrice`,cat:`other`,overlay:!0,inputs:[],plots:[H(`v`,z(`典型價格`,`典型价格`,`Typical Price`),`line`,br)],calc(e){return{v:O(e,`hlc3`)}}},{id:`linreg`,name:z(`線性回歸曲線`,`线性回归曲线`,`Linear Regression Curve`),short:`LinReg`,cat:`trend`,overlay:!0,inputs:[B(`len`,V,100),sr(),or()],plots:[H(`lr`,z(`線性回歸曲線`,`线性回归曲线`,`Linear Regression Curve`),`line`,`#2962FF`)],calc(e,t){return{lr:M(tn(O(e,t.src),t.len,0),t.offset||0)}}},{id:`linreg_slope`,name:z(`線性回歸斜率`,`线性回归斜率`,`Linear Regression Slope`),short:`LRS`,cat:`trend`,overlay:!1,precision:4,inputs:[B(`len`,V,14),or()],plots:[H(`slope`,z(`斜率`,`斜率`,`Slope`),`line`,`#EF5350`)],hlines:[{id:`z`,name:z(`零線`,`零线`,`Zero`),value:0,color:W,style:`dashed`}],calc(e,t){let n=O(e,t.src);return{slope:fn(tn(n,t.len,0),tn(n,t.len,1))}}},{id:`pivots_hl`,name:z(`轉折點高低`,`转折点高低`,`Pivot Points High Low`),short:`Pivots HL`,cat:`other`,overlay:!0,inputs:[B(`left`,z(`左側 K 線數`,`左侧 K 线数`,`Pivot Length Left`),10),B(`right`,z(`右側 K 線數`,`右侧 K 线数`,`Pivot Length Right`),10)],plots:[H(`hi`,z(`轉折高點`,`转折高点`,`Pivot High`),`circles`,yr,3),H(`lo`,z(`轉折低點`,`转折低点`,`Pivot Low`),`circles`,vr,3)],calc(e,t){let n=e.length,r=t.right,i=rn(jt(e),t.left,r),a=an(Mt(e),t.left,r),o=rr(n),s=rr(n);for(let e=0;e<n;e++)i[e]===i[e]&&e-r>=0&&(o[e-r]=i[e]),a[e]===a[e]&&e-r>=0&&(s[e-r]=a[e]);return{hi:o,lo:s}}},{id:`pivot_std`,name:z(`標準樞軸點`,`标准枢轴点`,`Pivot Points Standard`),short:`Pivots`,cat:`other`,overlay:!0,daily:!0,inputs:[cr(`type`,z(`類型`,`类型`,`Type`),`Traditional`,[[`Traditional`,z(`傳統`,`传统`,`Traditional`)],[`Fibonacci`,z(`斐波那契`,`斐波那契`,`Fibonacci`)],[`Woodie`,z(`Woodie`,`Woodie`,`Woodie`)],[`Classic`,z(`經典`,`经典`,`Classic`)],[`DM`,z(`DM`,`DM`,`DM`)],[`Camarilla`,z(`Camarilla`,`Camarilla`,`Camarilla`)]]),cr(`tf`,z(`樞軸時間框架`,`枢轴时间框架`,`Pivots Timeframe`),`Auto`,[[`Auto`,z(`自動`,`自动`,`Auto`)],[`D`,z(`日`,`日`,`Daily`)],[`W`,z(`週`,`周`,`Weekly`)],[`M`,z(`月`,`月`,`Monthly`)],[`Y`,z(`年`,`年`,`Yearly`)]])],plots:[H(`p`,z(`P`,`P`,`P`),`line`,`#FB8C00`),H(`r1`,z(`R1`,`R1`,`R1`),`line`,yr),H(`r2`,z(`R2`,`R2`,`R2`),`line`,yr),H(`r3`,z(`R3`,`R3`,`R3`),`line`,yr),H(`r4`,z(`R4`,`R4`,`R4`),`line`,yr),H(`r5`,z(`R5`,`R5`,`R5`),`line`,yr),H(`s1`,z(`S1`,`S1`,`S1`),`line`,vr),H(`s2`,z(`S2`,`S2`,`S2`),`line`,vr),H(`s3`,z(`S3`,`S3`,`S3`),`line`,vr),H(`s4`,z(`S4`,`S4`,`S4`),`line`,vr),H(`s5`,z(`S5`,`S5`,`S5`),`line`,vr)],calc(e,t){let n=e.length,r=[`p`,`r1`,`r2`,`r3`,`r4`,`r5`,`s1`,`s2`,`s3`,`s4`,`s5`],i={};for(let e of r)i[e]=rr(n);if(!n)return i;let a=t.tf;if(a===`Auto`||!a){let t=pr(e);a=t<864e5?t<=9e5?`D`:`W`:t<6048e5?`M`:`Y`}let o=t.type||`Traditional`,s=(e,t)=>{let{h:n,l:r,c:i}=e,a=n-r,s=NaN,c=(n+r+i)/3,l={p:s,r1:s,r2:s,r3:s,r4:s,r5:s,s1:s,s2:s,s3:s,s4:s,s5:s};switch(o){case`Fibonacci`:l.p=c,l.r1=c+.382*a,l.r2=c+.618*a,l.r3=c+a,l.s1=c-.382*a,l.s2=c-.618*a,l.s3=c-a;break;case`Woodie`:c=(n+r+t*2)/4,l.p=c,l.r1=c*2-r,l.r2=c+a,l.r3=n+2*(c-r),l.r4=l.r3+a,l.s1=c*2-n,l.s2=c-a,l.s3=r-2*(n-c),l.s4=l.s3-a;break;case`Classic`:l.p=c,l.r1=c*2-r,l.r2=c+a,l.r3=c+a*2,l.r4=c+a*3,l.s1=c*2-n,l.s2=c-a,l.s3=c-a*2,l.s4=c-a*3;break;case`DM`:{let t=e.c<e.o?n+2*r+i:e.c>e.o?2*n+r+i:n+r+2*i;l.p=t/4,l.r1=t/2-r,l.s1=t/2-n;break}case`Camarilla`:{let e=1.1*a;l.p=c,l.r1=i+e/12,l.r2=i+e/6,l.r3=i+e/4,l.r4=i+e/2,l.r5=n/r*i,l.s1=i-e/12,l.s2=i-e/6,l.s3=i-e/4,l.s4=i-e/2,l.s5=i-(l.r5-i);break}default:l.p=c,l.r1=c*2-r,l.r2=c+a,l.r3=c*2+(n-2*r),l.r4=c*3+(n-3*r),l.r5=c*4+(n-4*r),l.s1=c*2-n,l.s2=c-a,l.s3=c*2-(2*n-r),l.s4=c*3-(3*n-r),l.s5=c*4-(4*n-r)}return l},c=NaN,l=null,u=null,d=null,f=Array(n).fill(void 0),p=tr(e,e=>hr(e,a),pr(e),$n().daily),m=0;for(let t=0;t<n;t++){let n=e[t],o=hr(n.time,a);if(o===c?u&&(u.h=Math.max(u.h,n.high),u.l=Math.min(u.l,n.low),u.c=n.close):(c=o,l=u,u={o:n.open,h:n.high,l:n.low,c:n.close},m++,m===1?(l=p.prev,p.fix&&(u.o=p.fix.o,p.fix.h>u.h&&(u.h=p.fix.h),p.fix.l<u.l&&(u.l=p.fix.l))):m===2&&!p.ok0&&(l=null),d=l?s(l,u.o):null,t>0&&(f[t-1]=`rgba(0,0,0,0)`)),d)for(let e of r)i[e][t]=d[e]}let h={};for(let e of r)h[e]={v:i[e],c:f};return h}},{id:`wk52`,name:z(`52 週高低`,`52 周高低`,`52 Week High/Low`),short:`52W H/L`,cat:`other`,overlay:!0,inputs:[B(`weeks`,z(`週數`,`周数`,`Weeks`),52)],plots:[H(`hi`,z(`52 週最高`,`52 周最高`,`52 Week High`),`line`,vr),H(`lo`,z(`52 週最低`,`52 周最低`,`52 Week Low`),`line`,yr)],calc(e,t){let n=e.length,r=(t.weeks||52)*7*864e5,i=rr(n),a=rr(n),o=0;for(let t=0;t<n;t++){for(;e[o].time<=e[t].time-r;)o++;let n=-1/0,s=1/0;for(let r=o;r<=t;r++)e[r].high>n&&(n=e[r].high),e[r].low<s&&(s=e[r].low);i[t]=n,a[t]=s}return{hi:i,lo:a}}},{id:`zigzag`,name:z(`之字轉向`,`之字转向`,`Zig Zag`),short:`ZigZag`,cat:`other`,overlay:!0,inputs:[ir(`dev`,z(`偏差 (%)`,`偏差 (%)`,`Deviation (%)`),5,1e-5,.1),B(`depth`,z(`深度`,`深度`,`Depth`),10,2),ar(`ext`,z(`延伸到最後一根`,`延伸到最后一根`,`Extend to Last Bar`),!0)],plots:[H(`zz`,z(`之字轉向`,`之字转向`,`Zig Zag`),`line`,U,2)],calc(e,t){let n=e.length,r=rr(n);if(n<2)return{zz:r};let i=Math.max(2,Math.floor(t.depth/2)),a=[],o=(e,n,r)=>{let i=a[a.length-1];if(!i){a.push({i:e,p:n,hi:r});return}if(i.hi===r){(r?n>i.p:n<i.p)&&(i.i=e,i.p=n);return}let o=100*(n-i.p)/Math.abs(i.p);(!i.hi&&o>=t.dev||i.hi&&o<=-t.dev)&&a.push({i:e,p:n,hi:r})};for(let t=2*i;t<n;t++){let n=t-i;for(let r of[!0,!1]){let a=r?e[n].high:e[n].low,s=!0;for(let i=n+1;i<=t&&s;i++){let t=r?e[i].high:e[i].low;(r?t>a:t<a)&&(s=!1)}for(let t=n-i;t<n&&s;t++){let n=r?e[t].high:e[t].low;(r?n>=a:n<=a)&&(s=!1)}s&&o(n,a,r)}}let s=a[a.length-1];t.ext!==!1&&s&&s.i<n-1&&a.push({i:n-1,p:e[n-1].close,hi:!s.hi});for(let e=0;e+1<a.length;e++){let t=a[e],n=a[e+1];for(let e=t.i;e<=n.i;e++)r[e]=n.i===t.i?n.p:t.p+(n.p-t.p)*(e-t.i)/(n.i-t.i)}return{zz:r}}},{id:`fractal`,name:z(`威廉碎形`,`威廉分形`,`Williams Fractal`),short:`Fractals`,cat:`other`,overlay:!0,inputs:[B(`n`,z(`週期`,`周期`,`Periods`),2)],plots:[H(`up`,z(`向上碎形`,`向上分形`,`Up Fractal`),`circles`,vr,3),H(`dn`,z(`向下碎形`,`向下分形`,`Down Fractal`),`circles`,yr,3)],calc(e,t){let n=t.n,r=e.length,i=rr(r),a=rr(r),o=t=>e[t].high,s=t=>e[t].low;for(let e=n;e+n<r;e++){let t=!0,r=!0;for(let i=1;i<=n;i++)o(e+i)<o(e)||(t=!1),s(e+i)>s(e)||(r=!1);let c=t=>{for(let n=1;n<=t;n++)if(e-n<0||!(o(e-n)<=o(e)))return!1;for(let r=1;r<=n;r++){let n=e-r-t;if(n<0||!(o(n)<o(e)))return!1}return!0},l=t=>{for(let n=1;n<=t;n++)if(e-n<0||!(s(e-n)>=s(e)))return!1;for(let r=1;r<=n;r++){let n=e-r-t;if(n<0||!(s(n)>s(e)))return!1}return!0};t&&(c(0)||c(1)||c(2)||c(3)||c(4))&&(i[e]=o(e)),r&&(l(0)||l(1)||l(2)||l(3)||l(4))&&(a[e]=s(e))}return{up:i,dn:a}}},{id:`moon`,name:z(`月相`,`月相`,`Moon Phases`),short:`Moon`,cat:`other`,overlay:!0,inputs:[ar(`showNew`,z(`顯示新月`,`显示新月`,`Show New Moon`),!0),ar(`showFull`,z(`顯示滿月`,`显示满月`,`Show Full Moon`),!0)],plots:[H(`newm`,z(`新月`,`新月`,`New Moon`),`circles`,`#B2B5BE`,4),H(`full`,z(`滿月`,`满月`,`Full Moon`),`circles`,`#FFEB3B`,4)],calc(e,t){let n=e.length,r=rr(n),i=rr(n);if(!n)return{newm:r,full:i};let a=Math.PI/180,o=e=>Math.sin(e*a),s=(e,t)=>{let n=e/1236.85,r=2451550.09766+29.530588861*e+15437e-8*n*n-15e-8*n**3+73e-11*n**4,i=1-.002516*n-74e-7*n*n,a=2.5534+29.1053567*e-14e-7*n*n,s=201.5643+385.81693528*e+.0107582*n*n,c=160.7108+390.67050284*e-.0016118*n*n,l=124.7746-1.56375588*e+.0020672*n*n,u=t?-.40614*o(s)+.17302*i*o(a)+.01614*o(2*s)+.01043*o(2*c)+.00734*i*o(s-a)-.00515*i*o(s+a)+.00209*i*i*o(2*a):-.4072*o(s)+.17241*i*o(a)+.01608*o(2*s)+.01039*o(2*c)+.00739*i*o(s-a)-.00514*i*o(s+a)+.00208*i*i*o(2*a),d=-.00111*o(s-2*c)-57e-5*o(s+2*c)+56e-5*i*o(2*s+a)-42e-5*o(3*s)+42e-5*i*o(a+2*c)+38e-5*i*o(a-2*c)-24e-5*i*o(2*s-a)-17e-5*o(l)-7e-5*o(s+2*a)+4e-5*o(2*s-2*c)+4e-5*o(3*a)+3e-5*o(s+a-2*c)+3e-5*o(2*s+2*c)-3e-5*o(s+a+2*c)+3e-5*o(s-a+2*c)-2e-5*o(s-a-2*c)-2e-5*o(3*s+a)+2e-5*o(4*s);return r+=u+d,(r-2440587.5)*864e5-69e3},c=pr(e),l=e[0].time,u=e[n-1].time+c,d=Math.floor((l/864e5+2440587.5-2451550.09766)/29.530588861)-1,f=Math.ceil((u/864e5+2440587.5-2451550.09766)/29.530588861)+1,p=t=>{if(t<l||t>=u)return-1;let r=0,i=n-1;for(;r<i;){let n=r+i+1>>1;e[n].time<=t?r=n:i=n-1}return t<e[r].time+c?r:-1};for(let n=d;n<=f;n++){if(t.showNew){let t=p(s(n,!1));t>=0&&(r[t]=e[t].low)}if(t.showFull){let t=p(s(n+.5,!0));t>=0&&(i[t]=e[t].high)}}return{newm:r,full:i}}}],Sr=e=>{try{return e.priceToCoordinate(1)!==null}catch{return!1}};function Cr(e,t){try{return(e.panes?.()[0]?.getSeries?.())?.find(e=>e!==t&&Sr(e))||null}catch{return null}}function wr(e){try{let t=e.getPane?.();if(!t)return null;let n=e.options().priceScaleId;return t.getSeries().find(t=>t!==e&&Sr(t)&&t.options().priceScaleId===n)||null}catch{return null}}var Tr=new WeakMap,Er=10;function Dr(e,t,n){let r=``,i=()=>{let i;try{i=t.panes()[0]?.getHTMLElement()?.getBoundingClientRect()}catch{}if(!i)return;let a=[];for(let t of Array.from(e.children)){let e=t.children.length?Array.from(t.children):[t],n=-1/0,r=1/0,o=-1/0;for(let t of e){let e=t.getBoundingClientRect();e.width&&e.height&&(n=Math.max(n,e.right),r=Math.min(r,e.top),o=Math.max(o,e.bottom))}n>-1/0&&a.push({r:Math.ceil((n-i.left+Er)/8)*8,t:Math.floor(r-i.top)-2,b:Math.ceil(o-i.top)+2})}let o=Tr.get(t);o&&o.length===a.length&&a.forEach((e,t)=>{let n=o[t];n.t===e.t&&n.b===e.b&&e.r<n.r&&n.r-e.r<=48&&(e.r=n.r)}),Tr.set(t,a);let s=a.map(e=>`${e.r},${e.t},${e.b}`).join(`;`);s!==r&&(r=s,n?.())},a=new ResizeObserver(i);a.observe(e);let o=0,s=new MutationObserver(()=>{o||=window.setTimeout(()=>{o=0,i()},250)});return s.observe(e,{childList:!0,subtree:!0,characterData:!0}),i(),()=>{a.disconnect(),s.disconnect(),clearTimeout(o),Tr.delete(t)}}function Or(e,t,n,r,i,a,o){let s=Tr.get(e);if(!s)return n<64?[t,Math.min(a-7,Math.max(i,64)+9)]:[t,n];let c=(e,t)=>t<9||s.some(n=>e<n.r&&t-8<n.b&&t+6>n.t);if(!c(t,n))return[t,n];let l=Math.max(i,0)+9,u=[];l+6<=a&&u.push([t,l]);let d=Math.max(0,...s.filter(e=>t<e.r).map(e=>e.b))+9;d>=i&&d+6<=a&&u.push([t,d]);let f=Math.max(0,...s.map(e=>e.r))+4;f+r<=o-2&&(u.push([f,n]),l+6<=a&&u.push([f,l]));for(let e of u)if(!c(e[0],e[1]))return e;return null}var kr=e({LvPrim:()=>Ur,SESSION_INDICATORS:()=>ri,T:()=>G,barMs:()=>Lr,carrier:()=>K,findSessions:()=>Qr,iBool:()=>Mr,iFloat:()=>jr,iInt:()=>Ar,iSel:()=>Nr,localToUtc:()=>Kr,lowerBound:()=>Rr,parseSess:()=>Jr,periodKey:()=>zr,periods:()=>Br,rgba:()=>Pr,tzOffMin:()=>Gr,winterShiftMin:()=>Zr}),G=(e,t,n)=>[e,t,n],Ar=(e,t,n,r,i)=>({id:e,name:t,type:`int`,def:n,min:r,max:i,step:1}),jr=(e,t,n,r,i,a)=>({id:e,name:t,type:`float`,def:n,min:r,max:i,step:a}),Mr=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),Nr=(e,t,n,r)=>({id:e,name:t,type:`select`,def:n,options:r}),K=(e,t,n,r=1,i=!1)=>({id:e,name:t,type:`line`,color:n,width:r,carrier:!0,hidden:i}),Pr=(e,t)=>{let n=/^#?([0-9a-f]{6})$/i.exec(e||``);if(!n)return e;let r=parseInt(n[1],16);return`rgba(${r>>16&255},${r>>8&255},${r&255},${t})`},Fr=36e5,Ir=24*Fr;function Lr(e){let t=[];for(let n=Math.max(1,e.length-60);n<e.length;n++)t.push(e[n].time-e[n-1].time);return t.length?(t.sort((e,t)=>e-t),t[Math.floor(t.length/2)]):Ir}function Rr(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;e[i].time<t?n=i+1:r=i}return n}function zr(e,t){let n=Math.floor(e/Ir);if(t===`W`)return Math.floor((n+3)/7);if(t===`M`){let t=new Date(e);return t.getUTCFullYear()*12+t.getUTCMonth()}return n}function Br(e,t){let n=[],r=NaN;for(let i=0;i<e.length;i++){let a=e[i],o=zr(a.time,t);if(o!==r)r=o,n.push({i1:i,i2:i,o:a.open,h:a.high,l:a.low,c:a.close});else{let e=n[n.length-1];e.i2=i,a.high>e.h&&(e.h=a.high),a.low<e.l&&(e.l=a.low),e.c=a.close}}return n}var Vr={D:Ir,W:7*Ir,M:28*Ir},Hr=`-apple-system, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif`,Ur=class{paint;z;series=null;chart=null;req=null;data=null;bars=[];timeOf=()=>0;hidden=!1;inp={};sty={};constructor(e,t=`normal`){this.paint=e,this.z=t}attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate}detached(){this.series=null,this.chart=null}update(e,t,n,r,i,a){this.data=e||null,this.bars=t,this.timeOf=n,this.hidden=r,this.inp={...Object.fromEntries(a.inputs.map(e=>[e.id,e.def])),...i?.inputs||{}};let o={};for(let e of a.plots){let t=i?.plots?.[e.id]||{};o[e.id]={color:t.color||e.color,width:t.width??e.width??1,visible:!r&&(t.visible??!e.hidden)}}this.sty=o,this.req?.()}paneViews(){return[{zOrder:()=>this.z,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>{let n=this.series,r=this.chart,i=this.bars.length;if(!n||!r||this.hidden||!this.data||!i)return;let o=n;{let e=Cr(r,n);e&&(o=e)}let s=r.timeScale(),c=s.getVisibleLogicalRange();if(!c)return;let l=Math.max(0,Math.floor(c.from)-1),u=Math.min(i-1,Math.ceil(c.to)+1),d=a(),f=d===`zh-CN`?1:d===`en`?2:0,p=e=>e[f]||e[0],m=t.width,h=t.height,g=new Map,_=e=>{let t=g.get(e);return t===void 0&&(t=s.timeToCoordinate(this.timeOf(Math.max(0,Math.min(i-1,e)))),g.set(e,t)),t},v=e=>o.priceToCoordinate(e),y=Math.max(.5,(s.options().barSpacing||6)/2),b=[],x=(t,n,r,i)=>{let a=e.measureText(t).width,o=r;for(let e=0;e<6&&b.some(([e,t,r,i])=>n<e+r&&n+a>e&&Math.abs(o-t)<i);e++)o=r+(e%2==0?-1:1)*12*(Math.floor(e/2)+1);b.push([n,o,a,12]),e.fillStyle=i,e.textAlign=`left`,e.fillText(t,n,o)};e.save(),e.font=`600 11px ${Hr}`,e.textBaseline=`middle`;let S={c:e,W:m,H:h,bw:y,n:i,a:l,b:u,X:_,Y:v,tx:p,sty:this.sty,inp:this.inp,bars:this.bars,seen:(e,t)=>(t<0?i-1:t)>=l&&e<=u,seg:(t,n,r,a,o={})=>{if(!a.visible||r!==r)return;let s=n<0?i-1:n;if(s<l||t>u)return;let c=_(t),d=_(s),f=v(r);if(c==null||d==null||f==null)return;let p=c-y,h=n<0?m:d+y;if(h<0||p>m)return;let g=Math.round(f)+(a.width%2?.5:0);if(e.strokeStyle=o.alpha==null?a.color:Pr(a.color,o.alpha),e.lineWidth=a.width,e.setLineDash(o.dash||[]),e.beginPath(),e.moveTo(p,g),e.lineTo(h,g),e.stroke(),e.setLineDash([]),o.label){let t=e.measureText(o.label).width;h+3+t<=m?x(o.label,h+3,f,a.color):x(o.label,Math.max(p,m-t-6),f-8,a.color)}},rect:(t,n,i,a,o,s={})=>{if(n<l||t>u)return;let c=_(t),d=_(n),f=v(i),p=v(a);if(c==null||d==null||f==null||p==null)return;let h=c-y,g=d+y;if(g<0||h>m)return;let b=Math.min(f,p),x=Math.max(1,Math.abs(p-f));if(s.fill&&(e.fillStyle=Pr(o,s.fill),e.fillRect(h,b,g-h,x)),s.stroke&&(e.strokeStyle=Pr(o,s.stroke),e.lineWidth=1,e.setLineDash(s.dash?[4,3]:[]),e.strokeRect(Math.round(h)+.5,Math.round(b)+.5,Math.round(g-h),Math.round(x)),e.setLineDash([])),s.label){let t=e.measureText(s.label).width,n=h>=0?h+2:Math.max(2,Math.min(m,g)-t-4),i=Or(r,n,b-8,t,b,b+x,Math.min(m,g));i&&(e.fillStyle=o,e.textAlign=`left`,e.fillText(s.label,i[0],i[1]))}},tag:(t,n,r,i,a)=>{if(t<l||t>u)return;let o=_(t),s=v(n);if(o==null||s==null)return;let c=e.measureText(r).width+10,d=a?s-7-16:s+7;e.fillStyle=i,e.beginPath(),a?(e.moveTo(o-4,d+16),e.lineTo(o,d+16+5),e.lineTo(o+4,d+16)):(e.moveTo(o-4,d),e.lineTo(o,d-5),e.lineTo(o+4,d)),e.fill(),e.beginPath(),e.roundRect?e.roundRect(o-c/2,d,c,16,3):e.rect(o-c/2,d,c,16),e.fill(),e.fillStyle=`#fff`,e.textAlign=`center`,e.fillText(r,o,d+8+.5)},poly:(t,n)=>{if(!n?.visible||!t)return;e.strokeStyle=n.color,e.lineWidth=n.width,e.lineJoin=`round`,e.setLineDash([]),e.beginPath();let r=!1;for(let n=Math.max(0,l-1);n<=Math.min(i-1,u+1);n++){let i=t[n],a=i===i?_(n):null,o=a==null?null:v(i);a==null||o==null?r=!1:r?e.lineTo(a,o):(e.moveTo(a,o),r=!0)}e.stroke()}};try{this.paint(S,this.data)}catch(e){console.error(`lv draw`,e)}e.restore()})})}]}},Wr=(e,t,n)=>{if(n>0){let r=new Date(Date.UTC(e,t,1)).getUTCDay();return Date.UTC(e,t,1+(7-r)%7+(n-1)*7)}let r=new Date(Date.UTC(e,t+1,0));return Date.UTC(e,t,r.getUTCDate()-r.getUTCDay())};function Gr(e,t){if(e===`0`)return 0;if(e===`ny`){let e=new Date(t).getUTCFullYear(),n=Wr(e,2,2)+7*Fr,r=Wr(e,10,1)+6*Fr;return t>=n&&t<r?-240:-300}if(e===`ldn`){let e=new Date(t).getUTCFullYear(),n=Wr(e,2,-1)+Fr,r=Wr(e,9,-1)+Fr;return t>=n&&t<r?60:0}return 480}function Kr(e,t,n){let r=t*Ir+n*6e4,i=r-Gr(e,r)*6e4;return i=r-Gr(e,i)*6e4,i}var qr=(e,t)=>Math.floor((t+Gr(e,t)*6e4)/Ir);function Jr(e){let t=/(\d{1,2}):?(\d{2})\s*[-~～－]\s*(\d{1,2}):?(\d{2})/.exec(String(e||``));if(!t)return null;let n=t[1]*60+ +t[2],r=t[3]*60+ +t[4];return n>1440||r>1440||n===r?null:[n%1440,r%1440]}var Yr=[{id:`asia`,name:G(`亞盤`,`亚盘`,`Asia`),def:`08:00-16:00`,color:`#2962FF`},{id:`eu`,name:G(`歐盤`,`欧盘`,`London`),def:`15:00-23:00`,color:`#FF9800`},{id:`us`,name:G(`美盤`,`美盘`,`New York`),def:`21:30-04:00`,color:`#089981`}],Xr={eu:`ldn`,us:`ny`};function Zr(e,t,n,r){let i=Xr[e];return!r||!i||t!==`8`&&t!==`0`?0:Gr(i,n)===(i===`ny`?-300:0)?60:0}function Qr(e,t){let n=e.length,r=[];if(n<2)return r;let i=Lr(e);if(i>4*Fr)return r;let a=String(t.tz??`8`),o=Math.max(1,Math.min(60,Math.round(+t.days)||10)),s=e[n-1].time,c=qr(a,s);return Yr.forEach((l,u)=>{if(t[l.id+`On`]===!1)return;let d=Jr(t[l.id]??l.def);if(!d)return;let[f,p]=d,m=[];for(let r=c-o;r<=c;r++){let o=Kr(a,r,f),c=Kr(a,p>f?r:r+1,p),d=String(t[l.id]??l.def).replace(/\s/g,``)===l.def?Zr(l.id,a,o,t.dst!==!1)*6e4:0;if(o+=d,c+=d,o>s)continue;let h=Rr(e,o-i+1),g=Rr(e,c)-1;if(h>=n||g<h)continue;let _=-1/0,v=1/0;for(let t=h;t<=g;t++)e[t].high>_&&(_=e[t].high),e[t].low<v&&(v=e[t].low);m.push({k:u,i1:h,i2:g,hi:_,lo:v,s:o,e:c,live:c>s+i,next:n-1})}let h=m.slice(-o);for(let e=0;e+1<h.length;e++)h[e].next=Math.max(h[e].i2,h[e+1].i1-1);r.push(...h)}),r}var $r=[{v:`8`,n:G(`UTC+8（台北）`,`UTC+8（北京）`,`UTC+8 (Taipei)`)},{v:`0`,n:G(`UTC`,`UTC`,`UTC`)},{v:`ny`,n:G(`紐約（含夏令）`,`纽约（含夏令）`,`New York (DST)`)},{v:`ldn`,n:G(`倫敦（含夏令）`,`伦敦（含夏令）`,`London (DST)`)}],ei=[{v:`D`,n:G(`日`,`日`,`Daily`)},{v:`W`,n:G(`週`,`周`,`Weekly`)},{v:`M`,n:G(`月`,`月`,`Monthly`)}],ti={D:[G(`昨高`,`昨高`,`PDH`),G(`昨低`,`昨低`,`PDL`),G(`昨收`,`昨收`,`PDC`)],W:[G(`上週高`,`上周高`,`PWH`),G(`上週低`,`上周低`,`PWL`),G(`上週收`,`上周收`,`PWC`)],M:[G(`上月高`,`上月高`,`PMH`),G(`上月低`,`上月低`,`PML`),G(`上月收`,`上月收`,`PMC`)]},ni=[{id:`d`,kind:`D`,name:G(`日開盤`,`日开盘`,`Daily open`),lbl:G(`日開`,`日开`,`D Open`),color:`#2962FF`,def:!0},{id:`w`,kind:`W`,name:G(`週開盤`,`周开盘`,`Weekly open`),lbl:G(`週開`,`周开`,`W Open`),color:`#9C27B0`,def:!0},{id:`m`,kind:`M`,name:G(`月開盤`,`月开盘`,`Monthly open`),lbl:G(`月開`,`月开`,`M Open`),color:`#FF6D00`,def:!1}],ri=[{id:`sessions`,name:G(`交易時段`,`交易时段`,`Trading Sessions`),short:`Sessions`,cat:`other`,overlay:!0,kw:`session sessions 時段 时段 亞盤 歐盤 美盤 亚盘 欧盘 美盘 asia london new york ny killzone 交易時間 開盤時間 盤別`,inputs:[Nr(`tz`,G(`時間用哪個時區`,`时间用哪个时区`,`Timezone of the times`),`8`,$r),...Yr.flatMap(e=>[Mr(e.id+`On`,G(`顯示${e.name[0]}`,`显示${e.name[1]}`,`Show ${e.name[2]}`),!0),{id:e.id,name:G(`${e.name[0]}時間`,`${e.name[1]}时间`,`${e.name[2]} time`),type:`text`,def:e.def,noLegend:!0,showIf:e.id+`On`}]),Mr(`dst`,G(`冬令時間歐盤、美盤自動晚一小時（預設時間才調）`,`冬令时间欧盘、美盘自动晚一小时（默认时间才调）`,`Shift London / New York 1h later in winter (default times only)`),!0),Mr(`label`,G(`顯示時段名稱`,`显示时段名称`,`Show session names`),!0),Mr(`hl`,G(`高低點橫線延伸到下一次同時段`,`高低点横线延伸到下一次同时段`,`Extend high/low lines to next session`),!1),Ar(`days`,G(`最多畫幾天`,`最多画几天`,`Max days drawn`),10,1,60)],plots:Yr.map(e=>K(e.id+`C`,e.name,e.color)),calc:(e,t)=>({__pine:Qr(e,t)}),prim:()=>new Ur((e,t)=>{let n=e.inp.label!==!1,r=e.inp.hl===!0;for(let i of t){let t=Yr[i.k],a=e.sty[t.id+`C`];if(a?.visible&&e.seen(i.i1,r?i.next:i.i2)&&(e.rect(i.i1,i.i2,i.hi,i.lo,a.color,{fill:.08,stroke:.45,label:n?e.tx(t.name):void 0}),r&&i.next>i.i2)){let t={...a,width:1};e.seg(i.i2+1,i.next,i.hi,t,{dash:[4,3],alpha:.8}),e.seg(i.i2+1,i.next,i.lo,t,{dash:[4,3],alpha:.8})}}},`bottom`)},{id:`prev_hl`,name:G(`前高前低`,`前高前低`,`Previous High/Low`),short:`PrevHL`,cat:`other`,overlay:!0,daily:!0,kw:`previous high low pdh pdl pwh pwl pmh pml 昨高 昨低 前日高低 上週高低 上周高低 上月高低 前高 前低 關鍵價位 关键价位 key levels`,inputs:[Nr(`per`,G(`週期`,`周期`,`Period`),`D`,ei),Mr(`close`,G(`顯示前收`,`显示前收`,`Show previous close`),!1),Ar(`count`,G(`畫最近幾段`,`画最近几段`,`Periods drawn`),5,1,100)],plots:[K(`hi`,G(`前高`,`前高`,`Previous high`),`#089981`),K(`lo`,G(`前低`,`前低`,`Previous low`),`#F23645`),K(`cl`,G(`前收`,`前收`,`Previous close`),`#787B86`)],calc:(e,t)=>{let n=Vr[t.per]?String(t.per):`D`;if(e.length<2||Lr(e)>=Vr[n])return{__pine:null};let r=Br(e,n),i=Math.max(1,Math.min(100,Math.round(+t.count)||5)),a=tr(e,e=>zr(e,n),Lr(e),$n().daily);if(a.fix&&r.length){let e=r[0];e.o=a.fix.o,a.fix.h>e.h&&(e.h=a.fix.h),a.fix.l<e.l&&(e.l=a.fix.l)}let o=[];for(let e=Math.max(0,r.length-i);e<r.length;e++){let t=e>0?e>1||a.ok0?r[e-1]:null:a.prev;t&&o.push({i1:r[e].i1,i2:r[e].i2,h:t.h,l:t.l,c:t.c,cur:e===r.length-1})}return{__pine:{per:n,segs:o}}},prim:()=>new Ur((e,t)=>{let n=ti[t.per]||ti.D,r=e.inp.close===!0;for(let i of t.segs){if(!e.seen(i.i1,i.i2))continue;let t=t=>({alpha:i.cur?void 0:.6,label:i.cur?e.tx(n[t]):void 0});e.seg(i.i1,i.i2,i.h,e.sty.hi,t(0)),e.seg(i.i1,i.i2,i.l,e.sty.lo,t(1)),r&&e.seg(i.i1,i.i2,i.c,e.sty.cl,{...t(2),dash:[2,3]})}})},{id:`open_lines`,name:G(`開盤線`,`开盘线`,`Period Opens`),short:`Opens`,cat:`other`,overlay:!0,daily:!0,kw:`open opens daily open weekly open monthly open 開盤價 开盘价 日開 週開 月開 日开 周开 月开 開盤線 key levels 關鍵價位`,inputs:[...ni.map(e=>Mr(e.id+`On`,G(`顯示${e.name[0]}`,`显示${e.name[1]}`,`Show ${e.name[2]}`),e.def)),Ar(`count`,G(`每種畫最近幾段`,`每种画最近几段`,`Periods drawn (each)`),5,1,100)],plots:ni.map(e=>K(e.id,e.name,e.color)),calc:(e,t)=>{if(e.length<2)return{__pine:null};let n=Lr(e),r=Math.max(1,Math.min(100,Math.round(+t.count)||5)),i=[];return ni.forEach((a,o)=>{if(!(t[a.id+`On`]??a.def)||n>=Vr[a.kind])return;let s=Br(e,a.kind),c=tr(e,e=>zr(e,a.kind),n,$n().daily);c.fix&&s.length&&(s[0].o=c.fix.o);for(let e=Math.max(0,s.length-r);e<s.length;e++)(e!==0||c.ok0)&&i.push({k:o,i1:s[e].i1,i2:s[e].i2,o:s[e].o,cur:e===s.length-1})}),{__pine:i}},prim:()=>new Ur((e,t)=>{for(let n of t){if(!e.seen(n.i1,n.i2))continue;let t=ni[n.k];e.seg(n.i1,n.i2,n.o,e.sty[t.id],{dash:[6,4],alpha:n.cur?void 0:.6,label:n.cur?e.tx(t.lbl):void 0})}})}],ii=e({COMMUNITY_INDICATORS:()=>bi,chandelier:()=>mi,squeeze:()=>hi,utBot:()=>pi,waveTrend:()=>gi}),ai=e=>Array(e).fill(NaN),oi=(e,t,n,r,i=1,a={})=>({id:e,name:t,type:n,color:r,width:i,...a}),si=(e,t,n)=>({id:e,name:t,type:`color`,def:n}),ci=`#089981`,li=`#F23645`,ui=G(`買`,`买`,`Buy`),di=G(`賣`,`卖`,`Sell`),fi=()=>new Ur((e,t)=>{if(e.poly(t.L,e.sty[t.kL]),e.poly(t.S,e.sty[t.kS]),e.inp.sig===!1)return;let n=e.sty.buy,r=e.sty.sell;for(let[i,a]of t.sig){if(i<e.a||i>e.b)continue;let t=a===1?n:r;t?.visible&&e.tag(i,a===1?e.bars[i].low:e.bars[i].high,e.tx(a===1?ui:di),t.color,a===-1)}},`top`);function pi(e,t,n,r){let i=e.length,a=Xt(e,n),o=e.map(e=>r?(e.open+e.high+e.low+e.close)/4:e.close),s=ai(i),c=Array(i).fill(0),l=[],u=NaN;for(let e=0;e<i;e++){if(a[e]!==a[e])continue;let n=t*a[e],r=o[e],i=u===u?u:0,d=e>0?o[e-1]:NaN,f;f=r>i&&d>i?Math.max(i,r-n):r<i&&d<i?Math.min(i,r+n):r>i?r-n:r+n,s[e]=f,c[e]=r>f?1:-1,u===u&&d===d&&(r>f&&d<=u?l.push([e,1]):r<f&&d>=u&&l.push([e,-1])),u=f}return{stop:s,side:c,sig:l,src:o}}function mi(e,t,n,r){let i=e.length,a=Xt(e,t),o=k(e),s=Gt(r?o:jt(e),t),c=Kt(r?o:Mt(e),t),l=ai(i),u=ai(i),d=Array(i).fill(1),f=[],p=NaN,m=NaN,h=1;for(let e=0;e<i;e++){let t=n*a[e],r=s[e]-t,i=c[e]+t,g=p===p?p:r,_=m===m?m:i,v=e>0?o[e-1]:NaN;v>g&&(r=Math.max(r,g)),v<_&&(i=Math.min(i,_));let y=h;o[e]>_?h=1:o[e]<g&&(h=-1),l[e]=r,u[e]=i,d[e]=h,r===r&&i===i&&p===p&&m===m&&h!==y&&f.push([e,h]),p=r,m=i}return{L:l,S:u,dir:d,sig:f}}function hi(e,t,n,r,i,a){let o=e.length,s=k(e),c=A(s,t),l=Ut(s,t).map(e=>e*n),u=A(s,r),d=A(a?Yt(e,!0):e.map(e=>e.high-e.low),r),f=Gt(jt(e),r),p=Kt(Mt(e),r),m=Array(o).fill(NaN),h=ai(o);for(let e=0;e<o;e++){let t=c[e]+l[e],n=c[e]-l[e],r=u[e]+d[e]*i,a=u[e]-d[e]*i;t===t&&r===r&&(m[e]=n>a&&t<r?1:n<a&&t>r?-1:0),h[e]=s[e]-((f[e]+p[e])/2+u[e])/2}return{val:tn(h,r,0),state:m}}function gi(e,t,n){let r=O(e,`hlc3`),i=j(r,t),a=j(r.map((e,t)=>Math.abs(e-i[t])),t),o=j(r.map((e,t)=>a[t]>0?(e-i[t])/(.015*a[t]):a[t]===0?0:NaN),n);return{wt1:o,wt2:A(o,4)}}function _i(e,t){let n=null,r=-1,i=NaN,a=NaN,o=``,s=null;return(c,l)=>{let u=c.length,d=c[u-1],f=t(l);return s&&n===c&&r===u&&d&&i===d.time&&a===d.close&&o===f?s:(n=c,r=u,i=d?d.time:NaN,a=d?d.close:NaN,o=f,s=e(c,l))}}var vi=_i((e,t)=>pi(e,+t.key||1,Math.max(1,Math.round(+t.atrLen)||10),t.ha===!0),e=>`${e.key}|${e.atrLen}|${e.ha}`),yi=_i((e,t)=>mi(e,Math.max(1,Math.round(+t.len)||22),+t.mult||3,t.useClose!==!1),e=>`${e.len}|${e.mult}|${e.useClose}`),bi=[{id:`sqzmom`,name:G(`擠壓動能`,`挤压动能`,`Squeeze Momentum`),short:`SQZMOM`,cat:`momentum`,overlay:!1,kw:`squeeze momentum sqz sqzmom ttm squeeze lazybear 擠壓 挤压 動能 动能 布林 肯特納 bollinger keltner`,inputs:[Ar(`len`,G(`布林長度`,`布林长度`,`BB Length`),20,1,500),jr(`mult`,G(`布林倍數`,`布林倍数`,`BB MultFactor`),1.5,.1,10,.1),Ar(`lenKC`,G(`肯特納長度`,`肯特纳长度`,`KC Length`),20,1,500),jr(`multKC`,G(`肯特納倍數`,`肯特纳倍数`,`KC MultFactor`),1.5,.1,10,.1),Mr(`useTR`,G(`肯特納用真實波幅`,`肯特纳用真实波幅`,`Use TrueRange (KC)`),!0),si(`cUp1`,G(`零上、變強`,`零上、变强`,`Above 0, rising`),`#00E676`),si(`cUp2`,G(`零上、變弱`,`零上、变弱`,`Above 0, falling`),`#089981`),si(`cDn1`,G(`零下、變強`,`零下、变强`,`Below 0, falling`),`#FF5252`),si(`cDn2`,G(`零下、變弱`,`零下、变弱`,`Below 0, rising`),`#B71C1C`),si(`cOn`,G(`擠壓中（點）`,`挤压中（点）`,`Squeeze on (dot)`),`#5C6BC0`),si(`cOff`,G(`擠壓放開（點）`,`挤压放开（点）`,`Squeeze off (dot)`),`#9598A1`),si(`cNo`,G(`沒有擠壓（點）`,`没有挤压（点）`,`No squeeze (dot)`),`#2196F3`)],plots:[oi(`val`,G(`動能`,`动能`,`Momentum`),`histogram`,`#089981`,4),oi(`sq`,G(`擠壓狀態`,`挤压状态`,`Squeeze`),`circles`,`#9598A1`,2)],calc:(e,t)=>{let{val:n,state:r}=hi(e,Math.max(1,Math.round(+t.len)||20),+t.mult||2,Math.max(1,Math.round(+t.lenKC)||20),+t.multKC||1.5,t.useTR!==!1),i=n.map((e,r)=>{if(e!==e)return;let i=r>0&&n[r-1]===n[r-1]?n[r-1]:0;return e>0?e>i?t.cUp1:t.cUp2:e<i?t.cDn1:t.cDn2}),a=r.map(e=>e===e?0:NaN),o=r.map(e=>e===1?t.cOn:e===-1?t.cOff:e===0?t.cNo:void 0);return{val:{v:n,c:i},sq:{v:a,c:o}}}},{id:`utbot`,name:G(`UT Bot 訊號`,`UT Bot 信号`,`UT Bot Alerts`),short:`UT Bot`,cat:`trend`,overlay:!0,kw:`ut bot utbot alerts atr trailing stop 移動停損 移动止损 追蹤停損 買賣訊號 买卖信号 buy sell signal`,inputs:[jr(`key`,G(`靈敏度（Key Value）`,`灵敏度（Key Value）`,`Key Value (sensitivity)`),1,.1,20,.1),Ar(`atrLen`,G(`ATR 長度`,`ATR 长度`,`ATR Period`),10,1,500),Mr(`ha`,G(`用平均 K（Heikin Ashi）收盤`,`用平均 K（Heikin Ashi）收盘`,`Heikin Ashi source`),!1),Mr(`sig`,G(`顯示買賣標籤`,`显示买卖标签`,`Show Buy/Sell labels`),!0)],plots:[K(`stopL`,G(`停損（多方）`,`止损（多方）`,`Trailing stop (long)`),ci,2),K(`stopS`,G(`停損（空方）`,`止损（空方）`,`Trailing stop (short)`),li,2),K(`buy`,G(`買標籤`,`买标签`,`Buy label`),ci),K(`sell`,G(`賣標籤`,`卖标签`,`Sell label`),li)],calc:(e,t)=>{let n=vi(e,t),r=e.length,i=ai(r),a=ai(r);for(let e=0;e<r;e++)n.side[e]===1?i[e]=n.stop[e]:n.side[e]===-1&&(a[e]=n.stop[e]);return{stopL:i,stopS:a,__pine:{sig:n.sig,L:i,S:a,kL:`stopL`,kS:`stopS`}}},prim:fi},En({id:`wavetrend`,name:G(`WaveTrend 波浪趨勢`,`WaveTrend 波浪趋势`,`WaveTrend`),short:`WT`,cat:`momentum`,overlay:!1,kw:`wavetrend wave trend wt lazybear market cipher 波浪趨勢 波浪趋势 超買 超賣 超买 超卖 oscillator`,inputs:[Ar(`n1`,G(`通道長度`,`通道长度`,`Channel Length`),10,1,500),Ar(`n2`,G(`平均長度`,`平均长度`,`Average Length`),21,1,500),Mr(`dots`,G(`顯示交叉點`,`显示交叉点`,`Show cross dots`),!0)],plots:[oi(`wt1`,G(`WT1`,`WT1`,`WT1`),`line`,`#26A69A`,2),oi(`wt2`,G(`WT2`,`WT2`,`WT2`),`line`,`#F23645`,1,{style:`dotted`}),oi(`diff`,G(`差值`,`差值`,`Difference`),`histogram`,`rgba(41,98,255,0.35)`),oi(`xUp`,G(`往上交叉`,`往上交叉`,`Cross up`),`circles`,ci,3),oi(`xDn`,G(`往下交叉`,`往下交叉`,`Cross down`),`circles`,li,3)],hlines:[{id:`ob1`,name:G(`超買 60`,`超买 60`,`Overbought 60`),value:60,color:`#F23645`,style:`solid`},{id:`ob2`,name:G(`超買 53`,`超买 53`,`Overbought 53`),value:53,color:`#F23645`,style:`dotted`},{id:`zero`,name:G(`零線`,`零线`,`Zero`),value:0,color:`#787B86`,style:`dashed`},{id:`os2`,name:G(`超賣 -53`,`超卖 -53`,`Oversold -53`),value:-53,color:`#089981`,style:`dotted`},{id:`os1`,name:G(`超賣 -60`,`超卖 -60`,`Oversold -60`),value:-60,color:`#089981`,style:`solid`}],calc:(e,t)=>{let{wt1:n,wt2:r}=gi(e,Math.max(1,Math.round(+t.n1)||10),Math.max(1,Math.round(+t.n2)||21)),i=e.length,a=ai(i),o=ai(i);if(t.dots!==!1)for(let e=1;e<i;e++){let t=n[e]-r[e],i=n[e-1]-r[e-1];t>0&&i<=0?a[e]=r[e]:t<0&&i>=0&&(o[e]=r[e])}return{wt1:n,wt2:r,diff:n.map((e,t)=>e-r[t]),xUp:a,xDn:o}}},`wt1`),{id:`chandelier`,name:G(`吊燈停損`,`吊灯止损`,`Chandelier Exit`),short:`CE`,cat:`trend`,overlay:!0,kw:`chandelier exit ce atr trailing stop 吊燈 吊灯 停損 止损 移動停損 移动止损 buy sell`,inputs:[Ar(`len`,G(`ATR 長度`,`ATR 长度`,`ATR Period`),22,1,500),jr(`mult`,G(`ATR 倍數`,`ATR 倍数`,`ATR Multiplier`),3,.1,20,.1),Mr(`useClose`,G(`用收盤價找最高最低`,`用收盘价找最高最低`,`Use close price for extremums`),!0),Mr(`sig`,G(`顯示買賣標籤`,`显示买卖标签`,`Show Buy/Sell labels`),!0)],plots:[K(`long`,G(`多方停損`,`多方止损`,`Long stop`),ci,2),K(`short`,G(`空方停損`,`空方止损`,`Short stop`),li,2),K(`buy`,G(`買標籤`,`买标签`,`Buy label`),ci),K(`sell`,G(`賣標籤`,`卖标签`,`Sell label`),li)],calc:(e,t)=>{let n=yi(e,t),r=e.length,i=ai(r),a=ai(r);for(let e=0;e<r;e++)n.dir[e]===1?i[e]=n.L[e]:a[e]=n.S[e];return{long:i,short:a,__pine:{sig:n.sig,L:i,S:a,kL:`long`,kS:`short`}}},prim:fi}],xi=`https://api.bitget.com`,Si=`https://fapi.binance.com`,Ci=`https://api.bybit.com`,wi=new Set;function Ti(e){return wi.add(e),()=>{wi.delete(e)}}var Ei=new Map;async function Di(e){try{let t=await fetch(e);return t.ok?await t.json():null}catch{return null}}var q={m5:3e5,m15:9e5,m30:18e5,h1:36e5,h2:72e5,h4:144e5,h6:216e5,h12:432e5,d1:864e5};function Oi(e,t){let n=t[0][1];for(let[r,i]of t)r<=e&&(n=i);return n}var ki=e=>Oi(e,[[q.m5,`5m`],[q.m15,`15m`],[q.m30,`30m`],[q.h1,`1h`],[q.h2,`2h`],[q.h4,`4h`],[q.h6,`6h`],[q.h12,`12h`],[q.d1,`1d`]]),Ai=e=>Oi(e,[[q.m5,`5min`],[q.m15,`15min`],[q.m30,`30min`],[q.h1,`1h`],[q.h4,`4h`],[q.d1,`1d`]]),ji=e=>Oi(e,[[q.m5,`5m`],[q.m15,`15m`],[q.m30,`30m`],[q.h1,`1h`],[q.h2,`2h`],[q.h4,`4h`],[q.h6,`6h`],[q.h12,`12h`],[q.d1,`1d`]]),Mi=e=>(e.sort((e,t)=>e[0]-t[0]),[e.map(e=>e[0]),e.map(e=>e[1])]);function Ni(e,t,n){if(n!==`auto`)return n;let r=Ue(t);return r===`okx`||r===`bitget`&&e===`oi`?`binance`:r}async function Pi(e,t,n,r){let i=[];if(t===`binance`)e===`oi`&&(i=(await Di(`${Si}/futures/data/openInterestHist?symbol=${n}&period=${ki(r)}&limit=500`)||[]).map(e=>[+e.timestamp,+e.sumOpenInterest])),e===`lsr`&&(i=(await Di(`${Si}/futures/data/globalLongShortAccountRatio?symbol=${n}&period=${ki(r)}&limit=500`)||[]).map(e=>[+e.timestamp,+e.longShortRatio])),e===`funding`&&(i=(await Di(`${Si}/fapi/v1/fundingRate?symbol=${n}&limit=1000`)||[]).map(e=>[+e.fundingTime,+e.fundingRate]));else if(t===`bybit`){if(e===`oi`){let e=``;for(let t=0;t<3;t++){let t=await Di(`${Ci}/v5/market/open-interest?category=linear&symbol=${n}&intervalTime=${Ai(r)}&limit=200${e?`&cursor=${encodeURIComponent(e)}`:``}`);if(i.push(...(t?.result?.list||[]).map(e=>[+e.timestamp,+e.openInterest])),e=t?.result?.nextPageCursor||``,!e)break}}e===`lsr`&&(i=((await Di(`${Ci}/v5/market/account-ratio?category=linear&symbol=${n}&period=${Ai(r)}&limit=500`))?.result?.list||[]).map(e=>[+e.timestamp,+e.sellRatio?+e.buyRatio/e.sellRatio:NaN])),e===`funding`&&(i=((await Di(`${Ci}/v5/market/funding/history?category=linear&symbol=${n}&limit=200`))?.result?.list||[]).map(e=>[+e.fundingRateTimestamp,+e.fundingRate]))}else if(t===`bitget`&&(e===`lsr`&&(i=((await Di(`${xi}/api/v2/mix/market/account-long-short?symbol=${n}&period=${ji(r)}`))?.data||[]).map(e=>[+e.ts,+e.longShortAccountRatio])),e===`funding`))for(let e=1;e<=3;e++){let t=(await Di(`${xi}/api/v2/mix/market/history-fund-rate?symbol=${n}&productType=USDT-FUTURES&pageSize=100&pageNo=${e}`))?.data||[];if(i.push(...t.map(e=>[+e.fundingTime,+e.fundingRate])),t.length<100)break}if(i=i.filter(e=>isFinite(e[0])&&isFinite(e[1])),!i.length)return null;let[a,o]=Mi(i);return{t:a,v:o,src:t}}function Fi(e,t,n,r=`auto`){let i=Ni(e,t,r),a=vt(t)||yt(t),o=`${a.base}${a.quote===`USDC`&&i!==`bitget`?`USDT`:a.quote}`,s=`${e}|${i}|${o}|${e===`funding`?0:n}`,c=Ei.get(s);if(!c||!c.busy&&Date.now()-c.at>3e5){let t={at:Date.now(),s:c?.s??null,busy:!0};Ei.set(s,t),Pi(e,i,o,n).then(e=>{t.s=e??t.s,t.busy=!1,t.at=Date.now(),wi.forEach(e=>e())}).catch(()=>{t.busy=!1})}return Ei.get(s)?.s??null}function Ii(e,t,n=1/0){let r=Array(t.length).fill(NaN);if(!e||!e.t.length)return r;let i=0;for(let a=0;a<t.length;a++){let o=t[a];for(;i+1<e.t.length&&e.t[i+1]<=o;)i++;e.t[i]<=o&&o-e.t[i]<=n&&(r[a]=e.v[i])}return r}var Li=e({DERIV_INDICATORS:()=>Hi}),Ri=(e,t,n)=>[e,t,n],zi={id:`src`,name:Ri(`資料來源`,`数据来源`,`Data source`),type:`select`,def:`auto`,options:[{v:`auto`,n:Ri(`自動（這個交易所，沒有就用幣安）`,`自动（这个交易所，没有就用币安）`,`Auto`)},{v:`binance`,n:Ri(`幣安`,`币安`,`Binance`)},{v:`bybit`,n:Ri(`Bybit`,`Bybit`,`Bybit`)},{v:`bitget`,n:Ri(`Bitget`,`Bitget`,`Bitget`)}]},Bi=(e,t,n,r,i=2)=>({id:e,name:t,type:n,color:r,width:i}),Vi=(e,t,n)=>{let r=$n(),i=Fi(e,r.symbol,r.ivMs,n);return{s:i,v:Ii(i,t.map(e=>e.time))}},Hi=[{id:`open_interest`,name:Ri(`未平倉量`,`未平仓量`,`Open Interest`),short:`OI`,cat:`volume`,overlay:!1,inputs:[zi],plots:[Bi(`oi`,Ri(`未平倉量`,`未平仓量`,`Open Interest`),`line`,`#2962FF`)],precision:2,calc(e,t){return{oi:Vi(`oi`,e,t.src).v}}},{id:`funding_rate`,name:Ri(`資金費率`,`资金费率`,`Funding Rate`),short:`Funding`,cat:`other`,overlay:!1,inputs:[zi],plots:[Bi(`fr`,Ri(`資金費率 %`,`资金费率 %`,`Funding rate %`),`columns`,`#089981`,1)],hlines:[{id:`zero`,name:Ri(`零軸`,`零轴`,`Zero`),value:0,color:`#787B86`,style:`dashed`}],precision:4,calc(e,t){let{v:n}=Vi(`funding`,e,t.src),r=n.map(e=>e*100);return{fr:{v:r,c:r.map(e=>e>=0?`#089981`:`#F23645`)}}}},{id:`long_short_ratio`,name:Ri(`多空比（帳戶數）`,`多空比（账户数）`,`Long/Short Ratio (accounts)`),short:`L/S`,cat:`other`,overlay:!1,inputs:[zi],plots:[Bi(`lsr`,Ri(`多空比`,`多空比`,`Long/Short`),`line`,`#FF9800`)],hlines:[{id:`one`,name:Ri(`1（多空一樣多）`,`1（多空一样多）`,`1`),value:1,color:`#787B86`,style:`dashed`}],precision:3,calc(e,t){return{lsr:Vi(`lsr`,e,t.src).v}}}],Ui=t(()=>({on:null,uid:null})),Wi=()=>Ui.getState().on===!0,Gi=`oxc.member`,Ki=6e5,qi=null,Ji=()=>{try{return!1}catch{return!1}};function Yi(e=!1){if(Ji())return Ui.setState({on:!0,uid:`dev`}),Promise.resolve();let t=v.getState().session?.user?.id||null;if(!t||!b())return Ui.setState({on:!1,uid:null}),Promise.resolve();if(!e)try{let e=JSON.parse(sessionStorage.getItem(Gi)||`null`);if(e&&e.u===t&&Date.now()-e.t<Ki)return Ui.setState({on:!!e.on,uid:t}),Promise.resolve()}catch{}return qi||(qi=y(`ox_member_me`).then(e=>{Ui.setState({on:e===!0,uid:t});try{sessionStorage.setItem(Gi,JSON.stringify({u:t,on:e===!0,t:Date.now()}))}catch{}}).catch(()=>{Ui.getState().uid!==t&&Ui.setState({on:!1,uid:t})}).finally(()=>{qi=null}),qi)}var Xi=!1;function Zi(){Xi||(Xi=!0,Yi())}var Qi=v.getState().session?.user?.id||null;v.subscribe(e=>{let t=e.session?.user?.id||null;t!==Qi&&(Qi=t,Xi?Yi():Ui.setState({on:null,uid:null}))});var $i=`oxc.team`,ea=216e5,ta=()=>v.getState().session?.user?.id||null,na=()=>{try{return!1}catch{return!1}},ra=()=>{try{return JSON.parse(localStorage.getItem($i)||`null`)}catch{return null}},ia=()=>{if(na())return!0;let e=ra(),t=ta();return!!(e&&t&&e.u===t&&e.on)},aa=t(()=>({on:ia()})),oa=()=>aa.getState().on,sa=``,ca=!1;async function la(){if(na()){aa.setState({on:!0});return}let e=ta();if(!e||!b()){sa=``,oa()&&aa.setState({on:!1});return}let t=ra();if(t&&t.u===e){if(t.on!==oa()&&aa.setState({on:t.on}),Date.now()-t.t<(t.on?ea:6e5))return}else oa()&&aa.setState({on:!1});if(!(ca||sa===e)){ca=!0,sa=e;try{let t=await y(`ox_can`,{need:`manage`})===!0;if(ta()!==e)return;aa.setState({on:t});try{localStorage.setItem($i,JSON.stringify({u:e,on:t,t:Date.now()}))}catch{}}catch{sa=``}finally{ca=!1}}}var ua=!1;function da(){ua=!0,la()}var fa=ta();v.subscribe(()=>{let e=ta();e!==fa&&(fa=e,ua||oa()?la():aa.setState({on:ia()}))});var J=(e,t,n)=>[e,t,n],Y=(e,t,n,r,i,a)=>({id:e,name:t,type:`int`,def:n,min:r,max:i,tooltip:a}),pa=(e,t,n,r,i,a,o)=>({id:e,name:t,type:`float`,def:n,min:r,max:i,step:a,tooltip:o}),ma=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),ha=(e,t,n,r)=>({id:e,name:t,type:`select`,def:n,options:r}),X=(e,t,n,r=!1)=>({id:e,name:t,type:`line`,color:n,width:1,carrier:!0,hidden:r}),ga=`#089981`,_a=`#F23645`,va=`#787b86`,ya=`#9598a1`,ba=e=>e,xa=()=>!!v.getState().session?.user?.id||!1,Sa=e=>e===`login`?xa():e===`team`?oa():Wi(),Ca=(e,t)=>e===`login`?J(`${t[0]}：登入 OX 帳號後就能用`,`${t[1]}：登录 OX 账号后就能用`,`${t[2]}: sign in to use`):J(`${t[0]}尚未開通｜到 LINE 官方開通`,`${t[1]}尚未开通｜到 LINE 官方开通`,`${t[2]} is not enabled yet`),wa=36e5,Ta=24*wa;function Ea(e){return e>0?e<=3e5?wa:e<=9e5?4*wa:e<=wa?Ta:e<=4*wa?7*Ta:0:0}function Da(e,t,n=1/0){let r=e===`auto`?Ea(t):e===`same`?0:{60:wa,240:4*wa,"1D":Ta,"1W":7*Ta}[e]||0;if(e===`auto`){let e=[7*Ta,Ta,4*wa,wa];for(;r>t&&n*t/r<40;){let t=e.indexOf(r);r=t>=0&&t+1<e.length?e[t+1]:0}}return r>t?r:0}function Oa(e,t,n){let r={bars:[],start:[],end:[],closed:[]};if(!(t>0))return e.forEach((e,t)=>{r.bars.push(e),r.start.push(t),r.end.push(t),r.closed.push(!0)}),r.closed.length&&(r.closed[r.closed.length-1]=!1),r;let i=t===7*Ta?4*Ta:0,a=NaN;for(let n=0;n<e.length;n++){let o=e[n],s=Math.floor((o.time-i)/t);if(s!==a)a=s,r.bars.push({time:o.time,open:o.open,high:o.high,low:o.low,close:o.close,volume:o.volume}),r.start.push(n),r.end.push(n),r.closed.push(!0);else{let e=r.bars[r.bars.length-1];e.high=Math.max(e.high,o.high),e.low=Math.min(e.low,o.low),e.close=o.close,e.volume+=o.volume,r.end[r.end.length-1]=n}}let o=r.bars.length;if(o){let a=e[e.length-1].time+n,s=(Math.floor((r.bars[o-1].time-i)/t)+1)*t+i;r.closed[o-1]=a>=s}return r}function ka(e,t,n,r,i,a,o,s){let c=e.length,l=t;if(l===1?r<=i:r>=i)return{dir:t,t:n,e:r,s:i,t1:NaN,t2:NaN,t1Hit:-1,exit:n,r:null,status:`gap`};let u=Math.abs(r-i),d=e=>e===e&&(l===1?e>r:e<r),f,p;d(o)?d(a)?(l===1?a<=o:a>=o)?(f=a,p=o):(f=o,p=a):(f=o,p=o):(f=a,p=a);let m={dir:t,t:n,e:r,s:i,t1:f,t2:p,t1Hit:-1,exit:c-1,r:null,status:`open`},h=e=>l*(e-r)/u,g=f===p;for(let t=s?n+1:n;t<c;t++){let r=e[t].low,a=e[t].high;if(l===1?r<=i:a>=i)return m.exit=t,m.t1Hit>=0?(m.r=.5*h(f)-.5,m.status=m.r>0?`part`:`loss`):(m.r=-1,m.status=`loss`),m;if(!s&&t===n)continue;let o=e=>l===1?a>=e:r<=e;if(m.t1Hit<0&&o(f)&&(m.t1Hit=t,g))return m.exit=t,m.r=h(f),m.status=`win`,m;if(m.t1Hit>=0&&!g&&o(p))return m.exit=t,m.r=.5*h(f)+.5*h(p),m.status=`win`,m}return m}function Aa(e){let t={n:0,win:0,loss:0,part:0,open:0,sumR:0};for(let n of e)n.status!==`gap`&&(t.n++,n.status===`win`?t.win++:n.status===`loss`?t.loss++:n.status===`part`?t.part++:t.open++,n.r!=null&&(t.sumR+=n.r));return t}var ja=(e,t)=>{let n=/^#?([0-9a-f]{6})$/i.exec(e||``);if(!n)return e;let r=parseInt(n[1],16);return`rgba(${r>>16&255},${r>>8&255},${r&255},${t})`},Ma=`-apple-system, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif`,Na=class{gate;name;paint;series=null;chart=null;req=null;data=null;bars=[];timeOf=()=>0;hidden=!1;inp={};sty={};unsub=[];constructor(e,t,n){this.gate=e,this.name=t,this.paint=n}attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate,this.unsub.push(Ui.subscribe(()=>this.req?.()),v.subscribe(()=>this.req?.()),aa.subscribe(()=>this.req?.())),this.gate===`member`?Zi():this.gate===`team`&&da()}detached(){this.series=null,this.unsub.forEach(e=>e()),this.unsub=[]}update(e,t,n,r,i,a){this.data=e||null,this.bars=t,this.timeOf=n,this.hidden=r,this.inp={...Object.fromEntries(a.inputs.map(e=>[e.id,e.def])),...i?.inputs||{}};let o={};for(let e of a.plots){let t=i?.plots?.[e.id]||{};o[e.id]={color:t.color||e.color,width:t.width??e.width??1,visible:!r&&(t.visible??!e.hidden)}}this.sty=o,this.req?.()}paneViews(){return[{zOrder:()=>`normal`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>{let n=this.series,r=this.chart;if(!n||!r||this.hidden)return;let i=a(),o=i===`zh-CN`?1:i===`en`?2:0,s=e=>e[o]||e[0],c=t.width,l=r.chartElement?.()?.closest?.(`.ov-axis`)?c-r.priceScale(`right`).width():c;if(e.save(),e.textBaseline=`middle`,!Sa(this.gate)){if(this.gate===`login`||this.gate===`member`&&Ui.getState().on===!1){let t=s(Ca(this.gate,this.name));e.font=`600 12px ${Ma}`;let n=e.measureText(t).width+24,r=Math.max(8,(c-n)/2),i=c<600?76:44;e.fillStyle=`rgba(19,23,34,.86)`,e.beginPath(),e.roundRect?e.roundRect(r,i-13,n,26,6):e.rect(r,i-13,n,26),e.fill(),e.fillStyle=`#fff`,e.textAlign=`left`,e.fillText(t,r+12,i)}e.restore();return}if(!this.data){e.restore();return}let u=n;{let e=Cr(r,n);e&&(u=e)}let d=r.timeScale(),f=new Map,p=this.bars.length,m=e=>{let t=f.get(e);return t===void 0&&(t=d.timeToCoordinate(this.timeOf(Math.max(0,Math.min(p-1,e)))),f.set(e,t)),t},h=e=>u.priceToCoordinate(e),g=Math.max(1,(d.options().barSpacing||6)/2);e.font=`600 11px ${Ma}`;let _=this.sty,v=[],y={c:e,W:c,R:l,bw:g,n:p,X:m,Y:h,tx:s,sty:_,inp:this.inp,bars:this.bars,box:(n,i,a,o,s,u={})=>{let d=m(n),f=h(a),p=h(o),_=i<0?c:m(i);if(d==null||_==null||f==null||p==null)return;let y=d-g,b=i<0?c:_+g;if(b<0||y>c)return;let x=Math.min(f,p),S=Math.abs(p-f)||1;if(e.fillStyle=ja(s,u.alpha??.14),e.fillRect(y,x,b-y,S),e.strokeStyle=ja(s,u.dash?.45:.85),e.lineWidth=1,e.setLineDash(u.dash?[4,3]:[]),e.strokeRect(Math.round(y)+.5,Math.round(x)+.5,Math.round(b-y),Math.round(S)),e.setLineDash([]),u.label){let n=e.measureText(u.label).width,i=y>=0?y+3:Math.max(3,Math.min(l-34,b)-n-6),a=t.height,o=u.labelPos===`bottom`?x+S+8:x-7;o>a-30&&(o=Math.max(x+7,x+S-9));let d=Or(r,i,o,n,x,x+S,Math.min(c,b));d&&!v.some(([e,t,r,i])=>d[0]<e+r&&d[0]+n>e&&Math.abs(d[1]-t)<i)&&(v.push([d[0],d[1],n,12]),e.fillStyle=s,e.textAlign=`left`,e.fillText(u.label,d[0],d[1]))}},hline:(t,n,r,i,a=[],o)=>{let s=m(t),l=n<0?c:m(n),u=h(r);s==null||l==null||u==null||s<0&&l<0||s>c&&l>c||(e.strokeStyle=i,e.lineWidth=1,e.setLineDash(a),e.beginPath(),e.moveTo(s,Math.round(u)+.5),e.lineTo(n<0?c:l+g,Math.round(u)+.5),e.stroke(),e.setLineDash([]),o&&n>=0&&(e.fillStyle=i,e.textAlign=`left`,e.fillText(o,l+g+3,u)))},text:(t,n,r,i,a=0,o=`center`)=>{let s=m(t),l=h(n);s==null||l==null||s<-40||s>c+40||(e.fillStyle=i,e.textAlign=o,e.fillText(r,s,l+a))},tag:(t,n,r,i,a)=>{let o=m(t),s=h(n);if(o==null||s==null)return;let c=e.measureText(r).width+8,l=a?s-16:s+4;e.fillStyle=i,e.fillRect(o-c/2,l,c,14),e.fillStyle=`#fff`,e.textAlign=`center`,e.fillText(r,o,l+7)},trade:t=>{let n=_.entry,r=_.stop,i=_.target;if(t.status===`gap`)return;let a=t.status===`open`?p-1:t.exit;n?.visible&&y.hline(t.t,a,t.e,n.color,[],s(J(`進`,`进`,`In`))),r?.visible&&y.hline(t.t,a,t.s,r.color,[4,3],s(J(`損`,`损`,`SL`))),i?.visible&&(t.t1===t.t2?y.hline(t.t,a,t.t1,i.color,[4,3],s(J(`盈`,`盈`,`TP`))):(y.hline(t.t,t.t1Hit>=0?t.t1Hit:a,t.t1,i.color,[4,3],s(J(`盈1`,`盈1`,`TP1`))),y.hline(t.t,a,t.t2,i.color,[4,3],s(J(`盈2`,`盈2`,`TP2`)))));let o=m(t.t),c=h(t.e);if(o!=null&&c!=null&&n&&(e.fillStyle=n.color,e.beginPath(),t.dir===1?(e.moveTo(o,c+2),e.lineTo(o-4,c+9),e.lineTo(o+4,c+9)):(e.moveTo(o,c-2),e.lineTo(o-4,c-9),e.lineTo(o+4,c-9)),e.closePath(),e.fill()),t.r!=null&&i&&r){let e=t.status===`win`?t.t1===t.t2?t.t1:t.t2:t.s;y.tag(t.exit,e,(t.r>=0?`+`:``)+t.r.toFixed(1)+`R`,t.r>=0?i.color:r.color,t.r>=0==(t.dir===1))}},stats:(t,n)=>{if(!n.n||this.inp.stats===!1)return;let r=n.win+n.loss+n.part,i=r?Math.round((n.win+n.part)/r*100):0,a=n.sumR>=0?`+`:``,o=[s(t),s(J(`交易 ${n.n}　勝率 ${i}%`,`交易 ${n.n}　胜率 ${i}%`,`Trades ${n.n}  Win ${i}%`)),s(J(`累計 ${a}${n.sumR.toFixed(1)}R`,`累计 ${a}${n.sumR.toFixed(1)}R`,`Total ${a}${n.sumR.toFixed(1)}R`))+(n.open?s(J(`　進行中 ${n.open}`,`　进行中 ${n.open}`,`  Open ${n.open}`)):``)];e.font=`500 11px ${Ma}`;let l=Math.max(...o.map(t=>e.measureText(t).width))+16,u=o.length*16+8,d=c<600,f=d?8:c-l-64,p=d?64:8;!d&&f<120||(e.fillStyle=`rgba(128,128,128,.10)`,e.fillRect(f,p,l,u),e.fillStyle=_.entry?.color||`#787b86`,e.textAlign=`left`,o.forEach((t,n)=>e.fillText(t,f+8,p+12+n*16)),e.font=`600 11px ${Ma}`)}};try{this.paint(y,this.data)}catch(e){console.error(`smc draw`,e)}e.restore()})})}]}};function Pa(e,t,n){let r=e.length,i=[],a=[];for(let o=n;o<r-n;o++){let r=!0,s=!0;for(let i=1;i<=n&&(r||s);i++)(e[o-i]>=e[o]||e[o+i]>e[o])&&(r=!1),(t[o-i]<=t[o]||t[o+i]<t[o])&&(s=!1);r&&i.push({i:o,c:o+n,p:e[o]}),s&&a.push({i:o,c:o+n,p:t[o]})}return{highs:i,lows:a}}var Fa=e({DP_LIQUIDITY_INDICATORS:()=>Wa,findLiquidity:()=>La}),Ia={36e5:`1H`,144e5:`4H`,864e5:`1D`,6048e5:`1W`};function La(e,t,n){let r=e.length,i=[],a=[];if(r<30)return{zones:i,hunts:a,htf:``};let o=Xt(e,14),s=e=>o[e]===o[e]&&o[e]>0?o[e]:NaN,c=e.map(e=>e.high),l=e.map(e=>e.low),u=e.map(e=>e.close),d=(e,t,n,i)=>{for(let a=e+1;a<r;a++)if(t===-1?u[a]>n:u[a]<i)return a;return-1},f=(e,t,n,a,o,s)=>{!(o>s)||a>=r||i.push({kind:e,dir:t,from:n,born:a,end:d(a,t,o,s),top:o,bot:s})},p=Math.max(5,Math.round(n.fuelMin)||12),m=Math.max(.5,n.fuelAtr||2.5);for(let e=14;e<r;){let t=s(e+p-1<r?e+p-1:e)*m;if(!(t>0)){e++;continue}let n=c[e],a=l[e],o=e;for(;o+1<r&&Math.max(n,c[o+1])-Math.min(a,l[o+1])<=t;)o++,n=Math.max(n,c[o]),a=Math.min(a,l[o]);if(o-e+1>=p){let t=(n-a)*.15,r=0,s=!1,u=!1;for(let i=e;i<=o;i++){let e=c[i]>=n-t,o=l[i]<=a+t;e&&!s&&r++,o&&!u&&r++,s=e,u=o}i.push({kind:`fuel`,dir:0,from:e,born:e+p-1,end:o,top:n,bot:a,tests:r,len:o-e+1}),e=o+1}else e++}let h=e.map(e=>e.volume||0),g=A(h,20),_=h.some(e=>e>0);for(let t=21;t<r;t++){let i=e[t],a=s(t-1);if(!(a>0))continue;let o=i.close-i.open,u=o>0?1:-1;if(Math.abs(o)<n.bodyAtr*a)continue;let d=e[t-1],p=d.close-d.open;if((p>0?1:-1)===u&&Math.abs(p)>=n.bodyAtr*a)continue;let m=_&&g[t-1]>0&&h[t]>=n.volX*g[t-1],v=t+1<r&&(u===1?l[t+1]>c[t-1]:c[t+1]<l[t-1]);if(!m&&!v)continue;let y=m?t:t+1,b=.2*a;if(u===-1){let e=Math.max(c[t-1],c[t]);f(`wall`,-1,t-1,y,e,Math.min(i.open,e-b))}else{let e=Math.min(l[t-1],l[t]);f(`wall`,1,t-1,y,Math.max(i.open,e+b),e)}}let v=Da(n.htf,t,e.length),y=Oa(e,v,t),b=y.bars,x=Xt(b,14),S=b.length,C=e=>x[e]===x[e]&&x[e]>0?x[e]:NaN;for(let e=1;e<S;e++){if(!y.closed[e])continue;let t=C(e-1>=0?e-1:e);if(e+1<S&&y.closed[e+1]&&t>0){let n=b[e-1],r=b[e+1];r.low>n.high&&r.low-n.high>=.3*t?f(`hob`,1,y.start[e-1],y.end[e+1],n.high,Math.max(n.low,n.high-t)):r.high<n.low&&n.low-r.high>=.3*t&&f(`hob`,-1,y.start[e-1],y.end[e+1],Math.min(n.high,n.low+t),n.low)}let r=b[e],i=r.high-r.low,a=Math.max(r.open,r.close),o=Math.min(r.open,r.close);!(t>0)||i<t||(r.high-a>=n.wickPct*i&&f(`wick`,-1,y.start[e],y.end[e],r.high,a),o-r.low>=n.wickPct*i&&f(`wick`,1,y.start[e],y.end[e],o,r.low))}let ee=Math.max(2,Math.round(n.swing)||5),te=Math.max(3,Math.round(n.wait)||20),{highs:w,lows:ne}=Pa(c,l,ee),T=(e,t)=>{let n=-1;for(let i=e.c+1;i<r;i++)if(t===1?c[i]>e.p:l[i]<e.p){n=i;break}if(n<0)return;let i=t===1?1/0:-1/0;for(let r=e.i+1;r<=n;r++)i=t===1?Math.min(i,l[r]):Math.max(i,c[r]);let o={dir:t,p:e.p,i1:e.i,i2:n,fake:-1,ok:-1},s=t===1?c[n]:l[n];for(let e=n+1;e<r&&e<=n+te;e++){if(t===1?u[e]<i:u[e]>i){o.fake=e;break}s=t===1?Math.max(s,c[e]):Math.min(s,l[e])}o.fake<0&&n+te<r&&(o.ok=n+te),a.push(o),o.fake>=0&&f(`fake`,t===1?-1:1,e.i,o.fake,t===1?s:e.p,t===1?e.p:s)};for(let e of w)T(e,1);for(let e of ne)T(e,-1);return{zones:i,hunts:a,htf:v&&Ia[v]||``}}var Ra=()=>ha(`htf`,J(`大級別`,`大级别`,`Higher timeframe`),`auto`,[{v:`auto`,n:J(`自動大級別`,`自动大级别`,`Auto higher TF`)},{v:`same`,n:J(`同級別`,`同级别`,`Chart TF`)},{v:`60`,n:J(`1 小時`,`1 小时`,`1 hour`)},{v:`240`,n:J(`4 小時`,`4 小时`,`4 hours`)},{v:`1D`,n:J(`日線`,`日线`,`1 day`)},{v:`1W`,n:J(`週線`,`周线`,`1 week`)}]),za=()=>Y(`near`,J(`上下各最多幾道`,`上下各最多几道`,`Max per side`),3,1,50),Ba=()=>ma(`broken`,J(`也顯示已被穿過的`,`也显示已被穿过的`,`Also show broken`),!1),Va=(e,t)=>La(e,$n().ivMs,{fuelMin:+(t.fuelMin??12),fuelAtr:+(t.fuelAtr??2.5),bodyAtr:+(t.bodyAtr??1.5),volX:+(t.volX??2),swing:+(t.swing??5),wait:+(t.wait??20),htf:t.htf??`auto`,wickPct:+(t.wickPct??.5)});function Ha(e,t,n,r){let i=Math.max(1,Math.min(50,Math.round(+e.inp.near)||3)),a=e.inp.broken===!0,o=[];for(let e of t.zones.filter(e=>n.includes(e.kind)&&(a||e.end<0)).sort((e,t)=>e.from-t.from)){let t=e.dir,n=o.find(n=>n.dir===t&&n.end<0==e.end<0&&Math.min(n.top,e.top)-Math.max(n.bot,e.bot)>.5*Math.min(n.top-n.bot,e.top-e.bot));n?(n.top=Math.max(n.top,e.top),n.bot=Math.min(n.bot,e.bot),n.from=Math.min(n.from,e.from),n.kinds.add(e.kind),e.end>=0&&(n.end=Math.max(n.end,e.end))):o.push({dir:t,top:e.top,bot:e.bot,from:e.from,end:e.end,kinds:new Set([e.kind])})}let s=o.filter(e=>e.end<0),c=[...s.filter(e=>e.dir===-1).sort((e,t)=>e.bot-t.bot).slice(0,i),...s.filter(e=>e.dir===1).sort((e,t)=>t.top-e.top).slice(0,i),...o.filter(e=>e.end>=0).sort((e,t)=>e.end-t.end).slice(-i*2)];for(let t of c){let i=e.sty[t.dir===1?`sup`:`res`];if(!i?.visible)continue;let a=t.end<0,o=n.filter(e=>t.kinds.has(e)).map(e=>r(e,t.dir)).join(e.tx(J(`＋`,`＋`,` + `)));e.box(t.from,t.end,t.top,t.bot,i.color,{alpha:a?.12:.05,dash:!a,label:o,labelPos:t.dir===1?`bottom`:`top`})}}var Ua=()=>[X(`res`,J(`上方（壓力）`,`上方（压力）`,`Above (resistance)`),_a),X(`sup`,J(`下方（支撐）`,`下方（支撑）`,`Below (support)`),ga)],Wa=[{id:`ox_dp_fuel`,name:ba(J(`雙極流動性：燃料區`,`双极流动性：燃料区`,`Dual-Pole: Fuel Zones`)),short:`燃料`,cat:`trend`,overlay:!0,inputs:[Y(`fuelMin`,J(`至少幾根`,`至少几根`,`Min bars`),12,5,200),pa(`fuelAtr`,J(`寬度（ATR 倍數）`,`宽度（ATR 倍数）`,`Max height (×ATR)`),2.5,.5,10,.5),Y(`keep`,J(`最多顯示幾個`,`最多显示几个`,`Max shown`),4,1,100)],plots:[X(`fuelc`,J(`燃料`,`燃料`,`Fuel`),`#F7A600`)],calc(e,t){return{__pine:Va(e,t)}},prim:()=>new Na(`login`,J(`燃料區`,`燃料区`,`Fuel Zones`),(e,t)=>{let n=e.sty.fuelc;if(!n?.visible)return;let r=Math.max(1,Math.min(100,Math.round(+e.inp.keep)||4));for(let i of t.zones.filter(e=>e.kind===`fuel`).slice(-r))e.box(i.from,i.end,i.top,i.bot,n.color,{alpha:.1,dash:!0,label:e.tx(J(`燃料 ${i.len}根 測${i.tests}`,`燃料 ${i.len}根 测${i.tests}`,`Fuel ${i.len} bars, ${i.tests} tests`)),labelPos:`top`})})},{id:`ox_dp_wall`,name:ba(J(`雙極流動性：牆`,`双极流动性：墙`,`Dual-Pole: Walls`)),short:`牆`,cat:`trend`,overlay:!0,inputs:[ma(`wall`,J(`強漲強跌起點`,`强涨强跌起点`,`Strong-move origins`),!0),pa(`bodyAtr`,J(`強 K 實體（ATR 倍數）`,`强 K 实体（ATR 倍数）`,`Strong body (×ATR)`),1.5,.5,5,.1),pa(`volX`,J(`爆量（均量倍數）`,`爆量（均量倍数）`,`Volume spike (×avg)`),2,1,10,.5),ma(`hob`,J(`高級訂單塊（大級別缺口）`,`高级订单块（大级别缺口）`,`Higher-TF order blocks`),!0),Ra(),za(),Ba()],plots:Ua(),calc(e,t){return{__pine:Va(e,t)}},prim:()=>new Na(`login`,J(`牆`,`墙`,`Walls`),(e,t)=>{let n=t.htf?` `+t.htf:``;Ha(e,t,[`hob`,`wall`].filter(t=>e.inp[t]!==!1),t=>e.tx(t===`hob`?J(`牆 高級OB${n}`,`墙 高级OB${n}`,`HTF OB${n}`):J(`牆 強勢起點`,`墙 强势起点`,`Origin wall`)))})},{id:`ox_dp_fake`,name:ba(J(`雙極流動性：突破獵取／假突破`,`双极流动性：突破猎取／假突破`,`Dual-Pole: Sweeps & Fakeouts`)),short:`假突`,cat:`trend`,overlay:!0,inputs:[Y(`swing`,J(`前高前低左右根數`,`前高前低左右根数`,`Swing length`),5,2,30),Y(`wait`,J(`突破後看幾根判定`,`突破后看几根判定`,`Bars to judge a breakout`),20,3,200),Y(`keep`,J(`獵取線最多顯示幾條`,`猎取线最多显示几条`,`Max sweep lines`),4,0,100),za(),Ba()],plots:[...Ua(),X(`huntc`,J(`獵取線`,`猎取线`,`Sweep lines`),ya)],calc(e,t){return{__pine:Va(e,t)}},prim:()=>new Na(`login`,J(`突破獵取／假突破`,`突破猎取／假突破`,`Sweeps & Fakeouts`),(e,t)=>{Ha(e,t,[`fake`],(t,n)=>e.tx(n===-1?J(`假突破`,`假突破`,`Fakeout`):J(`假跌破`,`假跌破`,`Fake breakdown`)));let n=e.sty.huntc;if(!n?.visible)return;let r=Math.max(0,Math.min(100,Math.round(+e.inp.keep)));if(r)for(let i of t.hunts.slice().sort((e,t)=>e.i2-t.i2).slice(-r)){let t=i.fake>=0,r=t?e.tx(i.dir===1?J(`假突破`,`假突破`,`Fakeout`):J(`假跌破`,`假跌破`,`Fake breakdown`)):i.ok>=0?e.tx(J(`獵取`,`猎取`,`Sweep`)):e.tx(J(`判定中`,`判定中`,`Pending`)),a=t?i.dir===1?e.sty.res?.color||`#F23645`:e.sty.sup?.color||`#089981`:n.color;e.hline(i.i1,i.i2,i.p,a,[3,3]),e.text(i.i2,i.p,r,a,i.dir===1?-10:10)}})},{id:`ox_dp_wick`,name:ba(J(`雙極流動性：大級別長影線`,`双极流动性：大级别长影线`,`Dual-Pole: Higher-TF Long Wicks`)),short:`長影`,cat:`trend`,overlay:!0,inputs:[pa(`wickPct`,J(`影線佔整根至少`,`影线占整根至少`,`Wick share of range`),.5,.3,.9,.05),Ra(),za(),Ba()],plots:Ua(),calc(e,t){return{__pine:Va(e,t)}},prim:()=>new Na(`login`,J(`大級別長影線`,`大级别长影线`,`Higher-TF Long Wicks`),(e,t)=>{let n=t.htf?` `+t.htf:``;Ha(e,t,[`wick`],(t,r)=>e.tx(r===-1?J(`長上影${n}`,`长上影${n}`,`Upper wick${n}`):J(`長下影${n}`,`长下影${n}`,`Lower wick${n}`)))})}];function Ga(e){let t=e.length,n=[],r=Array(t).fill(NaN);if(t<=5)return{ev:n,d0:0,key:r};let i=-1/0,a=1/0;for(let t=0;t<5;t++)i=Math.max(i,e[t].high),a=Math.min(a,e[t].low);let o=0,s=5;for(let n=5;n<t;n++){let t=e[n].high>i,r=e[n].low<a;if(t&&r?o=e[n].close>=e[n].open?1:-1:t?o=1:r&&(o=-1),o){s=n;break}}if(!o)return{ev:n,d0:0,key:r};let c=o,l=t=>o>0?e[t].high:-e[t].low,u=t=>o>0?e[t].low:-e[t].high,d=t=>o>0?e[t].open:-e[t].open,f=t=>o>0?e[t].close:-e[t].close,p=(t,n)=>o>0?n===`H`?e[t].high:e[t].low:n===`H`?e[t].low:e[t].high,m=()=>o,h=0;for(let e=1;e<=s;e++)u(e)<u(h)&&(h=e);n.push({k:`S`,i:h,p:p(h,`L`),d:m()});let g=h,_=h;for(let e=h;e<=s;e++)l(e)>=l(_)&&(_=e);let v=`seek`,y=-1,b=-1,x=!1,S=(e,t)=>{n.push({k:x?`T`:`B`,i:e,p:p(t,`H`),d:x?-o:o,top:t,frm:t}),x=!1},C=s+1;for(;C<t;){if(v===`seek`){if(l(C)>l(_)){if(u(C)<u(_)&&C>_){if(f(C)>=d(C))n.push({k:`H`,i:_,p:p(_,`H`),d:m()}),n.push({k:`L`,i:C,p:p(C,`L`),d:m()}),S(C,_),g=C,_=C;else{y=C,b=C,v=`pull`,n.push({k:`H`,i:C,p:p(C,`H`),d:m()});continue}}else _=C}else if(l(C)===l(_))_=C;else if(u(C)<u(_)){y=_,b=C,v=`pull`,n.push({k:`H`,i:_,p:p(_,`H`),d:m()});continue}}else if(l(C)>l(y)&&C>y){let e=u(C)<u(b),t=f(C)>=d(C);if(e&&t&&(b=C),n.push({k:`L`,i:b,p:p(b,`L`),d:m()}),S(C,y),g=b,_=C,v=`seek`,e&&!t){y=C,b=C,v=`pull`,n.push({k:`H`,i:C,p:p(C,`H`),d:m()});continue}}else if(u(C)<u(b)&&(b=C),u(C)<u(g)){if(n.push({k:`P`,i:C,p:p(g,`L`),d:m(),frm:g}),o=-o,_=C,C>y){_=y+1;for(let e=y+1;e<=C;e++)l(e)>=l(_)&&(_=e)}g=y,v=`seek`,x=!0}r[C]=p(g,`L`),C++}let ee=0;for(let e of n)(e.k===`S`||e.k===`H`||e.k===`L`)&&e.i>ee&&(ee=e.i);return v===`seek`&&_>ee?n.push({k:`M`,i:_,p:p(_,`H`),d:m()}):v===`pull`&&b>y&&n.push({k:`L`,i:b,p:p(b,`L`),d:m(),tent:!0}),{ev:n,d0:c,key:r,now:v===`seek`?{i:_,hi:o>0}:{i:b,hi:o<0}}}var Ka={S:0,H:1,L:2},qa=e=>e.k===`S`?e.d<0:e.k===`H`==e.d>0;function Ja(e,t,n){let r=e.filter(e=>e.k in Ka&&(t||!e.tent)).sort((e,t)=>{if(e.i!==t.i)return e.i-t.i;let r=!n[e.i]||n[e.i].close>=n[e.i].open,i=qa(e);return i===qa(t)?Ka[e.k]-Ka[t.k]:r?i?1:-1:i?-1:1}),i=[];for(let e of r){let t=i[i.length-1];t&&qa(t)===qa(e)?(qa(e)?e.p>=t.p:e.p<=t.p)&&(i[i.length-1]=e):i.push(e)}return i}var Ya=e=>({...e,open:-e.open,high:-e.low,low:-e.high,close:-e.close}),Xa=(e,t)=>t===1?e:e.map(Ya),Za=e=>{let t=1/0;for(let n=Math.max(1,e.length-50);n<e.length;n++)t=Math.min(t,e[n].time-e[n-1].time);return isFinite(t)?t:0};function Qa(e,t){let n=0,r=e.length;for(;n<r;){let i=n+r>>1;e[i].time<t?n=i+1:r=i}return n}var $a={"4H":144e5,"1D":864e5,"1W":6048e5},eo=(e,t)=>{if(t==null)return e;let n=e.length;for(;n&&e[n-1].time>=t;)n--;return n===e.length?e:e.slice(0,n)},to=(e,t,n)=>{if(n==null)return e;let r=e.length;for(;r&&e[r-1].time+t>n;)r--;return r===e.length?e:e.slice(0,r)};function no(e,t,n={}){let r=n.swing??5,i=n.reclaim??3,a=$a[t]||Za(e),o=[];e=to(e,a,n.now);for(let n of[1,-1]){let s=Xa(e,n),c=s.length,l=new Set,u=null;for(let e=0;e<c;e++){let d=e-r;if(d>=r){let t=!0;for(let n=d-r;n<=e&&t;n++)n!==d&&(n<d?s[n].high>=s[d].high:s[n].high>s[d].high)&&(t=!1);t&&(u={i:d,p:s[d].high})}if(!u||!(s[e].close>u.p))continue;let f=u;u=null;let p=f.i+1;for(let t=p;t<=e;t++)s[t].low<s[p].low&&(p=t);if(p>=e)continue;let m=-1;for(let e=p-1;e>Math.max(0,p-20);e--)if(s[e].low<=s[e-1].low&&s[e].low<=s[e+1].low&&s[e].low>s[p].low){m=e;break}if(m<0)continue;let h=!1;for(let t=p;t<=Math.min(e,p+i);t++)if(s[t].close>s[m].low){h=!0;break}if(!h)continue;let g=-1;for(let t=p+1;t<=Math.min(e+1,c-1);t++)if(t>=2&&s[t].low>s[t-2].high){g=t;break}if(g<0)continue;let _=-1;for(let e=Math.min(g-1,p+3);e>=Math.max(f.i+1,p-3);e--)if(s[e].close<s[e].open){_=e;break}if(_<0||l.has(_))continue;l.add(_);let v=1/0;for(let e=Math.min(_,p);e<=Math.max(_,p);e++)v=Math.min(v,s[e].low);let y=s[_].high,b=Math.max(e,g),x=0;for(let e=b+1;e<c;e++)if(s[e].close<v){x=s[e].time+a;break}let S=[s[g-2].high,s[g].low];o.push({tf:t,dir:n,top:n===1?y:-v,bot:n===1?v:-y,t0:s[Math.min(_,p)].time,born:s[b].time+a,dead:x,sweep:n*s[m].low,sweepT:s[m].time,sweptT:s[p].time,bos:n*f.p,bosT:s[f.i].time,bosAt:s[e].time,gap:n===1?S:[-S[1],-S[0]]})}}return o.sort((e,t)=>e.born-t.born)}function ro(e){let t=Ga(e);if(!t.d0)return null;let n=t.ev.filter(e=>e.k===`P`),r=t.d0*(n.length%2?-1:1),i=n[n.length-1];if(i?.d===-1&&!e.slice(i.i).some(e=>e.close>i.p))return{p:i.p,i:i.frm??i.i};let a=t.key[e.length-1];if(r!==-1||!isFinite(a))return null;let o=e.length-1;for(;o>0&&e[o].high!==a;)o--;return{p:a,i:o}}function io(e,t=e.length){let n=Ga(e).ev.filter(e=>e.k===`P`),r=[];return n.forEach((i,a)=>{if(i.d!==-1)return;let o=n[a+1]?.i??e.length,s={w:i.i,c:-1,end:o,level:i.p,levelI:i.frm??i.i};for(let n=i.i;n<Math.min(o+1,t);n++)if(e[n].close>i.p){s.c=n;break}r.push(s)}),r}function ao(e,t){let n=[],r=t,i=!1;for(let a=t+1;a<e.length;a++)e[a].low<e[r].low?(i&&(n[n.length-1].void=a),r=a,i=!1):!i&&e[a].high>e[r].high&&(n.push({i:a,m:r,void:-1}),i=!0);return{list:n,wait:i?-1:r}}function oo(e,t,n,r){let i=n-t+1,a=e[t].high-r,o=0,s=[];for(let r=t+1;r<=n;r++)o=Math.max(o,e[r].open-e[r].close),s.push(e[r].high-e[r].low);let c=s.sort((e,t)=>e-t)[s.length>>1]||0,l=i>=8&&a>0&&o<=.4*a&&o<=3*c,u=[];for(let r=t+1;r<n;r++)e[r].high>=e[r-1].high&&e[r].high>=e[r+1].high&&u.push({i:r,p:e[r].high});let d=0,f=0;for(let t of u){let r=u.filter(e=>Math.abs(e.p-t.p)<=.06*a),i=Math.max(...r.map(e=>e.p));if(r.length<3||r.length<=f)continue;let o=!1;for(let t=r[0].i+1;t<=n;t++)e[t].close>i&&(o=!0);o||(f=r.length,d=i)}return{slow:l,bars:i,line:d,tests:f}}function so(e,t,n,r,i={}){let a=e.dir,o=[];if(!r.length||!n.length)return o;let s=36e5,c=9e5,l=$a[e.tf]||Za(t),u=a===1?e.top:-e.bot,d=e.dead||1/0,f=Xa(to(n,s,i.now),a),p=Xa(to(r,c,i.now),a),m=Xa(to(t,l,i.now),a),h=Xa(eo(n,i.now),a),g=Xa(eo(r,i.now),a);if(!g.length)return o;let _=g[0].time,v=f.filter(e=>e.time+s<=_).concat(g),y=Qa(v,e.born),b=!1,x=e.t0;for(;y<v.length&&v[y].time<d;y++){if(!b){v[y].low>u&&(b=!0);continue}if(v[y].low>u)continue;let t=v[y].time,n=()=>{let e=Qa(m,t+1);for(;e<m.length&&!(m[e].low>u);)e++;if(e>=m.length)return!1;let n=m[e].time+l;for(;y+1<v.length&&v[y+1].time<n;)y++;return b=!0,x=t,!0};if(t<_){if(!n())break;continue}let r=Qa(f,x),i=Math.min(f.length-1,Qa(f,t-s+1)-1);if(i<=r){if(!n())break;continue}let S=r;for(let e=r;e<=i;e++)f[e].high>=f[S].high&&(S=e);let C=Math.max(0,Qa(m,f[S].time+1)-1),ee=Math.max(C,Qa(m,t-l+1)-1),te=oo(m,C,Math.min(ee,m.length-1),u),w={zone:e,dir:a,touch:t,wall:a*f[S].high,wallT:f[S].time,fuel:{...te,line:te.line?a*te.line:0},ks:[],ws:[],ss:[],end:`wait`,endT:0};o.push(w);let ne=f.slice(S),T=h.slice(S),re=(e,t)=>{let n=T[e].time;for(let e=Qa(g,n);e<g.length&&g[e].time<n+s;e++)if(g[e].high>t)return g[e].time+c;return n+s},ie=(e,t,n,r)=>({t:e,level:a*t,levelT:T[n].time,...r>=0&&r<T.length?{void:T[r].time+s}:{}}),ae=ao(T,Math.max(0,Qa(T,t+1)-1));for(let e of ae.list)T[e.i].time<d&&w.ks.push(ie(re(e.i,T[e.m].high),T[e.m].high,e.m,e.void));let oe=0,se=0;for(let e of io(T,ne.length))T[e.w].time+s>t&&T[e.w].time<d&&w.ws.push(ie(re(e.w,e.level),e.level,e.levelI,e.end)),e.c<0||T[e.c].time+s<=t||T[e.c].time>=d||(w.ss.push(ie(T[e.c].time+s,e.level,e.levelI,e.end)),!oe&&e.levelI===0&&co(f,S,t)&&(oe=T[e.c].time+s,se=T[e.c].close));let ce=[...w.ks,...w.ss].sort((e,t)=>e.t-t.t),le=Qa(p,f[S].time),E=p.slice(le),ue=null;for(let e of io(E)){if(e.c<0||E[e.c].time<t)continue;let n=0;for(let t=0;t<=e.c;t++)E[t].low<=E[n].low&&(n=t);let r=ce.find(e=>e.t>E[n].time)?.t??1/0,i=uo(E,e.c,r-c,d);i&&(!ue||(i.x>=0?ue.r.x<0||i.x<ue.r.x:ue.r.x<0))&&(ue={one:e,r:i})}if(ue){let{one:e,r:t}=ue;w.one={t:E[e.c].time+c,level:a*e.level,levelT:E[e.levelI].time},w.high1={t:E[t.h].time,p:a*E[t.h].high},w.two=t.l>=0?{t:E[t.l].time,p:a*E[t.l].low}:void 0,w.three=t.x>=0?{t:E[t.x].time+c,p:a*E[t.x].close}:void 0}if(oe&&!(w.three&&w.three.t<oe)&&(w.fake=!0,w.three={t:oe,p:a*se},w.one=w.high1=w.two=void 0),w.three){w.end=`done`,w.endT=w.three.t;let e=w.endT;w.ks=w.ks.filter(t=>t.t<=e),w.ws=w.ws.filter(t=>t.t<=e),w.ss=w.ss.filter(t=>t.t<=e)}else e.dead&&(w.end=`dead`,w.endT=e.dead);let de=w.ss.find(e=>!e.void||w.endT&&e.void>w.endT),fe=w.ks.find(e=>!e.void||w.endT&&e.void>w.endT),pe=de&&fe?de.t<fe.t?de:fe:de||fe;if(pe&&(w.bal={...pe,by:pe===de?`s`:`k`}),w.end===`wait`){ae.wait>=0&&(w.nk={level:a*T[ae.wait].high,levelT:T[ae.wait].time});let e=de?null:ro(ne);if(e)w.next={what:`bal`,level:a*e.p,levelT:ne[e.i].time};else if(w.one&&w.high1)w.next={what:`three`,level:w.high1.p,levelT:w.high1.t};else{let e=ro(E);e&&(w.next={what:`one`,level:a*e.p,levelT:E[e.i].time})}}if(!n())break}return o.forEach((e,t)=>{let n=o[t+1]?.touch;if(!n||e.three&&e.three.t<=n)return;let r=e=>e.filter(e=>e.t<=n);e.ks=r(e.ks),e.ws=r(e.ws),e.ss=r(e.ss),e.end=`dead`,e.endT=n,e.three=e.next=void 0,e.fake=void 0,e.bal&&e.bal.t>n&&(e.bal=void 0),e.one&&e.one.t>n&&(e.one=e.high1=e.two=void 0)}),o}function co(e,t,n){let r=Qa(e,n+1)-1;if(r<2)return!1;for(let n=r-2;n>Math.max(0,r-48);n--)if(n!==t&&e[n].low<=e[n-1].low&&e[n].low<=e[n+1].low&&e[n].low>e[r].low)return!0;return!1}function lo(e,t){let n=t.dir,r=Qa(e,t.bosT),i=Qa(e,t.born);if(r>=e.length||e[r].time>t.t0||i-r<8)return null;let a=Xa(e.slice(r,i),n),o=Qa(a,t.t0),s=o;for(let e=o;e<a.length;e++)a[e].low<a[s].low&&(s=e);let c=n===1?t.top:-t.bot,l=Ga(a.slice(0,s+1)).ev;for(let e=l.length-1;e>0;e--){let t=l[e];if(t.k!==`L`||t.d!==-1||t.tent||t.i>=s)continue;let r=a[t.i].high,i=l.slice(0,e).reverse().find(e=>e.k===`H`&&e.d===-1);return r>=c||r<=a[s].low?null:{top:n===1?r:-a[s].low,bot:n===1?a[s].low:-r,t0:a[i?.i??t.i].time}}return null}function uo(e,t,n,r){let i=1/0;for(let n=t;n>=0;n--)i=Math.min(i,e[n].low);let a=t,o=-1;for(let s=t+1;s<e.length&&e[s].time<r;s++){if(e[s].low<i)return null;if(o<0){if(e[s].high>=e[a].high&&!(e[s].low<e[a].low)){a=s;continue}e[s].low<e[a].low&&(e[s].high>e[a].high&&(a=s),o=s)}else if(e[s].low<e[o].low&&(o=s),e[s].close>e[a].high){if(e[s].time>=n)return{h:a,l:o,x:s};a=s,o=-1}}return{h:a,l:o,x:-1}}function fo(e,t={}){let n=[],r=[];for(let i of e.big)for(let a of no(i.bars,i.tf,t))n.push(a),r.push(...so(a,i.bars,e.mid,e.low,t));return{zones:n,sigs:r.sort((e,t)=>e.touch-t.touch)}}var po=`https://api.bitget.com`;function mo(e){let t=[];for(let n of e||[])t.push({time:+n[0],open:+n[1],high:+n[2],low:+n[3],close:+n[4],volume:+n[5]});return t.sort((e,t)=>e.time-t.time),t}function ho(e,t,n,r,i,a){let o=e===`spot`?`${po}/api/v2/spot/market/${t}`:`${po}/api/v2/mix/market/${t}`,s=new URLSearchParams({symbol:n,granularity:r,limit:String(i)});return e===`futures`&&s.set(`productType`,`USDT-FUTURES`),a!=null&&s.set(`endTime`,String(a)),`${o}?${s}`}var go=[];async function _o(){for(;;){let e=Date.now();if(go=go.filter(t=>e-t<1e3),go.length<18){go.push(e);return}await new Promise(t=>setTimeout(t,1e3-(e-go[0])+5))}}async function vo(e){for(let t=0;t<3;t++){let n=Date.now();try{await _o();let n=await Be(e,12e3);if(n.status===429){await new Promise(e=>setTimeout(e,600*(t+1)));continue}return await n.json()}catch(e){if(e?.name===`AbortError`||Date.now()-n>5e3)return null;await new Promise(e=>setTimeout(e,400*(t+1)))}}return null}var yo={"1m":6e4,"3m":18e4,"5m":3e5,"15m":9e5,"30m":18e5,"1H":36e5,"4H":144e5,"6Hutc":216e5,"12Hutc":432e5,"1Dutc":864e5,"3Dutc":2592e5,"1Wutc":6048e5},bo=e=>Math.min(200,Math.ceil(7776e6/e));async function xo(e,t,n,r,i=1e3){if(e===`stock`)return[];let a=d[e][n];if(!a)return[];let o=yo[n],s=r!=null&&o&&o<=144e5&&r<Date.now()-(o<=36e5?40:200)*864e5?{data:[]}:await vo(ho(e,`candles`,t,a,Math.min(1e3,i),r==null?void 0:r-1));if(s===null)return[];let c=mo(s?.data||[]);if(r!=null&&(c=c.filter(e=>e.time<r)),c.length>=Math.min(i,200))return c;let l=c.length?c[0].time:r??Date.now(),u=[],f=c.length;for(let n=0;n<6&&f<i;n++){let r=mo((await vo(ho(e,`history-candles`,t,a,200,l)))?.data||[]).filter(e=>e.time<l);if(!r.length)break;u.unshift(r),f+=r.length,l=r[0].time;let s=r.length;if(n===0&&o&&s>=bo(o)&&f<i){let r=l,c=Math.min(5,Math.ceil((i-f)/s)),d=await Promise.all(Array.from({length:c},(n,i)=>vo(ho(e,`history-candles`,t,a,200,r-i*s*o))));for(let e of d){let t=mo(e?.data||[]),r=t.filter(e=>e.time<l);if(!r.length||(u.unshift(r),f+=r.length,l=r[0].time,n++,t.length<s))break}}}return[].concat(...u,c)}var So=new class{ws=null;subs=new Map;pingTimer=null;retry=0;open=!1;downSince=0;pollTm=0;polling=!1;pollIdx=0;key(e,t,n){return`${e}|${t}|${n}`}subscribe(e,t,n,r){let i=e===`spot`?`SPOT`:`USDT-FUTURES`,a=u[t],o=this.key(i,a,n),s=this.subs.get(o);return s||(s={instType:i,channel:a,instId:n,listeners:new Set,market:e,src:t},this.subs.set(o,s),this.send({op:`subscribe`,args:[{instType:i,channel:a,instId:n}]})),s.listeners.add(r),this.ensure(),()=>{let e=this.subs.get(o);e&&(e.listeners.delete(r),e.listeners.size||(this.subs.delete(o),this.send({op:`unsubscribe`,args:[{instType:i,channel:a,instId:n}]})))}}subscribeTrades(e,t,n){let r=e===`spot`?`SPOT`:`USDT-FUTURES`,i=`trade`,a=this.key(r,i,t),o=this.subs.get(a);return o||(o={instType:r,channel:i,instId:t,listeners:new Set,raw:new Set},this.subs.set(a,o),this.send({op:`subscribe`,args:[{instType:r,channel:i,instId:t}]})),(o.raw||=new Set).add(n),this.ensure(),()=>{let e=this.subs.get(a);e&&(e.raw?.delete(n),!e.listeners.size&&!e.raw?.size&&(this.subs.delete(a),this.send({op:`unsubscribe`,args:[{instType:r,channel:i,instId:t}]})))}}send(e){this.ws&&this.open&&this.ws.send(JSON.stringify(e))}startPoll(){this.pollTm||=setInterval(()=>void this.pollOnce(),3e3)}async pollOnce(){if(!this.subs.size){clearInterval(this.pollTm),this.pollTm=0;return}if(this.open||this.polling||document.hidden||!Ne()&&Date.now()-this.downSince<6e3)return;let e=[...this.subs.values()].filter(e=>e.listeners.size&&(e.market===`spot`||e.market===`futures`)&&e.src&&d[e.market][e.src]);if(e.length){this.polling=!0;try{for(let t=0,n=Math.min(4,e.length);t<n&&!this.open;t++){let t=e[this.pollIdx++%e.length],n=t.market,r=mo((await vo(ho(n,`candles`,t.instId,d[n][t.src],2)))?.data||[]);if(r.length&&!this.open&&this.subs.get(this.key(t.instType,t.channel,t.instId))===t)for(let e of t.listeners)e(r,`update`)}}finally{this.polling=!1}}}ensure(){if(this.ws)return;let e=new WebSocket(`wss://ws.bitget.com/v2/ws/public`);this.ws=e,this.downSince||=Date.now(),this.startPoll();let t=setTimeout(()=>{if(!this.open&&this.ws===e)try{e.close()}catch{}},1e4);e.onopen=()=>{clearTimeout(t),this.open=!0,this.downSince=0,this.retry=0;let n=[...this.subs.values()].map(e=>({instType:e.instType,channel:e.channel,instId:e.instId}));for(let e=0;e<n.length;e+=20)this.send({op:`subscribe`,args:n.slice(e,e+20)});clearInterval(this.pingTimer),this.pingTimer=setInterval(()=>{this.open&&e.send(`ping`)},25e3)},e.onmessage=e=>{if(e.data===`pong`)return;let t;try{t=JSON.parse(e.data)}catch{return}if(!t.arg||!t.data)return;let n=this.subs.get(this.key(t.arg.instType,t.arg.channel,t.arg.instId));if(!n)return;if(n.raw?.size)for(let e of n.raw)e(t.data,t.action);if(!n.listeners.size)return;let r=mo(t.data);for(let e of n.listeners)e(r,t.action)},e.onclose=()=>{if(clearTimeout(t),this.ws===e&&(this.open=!1,this.ws=null,this.downSince||=Date.now(),clearInterval(this.pingTimer),this.subs.size)){let e=Math.min(15e3,500*2**this.retry++);setTimeout(()=>this.ensure(),e)}},e.onerror=()=>{try{e.close()}catch{}}}};async function Co(e){let t=await vo(e===`spot`?`${po}/api/v2/spot/market/tickers`:`${po}/api/v2/mix/market/tickers?productType=USDT-FUTURES`),n=[];for(let r of t?.data||[]){let t=+r.lastPr,i=+r.openUtc||+(r.open24h??r.open)||t,a=t-i;n.push({instId:r.symbol,market:e,last:t,open24h:i,high24h:+r.high24h,low24h:+r.low24h,change:a,changePct:i?a/i*100:0,quoteVolume:+(r.quoteVolume??r.usdtVolume??0),baseVolume:+(r.baseVolume??0),fundingRate:r.fundingRate==null?void 0:+r.fundingRate,openInterest:r.holdingAmount==null?void 0:+r.holdingAmount,bid:r.bidPr==null?void 0:+r.bidPr,ask:r.askPr==null?void 0:+r.askPr})}return n}async function wo(e,t){for(let n=0;n<3;n++)try{let r=await fetch(e,t);if(r.status===429||r.status>=500){await To(700*(n+1));continue}return await r.json()}catch{await To(400*(n+1))}return null}var To=e=>new Promise(t=>setTimeout(t,e));function Eo(e,t){let n=[],r=async()=>{for(;;){let r=Date.now();if(n=n.filter(e=>r-e<t),n.length<e){n.push(r);return}await To(t-(r-n[0])+5)}};return r.left=()=>{let r=Date.now();return n=n.filter(e=>r-e<t),e-n.length},r}async function Do(e,t){let n=Array(e.length),r=0;return await Promise.all(Array.from({length:Math.min(t,e.length)},async()=>{for(;r<e.length;){let t=r++;n[t]=await e[t]()}})),n}var Oo=e=>e.reduce((e,t)=>t.t<e?t.t:e,1/0),ko=24,Ao=Eo(80,6e4);function jo(e,t=!0){let n=new Set,r=e.filter(e=>e.p>0&&Number.isFinite(e.t)&&(e.id==null||!n.has(e.id)&&(n.add(e.id),!0)));r.sort((e,t)=>e.t-t.t);let i=[],a=null;for(let e of r){let t=Math.floor(e.t/1e3)*1e3;!a||a.time!==t?(a={time:t,open:e.p,high:e.p,low:e.p,close:e.p,volume:Math.abs(e.v)},i.push(a)):(e.p>a.high&&(a.high=e.p),e.p<a.low&&(a.low=e.p),a.close=e.p,a.volume+=Math.abs(e.v))}return t&&i.length>1&&i.shift(),i}var Mo=14;async function No(e,t,n){if(e.market===`stock`)return[];let r=e.market===`spot`?`https://api.bitget.com/api/v2/spot/market/fills-history`:`https://api.bitget.com/api/v2/mix/market/fills-history`,i=0,a=async(t,n)=>{let a=new URLSearchParams({symbol:e.instId,limit:`1000`});e.market!==`spot`&&a.set(`productType`,`USDT-FUTURES`),t!=null&&a.set(`startTime`,String(Math.floor(t))),n!=null&&a.set(`endTime`,String(Math.floor(n)-1)),i++,await _o();let o=await wo(`${r}?${a}`);return(Array.isArray(o?.data)?o.data:[]).map(e=>({t:+e.ts,p:+e.price,v:+e.size,id:e.tradeId}))},o=await a(t==null?void 0:t-5184e5,t);if(!o.length)return[];let s=o.reduce((e,t)=>t.t>e?t.t:e,0),c=Oo(o),l=(t??s)-n;if(o.length<1e3||c<=l)return o;let u=Math.max(1e3,Math.round((s-c)*.7)),d=[],f=t==null?12:ko;for(let e=c+1;e>l&&d.length<f-1;e-=u)d.push([Math.max(l,e-u),e]);let p=await Do(d.map(([e,t])=>async()=>{let n=[],r=t;for(let t=0;t<4;t++){if(i>=f*1.5)return{got:n,low:r};let t=await a(e,r);if(n.push(...t),t.length<1e3)return{got:n,low:e};let o=Oo(t);if(o<=e||o+1>=r)return{got:n,low:Math.max(e,o)};r=o+1}return{got:n,low:r}}),8),m=o.slice(),h=c;for(let e=0;e<d.length&&(m.push(...p[e].got),h=p[e].low,!(h>d[e][0]));e++);return m.filter(e=>e.t>=h&&(t==null||e.t<t))}async function Po(e,t,n){let r=`https://fapi.binance.com/fapi/v1/aggTrades?symbol=${e.instId}`,i=e=>({t:+e.T,p:+e.p,v:+e.q,id:e.a}),a=[];if(t==null)await Ao(),a=await wo(`${r}&limit=1000`)||[];else for(let e of[1e3,1e4,6e4,36e5]){await Ao();let n=await wo(`${r}&startTime=${t-e}&endTime=${t-1}&limit=1000`);if(Array.isArray(n)&&n.length){a=n;break}}if(!Array.isArray(a)||!a.length)return[];let o=a.map(i),s=(t??o[o.length-1].t)-n,c=t==null?12:ko,l=+a[0].a,u=Math.max(1,o[o.length-1].t-o[0].t),d=Math.min(c-1,Math.ceil(Math.max(0,o[0].t-s)/u),Math.ceil(l/1e3),Math.max(1,Ao.left()-2)),f=await Do(Array.from({length:d},(e,t)=>async()=>{let e=l-1e3*t,n=Math.max(0,e-1e3);if(e<=0)return[];await Ao();let i=await wo(`${r}&fromId=${n}&limit=${e-n}`);return Array.isArray(i)?i:[]}),6);for(let e of f){if(!e.length)break;o.push(...e.map(i))}return t==null?o:o.filter(e=>e.t<t)}async function Fo(e,t,n){let r=e.ctVal||1,i=(t??Date.now())-n,a=[],o=t==null?void 0:Math.floor((t-1)/1e3);for(let t=0;t<Mo;t++){let t=await wo(`https://api.gateio.ws/api/v4/futures/usdt/trades?contract=${e.instId}&limit=1000${o==null?``:`&to=${o}`}`);if(!Array.isArray(t)||!t.length)break;for(let e of t)a.push({t:Math.round((e.create_time_ms??e.create_time)*1e3),p:+e.price,v:Math.abs(+e.size)*r,id:e.id});let n=t[t.length-1],s=Math.floor(+n.create_time);if(s*1e3<=i||t.length<1e3||s===o)break;o=s}return t==null?a:a.filter(e=>e.t<t)}async function Io(e,t,n){let r=[],i=Math.floor(((t??Date.now())-1)/1e3),a=0;for(let t=0;t<6&&a<n;t++){let t=await wo(`https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair=${e.instId}&interval=1s&limit=1000&to=${i}`);if(!Array.isArray(t)||!t.length)break;let n=t.map(e=>({time:e[0]*1e3,open:+e[5],high:+e[3],low:+e[4],close:+e[2],volume:+e[6]})).filter(e=>e.close>0).sort((e,t)=>e.time-t.time);if(!n.length)break;r.unshift(n),a+=n.length,i=n[0].time/1e3-1}let o=[].concat(...r);return t==null?o:o.filter(e=>e.time<t)}async function Lo(e,t,n){let r=t??Date.now(),i=[],a=r,o=Math.min(n,9e5),s=0;for(;s<Mo&&a>r-216e5;){let t=a-o,c=String(Math.floor(t/1e3)),l=!1;for(let n=0;n<6&&s<Mo;n++,s++){let n=(await wo(`https://api.kraken.com/0/public/Trades?pair=${e.instId}&count=1000&since=${c}`))?.result||{},r=Object.keys(n).find(e=>e!==`last`),o=r&&Array.isArray(n[r])?n[r]:[];for(let e of o){let n=Math.round(e[2]*1e3);n>=t&&n<a&&i.push({t:n,p:+e[0],v:+e[1],id:e[6]})}if(!o.length||Math.round(o[o.length-1][2]*1e3)>=a||o.length<1e3){l=!0;break}c=String(n.last)}if(!l||(a=t,r-a>=n&&i.length>=200))break;i.length<200&&(o*=2)}return i}async function Ro(e){let t=e.market===`spot`;return((await wo(`https://api.bybit.com/v5/market/recent-trade?category=${t?`spot`:`linear`}&symbol=${e.instId}&limit=${t?60:1e3}`))?.result?.list||[]).map(e=>({t:+e.time,p:+e.price,v:+e.size,id:e.execId}))}async function zo(e){let t=await wo(`https://api.hyperliquid.xyz/info`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify({type:`recentTrades`,coin:e.instId})});return(Array.isArray(t)?t:[]).map(e=>({t:+e.time,p:+e.px,v:+e.sz,id:e.tid}))}async function Bo(e,t,n=1e3){let r=He(e),i=Math.max(60,n)*1e3;try{switch(r){case`binance`:return e.market===`spot`?await m.binance.candles(e,`1s`,t,n):jo(await Po(e,t,i));case`okx`:return await m.okx.candles(e,`1s`,t,n);case`bitget`:return jo(await No(e,t,i));case`gate`:return e.market===`spot`?await Io(e,t,n):jo(await Fo(e,t,i));case`kraken`:return jo(await Lo(e,t,i));case`bybit`:return t==null?jo(await Ro(e)):[];case`hyperliquid`:return t==null?jo(await zo(e)):[];default:return[]}}catch{return[]}}function Vo(e,t){let n=He(e);if(n===`bitget`&&e.market!==`stock`)return So.subscribe(e.market,`1s`,e.instId,t);if(n===`binance`&&e.market===`spot`||n===`okx`)return m[n].subscribe(e,`1s`,t);if(n===`twse`||n===`tpex`)return()=>{};let r=-1,i=0,a=null,o=n===`bitget`?So.subscribe(e.market,`1m`,e.instId,s):m[n].subscribe(e,`1m`,s);function s(e,n){if(!e.length)return;let o=e[e.length-1];if((n===`snapshot`||r<0)&&(r=o.time,i=o.volume,n===`snapshot`))return;let s=0;if(o.time===r)s=Math.max(0,o.volume-i);else if(o.time>r)s=o.volume,r=o.time;else return;i=o.volume;let c=Math.floor(Date.now()/1e3)*1e3;a&&a.time===c||(a={time:c,open:o.close,high:o.close,low:o.close,close:o.close,volume:0}),a.high=Math.max(a.high,o.close),a.low=Math.min(a.low,o.close),a.close=o.close,a.volume+=s,t([{...a}],`update`)}return o}var Ho=new Map;function Uo(e){let t=new Date(e).getUTCFullYear(),n=Ho.get(t);if(!n){let e=(e,n)=>1+(7-new Date(Date.UTC(t,e,1)).getUTCDay())%7+(n-1)*7;n=[Date.UTC(t,2,e(2,2),7),Date.UTC(t,10,e(10,1),6)],Ho.set(t,n)}return e>=n[0]&&e<n[1]?-4:-5}function Wo(e){let t=new Date(e+Uo(e)*36e5),n=t.getUTCDay(),r=t.getUTCHours();return n===6||n===5&&r>=17||n===0&&r<17}var Go=new Set([`1m`,`3m`,`5m`,`15m`,`30m`,`1H`,`4H`,`6Hutc`,`12Hutc`]);function Ko(e,t){if(!e.rwa&&e.kind!==`fx`)return null;let n=ye(e);return n!==`fx`&&n!==`cmdty`?null:Go.has(t)?e=>!Wo(e.time):t===`1Dutc`?e=>{let t=new Date(e.time).getUTCDay();return t!==0&&t!==6}:null}async function qo(e,t,n,r=1e3){let i=Ko(e,t);if(!i)return Jo(e,t,n,r);let a=await Jo(e,t,n,r),o=a.filter(i);for(let n=0;n<4&&a.length&&o.length<Math.min(r,50);n++)a=(await Jo(e,t,a[0].time,r)).filter(e=>e.time<a[0].time),o=a.filter(i).concat(o);return o}async function Jo(e,t,n,r){if(t===`1s`)return Bo(e,n,r);let i=He(e),a=i===`bitget`?await xo(e.market,e.instId,t,n,r):await m[i].candles(e,t,n,r);return e.rwa&&e.market===`futures`?f(e.base,t,a,n,r,i===`bingx`):a}function Yo(e,t,n){if(t===`1s`)return Vo(e,n);let r=Ko(e,t);if(r){let e=n;n=(t,n)=>{let i=t.filter(r);i.length&&e(i,n)}}let i=He(e);return i===`bitget`?So.subscribe(e.market,t,e.instId,n):m[i].subscribe(e,t,n)}var Xo=9e5,Zo=[{k:`4H`,ms:144e5,want:1e3},{k:`1Dutc`,ms:864e5,want:500},{k:`1Wutc`,ms:6048e5,want:200},{k:`1H`,ms:36e5,want:1e3},{k:`15m`,ms:Xo,want:1e3}],Qo=new Map,$o=new Set;function es(e){return $o.add(e),()=>{$o.delete(e)}}var ts=e=>Math.floor((e.at-4e3)/Xo)===Math.floor((Date.now()-4e3)/Xo),ns=(e,t,n)=>{if(!t.length)return e;let r=t[0].time,i=e.filter(e=>e.time<r).concat(t);return i.length>n?i.slice(-n):i},rs=0,is=[],as=()=>rs<2?(rs++,Promise.resolve()):new Promise(e=>is.push(()=>{rs++,e()})),os=()=>{rs--,is.shift()?.()};async function ss(e,t){await as();try{let n=vt(e)||yt(e),r=Date.now()-t.at,i=await Promise.all(Zo.map((e,i)=>{let a=t.bars[i]?.length&&r<e.ms*150;return a&&Math.floor((t.at-4e3)/e.ms)===Math.floor((Date.now()-4e3)/e.ms)?Promise.resolve(null):qo(n,e.k,void 0,a?200:e.want)}));if(i.some((e,t)=>e&&!e.length&&!(Zo[t].ms>144e5))){t.fail=Date.now();return}t.bars=Zo.map((e,n)=>i[n]?ns(t.bars[n]||[],i[n],e.want+200):t.bars[n]||[]),t.at=Date.now(),t.ver++,t.fail=0,$o.forEach(t=>t(e))}catch{t.fail=Date.now()}finally{os()}}function cs(e){let t=Qo.get(e);if(t||(t={bars:[],at:0,ver:0,busy:null,fail:0,used:0},Qo.set(e,t)),t.used=Date.now(),!t.busy&&!ts(t)&&Date.now()-t.fail>2e4){let n=t;n.busy=ss(e,n).finally(()=>{n.busy=null})}if(Qo.size>60){let t=[...Qo].filter(([t,n])=>t!==e&&!n.busy).sort((e,t)=>e[1].used-t[1].used)[0];t&&Qo.delete(t[0])}if(!t.ver)return null;let[n,r,i,a,o]=t.bars;return{pack:{big:[{tf:`1W`,bars:i},{tf:`1D`,bars:r},{tf:`4H`,bars:n}],mid:a,low:o},ver:t.ver}}var ls=e({DP_SIGNAL_INDICATORS:()=>bs,latest:()=>_s}),us=new Map,ds={"4H":[`4H`,`4H`,`4H`],"1D":[`日線`,`日线`,`1D`],"1W":[`週線`,`周线`,`1W`]},fs={"4H":144e5,"1D":864e5,"1W":6048e5};function ps(e,t){let n=cs(e);if(!n)return null;let r=`${e}|${n.ver}|${Math.floor(t/9e5)}`,i=us.get(r);return i||(i={...fo(n.pack,{now:t}),now:t},us.set(r,i),us.size>12&&us.delete(us.keys().next().value)),i}var ms=new WeakMap;function hs(e,t,n){if(!(n>0)||n>=fs[e.tf])return null;let r=`${n}|${t[0].time}|${t.length}`,i=ms.get(e);return i&&i.key===r||(i={key:r,box:lo(t,e)},ms.set(e,i)),i.box}var gs={"1W":3,"1D":2,"4H":1};function _s(e,t){let n=[];for(let r of e.slice().sort((e,t)=>t.touch-e.touch||gs[t.zone.tf]-gs[e.zone.tf])){let e=n.findIndex(e=>e.dir===r.dir&&(r.three&&e.three?r.three.t===e.three.t:Math.abs(e.touch-r.touch)<144e5));if(e>=0)gs[r.zone.tf]>gs[n[e].zone.tf]&&(n[e]=r);else{if(n.length>=t)break;n.push(r)}}return n}function vs(e,t){let n=e.bars,r=n.length;if(!r)return;let i=e=>{let t=0,i=r;for(;t<i;){let r=t+i>>1;n[r].time<=e?t=r+1:i=r}return t-1},a=e=>Math.max(0,i(e)),o=t=>e.sty[t]?.visible,s=t=>e.sty[t]?.color,c=t=>e.tx(ds[t.tf]),l=r>1?n[r-1].time-n[r-2].time:0,u=l>=144e5,d=Math.max(1,Math.min(10,Math.round(+e.inp.near)||2)),f=Math.max(0,Math.min(10,Math.round(+e.inp.keep))),p=e.c,m=[],h=gu.getState().settings?.canvas?.bg||`#ffffff`,g=(t,n,r,i,a=`center`,o=0)=>{if(t==null||n==null)return;let s=p.measureText(r).width,c=a===`center`?t-s/2:a===`right`?t-s:t;if(c>e.W||c+s<0)return;c=Math.max(3,Math.min(e.R-s-4,c));let l=o||1,u=n,d=0;for(;m.some(([e,t,n,r])=>c-3<e+n&&c+s+3>e&&u-7<t+r&&u+7>t);){if(++d>4)return;u=n+l*15*d}m.push([c-3,u-7,s+6,14]),p.globalAlpha=.86,p.fillStyle=h,p.fillRect(c-3,u-7,s+6,14),p.globalAlpha=1,p.fillStyle=i,p.textAlign=`left`,p.fillText(r,c,u)},_=n[r-1].close,v=_s(t.sigs,f).reverse(),y=new Set(v.map(e=>e.zone)),b=t.zones.filter(e=>!e.dead);b.filter(e=>e.dir===1).sort((e,t)=>Math.abs(_-e.top)-Math.abs(_-t.top)).slice(0,d).forEach(e=>y.add(e)),b.filter(e=>e.dir===-1).sort((e,t)=>Math.abs(_-e.bot)-Math.abs(_-t.bot)).slice(0,d).forEach(e=>y.add(e));for(let t of y){let r=t.dir===1?`bull`:`bear`;if(!o(r))continue;let u=t.dead?i(t.dead-1):-1;if(t.dead&&u<0)continue;let d=e.inp.small===!1?null:hs(t,n,l),f=t.dir===1?`bottom`:`top`,p=t.dead?.06:.16;d?(e.box(a(t.t0),u,t.top,t.bot,s(r),{alpha:.03,dash:!0}),e.box(a(d.t0),u,d.top,d.bot,s(r),{alpha:p,dash:!!t.dead,label:e.tx(J(`${c(t)} 訂單塊（小級別）`,`${c(t)} 订单块（小级别）`,`${c(t)} OB (refined)`)),labelPos:f})):e.box(a(t.t0),u,t.top,t.bot,s(r),{alpha:p,dash:!!t.dead,label:e.tx(J(`${c(t)} 訂單塊`,`${c(t)} 订单块`,`${c(t)} OB`)),labelPos:f});let m=i(t.sweepT),h=i(t.sweptT);if(o(`sweep`)&&m>=0&&h>m){e.hline(m,h,t.sweep,s(`sweep`),[3,3]);let n=e.Y(t.sweep);n!=null&&g(e.X(m),n+t.dir*9,e.tx(J(`掃`,`扫`,`Swept`)),s(`sweep`),`center`,t.dir)}}for(let t of v){let c=t.dir===1,l=i(t.touch),d=s(c?`bull`:`bear`),f=t.end===`wait`?r-1:i(t.endT-1),h=c?13:-13,_=c?1:-1;if(l<0)continue;let v=t.fuel.slow||t.fuel.tests>0,y=(t,n=0)=>{let r=e.Y(t);return r==null?null:r+n};o(`wall`)&&!(t.three&&t.dir*(t.wall-t.three.p)<=0)&&(e.hline(a(t.wallT),f,t.wall,s(`wall`)),g(e.X(f),y(t.wall,-h*.8),e.tx(v?J(`牆，中間有燃料`,`墙，中间有燃料`,`Wall, fuel on the way`):J(`牆`,`墙`,`Wall`)),s(`wall`),`right`,-_)),o(`fuel`)&&t.fuel.slow&&ys(e,i,t,s(`fuel`)),o(`fuel`)&&t.fuel.line&&e.hline(a(t.wallT),l,t.fuel.line,s(`fuel`),[2,3]);{let n=e.X(l),r=y(c?t.zone.top:t.zone.bot);n!=null&&r!=null&&(p.strokeStyle=d,p.lineWidth=2,p.beginPath(),p.arc(n,r,5,0,7),p.stroke(),p.lineWidth=1,g(n-8,r+h,e.tx(J(`碰到`,`碰到`,`Touch`)),d,`right`,_))}if(o(`bal`)&&!u){let n=s(`bal`),r=e=>e.filter(e=>!e.void||t.endT>0&&e.void>t.endT).pop(),o=(t,r,o)=>{let s=i(t.t-1);e.hline(a(t.levelT),s,t.level,n,o),g(e.X(s),y(t.level,-h),r,n,`center`,-_)},l=r(t.ks),u=r(t.ss),d=r(t.ws);u?o(u,e.tx(t.fake?c?J(`收回起點`,`收回起点`,`Reclaimed`):J(`跌破起點`,`跌破起点`,`Lost`):J(`平衡`,`平衡`,`Balance`)),[]):d&&o(d,e.tx(J(`戳過，等收盤`,`戳过，等收盘`,`Pierced, wait for close`)),[4,3]),l&&!t.fake&&o(l,e.tx(c?J(`底分型`,`底分型`,`Bottom fractal`):J(`頂分型`,`顶分型`,`Top fractal`)),[2,2])}if(t.end===`wait`&&t.next&&!u&&o(t.next.what===`bal`?`bal`:`n123`)){let n=s(t.next.what===`bal`?`bal`:`n123`);e.hline(a(t.next.levelT),-1,t.next.level,n,[5,4]);let r=t.next.what===`bal`?J(c?`1 小時收盤站上＝結構平衡`:`1 小時收盤跌破＝結構平衡`,c?`1 小时收盘站上＝结构平衡`:`1 小时收盘跌破＝结构平衡`,`1H close beyond = balance`):t.next.what===`one`?J(c?`15 分收盤站上＝1`:`15 分收盤跌破＝1`,c?`15 分收盘站上＝1`:`15 分收盘跌破＝1`,`15m close beyond = 1`):J(c?`回調後 15 分收盤站上＝3`:`反彈後 15 分收盤跌破＝3`,c?`回调后 15 分收盘站上＝3`:`反弹后 15 分收盘跌破＝3`,`After pullback, 15m close beyond = 3`);g(e.R-6,y(t.next.level,-h*.8),e.tx(r),n,`right`,-_)}if(!o(`n123`))continue;let b=(t,r)=>{let a=i(t-1),o=n[a];if(!o)return;let s=e.X(a),l=y(c?o.low:o.high);if(s==null||l==null)return;let u=p.measureText(r).width+10,f=l+_*5,h=c?f+7:f-23;for(let e=0;e<3&&m.some(([e,t,n,r])=>s-u/2<e+n&&s+u/2>e&&h<t+r&&h+16>t);e++)h+=_*17;p.fillStyle=d,p.beginPath(),p.moveTo(s,f),p.lineTo(s-5,f+_*7),p.lineTo(s+5,f+_*7),p.closePath(),p.fill(),p.fillRect(s-u/2,h,u,16),m.push([s-u/2,h,u,16]),p.fillStyle=`#fff`,p.textAlign=`center`,p.fillText(r,s,h+8)};if(t.fake&&t.three){b(t.three.t,e.tx(c?J(`假跌破 轉多`,`假跌破 转多`,`Fakeout, long`):J(`假突破 轉空`,`假突破 转空`,`Fakeout, short`)));continue}if(!t.one||!t.high1)continue;let x=s(`n123`);if(t.three&&t.two&&b(t.three.t,e.tx(c?J(`3 轉多`,`3 转多`,`3 Long`):J(`3 轉空`,`3 转空`,`3 Short`))),!u&&(g(e.X(i(t.high1.t)),y(t.high1.p,-h),`1`,x,`center`,-_),t.two&&g(e.X(i(t.two.t)),y(t.two.p,h),`2`,x,`center`,_),t.three&&t.two)){let n=i(t.three.t-1);if(e.hline(i(t.high1.t),n,t.high1.p,x,[3,3]),o(`stop`)){let a=Math.min(r-1,n+12);e.hline(i(t.two.t),a,t.two.p,s(`stop`),[4,3]),g(e.X(a),y(t.two.p,h*.8),e.tx(J(`止損參考`,`止损参考`,`Stop ref`)),s(`stop`),`right`,_)}}}}function ys(e,t,n,r){let i=Math.max(0,t(n.wallT)),a=t(n.touch),o=a-i;if(o<4)return;let s=Math.max(1,Math.round(o/7)),c=[];for(let t=i;t<=a;t+=s){let r=t;for(let i=t;i<Math.min(a+1,t+s);i++)(n.dir===1?e.bars[i].high>e.bars[r].high:e.bars[i].low<e.bars[r].low)&&(r=i);let i=e.X(r),o=e.Y(n.dir===1?e.bars[r].high:e.bars[r].low);if(i==null||o==null)return;for(;c.length&&(n.dir===1?o<c[c.length-1][1]:o>c[c.length-1][1])&&c.length>1;)c.pop();c.push([i,o])}if(c.length<3)return;let l=e.c,u=n.dir===1?-7:7;l.strokeStyle=r,l.lineWidth=2,l.setLineDash([]),l.beginPath(),l.moveTo(c[0][0],c[0][1]+u);for(let e=1;e<c.length-1;e++){let t=(c[e][0]+c[e+1][0])/2,n=(c[e][1]+c[e+1][1])/2;l.quadraticCurveTo(c[e][0],c[e][1]+u,t,n+u)}l.lineTo(c[c.length-1][0],c[c.length-1][1]+u),l.stroke(),l.lineWidth=1}var bs=[{id:`ox_dp_signal`,name:J(`雙極訊號：訂單塊＋平衡＋123`,`双极信号：订单块＋平衡＋123`,`Dual-Pole Signal: OB + Balance + 123`),short:`雙極訊號`,cat:`trend`,overlay:!0,team:!0,inputs:[Y(`near`,J(`現價上下各幾個訂單塊`,`现价上下各几个订单块`,`Order blocks per side`),2,1,10),Y(`keep`,J(`畫最近幾次訊號`,`画最近几次信号`,`Recent signals shown`),2,0,10),ma(`small`,J(`小級別的圖畫小框`,`小级别的图画小框`,`Refine order blocks on lower timeframes`),!0)],plots:[X(`bull`,J(`看多訂單塊`,`看多订单块`,`Bullish OB`),ga),X(`bear`,J(`看空訂單塊`,`看空订单块`,`Bearish OB`),_a),X(`sweep`,J(`掃流動性`,`扫流动性`,`Swept level`),va),X(`fuel`,J(`燃料`,`燃料`,`Fuel`),`#2962FF`),X(`wall`,J(`牆`,`墙`,`Wall`),`#F7A600`),X(`bal`,J(`底分型、平衡`,`底分型、平衡`,`Fractal, balance`),`#9C27B0`),X(`n123`,J(`1、2、3`,`1、2、3`,`1-2-3`),`#2962FF`),X(`stop`,J(`止損參考`,`止损参考`,`Stop reference`),_a)],calc(e){let t=$n();return!e.length||!t.symbol?{}:{__pine:ps(t.symbol,Math.min(Date.now(),e[e.length-1].time+t.ivMs))}},prim:()=>new Na(`team`,J(`雙極訊號`,`双极信号`,`Dual-Pole Signal`),vs)}],xs=e({LIB_FOOTPRINT:()=>Ns}),Ss=20,Cs=10,ws=150,Ts=180,Es=class{s;ivMs;bars=new Map;oldest=1/0;loading=!1;done=!1;failed=!1;seen=new Set;lastId;pages=0;unsub=null;refs=0;listeners=new Set;constructor(e,t){this.s=e,this.ivMs=t}bucket(e){return Math.floor(e/this.ivMs)*this.ivMs}add(e,t,n,r,i){if(!(n>0)||!(r>0)||!Number.isFinite(t))return;if(e){if(this.seen.has(e))return;this.seen.add(e),this.seen.size>4e5&&this.seen.clear()}let a=this.bucket(t),o=this.bars.get(a);o||(o={cells:new Map,b:0,s:0},this.bars.set(a,o));let s=o.cells.get(n);s||(s={b:0,s:0},o.cells.set(n,s)),i?(s.b+=r,o.b+=r):(s.s+=r,o.s+=r),t<this.oldest&&(this.oldest=t)}emit(){for(let e of this.listeners)e()}retain(){if(this.refs++>0)return;let e=this.s;this.unsub=So.subscribeTrades(e.market===`spot`?`spot`:`futures`,e.instId,e=>{for(let t of e)this.add(String(t.tradeId??``),+t.ts,+t.price,+t.size,String(t.side).toLowerCase()===`buy`);this.emit()}),this.more(Ss)}release(){--this.refs>0||(this.unsub?.(),this.unsub=null,Ds.delete(Os(this.s,this.ivMs)))}async more(e){let t=this.ivMs<=3e5?ws:60;if(this.loading||this.done||this.pages>=t)return;this.loading=!0,this.emit();let n=this.s.market===`spot`?`https://api.bitget.com/api/v2/spot/market/fills-history`:`https://api.bitget.com/api/v2/mix/market/fills-history`;try{for(let r=0;r<e&&this.pages<t&&this.refs>0;r++){let e=new URLSearchParams({symbol:this.s.instId,limit:`1000`});this.s.market!==`spot`&&e.set(`productType`,`USDT-FUTURES`),this.lastId&&e.set(`idLessThan`,this.lastId),await _o(),r&&await new Promise(e=>setTimeout(e,Ts));let t=null;for(let r=0;r<3&&!t;r++)try{let i=await fetch(`${n}?${e}`);if(i.status===429){await new Promise(e=>setTimeout(e,800*(r+1)));continue}t=await i.json()}catch{await new Promise(e=>setTimeout(e,500*(r+1)))}let i=Array.isArray(t?.data)?t.data:[];if(!t){this.failed=!0;break}if(!i.length){this.done=!0;break}for(let e of i)this.add(String(e.tradeId),+e.ts,+e.price,+e.size,String(e.side).toLowerCase()===`buy`);if(this.lastId=String(i[i.length-1].tradeId),this.pages++,i.length<1e3){this.done=!0;break}this.emit()}}finally{this.loading=!1,this.emit()}}},Ds=new Map,Os=(e,t)=>`${e.id}|${t}`;function ks(e,t){let n=vt(e);if(!n)return null;if(He(n)!==`bitget`||n.market===`stock`)return`unsupported`;let r=Os(n,t),i=Ds.get(r);return i||(i=new Es(n,t),Ds.set(r,i)),i}var As=e=>{let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1?1:n<=2?2:n<=5?5:10)*t},js=e=>e>=1e6?(e/1e6).toFixed(1)+`M`:e>=1e4?(e/1e3).toFixed(0)+`K`:e>=1e3?(e/1e3).toFixed(1)+`K`:e>=100?e.toFixed(0):e>=10?e.toFixed(1):e>=1?e.toFixed(2):e>0?e.toPrecision(2):`0`,Ms=class{series=null;chart=null;req=null;bars=[];timeOf=e=>e;hidden=!1;ratio=3;data=null;onData=()=>this.req?.();lastAsk=0;zoomed=!1;attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate}detached(){this.bind(null),this.series=null,this.chart=null}bind(e){e!==this.data&&(this.data&&this.data!==`unsupported`&&(this.data.listeners.delete(this.onData),this.data.release()),this.data=e,e&&e!==`unsupported`&&(e.listeners.add(this.onData),e.retain()))}update(e,t,n,r,i){this.bars=t,this.timeOf=n,this.hidden=r;let a=+i?.inputs?.ratio;this.ratio=a>=1.1&&a<=20?a:3;let o=$n();if(this.bind(o.symbol?ks(o.symbol,o.ivMs):null),!this.zoomed&&this.chart&&this.data&&this.data!==`unsupported`){this.zoomed=!0;let e=this.chart.timeScale();e.options().barSpacing<40&&(e.applyOptions({barSpacing:64}),e.scrollToRealTime())}this.req?.()}paneViews(){return[{zOrder:()=>`top`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>{let n=this.series,r=this.chart,i=this.data;if(this.hidden||!n||!r||!this.bars.length)return;let a=r.options(),o=/^#?(0|1|2)/.test(String(a.layout?.background?.color||`#fff`).replace(`#`,``))||String(a.layout?.textColor||``).toLowerCase().startsWith(`#d`),s=n=>{e.font=`13px sans-serif`;let r=e.measureText(n).width+24,i=Math.max(8,(t.width-r)/2);e.fillStyle=o?`rgba(42,46,57,0.92)`:`rgba(255,255,255,0.94)`,e.strokeStyle=`rgba(41,98,255,0.6)`,e.lineWidth=1,e.beginPath(),e.roundRect?e.roundRect(i,54,r,26,13):e.rect(i,54,r,26),e.fill(),e.stroke(),e.fillStyle=o?`#D1D4DC`:`#131722`,e.textAlign=`left`,e.textBaseline=`middle`,e.fillText(n,i+12,67)},c=Number.isFinite(i&&i!==`unsupported`?i.oldest:NaN)?Math.max(0,Math.round((Date.now()-i.oldest)/6e4)):0;if(i===`unsupported`){s(`足跡圖目前只支援 Bitget 的加密貨幣（換成 Bitget 的商品就看得到）`);return}if(!i)return;let l=r.timeScale(),u=l.getVisibleLogicalRange();if(!u)return;let d=l.options().barSpacing,f=Math.max(0,Math.floor(u.from)),p=Math.min(this.bars.length-1,Math.ceil(u.to));if(d<34){if(d>=16){e.font=`10px sans-serif`,e.textAlign=`center`,e.textBaseline=`top`;for(let t=f;t<=p;t++){let r=this.bars[t],a=i.bars.get(r.time);if(!a)continue;let o=l.timeToCoordinate(this.timeOf(t)),s=n.priceToCoordinate(r.low);if(o==null||s==null)continue;let c=a.b-a.s;e.fillStyle=c>=0?`#089981`:`#F23645`,e.fillText((c>=0?`+`:`−`)+js(Math.abs(c)),o,s+4)}}s(i.loading?`足跡圖：載入成交中…（已抓最近 ${c} 分鐘）`:`足跡圖：把 K 線放大（每根夠寬）就會顯示每個價位的買賣量`);return}f<=p&&this.bars[f].time<i.oldest&&!i.loading&&!i.done&&Date.now()-this.lastAsk>1500&&(this.lastAsk=Date.now(),i.more(Cs));let m=n.coordinateToPrice(0),h=n.coordinateToPrice(100);if(m==null||h==null)return;let g=As(Math.abs(m-h)/100*13),_=Math.min(d*.92,220),v=_/2,y=String(a.layout?.background?.color||(o?`#131722`:`#ffffff`)),b=0;for(let t=f;t<=p;t++){let r=this.bars[t],a=i.bars.get(r.time);if(!a)continue;let s=r.time<i.oldest,c=l.timeToCoordinate(this.timeOf(t));if(c==null)continue;let u=new Map;for(let[e,t]of a.cells){let n=Math.floor(e/g)*g,r=u.get(n);r?(r.b+=t.b,r.s+=t.s):u.set(n,{b:t.b,s:t.s})}let d=0,f=NaN;for(let[e,t]of u){let n=t.b+t.s;n>d&&(d=n,f=e)}if(!d)continue;let p=n.priceToCoordinate(Math.max(...u.keys())+g),m=n.priceToCoordinate(Math.min(...u.keys()));if(p==null||m==null)continue;e.fillStyle=y,e.fillRect(c-v-1,p-1,_+2,m-p+2);let h=Math.abs((n.priceToCoordinate(g)??0)-(n.priceToCoordinate(0)??0)),x=Math.max(8,Math.min(12,h-3));e.font=`${x}px sans-serif`,e.textBaseline=`middle`;for(let[t,r]of u){let i=n.priceToCoordinate(t+g),a=n.priceToCoordinate(t);if(i==null||a==null)continue;let s=Math.max(1,a-i-1),l=(i+a)/2;if(e.fillStyle=`rgba(242,54,69,${(.08+.5*(r.s/d)).toFixed(3)})`,e.fillRect(c-v,i,v-.5,s),e.fillStyle=`rgba(8,153,129,${(.08+.5*(r.b/d)).toFixed(3)})`,e.fillRect(c+.5,i,v-.5,s),t===f&&(e.strokeStyle=`#F7A600`,e.lineWidth=1.5,e.strokeRect(c-v+.5,i+.5,_-1,s-1)),h>=9&&_>=50){let t=r.s>=this.ratio*Math.max(r.b,1e-12)&&r.s>0,n=r.b>=this.ratio*Math.max(r.s,1e-12)&&r.b>0;e.font=`${t?`bold `:``}${x}px sans-serif`,e.textAlign=`right`,e.fillStyle=t?`#F23645`:o?`#D1D4DC`:`#131722`,e.fillText(js(r.s),c-3,l),e.font=`${n?`bold `:``}${x}px sans-serif`,e.textAlign=`left`,e.fillStyle=n?`#089981`:o?`#D1D4DC`:`#131722`,e.fillText(js(r.b),c+3,l)}}let S=n.priceToCoordinate(r.open),C=n.priceToCoordinate(r.close),ee=n.priceToCoordinate(r.high),te=n.priceToCoordinate(r.low);if(S!=null&&C!=null&&ee!=null&&te!=null){let t=r.close>=r.open?`#089981`:`#F23645`,n=c-v-4;e.strokeStyle=t,e.lineWidth=1,e.beginPath(),e.moveTo(n,ee),e.lineTo(n,te),e.stroke(),e.fillStyle=t,e.fillRect(n-1.5,Math.min(S,C),3,Math.max(1,Math.abs(C-S)))}let w=a.b-a.s;e.font=`bold ${Math.min(12,Math.max(9,x))}px sans-serif`,e.textAlign=`center`,e.textBaseline=`top`,e.fillStyle=w>=0?`#089981`:`#F23645`,e.fillText(`Δ `+(w>=0?`+`:`−`)+js(Math.abs(w)),c,m+3),s&&(e.setLineDash([4,3]),e.strokeStyle=o?`rgba(209,212,220,0.6)`:`rgba(19,23,34,0.45)`,e.lineWidth=1,e.strokeRect(c-v-.5,p-.5,_+1,m-p+1),e.setLineDash([]),e.font=`10px sans-serif`,e.textBaseline=`bottom`,e.fillStyle=o?`#D1D4DC`:`#131722`,e.fillText(`部分`,c,p-2)),b++}i.loading?s(`足跡圖：載入成交中…（已抓最近 ${c} 分鐘）`):i.ivMs>9e5?s(`足跡圖：大週期只抓得到最近一段成交（虛線＝不完整），建議用 1～15 分鐘看`):!b&&i.failed&&s(`足跡圖：成交資料抓不到，等一下會再試`)})})}]}},Ns=[{id:`footprint`,name:[`足跡圖（訂單流）`,`足迹图（订单流）`,`Footprint (Order Flow)`],short:`Footprint`,cat:`volume`,overlay:!0,inputs:[{id:`ratio`,name:[`失衡倍數（一邊是另一邊的幾倍就上色）`,`失衡倍数`,`Imbalance ratio`],type:`float`,def:3,min:1.1,max:20,step:.1}],plots:[{id:`fp`,name:[`足跡圖`,`足迹图`,`Footprint`],type:`line`,color:`rgba(0,0,0,0)`,carrier:!0}],calc(e){return{fp:e.map(e=>e.close)}},prim:()=>new Ms}],Ps=e({OX_FRACTAL:()=>Bs,fractalMarks:()=>Fs});function Fs(e){let{ev:t,now:n}=Ga(e),r=Ja(t,!1,e).filter(e=>e.k!==`S`).map(e=>({i:e.i,hi:qa(e)}));return n&&r.push({...n,now:!0}),r}var Is=`#E08A00`,Ls=`#2962FF`,Rs=(e,t)=>{let n=/^rgba\((.+),([^,]+)\)$/.exec(e);return n?`rgba(${n[1]},${+n[2]*t})`:ja(e,t)},zs=(e,t,n)=>({...X(e,t,n),noWidth:!0}),Bs=[{id:`ox_fractal`,name:J(`頂底分型（OX 結構）`,`顶底分型（OX 结构）`,`Tops & Bottoms (OX Structure)`),short:`頂底分型`,kw:`頂分型 顶分型 分形 fractal`,cat:`trend`,overlay:!0,inputs:[],plots:[X(`top`,J(`頂的框`,`顶的框`,`Top box`),Is),X(`bot`,J(`底的框`,`底的框`,`Bottom box`),Ls),zs(`ttx`,J(`「頂」的字`,`「顶」的字`,`Top label`),Is),zs(`btx`,J(`「底」的字`,`「底」的字`,`Bottom label`),Ls),{...X(`tnow`,J(`還沒確認的頂（短橫線）`,`还没确认的顶（短横线）`,`Unconfirmed top (short line)`),Is),width:2},{...X(`bnow`,J(`還沒確認的底（短橫線）`,`还没确认的底（短横线）`,`Unconfirmed bottom (short line)`),Ls),width:2}],calc:e=>({__pine:Fs(e)}),prim:()=>new Na(`login`,J(`頂底分型`,`顶底分型`,`Tops & Bottoms`),(e,t)=>{let{c:n,W:r,bw:i,bars:a,sty:o}=e,s=Math.max(3.5,i+1),c=Math.max(2,Math.min(4,i)),l=0,u=t.length;for(;l<u;){let n=l+u>>1,r=e.X(t[n].i);r==null||r<-80?l=n+1:u=n}n.font=n.font.replace(/^\d+ \d+px/,`700 12px`);let d=[];for(let i=l;i<t.length;i++){let l=t[i],u=a[l.i],f=e.X(l.i);if(!u||f==null)continue;if(f-s>r)break;let p=e.Y(u.high),m=e.Y(u.low);if(p==null||m==null)continue;if(l.now){let e=o[l.hi?`tnow`:`bnow`];if(!e?.visible)continue;let t=Math.round(l.hi?p:m)+(e.width%2?.5:0);n.strokeStyle=e.color,n.lineWidth=e.width,n.beginPath(),n.moveTo(f-s,t),n.lineTo(f+s+28,t),n.stroke();continue}let h=o[l.hi?`top`:`bot`],g=o[l.hi?`ttx`:`btx`],_=Math.round(f-s)+.5,v=Math.round(Math.min(p,m)-c)+.5,y=Math.round(s*2),b=Math.round(Math.abs(m-p)+c*2);if(h?.visible&&(n.fillStyle=Rs(h.color,.16),n.fillRect(_,v,y,b),n.strokeStyle=h.color,n.lineWidth=h.width,n.strokeRect(_,v,y,b)),!g?.visible)continue;let x=l.hi&&v-8<56,S=x?_+y+10:f,C=x?v+8:l.hi?v-8:v+b+9;d.some(([e,t])=>Math.abs(e-S)<13&&Math.abs(t-C)<13)||(d.push([S,C]),n.fillStyle=g.color,n.textAlign=`center`,n.fillText(e.tx(l.hi?J(`頂`,`顶`,`T`):J(`底`,`底`,`B`)),S,C))}})}],Vs=e({OX_INDICATORS:()=>qs,engulfAt:()=>Gs,engulfMarks:()=>Ks}),Z=(e,t,n)=>[e,t,n],Hs=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),Us=(e,t,n,r,i=1,a={})=>({id:e,name:t,type:n,color:r,width:i,...a}),Ws=(e,t,n)=>({id:e,name:t,type:`text`,def:n});function Gs(e,t,n){let r=e[t-1],i=e[t];if(!r||!i)return 0;let a=r.close>r.open,o=r.close<r.open,s=i.close>i.open,c=i.close<i.open,l=n===`whole`;return s&&o&&i.open<=(l?r.low:r.close)&&i.close>=(l?r.high:r.open)?1:c&&a&&i.open>=(l?r.high:r.close)&&i.close<=(l?r.low:r.open)?-1:0}function Ks(e,t,n){let r=e.length,i=new Int8Array(r),a=0;for(let o=0;o<r;o++){let r=Math.abs(e[o].close-e[o].open);if(o>=1){let s=Gs(e,o,t),c=a/Math.min(o,20);s&&(!(n>0)||r>=c*n)&&(i[o]=s)}a+=r,o>=20&&(a-=Math.abs(e[o-20].close-e[o-20].open))}return i}var qs=[{id:`ox_engulf`,name:Z(`吞噬 K 線（紅吞／黑吞）`,`吞噬 K 线（红吞／黑吞）`,`Engulfing candles`),short:`吞噬`,cat:`trend`,overlay:!0,inputs:[{id:`mode`,name:Z(`怎麼算吞噬`,`怎么算吞噬`,`Rule`),type:`select`,def:`body`,options:[{v:`body`,n:Z(`實體蓋過前一根的實體`,`实体盖过前一根的实体`,`Body engulfs prior body`)},{v:`whole`,n:Z(`實體蓋過前一根整根（含影線）`,`实体盖过前一根整根（含影线）`,`Body engulfs prior full range`)}]},{id:`minBody`,name:Z(`吞噬那根的實體至少是平均的幾倍（0＝不篩）`,`吞噬那根的实体至少是平均的几倍（0＝不筛）`,`Min body vs 20-bar average (0 = off)`),type:`float`,def:1,min:0,max:10,step:.1},Hs(`bull`,Z(`標多頭吞噬`,`标多头吞噬`,`Mark bullish`),!0),Hs(`bear`,Z(`標空頭吞噬`,`标空头吞噬`,`Mark bearish`),!0),Ws(`bullText`,Z(`多頭吞噬寫什麼`,`多头吞噬写什么`,`Bullish label`),`紅吞`),Ws(`bearText`,Z(`空頭吞噬寫什麼`,`空头吞噬写什么`,`Bearish label`),`黑吞`)],plots:[Us(`bu`,Z(`多頭吞噬`,`多头吞噬`,`Bullish engulfing`),`line`,`#F23645`,1,{carrier:!0}),Us(`be`,Z(`空頭吞噬`,`空头吞噬`,`Bearish engulfing`),`line`,`#089981`,1,{carrier:!0})],calc(e,t){let n=e.length,r=Array(n).fill(NaN),i=Array(n).fill(NaN),a=Ks(e,String(t.mode),+t.minBody);for(let t=1;t<n;t++)a[t]>0?r[t]=e[t].low:a[t]<0&&(i[t]=e[t].high);return{bu:r,be:i}},shapes(e,t){let n={lines:[],labels:[]},r=String(t.bullText??`紅吞`),i=String(t.bearText??`黑吞`),a=Ks(e,String(t.mode),+t.minBody);for(let o=1;o<e.length;o++){let s=a[o],c=`▲\n${r}`,l=`${i}\n▼`;s>0&&t.bull&&n.labels.push({plot:`bu`,i:o,p:e[o].low,text:[c,c,c],pos:`below`}),s<0&&t.bear&&n.labels.push({plot:`be`,i:o,p:e[o].high,text:[l,l,l],pos:`above`})}return n}},{id:`ox_structure`,name:Z(`OX 結構（有效回調）`,`OX 结构（有效回调）`,`OX Structure (Valid Pullback)`),short:`OX結構`,cat:`trend`,overlay:!0,inputs:[Hs(`labels`,Z(`顯示文字（頂、底、平衡、轉向）`,`显示文字（顶、底、平衡、转向）`,`Show labels`),!1),Hs(`tent`,Z(`畫到最新還沒確認的那段`,`画到最新还没确认的那段`,`Draw the unconfirmed last leg`),!0)],plots:[Us(`st`,Z(`結構線`,`结构线`,`Structure`),`line`,`#E57373`,2,{carrier:!0}),Us(`lvl`,Z(`頂／底的橫線`,`顶／底的横线`,`Swing levels`),`line`,`#9598a1`,1,{carrier:!0,hidden:!0}),Us(`bal`,Z(`平衡（破最後一個底／頂）`,`平衡（破最后一个底／顶）`,`Balance`),`line`,`#f57c00`,1,{carrier:!0,hidden:!0}),Us(`turn`,Z(`轉向確認`,`转向确认`,`Turn confirmed`),`line`,`#9c27b0`,1,{carrier:!0,hidden:!0}),Us(`key`,Z(`關鍵位（破了就平衡）`,`关键位（破了就平衡）`,`Key level`),`step`,`#f57c00`,1,{hidden:!0})],calc(e,t){let n=e.length,r=Array(n).fill(NaN),{ev:i,key:a}=Ga(e),o=Ja(i,!!t.tent,e);for(let e=0;e+1<o.length;e++){let t=o[e],n=o[e+1];for(let e=t.i;e<=n.i;e++)r[e]=n.i===t.i?n.p:t.p+(n.p-t.p)*(e-t.i)/(n.i-t.i)}return{st:r,key:a}},shapes(e,t){let n=e.length,r={lines:[],labels:[]},{ev:i}=Ga(e);if(!i.length)return r;let a=Ja(i,!!t.tent,e),o=new Set(a);for(let e=0;e+1<a.length;e++){let t=a[e],n=a[e+1];r.lines.push({plot:`st`,i1:t.i,p1:t.p,i2:n.i,p2:n.p,style:n.tent?`dashed`:`solid`})}let s=a[a.length-1],c={};for(let e of i)(e.k===`B`||e.k===`T`)&&e.top!=null&&(c[e.top]=e.i);for(let e of i)e.k===`P`&&e.frm!=null&&c[e.frm]==null&&(c[e.frm]=e.i);for(let e of i){let i=e.d>0;if(e.k===`H`)r.lines.push({plot:`lvl`,i1:e.i,p1:e.p,i2:c[e.i]??n-1,p2:e.p,style:`dashed`}),t.labels&&o.has(e)&&r.labels.push({plot:`st`,i:e.i,p:e.p,text:i?Z(`頂`,`顶`,`H`):Z(`底`,`底`,`L`),pos:i?`above`:`below`});else if(e.k===`L`){if(e.tent&&!t.tent)continue;t.labels&&o.has(e)&&r.labels.push({plot:`st`,i:e.i,p:e.p,text:e.tent?i?Z(`回調中`,`回调中`,`pullback`):Z(`反彈中`,`反弹中`,`bounce`):i?Z(`底`,`底`,`L`):Z(`頂`,`顶`,`H`),pos:i?`below`:`above`})}else e.k===`S`?t.labels&&o.has(e)&&r.labels.push({plot:`st`,i:e.i,p:e.p,text:Z(`起點`,`起点`,`Start`),pos:i?`below`:`above`}):e.k===`P`?(r.lines.push({plot:`bal`,i1:e.frm??e.i,p1:e.p,i2:e.i,p2:e.p,style:`dashed`}),t.labels&&r.labels.push({plot:`bal`,i:e.i,p:e.p,text:Z(`平衡`,`平衡`,`Balance`),pos:i?`below`:`above`,pri:2})):e.k===`T`?(r.lines.push({plot:`turn`,i1:e.frm??e.i,p1:e.p,i2:e.i,p2:e.p,style:`dashed`}),t.labels&&r.labels.push({plot:`turn`,i:e.i,p:e.p,text:i?Z(`轉空`,`转空`,`Turn ↓`):Z(`轉多`,`转多`,`Turn ↑`),pos:i?`below`:`above`,pri:3})):e.k===`M`&&t.tent&&s&&r.lines.push({plot:`st`,i1:s.i,p1:s.p,i2:e.i,p2:e.p,style:`dashed`})}return r}}],Js=e({SMC_OB_INDICATORS:()=>nc,findOrderBlocks:()=>Ys}),Q=(e,t,n)=>[e,t,n];function Ys(e,t){let n=e.length,r=e.map(e=>e.high),i=e.map(e=>e.low),a=Math.max(2,Math.min(50,Math.round(t.swing)||5)),o=rn(r,a,a),s=an(i,a,a),c=Xt(e,14),l=[],u=new Set,d=[],f=[],p=null,m=null,h=(e,t,n)=>{for(let r=e.length-1;r>=0;r--){let i=e[r];if(i.i<t&&i.i+a<=n)return i}return null},g=(a,o,s,c)=>{let p=-1;for(let e=o+1;e<=s;e++)(p<0||(a===1?i[e]<i[p]:r[e]>r[p]))&&(p=e);if(p<0)return;let m=h(a===1?f:d,p,s);if(!m||(a===1?!(i[p]<m.p):!(r[p]>m.p)))return;let g=!1;for(let n=p;n<=Math.min(s,p+Math.max(0,t.reclaim));n++)if(a===1?e[n].close>m.p:e[n].close<m.p){g=!0;break}if(!g)return;let _=-1;for(let e=p+2;e<=Math.min(s+1,n-1);e++)if(a===1?i[e]>r[e-2]:r[e]<i[e-2]){_=e;break}if(_<0)return;let v=-1;for(let t=Math.min(p+3,_-2);t>=Math.max(o+1,p-3);t--){let n=e[t];if(a===1?n.close<n.open:n.close>n.open){v=t;break}}v<0||u.has(v)||(u.add(v),l.push({dir:a,j:v,top:r[v],bot:i[v],hI:o,m:p,sweepI:m.i,sweepP:m.p,b:s,bosP:c,c:Math.max(s,_),end:n-1,used:!1}))};for(let t=0;t<n;t++){if(o[t]===o[t]){let e={i:t-a,p:o[t]};d.push(e),p={...e,broken:!1}}if(s[t]===s[t]){let e={i:t-a,p:s[t]};f.push(e),m={...e,broken:!1}}let n=e[t].close;p&&!p.broken&&n>p.p&&(p.broken=!0,g(1,p.i,t,p.p)),m&&!m.broken&&n<m.p&&(m.broken=!0,g(-1,m.i,t,m.p))}let _={n:0,win:0,loss:0,part:0,open:0,sumR:0};for(let a of l){let o=a.dir,s=-1;for(let e=a.c+1;e<n;e++)if(o===1?i[e]<=a.top:r[e]>=a.bot){s=e;break}if(s<0)continue;a.end=s,a.used=!0;let l=(c[a.c]===c[a.c]?c[a.c]:0)*Math.max(0,t.buf),u=o===1?i[a.m]-l:r[a.m]+l,d=e[s].open,f=o===1?Math.min(a.top,d):Math.max(a.bot,d);if(o===1?f<=u:f>=u){a.trade={t:s,e:f,s:u,t1:NaN,t2:NaN,t1Hit:-1,exit:s,r:null,status:`gap`};continue}let p=Math.abs(f-u),m=f+o*p*Math.max(.5,t.rr),h=o===1?-1/0:1/0;for(let e=a.b;e<s;e++)h=o===1?Math.max(h,r[e]):Math.min(h,i[e]);let g=o===1?h>f:h<f,v,y;g?(o===1?h<m:h>m)?(v=h,y=m):(v=m,y=h):(v=m,y=m);let b={t:s,e:f,s:u,t1:v,t2:y,t1Hit:-1,exit:n-1,r:null,status:`open`},x=e=>o*(e-f)/p,S=v===y;for(let e=s;e<n;e++){let t=i[e],n=r[e];if(o===1?t<=u:n>=u){b.exit=e,b.t1Hit>=0?(b.r=.5*x(v)-.5,b.status=b.r>0?`part`:`loss`):(b.r=-1,b.status=`loss`);break}if(e===s)continue;let a=e=>o===1?n>=e:t<=e;if(b.t1Hit<0&&a(v)){if(S){b.exit=e,b.r=x(v),b.status=`win`,b.t1Hit=e;break}b.t1Hit=e}if(b.t1Hit>=0&&!S&&a(y)){b.exit=e,b.r=.5*x(v)+.5*x(y),b.status=`win`;break}}a.trade=b,_.n++,b.status===`win`?_.win++:b.status===`loss`?_.loss++:b.status===`part`?_.part++:_.open++,b.r!=null&&(_.sumR+=b.r)}return{zones:l,stats:_}}var Xs=(e,t)=>{let n=/^#?([0-9a-f]{6})$/i.exec(e||``);if(!n)return e;let r=parseInt(n[1],16);return`rgba(${r>>16&255},${r>>8&255},${r&255},${t})`},Zs=class{series=null;chart=null;req=null;data=null;bars=[];timeOf=()=>0;hidden=!1;inp={};sty={};unsub=null;attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate,this.unsub=Ui.subscribe(()=>this.req?.()),Zi()}detached(){this.series=null,this.unsub?.(),this.unsub=null}update(e,t,n,r,i,a){this.data=e||null,this.bars=t,this.timeOf=n,this.hidden=r,this.inp={...Object.fromEntries(a.inputs.map(e=>[e.id,e.def])),...i?.inputs||{}};let o={};for(let e of a.plots){let t=i?.plots?.[e.id]||{};o[e.id]={color:t.color||e.color,width:t.width??e.width??1,visible:!r&&(t.visible??!e.hidden)}}this.sty=o,this.req?.()}paneViews(){return[{zOrder:()=>`normal`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>{let n=this.series,r=this.chart;if(!n||!r||this.hidden)return;let i=n;{let e=Cr(r,n);e&&(i=e)}let o=a(),s=o===`zh-CN`?1:o===`en`?2:0,c=e=>e[s]||e[0],l=t.width;if(e.save(),e.font=`600 11px -apple-system, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif`,e.textBaseline=`middle`,!Wi()){if(Ui.getState().on===!1){let t=c(Q(`SMC OB 進出尚未開通｜到 LINE 官方開通`,`SMC OB 进出尚未开通｜到 LINE 官方开通`,`SMC OB Entries is not enabled yet`));e.font=`600 12px -apple-system, "PingFang TC", "Microsoft JhengHei", "Noto Sans TC", system-ui, sans-serif`;let n=e.measureText(t).width+24,r=Math.max(8,(l-n)/2),i=l<600?76:44;e.fillStyle=`rgba(19,23,34,.86)`,e.beginPath(),e.roundRect?e.roundRect(r,i-13,n,26,6):e.rect(r,i-13,n,26),e.fill(),e.fillStyle=`#fff`,e.textAlign=`left`,e.fillText(t,r+12,i)}e.restore();return}let u=this.data;if(!u){e.restore();return}let d=r.timeScale(),f=new Map,p=e=>{let t=f.get(e);return t===void 0&&(t=d.timeToCoordinate(this.timeOf(e)),f.set(e,t)),t},m=e=>i.priceToCoordinate(e),h=Math.max(1,(d.options().barSpacing||6)/2),g=Math.max(1,Math.min(500,Math.round(+this.inp.keep)||20)),_=u.zones.slice(-g),v=this.inp.trades!==!1,y=this.inp.sweep!==!1,b=this.sty,x=(t,n,r,i,a,o)=>{let s=p(t),c=p(n),u=m(r);s==null||c==null||u==null||s<0&&c<0||s>l&&c>l||(e.strokeStyle=i,e.lineWidth=1,e.setLineDash(a),e.beginPath(),e.moveTo(s,Math.round(u)+.5),e.lineTo(c+h,Math.round(u)+.5),e.stroke(),e.setLineDash([]),o&&(e.fillStyle=i,e.textAlign=`left`,e.fillText(o,c+h+3,u)))};for(let t of _){let n=b[t.dir===1?`bull`:`bear`];if(!n?.visible)continue;let r=p(t.j),i=p(t.end),a=m(t.top),o=m(t.bot);if(r==null||i==null||a==null||o==null||i+h<0||r-h>l)continue;let s=r-h,u=(t.used?i:Math.max(i,l))+(t.used?h:0);e.fillStyle=Xs(n.color,t.used?.08:.16),e.fillRect(s,Math.min(a,o),u-s,Math.abs(o-a)||1),e.strokeStyle=Xs(n.color,t.used?.45:.9),e.lineWidth=1,e.setLineDash(t.used?[4,3]:[]),e.strokeRect(Math.round(s)+.5,Math.round(Math.min(a,o))+.5,Math.round(u-s),Math.round(Math.abs(o-a))||1),e.setLineDash([]),e.fillStyle=n.color,e.textAlign=`left`,e.fillText(`OB`,s+3,(t.dir===1?Math.min(a,o):Math.max(a,o))+(t.dir===1?-7:8));let d=b.sweep;if(y&&d?.visible){let n=p(t.sweepI),r=p(t.m),i=m(t.sweepP);if(n!=null&&r!=null&&i!=null){e.strokeStyle=d.color,e.lineWidth=1,e.setLineDash([2,3]),e.beginPath(),e.moveTo(n,Math.round(i)+.5),e.lineTo(r+h,Math.round(i)+.5),e.stroke(),e.setLineDash([]);let a=m(t.dir===1?this.bars[t.m].low:this.bars[t.m].high);a!=null&&(e.fillStyle=d.color,e.textAlign=`center`,e.fillText(c(Q(`掃`,`扫`,`Sweep`)),r,a+(t.dir===1?10:-10)))}}let f=b.bos;f?.visible&&x(t.hI,t.b,t.bosP,f.color,[],`BOS`);let g=t.trade;if(!v||!g)continue;let _=g.status===`open`?this.bars.length-1:g.exit;if(g.status===`gap`){let n=p(g.t),r=m(g.e);n!=null&&r!=null&&(e.fillStyle=b.entry.color,e.textAlign=`center`,e.fillText(c(Q(`跳空作廢`,`跳空作废`,`Gap, skipped`)),n,r+(t.dir===1?12:-12)));continue}b.entry?.visible&&x(g.t,_,g.e,b.entry.color,[],c(Q(`進`,`进`,`In`))),b.stop?.visible&&x(g.t,_,g.s,b.stop.color,[4,3],c(Q(`損`,`损`,`SL`))),b.target?.visible&&(g.t1===g.t2?x(g.t,_,g.t1,b.target.color,[4,3],c(Q(`盈`,`盈`,`TP`))):(x(g.t,g.t1Hit>=0?g.t1Hit:_,g.t1,b.target.color,[4,3],c(Q(`盈1`,`盈1`,`TP1`))),x(g.t,_,g.t2,b.target.color,[4,3],c(Q(`盈2`,`盈2`,`TP2`)))));let S=p(g.t),C=m(g.e);if(S!=null&&C!=null&&(e.fillStyle=b.entry.color,e.beginPath(),t.dir===1?(e.moveTo(S,C+2),e.lineTo(S-4,C+9),e.lineTo(S+4,C+9)):(e.moveTo(S,C-2),e.lineTo(S-4,C-9),e.lineTo(S+4,C-9)),e.closePath(),e.fill()),g.r!=null){let n=p(g.exit),r=m(g.status===`win`?g.t1===g.t2?g.t1:g.t2:g.s);if(n!=null&&r!=null){let i=(g.r>=0?`+`:``)+g.r.toFixed(1)+`R`;e.font=`600 11px -apple-system, "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif`;let a=e.measureText(i).width+8,o=g.r>=0==(t.dir===1)?r-16:r+4;e.fillStyle=g.r>=0?b.target.color:b.stop.color,e.fillRect(n-a/2,o,a,14),e.fillStyle=`#fff`,e.textAlign=`center`,e.fillText(i,n,o+7)}}}if(this.inp.stats!==!1&&u.stats.n){let t=u.stats,n=t.win+t.loss+t.part,r=n?Math.round((t.win+t.part)/n*100):0,i=[c(Q(`SMC OB 進出`,`SMC OB 进出`,`SMC OB Entries`)),c(Q(`交易 ${t.n}　勝率 ${r}%`,`交易 ${t.n}　胜率 ${r}%`,`Trades ${t.n}  Win ${r}%`)),c(Q(`累計 ${t.sumR>=0?`+`:``}${t.sumR.toFixed(1)}R`,`累计 ${t.sumR>=0?`+`:``}${t.sumR.toFixed(1)}R`,`Total ${t.sumR>=0?`+`:``}${t.sumR.toFixed(1)}R`))+(t.open?c(Q(`　進行中 ${t.open}`,`　进行中 ${t.open}`,`  Open ${t.open}`)):``)];e.font=`500 11px -apple-system, "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif`;let a=Math.max(...i.map(t=>e.measureText(t).width))+16,o=i.length*16+8,s=l<600,d=s?8:l-a-64,f=s?64:8;(s||d>120)&&(e.fillStyle=`rgba(128,128,128,.10)`,e.fillRect(d,f,a,o),e.fillStyle=b.entry?.color||`#787b86`,e.textAlign=`left`,i.forEach((t,n)=>e.fillText(t,d+8,f+12+n*16)))}e.restore()})})}]}},Qs=(e,t,n,r,i,a)=>({id:e,name:t,type:`int`,def:n,min:r,max:i,tooltip:a}),$s=(e,t,n,r,i,a,o)=>({id:e,name:t,type:`float`,def:n,min:r,max:i,step:a,tooltip:o}),ec=(e,t,n)=>({id:e,name:t,type:`bool`,def:n}),tc=(e,t,n,r=!1)=>({id:e,name:t,type:`line`,color:n,width:1,carrier:!0,hidden:r}),nc=[{id:`ox_smc_ob`,name:Q(`SMC 訂單塊 OB 進出`,`SMC 订单块 OB 进出`,`SMC Order Block Entries`),short:`OB`,cat:`trend`,overlay:!0,inputs:[Qs(`swing`,Q(`擺盪點左右根數`,`摆荡点左右根数`,`Swing length`),5,2,50,`前高前低要左右各幾根比它低（高）才算`),Qs(`reclaim`,Q(`掃單後幾根內要收回`,`扫单后几根内要收回`,`Reclaim within bars`),3,0,10,`影線刺破前高低後，幾根 K 內收盤要收回來才算掃單`),$s(`buf`,Q(`止損緩衝（ATR 倍數）`,`止损缓冲（ATR 倍数）`,`Stop buffer (×ATR)`),.1,0,2,.05),$s(`rr`,Q(`第一目標（R 倍數）`,`第一目标（R 倍数）`,`Target (R multiple)`),2,.5,10,.5),Qs(`keep`,Q(`最多顯示幾個 OB`,`最多显示几个 OB`,`Max OBs shown`),20,1,500),ec(`trades`,Q(`顯示進出場`,`显示进出场`,`Show trades`),!0),ec(`sweep`,Q(`顯示掃單`,`显示扫单`,`Show sweeps`),!0),ec(`stats`,Q(`顯示統計`,`显示统计`,`Show stats`),!0)],plots:[tc(`bull`,Q(`看漲 OB`,`看涨 OB`,`Bullish OB`),`#089981`),tc(`bear`,Q(`看跌 OB`,`看跌 OB`,`Bearish OB`),`#F23645`),tc(`entry`,Q(`進場`,`进场`,`Entry`),`#787b86`),tc(`stop`,Q(`止損`,`止损`,`Stop`),`#F23645`),tc(`target`,Q(`目標`,`目标`,`Targets`),`#089981`),tc(`sweep`,Q(`掃單`,`扫单`,`Sweep`),`#9598a1`),tc(`bos`,Q(`破結構 BOS`,`破结构 BOS`,`BOS`),`#9598a1`)],calc(e,t){return{__pine:Ys(e,{swing:+t.swing||5,buf:+t.buf,rr:+t.rr||2,reclaim:t.reclaim==null?3:+t.reclaim})}},prim:()=>new Zs}],rc=e({SMC_BREAKER_INDICATORS:()=>oc,findBreakers:()=>ac});function ic(e,t){let n=e.length,r=e.map(e=>e.high),i=e.map(e=>e.low),{highs:a,lows:o}=Pa(r,i,t),s=[],c=new Set,l=0,u=0,d=null,f=null;for(let t=0;t<n;t++){for(;l<a.length&&a[l].c<=t;)d={i:a[l].i,p:a[l].p,broken:!1},l++;for(;u<o.length&&o[u].c<=t;)f={i:o[u].i,p:o[u].p,broken:!1},u++;let n=e[t].close,p=(n,a)=>{let o=-1;for(let e=a+1;e<=t;e++)(o<0||(n===1?i[e]<i[o]:r[e]>r[o]))&&(o=e);if(!(o<0))for(let l=Math.min(o+2,t);l>=Math.max(a,o-3);l--){let a=e[l];if(n===1?a.close<a.open:a.close>a.open){c.has(l)||(c.add(l),s.push({dir:n,j:l,top:r[l],bot:i[l],born:t}));return}}};d&&!d.broken&&n>d.p&&(d.broken=!0,p(1,d.i)),f&&!f.broken&&n<f.p&&(f.broken=!0,p(-1,f.i))}return s}function ac(e,t){let n=e.length,r=[],i=[];if(n<20)return{list:r,stats:Aa(i)};let a=Math.max(2,Math.min(50,Math.round(t.swing)||5)),o=e.map(e=>e.high),s=e.map(e=>e.low),c=Xt(e,14),l=t.src===`strict`?Ys(e,{swing:a,buf:0,rr:2,reclaim:3}).zones.map(e=>({dir:e.dir,j:e.j,top:e.top,bot:e.bot,born:e.c})):ic(e,a),u=Math.max(5,Math.round(t.wait)||150);for(let a of l){let l=-1;for(let t=a.born+1;t<n;t++)if(a.dir===1?e[t].close<a.bot:e[t].close>a.top){l=t;break}if(l<0)continue;let d=a.dir===1?-1:1,f={dir:d,j:a.j,top:a.top,bot:a.bot,born:a.born,flip:l,end:-1};r.push(f);let p=-1;for(let e=l+1;e<n&&e<=l+u;e++)if(d===-1?o[e]>=f.bot:s[e]<=f.top){p=e;break}if(p<0){l+u<n&&(f.end=l+u);continue}f.end=p;let m=(c[l]===c[l]?c[l]:0)*Math.max(0,t.buf),h=e[p].open,g=d===-1?Math.max(f.bot,h):Math.min(f.top,h),_=d===-1?f.top+m:f.bot-m,v=Math.abs(g-_),y=d===-1?1/0:-1/0;for(let e=l;e<p;e++)y=d===-1?Math.min(y,s[e]):Math.max(y,o[e]);let b=ka(e,d,p,g,_,g+d*v*Math.max(.5,t.rr||2),y,!1);f.trade=b,i.push(b)}return{list:r,stats:Aa(i)}}var oc=[{id:`ox_breaker`,name:ba(J(`破壞塊 Breaker 進出`,`破坏块 Breaker 进出`,`Breaker Block Entries`)),short:`BRK`,cat:`trend`,overlay:!0,inputs:[ha(`src`,J(`訂單塊怎麼認`,`订单块怎么认`,`Order block rule`),`basic`,[{v:`basic`,n:J(`一般：破結構前最後一根反向 K`,`一般：破结构前最后一根反向 K`,`Basic: last opposite candle before BOS`)},{v:`strict`,n:J(`最嚴：掃流動性＋FVG＋破結構`,`最严：扫流动性＋FVG＋破结构`,`Strict: sweep + FVG + BOS`)}]),Y(`swing`,J(`擺盪點左右根數`,`摆荡点左右根数`,`Swing length`),5,2,50),Y(`wait`,J(`翻轉後最多等幾根`,`翻转后最多等几根`,`Max bars to wait`),150,5,1e3),pa(`buf`,J(`止損緩衝（ATR 倍數）`,`止损缓冲（ATR 倍数）`,`Stop buffer (×ATR)`),.1,0,2,.05),pa(`rr`,J(`第一目標（R 倍數）`,`第一目标（R 倍数）`,`Target (R multiple)`),2,.5,10,.5),Y(`keep`,J(`最多顯示幾個`,`最多显示几个`,`Max shown`),12,1,300),ma(`trades`,J(`顯示進出場`,`显示进出场`,`Show trades`),!0),ma(`stats`,J(`顯示統計`,`显示统计`,`Show stats`),!0)],plots:[X(`bull`,J(`看漲破壞塊`,`看涨破坏块`,`Bullish breaker`),ga),X(`bear`,J(`看跌破壞塊`,`看跌破坏块`,`Bearish breaker`),_a),X(`entry`,J(`進場`,`进场`,`Entry`),va),X(`stop`,J(`止損`,`止损`,`Stop`),_a),X(`target`,J(`目標`,`目标`,`Targets`),ga)],calc(e,t){return{__pine:ac(e,{src:t.src,swing:+t.swing,buf:+t.buf,rr:+t.rr||2,wait:+t.wait})}},prim:()=>new Na(`login`,J(`破壞塊`,`破坏块`,`Breaker`),(e,t)=>{let n=Math.max(1,Math.min(300,Math.round(+e.inp.keep)||12));for(let r of t.list.slice().sort((e,t)=>e.flip-t.flip).slice(-n)){let t=e.sty[r.dir===1?`bull`:`bear`];if(!t?.visible)continue;let n=r.end<0;e.box(r.j,r.flip,r.top,r.bot,t.color,{alpha:.04,dash:!0}),e.box(r.flip,r.end,r.top,r.bot,t.color,{alpha:n?.15:.08,dash:!n,label:e.tx(J(`破壞塊`,`破坏块`,`Breaker`)),labelPos:r.dir===1?`bottom`:`top`}),r.trade&&e.inp.trades!==!1&&e.trade(r.trade)}e.stats(J(`破壞塊`,`破坏块`,`Breaker`),t.stats)})}],sc=e({SMC_FVG_INDICATORS:()=>mc,findFvgs:()=>cc});function cc(e,t,n=3){let r=e.length,i=Xt(e,14),a=[],o=Math.max(1,Math.min(3,Math.round(n)||3));for(let n=0;n<r-2;){let s=null;for(let a=o;a>=1&&!s;a--){let o=n+a+1;if(o>=r)continue;let c=(i[o]===i[o]?i[o]:0)*Math.max(0,t),l=e[n],u=e[o];u.low>l.high&&u.low-l.high>=c?s={dir:1,a:n,k:o,top:u.low,bot:l.high,fill:u.low,full:-1,inv:-1,end:-1}:u.high<l.low&&l.low-u.high>=c&&(s={dir:-1,a:n,k:o,top:l.low,bot:u.high,fill:u.high,full:-1,inv:-1,end:-1})}s?(a.push(s),n=s.k):n++}for(let t of a)for(let n=t.k+1;n<r;n++){let r=e[n];if(t.inv<0)t.dir===1?(t.fill=Math.min(t.fill,Math.max(r.low,t.bot)),t.full<0&&t.fill<=t.bot&&(t.full=n),r.close<t.bot&&(t.inv=n)):(t.fill=Math.max(t.fill,Math.min(r.high,t.top)),t.full<0&&t.fill>=t.top&&(t.full=n),r.close>t.top&&(t.inv=n));else if(t.dir===1?r.close>t.top:r.close<t.bot){t.end=n;break}}return a}var lc=()=>Y(`mid`,J(`中間最多幾根 K`,`中间最多几根 K`,`Max middle candles`),3,1,3),uc=()=>pa(`min`,J(`缺口至少幾倍 ATR`,`缺口至少几倍 ATR`,`Min size (×ATR)`),.2,0,3,.05),dc=()=>ma(`ce`,J(`顯示中線（CE）`,`显示中线（CE）`,`Show midline (CE)`),!0),fc=(e,t)=>({__pine:cc(e,+t.min,t.mid==null?3:+t.mid)}),pc=(e,t,n,r,i,a)=>{if(e.inp.ce===!1||!e.sty.ce?.visible)return;let o=(t.top+t.bot)/2;o<i&&o>a&&e.hline(n,r,o,e.sty.ce.color,[2,3])},mc=[{id:`ox_fvg`,name:ba(J(`FVG 失衡區`,`FVG 失衡区`,`Fair Value Gaps`)),short:`FVG`,cat:`trend`,overlay:!0,inputs:[lc(),uc(),Y(`keep`,J(`最多顯示幾個`,`最多显示几个`,`Max shown`),30,1,500),ma(`extend`,J(`往右延伸到補滿`,`往右延伸到补满`,`Extend right until filled`),!1),dc()],plots:[X(`bull`,J(`看漲 FVG`,`看涨 FVG`,`Bullish FVG`),ga),X(`bear`,J(`看跌 FVG`,`看跌 FVG`,`Bearish FVG`),_a),X(`ce`,J(`中線`,`中线`,`Midline`),ya)],calc:fc,prim:()=>new Na(`login`,J(`FVG`,`FVG`,`FVG`),(e,t)=>{let n=Math.max(1,Math.min(500,Math.round(+e.inp.keep)||30));if(e.inp.extend!==!0)for(let r of t.slice(-n)){let t=e.sty[r.dir===1?`bull`:`bear`];if(!t?.visible)continue;let n=r.a+1,i=r.k-1,a=r.full>=0||r.inv>=0;e.box(n,i,r.top,r.bot,t.color,{alpha:a?.06:.18,dash:a}),pc(e,r,n,i,r.top,r.bot)}else for(let r of t.filter(e=>e.full<0&&e.inv<0).slice(-n)){let t=e.sty[r.dir===1?`bull`:`bear`];if(!t?.visible)continue;let n=r.dir===1?r.fill:r.top,i=r.dir===1?r.bot:r.fill;n>i&&(e.box(r.a+1,-1,n,i,t.color,{alpha:.13,label:`FVG`,labelPos:r.dir===1?`bottom`:`top`}),pc(e,r,r.a+1,-1,n,i))}})},{id:`ox_ifvg`,name:ba(J(`IFVG 反轉失衡區`,`IFVG 反转失衡区`,`Inversion Fair Value Gaps`)),short:`IFVG`,cat:`trend`,overlay:!0,inputs:[lc(),uc(),Y(`keep`,J(`最多顯示幾個`,`最多显示几个`,`Max shown`),20,1,500),ma(`extend`,J(`從翻轉那根往右延伸`,`从翻转那根往右延伸`,`Extend right from the flip`),!1),dc()],plots:[X(`bull`,J(`看漲 IFVG（支撐）`,`看涨 IFVG（支撑）`,`Bullish IFVG (support)`),`#2962FF`),X(`bear`,J(`看跌 IFVG（壓力）`,`看跌 IFVG（压力）`,`Bearish IFVG (resistance)`),`#9C27B0`),X(`ce`,J(`中線`,`中线`,`Midline`),ya)],calc:fc,prim:()=>new Na(`login`,J(`IFVG`,`IFVG`,`IFVG`),(e,t)=>{let n=Math.max(1,Math.min(500,Math.round(+e.inp.keep)||20)),r=e.inp.extend===!0;for(let i of t.filter(e=>e.inv>=0&&(!r||e.end<0)).slice(-n)){let t=e.sty[i.dir===1?`bear`:`bull`];if(!t?.visible)continue;let n=r?i.inv:i.a+1,a=r?-1:i.k-1,o=!r&&i.end>=0;e.box(n,a,i.top,i.bot,t.color,{alpha:o?.06:.18,dash:o,label:r?`IFVG`:void 0,labelPos:i.dir===1?`top`:`bottom`}),pc(e,i,n,a,i.top,i.bot)}})}],hc=e({SMC_OTE_INDICATORS:()=>vc,findLeg:()=>gc});function gc(e,t){let n=e.length;if(n<t*2+3)return null;let r=e.map(e=>e.high),i=e.map(e=>e.low),{highs:a,lows:o}=Pa(r,i,Math.max(2,Math.round(t)||10)),s=a[a.length-1],c=o[o.length-1];if(!s||!c)return null;let l=(e,t)=>{let a=e;for(let o=e;o<n;o++)(t===1?r[o]>r[a]:i[o]<i[a])&&(a=o);return a},u;if(c.i<s.i){let e=l(c.i,1);u={dir:1,i0:c.i,i1:e,lo:i[c.i],hi:r[e]}}else{let e=l(s.i,-1);u={dir:-1,i0:s.i,i1:e,hi:r[s.i],lo:i[e]}}for(let t=u.i1+1;t<n;t++){let n=e[t].close;if(u.dir===1?n<u.lo:n>u.hi){let e=u.i1,n=l(e,u.dir===1?-1:1);u=u.dir===1?{dir:-1,i0:e,i1:n,hi:r[e],lo:i[n]}:{dir:1,i0:e,i1:n,lo:i[e],hi:r[n]},t=u.i1}}return u.hi>u.lo?u:null}var _c=()=>Y(`len`,J(`擺盪點左右根數`,`摆荡点左右根数`,`Swing length`),10,2,100),vc=[{id:`ox_pd`,name:ba(J(`溢價折價區`,`溢价折价区`,`Premium / Discount Zones`)),short:`溢折`,cat:`trend`,overlay:!0,inputs:[_c()],plots:[X(`prem`,J(`溢價區`,`溢价区`,`Premium`),_a),X(`disc`,J(`折價區`,`折价区`,`Discount`),ga),X(`mid`,J(`50% 線`,`50% 线`,`Equilibrium`),ya)],calc(e,t){return{__pine:gc(e,+t.len)}},prim:()=>new Na(`login`,J(`溢價折價`,`溢价折价`,`Premium/Discount`),(e,t)=>{if(!t)return;let n=(t.hi+t.lo)/2,r=Math.min(t.i0,t.i1),i=e.sty.prem,a=e.sty.disc,o=e.sty.mid;i?.visible&&e.box(r,-1,t.hi,n,i.color,{alpha:.07,label:e.tx(J(`溢價區`,`溢价区`,`Premium`)),labelPos:`top`}),a?.visible&&e.box(r,-1,n,t.lo,a.color,{alpha:.07,label:e.tx(J(`折價區`,`折价区`,`Discount`)),labelPos:`bottom`}),o?.visible&&(e.hline(r,-1,n,o.color,[4,3]),e.text(r,n,`50%`,o.color,-7,`left`))})},{id:`ox_ote`,name:ba(J(`OTE 最佳進場區`,`OTE 最佳进场区`,`OTE (Optimal Trade Entry)`)),short:`OTE`,cat:`trend`,overlay:!0,inputs:[_c()],plots:[X(`otec`,J(`OTE`,`OTE`,`OTE`),`#F7A600`)],calc(e,t){return{__pine:gc(e,+t.len)}},prim:()=>new Na(`login`,J(`OTE`,`OTE`,`OTE`),(e,t)=>{let n=e.sty.otec;if(!t||!n?.visible)return;let r=t.hi-t.lo,i=t.dir===1,a=e=>i?t.hi-r*e:t.lo+r*e,o=a(.62),s=a(.79),c=a(.705),l=e.Y(o),u=e.Y(s),d=l!=null&&u!=null&&Math.abs(l-u)>=40;e.box(t.i1,-1,Math.max(o,s),Math.min(o,s),n.color,{alpha:.16,label:d?void 0:`OTE 0.62–0.79`,labelPos:i?`bottom`:`top`}),e.hline(t.i1,-1,c,n.color,[2,2]),d&&(e.text(t.i1,o,`OTE 0.62`,n.color,i?-7:7,`left`),e.text(t.i1,c,`0.705`,n.color,-7,`left`),e.text(t.i1,s,`0.79`,n.color,i?8:-8,`left`))})}],yc=e({SMC_SNR_INDICATORS:()=>Sc,findSrZones:()=>xc}),bc={36e5:`1H`,144e5:`4H`,864e5:`1D`,6048e5:`1W`};function xc(e,t,n){let r=e.length,i=Da(n.htf,t,e.length),a=Oa(e,i,t),o=a.bars,s=o.length,c=Xt(o,14),l=Math.max(1,Math.min(20,Math.round(n.swing)||3)),u=Pa(o.map(e=>e.high),o.map(e=>e.low),l),d=[],f=e=>e<s&&a.closed[e]?a.end[e]+1:1/0,p=e=>c[e]===c[e]?c[e]:Math.abs(o[e].high-o[e].low),m=e=>e.close>e.open,h=e=>e.close<e.open,g=t=>{if(!(t.born<r)||!(t.top>t.bot))return;let n=d.find(e=>e.dir===t.dir&&e.born<=t.born&&e.top>=t.bot&&e.bot<=t.top&&(e.broke<0||e.broke>t.born));if(n){n.hits++;return}let i=-1;for(let n=t.born;n<r;n++){let r=e[n].close;if(t.dir===1?r<t.bot:r>t.top){i=n;break}}d.push({...t,end:-1,touch:-1,broke:i,hits:1})},_=[];if(n.mode===`wick`){for(let e of u.highs){let t=o[e.i],n=Math.max(t.open,t.close);_.push({born:f(e.i+l),f:()=>g({dir:-1,kind:`W`,top:t.high,bot:Math.min(n,t.high-.1*p(e.i)),from:a.start[e.i],born:f(e.i+l)})})}for(let e of u.lows){let t=o[e.i],n=Math.min(t.open,t.close);_.push({born:f(e.i+l),f:()=>g({dir:1,kind:`W`,top:Math.max(n,t.low+.1*p(e.i)),bot:t.low,from:a.start[e.i],born:f(e.i+l)})})}}else{for(let e of u.highs){let t=e.i,n=-1;if(t>=1&&m(o[t-1])&&h(o[t])?n=t-1:t+1<s&&m(o[t])&&h(o[t+1])&&(n=t),n<0)continue;let r=o[n].close,i=Math.max(o[n].high,o[n+1].high),c=f(Math.max(t+l,n+1));_.push({born:c,f:()=>g({dir:-1,kind:`A`,top:i,bot:r,from:a.start[n],born:c})})}for(let e of u.lows){let t=e.i,n=-1;if(t>=1&&h(o[t-1])&&m(o[t])?n=t-1:t+1<s&&h(o[t])&&m(o[t+1])&&(n=t),n<0)continue;let r=o[n].close,i=Math.min(o[n].low,o[n+1].low),c=f(Math.max(t+l,n+1));_.push({born:c,f:()=>g({dir:1,kind:`V`,top:r,bot:i,from:a.start[n],born:c})})}if(n.gap)for(let e=1;e<s;e++){let t=o[e-1],n=o[e];if(Math.abs(n.close-n.open)<1.2*p(e))continue;let r=f(e);if(m(t)&&m(n)){let i=t.close,o=Math.min(n.low,i-.1*p(e));_.push({born:r,f:()=>g({dir:1,kind:`G`,top:i,bot:o,from:a.start[e-1],born:r})})}if(h(t)&&h(n)){let i=t.close,o=Math.max(n.high,i+.1*p(e));_.push({born:r,f:()=>g({dir:-1,kind:`G`,top:o,bot:i,from:a.start[e-1],born:r})})}}}_.sort((e,t)=>e.born-t.born);for(let e of _)e.f();let v=Math.max(1,Math.min(10,Math.round(n.len123)||2)),y=Pa(e.map(e=>e.high),e.map(e=>e.low),v),b=Xt(e,14),x=Math.max(10,Math.round(n.wait)||80),S=[],C=(e,t,n)=>{let r=NaN;for(let i of d){if(i.dir===e||i.born>t||i.broke>=0&&i.broke<=t)continue;let a=e===1?i.bot:i.top;(e===1?a>n&&!(a>=r):a<n&&!(a<=r))&&(r=a)}return r};for(let t of d){let i=t.dir,a=t.broke>=0?t.broke:r-1,o=-1;for(let n=t.born;n<=a;n++)if(i===1?e[n].low<=t.top:e[n].high>=t.bot){o=n;break}if(o<0)continue;t.touch=o;let s=0,c=o,l=i===1?e[o].low:e[o].high,u=-1,d=NaN,f=!1;for(let a=o;a<r&&!f;a++){let r=e[a];if(t.broke>=0&&a>=t.broke){t.result=`cont`,t.end=t.broke;break}if(a-o>x){t.result=`timeout`,t.end=a;break}if((i===1?r.low<l:r.high>l)&&(l=i===1?r.low:r.high,c=a,s&&(s=0,u=-1)),s===0){let t=NaN,n=i===1?y.highs:y.lows;for(let e=n.length-1;e>=0;e--){let r=n[e];if(r.i<c&&r.c<=a){t=r.p;break}}if(t!==t){t=i===1?-1/0:1/0;for(let n=Math.max(0,c-5);n<c;n++)t=i===1?Math.max(t,e[n].high):Math.min(t,e[n].low)}isFinite(t)&&(i===1?r.close>t:r.close<t)&&a>c&&(s=1,u=a,d=t);continue}let p=i===1?-1/0:1/0,m=-1;for(let t=u;t<a;t++){let n=i===1?e[t].high:e[t].low;(i===1?n>p:n<p)&&(p=n,m=t)}let h=i===1?1/0:-1/0,g=-1;for(let t=m+1;t<a;t++){let n=i===1?e[t].low:e[t].high;(i===1?n<h:n>h)&&(h=n,g=t)}if(g>=0&&(i===1?r.close>p:r.close<p)){let o=(b[a]===b[a]?b[a]:0)*Math.max(0,n.buf),s=r.close,c=i===1?h-o:h+o,l=Math.abs(s-c),p=ka(e,i,a,s,c,s+i*l*Math.max(.5,n.rr),C(i,a,s),!0);t.trade=p,t.one={i:u,p:d},t.two={i:g,p:h},t.result=`trade`,t.end=a,S.push(p),f=!0}}}return{zones:d,stats:Aa(S),htf:i&&bc[i]||``}}var Sc=[{id:`ox_snr`,name:ba(J(`支撐壓力 123 進場`,`支撑压力 123 进场`,`Support & Resistance 1-2-3 Entry`)),short:`支壓`,cat:`trend`,overlay:!0,inputs:[ha(`mode`,J(`畫法`,`画法`,`Method`),`snr`,[{v:`snr`,n:J(`SNR：只看實體（A、V、缺口）`,`SNR：只看实体（A、V、缺口）`,`SNR: bodies only (A, V, gap)`)},{v:`wick`,n:J(`傳統：前高前低的影線`,`传统：前高前低的影线`,`Classic: swing wicks`)}]),ha(`htf`,J(`從哪個級別畫`,`从哪个级别画`,`Zone timeframe`),`auto`,[{v:`auto`,n:J(`自動大級別`,`自动大级别`,`Auto higher TF`)},{v:`same`,n:J(`同級別`,`同级别`,`Chart TF`)},{v:`60`,n:J(`1 小時`,`1 小时`,`1 hour`)},{v:`240`,n:J(`4 小時`,`4 小时`,`4 hours`)},{v:`1D`,n:J(`日線`,`日线`,`1 day`)},{v:`1W`,n:J(`週線`,`周线`,`1 week`)}]),Y(`swing`,J(`大級別擺盪點左右根數`,`大级别摆荡点左右根数`,`HTF swing length`),3,1,20),ma(`gap`,J(`畫缺口型（SNR）`,`画缺口型（SNR）`,`Gap levels (SNR)`),!0),Y(`len123`,J(`123 擺盪點左右根數`,`123 摆荡点左右根数`,`1-2-3 swing length`),2,1,10),Y(`wait`,J(`碰到後最多等幾根`,`碰到后最多等几根`,`Max bars to wait`),80,10,500),pa(`buf`,J(`止損緩衝（ATR 倍數）`,`止损缓冲（ATR 倍数）`,`Stop buffer (×ATR)`),.1,0,2,.05),pa(`rr`,J(`第一目標（R 倍數）`,`第一目标（R 倍数）`,`Target (R multiple)`),2,.5,10,.5),Y(`keep`,J(`最多顯示幾個區間`,`最多显示几个区间`,`Max zones shown`),16,1,300),ma(`trades`,J(`顯示進出場`,`显示进出场`,`Show trades`),!0),ma(`stats`,J(`顯示統計`,`显示统计`,`Show stats`),!0)],plots:[X(`sup`,J(`支撐`,`支撑`,`Support`),ga),X(`res`,J(`壓力`,`压力`,`Resistance`),_a),X(`mark`,J(`123 標記`,`123 标记`,`1-2-3 marks`),ya),X(`entry`,J(`進場`,`进场`,`Entry`),va),X(`stop`,J(`止損`,`止损`,`Stop`),_a),X(`target`,J(`目標`,`目标`,`Targets`),ga)],calc(e,t){return{__pine:xc(e,$n().ivMs,{mode:t.mode,htf:t.htf,swing:+t.swing,len123:+t.len123,wait:+t.wait,gap:t.gap!==!1,buf:+t.buf,rr:+t.rr||2})}},prim:()=>new Na(`login`,J(`支撐壓力`,`支撑压力`,`S/R`),(e,t)=>{let n=Math.max(1,Math.min(300,Math.round(+e.inp.keep)||16)),r=t.zones.slice().sort((e,t)=>e.born-t.born).slice(-n),i=t=>t.kind===`A`?`A`:t.kind===`V`?`V`:t.kind===`G`?e.tx(J(`缺口`,`缺口`,`Gap`)):``;for(let n of r){let r=e.sty[n.dir===1?`sup`:`res`];if(!r?.visible)continue;let a=n.end<0&&n.broke<0,o=n.end>=0?n.end:n.broke>=0?n.broke:-1,s=`${e.tx(n.dir===1?J(`撐`,`撑`,`S`):J(`壓`,`压`,`R`))}${t.htf?` `+t.htf:``}${i(n)?` `+i(n):``}${n.hits>1?` ×`+n.hits:``}`;e.box(n.from,o,n.top,n.bot,r.color,{alpha:a?.13:.06,dash:!a,label:s,labelPos:n.dir===1?`bottom`:`top`});let c=e.sty.mark;n.result===`cont`&&c?.visible&&e.text(n.broke,n.dir===1?n.bot:n.top,e.tx(J(`延續`,`延续`,`Cont.`)),c.color,n.dir===1?12:-12),n.result===`trade`&&c?.visible&&n.one&&n.two&&(e.text(n.one.i,n.one.p,`1`,c.color,n.dir===1?-9:9),e.hline(n.one.i-3,n.one.i,n.one.p,c.color,[2,3]),e.text(n.two.i,n.two.p,`2`,c.color,n.dir===1?10:-10)),n.trade&&e.inp.trades!==!1&&e.trade(n.trade)}e.stats(J(`支撐壓力 123`,`支撑压力 123`,`S/R 1-2-3`),t.stats)})}];function Cc(e,t,n,r=0){let i=1/0,a=-1/0;for(let t of e)t.low<i&&(i=t.low),t.high>a&&(a=t.high);if(!(a>=i))return null;let o=t,s=(a-i)/t||1;if(r>0&&a>i&&(a-i)/r>=t){let e=Math.round((a-i)/r),n=e/t,c=[Math.max(1,Math.floor(n)),Math.max(1,Math.ceil(n))].map(t=>({t,n:Math.max(1,Math.ceil(e/t))})),l=Math.abs(c[1].n-t)<Math.abs(c[0].n-t)?c[1]:c[0];l.n<=400&&(o=l.n,s=l.t*r)}let c=Array(o).fill(0),l=Array(o).fill(0);for(let t of e){if(!(t.volume>0))continue;let e=Math.max(0,Math.min(o-1,Math.floor((t.low-i)/s+1e-9))),n=Math.max(0,Math.min(o-1,Math.floor((t.high-i)/s+1e-9))),r=t.volume/(n-e+1),a=t.close>=t.open?c:l;for(let t=e;t<=n;t++)a[t]+=r}let u=c.map((e,t)=>e+l[t]),d=0;for(let e=1;e<o;e++)u[e]>u[d]&&(d=e);let f=u[d]||1,p=u.reduce((e,t)=>e+t,0)*n-u[d],m=d+1,h=d-1,g=d,_=d;for(;m<o||h>=0;){let e=h<0?!0:m>=o?!1:u[m]===u[h]?m-d<=d-h:u[m]>u[h],t=e?u[m]:u[h];if(t>p)break;p-=t,e?g=m++:_=h--}return{lo:i,hi:a,step:s,rows:o,up:c,dn:l,tot:u,max:f,poc:d,vaLo:_,vaHi:g}}var wc=[[`1m`,1],[`3m`,3],[`5m`,5],[`15m`,15],[`30m`,30],[`1H`,60],[`4H`,240],[`1Dutc`,1440]],Tc=new Map,Ec=new Map,Dc=new Map,Oc=new Set;function kc(e){return Oc.add(e),()=>{Oc.delete(e)}}var Ac=Promise.resolve(),jc=e=>He(e)===`twse`||He(e)===`tpex`?270:1440;function Mc(e,t,n,r){return t*(n>=864e5?n/864e5*jc(e):n/6e4)/r}async function Nc(e,t,n,r,i,a){let o=i,s=[];for(let n=0;n<10;n++){let n=(await qo(e,t,o,Math.max(200,Math.min(2e3,a-s.length+5)))).filter(e=>e.time<o);if(!n.length||(s=n.concat(s),n[0].time<=r))break;o=n[0].time}return s=s.filter(e=>e.time>=r&&e.time<i),s.length<2||s[0].time>r+Math.max(n*6e4*3,864e5)||s[1].time-s[0].time<n*6e4*.5?null:s}function Pc(e,t,n,r,i,a,o=!1){if(!t||!(r>n)||a<1)return null;let s=vt(t)||yt(t),c=-1;for(let e=0;e<wc.length&&!(wc[e][1]*6e4>=i);e++)if(Mc(s,a,i,wc[e][1])<5e3){c=e;break}if(c<0)return null;let l=`${t}|${c}|${n}|${o?`live`:r}${p()?`|adj`:``}`,u=Tc.get(l);if(u){if(o&&u.bars&&r>u.until&&Date.now()-u.at>6e4){u.at=Date.now();let[e,t]=wc[u.step];Ac=Ac.then(()=>qo(s,e,void 0,Math.min(1e3,Math.ceil((Date.now()-u.until)/(t*6e4))+3)).then(e=>{u.bars&&e.length&&(u.bars=u.bars.filter(t=>t.time<e[0].time).concat(e),u.until=Date.now(),Oc.forEach(e=>e()))}).catch(()=>{}))}return u.bars&&o?u.bars.filter(e=>e.time<r):u.bars}return Ec.get(e)===l&&Dc.has(e)||(Ec.set(e,l),clearTimeout(Dc.get(e)),Dc.set(e,setTimeout(()=>{if(Dc.delete(e),Ec.get(e)!==l||Tc.has(l))return;let t={bars:null,until:r,at:Date.now(),step:c};Tc.set(l,t),Tc.size>40&&Tc.delete(Tc.keys().next().value),Ac=Ac.then(async()=>{for(let e=c;e<wc.length&&wc[e][1]*6e4<i;e++){let[c,l]=wc[e],u=await Nc(s,c,l,n,r,Math.ceil(Mc(s,a,i,l))+10).catch(()=>null);if(u){t.bars=u,t.step=e,t.until=o?Date.now():r;break}}t.at=Date.now(),Oc.forEach(e=>e())})},500))),null}var Fc=e({SVP_INDICATORS:()=>zc,sessionProfiles:()=>Rc}),Ic=new Map;function Lc(e,t,n,r,i){let a=e[t],o=e[n],s=0;for(let r=t;r<=n;r++)s+=e[r].volume;let c=`${a.time}|${n-t}|${o.close}|${o.high}|${o.low}|${s}|${r}|${i}`,l=Ic.get(c);if(l!==void 0)return l;let u=Cc(e.slice(t,n+1),r,i);return Ic.set(c,u),Ic.size>400&&Ic.delete(Ic.keys().next().value),u}function Rc(e,t){let n=e.length,r=[];if(n<2||Lr(e)>=864e5)return r;let i=Math.max(4,Math.min(200,Math.round(+t.rows)||24)),a=Math.max(0,Math.min(100,+t.va||70))/100,o=Math.max(1,Math.min(60,Math.round(+t.count)||10)),s=Br(e,`D`),c=(zr(e[0].time-Lr(e),`D`)===zr(e[0].time,`D`)?s.slice(1):s).slice(-o);for(let o of c){let s=Lc(e,o.i1,o.i2,i,a);if(!s||!(s.tot[s.poc]>0))continue;let c=-1;if(t.extend===!0){let t=s.lo+s.step*(s.poc+.5);for(let r=o.i2+1;r<n;r++)if(e[r].low<=t&&e[r].high>=t){c=r;break}}r.push({i1:o.i1,i2:o.i2,pf:s,touch:c})}return r}var zc=[{id:`svp`,name:G(`時段成交量分佈`,`时段成交量分布`,`Session Volume Profile`),short:`SVP`,cat:`volume`,overlay:!0,kw:`session volume profile svp volume profile 成交量分佈 成交量分布 每日成交量分佈 poc vah val 價值區 价值区 籌碼 筹码 量價分佈`,inputs:[Ar(`rows`,G(`每天幾列`,`每天几列`,`Rows per session`),24,4,200),Ar(`va`,G(`價值區成交量 %`,`价值区成交量 %`,`Value area volume %`),70,1,100),Ar(`width`,G(`寬度（佔當天 %）`,`宽度（占当天 %）`,`Width (% of session)`),70,10,100),Ar(`count`,G(`畫最近幾天`,`画最近几天`,`Sessions drawn`),10,1,60),Mr(`extend`,G(`POC 延伸到被碰到`,`POC 延伸到被碰到`,`Extend POC until touched`),!1)],plots:[K(`up`,G(`上漲量`,`上涨量`,`Up volume`),`#2196F3`),K(`dn`,G(`下跌量`,`下跌量`,`Down volume`),`#FFB300`),K(`poc`,G(`POC`,`POC`,`POC`),`#F23645`,2),K(`vaBox`,G(`價值區底色`,`价值区底色`,`Value area background`),`#2196F3`)],calc:(e,t)=>({__pine:Rc(e,t)}),prim:()=>new Ur((e,t)=>{let n=e.sty.up,r=e.sty.dn,i=e.sty.poc,a=e.sty.vaBox,o=Math.max(10,Math.min(100,+e.inp.width||70))/100,s=e.c;for(let c of t){let t=c.touch>=0?c.touch:e.inp.extend===!0?-1:c.i2;if(!e.seen(c.i1,t))continue;let l=e.X(c.i1),u=e.X(c.i2);if(l==null||u==null)continue;let d=l-e.bw,f=u+e.bw,p=(f-d)*o,{lo:m,step:h,rows:g,max:_,vaLo:v,vaHi:y}=c.pf;if(a?.visible){let t=e.Y(m+h*(y+1)),n=e.Y(m+h*v);t!=null&&n!=null&&(s.fillStyle=Pr(a.color,.07),s.fillRect(d,t,f-d,n-t))}if(f>=0&&d<=e.W)for(let t=0;t<g;t++){let i=e.Y(m+h*(t+1)),a=e.Y(m+h*t);if(i==null||a==null||a<0||i>e.H)continue;let o=Math.max(1,a-i-1),l=t>=v&&t<=y,u=c.pf.up[t]/_*p,f=c.pf.dn[t]/_*p;n?.visible&&(s.fillStyle=Pr(n.color,l?.55:.25),s.fillRect(d,i,u,o)),r?.visible&&(s.fillStyle=Pr(r.color,l?.55:.25),s.fillRect(d+(n?.visible?u:0),i,f,o))}if(i?.visible){let n=m+h*(c.pf.poc+.5);e.seg(c.i1,c.i2,n,i),t!==c.i2&&e.seg(c.i2+1,t,n,i,{dash:[4,3],alpha:.8})}}},`bottom`)}],Bc=e({VPVR:()=>Uc}),Vc={rows:24,va:70,width:30,side:`right`,up:`rgba(33,150,243,0.28)`,down:`rgba(251,192,45,0.28)`,vaUp:`rgba(33,150,243,0.62)`,vaDown:`rgba(251,192,45,0.62)`,poc:`#F23645`,showPoc:!0},Hc=class{series=null;chart=null;req=null;bars=[];hidden=!1;inp=Vc;attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate}detached(){this.series=null,this.chart=null}update(e,t,n,r,i){this.bars=t,this.hidden=r,this.inp={...Vc,...i?.inputs||{}},this.req?.()}updateAllViews(){}paneViews(){return[{zOrder:()=>`bottom`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>this.draw(e,t.width))})}]}draw(e,t){let n=this.chart,r=this.bars;if(this.hidden||!this.series||!n||!r.length)return;let i=this.series;try{let e=n.panes()[0]?.getSeries().find(e=>e!==this.series);e&&(i=e)}catch{}let a=n.timeScale().getVisibleLogicalRange();if(!a)return;let o=Math.max(0,Math.ceil(a.from)),s=Math.min(r.length-1,Math.floor(a.to));if(s<o)return;let c=Cc(r.slice(o,s+1),Math.max(4,Math.min(200,Math.round(this.inp.rows)||24)),Math.max(0,Math.min(100,this.inp.va))/100);if(!c||!(c.hi>c.lo)||!(c.tot[c.poc]>0))return;let{lo:l,step:u,rows:d,up:f,dn:p,max:m,poc:h}=c,g=c.vaLo,_=c.vaHi,v=n.timeScale().width()||t,y=v*Math.max(5,Math.min(100,this.inp.width))/100,b=this.inp.side!==`left`;for(let t=0;t<d;t++){let n=i.priceToCoordinate(l+u*(t+1)),r=i.priceToCoordinate(l+u*t);if(n==null||r==null)continue;let a=Math.max(1,r-n-1),o=t>=g&&t<=_,s=f[t]/m*y,c=p[t]/m*y;b?(e.fillStyle=o?this.inp.vaUp:this.inp.up,e.fillRect(v-s-c,n,s,a),e.fillStyle=o?this.inp.vaDown:this.inp.down,e.fillRect(v-c,n,c,a)):(e.fillStyle=o?this.inp.vaUp:this.inp.up,e.fillRect(0,n,s,a),e.fillStyle=o?this.inp.vaDown:this.inp.down,e.fillRect(s,n,c,a))}if(this.inp.showPoc){let t=i.priceToCoordinate(l+u*(h+.5));t!=null&&(e.strokeStyle=this.inp.poc,e.lineWidth=1,e.beginPath(),e.moveTo(0,Math.round(t)+.5),e.lineTo(v,Math.round(t)+.5),e.stroke())}}},Uc=[{id:`vpvr`,name:[`可見範圍成交量分佈圖`,`可见范围成交量分布图`,`Visible Range Volume Profile`],short:`VPVR`,cat:`volume`,overlay:!0,inputs:[{id:`rows`,name:[`列數`,`行数`,`Row size`],type:`int`,def:24,min:4,max:200},{id:`va`,name:[`價值區成交量 %`,`价值区成交量 %`,`Value area volume %`],type:`int`,def:70,min:0,max:100},{id:`width`,name:[`寬度（佔圖表 %）`,`宽度（占图表 %）`,`Width (% of chart)`],type:`int`,def:30,min:5,max:100},{id:`side`,name:[`位置`,`位置`,`Placement`],type:`select`,def:`right`,options:[{v:`right`,n:[`右邊`,`右边`,`Right`]},{v:`left`,n:[`左邊`,`左边`,`Left`]}]},{id:`showPoc`,name:[`顯示 POC`,`显示 POC`,`Show POC`],type:`bool`,def:!0},{id:`up`,name:[`上漲量`,`上涨量`,`Up volume`],type:`color`,def:Vc.up,group:`style`},{id:`down`,name:[`下跌量`,`下跌量`,`Down volume`],type:`color`,def:Vc.down,group:`style`},{id:`vaUp`,name:[`價值區上漲量`,`价值区上涨量`,`Value area up`],type:`color`,def:Vc.vaUp,group:`style`},{id:`vaDown`,name:[`價值區下跌量`,`价值区下跌量`,`Value area down`],type:`color`,def:Vc.vaDown,group:`style`},{id:`poc`,name:[`POC 顏色`,`POC 颜色`,`POC color`],type:`color`,def:Vc.poc,group:`style`}],plots:[{id:`vp`,name:[`VPVR`,`VPVR`,`VPVR`],type:`line`,color:`#2962FF`,carrier:!0}],calc:e=>({vp:Array(e.length).fill(NaN)}),prim:()=>new Hc}];function Wc(e,t){if(!Number.isFinite(t))return null;let n=Math.floor(t),r=t-n,i=e.logicalToCoordinate(n);if(i==null||!r)return i;let a=e.logicalToCoordinate(n+1);return a==null?i:i+(a-i)*r}var Gc=`-apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif`,Kc=Object.assign(Object.create(null),{auto:12,tiny:9,small:11,normal:13,large:17,huge:24}),qc=Object.assign(Object.create(null),{auto:8,tiny:7,small:10,normal:14,large:20,huge:30});function $(e){if(!e)return null;if(e.length===9&&e[0]===`#`){let t=parseInt(e.slice(7,9),16);return t===0?null:t===255?e.slice(0,7):`rgba(${parseInt(e.slice(1,3),16)},${parseInt(e.slice(3,5),16)},${parseInt(e.slice(5,7),16)},${(t/255).toFixed(3)})`}return e}var Jc=(e,t)=>e===`dashed`?[t*4,t*3]:e===`dotted`?[t,t*2]:[],Yc=class{series=null;chart=null;req=null;p=null;bars=[];hidden=!1;def=null;tips=[];attached(e){this.series=e.series,this.chart=e.chart,this.req=e.requestUpdate,C.add(this)}detached(){this.series=null,this.chart=null,this.tips=[],C.delete(this)}paneEl(){try{let e=this.series?.getPane().getHTMLElement();return(e?.children[1]||e)??null}catch{return null}}tip(e,t,n,r,i){typeof e==`string`&&e.trim()&&this.tips.push({x:t,y:n,w:r,h:i,text:e})}update(e,t,n,r,i,a){this.p=e||null,this.bars=t,this.hidden=r,this.def=a,(r||!e)&&(this.tips=[]),this.req?.()}paneViews(){return[{zOrder:()=>`bottom`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>this.draw(e,t.width,t.height,!1))})},{zOrder:()=>`top`,renderer:()=>({draw:e=>e.useMediaCoordinateSpace(({context:e,mediaSize:t})=>this.draw(e,t.width,t.height,!0))})}]}autoscaleInfo(e,t){let n=this.p;if(!n||this.hidden||this.def?.overlay)return null;let r=1/0,i=-1/0,a=e=>{e===e&&isFinite(e)&&(e<r&&(r=e),e>i&&(i=e))};for(let e of n.res.hlines)a(e.price);let o=Math.max(0,Math.floor(e)),s=Math.min(this.bars.length-1,Math.ceil(t));for(let e=o;e<=s;e++){let t=n.idx[e];if(!(t<0)){for(let e of n.res.candles)a(e.h[t]),a(e.l[t]);n.res.shapes.forEach((e,r)=>{n.meta?.shapes[r]?.location===`absolute`&&a(e.v[t])})}}return r===1/0?null:{priceRange:{minValue:r,maxValue:i}}}draw(e,t,n,r){let i=this.p,a=this.series,o=this.chart;if(r&&(this.tips=[]),!i||!a||!o||this.hidden)return;let s=o.timeScale(),c=s.getVisibleLogicalRange();if(!c)return;let l=this.bars,u=l.length,d=s.options().barSpacing||6,f=e=>Wc(s,e),p=e=>e===e?a.priceToCoordinate(e):null,m=Math.max(0,Math.floor(c.from)-2),h=Math.min(u-1,Math.ceil(c.to)+2),g=i.res,_=i.meta,v=e=>i.idx[e],y=i.delta,b=!!this.def?.overlay,x=u>1?l[u-1].time-l[u-2].time:6e4,S=e=>{if(!u)return NaN;if(e>=l[u-1].time)return u-1+(e-l[u-1].time)/x;if(e<=l[0].time)return(e-l[0].time)/x;let t=0,n=u-1;for(;n-t>1;){let r=t+n>>1;l[r].time<=e?t=r:n=r}return t+(e-l[t].time)/Math.max(1,l[n].time-l[t].time)},C=(e,t)=>f(t===`bt`?S(e):e+y);if(e.save(),r){g.hlines.forEach((n,r)=>{let i=_?.hlines[r];if(!i||i.price!==null||!(i.display&1))return;let a=p(n.price),o=$(n.color);a!=null&&o&&(e.strokeStyle=o,e.lineWidth=n.width,e.setLineDash(Jc(n.style,1)),e.beginPath(),e.moveTo(0,a),e.lineTo(t,a),e.stroke(),e.setLineDash([]))}),b&&this.drawBarColors(e,m,h,f,p,v,d),this.drawCandles(e,m,h,f,p,v,d);for(let n of g.drawings)n.kind===`line`?this.drawLine(e,n,C,p,t):n.kind===`polyline`?this.drawPolyline(e,n,C,p):n.kind===`box`&&this.drawBox(e,n,C,p,t,!0);this.drawShapes(e,n,m,h,f,p,v,b);for(let t of g.drawings)t.kind===`label`&&this.drawLabel(e,t,C,p,y,b);g.strategy&&this.drawOrders(e,m,h,f,p,y);for(let r of g.drawings)r.kind===`table`&&this.drawTable(e,r,t,n)}else{this.drawBg(e,n,m,h,f,v,d),this.drawFills(e,m,h,f,p,v);for(let n of g.drawings)n.kind===`linefill`?this.drawLinefill(e,n,C,p,t):n.kind===`box`&&this.drawBox(e,n,C,p,t,!1)}e.restore()}drawBg(e,t,n,r,i,a,o){for(let s of this.p.res.bgs)for(let c=n;c<=r;c++){let n=a(c);if(n<0)continue;let r=$(s[n]);if(!r)continue;let l=i(c);l!=null&&(e.fillStyle=r,e.fillRect(Math.round(l-o/2),0,Math.ceil(o)+1,t))}}valOf(e,t){let n=this.p.res;return e?e.hk===`plot`?n.plots[e.k]?.v[t]??NaN:e.hk===`hline`?n.hlines[e.k]?.price??NaN:NaN:NaN}drawFills(e,t,n,r,i,a){let o=this.p.res,s=this.p.meta;o.fills.forEach((o,c)=>{if(!o.a||!o.b||s&&!(s.fills[c]?.display&1))return;let l=o.a.hk===`hline`&&o.b.hk===`hline`,u=null;for(let s=t;s<=n;s++){let t=a(s);if(t<0){u=null;continue}let n=r(s),c=i(this.valOf(o.a,t)),l=i(this.valOf(o.b,t));if(n==null||c==null||l==null)u=null;else{if(u){let r=null;if(o.g){let n=i(o.g.tv[t]),a=i(o.g.bv[t]),s=$(o.g.tc[t]),c=$(o.g.bc[t]);if(n!=null&&a!=null&&(s||c)&&n!==a){let t=e.createLinearGradient(0,n,0,a);t.addColorStop(0,s||`rgba(0,0,0,0)`),t.addColorStop(1,c||`rgba(0,0,0,0)`),r=t}}else r=$(o.c?o.c[t]:null);r&&(e.fillStyle=r,e.beginPath(),e.moveTo(u.x,u.ya),e.lineTo(n,c),e.lineTo(n,l),e.lineTo(u.x,u.yb),e.closePath(),e.fill())}u={x:n,ya:c,yb:l}}}if(l&&o.c){let t=a(n)>=0?a(n):0,r=i(this.valOf(o.a,t)),s=i(this.valOf(o.b,t)),c=$(o.c[t]??o.c.find(e=>e)??null);if(r!=null&&s!=null&&c){e.fillStyle=c;let t=e.canvas.width;e.fillRect(0,Math.min(r,s),t,Math.abs(s-r))}}})}drawBarColors(e,t,n,r,i,a,o){let s=this.p.res;if(!s.barcolors.length)return;let c=Math.max(1,Math.floor(o*.7));for(let o=t;o<=n;o++){let t=a(o);if(t<0)continue;let n=null;for(let e of s.barcolors)e[t]&&(n=e[t]);let l=$(n);if(!l)continue;let u=this.bars[o],d=r(o),f=i(u.open),p=i(u.close),m=i(u.high),h=i(u.low);d!=null&&f!=null&&p!=null&&m!=null&&h!=null&&(e.fillStyle=l,e.strokeStyle=l,e.lineWidth=1,e.beginPath(),e.moveTo(Math.round(d)+.5,m),e.lineTo(Math.round(d)+.5,h),e.stroke(),e.fillRect(Math.round(d-c/2),Math.min(f,p),c,Math.max(1,Math.abs(p-f))))}}drawCandles(e,t,n,r,i,a,o){let s=this.p.res,c=this.p.meta,l=Math.max(1,Math.floor(o*.7));s.candles.forEach((o,s)=>{if(c&&!(c.candles[s]?.display&1))return;let u=c?.candles[s]?.kind===`bar`;for(let s=t;s<=n;s++){let t=a(s);if(t<0)continue;let n=r(s),c=i(o.o[t]),d=i(o.h[t]),f=i(o.l[t]),p=i(o.c[t]);if(n==null||c==null||d==null||f==null||p==null)continue;let m=$(o.col[t]);if(!m)continue;let h=Math.round(n)+.5;if(e.lineWidth=1,e.strokeStyle=u?m:$(o.wick[t])||m,e.beginPath(),e.moveTo(h,d),e.lineTo(h,f),e.stroke(),u)e.beginPath(),e.moveTo(h-l/2,c),e.lineTo(h,c),e.moveTo(h,p),e.lineTo(h+l/2,p),e.stroke();else{e.fillStyle=m;let r=Math.min(c,p),i=Math.max(1,Math.abs(p-c));e.fillRect(Math.round(n-l/2),r,l,i);let a=$(o.border[t]);a&&a!==m&&(e.strokeStyle=a,e.strokeRect(Math.round(n-l/2)+.5,r+.5,l-1,i-1))}}})}shape(e,t,n,r,i,a,o){let s=i/2;switch(e.fillStyle=a,e.strokeStyle=a,e.lineWidth=Math.max(1,i/7),e.beginPath(),t){case`triangleup`:e.moveTo(n,r-s),e.lineTo(n+s,r+s*.8),e.lineTo(n-s,r+s*.8),e.closePath(),e.fill();break;case`triangledown`:e.moveTo(n,r+s),e.lineTo(n+s,r-s*.8),e.lineTo(n-s,r-s*.8),e.closePath(),e.fill();break;case`circle`:e.arc(n,r,s*.8,0,Math.PI*2),e.fill();break;case`square`:e.fillRect(n-s*.8,r-s*.8,s*1.6,s*1.6);break;case`diamond`:e.moveTo(n,r-s),e.lineTo(n+s,r),e.lineTo(n,r+s),e.lineTo(n-s,r),e.closePath(),e.fill();break;case`cross`:e.moveTo(n-s,r),e.lineTo(n+s,r),e.moveTo(n,r-s),e.lineTo(n,r+s),e.stroke();break;case`xcross`:e.moveTo(n-s*.8,r-s*.8),e.lineTo(n+s*.8,r+s*.8),e.moveTo(n+s*.8,r-s*.8),e.lineTo(n-s*.8,r+s*.8),e.stroke();break;case`flag`:e.moveTo(n-s*.6,r+s),e.lineTo(n-s*.6,r-s),e.lineTo(n+s,r-s*.5),e.lineTo(n-s*.6,r),e.stroke(),e.fill();break;case`arrowup`:case`arrowdown`:{let i=t===`arrowup`?-1:1;e.moveTo(n,r+i*s),e.lineTo(n+s*.7,r),e.lineTo(n+s*.25,r),e.lineTo(n+s*.25,r-i*s),e.lineTo(n-s*.25,r-i*s),e.lineTo(n-s*.25,r),e.lineTo(n-s*.7,r),e.closePath(),e.fill();break}default:e.arc(n,r,s*.6,0,Math.PI*2),e.fill()}}text(e,t,n,r,i,a,o,s){let c=String(t).split(`
`);e.font=`${i}px ${Gc}`,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`;let l=i*1.25,u=c.length*l,d=s===`top`?r+l/2:s===`bottom`?r-u+l/2:r-u/2+l/2;for(let t of c)e.fillText(t,n,d),d+=l}drawShapes(e,t,n,r,i,a,o,s){let c=this.p.res,l=this.p.meta;l&&c.shapes.forEach((c,u)=>{let d=l.shapes[u];if(!d||!(d.display&1))return;let f=qc[d.size]??8,p=0;if(d.kind===`arrow`)for(let e=n;e<=r;e++){let t=o(e);if(t>=0){let e=Math.abs(c.v[t]);e===e&&e>p&&(p=e)}}for(let l=n;l<=r;l++){let n=o(l-d.offset);if(l-d.offset<0||n===void 0||n<0)continue;let r=c.v[n];if(r!==r||d.kind===`arrow`&&r===0)continue;let u=i(l);if(u==null)continue;let m=this.bars[l],h=$(c.c?c.c[n]:d.color)||(d.kind===`arrow`?$(r>0?d.colorup:d.colordown):null);if(!h)continue;let g=d.location;d.kind===`arrow`&&(g=r>0?`belowbar`:`abovebar`),s||g!==`abovebar`&&g!==`belowbar`||(g=g===`abovebar`?`top`:`bottom`);let _,v;switch(g){case`abovebar`:_=a(m.high),v=-1;break;case`belowbar`:_=a(m.low),v=1;break;case`top`:_=0,v=1;break;case`bottom`:_=t,v=-1;break;default:_=a(r),v=-1}if(_==null)continue;let y=$(c.tc?c.tc[n]:d.textcolor)||h;if(d.kind===`arrow`){let t=5+(p?Math.abs(r)/p:1)*35,n=_+v*4,i=n+v*t;e.strokeStyle=h,e.fillStyle=h,e.lineWidth=2,e.beginPath(),e.moveTo(u,i),e.lineTo(u,n+v*5),e.stroke(),e.beginPath(),e.moveTo(u,n),e.lineTo(u+4,n+v*7),e.lineTo(u-4,n+v*7),e.closePath(),e.fill();continue}if(d.kind===`shape`&&(d.style===`labelup`||d.style===`labeldown`)){let t=d.style===`labelup`,n=g===`abovebar`||g===`belowbar`?_+v*4:_;this.bubble(e,d.text,u,n,t?`label_up`:`label_down`,h,y,Kc[d.size===`auto`?`small`:d.size]??11);continue}let b=g===`absolute`?_:_+v*(f/2+4);d.kind===`char`?(e.font=`${f+2}px ${Gc}`,e.fillStyle=h,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(d.char,u,b)):this.shape(e,d.style,u,b,f,h,v<0),d.text&&this.text(e,d.text,u,b+v*(f/2+3),Kc[d.size===`auto`?`small`:d.size]??11,y,`center`,v<0?`bottom`:`top`)}})}bubble(e,t,n,r,i,a,o,s){let c=String(t||``).split(`
`);e.font=`${s}px ${Gc}`;let l=Math.max(...c.map(t=>e.measureText(t).width),t?0:4),u=s*1.25,d=l+12,f=c.length*u+6*1.2,p=n-d/2,m=r-f-6;return i===`label_up`?m=r+6:i===`label_left`?(p=n+6,m=r-f/2):i===`label_right`?(p=n-d-6,m=r-f/2):i===`label_center`?m=r-f/2:i===`label_lower_left`?(p=n+3,m=r-f-3):i===`label_lower_right`?(p=n-d-3,m=r-f-3):i===`label_upper_left`?(p=n+3,m=r+3):i===`label_upper_right`&&(p=n-d-3,m=r+3),a&&(e.fillStyle=a,e.beginPath(),e.moveTo(p+3,m),e.lineTo(p+d-3,m),e.quadraticCurveTo(p+d,m,p+d,m+3),e.lineTo(p+d,m+f-3),e.quadraticCurveTo(p+d,m+f,p+d-3,m+f),e.lineTo(p+3,m+f),e.quadraticCurveTo(p,m+f,p,m+f-3),e.lineTo(p,m+3),e.quadraticCurveTo(p,m,p+3,m),e.fill(),e.beginPath(),i===`label_down`?(e.moveTo(n-6,m+f),e.lineTo(n,r),e.lineTo(n+6,m+f)):i===`label_up`?(e.moveTo(n-6,m),e.lineTo(n,r),e.lineTo(n+6,m)):i===`label_left`?(e.moveTo(p,r-6),e.lineTo(n,r),e.lineTo(p,r+6)):i===`label_right`&&(e.moveTo(p+d,r-6),e.lineTo(n,r),e.lineTo(p+d,r+6)),e.fill(),t&&this.text(e,t,p+d/2,m+f/2,s,o,`center`,`middle`)),[p,m,d,f]}textBox(e,t,n){let r=String(t||``).split(`
`);return e.font=`${n}px ${Gc}`,[Math.max(...r.map(t=>e.measureText(t).width)),r.length*n*1.25]}drawLabel(e,t,n,r,i,a){let o=n(t.x,t.xloc);if(o==null)return;let s,c=t.xloc===`bt`?-1:Math.round(t.x+i),l=c>=0?this.bars[c]:void 0;if(s=t.yloc===`abovebar`&&l&&a?(r(l.high)??0)-4:t.yloc===`belowbar`&&l&&a?(r(l.low)??0)+4:r(t.y),s==null)return;let u=Kc[t.size]??12,d=$(t.color),f=$(t.textcolor)||`#ffffff`,p=t.yloc===`abovebar`&&t.style===`label_down`?`label_down`:t.yloc===`belowbar`&&t.style===`label_down`?`label_up`:t.style;if(p.startsWith(`label_`)){let n=d||t.tooltip?this.bubble(e,t.text,o,s,p,d,f,u):null;if(!d&&t.text&&(this.text(e,t.text,o,s,u,f,`center`,`middle`),t.tooltip)){let[n,r]=this.textBox(e,t.text,u);this.tip(t.tooltip,o-n/2,s-r/2,n,r)}n&&t.tooltip&&(d||!t.text)&&this.tip(t.tooltip,...n);return}if(p===`none`||p===`text_outline`){if(p===`text_outline`&&d){e.font=`${u}px ${Gc}`,e.strokeStyle=d,e.lineWidth=3,e.lineJoin=`round`,e.textAlign=`center`,e.textBaseline=`middle`;for(let[n,r]of String(t.text).split(`
`).entries())e.strokeText(r,o,s+n*u*1.25)}if(t.text&&this.text(e,t.text,o,s,u,$(t.textcolor)||d||`#000`,`center`,`middle`),t.tooltip){let[n,r]=this.textBox(e,t.text,u),i=Math.max(n,12),a=Math.max(r,12);this.tip(t.tooltip,o-i/2,s-a/2,i,a)}return}let m=qc[t.size]??10;d&&this.shape(e,p,o,s,m,d,!0);let h=t.yloc===`belowbar`||p===`triangleup`||p===`arrowup`;if(t.text&&this.text(e,t.text,o,s+(h?1:-1)*(m/2+3),u,f===`#ffffff`&&d?d:f,`center`,h?`top`:`bottom`),t.tooltip){let[n,r]=t.text?this.textBox(e,t.text,u):[0,0],i=Math.max(n,m,12),a=Math.max(m,12)/2,c=t.text?Math.max(0,m/2+3+r-a):0;this.tip(t.tooltip,o-i/2,s-a-(h?0:c),i,a*2+c)}}drawLine(e,t,n,r,i){let a=n(t.x1,t.xloc),o=n(t.x2,t.xloc),s=r(t.y1),c=r(t.y2),l=$(t.color);if(a==null||o==null||s==null||c==null||!l)return;let u=t.extend;if(u!==`none`&&a!==o){let e=(c-s)/(o-a),t=Math.min(a,o)===a;(u===`left`||u===`both`)&&(t?(s+=e*(-i-a),a=-i):(c+=e*(-i-o),o=-i)),(u===`right`||u===`both`)&&(t?(c+=e*(2*i-o),o=2*i):(s+=e*(2*i-a),a=2*i))}else u!==`none`&&a===o&&(s=-1e4,c=1e4);e.strokeStyle=l,e.lineWidth=t.width||1,e.setLineDash(Jc(t.style,t.width||1)),e.beginPath(),e.moveTo(a,s),e.lineTo(o,c),e.stroke(),e.setLineDash([]);let d=(n,r,i,a)=>{let o=Math.atan2(a-r,i-n),s=6+(t.width||1)*2;e.fillStyle=l,e.beginPath(),e.moveTo(i,a),e.lineTo(i-s*Math.cos(o-.45),a-s*Math.sin(o-.45)),e.lineTo(i-s*Math.cos(o+.45),a-s*Math.sin(o+.45)),e.closePath(),e.fill()};(t.style===`arrow_right`||t.style===`arrow_both`)&&d(a,s,o,c),(t.style===`arrow_left`||t.style===`arrow_both`)&&d(o,c,a,s)}drawPolyline(e,t,n,r){let i=t.points.map(e=>[n(e.x,t.xloc),r(e.y)]).filter(e=>e[0]!=null&&e[1]!=null);if(i.length<2)return;if(e.beginPath(),e.moveTo(i[0][0],i[0][1]),t.curved){for(let t=1;t<i.length-1;t++){let n=(i[t][0]+i[t+1][0])/2,r=(i[t][1]+i[t+1][1])/2;e.quadraticCurveTo(i[t][0],i[t][1],n,r)}e.lineTo(i[i.length-1][0],i[i.length-1][1])}else for(let t=1;t<i.length;t++)e.lineTo(i[t][0],i[t][1]);t.closed&&e.closePath();let a=$(t.fill_color);a&&(e.fillStyle=a,e.fill());let o=$(t.line_color);o&&(e.strokeStyle=o,e.lineWidth=t.line_width||1,e.setLineDash(Jc(t.line_style,t.line_width||1)),e.stroke(),e.setLineDash([]))}drawLinefill(e,t,n,r,i){let a=t.line1,o=t.line2,s=$(t.color);if(!a||!o||a.del||o.del||!s)return;let c=e=>{let t=n(e.x1,e.xloc),a=n(e.x2,e.xloc),o=r(e.y1),s=r(e.y2);if(t==null||a==null||o==null||s==null)return null;t>a&&([t,a,o,s]=[a,t,s,o]);let c=a===t?0:(s-o)/(a-t);return(e.extend===`right`||e.extend===`both`)&&(s+=c*(i-a),a=i),(e.extend===`left`||e.extend===`both`)&&(o+=c*(0-t),t=0),[t,o,a,s]},l=c(a),u=c(o);l&&u&&(e.fillStyle=s,e.beginPath(),e.moveTo(l[0],l[1]),e.lineTo(l[2],l[3]),e.lineTo(u[2],u[3]),e.lineTo(u[0],u[1]),e.closePath(),e.fill())}drawBox(e,t,n,r,i,a){let o=n(t.left,t.xloc),s=n(t.right,t.xloc),c=r(t.top),l=r(t.bottom);if(o==null||s==null||c==null||l==null)return;(t.extend===`left`||t.extend===`both`)&&(o=Math.min(o,s,0)),(t.extend===`right`||t.extend===`both`)&&(s=Math.max(o,s,i));let u=Math.min(o,s),d=Math.min(c,l),f=Math.abs(s-o),p=Math.abs(l-c);if(!a){let n=$(t.bgcolor);n&&(e.fillStyle=n,e.fillRect(u,d,f,p));return}let m=$(t.border_color);if(m&&t.border_width>0&&(e.strokeStyle=m,e.lineWidth=t.border_width,e.setLineDash(Jc(t.border_style,t.border_width)),e.strokeRect(u,d,f,p),e.setLineDash([])),t.text){let n=t.text_size===`auto`?Math.max(8,Math.min(14,p/3)):Kc[t.text_size]??12,r=$(t.text_color)||`#000`,i=t.text_halign===`left`?`left`:t.text_halign===`right`?`right`:`center`,a=i===`left`?u+4:i===`right`?u+f-4:u+f/2,o=t.text_valign===`top`?d+3:t.text_valign===`bottom`?d+p-3:d+p/2;e.save(),e.beginPath(),e.rect(u,d,f,p),e.clip(),this.text(e,t.text,a,o,n,r,i,t.text_valign===`top`?`top`:t.text_valign===`bottom`?`bottom`:`middle`),e.restore()}}drawTable(e,t,n,r){let i=t.columns,a=t.rows,o=Array(i).fill(0),s=Array(a).fill(0),c=t.cells||{},l=e=>Kc[e.text_size]??12;for(let[t,u]of Object.entries(c)){let[c,d]=t.split(`,`).map(Number);if(c>=i||d>=a)continue;let f=l(u);e.font=`${f}px ${Gc}`;let p=String(u.text||``).split(`
`),m=Math.max(0,...p.map(t=>e.measureText(t).width)),h=u.width>0?n*u.width/100:m+12,g=u.height>0?r*u.height/100:p.length*f*1.25+8;o[c]=Math.max(o[c],h),s[d]=Math.max(s[d],g)}let u=o.reduce((e,t)=>e+t,0),d=s.reduce((e,t)=>e+t,0);if(!u||!d)return;let f=t.frame_width||0,p=t.position||`top_right`,m=p.endsWith(`left`)?8:p.endsWith(`center`)?(n-u)/2:n-u-8,h=p.startsWith(`top`)?8:p.startsWith(`middle`)?(r-d)/2:r-d-8,g=$(t.bgcolor);g&&(e.fillStyle=g,e.fillRect(m,h,u,d));let _=h;for(let t=0;t<a;t++){let n=m;for(let r=0;r<i;r++){let i=c[r+`,`+t];if(i){let a=$(i.bgcolor);if(a&&(e.fillStyle=a,e.fillRect(n,_,o[r],s[t])),i.text){let a=i.text_halign===`left`?`left`:i.text_halign===`right`?`right`:`center`,c=a===`left`?n+6:a===`right`?n+o[r]-6:n+o[r]/2;this.text(e,i.text,c,_+s[t]/2,l(i),$(i.text_color)||`#000`,a,`middle`)}this.tip(i.tooltip,n,_,o[r],s[t])}n+=o[r]}_+=s[t]}let v=$(t.border_color);if(v&&t.border_width>0){e.strokeStyle=v,e.lineWidth=t.border_width,e.beginPath();let n=h;for(let t=1;t<a;t++)n+=s[t-1],e.moveTo(m,n),e.lineTo(m+u,n);let r=m;for(let t=1;t<i;t++)r+=o[t-1],e.moveTo(r,h),e.lineTo(r,h+d);e.stroke()}let y=$(t.frame_color);y&&f>0&&(e.strokeStyle=y,e.lineWidth=f,e.strokeRect(m,h,u,d))}drawOrders(e,t,n,r,i,a){let o=this.p.res.strategy;if(!o)return;let s=new Map;e.font=`11px ${Gc}`;for(let c of o.fills){let o=c.bar+a;if(o<t||o>n)continue;let l=this.bars[o],u=r(o);if(!l||u==null)continue;let d=c.qty>0,f=o+(d?`b`:`s`),p=s.get(f)||0;s.set(f,p+1);let m=d?`#2962FF`:`#E91E63`,h=i(d?l.low:l.high);if(h==null)continue;let g=d?1:-1,_=h+g*(6+p*34);e.fillStyle=m,e.beginPath(),e.moveTo(u,_),e.lineTo(u+5,_+g*7),e.lineTo(u-5,_+g*7),e.closePath(),e.fill();let v=Math.abs(c.qty),y=(d?`+`:`-`)+(v>=100?v.toFixed(0):v>=1?+v.toFixed(3):+v.toPrecision(3)),b=(c.comment||c.id||``).slice(0,30);e.textAlign=`center`,e.textBaseline=d?`top`:`bottom`,e.fillText(b,u,_+g*9),e.fillText(y,u,_+g*21)}}},Xc=[{id:`dev-snsheng-structure`,name:`Snsheng 雙極結構`,code:`//@version=5\r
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
`,updated:0,author:`Snsheng`,license:`OX Trading 原創`,url:`https://oxtrading.app/`,desc:[`有效回調畫頂和底、突破拉橫線，標出平衡和轉向；可設快訊`,`有效回调画顶和底、突破拉横线，标出平衡和转向；可设警报`,`Valid-pullback swing structure with balance / reversal tags and alerts`]},{id:`dev-snsheng-123`,name:`Snsheng 123 進場`,code:`//@version=5\r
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
alertcondition(sig1Short, "1：多轉空（收盤跌破回檔低點）", "Snsheng 123：收盤跌破多頭最後一個底＝1，還不能空，等 123")\r
`,updated:0,author:`Snsheng`,license:`OX Trading 原創`,url:`https://oxtrading.app/`,desc:[`反轉後走出 123 才進：O 做多、X 做空，止損畫在 2；可設快訊`,`反转后走出 123 才进：O 做多、X 做空，止损画在 2`,`1-2-3 entries after a reversal: O long, X short, stop at 2`]},{id:`dev-snsheng-balance`,name:`Snsheng 平衡價`,code:`//@version=5\r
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
`,updated:0,author:`win1081402（W.AIgo）`,license:`MPL-2.0`,url:`https://tw.tradingview.com/script/HQd6Ak5N/`,desc:[`SMC 結構（BOS／CHoCH）、訂單塊、FVG、流動性掃單、溢價折價區＋OTE`,`SMC 结构（BOS／CHoCH）、订单块、FVG、流动性扫单、溢价折价区＋OTE`,`SMC structure (BOS/CHoCH), order blocks, FVGs, liquidity sweeps, premium/discount + OTE`]},{id:`dev-ma-cross`,name:`MA Cross`,code:`//@version=5\r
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
`,updated:0,author:`TradingView 經典範例（原 Pine v2）`,license:`公開範例`,url:`https://www.tradingview.com/`,desc:[`兩條均線（預設 50、100）交叉打叉，中間依多空填綠／紅`,`两条均线（默认 50、100）交叉打叉，中间依多空填绿／红`,`Two SMAs (50/100) with cross marks and a green/red fill between them`]}],Zc=e=>e.startsWith(`dev-`),Qc=e=>Xc.find(t=>t.id===e),$c=2e5,el=t(()=>({ver:0,errors:{},logs:{},editor:{open:!1,id:null,tab:`editor`,height:320},testerUid:null})),tl=()=>el.setState(e=>({ver:e.ver+1})),nl=new Set,rl=()=>{tl();for(let e of nl)try{e()}catch(e){console.error(e)}},il=()=>gu.getState().pineScripts||[],al=e=>Qc(e)||il().find(t=>t.id===e);function ol(e){if(e.code.length>2e5)throw Error(`程式太長（上限 ${$c/1e3}K 字）`);let t=il();if(t.reduce((t,n)=>t+(n.id===e.id?0:n.code.length),0)+e.code.length>15e5||!e.id&&t.length>=100)throw Error(`腳本太多了（最多 100 支、合計 150 萬字），請先刪掉不用的`);let n=(e.id&&!Zc(e.id)?e.id:``)||`p`+Date.now().toString(36)+Math.random().toString(36).slice(2,6),r={id:n,name:(e.name||`My script`).slice(0,80),code:e.code,updated:Date.now()},i=t.findIndex(e=>e.id===n);return gu.getState().set({pineScripts:i>=0?t.map(e=>e.id===n?r:e):[r,...t]}),r}function sl(e){gu.getState().set({pineScripts:il().filter(t=>t.id!==e)})}function cl(e){let t=/^\s*(?:indicator|strategy|study)\s*\(/m.exec(e);if(!t)return``;let n=t.index+t[0].length,r=1,i=``,a=n;for(;n<e.length&&r>0;n++){let t=e[n];i?t===`\\`?n++:t===i&&(i=``):t===`"`||t===`'`?i=t:t===`(`?r++:t===`)`&&r--}let o=e.slice(a,n-1),s=/\btitle\s*=\s*(["'])((?:\\.|(?!\1).)*)\1/.exec(o);if(s)return s[2];let c=/^\s*(["'])((?:\\.|(?!\1).)*)\1/.exec(o);return c?c[2]:``}var ll=e=>/^\s*strategy\s*\(/m.test(e),ul=null,dl=null;function fl(){return ul?Promise.resolve(ul):dl||=_(()=>import(`./runtime-D4wN6yoZ.js`).then(e=>ul=e),[],import.meta.url)}var pl=new Map;function ml(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)}var hl=e=>[e,e,e];function gl(e){switch(e){case`linebr`:return{type:`line`,join:!1};case`stepline`:case`stepline_diamond`:return{type:`step`,join:!0};case`steplinebr`:return{type:`step`,join:!1};case`histogram`:return{type:`histogram`,join:!1};case`columns`:return{type:`columns`,join:!1};case`circles`:return{type:`circles`,join:!1};case`cross`:return{type:`cross`,join:!1};case`area`:return{type:`area`,join:!0};case`areabr`:return{type:`area`,join:!1};default:return{type:`line`,join:!0}}}var _l=[``,`1`,`3`,`5`,`15`,`30`,`60`,`120`,`240`,`360`,`720`,`D`,`3D`,`W`,`M`],vl=e=>e===``?`圖表週期`:/^\d+$/.test(e)?+e>=60&&e%60==0?`${e/60} 小時`:`${e} 分`:e.replace(/^(\d*)D$/,(e,t)=>`${t||1} 天`).replace(/^(\d*)W$/,(e,t)=>`${t||1} 週`).replace(/^(\d*)M$/,(e,t)=>`${t||1} 個月`);function yl(e){return e.inputs.map(e=>{let t={id:e.id,name:hl(e.title||e.id),def:e.def,group:e.group,inline:e.inline,tooltip:e.tooltip,...e.display!=null&&!(e.display&8)?{noLegend:!0}:{}};switch(e.kind){case`int`:case`float`:case`price`:return e.options?{...t,type:`select`,options:e.options.map(e=>({v:e.v,n:hl(e.n)}))}:{...t,type:e.kind===`int`?`int`:`float`,min:e.min,max:e.max,step:e.step};case`bool`:return{...t,type:`bool`};case`source`:return{...t,type:`source`,options:Dt};case`color`:return{...t,type:`color`};case`timeframe`:{let n=e.options?.map(e=>String(e.v))||_l;return n.includes(String(e.def))||n.unshift(String(e.def)),{...t,type:`select`,options:n.map(e=>({v:e,n:hl(vl(e))}))}}case`time`:return{...t,type:`time`};case`string`:case`session`:case`enum`:return e.options?{...t,type:`select`,options:e.options.map(e=>({v:e.v,n:hl(e.n)}))}:{...t,type:`text`};default:return{...t,type:`text`}}})}function bl(e,t,n,r){let i=n?n.title:cl(t.code)||t.name,a=[{id:`_c`,name:hl(`—`),type:`line`,color:`#00000000`,carrier:!0}];n&&n.plots.forEach((e,t)=>{let n=gl(e.style);a.push({id:`p`+t,name:hl(e.title),type:n.type,join:n.join,color:e.color?Ql(e.color):`rgba(0,0,0,0)`,width:e.width,style:e.linestyle===`dashed`?`dashed`:e.linestyle===`dotted`?`dotted`:`solid`,hidden:!(e.display&1)})});let o=[];return n&&n.hlines.forEach((e,t)=>{e.price!==null&&e.display&1&&o.push({id:`h`+t,name:hl(e.title),value:e.price,color:e.color?Ql(e.color):`rgba(0,0,0,0)`,style:e.style===`solid`?`solid`:e.style===`dotted`?`dotted`:`dashed`})}),{id:`pine:`+e,name:hl(i),short:n?n.shorttitle||n.title:i,cat:`other`,overlay:n?n.overlay:/\boverlay\s*=\s*true/.test(t.code),inputs:n?yl(n):[],plots:a,hlines:o,precision:n?.precision??void 0,calc:(t,n,r)=>Yl(e,t,n,r),prim:()=>new Yc,pine:{id:e,strategy:n?n.kind===`strategy`:ll(t.code),err:()=>el.getState().errors[e]||(r?{msg:r,line:0}:null)}}}function xl(e){let t=e.slice(5),n=al(t);if(!n)return;let r=pl.get(t);if(r&&r.code===n.code)return r.def;let i={code:n.code,def:bl(t,n,null,null),meta:null,err:null};return pl.set(t,i),fl().then(e=>{let n=al(t);if(!n||n.code!==i.code||pl.get(t)!==i)return;let r=null,a=null;try{r=e.analyze(n.code)}catch(e){a=e?.message||String(e),Sl(t,{msg:a,line:e?.line||0})}r&&Sl(t,null),pl.set(t,{code:n.code,def:bl(t,n,r,a),meta:r,err:a}),rl()}),i.def}function Sl(e,t){let n=el.getState().errors[e];JSON.stringify(n||null)!==JSON.stringify(t)&&el.setState(n=>({errors:{...n.errors,[e]:t}}))}function Cl(e){let t=He(e),n=Ve.find(e=>e.id===t)?.prefix||`BITGET`,r=e.id.includes(`:`)?e.id.split(`:`)[1]:e.id,i=t===`twse`||t===`tpex`,a=e.minMove||10**-(e.pricePrecision||2);return{tickerid:`${n}:${r}`,ticker:r,prefix:n,root:e.base,type:i?e.kind===`etf`?`fund`:`stock`:e.rwa?`stock`:`crypto`,currency:i?`TWD`:e.quote||`USDT`,basecurrency:i?``:e.base,description:e.name||`${e.base} / ${e.quote}`,mintick:a,pricescale:Math.round(1/a),minmove:1,pointvalue:1,timezone:i?`Asia/Taipei`:`Etc/UTC`,session:i?`0900-1330`:`24x7`,volumetype:`base`}}function wl(e){let t=s(e)||{unit:`m`,n:60},n=t.n;if(t.unit===`S`)return{period:n+`S`,mult:n,unit:`S`,secs:n};if(t.unit===`m`)return{period:String(n),mult:n,unit:`m`,secs:n*60};let r=t.unit===`D`?n*86400:t.unit===`W`?n*604800:n*2592e3;return{period:(n===1?``:String(n))+t.unit,mult:n,unit:t.unit,secs:r}}function Tl(e,t){let n=e.replace(/^HA:/,``),r;if(!n.includes(`:`))r=t.id.includes(`:`)?t.id.split(`:`)[0]+`:`+n:n;else{let[e,t]=n.split(`:`);r=e.toUpperCase()===`BITGET`?t:`${e.toUpperCase()}:${t}`}return vt(r)||yt(r)}var El=e=>/^\d+$/.test(e)||/^\d+[SDWM]$/.test(e)?e:`1`+e;function Dl(e,t){let n=e.length,r={n,t:Array(n),tc:Array(n),o:Array(n),h:Array(n),l:Array(n),c:Array(n),v:Array(n)};for(let i=0;i<n;i++){let a=e[i];r.t[i]=a.time,r.o[i]=a.open,r.h[i]=a.high,r.l[i]=a.low,r.c[i]=a.close,r.v[i]=a.volume,r.tc[i]=i+1<n?e[i+1].time:a.time+t}return r}function Ol(e,t){let n=0,r=0;for(let t=0;t<e.length;t++){let i=e[t];n+=(i.open+i.high*3+i.low*5+i.close*7)*(1+t%61),r+=i.volume*(1+t%61)}let i=e[e.length-1];return`${e.length}:${e[0].time}:${i.time}:${i.close}:${i.high}:${i.low}:${n}${t?`:`+r:``}${p()?`:adj`:``}`}var kl=new Map,Al=new Map,jl=new Map,Ml=new Map,Nl=new Map,Pl=p(),Fl=null,Il=null,Ll=0,Rl=0,zl=0;function Bl(){return Fl||(Fl=new Worker(new URL(new URL(`worker-BUmn7McH.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),Fl.onmessage=e=>Wl(e.data),Fl.onerror=e=>{console.error(`pine worker`,e),Wl({id:Rl,ok:!1,err:{msg:`背景執行出錯`,line:0}})},Fl)}function Vl(e=0){zl||=window.setTimeout(()=>{zl=0,Hl()},e)}function Hl(){if(Il)return;let e=null,t=1/0,n=Date.now();for(let r of Al.values()){let i=kl.get(r.key);if(i&&i.sig===r.sig){Al.delete(r.key);continue}let a=i?Math.max(400,i.ms*3):0,o=(jl.get(r.key)||0)+a;if(o<=n){e=r;break}t=Math.min(t,o-n)}e?(Al.delete(e.key),Ul(e)):t<1/0&&Vl(t)}function Ul(e,t={}){Il=e,jl.set(e.key,Date.now());let n=++Rl,r=Bl();if(Pl!==p()){Pl=p();for(let e of[...Nl.keys()])/^(TWSE|TPEX):/.test(e)&&Nl.delete(e)}for(let[e,n]of Nl)e in t||(t[e]=n.bars);r.postMessage({id:n,code:e.code,inputs:e.inputs,bars:e.bars,sym:e.sym,tf:e.tf,data:t,realtime:e.realtime,maxMs:15e3}),clearTimeout(Ll),Ll=window.setTimeout(()=>{Fl?.terminate(),Fl=null,Wl({id:n,ok:!1,err:{msg:`腳本跑太久，已停止（超過 15 秒）`,line:0}})},19e3),e.reqId=n}async function Wl(e){let t=Il;if(!t||t.reqId!==e.id)return;if(clearTimeout(Ll),e.ok&&e.res&&e.res.need.length&&!t.fetched){t.fetched=!0,await Gl(e.res.need,t.chartSym),Ul(t);return}Il=null;let n=kl.get(t.key);kl.set(t.key,{sig:t.sig,times:t.bars.t,res:e.ok?e.res:n?.res||null,err:e.ok?null:e.err||{msg:`錯誤`,line:0},at:Date.now(),ms:e.res?.ms??50}),Sl(t.id,e.ok?null:e.err||null),e.ok&&e.res&&el.setState(n=>({logs:{...n.logs,[t.id]:e.res.logs}})),rl(),Vl(0)}async function Gl(e,t){let{barsFor:n}=await _(async()=>{let{barsFor:e}=await import(`./data-C9Qwan6t.js`).then(e=>e.n);return{barsFor:e}},__vite__mapDeps([2,1,3,4,5,6,0,7]),import.meta.url);await Promise.all(e.slice(0,12).map(async e=>{let[r,i]=e.split(`|`),a=r.replace(/^HA:/,``),c=`${a}|${i}`,l=Nl.get(c);if(!(l&&Date.now()-l.at<6e4))try{let e=Tl(a,t),r=El(i),l=s(r),u=await n(e,r,1e3);u.length&&Nl.set(c,{at:Date.now(),bars:Dl(u,l?l.unit===`M`?2592e6*l.n:o(l):864e5)})}catch(t){console.warn(`pine security fetch`,e,t)}}))}function Kl(e){let t=e.slice(5);return xl(e)&&pl.get(t)?.meta?.alerts.map(e=>({title:e.title,message:e.message}))||[]}function ql(e,t,n,r,i){let a=e.slice(5),c=al(a);if(!c||!r.length)return null;let l=vt(t)||yt(t),u=s(n),d=u?u.unit===`M`?2592e6*u.n:o(u):36e5,f=`alert|${a}|${ml(c.code)}|${JSON.stringify(i)}|${t}|${n}`,p=r[r.length-1],m=Ol(r,!1),h=kl.get(f);if(h&&h.sig===m||(Al.set(f,{key:f,id:a,code:c.code,inputs:i,bars:Dl(r,d),sym:Cl(l),tf:wl(n),chartSym:l,realtime:p.time+d>Date.now(),sig:m}),Vl(0)),!h?.res)return null;let g=h.res;return{plots:g.plots.map(e=>{let t=e.v[e.v.length-1];return typeof t==`number`?t:NaN}),alerts:g.alerts.map(e=>!!e.on),bar:h.times[h.times.length-1]??0}}var Jl={};function Yl(e,t,n,r){let i=al(e),a=$n();if(!i||!t.length)return Jl;let o=vt(a.symbol)||yt(a.symbol),s=a.interval||`60`,c=`${e}|${ml(i.code)}|${JSON.stringify(n)}|${a.symbol}|${s}`;r&&Ml.set(r,c);let l=t[t.length-1],u=Ol(t,!0),d=kl.get(c);if(!d||d.sig!==u){let r=a.ivMs||36e5;Al.set(c,{key:c,id:e,code:i.code,inputs:n,bars:Dl(t,r),sym:Cl(o),tf:wl(s),chartSym:o,realtime:l.time+r>Date.now(),sig:u}),Vl(0)}return!d||!d.res?Jl:Xl(d,t,pl.get(e)?.meta||null)}function Xl(e,t,n){let r=e.res,i=t.length,a=e.times,o=new Int32Array(i).fill(-1),s=0;for(let e=0;e<i;e++){let n=t[e].time;for(;s<a.length&&a[s]<n;)s++;s<a.length&&a[s]===n&&(o[e]=s)}let c=0;{let e=a[0],n=0,r=i;for(;n<r;){let i=n+r>>1;t[i].time<e?n=i+1:r=i}c=n}let l={};r.plots.forEach((e,t)=>{let r=n?.plots[t]?.offset||0,a=Array(i).fill(NaN),s=e.c?Array(i).fill(void 0):null;for(let t=0;t<i;t++){let n=o[t-r]??-1;if(!(t-r<0||t-r>=i||n<0)&&(a[t]=e.v[n],s&&e.c)){let r=e.c[n];s[t]=r===void 0?void 0:r===null?`rgba(0,0,0,0)`:Ql(r)}}l[`p`+t]=s?{v:a,c:s}:a});let u=Array(i).fill(NaN);if(n?.overlay)for(let e=0;e<i;e++)u[e]=t[e].close;else{let e=Object.keys(l).map(e=>l[e]).map(e=>Array.isArray(e)?e:e.v).find(e=>e.some(e=>e===e)),t=r.hlines.find(e=>e.price===e.price)?.price;for(let n=0;n<i;n++)u[n]=e?e[n]:t??0}return l._c=u,l.__pine={res:r,meta:n,delta:c,idx:o},l}function Zl(e){let t=Ml.get(e),n=t?kl.get(t):void 0;return n?{res:n.res,err:n.err,at:n.at}:null}function Ql(e){if(!e)return`rgba(0,0,0,0)`;if(e.length===9&&e[0]===`#`){let t=t=>parseInt(e.slice(t,t+2),16),n=t(7)/255;return n>=.999?`#`+e.slice(1,7):`rgba(${t(1)},${t(3)},${t(5)},${+n.toFixed(3)})`}return e}var $l=Object.assign({"./lib_a.ts":On,"./lib_b.ts":nr,"./lib_community.ts":ii,"./lib_deriv.ts":Li,"./lib_dp_liquidity.ts":Fa,"./lib_dp_signal.ts":ls,"./lib_footprint.ts":xs,"./lib_fractal.ts":Ps,"./lib_ox.ts":Vs,"./lib_sessions.ts":kr,"./lib_smc_breaker.ts":rc,"./lib_smc_fvg.ts":sc,"./lib_smc_ob.ts":Js,"./lib_smc_ote.ts":hc,"./lib_smc_snr.ts":yc,"./lib_svp.ts":Fc,"./lib_vpvr.ts":Bc}),eu=[];for(let e of Object.values($l))for(let t of Object.values(e))if(Array.isArray(t))for(let e of t)e&&typeof e==`object`&&`calc`in e&&`id`in e&&!x(e.id)&&eu.push(e);var tu=new Map(eu.map(e=>[e.id,e])),nu=()=>oa()?eu:eu.filter(e=>!e.team);function ru(e){if(e.startsWith(`pine:`))return xl(e);let t=tu.get(e);if(!t?.team||oa())return t;setTimeout(da,0)}function iu(e){let t=ou(e.id),n={};for(let r of e.inputs)n[r.id]=t?.inputs?.[r.id]??r.def;return n}var au=`oxc.studyDefaults`;function ou(e){try{return JSON.parse(localStorage.getItem(au)||`{}`)[e]||null}catch{return null}}function su(e,t){try{let n=JSON.parse(localStorage.getItem(au)||`{}`);n[e]=t,localStorage.setItem(au,JSON.stringify(n)),S(`study:`+e)}catch{}}function cu(e){try{let t=JSON.parse(localStorage.getItem(au)||`{}`);if(!(e in t))return;delete t[e],localStorage.setItem(au,JSON.stringify(t)),S(`study:`+e)}catch{}}var lu=e({useStore:()=>gu}),uu=[`1`,`5`,`15`,`60`,`240`,`1D`,`1W`],du=[`1S`,`5S`,`15S`,`30S`,`1`,`3`,`5`,`15`,`30`,`45`,`60`,`120`,`240`,`480`,`1D`,`1W`,`1M`],fu=(()=>{try{let e=new URLSearchParams(location.search).get(`pop`);return e&&/^[a-z0-9]{4,24}$/.test(e)?e:null}catch{return null}})(),pu={symbol:`BTCUSDT.P`,interval:`240`,chartType:`candles`,showVolume:!0,scaleMode:`regular`,autoScale:!0,invert:!1,studies:[]},mu={on:null};function hu(e){let t=mu.on;mu.on=null;try{e()}finally{mu.on=t}}var gu=t()(n((e,t)=>({lang:`zh-TW`,theme:`light`,charts:[pu],active:0,favIntervals:[...uu],favChartTypes:[`candles`],settings:Tt(`light`),rightPanel:typeof innerWidth==`number`&&innerWidth<1e3?null:`watchlist`,rightWidth:340,watchlist:[{name:`crypto`,symbols:[`XAUTUSDT.P`,`BTCUSDT.P`,`BTCUSDT`,`ETHUSDT.P`,`COAIUSDT.P`,`WLDUSDT.P`,`AVAXUSDT.P`,`ENAUSDT.P`,`XRPUSDT.P`,`SOLUSDT.P`,`PEPEUSDT.P`,`ENSUSDT.P`,`ADAUSDT.P`]}],cursor:`cross`,magnet:`off`,stayDrawing:!1,lockDrawings:!1,hideDrawings:!1,recentSymbols:[],customIntervals:[],favTools:[`trendline`,`hline`,`hray`,`parallel`,`vline`,`fibret`,`gannbox`,`long`,`short`,`pricerange`,`frvp`,`avp`,`arrowup`,`path`,`arrowdown`],showFavBar:!1,favBarPos:null,flags:{},savedLists:[],wlId:`main`,wlName:`觀察清單`,wlSort:`manual`,favBarDir:{mobile:`v`,desktop:`h`},favStudies:[`ox_structure`,`rsi`,`macd`,`bb`,`ema`,`ma`,`vwap`],layout:`1`,sync:{symbol:!1,interval:!1,crosshair:!0,time:!1,v:2},layouts:{},layoutId:null,layoutName:``,studyTemplates:{},pineScripts:[],startMobile:`chart`,startDesktop:`chart`,notifMute:[],recentCharts:[{symbol:`BTCUSDT.P`,interval:`240`}],tabs:[],tabId:``,rightPanel2:null,rightSplit:.55,toggleFavTool:n=>{let r=t().favTools;e({favTools:r.includes(n)?r.filter(e=>e!==n):[...r,n]})},set:t=>e(t),setChart:(n,r)=>{let i=r??t().active,a=t().charts.slice(),o=a[i];a[i]={...a[i],...n};let s=(e,t,n)=>t.autoScale===void 0&&(t.symbol&&t.symbol!==n.symbol||t.interval&&t.interval!==n.interval)?{...e,autoScale:!0}:e;a[i]=s(a[i],n,o);let c=e=>{let t=wt(e.symbol,e.interval);return t===e.interval?e:{...e,interval:t}},l=c(a[i]);l!==a[i]&&(a[i]=l,(n.interval||n.symbol)&&(n={...n,interval:l.interval})),n.symbol&&n.symbol!==o.symbol&&o.compares?.length&&!n.compares&&(a[i].compares=Su(o.symbol,n.symbol,o.compares));let u=t().sync;if(r===void 0&&a.length>1)for(let e=0;e<a.length;e++){if(e===i)continue;let t=a[e];u.symbol&&n.symbol&&(a[e]={...a[e],symbol:n.symbol}),u.interval&&n.interval&&(a[e]={...a[e],interval:n.interval}),a[e]=c(a[e]),a[e]=s(a[e],{symbol:a[e].symbol,interval:a[e].interval},t)}let d={charts:a};if(i===t().active&&(o.symbol!==a[i].symbol||o.interval!==a[i].interval)){let e={symbol:a[i].symbol,interval:a[i].interval};d.recentCharts=[e,...t().recentCharts.filter(t=>t.symbol!==e.symbol||t.interval!==e.interval)].slice(0,12)}let f=t().charts;e(d),o.symbol===a[i].symbol&&mu.on?.(f,a)},setSettings:t=>e({settings:t}),setTheme:n=>{let r=Tt(n),i=t().settings;e({theme:n,settings:{...i,status:{...i.status,ink:``},scales:{...i.scales,hlColor:``},canvas:{...r.canvas,grid:i.canvas.grid,watermark:{...r.canvas.watermark,visible:i.canvas.watermark.visible,showInterval:i.canvas.watermark.showInterval,showDesc:i.canvas.watermark.showDesc}},symbol:{...i.symbol,body:r.symbol.body,borders:r.symbol.borders,wick:r.symbol.wick,bars:r.symbol.bars}}})},toggleFavInterval:n=>{let r=t().favIntervals;e({favIntervals:r.includes(n)?r.filter(e=>e!==n):[...r,n]})},addRecent:n=>{e({recentSymbols:[n,...t().recentSymbols.filter(e=>e!==n)].slice(0,12)})}}),{name:fu?`oxc.pop.`+fu:`oxc.state.v1`,storage:r(()=>ue),version:1,partialize:e=>{let{set:t,setChart:n,setSettings:r,setTheme:i,toggleFavInterval:a,addRecent:o,toggleFavTool:s,...c}=e;return c},merge:(e,t)=>{let n=e||{};if(fu&&!e)try{let e=JSON.parse(localStorage.getItem(`oxc.state.v1`)||`null`)?.state;if(e){let t=(Array.isArray(e.tabs)?e.tabs:[]).find(e=>e?.id===fu);n={...e,tabs:[],tabId:``,...t?{charts:t.charts,layout:t.layout,active:t.active,...t.sync?{sync:t.sync}:{},layoutId:t.layoutId??null,layoutName:t.layoutName??``}:{}}}}catch{}n=Tu(Eu(n));let r=e=>{try{return typeof e.symbol==`string`&&typeof e.interval==`string`?wt(e.symbol,e.interval):e.interval}catch{return e.interval}},i=e=>Array.isArray(e)?e.map(e=>e&&typeof e==`object`?{...e,autoScale:!0,interval:r(e)}:e):e;Array.isArray(n.charts)&&(n={...n,charts:i(n.charts)}),Array.isArray(n.tabs)&&(n={...n,tabs:n.tabs.map(e=>e&&Array.isArray(e.charts)?{...e,charts:i(e.charts)}:e)}),Array.isArray(n.favIntervals)&&n.favIntervals.join()===du.join()&&(n={...n,favIntervals:[...uu]});let a=n.theme===`dark`?`dark`:`light`,o=n.favStudies;try{Array.isArray(o)&&!localStorage.getItem(`oxc.oxFav1`)&&(o.includes(`ox_structure`)||(o=[`ox_structure`,...o]),localStorage.setItem(`oxc.oxFav1`,`1`))}catch{}let s=Array.isArray(n.charts)?n.charts.map(e=>Cu(e)):void 0;return{...t,...n,...s?{charts:s}:{},...o?{favStudies:o}:{},settings:Et(n.settings,a)}}}));function _u(e){let t=ru(e);if(!t)return;let n=gu.getState(),r=n.charts[n.active],i=ou(e),a={uid:Math.random().toString(36).slice(2,9),type:e,inputs:iu(t),plots:i?.plots||{},visible:!0},o=(r.studies||[]).filter(t=>t.type===e);if(o.length&&t.cat===`ma`&&t.plots.length===1&&t.plots[0].id===`ma`&&typeof a.inputs.len==`number`){let e=new Set(o.map(e=>Number(e.inputs?.len))),t=[9,21,55,100,200].find(t=>!e.has(t));t&&(a.inputs={...a.inputs,len:t});let n=[`#FF9800`,`#F23645`,`#089981`,`#9C27B0`,`#00BCD4`];a.plots={...a.plots,ma:{...a.plots?.ma||{},color:n[(o.length-1)%n.length]}}}n.setChart({studies:[...r.studies||[],a]})}function vu(e,t){let n=gu.getState(),r=n.charts[n.active];n.setChart({studies:(r.studies||[]).map(n=>n.uid===e?{...n,...t}:n)})}function yu(e){let t=gu.getState(),n=t.charts[t.active];t.setChart({studies:(n.studies||[]).filter(t=>t.uid!==e)})}function bu(){gu.getState().setChart({studies:[]})}var xu=[];function Su(e,t,n){let r=vt(e)||yt(e),i=vt(t)||yt(t),a=`${i.base}${i.quote}${i.market===`futures`?`.P`:``}`,o=[];for(let e of n){if((vt(e.symbol)||yt(e.symbol)).base!==r.base){o.push(e);continue}let n=(e.symbol.includes(`:`)?e.symbol.slice(0,e.symbol.indexOf(`:`)+1):``)+a;n!==t&&vt(n)&&!o.some(e=>e.symbol===n)&&o.push({...e,symbol:n})}return o}function Cu(e){let t=e.compares;if(!t||t.length<2)return e;let n=e=>(vt(e)||yt(e)).base,r=e=>e.includes(`:`)?e.slice(e.indexOf(`:`)+1):e,i=n(t[0].symbol);return i===n(e.symbol)||!t.every(e=>n(e.symbol)===i)||new Set(t.map(e=>r(e.symbol))).size!==1?e:{...e,compares:Su(t[0].symbol,e.symbol,t)}}function wu(e){return e&&Array.isArray(e.studies)&&e.studies.some(e=>e?.uid===`oxs0`)?{...e,studies:e.studies.filter(e=>e?.uid!==`oxs0`)}:e}function Tu(e){if(!e||typeof e!=`object`)return e;let t=e=>e&&typeof e==`object`&&!(+e.v>=2)?{...e,symbol:!1,v:2}:e,n={...e};return n.sync&&=t(n.sync),Array.isArray(n.tabs)&&(n.tabs=n.tabs.map(e=>e&&e.sync?{...e,sync:t(e.sync)}:e)),n}function Eu(e){if(!e||typeof e!=`object`)return e;let t={...e};return Array.isArray(t.charts)&&(t.charts=t.charts.map(wu)),Array.isArray(t.tabs)&&(t.tabs=t.tabs.map(e=>e&&Array.isArray(e.charts)?{...e,charts:e.charts.map(wu)}:e)),t.layouts&&typeof t.layouts==`object`&&(t.layouts=Object.fromEntries(Object.entries(t.layouts).map(([e,t])=>[e,t&&Array.isArray(t.charts)?{...t,charts:t.charts.map(wu)}:t]))),t}export{Qn as $,Xc as A,ue as At,Co as B,fl as C,Ne as Ct,Zl as D,xe as Dt,ql as E,ye as Et,cs as F,Ga as G,no as H,es as I,aa as J,Ja as K,qo as L,Pc as M,kc as N,ol as O,Ce as Ot,Cc as P,wr as Q,Yo as R,ll as S,Ge as St,nl as T,fe as Tt,fo as U,bo as V,qa as W,Ti as X,da as Y,Dr as Z,su as _,pt as _t,Eu as a,Ot as at,al as b,_t as bt,yu as c,Ct as ct,vu as d,Ze as dt,Xt as et,gu as f,We as ft,nu as g,vt as gt,ru as h,yt as ht,mu as i,Ut as it,Wc as j,te as jt,el as k,E as kt,lu as l,wt as lt,iu as m,Ue as mt,fu as n,Zt as nt,hu as o,Tt as ot,cu as p,He as pt,oa as q,_u as r,A as rt,bu as s,Et as st,xu as t,j as tt,Tu as u,Ve as ut,$c as v,gt as vt,Kl as w,ve as wt,cl as x,st as xt,sl as y,ht as yt,_o as z};