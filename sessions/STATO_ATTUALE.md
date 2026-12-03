# Stato attuale e ripresa

Aggiornato: 2026-11-01T13:46:14+01:00 — Europe/Rome.

## Punto da cui ripartire

- Sessione principale: [2026-10-31_18-56-48_sito-in-inglese.md](2026-10-31_18-56-48_sito-in-inglese.md).
- [Indice completo](README.md), inclusi i registri di Claude e le lavorazioni parallele per nome/GitHub.
- [Decisioni](../docs/DECISIONI.md), [note di sviluppo](../docs/SVILUPPO.md), [issue](../docs/issues/README.md).
  I report in docs/coordination, il piano, l'handoff e le immagini di design e prova citati più sotto sono stati
  rimossi il 2026-11-03 (storia Git fino a 5ee701b); restano citati come storia.

## Stato effettivo

- Nome approvato e applicato: **Briefly.tcs**.
- Sito in inglese: interfaccia, date, contenuti dimostrativi, metadati e accessibilità; html lang=en.
- Il periodo coperto non compare nei blog post; campi interni coverage e validazione conservati.
- Stile A invariato: avorio/bordeaux, serif, articolo in evidenza. Sottotitolo inglese esistente conservato.
- Astro statico + React; nessun JavaScript necessario per leggere le pagine.
- Supabase locale nativo sperimentale; 3 briefing dimostrativi pubblicati e 1 bozza di controllo, ora in inglese.
- Schema, RLS, date, ID, URL e ancore conservati. Demo aggiornati senza reset (30 righe riconosciute).
- Nessuna acquisizione di notizie reali, redazione AI, automazione giornaliera o hosting attivato.

## Verifiche completate

Claude: check 0 errori, 25 test, db:verify e build da Supabase superati; 12 pagine generate.
Codex: controllo DB a vuoto (0 righe residue da tradurre), revisione del codice di aggiornamento e dell'articolo,
verifica nel browser di home/articolo in inglese e senza coverage visibile; zero script; mobile 360 px senza overflow globale.
Schermate finali: docs/design/qa/article-english-desktop.jpg e article-english-mobile.jpg.
Dettagli ed eventuali limiti nei registri e nei report; non considerare la traduzione una verifica scientifica dei demo.

## Ambiente e Git

- Windows: C:\Users\micha\Desktop\sito tcs.
- WSL: /mnt/c/Users/micha/Desktop/sito tcs, Ubuntu, Node v24.18.0 tramite nvm.
- Codex coordina/revisiona/documenta; Claude CLI scrive il codice. Leggere AGENTS.md e CLAUDE.md.
- Branch main. Remote origin: https://github.com/Mik1810/Briefly-tcs.git.
- Collegamento GitHub e primo push effettuati nella lavorazione parallela e registrati nella sessione 19-11-19_push-github-main.
- Ultimo commit applicativo di questa sessione: b836896. I nuovi commit di questa sessione sono locali; nessun push qui eseguito.
- Questo checkpoint viene versionato nel successivo commit documentale. Usare git log -5 --oneline e git status per HEAD e allineamento corrente.

## Servizi lasciati attivi

- http://localhost:4321/ — anteprima statica, verificata nel browser.
- API locale 127.0.0.1:55321, DB 55322, Studio configurato 55323.
- Non assumere disponibilità dopo riavvio/sospensione. Stack nativo, nessuna dipendenza dal socket Docker per questo progetto.

## Ripresa operativa

1. Leggere checkpoint e registri, verificare git status e git log; controllare eventuali lavori concorrenti.
2. Aprire un nuovo registro datato in sessions prima di agire.
3. Se necessario avviare DB con npm run db:start. Non usare db:reset come normale avvio: ripristina schema e seed.
4. Per lo sviluppo npm run dev; per generare npm run build; per vedere lo statico npm run preview.
5. Controllare chi occupa 4321 prima di avviare un secondo server.
6. Aggiornare registro e checkpoint con azioni, verifiche, servizi e commit reali, senza credenziali.

## Prossimo obiettivo e limiti

Definire un flusso editoriale con fonti, bozze revisionabili e una prova su un briefing reale.
Modello/integrazione, credenziali, eventuali costi, scheduler e hosting restano da definire prima dell'automazione.
Restano: runtime Supabase sperimentale, più letture DB per build, sostituzione output con due rinomine,
zoom browser 200% e Studio non verificati, RSS e approfondimenti autonomi non implementati.
Gli URL italiani rimangono per conservare i permalink; i testi pubblici sono inglesi.

