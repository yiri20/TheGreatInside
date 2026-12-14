# Match-pool yield test: deeper research on 8 recently added people (2026-12)

**Result: 4 of 8 eligible (Part 2). A repeat scoring of the same evidence also gave 4, but two people changed verdict, so by the rule set for that check the test cannot support a decision by itself (Part 3).**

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

## Part 2: results

Written after the single eligibility run. Part 1 above is unchanged.

### 2.1 Result

**4 of 8 eligible.** Under the rule in 1.5 that reads as "a deepening programme is worth planning".

**The verdict is fragile: it sits exactly on the threshold.** Kahlil Gibran passes coverage with no
margin (0.606 against 0.6; removing any one row would fail him). Without any one of his 20 rows the count
would be 3, and the same rules would read "keep the pool as it is": only Yukawa among the five
non-eligible would then meet both the row and coverage gates.

| Person | Need / editions | Rows now -> new | High-confidence rows (share) | High-confidence average | Coverage | Eligible | Fails on |
|---|---|---|---|---|---|---|---|
| Kahlil Gibran | West Asia / wide | 5 -> 20 | 17 (85%) | 0.640 | 0.606 | **yes** | |
| Kamal-ol-molk | West Asia / modest | 5 -> 16 | 8 (50%) | 0.614 | 0.477 | no | rows, coverage, high-confidence count |
| Jimi Hendrix | contemporary / wide | 5 -> 26 | 18 (69%) | 0.652 | 0.775 | **yes** | |
| Salif Keita | contemporary / modest | 8 -> 16 | 13 (81%) | 0.600 | 0.474 | no | rows, coverage |
| Hideki Yukawa | East Asia / wide | 7 -> 21 | 10 (48%) | 0.652 | 0.632 | no | high-confidence count |
| Nishi Amane | East Asia / modest | 8 -> 26 | 14 (54%) | 0.620 | 0.778 | **yes** | |
| Michael Collins | building / wide | 6 -> 20 | 12 (60%) | 0.559 | 0.585 | no | coverage |
| Katharine Graham | building / modest | 13 -> 22 | 13 (59%) | 0.606 | 0.655 | **yes** | |

* Median rows went from 6.5 to 20.5 (3.2 times). Every person gained rows.
* Current live records, for comparison: none eligible, coverage 0.15 to 0.38, high-confidence rows 3 to 10.
* Documentation level did not separate the outcomes: 2 of 4 eligible among widely documented people and
  2 of 4 among the less documented. Each representation need had 1 of 2.
* Margins: Gibran 0 rows to spare; Graham 1 high-confidence row to spare; Collins about 1 row short.
* The four failures are not one kind: two are still short on breadth (16 rows), one only on coverage, one
  only on the high-confidence count.

### 2.2 What the two lowering steps did (descriptive, not pre-registered)

No eligibility was computed on first-pass rows. These are counts from the scorers' two saved files.

| Person | Rows first pass -> final | Rows lowered | Rows that fell below 0.5 confidence |
|---|---|---|---|
| Kahlil Gibran | 21 -> 20 | 14 | 0 |
| Kamal-ol-molk | 17 -> 16 | 16 | 3 |
| Jimi Hendrix | 26 -> 26 | 11 | 0 |
| Salif Keita | 16 -> 16 | 16 | 2 |
| Hideki Yukawa | 22 -> 21 | 16 | 4 |
| Nishi Amane | 27 -> 26 | 23 | 1 |
| Michael Collins | 21 -> 20 | 17 | 0 |
| Katharine Graham | 23 -> 22 | 14 | 2 |

Yukawa had 14 rows at 0.5 or above after the first pass and 10 after the two steps, so for this person the
source-concentration check and calibration pass account for the miss on the high-confidence count (12).

### 2.3 Effort

Tokens are each subagent's context size when it finished, the figure the harness reports. Total tokens
processed are far higher, because every tool call re-reads the context, and were not measured.

