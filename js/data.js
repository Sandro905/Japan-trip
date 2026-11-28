// ============================================================
// GIAPPONE 2027 — Itinerary data (IT / EN / ZH-Hans)
// Impersonal voice everywhere.
// SCHELETRO: i contenuti veri vanno inseriti qui (v. AGENTS.md §3).
// ============================================================

// Dati generali del viaggio (hero della home, mappa, download).
const TRIP = {
  name: { it: "Giappone", en: "Japan", zh: "日本" },
  year: "2027",
  dates: "25 · 01 → 03 · 02 · 2027",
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
  }
};

// Capitoli del viaggio: { n: "1", where: "Tokyo", nights: "4 notti", vibe: "…" }
// Array vuoti = sezione nascosta in home.
const CHAPTERS = {
  it: [],
  en: [],
  zh: [],
};

// Helper for Google Maps links
const gm = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
// Named map link: [displayName, mapsUrl]. Query defaults to the name.
const P = (name, q) => [name, gm(q || name)];

// ============================================================
// DAYS — each: {num, date:{it,en,zh}, title:{}, area:{}, hotel, hotelMap,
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
  area: NONE,
  hotel: "—",
  hotelMap: "",
  grad: ["#1F2F4F", "#C9708C"], emoji: "🛬",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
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
  hotel: "Sapporo Garden Palace",
  hotelMap: gm("Sapporo Garden Palace"),
  grad: ["#C8402B", "#E0A96D"], emoji: "⛩️",
  intro: NONE,
  timeline: [
    { t: "15:00", icon: "🏨", title: { it: "Check-in · Sapporo Garden Palace", en: "Check-in · Sapporo Garden Palace", zh: "入住 · Sapporo Garden Palace" },
      desc: { it: "Check-in dalle 15:00. Camera Deluxe Twin non fumatori, 4 notti. Tenere a portata la conferma Agoda e un documento con foto; la tassa di soggiorno si paga in hotel.", en: "Check-in from 15:00. Deluxe Twin non-smoking room, 4 nights. Agoda confirmation and photo ID at hand; the city accommodation tax is paid at the hotel.", zh: "15:00起办理入住。豪华双床无烟房，共4晚。备好Agoda确认单和带照片的证件；住宿税在酒店支付。" },
      places: [P("Sapporo Garden Palace")] },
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
  hotel: "Sapporo Garden Palace",
  hotelMap: gm("Sapporo Garden Palace"),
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
  hotel: "Sapporo Garden Palace",
  hotelMap: gm("Sapporo Garden Palace"),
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
  hotel: "Sapporo Garden Palace",
  hotelMap: gm("Sapporo Garden Palace"),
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
  area: NONE,
  hotel: "—",
  hotelMap: "",
  grad: ["#B8924A", "#C8402B"], emoji: "♨️",
  intro: NONE,
  timeline: [
    { t: "11:00", icon: "🧳", title: { it: "Check-out · Sapporo Garden Palace", en: "Check-out · Sapporo Garden Palace", zh: "退房 · Sapporo Garden Palace" },
      desc: { it: "Check-out entro le 11:00.", en: "Check-out by 11:00.", zh: "11:00前退房。" },
      places: [P("Sapporo Garden Palace")] },
  ],
  notes: { it: [], en: [], zh: [] },
  transport: NONE,
},
// ---------------------------------------------------------- DAY 7
{
  num: 7,
  date: { it: "Domenica 31 gennaio", en: "Sunday 31 January", zh: "1月31日 星期日" },
  title: TBD,
  area: NONE,
  hotel: "—",
  hotelMap: "",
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
  area: NONE,
  hotel: "—",
  hotelMap: "",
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
  area: NONE,
  hotel: "—",
  hotelMap: "",
  grad: ["#2B2D42", "#B8924A"], emoji: "🍜",
  intro: NONE,
  timeline: [
    { t: "—", icon: "🗓️", title: TBD, desc: NONE },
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
  hotel: "—",
  hotelMap: "",
  grad: ["#1B1D2A", "#3F6C8F"], emoji: "✈️",
  intro: NONE,
  groups: { fly: { it: "✈️ Tokyo → Hong Kong · HB321", en: "✈️ Tokyo → Hong Kong · HB321", zh: "✈️ 东京 → 香港 · HB321" } },
  timeline: [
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
// PACKING — [{ h: "titolo gruppo", items: ["voce", …] }, …]
// Stessi gruppi e stesso ordine nelle 3 lingue (le spunte usano gli indici).
// ============================================================
const PACKING = {
  it: [],
  en: [],
  zh: [],
};

// ============================================================
// INFO — array di stringhe per blocco. "bureaucracy" è spuntabile.
// ============================================================
const INFO = {
  it: { bureaucracy: [], health: [], transit: [], practical: [] },
  en: { bureaucracy: [], health: [], transit: [], practical: [] },
  zh: { bureaucracy: [], health: [], transit: [], practical: [] },
};

// ============================================================
// BOOKINGS — { cat, s: "emoji", what, sub?, map?, flightStatus?, rows: [["etichetta", "valore"], …] }
// ============================================================
const BOOKING_CATS = {
  it: [
    { id: "alloggi",    icon: "🏨", label: "Alloggi" },
    { id: "voli",       icon: "✈️", label: "Voli" },
    { id: "ristoranti", icon: "🍽️", label: "Ristoranti" },
    { id: "attivita",   icon: "🎟️", label: "Attività" },
    { id: "trasporti",  icon: "🚆", label: "Trasporti" },
  ],
  en: [
    { id: "alloggi",    icon: "🏨", label: "Stays" },
    { id: "voli",       icon: "✈️", label: "Flights" },
    { id: "ristoranti", icon: "🍽️", label: "Restaurants" },
    { id: "attivita",   icon: "🎟️", label: "Activities" },
    { id: "trasporti",  icon: "🚆", label: "Transport" },
  ],
  zh: [
    { id: "alloggi",    icon: "🏨", label: "住宿" },
    { id: "voli",       icon: "✈️", label: "航班" },
    { id: "ristoranti", icon: "🍽️", label: "餐厅" },
    { id: "attivita",   icon: "🎟️", label: "活动" },
    { id: "trasporti",  icon: "🚆", label: "交通" },
  ],
};

const BOOKINGS = {
  it: [
    { cat: "alloggi", s: "🏨", what: "Sapporo Garden Palace", sub: "Sapporo · Chuo-ku", map: gm("Sapporo Garden Palace"), img: "img/sapporo-garden-palace.webp", tel: "+81112615702", url: "https://www.agoda.com/it-it/sapporo-garden-palace/hotel/sapporo-jp.html", rows: [
      ["Soggiorno", "26 → 30 gen 2027 · 4 notti"], ["Check-in / out", "dalle 15:00 / entro le 11:00"],
      ["Camera", "Deluxe Twin · non fumatori · 2 adulti"], ["Indirizzo", "Kita-1-Jo, Nishi-6, Chuo-ku, Sapporo (札幌市中央区北1条西6丁目)"],
      ["Incluso", "Wi-Fi gratuito"], ["Cancellazione", "Gratuita prima del 23 gen 2027; poi addebito dell'intero soggiorno"],
      ["Al check-in", "Conferma Agoda + documento con foto intestato a chi ha prenotato; tassa di soggiorno da pagare in hotel"],
      ["Stato", "Prenotato ✓ (Agoda)"] ] },
    { cat: "voli", s: "🛫", what: "HB321 · Tokyo → Hong Kong", rows: [
      ["Data", "Mer 3 feb 2027"], ["Orari", "15:10 → 19:50 (NRT → HKG), ore locali"], ["Durata", "~5h40"] ], flightStatus: "https://www.flightradar24.com/data/flights/hb321" },
  ],
  en: [
    { cat: "alloggi", s: "🏨", what: "Sapporo Garden Palace", sub: "Sapporo · Chuo-ku", map: gm("Sapporo Garden Palace"), img: "img/sapporo-garden-palace.webp", tel: "+81112615702", url: "https://www.agoda.com/it-it/sapporo-garden-palace/hotel/sapporo-jp.html", rows: [
      ["Stay", "26 → 30 Jan 2027 · 4 nights"], ["Check-in / out", "from 15:00 / by 11:00"],
      ["Room", "Deluxe Twin · non-smoking · 2 adults"], ["Address", "Kita-1-Jo, Nishi-6, Chuo-ku, Sapporo (札幌市中央区北1条西6丁目)"],
      ["Included", "Free Wi-Fi"], ["Cancellation", "Free before 23 Jan 2027; afterwards the entire stay is charged"],
      ["At check-in", "Agoda confirmation + photo ID in the name of the lead guest; city accommodation tax paid at the hotel"],
      ["Status", "Booked ✓ (Agoda)"] ] },
    { cat: "voli", s: "🛫", what: "HB321 · Tokyo → Hong Kong", rows: [
      ["Date", "Wed 3 Feb 2027"], ["Times", "15:10 → 19:50 (NRT → HKG), local times"], ["Duration", "~5h40"] ], flightStatus: "https://www.flightradar24.com/data/flights/hb321" },
  ],
  zh: [
    { cat: "alloggi", s: "🏨", what: "Sapporo Garden Palace", sub: "札幌 · 中央区", map: gm("Sapporo Garden Palace"), img: "img/sapporo-garden-palace.webp", tel: "+81112615702", url: "https://www.agoda.com/it-it/sapporo-garden-palace/hotel/sapporo-jp.html", rows: [
      ["住宿", "2027年1月26日 → 30日 · 4晚"], ["入住 / 退房", "15:00起 / 11:00前"],
      ["房型", "豪华双床房 · 无烟 · 2位成人"], ["地址", "札幌市中央区北1条西6丁目 (Kita-1-Jo, Nishi-6, Chuo-ku)"],
      ["包含", "免费Wi-Fi"], ["取消政策", "2027年1月23日前免费取消；之后收取全部房费"],
      ["入住时", "Agoda确认单+与预订人姓名一致的带照片证件；住宿税在酒店支付"],
      ["状态", "已预订 ✓ (Agoda)"] ] },
    { cat: "voli", s: "🛫", what: "HB321 · 东京 → 香港", rows: [
      ["日期", "2027年2月3日 星期三"], ["时间", "15:10 → 19:50 (NRT → HKG)，均为当地时间"], ["时长", "约5小时40分"] ], flightStatus: "https://www.flightradar24.com/data/flights/hb321" },
  ],
};

// ============================================================
// FLEX — [["cosa", "giorno", "recupero"], …]. Vuoto = sezione nascosta.
// ============================================================
const FLEX = {
  it: [],
  en: [],
  zh: [],
};
