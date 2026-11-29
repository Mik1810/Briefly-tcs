# Deploy dell’indice e recupero dei briefing

Apertura 2026-11-29T13:37:35+01:00 (Europe/Rome). Autore Codex.

L’utente autorizza il deploy e chiede di pubblicare i briefing arretrati datati 28 e 29 novembre, con le fonti disponibili nelle rispettive finestre editoriali. Main pulito a f5aa826, cinque commit locali avanti. Letti indice, checkpoint e registro dell’implementazione. Build cloud in lettura e 52 test già verificati nella sessione precedente.

## Attività concluse e verifiche

- 2026-11-29T13:43:03+01:00 Main remoto partiva da af179c9, posts da 7da1011. Push normale di f5aa826 su main. Lo stato commit GitHub ha confermato [Vercel success](https://vercel.com/mik1810s-projects/briefly-tcs/DDvh3K7gWBTVgYcoHKCw1757vzY4). Il connettore Vercel ha restituito 403 sulla lista e la CLI non era installata. Verifica indipendente via HTTP: indice disponibile, inizialmente 36 risultati e ultima data 27 novembre.
- Le due edizioni seguono le fonti disponibili nelle finestre rispettive. Per il 28, integrazioni del 27 su Erdős 1139 e Havel–Hakimi. Per il 29, rapporto ECCC TR26-353 e aggiornamento del 28 sull’additive VC dimension. Il pezzo ECCC presenta una nuova esposizione della prova di ottobre. Riportati e attribuiti i controlli Lean descritti dalle fonti.
- Primo tentativo di worktree via shell fallito per l’espansione del percorso. Creato poi con Python in una directory temporanea WSL. I due file sono stati creati in modalità esclusiva. Dry run del publisher sui contenuti esistenti e con database in sola lettura: due date accettate, quattro risultati, formule validate, zero scritture.
- Un solo commit sul ramo posts, 90b8bb7. [Publish posts](https://github.com/Mik1810/Briefly-tcs/actions/runs/46263580533) riuscito: 25 letti, pubblicati 28 e 29 novembre, 23 identici. Hook Vercel riuscito. Durante il rollout le pagine restituivano temporaneamente 404, poi entrambe 200.
- Verifica finale delle pagine pubbliche: titoli di entrambi i risultati per data, formule KaTeX senza errori, JSON dell’indice con i quattro risultati esatti e 40 risultati complessivi, ultima data 29 novembre.

L’intervento ha pubblicato l’indice e recuperato le due edizioni. Il task ChatGPT programmato usa ancora la configurazione precedente. Nessun servizio persistente è stato avviato. Registro e checkpoint versionati localmente.
