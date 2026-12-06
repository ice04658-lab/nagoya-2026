const airport = '中部國際機場';
const via = 'VIA INN 名古屋新幹線口';
const amanek = 'HOTEL AMANEK Hida Takayama';
const vessel = 'VESSEL INN 榮';
const comfort = '中部國際機場 舒適飯店（Comfort Hotel）';
const vesselMap = 'ベッセルイン栄駅前';
const oldTown = '飛驒高山 三町筋';
const ropeway = '新穗高纜車站';
const jr = ['JR 東海時刻資訊', 'https://railway.jr-central.co.jp/time-schedule/'];
const meitetsu = ['名鐵列車資訊', 'https://www.meitetsu.co.jp/'];
const nohi = ['濃飛巴士路線', 'https://www.nouhibus.co.jp/route_bus/shinhotaka-line/'];
// 外部網址僅連接已知 HTTPS 來源，不能把未解析分享短網址當成已核實的餐廳地址。
function externalLink(label, url) {
  const parsed = new URL(url);
  if (parsed.protocol !== 'https:') return '';
  return `<a href="${escapeHtml(parsed.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`;
}

const days = [
  {
    date: '12/07', weekday: '一', city: '名古屋', title: '抵達名古屋',
    summary: '熱田神宮、鰻魚飯與名古屋站夜景。',
    stay: via, hotelMap: via,
    sources: [meitetsu, ['中部國際機場', 'https://www.centrair.jp/'], ['MOOMIN SHOP NAGOYA 官方資訊', 'https://www.moomin.co.jp/shops/moominshop/nagoya'], ['Gate Tower Mall 商店樓層導覽', 'https://www.jr-tgm.com/floorguide'], ['12/7 雞翅居酒屋使用者分享地圖', 'https://share.google/lUkntslBVyHrHpLy1']],
    cards: [
      { title: '台北 → 中部國際機場', transport: '飛機', items: [
        ['08:45', '台灣虎航 IT206｜桃園國際機場第一航廈（T1）起飛', '出發機場、航廈與報到櫃檯請依電子機票及航空公司公告再次確認。'],
        ['12:30', '抵達中部國際機場', '', airport]
      ] },
      { title: '機場航廈接駁', transport: '接駁', items: [
        ['13:00', '第二航廈出關後搭航廈間接駁巴士', '行程表註記約每 15 分鐘一班，實際班距、上下車位置與後續交通待確認。', '中部国際空港 第2ターミナル']
      ] },
      { title: '熱田神宮與鰻魚飯', items: [
        ['15:00', '熱田神宮', '📕 御朱印收集提醒：參拜後確認授與所位置、受理時間及初穗料。', '熱田神宮'],
        ['16:00', '熱田蓬萊軒本店', '吃鰻魚飯。表列 16:30 開門，實際營業時間、候位或預約方式待確認。', 'あつた蓬莱軒 本店']
      ] },
      { title: '神宮 → 名古屋', transport: '轉乘', items: [
        ['17:00', '搭名鐵或計程車', '表列名鐵約 30 分鐘、計程車約 20 分鐘。實際車次、車程與票價待確認。', '名古屋站']
      ] },
      { title: '飯店 Check-in', items: [
        ['18:00', via, '📚 AD把拔想逛：Melonbooks 名古屋店就在名古屋站太閤通口側（椿町 21-2 一帶）；若有時間可順路，營業時間與實際店址請當日再核對。', via, [['AD把拔｜Melonbooks 名古屋店', 'メロンブックス 名古屋店 椿町21-2']]]
      ] },
      { title: '名古屋站購物與夜景', items: [
        ['19:00', 'JR Gate Tower／Takashimaya Gate Tower Mall', '🛍️ 興趣候選樓層清單：JR Gate Tower 11F UNIQLO／GU；Takashimaya Gate Tower Mall 7F SNOOPY TOWN、6F MOOMIN／ORBIS／Aiam、5F @cosme／JEANASIS／Ungrid、1F 橡子共和國。Mall 官網一般營業至20:00，部分店家不同；本晚時間有限，先選逛 MOOMIN，並以官方樓層圖核對。', 'JR Gate Tower 名古屋', [['11F UNIQLO／GU', 'JRゲートタワー ユニクロ GU 11階'], ['7F SNOOPY TOWN', 'スヌーピータウンショップ 名古屋店'], ['6F ORBIS', 'オルビス タカシマヤ ゲートタワーモール'], ['6F Aiam（待核對）', 'Aiam タカシマヤ ゲートタワーモール'], ['5F @cosme', '@cosme NAGOYA ゲートタワーモール'], ['5F JEANASIS／Ungrid', 'JEANASIS Ungrid 名古屋 ゲートタワーモール'], ['1F 橡子共和國', 'どんぐり共和国 名古屋 タカシマヤ ゲートタワーモール']]],
        ['19:00 同區順逛', '🛍️ MOOMIN SHOP NAGOYA（姆明官方專賣店）', 'Takashimaya Gate Tower Mall 6F，官方營業時間 10:00–20:00。建議優先逛這間再看夜景；實際閉店或入場限制請當日確認。', 'MOOMIN SHOP NAGOYA 名古屋 ゲートタワーモール 6F'],
        ['20:00', 'Sky Promenade', '看夜景。營業時間、最晚入場及票價待確認。', 'Sky Promenade Midland Square 名古屋']
      ] },
      { title: '居酒屋吃炸雞翅', items: [['21:00', '🍗 炸雞翅居酒屋｜已選定店家（店名待核對）', '直接開啟下方的使用者分享地圖連結導航。短網址尚無法解析店名／地址，請勿將一般搜尋結果視為指定餐廳。', '']], links: [['🍗 開啟使用者指定的 Google 地圖', 'https://share.google/lUkntslBVyHrHpLy1']] },
      { title: '回飯店休息', items: [['22:00', '休息']] }
    ]
  },
  {
    date: '12/08', weekday: '二', city: '高山', title: '高山古街散策',
    summary: '宮川朝市、古街小吃、神社與泡湯。',
    stay: amanek, hotelMap: 'ホテルアマネク飛騨高山 岐阜県高山市花里町4-75-3',
    sources: [jr, ['濃飛巴士官網', 'https://www.nouhibus.co.jp/'], ['Dining BULL 餐廳資料及預約入口', 'https://autoreserve.com/ja/restaurants/fFuRAKu4Q8jb15uNGPG4'], ['HOTEL AMANEK 官方網站與交通', 'https://amanekhotels.jp/hidatakayama/access/']],
    cards: [
      { title: '名古屋 → 高山', transport: '交通待確認', items: [
        ['07:43', '名古屋出發', '表內同列 JR 名古屋站（新幹線出口）與濃飛巴士，交通工具、乘車地點、班次與票價待最終確認。若搭巴士，沿途可看國道風光。', 'JR 名古屋駅 新幹線口'],
        ['約 10:20', '預計抵達高山', '', '高山站']
      ] },
      { title: '飯店寄放行李', items: [['約 10:20', amanek, '✅ 新住宿：HOTEL AMANEK Hida Takayama（ホテルアマネク飛騨高山）。地址：岐阜県高山市花里町4-75-3；JR 高山站東口步行約 3 分鐘。官方提供寄放行李服務；抵達後可先寄放。入住時間 15:00 起。', 'ホテルアマネク飛騨高山 岐阜県高山市花里町4-75-3']] },
      { title: '高山古街散策', items: [
        ['11:00', '宮川朝市', '行程表註記只到 12:00，當日營業時間待確認。', '高山 宮川朝市'],
        ['12:00', '飛驒高山老街', '逛老街、吃小吃。', oldTown, [['備選正餐 Mikado', 'みかど 高山']]],
        ['13:00', '櫻山八幡宮', '', '桜山八幡宮'],
        ['14:00', '飛驒高山老街', '回老街繼續散步。', oldTown]
      ] },
      { title: '日枝神社', items: [['15:00', '參拜日枝神社', '', '日枝神社 飛騨高山']] },
      { title: '陣屋稻荷神社', items: [['17:00', '參拜陣屋稻荷神社', '表列約 12 分鐘步行，接續晚餐。', '陣屋稲荷神社 高山']] },
      { title: 'Dining BULL 晚餐｜18:30 已預約', items: [['18:30', '🍽️ 炭焼きレストラン dining BULL（高山）', '✅ 使用者提供預約時間 18:30。地址：岐阜県高山市八軒町1-30，主打飛驒牛炭烤；預約人數、店家確認信及路線請自行核對。', '炭焼きレストラン dining BULL 岐阜県高山市八軒町1-30']], links: [['Dining BULL 餐廳資料／預約平台', 'https://autoreserve.com/ja/restaurants/fFuRAKu4Q8jb15uNGPG4']] },
      { title: '飯店休息與泡湯', items: [['20:00', '返回 HOTEL AMANEK 休息、泡湯', '飯店頂樓設有溫泉大浴場、SPA 與三溫暖；不同設施的使用規範、營運時間與 SPA 服裝要求請以入住當日公告為準。', 'ホテルアマネク飛騨高山 岐阜県高山市花里町4-75-3']] }
    ]
  },
  {
    date: '12/09', weekday: '三', city: '新穗高・名古屋', title: '新穗高雪山日',
    summary: '上午賞雪，下午經高山轉 JR 回名古屋。',
    stay: vessel, hotelMap: vesselMap,
    sources: [nohi, jr, ['MIRAI TOWER 2026 冬季光影活動', 'https://www.nagoya-tv-tower.co.jp/event/star-illumination-2026/']],
    cards: [
      { title: '高山 → 新穗高', transport: '濃飛巴士', items: [
        ['07:40', '高山濃飛巴士中心出發', '從 HOTEL AMANEK Hida Takayama 前往濃飛巴士中心：飯店官網表示距高山站東口步行約 3 分鐘，請提早離開飯店並確認巴士月台。套票：奧飛驒まるごとバリューきっぷ；適用範圍、價格與班次待確認。', '高山濃飛巴士中心'],
        ['09:16', '抵達新穗高纜車站', '', ropeway]
      ] },
      { title: '新穗高賞雪冒險', items: [
        ['09:16', '抵達後搭乘兩段纜車', '表列全程約 25 分鐘，當日營運、天候與票價待確認。', ropeway],
        ['10:00', '西穗高口展望台、頂之森賞雪', '', '西穂高口駅 展望台', [['頂之森', '頂の森 新穂高ロープウェイ']]],
        ['11:00', '山頂咖啡', '喝咖啡、準備下山。店家開放時間待確認。', '新穂高ロープウェイ 西穂高口 カフェ'],
        ['12:15', '搭乘下山纜車']
      ] },
      { title: '新穗高 → 高山', transport: '濃飛巴士', items: [
        ['12:55', '新穗高纜車站搭巴士', '回程班次、票價與雪天行車狀況待確認。', ropeway],
        ['14:31', '抵達高山，轉乘 JR', '', 'JR 高山站']
      ] },
      { title: '高山 → 名古屋', transport: 'JR 特急', items: [
        ['15:34', '主要班次｜JR 特急「飛驒」', '候選班次：14:46（轉乘較趕）、16:33（較晚）。出發前核對時刻、轉乘與訂位，依當天狀況擇一搭乘。', 'JR 高山站'],
        ['18:06', '主要班次抵達名古屋，取行李', '取件位置與可取件時間待確認。', 'JR 名古屋站']
      ] },
      { title: '中部電力 MIRAI TOWER｜20:30 訂位前順遊', items: [
        ['20:00 左右', '🗼 MIRAI TOWER 塔外夜景與 Hisaya-odori Park 散步', '優先拍攝夜間點燈的塔體、久屋大通公園街景，不用排隊就能欣賞。依從名古屋站抵達榮的實際時間彈性縮短。', '中部電力 MIRAI TOWER', [['久屋大通公園', 'RAYARD Hisaya-odori Park']]],
        ['備選・時間充裕才去', '✨ 90m Sky Deck「NAKED 天空のSTAR ILLUMINATION 2026」', '2026/11/16–2027/2/28 舉辦；12/9 平日夜間 17:00–21:00，最晚 20:40 入場。但 20:30 已預約 PEANUTS Cafe，原則不建議當晚登塔，避免遲到；如要登塔需另行調整先後。', 'MIRAI TOWER Sky Deck 名古屋']
      ] },
      { title: 'PEANUTS Cafe Nagoya｜20:30 已預約', items: [['20:30', '🥜 PEANUTS Cafe Nagoya 用餐', '✅ 使用者提供預約時間 20:30；請以訂位確認資料核對分店、入座及取消規則，先於預約前抵達。', 'PEANUTS Cafe Nagoya']] }
    ]
  },
  {
    date: '12/10', weekday: '四', city: '名古屋・榮', title: '大須與榮購物日',
    summary: '大須商店街、PARCO、榮商圈與溫泉浴場。',
    stay: vessel, hotelMap: vesselMap,
    sources: [['名古屋市交通局', 'https://www.kotsu.city.nagoya.jp/'], ['PG馬麻｜#C-pla 名古屋大須店官方商店街介紹', 'https://mail.nagoya-info.jp/souvenir/detail/96/'], ['PG馬麻｜よっちゃん小吃店商店街介紹', 'https://www.kinsyachi.com/shop/yochan/'], ['大須駿河屋官方店鋪', 'https://www.suruga-ya.jp/feature/realstore/osu_main/index.html'], ['MANDARAKE 名古屋官方店鋪', 'https://www.mandarake.co.jp/dir/ngy/index-en.html'], ['らしんばん大須官方店鋪', 'https://www.lashinbang.com/store/38/'], ['Gamers 名古屋官方店鋪', 'https://www.gamers.co.jp/shop/detail.php?id=12'], ['Gee! Store 名古屋官方店鋪', 'https://www.geestore.com/geenet/geestore/nagoya'], ['吉伊卡哇專賣店（PARCO 東館 3F）', 'https://nagoya.parco.jp/shop/detail/?cd=028146'], ['魔法吉伊卡哇主題店（東館 B1F）', 'https://nagoya.parco.jp/shop/detail/?cd=029195']],
    cards: [
      { title: '大須散策｜團員分頭逛', items: [
        ['09:00', '大須觀音寺', '📕 御朱印收集提醒（寺院）：確認納經所受理時間與納經料；先一起參拜再分頭行動。', '大須観音'],
        ['10:00', '大須商店街集合／自由逛', 'PG馬麻與AD把拔分頭逛街，約 12:00 前往 PARCO；各店營業時間不同，多數 10:00～11:00 才陸續開門，先選已營業的店。', '大須商店街']
      ] },
      { title: '🍡 PG馬麻｜大須吃喝・雜貨・扭蛋', items: [
        ['10:00 起（視店家營業）', '商店街特色小吃巡禮', '候選：大須味噌串炸、糰子、外郎糕（ういろう）、鯛魚燒或可麗餅；遇到有營業的攤位再決定，不必全部吃。', '大須商店街 食べ歩き'],
        ['10:00 起', '🎰 #C-pla 名古屋大須店（扭蛋專賣）', '大須萬松寺通商店街內，名古屋官方觀光資訊介紹有約1400種扭蛋；若有營業，適合尋找吉伊卡哇、動漫角色或可愛迷你玩具。', '#C-pla 名古屋大須店'],
        ['11:00 起（順路）', '🍓 よっちゃん｜草莓糖葫蘆・小吃', '大須3-30-1，商店街公開資料營業 11:00–19:00，主打草莓糖葫蘆、起司球等；若有營業再買。', 'よっちゃん 大須3丁目30-1'],
        ['順路選逛', '其他扭蛋與可愛雜貨', '若還有時間，可找 #C-pla 大須2號店或商店街小物，依現場營業與路線決定。', '#C-pla 名古屋大須2号店'],
        ['順路選逛', '大須伴手禮／甜點候選', '有時間可選購特色日式點心或可愛角色小物，午前營業與售完狀況請當日確認。', '大須商店街 和菓子 スイーツ']
      ] },
      { title: '🎮 AD把拔｜大須動漫同人必逛', items: [
        ['必逛', '駿河屋 名古屋大須本館', '大須3-32-23，3F–5F；10:00–21:00。動漫、遊戲及同人相關樓層。', '駿河屋 名古屋大須本館'],
        ['必逛・時間衝突提醒', 'MANDARAKE 名古屋店', '大須3-18-21；官網營業 12:00–20:00。原本預計 12:00 前離開大須去 PARCO，因此無法在 10:00–12:00 完成此店；若要必逛，須延後 PARCO 行程或另排時間。', 'まんだらけ 名古屋店'],
        ['必逛', 'らしんばん 名古屋大須店', '大須3-10-35 MultinaBox 2F；動漫周邊、同人商品。請留意實際開門時間與停留時間。', 'らしんばん 名古屋大須店'],
        ['必逛', 'Gamers 名古屋店', '大須3-30-40 萬松寺大樓 1F；官方資訊營業 10:00–21:00。', 'ゲーマーズ 名古屋店'],
        ['有時間再逛', 'Gee! Store 名古屋', '大須3-11-34；平日 11:00–20:00，服飾／角色周邊。', 'ジーストア 名古屋']
      ] },
      { title: '名古屋 PARCO', items: [
        ['12:00', '🧸 ちいかわらんど 名古屋 PARCO 店（吉伊卡哇官方專賣店）', '名古屋 PARCO 東館 3F，館內基本營業時間 10:00–20:00；部分新品或活動可能需事前預約入場，出發前查看官方公告。', 'ちいかわらんど 名古屋パルコ 東館 3F'],
        ['同棟順逛', '✨ まじかるちいかわストア（魔法吉伊卡哇）', '名古屋 PARCO 東館 B1F，為另一間主題商店；先確認當日營業、活動檔期及入場規則。', 'まじかるちいかわストア 名古屋パルコ 東館 B1F'],
        ['13:00', '西館流行美妝、東館 IP 商品', '可分頭逛，店家與營業時間待確認。', '', [['PARCO 西館', '名古屋PARCO 西館'], ['PARCO 東館', '名古屋PARCO 東館']]]
      ] },
      { title: '榮商圈購物', items: [
        ['15:00', 'GU／UNIQLO', '門市與營業時間待確認。', '', [['GU', 'GU 名古屋 栄'], ['UNIQLO', 'UNIQLO 名古屋 栄']]],
        ['17:00', '榮 LOFT', '', 'ロフト 名古屋 栄']
      ] },
      { title: '回飯店放戰利品', items: [['18:00', vessel, '', vesselMap]] },
      { title: '溫泉浴場', items: [['19:00', '泡湯', '浴場與開放時間待確認。']] },
      { title: '魚河岸本舗 ぴち天 本店', items: [['22:00', '晚間用餐', '12/10 優惠、營業時間、最後點餐及預約方式待確認。', '魚河岸本舗 ぴち天 本店']] }
    ]
  },
  {
    date: '12/11', weekday: '五', city: '犬山・中部機場', title: '犬山半日遊與機場住宿',
    summary: '別小江神社、犬山城下町與天守，晚間前往機場。',
    stay: comfort, hotelMap: 'コンフォートホテル中部国際空港',
    sources: [meitetsu, ['國寶犬山城', 'https://inuyama-castle.jp/']],
    cards: [
      { title: '別小江神社', items: [['09:00', '參拜別小江神社', '📕 御朱印收集提醒：以特色季節限定款聞名，請確認當日授與方式、時間及初穗料。', '別小江神社']] },
      { title: '前往犬山', transport: '轉乘', items: [['10:00', '往犬山城下町移動', '路線、車次與車資待確認。']] },
      { title: '犬山半日遊', items: [
        ['12:00', '犬山城下町', '', '犬山城下町'],
        ['14:00', '三光稻荷神社', '', '犬山 三光稲荷神社'],
        ['16:00', '犬山城登天守', '最後入場時間、票價與當日開放狀況待確認。', '犬山城']
      ] },
      { title: '返回名古屋方向', transport: '轉乘', items: [['17:00', '從犬山返回', '交通工具、轉乘站、班次與車資待確認。']] },
      { title: '領取寄放行李', items: [['18:00', '取行李', '取件位置與可取件時段待確認。']] },
      { title: '找晚餐', items: [['19:00', '晚餐店家待確認']] },
      { title: '前往機場飯店', transport: '轉乘', items: [['20:00', comfort, '交通工具、班次與車資待確認。', 'コンフォートホテル中部国際空港']] }
    ]
  },
  {
    date: '12/12', weekday: '六', city: '中部機場・台灣', title: '搭機返台',
    summary: '機場採買蝦餅與伴手禮，搭機返台。',
    sources: [['中部國際機場', 'https://www.centrair.jp/'], ['蝦仙貝之里｜T1 Sky Town 官方店鋪資訊', 'https://www.centrair.jp/tzh/shop-dine/shop/ebisenbei.html'], ['T1／T2 航廈接駁資訊', 'https://www.centrair.jp/en/access/bus.html']],
    cards: [
      { title: '機場採買｜先 T1、再 T2', items: [
        ['10:00（暫定）', '🍤 蝦仙貝之里（えびせんべいの里）', '✅ 位置：中部國際機場第一航廈 T1，4F Sky Town ちょうちん横丁；官方營業時間 08:00–21:00。實際營業、庫存及排隊請當日確認；留意購物時間。', 'えびせんべいの里 セントレア 4F スカイタウン'],
        ['買完立即前往 T2', '🚶／🚌 轉往第二航廈辦理虎航 IT207 報到', '你的回程班機從 T2 起飛。T1 Access Plaza 與 T2 間有接駁巴士，也可依官方指示步行；務必預留跨航廈、排隊、託運及安檢時間，不要為了蝦餅耽誤班機。', '中部国際空港 第2ターミナル']
      ] },
      { title: '中部國際機場 → 台灣', transport: '飛機', items: [
        ['13:15', '台灣虎航 IT207｜中部國際機場第二航廈（T2）起飛返台', '請依電子機票及航空公司公告確認航廈、報到櫃檯與登機時間；提前辦理報到。', '中部国際空港 第2ターミナル']
      ] }
    ]
  }
];