## Ricognizione del 2026-10-31T19:43:49+01:00

Ultima sessione: [2026-10-31_19-43-49_stato-e-prossimi-passi.md](2026-10-31_19-43-49_stato-e-prossimi-passi.md). Stato del codice invariato rispetto alla consegna inglese.
La prossima attività proposta è un ciclo editoriale reale, da fonti a bozza revisionata e pubblicazione locale.
Origine dei briefing, integrazione/modello e automazione restano da definire; nessuna nuova implementazione avviata.
Questa ricognizione ha controllato Git e documenti, senza ricontrollare l'attuale disponibilità dei servizi.

## Decisione prevalente del 2026-10-31T19:48:47+01:00: pubblicazione automatica

L’utente non vuole un passaggio di revisione umana. Prossimo obiettivo: redazione, controlli e pubblicazione automatici di post inglesi.
La precedente proposta di ciclo con approvazione umana è superata. La bozza può essere solo uno stato tecnico intermedio, non un blocco per attendere l’utente.
Da provare/scegliere: task ChatGPT con strumento di pubblicazione collegato o job locale con API OpenAI (uso separato dall’abbonamento).
Nessuna automazione o integrazione nuova è attiva. Ultimo registro: [2026-10-31_19-48-47_pubblicazione-automatica-fattibilita.md](2026-10-31_19-48-47_pubblicazione-automatica-fattibilita.md).

## Vincolo prevalente del 2026-10-31T19:51:20+01:00: solo abbonamento

Niente API OpenAI o credenziali API: l’utente dispone del solo abbonamento ChatGPT e vuole usarlo.
La precedente opzione API è scartata. Da provare un'automazione locale Codex autenticata con ChatGPT che rediga/controlli/pubblici e rigeneri il sito senza revisione umana.
Servono PC e app attivi; le esecuzioni consumano i limiti del piano. La Task online resta intatta. Nessuna nuova automazione ancora attiva.
Ultimo registro: [2026-10-31_19-51-20_solo-abbonamento-senza-api-openai.md](2026-10-31_19-51-20_solo-abbonamento-senza-api-openai.md).

## Preferenza prevalente del 2026-10-31T19:54:42+01:00: solo ChatGPT, niente Codex quotidiano

Non attivare la proposta di automazione Codex. L’utente vuole il task ChatGPT online come autore, senza API OpenAI.
Da verificare un collegamento di pubblicazione tramite strumento/plugin: accesso nell’account, compatibilità col task e conferme sulle scritture. Nessuna prova unattended ancora eseguita.
Il task usa comunque ChatGPT e i relativi limiti: non confondere l’esclusione di Codex con consumo nullo dell’abbonamento.
Ultimo registro: [2026-10-31_19-54-42_solo-chatgpt-senza-codex.md](2026-10-31_19-54-42_solo-chatgpt-senza-codex.md).

## Hosting previsto — 2026-10-31T19:59:23+01:00

L’utente intende usare Vercel per il sito e Supabase hosted per il DB. Progettare il publisher per queste piattaforme, mantenendo Astro statico.
Ogni pubblicazione nel DB dovrà attivare una nuova build/deployment: l’HTML statico non si aggiorna con la sola scrittura nel DB.
Il codice ha ancora il vincolo localhost sull’URL Supabase: hosting non ancora configurato o verificato. Nessun deployment richiesto/eseguito qui.
Resta prioritaria la prova Task ChatGPT → strumento di scrittura, senza API OpenAI e senza Codex quotidiano.
Registro: [2026-10-31_19-59-23_vercel-supabase-hosting-previsto.md](2026-10-31_19-59-23_vercel-supabase-hosting-previsto.md).

## Prova ChatGPT online — 2026-10-31T20:09:12+01:00

Registro: [2026-10-31_20-01-00_test-automazione-chatgpt.md](2026-10-31_20-01-00_test-automazione-chatgpt.md).

