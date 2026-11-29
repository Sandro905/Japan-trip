# AGENTS.md — Guida allo sviluppo (per umani e agenti AI)

> Documento operativo per chiunque debba modificare questo sito.
> Leggere QUESTO file prima di toccare il codice. Il README.md copre solo l'hosting.
> Chi arriva per **aggiungere contenuti** (il caso più frequente): leggere §1, §3, §4 e §10, poi seguire §8 e §11 per verificare e pubblicare.

---

## 1. Che cos'è questo progetto

Sito statico **senza backend e senza build step** per un itinerario di viaggio in Giappone (25 gennaio – 3 febbraio 2027, 10 giorni), pubblicato con GitHub Pages. Single-page app in vanilla JS con routing via hash. Trilingue: **it / en / zh** (cinese semplificato). Deriva dalla stessa base del sito gemello `Bali-trip`, ma i due progetti sono indipendenti: modello dati ed estetica qui sono diversi, non copiare da là.

- Sito online: https://sandro905.github.io/Japan-trip/
- Repo (pubblico): https://github.com/Sandro905/Japan-trip — ramo `main`, ogni push pubblica (v. §11).

**Stato dei contenuti: in costruzione** — il dettaglio di cosa c'è e cosa manca è in §10 e va tenuto aggiornato. Le sezioni senza contenuto si nascondono da sole o mostrano `UI.empty`: non riempirle con testo inventato.

**Vincoli non negoziabili** (decisioni prese col proprietario del progetto):
1. **Nessuna dipendenza, nessun bundler, nessun framework.** Solo file statici: aprire `index.html` deve bastare.
2. **Tono impersonale in TUTTE le lingue.** IT: infinito ("Andare a Kyoto", "Prenotare in anticipo"), mai imperativo diretto ("Andate", "Prenota"). EN: frasi sostantivate ("Transfer to Kyoto", "Breakfast at the hotel"), evitare l'imperativo rivolto al lettore. ZH: forma standard impersonale (前往京都).
3. **Ogni contenuto esiste nelle 3 lingue.** Non aggiungere mai testo in una lingua sola: la UI mostrerebbe `undefined`.
   **E ogni cosa si scrive una volta sola**: un record per elemento, con i testi tradotti dentro come `{ it, en, zh }`. Mai liste parallele per lingua, mai ricopiare il nome di un alloggio nei giorni (v. §3).
4. **Solo contenuti forniti dal proprietario.** Non inventare tappe, orari, prezzi, ristoranti o consigli per riempire i vuoti. Ciò che si deduce o si calcola (es. durata di un volo dagli orari) va segnalato al proprietario nel resoconto; ciò che manca resta segnaposto (`TBD`) o vuoto.
5. **Niente dati personali.** Il sito è pubblico: mai numeri di prenotazione, nomi e cognomi, ID cliente, dati di pagamento, numeri di documento, email o telefoni privati, né PDF di conferma nel repo. Vanno bene i dati della struttura (nome, indirizzo, telefono dell'hotel) e quelli del viaggio (date, orari, numeri di volo).
6. **Mobile-first**: il sito viene usato su telefono, in viaggio, spesso offline.

---

## 2. Mappa dei file

```
index.html          Shell statica: topbar, <main id="app">, bottom nav, font, include JS.
css/style.css       Tutto lo stile. Design system nei :root token (v. §5).
js/data.js          ★ TUTTI I CONTENUTI. 95% delle modifiche avviene qui.
js/app.js           Router + funzioni di rendering. Toccare solo per nuove feature/pagine.
sw.js               Service worker (cache offline). Bump di CACHE a ogni release (v. §7).
files/*.md          Itinerario completo scaricabile (opzionale; attivarlo con TRIP.download).
img/                Foto: copertine day1.jpg … day10.jpg (v. §6) e foto delle schede prenotazione.
tools/smoke.js      Test: renderizza tutte le rotte × 3 lingue. Eseguire dopo OGNI modifica.
tools/serve.ps1     Server statico locale per l'anteprima (porta 8010).
.claude/launch.json Configurazione "static" per avviare lo stesso server dagli strumenti di anteprima.
README.md           Istruzioni di hosting per l'utente finale.
AGENTS.md           Questo file.
```

---

## 3. Modello dati (`js/data.js`)

Tutte le strutture sono `const` globali caricate prima di `app.js`. Ogni testo visibile è un oggetto `{ it, en, zh }`; fanno eccezione i campi tecnici e i **nomi propri**, che sono stringhe semplici valide in tutte le lingue. In `app.js` l'helper `L(x)` accetta entrambe le forme (stringa → com'è, oggetto → lingua corrente) per tutte le strutture del §3.3.