const mustVisit = new Set([
  '熱田神宮', '高山古街散策', '新穗高賞雪冒險', '大須商店街', '名古屋 PARCO', '犬山城登天守'
]);
const transportColors = {
  'JR 特急': 'rail',
  '濃飛巴士': 'bus',
  '接駁': 'bus',
  '飛機': 'air'
};
const highlight = '<span class="must-visit">必去</span>';
const goshuinSites = new Set(['熱田神宮', '大須觀音寺', '參拜別小江神社']);
const goshuinBadge = '<span class="goshuin-badge" aria-label="御朱印收集地點">📕 御朱印</span>';

const itinerary = document.querySelector('#itinerary');
const navLinks = document.querySelectorAll('.days a');
const escapeHtml = value => value.replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function mapLink(query, label = 'Google Maps') {
  const url = new URL('https://www.google.com/maps/search/');
  url.searchParams.set('api', '1');
  url.searchParams.set('query', query);
  return `<a class="map" href="${escapeHtml(url.href)}" aria-label="${escapeHtml(label + '：' + query)}">${escapeHtml(label)} ↗</a>`;
}

function renderOverview() {
  return `
    <div class="section-head"><h2 id="view-title" tabindex="-1">行程總覽</h2><span class="mini">2026 年 12 月</span></div>
    <div class="day-grid">
      ${days.map((day, index) => `
        <a class="day-card tint-${index % 3}" href="#day-${index + 1}">
          <span class="card-meta"><time datetime="2026-12-${escapeHtml(day.date.slice(3))}">DAY ${index + 1} · ${escapeHtml(day.date)}（${escapeHtml(day.weekday)}）</time><span>${escapeHtml(day.city)}</span></span>
          <h3>${escapeHtml(day.title)}</h3>
          <p>${escapeHtml(day.summary)}</p>
          <span class="card-bottom">${day.stay ? '住宿 · ' + escapeHtml(day.stay) : '返台日'}<span aria-hidden="true">↗</span></span>
        </a>`).join('')}
    </div>`;
}