- Task singolo Briefly.tcs — scheduler probe creato e risultato automatico osservato nel pannello Programmate. Lettura README remoto corrispondente a verifica indipendente; nessun Codex scheduler o API OpenAI.
- Scrittura isolata su branch di test FALLITA: 403 Resource not accessible by integration, riprodotto direttamente col connettore GitHub. Nessun branch/file remoto creato.
- Il task singolo non è più nell'elenco Attiva; briefing quotidiano originale invariato. Non dare per provata la puntualità dell'orario dichiarato.
- Permessi installazione GitHub non ancora ispezionabili: Configure richiede autenticazione utente. Scheda lasciata aperta, chiesta autenticazione senza modificare permessi.
- Pubblicazione DB/build/Vercel e scrittura unattended non verificate; publisher non implementato. Nessun cambiamento applicativo o deployment in questa prova.
- Prossimo passo: sbloccare autenticazione, leggere permessi e diagnosticare 403 prima di riprovare scrittura singola e programmata. Evidenza: ../docs/testing/chatgpt-scheduler-probe-20261031.jpg.

## Scrittura ChatGPT online sbloccata e provata — 2026-10-31T20:13:35+01:00

Registro: [2026-10-31_20-09-58_ripresa-permessi-github.md](2026-10-31_20-09-58_ripresa-permessi-github.md). Il precedente blocco 403 è superato per il test attuale.

- Dopo intervento dell'utente su GitHub, UI mostra read/write code e Briefly-tcs selezionato. Codex non ha modificato permessi.
- Prova interattiva: branch automation-probe/chatgpt-20261031-2001 e primo JSON creati; richiesta una conferma Consenti una volta.
- Prova task singolo: secondo JSON scheduled-20261031-2018.json creato automaticamente e contenuto verificato indipendentemente. Nessuna conferma durante la corsa. Task di prova ora In pausa; briefing TCS originale attivo e invariato.
- Verificati file remoto e main invariato (5804afa). Evidenza ../docs/testing/chatgpt-unattended-write-20261031.jpg.
- Risultato limitato a questa chat/autorizzazioni e una corsa; puntualità oraria non certificata. Nessuna garanzia che future scritture non chiedano conferma.
- Da implementare/provare: schema post e publisher GitHub → Supabase → build sito. Nessun deployment o post reale, nessun codice applicativo cambiato. App code sempre a Claude CLI in WSL.

## Preparazione Supabase cloud — 2026-10-31T20:15:55+01:00

Registro: [2026-10-31_20-15-21_supabase-cloud.md](2026-10-31_20-15-21_supabase-cloud.md). Utente chiede aiuto per collegare Supabase prima di Vercel.

- Connettore collegato: solo organizzazione Mik1810; progetti PaperDeck e Portfolio+FuelRadar, nessun Briefly-tcs.
- Chiesta scelta organizzazione con proposta Briefly-tcs separato in Francoforte; risposta pendente. Nessun progetto creato o modificato.
- Schema locale letto e pronto per revisione/applicazione; sorgente del sito rifiuta ancora host cloud e richiederà adeguamento da Claude CLI.
- Prima della creazione verificare preventivo nell'organizzazione scelta; nessun costo non zero autorizzato. Non confondere la quota Free documentata con il piano effettivo non ancora accertato.
- Nessun segreto recuperato, nessuna migrazione cloud, nessun deployment o push.

## Cambio account Supabase — 2026-10-31T20:21:01+01:00

L'utente riferisce nuovo account e organizzazione appena creata. Il connettore continua a restituire il precedente Mik1810: non creare lì il progetto. Necessario ricollegare Supabase al nuovo account e identificare la nuova organizzazione prima di riprendere. Nessuna modifica remota. Registro: [2026-10-31_20-21-01_supabase-cambio-account.md](2026-10-31_20-21-01_supabase-cambio-account.md).

## Invito al vecchio account — 2026-10-31T20:24:50+01:00

Registro: [2026-10-31_20-23-56_supabase-invito-account.md](2026-10-31_20-23-56_supabase-invito-account.md). Verificato via browser: nuova organizzazione wiuuqjjwctaxgfubwshx (Free), progetto briefly.tcs dvjrhqkqyfkxaejwydog in eu-west-3 già creato dall'utente, schema public senza tabelle.
Dopo email e conferma esplicita dell'utente, inviato invito al vecchio account come Developer. Team mostra Invited / Developer. Serve accettazione nell'account destinatario prima di controllare connettore. Nessuna modifica schema/dati o progetto creato da Codex. Evidenza privata in .local, esclusa da Git.

