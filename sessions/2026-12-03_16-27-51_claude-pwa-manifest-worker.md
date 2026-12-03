# Claude — manifest e service worker (PWA)

Autore: Claude Code. Inizio: 2026-12-03T16:27:51+01:00 (Europe/Rome).

## Richiesta e obiettivo

L'utente chiede se serve una PWA per installare il sito come app. Proposta di Claude: solo manifest. L'utente
riporta il parere di un amico ("aggiungi il manifest e worker") e, dopo la proposta di un worker prudente
(pagine dalla rete con copia offline, cache per asset con hash e font; notifiche escluse), risponde "si".

Obiettivo: sito installabile (manifest, icone 192/512, display standalone) e service worker che renda leggibili
offline le pagine già visitate senza mai mostrare briefing vecchi quando c'è rete.

## Stato iniziale

- Branch main, working tree pulito, ultimo commit 7532b2d (registri Codex sull'installazione iOS).
- Letti AGENTS.md, sessions/README.md, registro Codex 2026-12-03_13-34-03_installazione-web-app-ios.md
  (piano: manifest e icone 192/512; nessuna modifica applicativa fatta).
- public/: favicon.svg, favicon-32.png, apple-touch-icon.png. Nessun manifest né service worker.

## Attività

### Eseguito

- Icone da public/favicon.svg con sharp (dipendenza di Astro), script nello scratchpad (non versionato):
  public/icon-192.png, icon-512.png (stessa icona, angoli arrotondati) e icon-maskable-512.png (fondo pieno,
  contenuto al 70% nella zona sicura). Controllate a vista.
- public/manifest.webmanifest: id e start_url "/", display standalone, background #f7f5f0, theme #20201e, tre icone.
- public/sw.js (VERSION v1): navigazioni network-first con copia in cache "briefly-pages" (max 60) e pagina
  "You are offline" (503) se la pagina non è in cache; /_astro/ cache-first in "briefly-assets"; altri file
  network-first; GET dello stesso origine soltanto; skipWaiting, clients.claim e pulizia delle cache vecchie.
- src/lib/service-worker.ts: script inline di registrazione; BaseLayout: link al manifest, theme-color,
  apple-mobile-web-app-title e script.
- scripts/check-dist.ts: registrazione ammessa (esattamente una) in ogni pagina, azioni dei risultati solo negli
  articoli; link al manifest in ogni pagina; manifest con name, start_url, standalone, icone 192/512 "any" e
  dimensioni PNG reali uguali a quelle dichiarate; sw.js presente.
- docs/SVILUPPO.md: nota sull'app installabile e sul cambio di VERSION.
- .claude/launch.json (non versionato) per l'anteprima di dist con astro preview.

### Verificato

- 16:29:38 → completato: `npm run check` 0 errori, 52/52 test; build fixture, check-dist "nessun problema"
  (sw.js 3,2 kB; dist 1482,4 kB in 78 file).
- Anteprima locale (fixture) nel pannello: service worker "activated" e controller presente; manifest servito come
  application/manifest+json; cache briefly-pages-v1 e briefly-assets-v1 con / e il briefing visitato, CSS e font.
- Server spento (curl 000): briefing già aperto caricato dalla cache con CSS e 13 formule KaTeX; /method/ mai
  aperta → "You are offline" con HTTP 503.
- Freschezza: marcatore temporaneo nel file del briefing, pagina messa in cache con il marcatore, marcatore rimosso
  dal file: al ricaricamento online pagina e cache senza marcatore (versione nuova dalla rete). Marcatore rimosso.
- Errore di prova, non del worker: dopo il riavvio dell'anteprima sulla stessa porta il pannello non raggiungeva
  più il server (Failed to fetch) e il worker serviva correttamente la copia offline; risolto con la porta 4330.

### Commit e push

- Push bloccato dal classificatore dei permessi (push senza istruzione esplicita, CLAUDE.md). Commit locale
  9a0f472; main avanti di 4 rispetto a origin/main (3 commit di registri Codex non ancora inviati + questo).
  Push e deploy in attesa del consenso dell'utente.
- Consenso dell'utente: "Sì, fai il push". 16:47:00 push di main (5d03b7f, insieme ai 3 commit di registri
  Codex); main allineato a origin/main.
- Verificato online dalle 16:47:47: manifest.webmanifest 200 application/manifest+json, sw.js 200
  application/javascript, icone 200 image/png, tutti con cache-control max-age=0, must-revalidate; home con un
  link al manifest e una registrazione; /briefing/2026-11-26/ 200. Nel pannello: worker "activated" con scope
  https://briefly-tcs.vercel.app/ e cache briefly-pages-v1.

## Chiusura

Stato finale: app installabile e worker online. Test: 52/52, check-dist pulito, prove locali di offline e
freschezza, verifica online. Servizi: nessuno attivo (anteprime fermate). File non versionato: .claude/launch.json.
Residui: prova di installazione su iPhone (Safari e Chrome), Android e desktop da parte dell'utente; indice e
checkpoint delle sessioni lasciati a Codex.

### Limiti

- Installazione non provata su dispositivi reali (iPhone Safari/Chrome, Chrome Android, desktop): il pannello non
  offre il prompt di installazione.
- Notifiche push escluse su decisione condivisa con l'utente (richiedono chiavi, iscritti e un passo nel workflow).
