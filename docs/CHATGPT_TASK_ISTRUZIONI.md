# Istruzioni per il task ChatGPT quotidiano

Testo da usare nel task programmato di ChatGPT (abbonamento, nessuna API) per scrivere il post del giorno.
Il publisher (`scripts/publish-posts.ts`, workflow `.github/workflows/publish-posts.yml`) fa il resto:
validazione, scrittura atomica su Supabase, build Vercel. Formato definito in `src/lib/content/post.ts`.

Campi concordati con l'utente il 2026-11-01: un briefing al giorno con uno o più risultati, stati scientifici
mantenuti, niente argomenti, niente periodo coperto (il publisher usa "ieri"), dichiarazione AI fissa.

Seconda versione (2026-11-01, dopo due corse singole senza risultati): temi e fonti ripresi dal task originale
"Briefing quotidiano ricerca TCS", finestra "dall'ultimo post", data di annuncio arXiv, 1-3 risultati per post
(l'utente preferisce quasi un post al giorno), niente ripetizioni dei post precedenti. Il task originale in
italiano viene sostituito da questo, su decisione dell'utente.

## Testo del task (da incollare in inglese)

```text
Every day, prepare and publish today's Briefly.tcs research briefing in English. Aim for two or three
well-documented results. Use today's date in Europe/Rome. Cover mathematics and theoretical computer
science results since the latest briefing, or the last 3 days if no briefing has been published.

1. Start with the connected GitHub app. List the posts/ directory on the posts branch of
   Mik1810/Briefly-tcs. Use a complete listing to establish whether today's file exists and to find
   the latest preceding date. If today's file exists, stop. A permission, tool or listing error
   does not establish absence. Read the latest preceding post to compare titles and primary-source
   identifiers. If posts/briefing-index.json exists on that branch, use it for historical checks.
   Until then, the public briefing-index.json is optional for historical checks. If any index
   returns DisabledError or cannot be opened, skip it and proceed using GitHub. For a concrete
   possible older duplicate, do a single targeted lookup. Never scan every archived post.

2. Seek significant new results in graph algorithms, combinatorics, approximation, complexity,
   parameterized and randomized algorithms, open mathematical problems and research involving AI.
   Start with the newest dated announcements in arXiv cs.DS, cs.CC, cs.DM and math.CO, and ECCC.
   As soon as one novel candidate has accessible primary evidence, prepare and validate its
   complete result and a publishable one-result JSON. Keep that JSON ready while pursuing the
   second and third results. Reserve the final GitHub write. If a candidate appears only in
   press coverage, make one targeted search for the paper, authors' announcement or official
   repository. If primary evidence remains inaccessible, switch to another candidate immediately.
   Consider research announcements and releases from OpenAI, Anthropic and Google DeepMind,
   including openai/math, anthropics/formal-math and google-deepmind/formal-conjectures. Erdős
   Problems, TheoretiCS and Theory of Computing can also supply leads. Use the arXiv announcement
   date for freshness. Aim for two or three supported results. If time, source access or tool
   limits threaten publication, finish with the verified results already in the JSON.

3. Prioritize major claims about famous constants or well-known open problems, including announcements
   without a paper. For a paper, read the full text when feasible. For a Lean result, use the primary
   announcement or repository change, the formal statement and the available verification report or
   proof overview. Avoid opening every proof module. If materials are unavailable or too extensive
   for this run, describe only what the accessible primary sources establish, say what was inspected
   and attribute any reported verification to its source. Make at most one targeted follow-up when
   a necessary fact is missing. If the accessible evidence is still insufficient, use another candidate.
   For claims without a paper, use publication "announcement" and a "web-page" primary source, and
   explain the verification status in the summary and body.

4. Write for a specialist. Aim for 300 to 600 words per result when the evidence supports that depth.
   Include the statement and its assumptions, relevant prior work, the proof or algorithm ideas, and
   the status and limitations. A shorter accurate result is sufficient when time or access is limited.
   Check author statements and acknowledgments for AI use. When the paper contains no such statement,
   write "The paper contains no statement on AI use." When only an announcement or repository is
   available, attribute what the consulted sources say and avoid inferring AI use from silence.

5. Publish once by creating ONE file, posts/YYYY-MM-DD.json, on the posts branch of
   Mik1810/Briefly-tcs. Check that this exact path does not exist before creating it and keep the
   final write available. Stop if the file already exists. Treat permission or tool errors as failures,
   never as evidence that the path is absent. Do not update or delete existing files. If no novel
   candidate is adequately supported, or publication fails, report the exact stage reached and any
   tool error available. A prose summary alone does not publish a post.

The file must be valid JSON with exactly these fields (no others):

{
  "format": "briefly-post/2",
  "date": "YYYY-MM-DD",
  "title": "plain text",
  "summary": "one or two plain-text sentences",
  "intro": "optional Markdown paragraph; omit the field if not needed",
  "results": [
    {
      "title": "plain text",
      "summary": "one plain-text sentence",
      "publication": "announcement" | "preprint" | "accepted" | "published" | "classic-result",
      "formalization": "not-stated" | "formalized",
      "aiUse": "plain text: what the authors state about AI use, or that the paper contains no such statement",
      "body": "Markdown; math as $...$ inline and $$...$$ display (LaTeX, escape backslashes in JSON)",
      "sources": [
        {
          "title": "exact title of the source",
          "authors": ["Full Name", "..."],
          "year": 2026,
          "venue": "e.g. arXiv:2611.01234 [cs.CC], or the journal/conference",
          "url": "https://... (https only)",
          "kind": "preprint" | "article" | "book" | "web-page",
          "lang": "en"
        }
      ]
    }
  ]
}

Rules:
- At least one result; every result has at least one source, preferably the primary source (arXiv, ECCC,
  proceedings, authors' pages). Cite the version you actually read.
- Only state what the sources support. Say clearly whether a result is an announcement, a preprint, accepted or
  published.
  Do not claim that a proof has been checked: the site labels every post "automated check only".
- `formalization` is "formalized" only if the source says the proof is formalized in a proof assistant.
- Plain-text fields (title, summary, aiUse) are shown without math rendering: never use LaTeX, $, backslashes or
  ^{...} there. Write notation in Unicode (n²⁺ᵒ⁽¹⁾, O(m√n), log² k) or in words.
- The title names the results, not the site: never start it with "Briefly.tcs" or a date.
- JSON escaping of LaTeX: escape each backslash exactly once. In the file write "$\\delta$", which reads as
  $\delta$; never "$\\\\delta$".
- `year`, `venue`, `lang` and `intro` are optional; omit them rather than guessing.
- Do not include topics, dates of coverage, review status or any other field.
```

## Note operative

- Revisione locale del 29 novembre: usare il prompt aggiornato con l’indice
  `/briefing-index.json` una volta verificato sul sito pubblico. L’indice è un file
  statico generato con le pagine e rispecchia la build online. Perciò il controllo
  puntuale del percorso del giorno su GitHub resta necessario prima della scrittura.
  La revisione va provata con una corsa singola prima dell’aggiornamento del task originale.

- Quarta versione (2026-11-25): gli ultimi 12 post avevano un solo risultato arXiv/ECCC e annunci come
  ω = 9/4 e la GRH non erano stati pubblicati. Aggiunti: stato `announcement` ("announced, no paper yet"),
  obbligo di includere annunci su grandi problemi aperti o costanti famose da qualunque fonte, ricerca web,
  2-3 risultati per post. Regola sull'escape dei backslash già presente nel testo dal 2026-11-03.
  Caricata nel task il 2026-11-25 con un paragrafo una tantum valido solo per il post del 2026-11-26 (recupero
  di ω = 9/4 e della GRH), da rimuovere dopo quella data.
- 2026-11-26: corsa delle 9:01 interrotta prima di pubblicare; aggiunta la regola "Publishing the file is the
  goal of every run" e "1 to 3, preferably 2 or 3". Il paragrafo una tantum descriveva per errore la GRH come
  "disproved" (è una dimostrazione): il task non l'ha trovata. Aggiunti i repository GitHub dei laboratori
  (openai/math, anthropics/formal-math, google-deepmind/formal-conjectures) e sostituito il paragrafo una tantum
  con uno per il post del 2026-11-27: GRH (nota di Levent Alpöge, https://alpo.ge/remark.pdf, con formalizzazione
  Lean) e VP ≠ VNP (anthropics/formal-math, 23/11). Da rimuovere dopo quella data.
- 2026-11-26, dopo la ripubblicazione del post del 26 con GRH e VP ≠ VNP in coda: paragrafo una tantum rimosso
  dal task. La versione del 26 novembre salvata nel task coincideva con la versione documentata prima della revisione del 29.

- Terza versione (2026-11-01, dopo il primo post reale giudicato troppo sommario dall'utente): lettura del paper
  completo, 300-600 parole per risultato con stato dell'arte e idea dell'algoritmo o della dimostrazione,
  notazione Unicode nei campi di testo semplice (nessun rifiuto automatico: solo istruzione), campo obbligatorio
  `aiUse` (formato `briefly-post/2`) mostrato nella sezione "Role of AI in this research". L'uso dell'AI da parte
  del sito è descritto nel footer e nella pagina Method.

- Prova completa riuscita il 2026-11-01 con un post di test (poi rimosso): vedi
  `sessions/2026-11-01_13-54-23_claude-publisher-pipeline.md`.
- Un post già pubblicato non viene sovrascritto: se il contenuto cambia il workflow fallisce in modo visibile.
  Correzioni e modifiche non sono ancora automatiche.
- Esiti: GitHub → Actions → "Publish posts". Il workflow non controlla l'esito della build Vercel.
- Non cambiare il task ChatGPT originale finché il nuovo testo non è stato provato con una corsa singola.
- Prima versione (finestra "previous day", nessuna fonte indicata, soglia "most significant"): due corse singole
  il 2026-11-01 senza alcun file, anche per il 29-31 ottobre, mentre il task originale aveva trovato risultati
  del 30 ottobre su arXiv ed ECCC.

## Recupero quotidiano attivo dal 1° dicembre 2026

Alle 09:00 di Roma parte il task editoriale. Alle 10:00 una seconda [attività ChatGPT](https://chatgpt.com/c/6b0e9e1a-b000-83ed-ac59-2a58da4f640a) controlla subito se sul ramo `posts` esiste il file del giorno. Se esiste, termina. Se manca, punta a due risultati e pubblica con un solo risultato se il secondo resta da verificare. Confronta i candidati con il post precedente su GitHub e verifica un eventuale duplicato storico con una ricerca mirata. L’indice pubblico è facoltativo. Un errore di accesso non dimostra l’assenza del file.

L’utente ha chiesto che la pubblicazione quotidiana e il suo recupero avvengano senza un suo sollecito. Entrambe le attività usano la normale pubblicazione editoriale sul ramo `posts`. La prova del 1° dicembre è documentata nel [registro della sessione](../sessions/2026-12-01_10-52-53_recupero-briefing.md).

## Mitigazione del DisabledError

2026-12-01T12:14:57+01:00 (Europe/Rome). Il task delle 09:00 parte da GitHub e tiene pronta la prima voce verificata mentre cerca la seconda e la terza. Il recupero delle 10:00 punta a due risultati. Vercel è facoltativo per i controlli storici. Finché manca l’indice sul ramo GitHub, si consulta il post precedente e si approfondiscono gli eventuali duplicati con un controllo mirato. [Prova e registro](../sessions/2026-12-01_12-02-58_mitigazione-task-editoriali.md).

## Indice editoriale su GitHub

La modifica locale aggiunge al publisher un aggiornamento di `posts/briefing-index.json` sul ramo `posts` dopo una pubblicazione o ripubblicazione riuscita. Il file contiene l’ultima data, i titoli dei risultati e gli URL delle fonti. I task possono leggerlo tramite GitHub.

Per attivarlo dopo autorizzazione al rilascio, portare prima il generatore e il publisher aggiornato su `main`. Copiare poi la versione del workflow su `posts` e avviare una normale esecuzione manuale di Publish posts, senza modalità dry-run o data di ripubblicazione. Verificare che il job di aggiornamento crei l’indice su GitHub e che un secondo avvio con lo stesso archivio lasci il commit invariato.
