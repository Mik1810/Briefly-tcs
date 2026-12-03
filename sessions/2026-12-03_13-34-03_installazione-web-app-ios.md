# Installazione di Briefly.tcs su iPhone

Autore Codex. Richiesta dell’utente: capire come rendere il sito installabile da browser, soprattutto su iOS. Obiettivo: verificare lo stato del sito e indicare le modifiche necessarie. Stato iniziale verificato alle 2026-12-03T13:33:01+01:00 (Europe/Rome): `main` pulito al commit `97b3b48`, avanti di un commit rispetto a `origin/main`. Consultati indice, checkpoint, ultima sessione e registro dei bozzetti dell’icona.

## Verificato

- Il primo accesso a Ubuntu via WSL è stato bloccato dal sandbox. I successivi controlli in WSL sono riusciti con accesso autorizzato.
- Il layout Astro comune collega `/apple-touch-icon.png`; `file` conferma 180 × 180 px. Nel sorgente non risultano manifest o service worker.
- Il recupero della home con lo strumento web non è riuscito. Le richieste successive via `curl` hanno confermato il tag dell’icona nella home pubblica e HTTP 200 con `image/png` per l’icona.
- Da iOS 26 Safari consente l’apertura come app web dalla schermata Home anche senza manifest. Sulle versioni precedenti con supporto al manifest, `display: standalone` abilita la modalità app. Fonti: [Apple](https://support.apple.com/it-it/guide/iphone/iphea86e5236/ios), [WebKit](https://webkit.org/blog/17333/webkit-features-in-safari-26-0/) e [Chrome](https://web.dev/articles/install-criteria).

## Chiusura

2026-12-03T13:34:03+01:00 (Europe/Rome). Consegnato il percorso di installazione e proposta una configurazione minima con manifest e icone da 192 e 512 px. Prossimo passo, se richiesto: implementazione e prova su un iPhone reale e su Chrome Android. Nessuna delega, modifica applicativa, build, prova su iPhone, modifica ai servizi, push o deploy. Commit locale dei soli registri.

## Integrazione su Chrome per iOS

2026-12-03T13:34:31+01:00 (Europe/Rome). L’utente specifica che vuole supportare anche Chrome per iPhone. La [guida Chrome per iOS](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DiOS&hl=it-) conferma Condividi → Aggiungi a schermata Home → Aggiungi. WebKit documenta l’uso di display standalone anche per app aggiunte da browser di terze parti. La prova di accensione dal collegamento su Chrome per iOS è ancora da effettuare. Nessuna modifica applicativa, servizio, delega, push o deploy.