function renderCard({ title, transport, items, links = [] }) {
  return `
    <li class="timeline-card${transport ? ' transport-card' : ''}">
      <div class="timeline-meta">
        <span class="period">${escapeHtml(items[0][0])}</span>
        ${transport ? `<span class="transport-label ${transportColors[transport] ?? 'transfer'}">${escapeHtml(transport)}</span>` : ''}
      </div>
      <h3>${escapeHtml(title)} ${mustVisit.has(title) ? highlight : ''}</h3>
      <ul class="card-items" role="list">
        ${items.map(([time, name, detail, place, extra = []], index) => `
          <li class="card-item">
            ${index ? `<span class="period">${escapeHtml(time)}</span>` : ''}
            <div>
              <p class="item-name">${escapeHtml(name)} ${mustVisit.has(name) ? highlight : ''} ${goshuinSites.has(name) ? goshuinBadge : ''}</p>
              ${detail ? `<p class="item-note">${escapeHtml(detail)}</p>` : ''}
              ${place || extra.length ? `<div class="actions">
                ${place ? mapLink(place) : ''}
                ${extra.map(([label, query]) => mapLink(query, label)).join('')}
              </div>` : ''}
            </div>
          </li>`).join('')}
      </ul>
      ${links.length ? `<div class="actions">${links.map(([label, url]) => externalLink(label, url)).join('')}</div>` : ''}
    </li>`;
}


