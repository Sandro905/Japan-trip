// ============================================================
// GIAPPONE 2027 — Itinerary data (IT / EN / ZH-Hans)
// Impersonal voice everywhere.
// REGOLA: ogni cosa si scrive UNA volta sola. Un record per elemento, con i testi
// tradotti dentro come { it, en, zh }. I nomi propri restano stringhe semplici.
// SCHELETRO: i contenuti veri vanno inseriti qui (v. AGENTS.md §3).
// ============================================================

// Dati generali del viaggio (hero della home, mappa, download).
const TRIP = {
  name: { it: "Giappone", en: "Japan", zh: "日本" },
  year: "2027",
  dates: "25 · 01 → 03 · 02 · 2027",
  // Data del giorno 1 (AAAA-MM-GG): da qui si ricava la data giapponese verticale di ogni giorno.
  start: "2027-01-25",
  // ID di una mappa Google My Maps (stringa "mid"). null = sezione mappa nascosta.
  mapId: null,
  // Percorso dell'itinerario scaricabile, es. "files/Itinerario_Giappone.md". null = bottone nascosto.
  download: null,
};

const UI = {
  it: {
    appTitle: "Giappone 2027",
    days: "Giorni", packing: "Valigia", info: "Info", bookings: "Prenotazioni",
    home: "Home", day: "Giorno",
    chapters: "I capitoli", overviewTitle: "Il viaggio in breve",
    download: "Scaricare l'itinerario completo (.md)",
    timeline: "La giornata", notes: "Note", transport: "Trasporti del giorno",
    mapTitle: "La mappa del viaggio", mapOpen: "Aprire in Google Maps",
    flightStatus: "Stato volo in tempo reale", menu: "Menù",
    stay: "Alloggio", checkout: "Check-out", planB: "Piano B",
    tips: "Consigli", when: "Quando", how: "Come", what: "Cosa",
    packingTitle: "Da mettere in valigia",
    bureaucracy: "Burocrazia d'arrivo (prima di partire)",
    health: "Salute & sicurezza",
    transit: "Treni & trasporti",
    practical: "Note pratiche",
    flex: "Flessibilità: se un giorno salta",
    flexNote: "Ogni giornata ha una sola cosa principale: se ne salta una, si sposta l'ancora e non crolla niente.",
    recovery: "Recupero possibile",
    bookWhen: "Quando prenotare",
    bookHow: "Come",
    langName: "Italiano",
    backHome: "Tutti i giorni",
    prevDay: "Precedente", nextDay: "Successivo",
    bookingPage: "Pagina dell'hotel",
    empty: "Ancora da compilare.",
    saved: "spuntato e salvato sul telefono",
    theme: "Tema chiaro / scuro",
  },
  en: {
    appTitle: "Japan 2027",
    days: "Days", packing: "Packing", info: "Info", bookings: "Bookings",
    home: "Home", day: "Day",
    chapters: "The chapters", overviewTitle: "The trip at a glance",
    download: "Download the full itinerary (.md)",
    timeline: "The day", notes: "Notes", transport: "Transport for the day",
    mapTitle: "The trip map", mapOpen: "Open in Google Maps",
    flightStatus: "Live flight status", menu: "Menu",
    stay: "Stay", checkout: "Check-out", planB: "Plan B",
    tips: "Tips", when: "When", how: "How", what: "What",
    packingTitle: "Packing list",
    bureaucracy: "Arrival paperwork (before departure)",
    health: "Health & safety",
    transit: "Trains & transport",
    practical: "Practical notes",
    flex: "Flexibility: if a day falls through",
    flexNote: "Each day has one main anchor: if one is missed, the anchor moves and nothing collapses.",
    recovery: "Possible recovery",
    bookWhen: "When to book",
    bookHow: "How",
    langName: "English",
    backHome: "All days",
    prevDay: "Previous", nextDay: "Next",
    bookingPage: "Hotel page",
    empty: "Still to be filled in.",
    saved: "ticked and saved on this phone",
    theme: "Light / dark theme",
  },
  zh: {
    appTitle: "日本 2027",
    days: "行程", packing: "行李", info: "信息", bookings: "预订",
    home: "首页", day: "第",
    chapters: "行程篇章", overviewTitle: "行程概览",
    download: "下载完整行程 (.md)",
    timeline: "当日安排", notes: "备注", transport: "当日交通",
    mapTitle: "行程地图", mapOpen: "在Google Maps中打开",
    flightStatus: "实时航班状态", menu: "菜单",
    stay: "住宿", checkout: "退房", planB: "备选方案",
    tips: "提示", when: "时间", how: "方式", what: "内容",
    packingTitle: "行李清单",
    bureaucracy: "入境手续（出发前办理）",
    health: "健康与安全",
    transit: "铁路与交通",
    practical: "实用信息",
    flex: "灵活安排：若某天计划取消",
    flexNote: "每天只安排一项主要活动：错过一项，顺延即可，行程不受影响。",
    recovery: "可补救方案",
    bookWhen: "预订时间",
    bookHow: "预订方式",
    langName: "简体中文",
    backHome: "全部行程",
    prevDay: "上一天", nextDay: "下一天",
    bookingPage: "酒店页面",
    empty: "待补充。",
    saved: "已勾选并保存在本机",
    theme: "浅色 / 深色主题",
  }
};