### 3.0 `TRIP` — dati generali
```js
{ name: { it, en, zh },   // titolo dell'hero in home
  year: "2027", dates: "25 · 01 → 03 · 02 · 2027",
  start: "2027-01-25",    // data del giorno 1: da qui la data giapponese verticale dei giorni
  mapId: null,            // "mid" di una mappa Google My Maps; null = sezione mappa nascosta
  download: null }        // es. "files/Itinerario_Giappone.md"; null = bottone nascosto
```

### 3.1 `UI` — etichette dell'interfaccia
`UI.it / UI.en / UI.zh`: chiavi identiche nelle tre lingue. Se se ne aggiunge una, aggiungerla in **tutte e tre**.

### 3.2 `DAYS` — il cuore del sito (array di 10 oggetti)
```js
{
  num: 4,                                   // intero, univoco, ordina le card
  date:  { it, en, zh },                    // "Giovedì 28 gennaio"
  title: { it, en, zh },
  area:  { it, en, zh },                    // sottotitolo geografico (vuoto → nascosto)
  stay: "sapporo-garden-palace",            // `id` di un alloggio in BOOKINGS; null se nessuno.
                                            // Nome, link mappa e chip "Check-out" del giorno dopo derivano da lì.
  grad: ["#3F6C8F", "#A9C3D6"],             // gradiente copertina [da, a]
  emoji: "🏯",
  intro: { it, en, zh },                    // 1-2 frasi sotto l'hero (vuoto → nascosto)
  groups: { fly: { it, en, zh } },          // OPZIONALE: titoli dei gruppi di tappe (v. grp)
  timeline: [                               // le tappe della giornata, in ordine
    { t: "12:00",                           // orario; "—" per i giorni liberi senza schedule
      icon: "⛩️",
      title: { it, en, zh },
      desc:  { it, en, zh },                // può essere { it:"", en:"", zh:"" } → riga nascosta
      grp: "fly",                           // OPZIONALE: tappe consecutive con lo stesso grp → card raggruppata
      places: [P("Fushimi Inari Taisha")],  // OPZIONALE: bottoni 📍 — P(nome, query?)
      menu: "https://…",                    // OPZIONALE: bottone 🔗 menù
      flightStatus: "https://…"             // OPZIONALE: bottone 🔴 stato volo
    },
  ],
  planB: { it, en, zh },                    // OPZIONALE: callout arancione
  notes: { it: [...], en: [...], zh: [...] },// array di stringhe; [] = callout nascosto
  notesPlaces: [P("…")],                    // OPZIONALE: bottoni 📍 sotto le note
  transport: { it, en, zh },                // callout azzurro (vuoto → nascosto)
}
```
`gm(query)` è l'helper in cima al file: costruisce un link Google Maps di ricerca.
`P(nome, query?)` restituisce `[nome, link]` per `places`.
Usare query **specifiche e stabili** ("Ichiran Shibuya Tokyo", non "Ichiran").
Segnaposto pronti: `TBD` ("Da definire" nelle 3 lingue) e `NONE` (stringhe vuote). Sostituirli man mano con contenuti veri.

