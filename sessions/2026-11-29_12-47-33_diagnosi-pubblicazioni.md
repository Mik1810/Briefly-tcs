# Diagnosi delle pubblicazioni di fine novembre

Apertura 2026-11-29T12:47:33+01:00 (Europe/Rome). Autore Codex.

L’utente chiede perché negli ultimi giorni sia mancata la pubblicazione. Obiettivo della sessione è individuare per ogni data il punto di arresto, dalla corsa editoriale al sito pubblico.

## Stato iniziale

Branch main, commit af179c9, albero di lavoro pulito. Letti indice, checkpoint e ultime voci del registro del publisher. Il registro del 26 novembre riferisce una prima corsa incompleta e un successivo recupero riuscito. La causa delle assenze successive è da verificare.

## Diario

- All’apertura, il primo accesso a WSL ha restituito E_ACCESSDENIED. La lettura autorizzata via Ubuntu è riuscita.

- 2026-11-29T12:51:25+01:00 Verificato con gh api, gh run list e gh issue list. Il ramo posts termina al commit 7da1011 del 27 novembre. Il [publisher del 27](https://github.com/Mik1810/Briefly-tcs/actions/runs/45962417467) è riuscito. Mancano i file del 28 e del 29 e le rispettive esecuzioni del publisher. Il controllo del 28 ha aperto [l’avviso 19](https://github.com/Mik1810/Briefly-tcs/issues/19).
- Controllo HTTP con curl sulle tre pagine pubbliche in ordine di data: 200, 404, 404. Il primo strumento web non era riuscito ad aprire la home.
- Ispezionata in Chrome la cronologia di “Briefing quotidiano ricerca TCS”. Dopo un timeout del primo clic, l’apertura tramite il titolo è riuscita. Il task figura attivo, ogni giorno alle 09:00. La ricerca locale del collegamento, inizialmente fallita per le virgolette nella regex, è riuscita con rg -F.
- Riferito dalla corsa del 28 alle 08:58 di Roma: individuati aggiornamenti sul problema di Erdős 1139 e sulla congettura che collega il residuo di Havel–Hakimi al diametro. Sono rimasti incompleti l’esame dei repository delle dimostrazioni e la preparazione del JSON. La risposta non specifica il motivo tecnico.
- Riferito dalla corsa del 29 alle 08:57 di Roma: individuati tre candidati. Durante il confronto con i post precedenti il connettore ha raggiunto il limite di chiamate prima della creazione del JSON. I riferimenti ai risultati descrivono il resoconto editoriale e non costituiscono una verifica scientifica indipendente.

## Consegna

Diagnosi delle due mancate pubblicazioni, con riscontro indipendente sul ramo, sul workflow e sulle pagine pubbliche. Il prompt già richiede di ridurre il numero o la lunghezza dei risultati quando le risorse scarseggiano. Nessuna modifica al task o al codice, delega a Claude, ripubblicazione, push o deploy. Nessun servizio locale avviato. Verifiche operative in lettura, senza test applicativi. Registro, indice e checkpoint costituiscono il commit documentale locale di questa sessione.