/* 每日旅行小任務：依當日已排定活動設計，完全不需要多跑景點。 */
const dailyQuests = [
  [
    { id: 'd1-photo', icon: '📸', title: '日本第一張合照', detail: '在熱田神宮或名古屋站附近拍下這趟旅行的第一張合照。' },
    { id: 'd1-unagi', icon: '🍱', title: '鰻魚飯開箱', detail: '如果有順利用餐，記錄今天的鰻魚飯照片。' },
    { id: 'd1-wings', icon: '🍗', title: '名古屋手羽先挑戰', detail: '晚餐有機會時，試試名古屋特色炸雞翅。' },
    { id: 'd1-view', icon: '🌃', title: '夜景尋找亮點', detail: '在 Sky Promenade 找到最喜歡的一片夜景。' },
    { id: 'd1-souvenir', icon: '🎁', title: '第一份小紀念', detail: '在名古屋站找到一件讓你想帶回家的小物。' },
    { id: 'd1-extra-airport', icon: '🛬', title: '抵達紀念', detail: '在中部機場拍一張落地紀念照' },
    { id: 'd1-extra-atsuta', icon: '⛩️', title: '熱田神宮參道', detail: '拍下參道最喜歡的大樹' },
    { id: 'd1-extra-goshuin', icon: '📕', title: '熱田御朱印', detail: '若授與所開放就收集御朱印' },
    { id: 'd1-extra-unagi', icon: '🍱', title: '鰻魚飯三吃', detail: '在蓬萊軒試試加佐料及茶泡飯' },
    { id: 'd1-extra-gate', icon: '🛍️', title: 'Gate Tower 尋寶', detail: '選一件想推薦給旅伴的商品' },
    { id: 'd1-extra-piyorin', icon: '🐤', title: '小雞甜點', detail: '名古屋站若遇 Piyorin 就拍照，售完跳過' },
    { id: 'd1-extra-sky', icon: '🌃', title: '夜景找地標', detail: '從 Sky Promenade 找一個去過的地標' },
    { id: 'd1-extra-tenmusu', icon: '🍙', title: '天むす', detail: '在既定路線遇到天婦羅飯糰就試吃' }
  ],
  [
    { id: 'd2-beef', icon: '🥩', title: '飛驒牛美食獵人', detail: '在高山吃到一種飛驒牛料理，拍照記錄。' },
    { id: 'd2-gohei', icon: '🍡', title: '尋找五平餅', detail: '逛古街時找找飛驒地區的五平餅，有賣再試吃。' },
    { id: 'd2-street', icon: '🏘️', title: '古街繪本取景', detail: '在三町筋拍一張像日系繪本封面的街景照。' },
    { id: 'd2-goshuin', icon: '📕', title: '神社參拜小紀錄', detail: '到櫻山八幡宮或日枝神社時，記下最喜歡的一個細節；御朱印依授與時間決定。' },
    { id: 'd2-snack', icon: '🍮', title: '高山甜點尋寶', detail: '在既定老街路線找一款沒吃過的在地甜點。' },
    { id: 'd2-extra-market', icon: '🍎', title: '宮川朝市尋寶', detail: '找一種飛驒在地農產品' },
    { id: 'd2-extra-sarubobo', icon: '🔴', title: '飛驒娃娃', detail: '在三町筋找到一個さるぼぼ' },
    { id: 'd2-extra-beefsushi', icon: '🥩', title: '飛驒牛壽司', detail: '有營業攤位時試吃飛驒牛握壽司' },
    { id: 'd2-extra-sake', icon: '🍶', title: '酒藏杉玉', detail: '找古街酒藏門口的杉玉裝飾' },
    { id: 'd2-extra-dango', icon: '🍡', title: '高山醬油糰子', detail: '有營業時試試醬油烤糰子' },
    { id: 'd2-extra-hachimangu', icon: '⛩️', title: '櫻山八幡宮', detail: '找到最喜歡的參道或社殿細節' },
    { id: 'd2-extra-hie', icon: '🌲', title: '日枝神社', detail: '觀察神社的森林景色' },
    { id: 'd2-extra-inari', icon: '🦊', title: '陣屋稻荷', detail: '找找狐狸或稻荷相關元素' },
    { id: 'd2-extra-mikado', icon: '🍽️', title: 'Mikado 備案', detail: '若改選 Mikado 用餐，記下最好吃的一道菜' },
    { id: 'd2-extra-bull', icon: '🥘', title: 'Dining Bull', detail: '選出當晚最喜歡的餐點' }
  ],
  [
    { id: 'd3-snow', icon: '❄️', title: '雪山第一張照片', detail: '在開放的安全觀景區拍一張雪景；沒有積雪就改拍山景。' },
    { id: 'd3-coffee', icon: '☕', title: '山上的暖心一杯', detail: '若店家營業，在山頂喝一杯熱飲。' },
    { id: 'd3-view', icon: '🏔️', title: '尋找最美山峰', detail: '在西穗高口展望台挑選一座最喜歡的山峰合照。' },
    { id: 'd3-friend', icon: '🧣', title: '冬日雙人照', detail: '用圍巾或毛帽當主題拍張雙人冬日合照。' },
    { id: 'd3-peanuts', icon: '🥜', title: '史努比的小驚喜', detail: '如果 PEANUTS Cafe 營業且來得及，找一款最喜歡的主題小物。' },
    { id: 'd3-extra-bus', icon: '🚌', title: '雪國車窗', detail: '安全地欣賞高山往新穗高的山景' },
    { id: 'd3-extra-ropeway', icon: '🚡', title: '纜車觀景', detail: '找出窗外最壯觀的一幕' },
    { id: 'd3-extra-summit', icon: '🏔️', title: '山頂合照', detail: '在開放觀景區留下雪山紀念照' },
    { id: 'd3-extra-forest', icon: '🌲', title: '頂之森', detail: '如開放且路面安全，找槍之迴廊的景色' },
    { id: 'd3-extra-gokan', icon: '☕', title: 'GOKAN 熱飲', detail: 'CAFÉ GOKAN 有營業時喝杯熱飲' },
    { id: 'd3-extra-wood', icon: '🪵', title: '山頂木作', detail: '在商店尋找飛驒木工特色小物' },
    { id: 'd3-extra-mirai', icon: '🗼', title: 'MIRAI TOWER', detail: '在榮商圈拍一張電視塔夜景' },
    { id: 'd3-extra-peanuts-decor', icon: '🥜', title: 'PEANUTS 裝飾', detail: '若咖啡廳有營業，找到喜歡的角色裝飾' },
    { id: 'd3-extra-jr', icon: '🚆', title: 'JR 車窗收藏', detail: '回名古屋時拍下沿途風景' }
  ],
  [
    { id: 'd4-chiikawa', icon: '🧸', title: '吉伊卡哇尋寶', detail: '在 PARCO 找到你覺得最可愛的一項吉伊卡哇商品。' },
    { id: 'd4-osu', icon: '🎮', title: '動漫小店發現', detail: '在大須商店街發現一家以前沒逛過的動漫周邊店。' },
    { id: 'd4-partner', icon: '💝', title: '替旅伴挑禮物', detail: '在既定購物路線選一件小禮物或拍照推薦給旅伴。' },
    { id: 'd4-snack', icon: '🍡', title: '大須散步點心', detail: '有遇到感興趣的小吃時，選一款一起分著吃。' },
    { id: 'd4-loft', icon: '✏️', title: 'LOFT 文具寶藏', detail: '在榮 LOFT 找到最想帶回台灣的一件文具或雜貨。' },
    { id: 'd4-extra-kannon', icon: '📕', title: '大須觀音御朱印', detail: '若納經所開放就收集御朱印' },
    { id: 'd4-extra-street', icon: '🏮', title: '大須街景', detail: '拍下最熱鬧的商店街角落' },
    { id: 'd4-extra-uirou', icon: '🍡', title: '外郎糕', detail: '遇到營業店家時試吃ういろう' },
    { id: 'd4-extra-miso', icon: '🍢', title: '味噌串炸', detail: '在大須有營業的店家試試味噌串カツ' },
    { id: 'd4-extra-parco', icon: '🧸', title: 'PARCO 角色店', detail: '找到最可愛的角色商品' },
    { id: 'd4-extra-beauty', icon: '💄', title: 'PARCO 西館美妝', detail: '找一件喜歡的日本美妝' },
    { id: 'd4-extra-gu', icon: '👕', title: 'GU 選物', detail: '找一件實穿的平價衣服' },
    { id: 'd4-extra-uniqlo', icon: '🧦', title: 'UNIQLO 選物', detail: '找一件適合冬季的服飾' },
    { id: 'd4-extra-loft', icon: '✏️', title: 'LOFT 文具', detail: '找到有趣的日本文具' },
    { id: 'd4-extra-hotel', icon: '🧳', title: '整理戰利品', detail: '回飯店後整理並拍照' },
    { id: 'd4-extra-pichiten', icon: '🍤', title: 'ぴち天 美食', detail: '若有用餐，選一道最推薦的料理' }
  ],
  [
    { id: 'd5-castle', icon: '🏯', title: '犬山城最佳角度', detail: '在開放參觀區域拍一張最喜歡的犬山城照片。' },
    { id: 'd5-goshuin', icon: '📕', title: '御朱印收集日', detail: '別小江或三光稻荷神社如有授與，收集一枚御朱印。' },
    { id: 'd5-dango', icon: '🍡', title: '犬山城下町點心', detail: '找一款犬山城下町看起來最誘人的小點心。' },
    { id: 'd5-wish', icon: '⛩️', title: '旅程心願', detail: '在參拜時想一個今年最想完成的小目標。' },
    { id: 'd5-photo', icon: '📷', title: '最後一張名古屋合照', detail: '離開名古屋前，留下你們最喜歡的一張合照。' },
    { id: 'd5-extra-wakeoe', icon: '📕', title: '別小江御朱印', detail: '如果授與所開放就挑一款御朱印' },
    { id: 'd5-extra-decor', icon: '🌸', title: '別小江佈置', detail: '拍最喜歡的季節裝飾' },
    { id: 'd5-extra-town', icon: '🍡', title: '犬山城下町串點心', detail: '試吃串糰子或五平餅' },
    { id: 'd5-extra-heart-sweet', icon: '💕', title: '愛心小點', detail: '找找愛心形狀和菓子' },
    { id: 'd5-extra-sanko', icon: '💗', title: '三光稻荷繪馬', detail: '拍下愛心繪馬' },
    { id: 'd5-extra-torii', icon: '⛩️', title: '朱紅鳥居', detail: '在三光稻荷拍鳥居' },
    { id: 'd5-extra-castle', icon: '🏯', title: '犬山城天守', detail: '如開放就拍一張天守照片' },
    { id: 'd5-extra-river', icon: '🌊', title: '木曾川', detail: '從安全位置觀賞河景' },
    { id: 'd5-extra-souvenir', icon: '🎁', title: '犬山小物', detail: '挑一件城下町特色小物' },
    { id: 'd5-extra-hotel', icon: '🧳', title: '機場飯店達陣', detail: '完成取行李與轉乘' }
  ],
  [
    { id: 'd6-ebi', icon: '🍤', title: '蝦餅伴手禮達成', detail: '在機場挑選一款蝦餅伴手禮帶回台灣。' },
    { id: 'd6-favorite', icon: '💌', title: '六天旅行 MVP', detail: '各自選出這趟最喜歡的景點，互相分享原因。' },
    { id: 'd6-snack', icon: '🛍️', title: '最後的伴手禮', detail: '在登機前確認還有沒有想買的小禮物。' },
    { id: 'd6-album', icon: '📸', title: '精選三張旅行照', detail: '各自挑出三張最喜歡的旅行照片。' },
    { id: 'd6-next', icon: '✈️', title: '下一趟旅行願望', detail: '回程時和旅伴聊聊下一次最想去哪裡。' },
    { id: 'd6-extra-ebi', icon: '🍤', title: '蝦煎餅之里', detail: '時間允許才去 T1 購物區，勿耽誤 T2 報到' },
    { id: 'd6-extra-gift', icon: '🎁', title: '最後伴手禮', detail: '挑一件名古屋限定點心' },
    { id: 'd6-extra-checkin', icon: '✈️', title: 'T2 報到', detail: '確認 IT207 櫃檯與託運' },
    { id: 'd6-extra-rank', icon: '🏆', title: '六天前三名', detail: '選出最好吃最好玩最好買' },
    { id: 'd6-extra-album', icon: '📸', title: '旅行代表照', detail: '挑出名古屋高山雪山各一張照片' }
  ]
];
const questStoragePrefix = 'nagoya-2026-quest-v1-day-';
function readQuestState(index) {
  const key = questStoragePrefix + (index + 1);
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    const validIds = dailyQuests[index].map(quest => quest.id);
    if (saved && validIds.includes(saved.id)) return { id: saved.id, done: saved.done === true };
  } catch { /* localStorage 可能未開放，仍可使用本次頁面狀態 */ }
  return { id: dailyQuests[index][0].id, done: false };
}
const questStates = dailyQuests.map((_, index) => readQuestState(index));
function storeQuestState(index) {
  try {
    localStorage.setItem(questStoragePrefix + (index + 1), JSON.stringify(questStates[index]));
  } catch { /* 保留本次分頁的互動狀態 */ }
}
function renderQuest(index) {
  const state = questStates[index];
  const quest = dailyQuests[index].find(entry => entry.id === state.id);
  return `
    <section class="travel-quest" aria-labelledby="travel-quest-title">
      <div class="quest-heading">
        <div>
          <p class="quest-eyebrow">DAY ${index + 1} · BONUS QUEST · ${dailyQuests[index].length} 題抽選</p>
          <h3 id="travel-quest-title">🎲 今日旅行小挑戰</h3>
        </div>
        <span class="quest-state">${state.done ? '🎉 已完成' : '✨ 等你解鎖'}</span>
      </div>
      <p class="quest-name">${quest.icon} ${escapeHtml(quest.title)}</p>
      <p class="quest-detail">${escapeHtml(quest.detail)}</p>
      <div class="quest-actions">
        <label class="quest-check">
          <input type="checkbox" data-quest-done="${index}" ${state.done ? 'checked' : ''}>
          <span>任務完成！</span>
        </label>
        <button type="button" class="quest-reroll" data-quest-reroll="${index}">🎲 換一題</button>
      </div>
      <p class="quest-help">純趣味挑戰，不必為了完成任務繞路或影響趕車。進度只保存在這支手機。</p>
    </section>`;
}
function rerollQuest(index) {
  const state = questStates[index];
  const alternatives = dailyQuests[index].filter(quest => quest.id !== state.id);
  if (alternatives.length === 0) return;
  const next = alternatives[Math.floor(Math.random() * alternatives.length)];
  questStates[index] = { id: next.id, done: false };
  storeQuestState(index);
  const card = itinerary.querySelector('.travel-quest');
  if (card) card.outerHTML = renderQuest(index);
}