## Checkpoint prevalente: Supabase cloud e sicurezza — 2026-11-01T13:10:31+01:00

Ultimo registro: [2026-11-01_13-00-27_ripresa-supabase-sicurezza.md](2026-11-01_13-00-27_ripresa-supabase-sicurezza.md); registro Claude [2026-11-01_13-02-03_claude-supabase-rls-auto-enable.md](2026-11-01_13-02-03_claude-supabase-rls-auto-enable.md). Report Codex [VERIFICA_06_SUPABASE_CLOUD.md](../docs/coordination/VERIFICA_06_SUPABASE_CLOUD.md).

- Nuova organizzazione wiuuqjjwctaxgfubwshx (Free), progetto briefly.tcs dvjrhqkqyfkxaejwydog, Paris eu-west-3. Nuovo account Owner; vecchio account invitato e accettato Developer.
- Sei tabelle editoriali installate il 31 ottobre tramite SQL Editor, tutte vuote, RLS e grants verificati. Nessun seed demo online.
- Funzione preesistente public.rls_auto_enable() corretta con migrazione Claude 20261101120237: revocato EXECUTE a PUBLIC/anon/authenticated, corpo/owner/SECURITY DEFINER/ensure_rls invariati e verificati. Auto-RLS provato con CREATE TABLE/assert/ROLLBACK, nessun residuo. Security Advisor 0 errori/0 avvisi/0 suggerimenti.
- Connettore Supabase ancora limitato alla vecchia organizzazione: per questa attività usata dashboard Chrome autenticata, preferenza utente. Nessun nuovo scope/ruolo/credenziale.
- Anteprima statica http://localhost:4321/ riavviata da dist precedente via Python su loopback, sessione exec 11672. /metodo/ verificato HTTP 200. Stato DB locale non verificato/ripristinato in questa ripresa.
- Migrazioni cloud applicate manualmente: tabella storia migrazioni assente alla verifica. NON eseguire db push senza allineare prima baseline e fix già applicati.
- Il sito usa ancora URL locale e rifiuta host cloud: prossimo lavoro, codice a Claude CLI WSL, integrare configurazione cloud conservando locale e gestire sito senza contenuti online. Vercel e publisher ancora da fare, nessun deployment/push/costo attivato.
- Registri e migrazione versionati in commit locale alla chiusura; usare git log/status per SHA/allineamento.

## Checkpoint prevalente: sito collegato al cloud, Vercel pronto — 2026-11-01T13:36:51+01:00

- Registro: [2026-11-01_13-12-53_collegamento-supabase-cloud.md](2026-11-01_13-12-53_collegamento-supabase-cloud.md); Claude [2026-11-01_13-13-42_claude-supabase-cloud-target.md](2026-11-01_13-13-42_claude-supabase-cloud-target.md); report [VERIFICA_07_SUPABASE_CLOUD.md](../docs/coordination/VERIFICA_07_SUPABASE_CLOUD.md) e [REPORT_07_CLAUDE.md](../docs/coordination/REPORT_07_CLAUDE.md).
- Codice supporta target espliciti locale/cloud. npm run build/dev restano locali; build:cloud/dev:cloud usano .env.cloud privata o env esterne. File .env locale preservato, nessuna dipendenza nuova. Node>=24.18.0<25.
- Corretto conflitto Astro con .env: cloud env caricata prima del processo, vite.envDir=false sucloud; niente ripiego locale o fixture.
- Verificato:35 test; buildcloud reale riuscita da progetto dvjrhqkqyfkxaejwydog,0briefing/5pagine, check-dist pulito. Claude astrocheck finale0errori/avvisi. Nessuna chiave nell'output, nessuno script HTML.
- dist/ e http://localhost:4321/ ora mostrano la build da cloud vuoto. Demo locali non importati, vecchia anteprima in .local/preview-before-cloud. Screenshot home .local/cloud-home-20261101.jpg. DB locale non avviato qui.
- Vercel team mik1810s-projects Hobby. Connettore creazione403; Chrome funziona, modulo Import pronto per repo Mik1810/Briefly-tcs main, nome briefly-tcs, Astro, npm ci, npm run build:cloud, dist. Tre env Production/Preview compilate mascherate. Nessun progetto creato e Deploy non premuto. Screenshot .local/vercel-import-prepared-20261101.jpg.
- Prima di deploy serve push main: Git fetch mostra nessun commit remoto nuovo, solo commit locali in avanti. Nessun force/push eseguito; richiesto consenso esplicito a push e Deploy per AGENTS.
- Storia migrazioni cloud manuale resta da allineare prima di db push; nessuna migrazione o dato scritto in questa sessione. Publisher e automazione editoriale ancora non implementati.

