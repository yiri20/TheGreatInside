# Match-pool yield test: deeper research on 8 recently added people (2026-12)

## Part 1: pre-registration

Written and committed before any research or scoring. It tests option C of
`match-pool-eligibility-diagnostic-1011.md` section 7 (branch `docs/match-pool-eligibility-diagnostic`,
PR #93): how many Roster33-74 people become match-eligible when researched more deeply under today's
rules. Base: `main` at `139cbed`. No candidate file, roster, `src/`, threshold or matching code is changed.
All trial research and scoring stays in a scratch folder.

### 1.1 Cohort, fixed by rule

The pool is all 786 people in `roster33.ts`-`roster74.ts`. A script read only identity and classification
fields (never rows, scores or confidence) and Wikipedia language-edition counts from Wikidata
(2026-12-14). Eight cells cross four representation needs named in section 6.2 of the diagnostic with two
documentation levels; in each cell the first person by `sha256("tgi-yield-test-2026-12-14|" + slug)` is
taken. Cells were filled in the order listed, without repeating a person.

| Representation need | Documentation | People in cell | Picked | Editions | Roster |
|---|---|---|---|---|---|
| west asia | wide (80+ editions) | 5 | Kahlil Gibran (`kahlil-gibran`) | 106 | 56 |
| west asia | modest (under 50 editions) | 8 | Kamal-ol-molk (`kamal-ol-molk`) | 23 | 62 |
| contemporary | wide (80+ editions) | 48 | Jimi Hendrix (`jimi-hendrix`) | 115 | 53 |
| contemporary | modest (under 50 editions) | 26 | Salif Keita (`salif-keita`) | 48 | 60 |
| east asia | wide (80+ editions) | 7 | Hideki Yukawa (`hideki-yukawa`) | 87 | 56 |
| east asia | modest (under 50 editions) | 81 | Nishi Amane (`nishi-amane`) | 10 | 67 |
| building discovery | wide (80+ editions) | 60 | Michael Collins (`michael-collins-astronaut`) | 80 | 52 |
| building discovery | modest (under 50 editions) | 128 | Katharine Graham (`katharine-graham`) | 39 | 34 |

No pick is replaced. If a person's evidence cannot be completed, they count as not eligible and the reason
is reported. The sample covers the groups a deepening programme would target; it is not a random sample of
all 786.

### 1.2 Procedure

1. One subagent per person builds a ledger under the research instruction in 1.3. It does not see the trait
   list, the rubric, the repository or any existing score.
2. One separate scorer subagent per person scores from that ledger and source list alone, under the
   instruction in 1.4, including the source-concentration check and the lower-only calibration pass. It is
   told nothing about eligibility or this test. Its rubric is `scoring-rubric-v1.md` with section 7 (the
   admission gates), the gate-related parts of section 10, a typical row count in section 8 and pointers to
   history files removed.
3. Before scoring, two episodes per person are chosen by hash and checked against their cited source. An
   episode the source does not support is removed (removal only) and reported.
4. `evaluateMatchEligibility` (`src/core/matching/similarity.ts`, unchanged) runs once over all eight final
   row sets, with status `published` as the live records have. The same run reports the same figures for the
   eight current records, as the baseline. No rescue, no rescoring, no second round.
5. Subagent transcripts are checked afterwards for file reads outside their allowed folders.

No confidence cap or row range is added to the rubric. In particular the roster briefs' guard ("keep
confidence <= ~0.72 and scores < 85 without independent/adversarial corroboration") is not used, because it
is stricter than the written rubric.

### 1.3 Research instruction (verbatim)

> # Research instruction: behavioural evidence ledger
>
> You are a historical researcher. Build an evidence record of what ONE named person actually did and said.
> Another person will use it later. You do not know how they will use it, and you should not guess or write
> toward any use: record what happened.
>
> Work only inside your own output folder. Do not read, list or search any other folder on this computer
> (no project repository, no other people's folders). Do not run git.
>
> ## Identity
> Confirm the Wikidata item you were given is this person (label, description, birth and death years) before
> researching.
>
> ## Sources
> - Use independent, substantive sources. Wikipedia and Wikidata are for orientation and identity only and are
>   never cited for an episode. Do not use personality-test sites, biography farms, SEO content or unsourced
>   posts.
> - Cite only pages you actually opened and read. Never call a search excerpt or an abstract a full-text
>   reading.
> - Some articles repeat one underlying source. For every source record what it derives from.
>
> ## Floors, not targets
> At least 4 substantive sources, 12 episodes and 3 life periods. These only check that the research is
> complete enough. There is no target and no maximum: keep researching until further sources stop adding new
> episodes, whatever number that gives. If a floor cannot be met honestly, stop and say so; never pad, split
> one fact into several episodes, or count a retelling as a new episode. Safety stop: 90 tool calls; if you
> reach it, finish writing and say that you were stopped.
>
> ## Episodes
> One episode is one concrete action, decision, habit or directly quoted statement. Include unflattering and
> contested material with the same care as admirable material. State disputes as disputes and say who holds
> which account. Do not infer any diagnosis, mental illness, or private condition, and do not speculate about
> motive: record a motive only when the person or a named source states it, and say which.
> Do not use personality or character labels ("persistent", "visionary", "stubborn") in your own words.
>
> ## Output (write early, save after every few sources)
> 1. `sources.md`: a table with id (S1, S2, ...), readable title, URL, author or institution, type
>    (biography / institution / press / archive / award_body / other), the person's own account or someone
>    else's, what it derives from, and how much of it you read.
> 2. `ledger.json`:
> {
>   "person": "...", "wikidataId": "...",
>   "episodes": [
>     { "id": "E1", "what": "plain factual account, 1-4 sentences", "lifePeriod": "...", "years": "...",
>       "context": "work | study | family | public life | conflict | setback | collaboration | leisure | other",
>       "structure": "one_time | repeated | longitudinal",
>       "form": "self_report | third_party_observation | documented_action",
>       "sourceIds": ["S1"] }
>   ]
> }
> 3. A final reply of at most 6 lines: number of sources, episodes and life periods, whether you stopped
>    because new sources added nothing or for another reason, and any limit of the record. No file contents.
>
> Use the Write tool for files. In web requests never include any person's name, email address or project
> name of the person you are working for.

### 1.4 Scoring instruction (verbatim)

> # Scoring instruction
>
> You score one person's traits from a fixed evidence record. Read ONLY these four files and write only in the
> folder named in your task. Do not open, list or search any other file or folder, do not browse the web, do
> not run git.
>
> 1. `rubric.md` (the scoring rubric; follow it exactly)
> 2. `taxonomy.md` (the 34 attribute ids and what each measures)
> 3. `sources.md` (the sources, with what each derives from)
> 4. `ledger.json` (the evidence episodes; this is all the evidence there is)
>
> ## Rows
> For each of the 34 attributes decide from the episodes whether the evidence supports a score at all, then
> give score (0-100), confidence (0-1), evidenceType (documented | strong_inference | inference) and impact
> (advantage | dual_edged | risk | neutral), per the rubric. There is no expected number of rows and no extra
> confidence limit beyond what the rubric says: score what the evidence supports at the level it supports, and
> leave the rest unscored. Do not count fame, awards, output volume or reputation as behavioural evidence.
> Never infer diagnosis, mental illness or private conditions.
>
> ## Step 2: source-family concentration check (mandatory)
> For EVERY scored row, especially high-score/high-confidence rows, ask: how many genuinely independent
> behavioral source families support this claim?
> NOT independent: two articles by the same biographer; one institutional biography repeated elsewhere; several
> outlets retelling one anecdote; award copy repeated on secondary pages; a person's own statement plus a
> biographer paraphrasing it. Flag rows dominated by one family and re-check them for score inflation,
> confidence inflation, evidenceType, and an overly strong rationale.
> LOWER where justified (no blanket ceiling).
>
> ## Step 3: self-calibration (after the concentration check)
> Review the 2-3 highest-risk rows plus every row flagged above. Look for: self-report, institutional praise,
> award-body praise, single-biographer concentration, anecdote duplication, shared-credit inflation, outcome
> bias, indirect behavioral inference, confidence inflation. You may ONLY lower (or remove a row). NEVER raise
> a score or confidence. If you think one should rise, do not change it; list it under `raiseFlags`.
>
> ## Output
> 1. Before step 2, save your first-pass rows to `rows_initial.json` as
>    {attributeId: {score, confidence, evidenceType, impact}}.
> 2. After step 3, save `rows_final.json`:
> {
>   "rows": [ { "attributeId": "...", "score": 0, "confidence": 0.0, "evidenceType": "...", "impact": "...",
>               "episodeIds": ["E1"], "sourceIds": ["S1"], "rationale": "one or two sentences" } ],
>   "concentrationCorrections": [ { "attributeId": "...", "reason": "..." } ],
>   "selfCalibrationChanges": [ { "attributeId": "...", "reason": "..." } ],
>   "raiseFlags": []
> }
> 3. Reply in at most 4 lines: rows first pass, rows final, number lowered or removed. No file contents.
>
> Use the Write tool for files.

### 1.5 How outcomes will be read

E is the number of the eight that are eligible. Applied in this order:

| Outcome | Reading |
|---|---|
| E >= 4 | A deepening programme is worth planning (any eligibility or matching change still needs simulation and sensitivity evidence). |
| E < 4, and the median new row count is less than 1.5 times the median current row count | Little gain from deeper research. Keep the pool as it is. |
| E < 4, rows rose 1.5 times or more, and at least half of the non-eligible meet both the 18-row and 0.6 coverage gates | Breadth is reached but confidence blocks. The open question is how confidence is assigned; no threshold change follows from this test. |
| E < 4, rows rose 1.5 times or more, but most of the non-eligible still miss the row or coverage gate | Deeper research at this depth does not reach the breadth gates. Keep the pool as it is. |

With eight people the yield is very uncertain (4 of 8 is compatible with a true rate of roughly 16% to
84%). The result can rule in or out further study, not set a programme's expected yield precisely.

Reported per person: rows, high-confidence share and average, coverage, eligibility, sources, episodes,
tool calls, tokens and wall time.