| Person | Sources cited | Episodes | Research tool calls | Research minutes | Research tokens | Scoring tokens | Scoring minutes |
|---|---|---|---|---|---|---|---|
| Kahlil Gibran | 29 | 74 | 82 | 8.3 | 174k | 87k | 1.5 |
| Kamal-ol-molk | 18 | 53 | 79 | 9.4 | 233k | 86k | 1.3 |
| Jimi Hendrix | 44 | 91 | 100 | 8.0 | 188k | 93k | 1.7 |
| Salif Keita | 49 | 80 | 151 | 9.7 | 211k | 89k | 1.2 |
| Hideki Yukawa | 14 | 66 | 88 | 6.6 | 321k | 85k | 1.5 |
| Nishi Amane | 14 | 89 | 92 | 7.6 | 151k | 87k | 1.4 |
| Michael Collins | 27 | 88 | 91 | 8.5 | 208k | 95k | 1.5 |
| Katharine Graham | 34 | 116 | 103 | 8.6 | 186k | 97k | 1.2 |

At this yield, one newly eligible person takes about two researched people. These ledgers are much deeper
than those of Sessions 18-19 (53-116 episodes against 23-45). The cohorts differ, so the lower yield here
(4 of 8 against 8 of 10) is not a like-for-like comparison.

### 2.4 Checks

* Rows: all 8 final sets passed validation (known attributes, no duplicates, episode references exist, no
  row added or value raised after the first pass).
* Spot check: 16 episodes against their sources. 14 held as written. Two held in substance with one wrong
  detail: Nishi Amane E66 says "lectured" where the source says an essay was published; Salif Keita E52
  says fighters "had served" Qaddafi where the interview transcript says they "fought against" him. No
  episode was removed. Neither changes an outcome (Keita fails on rows and coverage).
* Rubric: no `strong_inference` row rests on a single episode. The five scores of 85 or more are
  `documented` and cite 5 to 8 sources. No row infers a diagnosis or private condition.
* Access: tool calls in all 16 transcripts were listed. No researcher or scorer read the repository or
  another person's folder. Each scorer read its brief and four files and wrote two.

### 2.5 Deviations from the pre-registration

* Salif Keita's two episodes were spot-checked after scoring, not before: the first check ran before that
  ledger had arrived.
* Five scorers (Gibran, Hendrix, Yukawa, Nishi, Collins) hit the account's usage limit after writing both
  output files; only their closing reply was lost. They were not resumed or re-run.
* No ledger reached the intended stop, "new sources stop adding episodes". All were cut short by the
  90-call safety stop (some overran it, Keita to about 150) or the session's shared allowance of 200 web
  searches. More research might add rows.
* Some researchers read PDF copies that the fetch tool had saved outside their folders (their own
  fetches), and one also downloaded two public PDFs into its folder.
* Subagents load the project's `CLAUDE.md` and memory index automatically. Neither states a gate value,
  but "told nothing about eligibility" applies to the prompts and files, not to that background.

### 2.6 What this does not establish

* How repeatable the scoring is. Each ledger was scored once, and two of the four passes are within one
  row of failing.
* A yield for all 786: the sample was stratified toward representation needs, and 4 of 8 is compatible
  with roughly 16% to 84%.
* That any trial profile is ready to publish. Most pages were read as fetch-tool extracts, nothing had a
  lead review, and the trial rows should not be copied into `data-pipeline/candidates/`.
* Anything about match quality. No matching, threshold, candidate or roster file changed, and any
  promotion would need recalibration, simulation and sensitivity runs first.

### 2.7 Suggested next step

Planning, not running, a deepening programme is what the pre-registered rule supports. The cheapest thing
that would firm up the verdict is a separately registered repeatability check: fresh scorers on these same
eight frozen ledgers (about the scoring effort in 2.3, no new research), reported as agreement, not as a
second chance for anyone here.

Trial files (ledgers, sources, first-pass and final rows, scripts) are kept outside the repository, in the
session group's shared notes folder.

## Part 3: repeatability check

### 3.1 Pre-registration

Written and committed before the second scorers ran, after the owner asked for this check. Parts 1 and 2
are unchanged, and the first run stays the test result: nothing here rescues or demotes anyone.