## Checkpoint prevalente: produzione online e passaggio a Claude — 2026-11-01T13:46:14+01:00

- Documento da usare per continuare: [HANDOFF_CLAUDE.md](../docs/HANDOFF_CLAUDE.md). Ultimo registro [2026-11-01_13-38-25_primo-deploy-handoff-claude.md](2026-11-01_13-38-25_primo-deploy-handoff-claude.md).
- Push main autorizzato ed eseguito: codice4818aa8 presente suGitHub, primo Deploy Vercel eseguito dopo autenticazione utente.
- Produzione READY: https://briefly-tcs.vercel.app; deployment dpl_8rgy2fiPQ5Gc3W7x4rpCxPkyoJ9B, commit4818aa88e63d74a34e9b735652453e920db192af, build24s. TeamHobby mik1810s-projects, progetto briefly-tcs.
- Verifiche online quattro pagine HTTP200/inglese/hosted/noJS/nochiave/nodemopost; DB ancora vuoto, home No published briefings. Nessun articolo reale o automazione nuova attivati.
- Form import ora e un progetto reale; connettore Vercel continua403su letturadeploy, dashboardChromeautenticatafunziona. Tre warning npmcache-dir non bloccanti; npm audit0vulnerabilita.
- Handoff e registri versionati/pushati separatamente dal codice app. Nuovi pushmain ora possono ridistribuire automaticamente. Verificare ultimo deploymentprima dinuove modifiche.
- (Superato dal checkpoint successivo per il publisher.) Restano:publisher deterministico GitHub→Supabase→build e collegamento taskChatGPToriginale senzaAPIOpenAI/Codexquotidiano/revisioneumana. Non rifare infrastruttura, non importare demo, nondbpush prima di allineare storia migrazioni manuali. Dettagli nelhandoff.

## Checkpoint prevalente: publisher implementato e provato in locale — 2026-11-01T14:02:29+01:00

- Registro: [2026-11-01_13-54-23_claude-publisher-pipeline.md](2026-11-01_13-54-23_claude-publisher-pipeline.md).
- Architettura: task ChatGPT → branch orfana posts (posts/YYYY-MM-DD.json) → GitHub Actions publish-posts.yml →
  RPC atomica publish_briefing (solo service_role) → deploy hook Vercel di main. vercel.json non costruisce posts.
- Verificato in locale: 44 test, pubblicazione, idempotenza, RPC negata ad anon, rollback su errore, pagina generata.
- Da fare: concordare con l'utente i campi del post (formato briefly-post/1 è bozza); applicare migrazione e
  vocabolario topics nel cloud via SQL Editor; creare branch posts, secret GitHub e deploy hook; prova end-to-end
  con post di test; poi collegare il task ChatGPT originale. Nessun push eseguito. (Superato sotto.)

## Checkpoint prevalente: pipeline cloud provata end-to-end — 2026-11-01T14:46:12+01:00

- Registro: [2026-11-01_13-54-23_claude-publisher-pipeline.md](2026-11-01_13-54-23_claude-publisher-pipeline.md).
- Campi decisi con l'utente: un briefing al giorno, stati scientifici mantenuti, niente argomenti (nascosti al
  lettore, menu senza Topics), periodo coperto non scritto né mostrato (predefinito ieri).
- Cloud: migrazione publish_briefing applicata a mano e verificata (solo service_role; anon 401). Storia
  migrazioni ancora assente: niente db push. Secret GitHub impostati dall'utente; chiave Supabase dedicata
  github_publisher; deploy hook Vercel su main.
- Branch orfana `posts` su GitHub (workflow + vercel.json + README). Prova con post di test: pubblicato,
  online in meno di un minuto, idempotente; poi rimosso da DB e branch.
- Da fare: provare con una corsa singola il testo di docs/CHATGPT_TASK_ISTRUZIONI.md in ChatGPT, poi aggiornare
  il task originale; aggiornare testo Method/footer ("local prototype", "published only after review").
  (Superato sotto.)

