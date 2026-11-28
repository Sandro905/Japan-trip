# ⛩️ Giappone 2027 — Sito itinerario (25 gennaio – 3 febbraio)

Sito statico trilingue (IT / EN / 中文), mobile-first, senza backend: pensato per GitHub Pages.
Nato dalla stessa base del sito Bali 2026, con estetica propria ("inchiostro e neve").

**Sito online:** https://sandro905.github.io/Japan-trip/

> **Stato: in costruzione.** I 10 giorni hanno le date giuste; per ora sono inseriti un hotel e il volo di ritorno. Il resto dell'itinerario va aggiunto in `js/data.js`.

## Pubblicazione

Il sito è pubblicato con GitHub Pages dal ramo `main` di questo repo: ogni push su `main` va online dopo circa un minuto. Il repo è pubblico, perché il piano gratuito di GitHub non permette Pages sui repo privati: per questo nel repo non devono mai finire dati personali (numeri di prenotazione, documenti, email private).

## Per chi sviluppa

Modifiche al sito (testi, giorni, lingue, stile): leggere prima **AGENTS.md** — contiene modello dati, ricette per le modifiche comuni, design system e test.

## Struttura

```
index.html          → shell dell'app
css/style.css       → stile (design "inchiostro e neve")
js/data.js          → TUTTI i contenuti, nelle 3 lingue (modificare qui i testi)
js/app.js           → router + rendering
sw.js               → cache offline (il sito funziona anche senza rete dopo la 1ª visita)
files/              → itinerario completo scaricabile (opzionale, v. TRIP.download)
tools/smoke.js      → test di rendering (node tools/smoke.js)
tools/serve.ps1     → server statico locale (anteprima)
AGENTS.md           → guida allo sviluppo (per umani e agenti AI)
img/                → foto personali (opzionali)
```

## Foto personali (opzionale)

Mettere in `img/` file chiamati `day1.jpg`, `day2.jpg`, … `day10.jpg`:
la testata di ogni giorno e il riquadro nella scheda della home useranno automaticamente la foto; senza foto restano il gradiente e l'emoji del giorno.
Consiglio: foto orizzontali, ~1200 px di larghezza, pesate (<300 KB) per la velocità.

## Note

- La lingua scelta, le spunte (valigia, burocrazia) e l'eventuale scelta del tema sono salvate nel telefono (localStorage, chiavi `jp_…`).
- Tema chiaro/scuro: segue l'impostazione del telefono; il bottone sole/luna in alto lo cambia a mano.
- I link 📍 aprono Google Maps sul posto giusto.
- Sezioni senza contenuto (capitoli, mappa, flessibilità, download) restano nascoste finché non vengono compilate.