/* tenki.jp 的公開城市預報連結；不可將跨網站抓取或過期數值標成即時預報。 */
const tenkiForecast = {
  nagoya: ['名古屋市中村區', 'https://tenki.jp/forecast/5/26/5110/23105/10days.html'],
  takayama: ['高山市', 'https://tenki.jp/forecast/5/24/5220/21203/10days.html'],
  inuyama: ['犬山市', 'https://tenki.jp/forecast/5/26/5110/23215/10days.html'],
  centrair: ['中部機場／常滑市', 'https://tenki.jp/forecast/5/26/5110/23216/']
};
const weatherByDay = [
  { areas: ['nagoya', 'centrair'], note: '抵達名古屋：留意機場降雨與夜間市區溫差。' },
  { areas: ['takayama'], note: '高山老街：看降雨與最低溫，注意石板路濕滑。' },
  { areas: ['takayama', 'nagoya'], mountain: true, note: '🏔️ 新穗高纜車山頂的氣溫、強風、降雪與高山市區不同。請另外查當日纜車運行與山區天氣。' },
  { areas: ['nagoya'], note: '大須與榮：雨天可先選擇室內商場，預留街道步行時間。' },
  { areas: ['inuyama', 'centrair'], note: '犬山城及機場飯店：留意風雨及夜間氣溫。' },
  { areas: ['centrair'], note: '返台日：搭機前另外確認航空公司及機場交通公告。' }
];
function renderWeather(index) {
  const info = weatherByDay[index];
  const links = info.areas.map(key => {
    const [name, url] = tenkiForecast[key];
    return externalLink('🌦️ ' + name + '｜查看最新預報', url);
  }).join('');
  const mountain = info.mountain ? externalLink('🚡 新穗高纜車即時運行', 'https://shinhotaka-ropeway.jp/') : '';
  return '<section class="day-weather" aria-label="當日天氣預報">' +
    '<div class="weather-title"><h3>🌤️ 當日天氣預報</h3><span>來源：tenki.jp</span></div>' +
    '<p class="weather-note">點選地區查看最新天氣、最高／最低溫與降水機率。</p>' +
    '<div class="weather-links">' + links + mountain + '</div>' +
    '<p class="weather-note">' + escapeHtml(info.note) + '</p>' +
    '<p class="weather-disclaimer">預報隨時變動；本站不直接擷取 tenki.jp 數值。離線可閱讀行程，但開啟最新預報須連網。</p>' +
    '</section>';
}