## Checkpoint prevalente: pubblicazione automatica attiva — 2026-11-01T15:42:57+01:00

- Footer e pagina Method descrivono la pubblicazione automatica senza revisione umana (online).
- Il publisher controlla anche il rendering delle formule prima di scrivere sul DB. 45 test.
- Primo post reale online: https://briefly-tcs.vercel.app/briefing/2026-11-01/ (scritto da un task ChatGPT
  singolo, pubblicato dal workflow, 2 preprint arXiv del 30 ottobre).
- Task ChatGPT "Briefing quotidiano ricerca TCS" (ogni giorno alle 9:00) ora usa il testo inglese di
  docs/CHATGPT_TASK_ISTRUZIONI.md: scrive posts/YYYY-MM-DD.json sulla branch posts. Il vecchio briefing italiano
  non viene più prodotto.
- Da osservare: prima esecuzione quotidiana del 2 novembre (eventuale richiesta di conferma GitHub, orario,
  qualità). Correzioni dei post ancora manuali.
- Aggiornamento 16:14: task v3 (paper completi, campo aiUse degli autori, titolo senza nome del sito); post del
  1/11 rigenerato. Punti aperti tracciati in [docs/issues/](../docs/issues/README.md). Pull request disattivate
  nel repository GitHub.

## Bozzetti icona — 2026-11-04T13:05:29+01:00

Quattro concept visivi proposti all’utente, scelta aperta; nessuna modifica al sito. Registro: [2026-11-04_13-05-03_bozzetti-icona.md](2026-11-04_13-05-03_bozzetti-icona.md).

## Griglia icone — 2026-11-04T13:07:36+01:00

Presentati 16 ulteriori concept in griglia; scelta aperta. Registro: [2026-11-04_13-06-32_griglia-icone.md](2026-11-04_13-06-32_griglia-icone.md).

## Bozzetti con .tcs — 2026-11-04T13:09:55+01:00

Presentata griglia 4×4 con .tcs; scelta aperta. Registro: [2026-11-04_13-08-47_icone-tcs.md](2026-11-04_13-08-47_icone-tcs.md).

## Diagnosi editoriale del 28 e 29 novembre

Aggiornamento del 2026-11-29T12:51:25+01:00 (Europe/Rome). [Diagnosi delle pubblicazioni del 28 e 29 novembre](2026-11-29_12-47-33_diagnosi-pubblicazioni.md). Il task giornaliero risulta attivo. Ultimo post online il 27. Il 28 il task ha trovato materiale e lasciato incompleti l’esame delle fonti e il JSON. Il 29 ha riferito il limite di chiamate del connettore durante il controllo dei duplicati. Per entrambe le date mancano il file sul ramo posts e la pagina pubblica.

### Approfondimento della diagnosi del 28 e 29 novembre

2026-11-29T12:56:06+01:00 (Europe/Rome). [Approfondimento delle pubblicazioni del 28 e 29 novembre](2026-11-29_12-53-14_approfondimento-pubblicazioni.md). La scrittura del file arriva dopo ricerca e deduplicazione, senza un limite operativo alle letture. Il controllo giornaliero segnala ma non recupera. Il tipo e la soglia del limite del 29 e il motivo tecnico del 28 restano non verificati.

2026-11-29T13:03:40+01:00 (Europe/Rome). [Verifica delle fonti e dei limiti del task](2026-11-29_13-01-19_verifica-fonti-e-limiti.md). Il 28 i due aggiornamenti puntavano a formalizzazioni distribuite su repository separati. Il motivo tecnico dell’arresto resta aperto. Lo storico del prompt conferma che il progetto ha ampliato le letture senza impostare una quota di chiamate.

## Revisione del prompt editoriale

2026-11-29T13:18:32+01:00 (Europe/Rome). [Affidabilità del task editoriale](2026-11-29_13-14-54_affidabilita-task-editoriale.md). Prompt locale aggiornato e formato a un risultato validato. Indice Astro e verifica dal vivo pendenti per sessione WSL di Claude Code scaduta.

## Indice locale verificato

2026-11-29T13:31:59+01:00 (Europe/Rome). [Registro](2026-11-29_13-28-19_indice-e-obiettivo-editoriale.md). Codex può intervenire direttamente. Il prompt locale punta a 2–3 risultati e può scendere a 1 in caso di necessità. L’indice statico è stato verificato su fixture e su 23 briefing pubblicati. Il deploy e l’attivazione del prompt sul task sono pendenti.

