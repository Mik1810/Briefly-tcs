# Indice editoriale per GitHub

Apertura 2026-12-01T12:33:24+01:00 (Europe/Rome). Autore Codex. L’utente chiede cosa si possa fare ora. Obiettivo: preparare e collaudare l’indice GitHub che i task sanno già consultare. Main pulito al commit a3aeec38bee0dbac5230302a32038ca99cf86dba. Letti indice, checkpoint e ultimo registro.

## Implementazione e verifiche

- 2026-12-01T12:36:55+01:00 Estratto il formato comune dell’indice e aggiunto il generatore per la directory posts. Il publisher esclude il file di indice. Il nuovo job si avvia dopo un publisher riuscito, include le ripubblicazioni e salta il dry run. Si limita al file dell’indice e, se il ramo avanza durante la scrittura, rigenera dall’ultimo commit.
- Archivio remoto letto al commit 549cca1: 27 briefing, 44 risultati, 8.310 byte, ultimo briefing 1° dicembre. Indice identico a quello pubblico. Verificati output identico al secondo avvio, correzione di risultato ripresa e indice valido preservato dopo un post malformato. Il blocco Git effettivo del job è stato eseguito contro un remoto bare temporaneo. Primo avvio con un solo commit che aggiunge l’indice, secondo avvio senza cambiamenti.
- 2026-12-01T12:38:53+01:00 Suite Node eseguita direttamente in WSL con fixture: 52 test superati. Diff senza errori di whitespace.

## Attivazione

Prima aggiornare main con il publisher che ignora il file di indice. Poi aggiornare il workflow sul ramo posts, avviarlo e verificare la creazione del file GitHub. Nessun push o deploy eseguito, nessuna delega o servizio locale avviato.

2026-12-01T12:39:25+01:00 Controllo completo npm run check riuscito. Astro ha verificato 51 file senza errori, avvisi o suggerimenti, e tutti i 52 test sono passati. Chiusura con commit locale.