function renderDay(day, index) {
  return `
    <div class="section-head"><h2 id="view-title" tabindex="-1">${escapeHtml(day.title)}</h2><span class="mini">DAY ${index + 1} · ${escapeHtml(day.date)}（${escapeHtml(day.weekday)}）</span></div>
    <p class="summary">${escapeHtml(day.summary)} 以下為行程表所列時間，交通與營業資訊請於出發前核對。</p>
    ${renderWeather(index)}
    <ol class="timeline route-enter" role="list" aria-label="每日時間軸">
      ${day.cards.map(renderCard).join('')}
    </ol>
    ${renderQuest(index)}
    ${day.sources ? `<section class="trip-note">
      <h3>交通與營運查詢</h3>
      <div class="actions">${day.sources.map(([label, url]) =>
        `<a href="${escapeHtml(new URL(url).href)}">${escapeHtml(label)} ↗</a>`).join('')}</div>
    </section>` : ''}
    <section class="trip-note stay">
      <h3>當晚住宿</h3>
      <p>${day.stay ? escapeHtml(day.stay) : '返台，無住宿安排。'}</p>
      ${day.hotelMap ? `<div class="actions">${mapLink(day.hotelMap, '飯店地圖')}</div>` : ''}
    </section>
    <div class="day-pager">
      ${index > 0 ? `<a href="#day-${index}">← 前一天</a>` : '<a href="#overview">← 行程總覽</a>'}
      ${index < days.length - 1 ? `<a href="#day-${index + 2}">下一天 →</a>` : '<a href="#overview">行程總覽 →</a>'}
    </div>`;
}