**Design.** One fresh scorer per person, on the same model (`claude-sonnet-5-5`), given byte-identical
copies of the first scorer's five inputs (brief, redacted rubric, attribute sheet, source list, ledger) in
a new folder. No new research, no sight of the first rows, no mention of eligibility or of a second
scoring. The same validation, access audit and single run of `evaluateMatchEligibility` apply. A scorer
that fails to save its final rows is resumed to finish, never replaced.

**Measures.** Per person: the eligibility verdict in both runs, and rows, high-confidence rows and
coverage. Across rows: the share of attributes scored by both runs out of those scored by either, and for
shared attributes the mean absolute difference in score and in confidence and how often both fall on the
same side of 0.5 confidence.

**How it will be read.** D is the number of people, out of 8, whose verdict differs between the runs.

| Outcome | Reading |
|---|---|
| D = 0 | The verdicts repeat. The first result stands as stated, still limited by its size. |
| D = 1 | Mostly repeatable. Read the yield as the range of the two runs. |
| D >= 2 | Scoring variation is large next to the gate margins. The first test cannot support a decision on a programme by itself; scoring consistency is the thing to look at next. |

The second run's eligible count, E2, is also put through the table in 1.5, to show whether that reading
would have been the same. It does not replace the first. The check measures only scoring variation: the
ledgers, and any gap or slant in them, are identical in both runs, and two runs give a rough picture of the
spread, not an estimate of it.

### 3.2 Result

**The count held at 4 of 8, but not the people. Two verdicts changed (D = 2).** Under 3.1 that reads:
scoring variation is large next to the gate margins, the first test cannot support a decision on a
programme by itself, and scoring consistency is the thing to look at next. E2 = 4 would pass the 1.5
table the same way as before; that does not override the D = 2 reading.

| Person | Rows, first / repeat | Coverage, first / repeat | High-confidence rows, first / repeat | Eligible, first / repeat | Traits scored in both | Mean score difference |
|---|---|---|---|---|---|---|
| Kahlil Gibran | 20 / 21 | 0.606 / 0.635 | 17 / 13 | yes / yes | 19 of 22 | 2.2 |
| Kamal-ol-molk | 16 / 16 | 0.477 / 0.477 | 8 / 9 | no / no | 16 of 16 | 2.8 |
| Jimi Hendrix | 26 / 26 | 0.775 / 0.771 | 18 / 19 | yes / yes | 25 of 27 | 3.1 |
| Salif Keita | 16 / 16 | 0.474 / 0.474 | 13 / 14 | no / no | 16 of 16 | 1.6 |
| Hideki Yukawa | 21 / 23 | 0.632 / 0.693 | 10 / 14 | **no / yes** | 21 of 23 | 3.4 |
| Nishi Amane | 26 / 28 | 0.778 / 0.829 | 14 / 15 | yes / yes | 25 of 29 | 2.4 |
| Michael Collins | 20 / 24 | 0.585 / 0.709 | 12 / 10 | no / no | 20 of 24 | 3.1 |
| Katharine Graham | 22 / 20 | 0.655 / 0.599 | 13 / 11 | **yes / no** | 20 of 22 | 2.2 |

* Eligible in both runs: 3 (Gibran, Hendrix, Nishi). Eligible in neither: 3 (Kamal-ol-molk, Keita,
  Collins).
* Collins failed both times for different reasons: coverage first, the high-confidence count second.
* The trait scores themselves moved little: 162 of the 179 traits scored by either run were scored by both,
  with a mean absolute difference of 2.6 points (on 0-100) and no drift either way (-0.2).
* Confidence differed by 0.05 on average (no drift, +0.004), but 15% of shared traits fell on opposite
  sides of 0.5. A person's high-confidence count moved by up to 4, against a gate of 12. Verdicts turn on
  confidence and coverage close to the gates, not on where the trait scores land.

**Completion.** First run: all eight scorers saved first-pass and final rows, with the lowering review
recorded. Five (Gibran, Hendrix, Yukawa, Nishi, Collins) hit the usage limit only after saving, so the
review step was complete for all. Repeat: all eight finished normally and saved both files. Inputs were
byte-identical, no scorer read outside its folder, and the eligibility check ran once per run. One repeat
scorer (Yukawa) changed one trait score by one point after saving, which does not bear on eligibility.
Repeat scoring took about 0.73M context tokens (86k-98k each).