## Indice in produzione e briefing recuperati

2026-11-29T13:43:03+01:00 (Europe/Rome). [Registro](2026-11-29_13-37-35_deploy-e-recupero-briefing.md). Main remoto a f5aa826 e posts a 90b8bb7. I due briefing sono online. L’indice contiene 40 risultati e termina al 29 novembre. Il task programmato usa ancora il prompt precedente.

## Prompt aggiornato nel task quotidiano

2026-11-29T13:54:56+01:00 (Europe/Rome). [Registro](2026-11-29_13-47-59_aggiornamento-task-editoriale.md). Prompt con indice in una lettura, obiettivo due o tre risultati e ripiego editoriale salvato e verificato dopo ricarica. Task attivo tutti i giorni alle 09:00 CET. Prima esecuzione con il nuovo prompt prevista il 30 novembre.

## Pubblicazione e recupero quotidiani

2026-12-01T11:18:07+01:00 (Europe/Rome). [Recupero del briefing e seconda corsa automatica](2026-12-01_10-52-53_recupero-briefing.md). Due attività ChatGPT attive tutti i giorni. La principale pubblica alle 09:00 e il recupero delle 10:00 controlla il ramo posts, scrivendo soltanto se manca il file del giorno. Il recupero avviato oggi da Esegui ora ha pubblicato l’edizione sul knapsack. Verificati il workflow, la pagina pubblica, la home e l’indice. Prima corsa delle 10:00 da calendario prevista il 2 dicembre.

## Integrazione del briefing del 1° dicembre

2026-12-01T11:31:54+01:00 (Europe/Rome). [Diagnosi del DisabledError e integrazione Anthropic](2026-12-01_11-28-31_disabled-error-e-integrazione.md). Ripubblicazione riuscita. Il briefing ha ora due risultati. Gli endpoint rispondono in HTTP 200 anche con user agent ChatGPT. Il DisabledError è compatibile con un problema di recupero URL nella corsa ChatGPT. La causa interna rimane aperta.

## Task editoriali con accesso da GitHub

2026-12-01T12:14:57+01:00 (Europe/Rome). [Mitigazione e verifica del task editoriale](2026-12-01_12-02-58_mitigazione-task-editoriali.md). Attive le 09:00 con obiettivo 2–3 e le 10:00 con obiettivo due. Verificato con Esegui ora che il task principale riconosce via GitHub il file già pubblicato e si ferma. Prima redazione programmata con il nuovo prompt e indice storico sul ramo posts ancora da verificare e implementare rispettivamente.

## Indice editoriale GitHub pronto in locale

2026-12-01T12:38:53+01:00 (Europe/Rome). [Indice editoriale GitHub](2026-12-01_12-33-24_indice-editoriale-github.md). Generatore e job del publisher provati sull’archivio reale e su un Git locale isolato. L’indice ha 44 risultati per 27 briefing e coincide con la versione pubblica. Il workflow resta da attivare su GitHub dopo autorizzazione al rilascio.

## Indice editoriale attivo su GitHub

2026-12-01T12:43:36+01:00 (Europe/Rome). [Attivazione e verifiche](2026-12-01_12-40-55_attivazione-indice-editoriale.md). Main remoto 8ff12b4, posts remoto 90e7bbb. L’indice contiene 44 risultati ed è uguale a quello pubblico. Entrambe le prove del workflow sono riuscite e la seconda non ha creato un nuovo commit. Il deploy Vercel di main è riuscito. I due task sono già configurati per usare l’indice.

## Installazione come app web

2026-12-03T13:34:03+01:00 (Europe/Rome). [Verifica dell’installabilità](2026-12-03_13-34-03_installazione-web-app-ios.md). Icona Apple collegata nel layout e disponibile sul sito pubblico. Su iOS 26 Safari può già aggiungere il sito alla Home come app web. Manifest, icone aggiuntive e prova su dispositivo restano proposti.

2026-12-03T13:34:31+01:00 (Europe/Rome). [Integrazione Chrome per iOS](2026-12-03_13-34-03_installazione-web-app-ios.md#integrazione-su-chrome-per-ios). Google documenta l’aggiunta dalla condivisione di Chrome. Prova fisica di installazione e apertura ancora pendente.