### 3.3 Altre strutture
- `PACKING` → `[{ h: {it,en,zh}, items: [{ id, it, en, zh }, …] }, …]`.
  Le spunte sono salvate in localStorage con chiave `jp_pk_<id>`: l'`id` è una parola stabile scelta per la voce (minuscole, cifre, trattini; unica in tutta la valigia). Riordinare, inserire in mezzo o spostare di gruppo non tocca le spunte già fatte. ⚠️ Non cambiare né riusare un `id` dopo la pubblicazione: la spunta è legata a quello. Id mancante o duplicato → il rendering fallisce (e lo smoke test con lui).
- `BOOKINGS` → `[{ id?, cat, s: "emoji", what, sub?, map?, img?, tel?, url?, flightStatus?, rows: [[etichetta, valore], …] }, …]`. `what`, `sub`, etichetta e valore sono stringa o `{it,en,zh}`. `cat` è un `id` di `BOOKING_CATS` (alloggi, voli, ristoranti, attivita, trasporti). `id` serve agli alloggi: è ciò che i giorni mettono in `stay` (un id inesistente fa fallire il rendering, apposta). `img` = foto in testa alla scheda (file in `img/`), `tel` = bottone 📞, `url` = bottone 🔗 (etichetta `UI.bookingPage`). Per le etichette ricorrenti delle righe usare `LBL` (`LBL.stay`, `LBL.checkInOut`, `LBL.status`, …) e aggiungerne lì di nuove invece di riscriverle. Niente dati personali (v. §1, regola 5).
- `INFO` → `{ bureaucracy: [{it,en,zh}, …], health: […], transit: […], practical: […] }`. `bureaucracy` è una checklist spuntabile: le sue voci hanno un `id` come quelle della valigia (chiavi `jp_bur_<id>`).
- `FLEX` → `[{ what: {it,en,zh}, day: {it,en,zh}, recovery: {it,en,zh} }, …]`.
- `CHAPTERS` → `[{ n, where, nights, vibe }, …]` (testi: stringa o `{it,en,zh}`).

---

## 4. Ricette per le modifiche comuni

**Cambiare un orario/testo di una tappa** → solo `js/data.js`, nelle 3 lingue → `node tools/smoke.js`.

**Aggiungere una tappa a un giorno** → nuovo oggetto nell'array `timeline` del giorno, in posizione cronologica. Ricordare `places:` se ha senso un luogo.

**Aggiungere un giorno** → nuovo oggetto in `DAYS` con `num` progressivo. Home e frecce prev/next si aggiornano da sole.

**Aggiungere una voce alla valigia** → aggiungere un `{ id, it, en, zh }` agli `items` del gruppo giusto in `PACKING`, in qualsiasi posizione, con un `id` nuovo.

**Aggiungere un alloggio** → nuovo record in `BOOKINGS` con `cat: "alloggi"` e un `id`; poi `stay: "<id>"` nei giorni in cui ci si dorme (il giorno del check-out NON lo ha: il chip di check-out compare da solo). Aggiungere a mano le tappe di check-in/check-out nelle timeline.

**Aggiungere un volo** → due posti, entrambi: (1) scheda in `BOOKINGS` con `cat: "voli"`, righe `LBL.date` / `LBL.times` / `LBL.duration`, `flightStatus` = `https://www.flightradar24.com/data/flights/<numero volo minuscolo>`; (2) tappe nella timeline del giorno, raggruppate con `grp` + titolo in `groups` (partenza, eventuali scali, arrivo), con `places` sugli aeroporti. Orari sempre locali; se i fusi sono diversi dirlo nella descrizione. Esempio completo: HB321 nel giorno 10.

**Inserire una prenotazione da un PDF/email di conferma** → estrarre solo i dati della struttura e del soggiorno (nome, indirizzo, telefono della struttura, date, orari di check-in/out, tipo di camera, cosa è incluso, condizioni di cancellazione, cosa serve al check-in). Lasciare fuori numero di prenotazione, nomi, ID cliente, carta. Non copiare il PDF nel repo. Esempio completo: Sapporo Garden Palace.