No threshold, matching rule, roster file or production score changed. This does not show that the gates are
wrong, or which of the two scorings is closer to right.

## Part 4: where the two scorings read the instructions differently

Exploratory and written after both runs. No new research or scoring; only the saved rows, rationales and
correction notes. Causes were assigned by one reader. This can show where the two scorers parted, not which
of them was right, and not that any change of wording would help. Nothing in the rubric, thresholds,
matching, roster data or scores is changed.

### 4.1 What differed

* 179 traits were scored by at least one run, 162 by both.
* **17 were scored in only one run** (5 first only, 12 repeat only). All 17 are below 0.5, so they do not
  enter the high-confidence count; they do add rows and coverage.
* **24 of the 162 (15%) fall on opposite sides of 0.5.** All 24 carry different evidence types: 23
  `strong_inference` against `inference`, 1 `documented` against `inference`.
* Across all 341 final rows of both runs, 131 of 133 `strong_inference` rows and all 79 `documented` rows
  are at 0.5 or above, and none of the 129 `inference` rows. So the 0.5 line is in practice the choice of
  evidence type.
* The objective test in section 10 (two or more distinct facts) does not decide these: in all 24 the
  lower-rated row itself cites two or more episodes and sources.
* Each run was the higher one 12 times. 12 splits were already there after the first pass; 12 were opened
  by the lowering steps.
* In 19 of the 24 the higher scorer had also flagged the row in a lowering step, and in 15 of those left it
  at exactly 0.50.

### 4.2 Causes

| Group | Splits | What was read differently | Wording involved |
|---|---|---|---|
| A. One source or mostly self-report | 12 | Both see the weakness. One trims and keeps `strong_inference`; the other relabels `inference`. | Scoring instruction step 2 ("how many genuinely independent behavioral source families support this claim?", "LOWER where justified (no blanket ceiling)") and step 3. Neither says when a trim must change the type. |
| B. Indirect reading | 5 | The same facts read as a pattern, or as a plausible but not directly evidenced reading. | Rubric section 2, "most plausible explanation is the trait" (`strong_inference`) against "plausible-but-not-directly-evidenced reading" (`inference`); section 3, "not squarely on-point". |
| C. Counter-evidence | 3 | Contrary facts treated as tempering the trait, or as leaving it unresolved. | Rubric section 5, "lower `confidence` to reflect genuine unresolved conflict" against "When irreducibly unresolved: lower `confidence` into the 0.20-0.49 band". |
| D. Shared credit | 2 | How much a shared achievement weakens the row. | Step 3, "shared-credit inflation"; the rubric gives no rule. |
| E. Different episodes counted | 1 | One scorer drew on an episode the other did not. | No specific wording. |
| F. Files do not show why | 1 | Same episodes and sources, and no note on the lower side. | Unknown. |

For six of the lower ratings no correction note exists (they were set at first pass), so their group rests
on the rationale's wording alone: three of the five in B (including two of Yukawa's), one each in C, E and
F. Section 3 already says "When in doubt, score the lower band"; it did not settle these.

| Person | A | B | C | D | E | F | Total |
|---|---|---|---|---|---|---|---|
| Gibran | 2 | | 1 | | 1 | | 4 |
| Kamal-ol-molk | | | | 1 | | | 1 |
| Hendrix | | 1 | | | | | 1 |
| Keita | 1 | | | | | | 1 |
| Yukawa | 1 | 3 | | | | | 4 |
| Nishi | 2 | | 1 | | | | 3 |
| Collins | 5 | 1 | | | | | 6 |
| Graham | 1 | | 1 | 1 | | 1 | 4 |

By trait, no single one stands out. Seven split twice (achievement drive, adaptability, ambiguity
tolerance, autonomy need, discipline, leadership drive, resourcefulness) and ten split once (analytical
rigor, conflict tolerance, deep focus, detail orientation, impact motivation, independent thinking,
proactive agency, risk tolerance, social assertiveness, systems abstraction).

