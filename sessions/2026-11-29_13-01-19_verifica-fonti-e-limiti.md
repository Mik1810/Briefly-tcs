# Verifica delle fonti del 28 e dei limiti del 29

Apertura 2026-11-29T13:01:19+01:00 (Europe/Rome). Autore Codex. Main pulito a be28545, due commit locali avanti. Letti indice, checkpoint e approfondimento precedente.

L’utente chiede di isolare la causa del 28 e di verificare chi ha impostato il limite riportato il 29 e da dove possono provenire le chiamate.

Verifiche concluse 2026-11-29T13:03:40+01:00 (Europe/Rome).

- Il task del 28 cita le PR 8263 e 8304 di Formal Conjectures, entrambe integrate il 27 dopo la corsa delle 09:00. Con gh api verificati metadata, diff e collegamenti: entrambe aggiornano stato e riferimento in un solo file Lean. La PR 8304 collega direttamente il repository della prova. Per la 8263 il collegamento diretto al sorgente compare nella issue 8262.
- Le pagine Palomar hanno restituito HTTP 200 via curl oggi, con una pagina di 2386 byte e contenuto dell’entry popolato da JavaScript. Lo strumento web non le ha estratte. Il commit pubblico di Erdős 1139 contiene due file Lean nel sottopercorso specifico (206517 byte). Quello della congettura grafica contiene 14 file Lean sotto WOWII61 (395185 byte), oltre ai file di ingresso. Gli alberi Git sono raggiungibili oggi via gh api. La prova di accesso attuale non verifica la disponibilità per il task la mattina del 28. La richiesta curl alla pagina alternativa di Erdős Problems è scaduta oggi e quella al PDF ECCC ha fallito a livello di trasporto. Nessuna delle due dimostra errori durante la corsa del 28.
- Il resoconto del 28 colloca l’arresto tra individuazione delle PR e completamento dell’esame delle prove e del JSON. Materiali distribuiti su repository esterni e pagine JavaScript spiegano il lavoro aggiuntivo. La cronologia non espone un errore tecnico della singola chiamata. Consultato anche lo storico pubblico OpenAI senza trovare un incidente attribuibile a quella corsa.
- Esaminati i commit 5817795, 9b0c932 e lo storico del prompt. Il 26 novembre sono stati ampliati i repository da controllare e prevista la pubblicazione ridotta in caso di risorse scarse. Nessuna quota di chiamate è stata impostata in queste modifiche. Per il 29 restano accertati la fase indicata dal task e l’assenza del file. Il numero delle chiamate e l’origine della quota non sono verificabili dalla cronologia. Il confronto con 23 post, se svolto file per file, potrebbe comportare fino a 23 sole letture del contenuto, oltre alle altre operazioni. Questo è un esempio di costo, non il conteggio della corsa.
- Consultate le guide ufficiali OpenAI e GitHub. La prima descrive limiti dipendenti da task, piano e workspace ma non pubblica la soglia osservata. GitHub documenta codici HTTP e intestazioni per distinguere i propri limiti, assenti dal resoconto.

Diagnosi in lettura, senza prove applicative, delega a Claude, modifiche al task o servizi locali avviati. Registro, indice e checkpoint versionati localmente. Nessun push o deploy.