**Aggiungere una lingua** → (1) nuova chiave in `UI` e in ogni oggetto `{ it, en, zh }` di `data.js` (`TRIP.name`, `DAYS`, `PACKING`, `INFO`, `BOOKINGS`, `BOOKING_CATS`, `LBL`, `FLEX`, `CHAPTERS`, `TBD`, `NONE`); (2) in `app.js` aggiungere il codice lingua a `LANGS` e l'etichetta del bottone in `langSwitcherHTML()`; (3) estendere `tools/smoke.js` (array `langs`).

**Aggiungere una pagina** → in `app.js`: nuova funzione `xxxPage()`, nuovo ramo nel `render()`, nuova voce nella bottom nav in `index.html` (con `data-route`) e relative etichette in `UI`.

**Aggiungere l'itinerario scaricabile** → mettere il file in `files/`, impostare `TRIP.download` col percorso relativo e aggiungerlo alla lista `CORE` in `sw.js`.

**Aggiungere la mappa del viaggio** → creare la mappa su Google My Maps (condivisa pubblicamente) e mettere il suo `mid` in `TRIP.mapId`.

---

## 5. Design system (css/style.css)

Direzione: **"inchiostro e neve"** — carta washi, inchiostro sumi, indaco, un solo rosso vermiglio usato come un sigillo. Volutamente diverso dal sito Bali (tropicale, arrotondato): qui serif mincho, angoli quasi vivi (`--radius` 10px, `--radius-s` 4px), niente pillole. Token in `:root`:

| Token | Valore | Uso |
|---|---|---|
| `--bg` | `#F4F1EA` | sfondo carta washi |
| `--ink` / `--ink-soft` | `#1B1D2A` / `#5A5D6B` | testo (sumi) |
| `--ai` | `#1F2F4F` | primario indaco (bottoni, brand, knot timeline) |
| `--sora` | `#3F6C8F` | accento freddo (link, label, date) |
| `--shu` | `#C8402B` | vermiglio — accento caldo, usare con parsimonia |
| `--kin` | `#B8924A` | oro: numerazione capitoli, gradiente timeline |
| `--ume` | `#C9708C` | fiore di pruno: solo gradienti copertine |
| `--kinu` | `#E9E3D6` | chip |

**Tema notturno**: di default segue l'impostazione del telefono; il bottone sole/luna nella barra in alto (`#themeBtn`) lo cambia a mano. Il tema attivo è l'attributo `data-theme="light|dark"` su `<html>`, impostato da uno script inline in `index.html` (prima del primo disegno, per evitare il lampo) e poi da `applyTheme()` in `app.js`. La scelta manuale è salvata in `jp_theme` solo finché è diversa dal telefono: tornando al tema del telefono la chiave viene rimossa e il sito riprende a seguirlo. In `style.css` il blocco `:root[data-theme="dark"]` ridefinisce SOLO i token (notte indaco, stessi accenti schiariti). Regola: nel CSS mai colori fissi per testo, sfondi e bordi — sempre token o `color-mix()` di token, altrimenti il tema scuro si rompe. Token di servizio: `--on-ai` (testo sopra un fondo indaco), `--spine-night` (ultimo colore della spina). I callout prendono il colore da `--c`. Dopo modifiche di stile controllare entrambi i temi.

Font (Google Fonts, caricati in `index.html`): **Shippori Mincho** = display/titoli · **Zen Kaku Gothic New** = corpo · **DM Mono** = orari, chip, etichette tecniche. In cinese (`html[lang="zh-Hans"]`) il display passa a **Noto Serif SC** e il corpo ai font di sistema, perché i font giapponesi non coprono i caratteri semplificati. Non introdurre altri font.

Icone: la barra in basso usa icone SVG a tratto (inline in `index.html`, colore `currentColor`); i titoli di pagina non hanno emoji. Le emoji restano solo dove servono a riconoscere il contenuto (tappe della timeline, copertine, categorie delle prenotazioni).

