# ⛩️ Giappone 2027 — Sito itinerario (25 gennaio – 3 febbraio)

Sito statico trilingue (IT / EN / 中文), mobile-first, senza backend: pensato per GitHub Pages.
Nato dalla stessa base del sito Bali 2026, con estetica propria ("inchiostro e neve").

> **Stato: scheletro.** I 10 giorni esistono con le date giuste, ma i contenuti (tappe, alloggi, valigia, prenotazioni, info) sono ancora da inserire in `js/data.js`.

## Come pubblicarlo su GitHub Pages (2 minuti)

1. Creare un repository su GitHub (es. `Japan-trip`), pubblico o privato con Pages abilitato.
2. Caricare **tutto il contenuto di questa cartella** nella root del repo (index.html deve stare nella root).
3. Su GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / root → Save**.
4. Dopo ~1 minuto il sito è online su `https://<utente>.github.io/Japan-trip/`.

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
le copertine dei giorni useranno automaticamente le foto; senza foto restano i gradienti grafici.
Consiglio: foto orizzontali, ~1200 px di larghezza, pesate (<300 KB) per la velocità.

## Note

- La lingua scelta e le spunte (valigia, burocrazia) sono salvate nel telefono (localStorage, chiavi `jp_…`).
- I link 📍 aprono Google Maps sul posto giusto.
- Sezioni senza contenuto (capitoli, mappa, flessibilità, download) restano nascoste finché non vengono compilate.