function renderRoute(moveFocus = false) {
  const hash = window.location.hash;
  const match = /^#day-([1-6])$/.exec(hash);
  if (moveFocus && !match && hash !== '#overview' && hash !== '') return;
  const index = match ? Number(match[1]) - 1 : -1;
  document.querySelector('#overview').hidden = index >= 0;
  document.querySelectorAll('[data-overview]').forEach(section => { section.hidden = index >= 0; });
  itinerary.innerHTML = index < 0 ? renderOverview() : renderDay(days[index], index);
  navLinks.forEach(link => {
    if (link.hash === (match ? hash : '#overview')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const activeLink = navLinks[index + 1];
  const dates = activeLink.parentElement;
  dates.scrollLeft = activeLink.offsetLeft - dates.clientWidth / 2 + activeLink.offsetWidth / 2;
  if (moveFocus) {
    const title = document.querySelector('#view-title');
    title.focus({ preventScroll: true });
    (index < 0 ? document.querySelector('#overview') : dates).scrollIntoView({ block: 'start' });
  }
}

renderRoute();
window.addEventListener('hashchange', () => renderRoute(true));
itinerary.addEventListener('click', event => {
  const button = event.target.closest('[data-quest-reroll]');
  if (button) rerollQuest(Number(button.dataset.questReroll));
});
itinerary.addEventListener('change', event => {
  if (!event.target.matches('[data-quest-done]')) return;
  const index = Number(event.target.dataset.questDone);
  questStates[index].done = event.target.checked;
  storeQuestState(index);
  const card = itinerary.querySelector('.travel-quest');
  if (card) card.outerHTML = renderQuest(index);
});

const taipeiDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit'
});
const dayLength = 86_400_000;
const departure = Date.UTC(2026, 11, 7);
const lastDay = Date.UTC(2026, 11, 12);
const countdown = document.querySelector('#countdown');

function updateCountdown() {
  const date = Object.fromEntries(taipeiDate.formatToParts(new Date()).map(({ type, value }) => [type, Number(value)]));
  const today = Date.UTC(date.year, date.month - 1, date.day);
  const elapsed = (today - departure) / dayLength;
  let message = '旅行完成 ♡';
  if (elapsed < 0) message = `距離出發還有 ${-elapsed} 天`;
  else if (elapsed === 0) message = '今天出發！✈️';
  else if (today <= lastDay) message = `旅行第 ${elapsed + 1} 天`;
  countdown.textContent = message;
}

updateCountdown();
// Taipei is UTC+8 throughout the trip. Refresh at the next Taipei midnight
// and when a suspended tab becomes visible again.
function scheduleCountdown() {
  const untilMidnight = dayLength - ((Date.now() + 8 * 3_600_000) % dayLength);
  setTimeout(() => {
    updateCountdown();
    scheduleCountdown();
  }, untilMidnight);
}
scheduleCountdown();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateCountdown();
});
window.addEventListener('pageshow', updateCountdown);