**Elementi firma — NON rimuovere né banalizzare**:
- la spina della timeline (`.timeline::before`): gradiente verticale che racconta una giornata d'inverno (alba color pruno → cielo freddo → oro → tramonto vermiglio → notte);
- il sigillo `.hanko` (旅) nell'hero della home e il punto rosso del brand (hinomaru);
- la spunta delle checklist: una casella che viene timbrata 済 ("fatto") in vermiglio; niente testo barrato;
- il motivo a onde seigaiha sulla testata della pagina giorno (`.dayhero::before`), solo CSS;
- la data giapponese in verticale sul bordo destro della testata del giorno (`.tate`: 一月二十六日 + giorno della settimana in un cerchio), calcolata da `TRIP.start` con `jpDate()` in `app.js` — se cambiano le date del viaggio basta aggiornare `TRIP.start`;
- il contatore giapponese sotto il numero del giorno nelle schede della home (一日目, 二日目… da `kanjiNum()` in `app.js`).

Schede dei giorni in home: volutamente sobrie, su carta. Il colore `d.grad` è solo una fascia sottile a sinistra; a destra un riquadro con l'emoji del giorno, coperto dalla foto `img/dayN.jpg` se esiste. Non tornare alle copertine a gradiente pieno.
Testata della pagina giorno (`.dayhero`): qui il gradiente `d.grad` è pieno e sempre dipinto; se esiste `img/dayN.jpg` viene mostrata sopra (doppio `background-image`, la foto mancante fallisce in silenzio). Nuovi giorni: scegliere 2 colori dal design system coerenti col "mood" del giorno.

---

## 6. Foto

Convenzione: `img/day1.jpg … day10.jpg`, orizzontali, ~1200 px, < 300 KB. Nessuna configurazione: il CSS le usa se esistono.

Foto delle prenotazioni: file in `img/` con nome parlante (es. `sapporo-garden-palace.webp`), collegati col campo `img` della scheda. Le foto possono venire anche da internet; tenerle sempre come file locali (mai hotlink: i link muoiono e offline non si vedono) e leggere (< 300 KB).

---

## 7. Service worker — il tranello classico

`sw.js` è cache-first. **Dopo ogni modifica pubblicata, incrementare la versione in `CACHE`** (`PREFIX + "v1"` → `"v2"`, …): senza bump, i telefoni che hanno già visitato il sito continuano a vedere la versione vecchia. Se si aggiungono file "core" (es. nuova pagina dati), aggiungerli anche all'array `CORE`.

In locale il SW non si registra (solo HTTPS): è voluto, non è un bug.

⚠️ **Origine condivisa.** Su GitHub Pages tutti i repo dello stesso utente vivono sulla stessa origine (`<utente>.github.io`): CacheStorage e localStorage sono in comune col sito Bali. Per questo il SW cancella solo le cache col proprio `PREFIX` (`japan2027-`) e tutte le chiavi localStorage iniziano con `jp_`. Non togliere né il filtro né il prefisso.

---

## 8. Test e verifica

```bash
node --check js/app.js && node --check sw.js   # sintassi
node tools/smoke.js                             # rendering: 8 rotte × 3 lingue, deve dire ALL GREEN ✅
powershell -File tools/serve.ps1 -Port 8010     # prova manuale su http://localhost:8010
```

Lo smoke test fallisce anche se nell'HTML compaiono `undefined` o `[object` — è il segnale tipico di una **traduzione mancante**. Finché i contenuti sono vuoti il test accetta anche la nota `class="empty"` su valigia e prenotazioni. Il primo posto dove guardare è la chiave `{ it, en, zh }` appena toccata.

Limite dello smoke test: controlla che le pagine si disegnino, non che i dati abbiano senso. Non si accorge di una riga duplicata, di una traduzione sbagliata o di un orario errato: rileggere sempre ciò che si è inserito, nelle tre lingue. Prova solo i giorni 1, 4, 7 e 10: se si tocca un altro giorno, aprirlo a mano.

