# Indice dei risultati e obiettivo editoriale

Apertura 2026-11-29T13:28:19+01:00 (Europe/Rome). Autore Codex. Main pulito a c83f26d, quattro commit locali avanti. Letti indice, checkpoint e registro precedente.

L’utente chiede perché il prompt preveda un solo risultato e autorizza Codex a modificare il codice direttamente. Obiettivo: rendere esplicito il target di due o tre risultati e verificare l’indice dei duplicati in locale.

## Esito

- 2026-11-29T13:31:59+01:00 Codex ha implementato la route statica `src/pages/briefing-index.json.ts` su `getSite()`. Il JSON espone ultima data, titoli, date e URL pubblici con l’ordine del sito. Il primo confronto sulle fixture ha evidenziato URL facoltativi: ora le fonti senza URL sono omesse dall’elenco e il nuovo confronto è riuscito.
- Aggiornati AGENTS.md, CLAUDE.md e docs/DECISIONI.md dopo il via libera a implementare direttamente. Il prompt esplicita due o tre risultati, con uno solo come ripiego o quando è l’unico documentabile.
- Build fixture riuscita nel workspace e in una copia temporanea WSL. Nella seconda copia `npm ci --offline` e `npm run check` hanno completato 52 test con zero errori, avvisi e suggerimenti Astro. Il primo tentativo nella copia temporanea non trovava npm, risolto usando la shell di login.
- Verificato il JSON generato: 6 risultati e 3 date pubblicate nelle fixture, bozza esclusa. Build locale su contenuti cloud in sola lettura: 36 risultati, 23 date, ultima data 27 novembre, 6038 byte. Le date coincidono con i file GitHub. La shell del controllo cloud ha ricevuto un CR finale dopo aver eseguito con successo le asserzioni; riletti entrambi gli artefatti con un comando separato riuscito.
- Nessuna delega, servizio locale persistente, modifica a database, push o deploy. Resta da pubblicare l’indice, verificare l’URL online, provare il prompt in una corsa controllata e aggiornare il task programmato. Questa sessione versiona localmente codice e registri.