function setupChecklist(id) {
  const section = document.getElementById(id);
  const grid = section.querySelector('.packing-grid');
  const count = document.getElementById(id + '-count');
  const status = document.getElementById(id + '-status');
  const form = document.getElementById(id + '-add-form');
  const input = document.getElementById(id + '-new-item');
  const reset = document.getElementById(id + '-clear');
  const checkedKey = 'nagoya-2026-' + id; // 保留 V3 原本勾選資料
  const customKey = checkedKey + '-custom-v1';
  const builtInIds = new Set([...grid.querySelectorAll('input[type="checkbox"]')].map(el => el.value));
  let checked = [];
  let customItems = [];

  function warnStorage() { status.hidden = false; }
  try {
    const previous = JSON.parse(localStorage.getItem(checkedKey));
    if (Array.isArray(previous)) checked = previous.filter(x => typeof x === 'string');
    const previousCustom = JSON.parse(localStorage.getItem(customKey));
    if (Array.isArray(previousCustom)) {
      const seen = new Set();
      customItems = previousCustom.filter(x => {
        if (!x || typeof x.id !== 'string' || typeof x.text !== 'string' ||
            !x.id.startsWith('custom:') || seen.has(x.id) || builtInIds.has(x.id) ||
            !x.text.trim() || x.text.length > 70) return false;
        seen.add(x.id);
        return true;
      }).slice(0, 100);
    }
  } catch { warnStorage(); }

  function makeCustomRow(item) {
    const row = document.createElement('div');
    row.className = 'custom-checklist-row';
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.value = item.id;
    checkbox.checked = checked.includes(item.id);
    label.append(checkbox, document.createTextNode(item.text));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'custom-item-remove';
    remove.dataset.removeItem = item.id;
    remove.setAttribute('aria-label', '移除自訂項目：' + item.text);
    remove.textContent = '×';
    row.append(label, remove);
    return row;
  }
  customItems.forEach(item => grid.append(makeCustomRow(item)));

  function updateCount() {
    const all = [...grid.querySelectorAll('input[type="checkbox"]')];
    count.textContent = '已勾選 ' + all.filter(x => x.checked).length + ' / ' + all.length;
  }
  function save() {
    checked = [...grid.querySelectorAll('input[type="checkbox"]:checked')].map(x => x.value);
    updateCount();
    try {
      localStorage.setItem(checkedKey, JSON.stringify(checked));
      localStorage.setItem(customKey, JSON.stringify(customItems));
      status.hidden = true;
    } catch { warnStorage(); }
  }
  grid.querySelectorAll('input[type="checkbox"]').forEach(x => { x.checked = checked.includes(x.value); });
  updateCount();

  grid.addEventListener('change', event => {
    if (event.target.matches('input[type="checkbox"]')) save();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const name = input.value.trim().replace(/\s+/g, ' ');
    if (!name) return;
    if (name.length > 70 || customItems.length >= 100) {
      input.setCustomValidity('每項最多 70 字，自訂項目最多 100 筆');
      input.reportValidity();
      return;
    }
    if (customItems.some(item => item.text === name)) {
      input.setCustomValidity('這個自訂項目已存在');
      input.reportValidity();
      return;
    }
    input.setCustomValidity('');
    const item = { id: 'custom:' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9), text: name };
    customItems.push(item);
    grid.append(makeCustomRow(item));
    form.reset();
    save();
    input.focus();
  });
  input.addEventListener('input', () => input.setCustomValidity(''));
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-remove-item]');
    if (!button) return;
    const idToRemove = button.dataset.removeItem;
    customItems = customItems.filter(item => item.id !== idToRemove);
    button.closest('.custom-checklist-row').remove();
    save();
  });
  reset.addEventListener('click', () => {
    grid.querySelectorAll('input[type="checkbox"]').forEach(x => { x.checked = false; });
    save();
  });
}

setupChecklist('packing');
setupChecklist('prep');

if ('serviceWorker' in navigator) {
  const offlineStatus = document.querySelector('#offline-status');
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('./sw.js');
      await navigator.serviceWorker.ready;
      const version = 'nagoya-2026-v7-checklists-offline';
      const cache = await caches.open(version);
      const urls = ['./', './style.css', './app.js'].map(path => new URL(path, location.href).href);
      const stored = await Promise.all(urls.map(url => cache.match(url)));
      if (stored.every(Boolean)) {
        offlineStatus.textContent = '✅ 行程主頁、樣式與程式已備妥離線快取；Google Maps 及外部網站仍需連線。';
      }
    } catch (error) {
      console.warn('離線快取無法啟用', error);
      offlineStatus.textContent = '📡 離線快取尚未完成，請連線後重新開啟網站。';
    }
  });
}