Verifica a vista (obbligatoria quando cambia qualcosa di visibile): avviare il server locale, aprire a larghezza telefono (375 px; per modifiche di layout anche 320 px) le pagine toccate, in **entrambi i temi** e almeno in italiano e cinese. Controllare che la pagina non scorra in orizzontale.

Checklist manuale minima dopo modifiche grosse: home nelle 3 lingue → una pagina giorno (bottone 📍 apre il posto giusto) → valigia (spunta persiste al reload, e resta sulla voce giusta dopo un riordino) → interruttore tema → download .md funziona (se `TRIP.download` è impostato).

---

## 9. Cose da NON fare

- Non aggiungere librerie/CDN JS. Niente build step.
- Non usare `innerHTML` con testo utente non passato da `esc()` (in `app.js`).
- Non rimuovere il fallback a gradiente delle copertine.
- Non cambiare i percorsi relativi in assoluti (`/css/...`): su GitHub Pages il sito vive in una sottocartella (`/nomerepo/`) e i path assoluti si rompono.
- Non inserire dati personali in nessun file del repo (v. §1, regola 5).
- Non usare localStorage/sessionStorage senza il prefisso `jp_` (in `app.js`: costante `NS`): l'origine è condivisa con gli altri siti di viaggio.
- Non tradurre i nomi propri (ristoranti, templi, hotel): restano in originale in tutte le lingue.

---

## 10. Stato dei contenuti (aggiornare a ogni inserimento)