// Capitoli del viaggio: { n: "1", where: "Tokyo" | {it,en,zh}, nights: {it,en,zh}, vibe: {it,en,zh} }
// Array vuoto = sezione nascosta in home.
const CHAPTERS = [];

// Helper for Google Maps links
const gm = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
// Named map link: [displayName, mapsUrl]. Query defaults to the name.
const P = (name, q) => [name, gm(q || name)];

// ============================================================
// DAYS — each: {num, date:{it,en,zh}, title:{}, area:{}, stay (id di un alloggio in BOOKINGS, o null),
//   grad:[c1,c2], emoji, intro:{}, groups?, timeline:[{t, icon, title:{}, desc:{},
//   grp?, places?, menu?, flightStatus?}], planB?, notes:{it:[],en:[],zh:[]},
//   notesPlaces?, transport:{} }
// Campi vuoti ("" / [] / "—") = elemento nascosto nella UI.
// ============================================================

const TBD = { it: "Da definire", en: "To be defined", zh: "待定" };
const NONE = { it: "", en: "", zh: "" };

const DAYS = [
// ---------------------------------------------------------- DAY 1
{
  num: 1,
  date: { it: "Lunedì 25 gennaio", en: "Monday 25 January", zh: "1月25日 星期一" },
  title: { it: "Arrivo", en: "Arrival", zh: "抵达" },
  area: { it: "Hong Kong → Fukuoka → Sapporo", en: "Hong Kong → Fukuoka → Sapporo", zh: "香港 → 福冈 → 札幌" },
  stay: "sapporo-garden-palace",
  grad: ["#1F2F4F", "#C9708C"], emoji: "🛬",
  intro: NONE,
  groups: { fly: { it: "✈️ Hong Kong → Sapporo · UO866 + HD113", en: "✈️ Hong Kong → Sapporo · UO866 + HD113", zh: "✈️ 香港 → 札幌 · UO866 + HD113" } },
  timeline: [
    { t: "02:55", icon: "🛫", grp: "fly", title: { it: "Volo UO866 · Hong Kong → Fukuoka", en: "Flight UO866 · Hong Kong → Fukuoka", zh: "航班 UO866 · 香港 → 福冈" },
      desc: { it: "HK Express. Partenza da Hong Kong (HKG), Terminal 2, in piena notte: in aeroporto già dalla sera del 24 gen. ~3h15 di volo.", en: "HK Express. Departure from Hong Kong (HKG), Terminal 2, in the middle of the night: at the airport from the evening of 24 Jan. ~3h15 flight.", zh: "香港快运。香港机场 (HKG) 2号航站楼凌晨起飞：1月24日晚即需到达机场。飞行约3小时15分。" },
      places: [P("Hong Kong (HKG) T2", "Hong Kong International Airport Terminal 2")], flightStatus: "https://www.flightradar24.com/data/flights/uo866" },
    { t: "07:10", icon: "🔄", grp: "fly", title: { it: "Scalo a Fukuoka (FUK) · 4h40", en: "Layover in Fukuoka (FUK) · 4h40", zh: "福冈转机 (FUK) · 4小时40分" },
      desc: { it: "Arrivo al terminal internazionale. I bagagli NON proseguono da soli: ritirarli, passare l'immigrazione e rifare il check-in al terminal nazionale per il volo successivo.", en: "Arrival at the international terminal. Luggage is NOT checked through: collect it, clear immigration and check in again at the domestic terminal for the next flight.", zh: "抵达国际航站楼。行李不直挂：需提取行李、办理入境，再到国内航站楼为下一段航班重新值机。" },
      places: [P("Fukuoka (FUK)", "Fukuoka Airport")] },
    { t: "11:50", icon: "✈️", grp: "fly", title: { it: "Volo HD113 · Fukuoka → Sapporo", en: "Flight HD113 · Fukuoka → Sapporo", zh: "航班 HD113 · 福冈 → 札幌" },
      desc: { it: "Air Do. ~2h15 di volo.", en: "Air Do. ~2h15 flight.", zh: "AIR DO航空。飞行约2小时15分。" },
      flightStatus: "https://www.flightradar24.com/data/flights/hd113" },
    { t: "14:05", icon: "🛬", grp: "fly", title: { it: "Arrivo a Sapporo New Chitose (CTS)", en: "Arrival at Sapporo New Chitose (CTS)", zh: "抵达札幌新千岁机场 (CTS)" },
      desc: { it: "Terminal nazionale.", en: "Domestic terminal.", zh: "国内航站楼。" },
      places: [P("New Chitose (CTS)", "New Chitose Airport Domestic Terminal")] },
    { t: "—", icon: "🏨", title: { it: "Check-in · Sapporo Garden Palace", en: "Check-in · Sapporo Garden Palace", zh: "入住 · Sapporo Garden Palace" },
      desc: { it: "Check-in possibile dalle 15:00. Camera Deluxe Twin non fumatori, 5 notti: sono due prenotazioni separate (25–26 e 26–30 gen) per la stessa camera, da far presente alla reception. Tenere a portata entrambe le conferme e un documento con foto; la tassa di soggiorno si paga in hotel.", en: "Check-in from 15:00. Deluxe Twin non-smoking room, 5 nights: two separate bookings (25–26 and 26–30 Jan) for the same room, worth mentioning at reception. Both confirmations and photo ID at hand; the city accommodation tax is paid at the hotel.", zh: "15:00起办理入住。豪华双床无烟房，共5晚：两笔独立预订（1月25–26日与26–30日），同一间房，入住时请向前台说明。备好两份确认单和带照片的证件；住宿税在酒店支付。" },
      places: [P("Sapporo Garden Palace")] },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 2
{
  num: 2,
  date: { it: "Martedì 26 gennaio", en: "Tuesday 26 January", zh: "1月26日 星期二" },
  title: TBD,
  area: { it: "Sapporo", en: "Sapporo", zh: "札幌" },
  stay: "sapporo-garden-palace",
  grad: ["#C8402B", "#E0A96D"], emoji: "⛩️",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 3
{
  num: 3,
  date: { it: "Mercoledì 27 gennaio", en: "Wednesday 27 January", zh: "1月27日 星期三" },
  title: TBD,
  area: { it: "Sapporo", en: "Sapporo", zh: "札幌" },
  stay: "sapporo-garden-palace",
  grad: ["#3F6C8F", "#A9C3D6"], emoji: "🏯",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 4
{
  num: 4,
  date: { it: "Giovedì 28 gennaio", en: "Thursday 28 January", zh: "1月28日 星期四" },
  title: TBD,
  area: { it: "Sapporo", en: "Sapporo", zh: "札幌" },
  stay: "sapporo-garden-palace",
  grad: ["#1B1D2A", "#C8402B"], emoji: "🏮",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 5
{
  num: 5,
  date: { it: "Venerdì 29 gennaio", en: "Friday 29 January", zh: "1月29日 星期五" },
  title: TBD,
  area: { it: "Sapporo", en: "Sapporo", zh: "札幌" },
  stay: "sapporo-garden-palace",
  grad: ["#5B7C99", "#E4D9DE"], emoji: "🗻",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 6
{
  num: 6,
  date: { it: "Sabato 30 gennaio", en: "Saturday 30 January", zh: "1月30日 星期六" },
  title: TBD,
  area: { it: "Sapporo → Tokyo", en: "Sapporo → Tokyo", zh: "札幌 → 东京" },
  stay: "koko-hotel-akabane",
  grad: ["#B8924A", "#C8402B"], emoji: "♨️",
  intro: NONE,
  groups: { fly: { it: "✈️ Sapporo → Tokyo · GK104", en: "✈️ Sapporo → Tokyo · GK104", zh: "✈️ 札幌 → 东京 · GK104" } },
  timeline: [
    { t: "—", icon: "🧳", title: { it: "Check-out · Sapporo Garden Palace", en: "Check-out · Sapporo Garden Palace", zh: "退房 · Sapporo Garden Palace" },
      desc: { it: "Check-out di prima mattina: il limite dell'hotel è alle 11:00, ma il volo per Tokyo parte alle 11:05.", en: "Early-morning check-out: the hotel limit is 11:00, but the flight to Tokyo leaves at 11:05.", zh: "清晨退房：酒店退房时限为11:00，但飞往东京的航班11:05起飞。" },
      places: [P("Sapporo Garden Palace")] },
    { t: "11:05", icon: "🛫", grp: "fly", title: { it: "Volo GK104 · Sapporo → Tokyo", en: "Flight GK104 · Sapporo → Tokyo", zh: "航班 GK104 · 札幌 → 东京" },
      desc: { it: "Jetstar Japan. Partenza da New Chitose (CTS), terminal nazionale; ~1h55 di volo. In stiva 1 collo da 20 kg a testa; in cabina max 7 kg in totale.", en: "Jetstar Japan. Departure from New Chitose (CTS), domestic terminal; ~1h55 flight. 1 checked piece of 20 kg per person; max 7 kg in total in the cabin.", zh: "捷星日本航空。新千岁机场 (CTS) 国内航站楼起飞，飞行约1小时55分。每人托运1件20公斤；随身行李合计不超过7公斤。" },
      places: [P("New Chitose (CTS)", "New Chitose Airport Domestic Terminal")], flightStatus: "https://www.flightradar24.com/data/flights/gk104" },
    { t: "13:00", icon: "🛬", grp: "fly", title: { it: "Arrivo a Tokyo Narita (NRT · T3)", en: "Arrival at Tokyo Narita (NRT · T3)", zh: "抵达东京成田机场 (NRT · T3)" },
      desc: NONE,
      places: [P("Narita T3", "Narita International Airport Terminal 3")] },
    { t: "15:00", icon: "🏨", title: { it: "Check-in · KOKO HOTEL Akabane Station", en: "Check-in · KOKO HOTEL Akabane Station", zh: "入住 · KOKO HOTEL Akabane Station" },
      desc: { it: "Check-in dalle 15:00. Camera semi-double non fumatori, 4 notti in due prenotazioni separate (30 gen–2 feb e 2–3 feb). Alla reception basta il passaporto oppure il numero di conferma.", en: "Check-in from 15:00. Semi-double non-smoking room, 4 nights across two separate bookings (30 Jan–2 Feb and 2–3 Feb). Passport or confirmation number is enough at reception.", zh: "15:00起办理入住。小型双人无烟房，共4晚，分两笔独立预订（1月30日–2月2日与2月2–3日）。前台出示护照或确认号即可。" },
      places: [P("KOKO HOTEL Akabane Station")] },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 7
{
  num: 7,
  date: { it: "Domenica 31 gennaio", en: "Sunday 31 January", zh: "1月31日 星期日" },
  title: TBD,
  area: { it: "Tokyo", en: "Tokyo", zh: "东京" },
  stay: "koko-hotel-akabane",
  grad: ["#1F2F4F", "#3F6C8F"], emoji: "🚅",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 8
{
  num: 8,
  date: { it: "Lunedì 1 febbraio", en: "Monday 1 February", zh: "2月1日 星期一" },
  title: TBD,
  area: { it: "Tokyo", en: "Tokyo", zh: "东京" },
  stay: "koko-hotel-akabane",
  grad: ["#C9708C", "#EBC7B4"], emoji: "🌸",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 9
{
  num: 9,
  date: { it: "Martedì 2 febbraio", en: "Tuesday 2 February", zh: "2月2日 星期二" },
  title: TBD,
  area: { it: "Tokyo", en: "Tokyo", zh: "东京" },
  stay: "koko-hotel-akabane",
  grad: ["#2B2D42", "#B8924A"], emoji: "🍜",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
    { t: "—", icon: "🏨", title: { it: "Cambio di prenotazione · KOKO HOTEL Akabane Station", en: "Booking changeover · KOKO HOTEL Akabane Station", zh: "预订衔接 · KOKO HOTEL Akabane Station" },
      desc: { it: "Oggi finisce la prima prenotazione (check-out entro le 11:00) e inizia la seconda (check-in dalle 15:00): chiedere alla reception se si può restare nella stessa camera.", en: "The first booking ends today (check-out by 11:00) and the second begins (check-in from 15:00): worth asking reception whether the same room can be kept.", zh: "第一笔预订今日结束（11:00前退房），第二笔开始（15:00起入住）：可向前台询问能否续住同一间房。" } },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 10
{
  num: 10,
  date: { it: "Mercoledì 3 febbraio", en: "Wednesday 3 February", zh: "2月3日 星期三" },
  title: { it: "Partenza", en: "Departure", zh: "启程回国" },
  area: { it: "Tokyo (NRT) → Hong Kong (HKG)", en: "Tokyo (NRT) → Hong Kong (HKG)", zh: "东京 (NRT) → 香港 (HKG)" },
  stay: null,
  grad: ["#1B1D2A", "#3F6C8F"], emoji: "✈️",
  intro: NONE,
  groups: { fly: { it: "✈️ Tokyo → Hong Kong · HB321", en: "✈️ Tokyo → Hong Kong · HB321", zh: "✈️ 东京 → 香港 · HB321" } },
  timeline: [
    { t: "—", icon: "🍳", title: { it: "Colazione in hotel", en: "Breakfast at the hotel", zh: "酒店早餐" },
      desc: { it: "Inclusa nella prenotazione, per 2.", en: "Included in the booking, for 2.", zh: "预订已含，2人份。" } },
    { t: "11:00", icon: "🧳", title: { it: "Check-out · KOKO HOTEL Akabane Station", en: "Check-out · KOKO HOTEL Akabane Station", zh: "退房 · KOKO HOTEL Akabane Station" },
      desc: { it: "Check-out entro le 11:00.", en: "Check-out by 11:00.", zh: "11:00前退房。" },
      places: [P("KOKO HOTEL Akabane Station")] },
    { t: "15:10", icon: "🛫", grp: "fly", title: { it: "Volo HB321 · Tokyo → Hong Kong", en: "Flight HB321 · Tokyo → Hong Kong", zh: "航班 HB321 · 东京 → 香港" },
      desc: { it: "Partenza da Tokyo Narita (NRT), ~5h40 di volo.", en: "Departure from Tokyo Narita (NRT), ~5h40 flight.", zh: "东京成田机场 (NRT) 起飞，飞行约5小时40分。" },
      places: [P("Narita (NRT)", "Narita International Airport")], flightStatus: "https://www.flightradar24.com/data/flights/hb321" },
    { t: "19:50", icon: "🛬", grp: "fly", title: { it: "Arrivo a Hong Kong (HKG)", en: "Arrival in Hong Kong (HKG)", zh: "抵达香港 (HKG)" },
      desc: { it: "19:50 ora locale (Hong Kong è 1 ora indietro rispetto a Tokyo).", en: "19:50 local time (Hong Kong is 1 hour behind Tokyo).", zh: "当地时间19:50（香港比东京晚1小时）。" },
      places: [P("Hong Kong (HKG)", "Hong Kong International Airport")] },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
];

// ============================================================
// PACKING — [{ h: {it,en,zh}, items: [{ id, it, en, zh }, …] }, …]
// La spunta di ogni voce è salvata col suo `id` (minuscole, cifre, trattini; unico in
// tutta la valigia): le voci si possono riordinare, spostare di gruppo o inserire in
// mezzo senza perdere le spunte. NON cambiare un id dopo la pubblicazione.
// Esempio: { id: "adattatore", it: "Adattatore di corrente", en: "Power adapter", zh: "电源转换插头" }
// ============================================================
const PACKING = [];

// ============================================================
// INFO — per blocco, un array di { it, en, zh }.
// "bureaucracy" è spuntabile: lì ogni voce ha anche un `id`, come nella valigia.
// ============================================================
const INFO = {
  bureaucracy: [],
  health: [],
  transit: [],
  practical: [
    // Tassa di soggiorno. Tariffe verificate a nov 2026 (avvisi degli hotel di Sapporo; Japan Times per Tokyo).
    // I totali dipendono dal prezzo della camera a persona per notte, che non è nel sito.
    { it: "Tassa di soggiorno a Sapporo — a persona, per notte, in base al prezzo della camera a persona (pasti e IVA esclusi): ¥300 sotto ¥20.000 · ¥400 da ¥20.000 a ¥49.999 · ¥1.000 da ¥50.000. Per il Sapporo Garden Palace (5 notti × 2 persone): ¥3.000 in totale nella prima fascia, ¥4.000 nella seconda. Si paga in hotel al check-in, non è compresa nella prenotazione.",
      en: "Accommodation tax in Sapporo — per person, per night, based on the room rate per person (meals and consumption tax excluded): ¥300 under ¥20,000 · ¥400 from ¥20,000 to ¥49,999 · ¥1,000 from ¥50,000. For the Sapporo Garden Palace (5 nights × 2 people): ¥3,000 in total in the first band, ¥4,000 in the second. Paid at the hotel at check-in, not included in the booking.",
      zh: "札幌住宿税——按人按晚计，依每人每晚房费（不含餐费和消费税）分档：低于2万日元收300日元 · 2万至49,999日元收400日元 · 5万日元及以上收1,000日元。Sapporo Garden Palace（5晚 × 2人）：第一档合计3,000日元，第二档合计4,000日元。入住时在酒店支付，不含在预订内。" },
    { it: "Tassa di soggiorno a Tokyo — a persona, per notte, in base al prezzo della camera a persona: nessuna sotto ¥10.000 · ¥100 da ¥10.000 a ¥14.999 · ¥200 da ¥15.000. Per il KOKO HOTEL Akabane Station (4 notti × 2 persone): niente nella prima fascia, ¥800 in totale nella seconda, ¥1.600 nella terza. La nuova tariffa del 3% parte dal 1° aprile 2027 e non riguarda questo viaggio.",
      en: "Accommodation tax in Tokyo — per person, per night, based on the room rate per person: none under ¥10,000 · ¥100 from ¥10,000 to ¥14,999 · ¥200 from ¥15,000. For the KOKO HOTEL Akabane Station (4 nights × 2 people): nothing in the first band, ¥800 in total in the second, ¥1,600 in the third. The new 3% rate starts on 1 April 2027 and does not affect this trip.",
      zh: "东京住宿税——按人按晚计，依每人每晚房费分档：低于1万日元免征 · 1万至14,999日元收100日元 · 1.5万日元及以上收200日元。KOKO HOTEL Akabane Station（4晚 × 2人）：第一档免征，第二档合计800日元，第三档合计1,600日元。新的3%税率自2027年4月1日起实施，与本次行程无关。" },
  ],
};

// ============================================================
// BOOKINGS — un record per prenotazione:
// { id?, cat, s: "emoji", what, sub?, map?, img?, tel?, url?, flightStatus?,
//   rows: [[etichetta, valore], …] }
// what / sub / etichetta / valore: stringa (uguale in tutte le lingue) oppure { it, en, zh }.
// Gli alloggi hanno un `id`: i giorni li richiamano con `stay: "<id>"`.
// ============================================================
const BOOKING_CATS = [
  { id: "alloggi",    icon: "🏨", label: { it: "Alloggi",    en: "Stays",       zh: "住宿" } },
  { id: "voli",       icon: "✈️", label: { it: "Voli",       en: "Flights",     zh: "航班" } },
  { id: "ristoranti", icon: "🍽️", label: { it: "Ristoranti", en: "Restaurants", zh: "餐厅" } },
  { id: "attivita",   icon: "🎟️", label: { it: "Attività",   en: "Activities",  zh: "活动" } },
  { id: "trasporti",  icon: "🚆", label: { it: "Trasporti",  en: "Transport",   zh: "交通" } },
];

// Etichette ricorrenti delle righe: scritte una volta, riusate in ogni scheda.
const LBL = {
  stay:       { it: "Soggiorno",      en: "Stay",           zh: "住宿" },
  bookings:   { it: "Prenotazioni",   en: "Bookings",       zh: "预订" },
  checkInOut: { it: "Check-in / out", en: "Check-in / out", zh: "入住 / 退房" },
  room:       { it: "Camera",         en: "Room",           zh: "房型" },
  address:    { it: "Indirizzo",      en: "Address",        zh: "地址" },
  included:   { it: "Incluso",        en: "Included",       zh: "包含" },
  cancel:     { it: "Cancellazione",  en: "Cancellation",   zh: "取消政策" },
  atCheckin:  { it: "Al check-in",    en: "At check-in",    zh: "入住时" },
  status:     { it: "Stato",          en: "Status",         zh: "状态" },
  date:       { it: "Data",           en: "Date",           zh: "日期" },
  times:      { it: "Orari",          en: "Times",          zh: "时间" },
  duration:   { it: "Durata",         en: "Duration",       zh: "时长" },
  layover:    { it: "Scalo",          en: "Layover",        zh: "转机" },
  cabinBag:   { it: "Bagaglio a mano", en: "Cabin baggage",  zh: "随身行李" },
  holdBag:    { it: "Bagaglio in stiva", en: "Checked baggage", zh: "托运行李" },
};

const BOOKINGS = [
  // ---- ALLOGGI ----
  { id: "sapporo-garden-palace", cat: "alloggi", s: "🏨", what: "Sapporo Garden Palace",
    sub: { it: "Sapporo · Chuo-ku", en: "Sapporo · Chuo-ku", zh: "札幌 · 中央区" },
    map: gm("Sapporo Garden Palace"), img: "img/sapporo-garden-palace.webp", tel: "+81112615702",
    url: "https://www.agoda.com/it-it/sapporo-garden-palace/hotel/sapporo-jp.html",
    rows: [
      [LBL.stay,       { it: "25 → 30 gen 2027 · 5 notti", en: "25 → 30 Jan 2027 · 5 nights", zh: "2027年1月25日 → 30日 · 5晚" }],
      [LBL.bookings,   { it: "Due prenotazioni separate, stessa camera: notte 25–26 gen + notti 26–30 gen (Agoda)", en: "Two separate bookings, same room: night of 25–26 Jan + nights of 26–30 Jan (Agoda)", zh: "两笔独立预订，同一间房：1月25–26日一晚 + 1月26–30日四晚（Agoda）" }],
      [LBL.checkInOut, { it: "dalle 15:00 / entro le 11:00", en: "from 15:00 / by 11:00", zh: "15:00起 / 11:00前" }],
      [LBL.room,       { it: "Deluxe Twin · non fumatori · 2 adulti", en: "Deluxe Twin · non-smoking · 2 adults", zh: "豪华双床房 · 无烟 · 2位成人" }],
      [LBL.address,    "Kita-1-Jo, Nishi-6, Chuo-ku, Sapporo (札幌市中央区北1条西6丁目)"],
      [LBL.included,   { it: "Wi-Fi gratuito", en: "Free Wi-Fi", zh: "免费Wi-Fi" }],
      [LBL.cancel,     { it: "Prenotazione 26–30 gen: gratuita prima del 23 gen 2027; poi addebito dell'intero soggiorno", en: "Booking for 26–30 Jan: free before 23 Jan 2027; afterwards the entire stay is charged", zh: "1月26–30日的预订：2027年1月23日前免费取消；之后收取全部房费" }],
      [LBL.atCheckin,  { it: "Entrambe le conferme + documento con foto intestato a chi ha prenotato; tassa di soggiorno da pagare in hotel", en: "Both confirmations + photo ID in the name of the lead guest; city accommodation tax paid at the hotel", zh: "两份确认单+与预订人姓名一致的带照片证件；住宿税在酒店支付" }],
      [LBL.status,     { it: "Prenotato ✓", en: "Booked ✓", zh: "已预订 ✓" }],
    ] },
  { id: "koko-hotel-akabane", cat: "alloggi", s: "🏨", what: "KOKO HOTEL Akabane Station",
    sub: { it: "Tokyo · Akabane (Kita-ku)", en: "Tokyo · Akabane (Kita-ku)", zh: "东京 · 赤羽（北区）" },
    map: gm("KOKO HOTEL Akabane Station"), img: "img/koko-hotel-akabane.webp", tel: "+81359938800",
    rows: [
      [LBL.stay,       { it: "30 gen → 3 feb 2027 · 4 notti", en: "30 Jan → 3 Feb 2027 · 4 nights", zh: "2027年1月30日 → 2月3日 · 4晚" }],
      [LBL.bookings,   { it: "Due prenotazioni separate, stesso tipo di camera: notti 30 gen–2 feb (Agoda) + notte 2–3 feb (pagata online in anticipo)", en: "Two separate bookings, same room type: nights of 30 Jan–2 Feb (Agoda) + night of 2–3 Feb (prepaid online)", zh: "两笔独立预订，同一房型：1月30日–2月2日三晚（Agoda）+ 2月2–3日一晚（已在线预付）" }],
      [LBL.checkInOut, { it: "dalle 15:00 / entro le 11:00", en: "from 15:00 / by 11:00", zh: "15:00起 / 11:00前" }],
      [LBL.room,       { it: "Semi-double · non fumatori · 1 letto matrimoniale da 140 cm · 2 adulti", en: "Semi-double · non-smoking · 1 double bed, 140 cm wide · 2 adults", zh: "小型双人房 · 无烟 · 1张1.4米双人床 · 2位成人" }],
      [LBL.address,    "1-39-17 Akabanenishi, Kita-ku, Tokyo 115-0055 (北区赤羽西1-39-17)"],
      [LBL.included,   { it: "Wi-Fi gratuito. Colazione solo la mattina del 3 feb (per 2)", en: "Free Wi-Fi. Breakfast only on the morning of 3 Feb (for 2)", zh: "免费Wi-Fi。仅含2月3日早餐（2人）" }],
      [LBL.cancel,     { it: "Prenotazione 30 gen–2 feb: gratuita prima del 31 dic 2026; nei 30 giorni prima dell'arrivo addebito dell'intero importo", en: "Booking for 30 Jan–2 Feb: free before 31 Dec 2026; within 30 days of arrival the full amount is charged", zh: "1月30日–2月2日的预订：2026年12月31日前免费取消；入住前30天内取消收取全额" }],
      [LBL.atCheckin,  { it: "Passaporto oppure numero di conferma", en: "Passport or confirmation number", zh: "护照或确认号" }],
      [LBL.status,     { it: "Prenotato ✓", en: "Booked ✓", zh: "已预订 ✓" }],
    ] },

  // ---- VOLI ----
  { cat: "voli", s: "🛫", what: { it: "UO866 · Hong Kong → Fukuoka", en: "UO866 · Hong Kong → Fukuoka", zh: "UO866 · 香港 → 福冈" },
    sub: "HK Express",
    flightStatus: "https://www.flightradar24.com/data/flights/uo866",
    rows: [
      [LBL.date,     { it: "Lun 25 gen 2027", en: "Mon 25 Jan 2027", zh: "2027年1月25日 星期一" }],
      [LBL.times,    { it: "02:55 → 07:10 · Hong Kong (HKG), Terminal 2 → Fukuoka (FUK), terminal internazionale. Ore locali", en: "02:55 → 07:10 · Hong Kong (HKG), Terminal 2 → Fukuoka (FUK), international terminal. Local times", zh: "02:55 → 07:10 · 香港 (HKG) 2号航站楼 → 福冈 (FUK) 国际航站楼。均为当地时间" }],
      [LBL.duration, { it: "~3h15", en: "~3h15", zh: "约3小时15分" }],
      [LBL.layover,  { it: "A Fukuoka, 4h40. Bagagli non spediti a destinazione: ritirarli e rifare il check-in per HD113", en: "In Fukuoka, 4h40. Luggage not checked through: collect it and check in again for HD113", zh: "福冈转机4小时40分。行李不直挂：需提取后为HD113重新值机" }],
    ] },
  { cat: "voli", s: "🛬", what: { it: "HD113 · Fukuoka → Sapporo", en: "HD113 · Fukuoka → Sapporo", zh: "HD113 · 福冈 → 札幌" },
    sub: "Air Do",
    flightStatus: "https://www.flightradar24.com/data/flights/hd113",
    rows: [
      [LBL.date,     { it: "Lun 25 gen 2027", en: "Mon 25 Jan 2027", zh: "2027年1月25日 星期一" }],
      [LBL.times,    { it: "11:50 → 14:05 · Fukuoka (FUK) → New Chitose (CTS), terminal nazionale", en: "11:50 → 14:05 · Fukuoka (FUK) → New Chitose (CTS), domestic terminal", zh: "11:50 → 14:05 · 福冈 (FUK) → 新千岁机场 (CTS) 国内航站楼" }],
      [LBL.duration, { it: "~2h15", en: "~2h15", zh: "约2小时15分" }],
    ] },
  { cat: "voli", s: "🛫", what: { it: "GK104 · Sapporo → Tokyo", en: "GK104 · Sapporo → Tokyo", zh: "GK104 · 札幌 → 东京" },
    sub: "Jetstar Japan",
    flightStatus: "https://www.flightradar24.com/data/flights/gk104",
    rows: [
      [LBL.date,     { it: "Sab 30 gen 2027", en: "Sat 30 Jan 2027", zh: "2027年1月30日 星期六" }],
      [LBL.times,    { it: "11:05 → 13:00 · New Chitose (CTS), terminal nazionale → Narita (NRT), Terminal 3", en: "11:05 → 13:00 · New Chitose (CTS), domestic terminal → Narita (NRT), Terminal 3", zh: "11:05 → 13:00 · 新千岁机场 (CTS) 国内航站楼 → 成田机场 (NRT) 3号航站楼" }],
      [LBL.duration, { it: "~1h55", en: "~1h55", zh: "约1小时55分" }],
      [LBL.cabinBag, { it: "A testa: 1 oggetto personale (sotto il sedile davanti) + 1 bagaglio a mano max 56×36×23 cm. Peso totale dei due: max 7 kg", en: "Per person: 1 personal item (under the seat in front) + 1 carry-on bag max 56×36×23 cm. Combined weight of the two: max 7 kg", zh: "每人：1件随身小包（放在前排座椅下）+ 1件手提行李，最大56×36×23厘米。两件合计不超过7公斤" }],
      [LBL.holdBag,  { it: "A testa: 1 collo da 20 kg, max 100×100×100 cm", en: "Per person: 1 piece of 20 kg, max 100×100×100 cm", zh: "每人：1件，20公斤，最大100×100×100厘米" }],
    ] },
  { cat: "voli", s: "🛫", what: { it: "HB321 · Tokyo → Hong Kong", en: "HB321 · Tokyo → Hong Kong", zh: "HB321 · 东京 → 香港" },
    flightStatus: "https://www.flightradar24.com/data/flights/hb321",
    rows: [
      [LBL.date,     { it: "Mer 3 feb 2027", en: "Wed 3 Feb 2027", zh: "2027年2月3日 星期三" }],
      [LBL.times,    { it: "15:10 → 19:50 (NRT → HKG), ore locali", en: "15:10 → 19:50 (NRT → HKG), local times", zh: "15:10 → 19:50 (NRT → HKG)，均为当地时间" }],
      [LBL.duration, { it: "~5h40", en: "~5h40", zh: "约5小时40分" }],
    ] },
];

// ============================================================
// FLEX — [{ what: {it,en,zh}, day: {it,en,zh}, recovery: {it,en,zh} }, …]
// Vuoto = sezione nascosta.
// ============================================================
const FLEX = [];