| Person | Trait | Confidence, first / repeat | Episodes cited by both | Group |
|---|---|---|---|---|
| Gibran | deep focus | 0.50 / 0.45 | 3 of 3 | A |
| Gibran | adaptability | 0.50 / 0.45 | 2 of 3 | E |
| Gibran | achievement drive | 0.50 / 0.40 | 2 of 4 | A |
| Gibran | autonomy need | 0.50 / 0.40 | 2 of 4 | C |
| Kamal-ol-molk | proactive agency | 0.45 / 0.55 | 2 of 3 | D |
| Hendrix | ambiguity tolerance | 0.45 / 0.55 | 3 of 4 | B |
| Keita | resourcefulness | 0.45 / 0.50 | 3 of 3 | A |
| Yukawa | systems abstraction | 0.45 / 0.55 | 3 of 5 | B |
| Yukawa | risk tolerance | 0.35 / 0.50 | 2 of 2 | B |
| Yukawa | ambiguity tolerance | 0.30 / 0.50 | 2 of 4 | B |
| Yukawa | autonomy need | 0.45 / 0.66 | 3 of 4 | A |
| Nishi | social assertiveness | 0.38 / 0.50 | 2 of 6 | A |
| Nishi | leadership drive | 0.50 / 0.45 | 2 of 5 | A |
| Nishi | conflict tolerance | 0.40 / 0.50 | 3 of 5 | C |
| Collins | achievement drive | 0.52 / 0.48 | 3 of 4 | A |
| Collins | discipline | 0.50 / 0.45 | 2 of 5 | A |
| Collins | adaptability | 0.55 / 0.45 | 2 of 5 | A |
| Collins | leadership drive | 0.55 / 0.45 | 2 of 6 | B |
| Collins | analytical rigor | 0.40 / 0.50 | 2 of 5 | A |
| Collins | detail orientation | 0.38 / 0.50 | 2 of 4 | A |
| Graham | independent thinking | 0.55 / 0.45 | 2 of 10 | C |
| Graham | discipline | 0.45 / 0.50 | 3 of 3 | A |
| Graham | impact motivation | 0.50 / 0.40 | 3 of 3 | F |
| Graham | resourcefulness | 0.50 / 0.38 | 2 of 2 | D |

### 4.3 The two changed verdicts

* **Yukawa (not eligible, then eligible).** Coverage passed both times. The high-confidence count went from
  10 to 14 against a gate of 12, entirely from four splits, all higher in the repeat: systems abstraction,
  risk tolerance and ambiguity tolerance (B) and autonomy need (A).
* **Graham (eligible, then not).** Two gates failed in the repeat, and either alone would have done it.
  High-confidence rows went from 13 to 11: down on independent thinking (C), impact motivation (F) and
  resourcefulness (D), up on discipline (A). Coverage went from 0.655 to 0.599 against 0.6, which is not a
  confidence split: the repeat did not score analytical rigor, and removed persuasiveness in its lowering
  step ("rested on one self-reported recruitment episode"). Either row would have restored coverage.

### 4.4 A wording change to test (proposal only)

Groups A to D are cases where the instructions say a weakness matters but not what it does to the evidence
type. A candidate sentence for the lowering steps:

> When a row is flagged for one source family, mainly self-report, an indirect reading, counter-evidence or
> shared credit, decide the evidence type before the number: it stays `strong_inference` only if at least
> two episodes show the behaviour directly and they come from at least two independent source families, not
> all the person's own account. Otherwise it is `inference`, below 0.50.

How it could be tested, before any adoption:

1. Register the wording, measures and pass mark in advance.
2. Use **new** ledgers. These eight were used to write the sentence and cannot test it.
3. Score each ledger twice under the current wording and twice under the proposed one.
4. Compare the share of shared traits on opposite sides of 0.5 (here 15%) and agreement on evidence type.
   Do not choose the wording by how many people it makes eligible.
5. If agreement improves, run the simulation and sensitivity checks the project requires for a scoring
   change. The sentence would likely move some confidences down, and the 114 already eligible people were
   not scored with it.