**Inserito**
- Giorni 1–10: date corrette (lun 25 gen → mer 3 feb 2027).
- Alloggio: Sapporo Garden Palace, 25 → 30 gen (5 notti; due prenotazioni separate per la stessa camera: 25–26 a parte, 26–30 su Agoda). Scheda in `BOOKINGS`, `stay` nei giorni 1–5, tappa di check-in nel giorno 1 (senza orario: possibile dalle 15:00, l'atterraggio è alle 14:05) e di check-out nel giorno 6 (senza orario: il limite è 11:00 ma il volo parte alle 11:05).
- Alloggio: KOKO HOTEL Akabane Station (Tokyo), 30 gen → 3 feb (4 notti; due prenotazioni separate: 30 gen–2 feb su Agoda, 2–3 feb a parte con colazione del 3). Scheda in `BOOKINGS`, `stay` nei giorni 6–9, check-in nel giorno 6 (15:00), nota sul cambio di prenotazione nel giorno 9, colazione e check-out nel giorno 10 (11:00).
- Info → Note pratiche: tassa di soggiorno a Sapporo e a Tokyo (fasce e totali possibili per i due hotel). Tariffe cercate sul web a nov 2026, non fornite dal proprietario: ricontrollarle se cambiano le date. Il totale esatto dipende dal prezzo a persona per notte, che non è noto.
- Volo di andata: UO866 HK Express, Hong Kong T2 02:55 → Fukuoka 07:10, poi HD113 Air Do, Fukuoka 11:50 → Sapporo New Chitose 14:05, 25 gen. Scalo di 4h40 con bagagli da ritirare e reimbarcare. Due schede in `BOOKINGS` e tappe nel giorno 1.
- Volo interno: GK104 Jetstar Japan, Sapporo New Chitose 11:05 → Tokyo Narita T3 13:00, 30 gen. Scheda in `BOOKINGS` (con franchigia bagagli) e tappe nel giorno 6.
- Volo di ritorno: HB321 Tokyo Narita 15:10 → Hong Kong 19:50, 3 feb. Scheda in `BOOKINGS` e tappe nel giorno 10.

**Segnaposto o provvisorio**
- Titoli dei giorni 2–9 = `TBD`; i giorni 2, 3, 4, 5, 7, 8 hanno una sola tappa segnaposto; il giorno 9 ha un segnaposto più la nota sul cambio di prenotazione; il giorno 1 ha voli e check-in; il giorno 6 ha solo check-out e volo.
- `emoji` e `grad` di tutti i giorni sono provvisori, scelti prima di conoscere l'itinerario: adattarli al contenuto reale del giorno.
- `area` è compilata per tutti i giorni in base a dove si dorme (1–5 Sapporo, 7–9 Tokyo) o al tragitto (1, 6, 10): adattarla se un giorno prevede una gita altrove.
- Durate dei voli (UO866 ~3h15, HD113 ~2h15, GK104 ~1h55, HB321 ~5h40) calcolate dagli orari, non da un documento; i link `flightStatus` non sono stati verificati.
- Giorno 6: mancano l'orario reale di check-out e il trasferimento hotel → New Chitose.

**Mancante** (non si sa ancora, chiedere al proprietario)
- Giorno 1: trasferimento New Chitose → hotel e resto della giornata; franchigia bagagli dei due voli di andata (orario di check-in del 25 gen assunto uguale a quello della prenotazione 26–30: dalle 15:00; condizioni di cancellazione della notte 25–26 non note).
- Trasferimenti Narita → Akabane (giorno 6) e Akabane → Narita (giorno 10); condizioni di cancellazione della notte 2–3 feb al KOKO HOTEL (non riportate nella conferma); orario di check-in del 30 gen assunto dalle 15:00 come nell'altra conferma.
- Tutte le tappe giornaliere; `CHAPTERS`, `PACKING`, `FLEX`, il resto di `INFO` (burocrazia, salute, trasporti); mappa (`TRIP.mapId`) e itinerario scaricabile (`TRIP.download`).

**Idee discusse col proprietario e NON ancora fatte** — non realizzarle di propria iniziativa, proporle:
- vista "Oggi": aprire la home sul giorno corrente durante il viaggio, con la prossima tappa evidenziata;
- offline più solido: font salvati in locale (ora arrivano da Google e offline si ripiega sui font di sistema), foto in cache alla prima visita, manifest per installare il sito sulla schermata Home;
- nome e indirizzo in giapponese per ogni posto, con schermata a caratteri grandi da mostrare a un tassista;
- tipo di tappa "treno" (linea, stazione di partenza/arrivo, durata);
- test che validi i dati (stessa struttura nelle tre lingue, id unici, `stay` esistenti) oltre al rendering;
- schede prenotazione: mostrare le note lunghe a tutta larghezza o dietro un "mostra dettagli".

---

## 11. Pubblicare

Il sito è servito da GitHub Pages dal ramo `main` (cartella radice) del repo pubblico `Sandro905/Japan-trip`: **ogni push su `main` va online** dopo circa un minuto. Non c'è altro passaggio di deploy.

Prima di ogni push:
1. `node tools/smoke.js` verde e verifica a vista (§8).
2. **Alzare la versione della cache** in `sw.js` (§7) se è cambiato qualunque file del sito (`index.html`, `css/`, `js/`, `img/`, `files/`). Non serve per modifiche ai soli `.md` o a `tools/`.
3. Rileggere il diff cercando dati personali (§1, regola 5): il repo è pubblico e la cronologia non si ritira.
4. Aggiornare §10 di questo file.

**Email dei commit.** I commit devono usare l'indirizzo anonimo di GitHub del proprietario (`<id>+Sandro905@users.noreply.github.com`, lo stesso che compare in `git log`), mai un indirizzo personale. È impostato nel `git config` locale di questa cartella, ma un clone nuovo non lo eredita: prima del primo commit controllare con `git config user.email` e, se serve, impostarlo copiandolo da `git log -1 --format=%ae`.

Commit e push si fanno solo quando il proprietario lo chiede. Dopo il push, controllare che https://sandro905.github.io/Japan-trip/ risponda e mostri la modifica.

Cose che NON si fanno senza chiedere: cambiare la visibilità del repo, riscrivere la cronologia già pubblicata, toccare il repo `Bali-trip`.
