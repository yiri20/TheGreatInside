# Match-pool eligibility diagnostic at 1,011 people (2026-12-14)

Read-only. No score, confidence, evidence type, threshold, eligibility or matching code, candidate
file or roster was changed. Base: `main` at `139cbed` (PR #91, Roster74). Follows
[`recent-cohort-matching-architecture.md`](recent-cohort-matching-architecture.md) (at 262 people)
and section 9 of `1000-person-performance.md` (branch `docs/checkpoint-1000`, PR #92).

Gate figures come from the repo's own `evaluateMatchEligibility()` over `SEED_PEOPLE`, run by
temporary scripts that are not committed.

## 0. Answers in brief

1. **Gates**: Roster33-74 people are not near misses. The median person is 11 rows short of 18, 0.385
   short of 0.6 coverage and 7 short of 12 high-confidence rows.
2. **Falling rows**: confirmed as a drop between Roster30 and Roster33, **not** as a continuing fall.
   From Roster33 to Roster74 the per-roster median moves in blocks between 5 and 12.
3. **Cause**: mostly the research procedure, not how much is written about the people. Thin evidence
   is real for some subjects, but it does not explain the gap.
4. **Deeper research**: it reliably adds rows. It does not reliably produce eligibility, because
   confidence becomes the next limit. Yield under the current rules has never been measured.
5. **Product**: 897 of 1,011 profiles (89%) cannot be matched or compared. A larger pool would add
   little to match percentages and more to variety and representation.
6. **Recommendation**: change no threshold. Run one small, blind, pre-registered yield test under a
   single written research instruction before deciding whether to grow the pool.

## 1. State

Production 1,011, directory-visible 1,010, match-eligible 114 (computed and stored values agree).
Non-eligible people are all `published`. Gates (`eligibility_v2`): 18 rows, 0.6 weighted coverage,
12 rows at confidence >= 0.5, and those rows averaging >= 0.55. Because coverage cannot reach 0.6
with 18 or 19 rows, the working row floor is about 20.

## 2. Which gates fail, and by how much

### Roster33-74 (786 people, 0 eligible)

| Gate | People failing | Median shortfall among those failing |
|---|---|---|
| 18 scored rows | 785 | 11 rows |
| 0.6 coverage | 786 | 0.385 |
| 12 high-confidence rows | 746 | 7 rows |
| 0.55 high-confidence average | 362 | 0.025 |

385 fail the first three, 361 fail all four, 39 fail rows and coverage (one also the average), and 1
(Walt Disney, 18 rows, coverage 0.537) fails coverage alone. No Roster33+ person has 20 rows.

| Rows | 2-4 | 5-6 | 7-8 | 9-11 | 12-14 | 15-17 | 18 |
|---|---|---|---|---|---|---|---|
| People | 67 | 230 | 214 | 194 | 71 | 9 | 1 |

### Earlier non-eligible people (111)

These are much closer: median shortfall 0 rows, 0.058 coverage and 3 high-confidence rows. 17 fail
coverage only and 27 fail only the high-confidence count. Under a loose "near" test (17+ rows,
coverage >= 0.55, 10+ high-confidence rows, average >= 0.54) there are 21 people, **none from
Roster33 or later**.

## 3. The falling-rows observation across Roster33-74

| Rosters | Median rows per roster | Instruction in force (quoted from agent prompts) |
|---|---|---|
| 24-30 (before the range) | 15.5-20 | work planned around the 18-row floor (`roster12-13-coverage-postmortem.md`) |
| 33-37 | 5, 9, 6, 6.5, 6 | "do NOT target any row count"; "could be 3, could be 7"; on 09-18, "typical honest range is 4-12 rows" |
| 38-41 | 9, 7, 12, 10.5 | not traced |
| 42-50 | 7-10 | a brief of 10-04: "typical honest range is 6-14 rows" |
| 51-58 | 5-8 | cost cap ("about 50 tool calls per candidate"), self-calibration added |
| 59-66 | 5-6 | pre-modern subjects (seen for 59-63): "sparse rows (3-6), confidence <= 0.55", some "<= 0.45" |
| 67-74 | 8-10 | no row range in the brief; "you may ONLY lower"; source-concentration check |

The dates tie the wording to the rosters only approximately, and several changes overlap. This is a
pattern in time, not a controlled experiment.

## 4. Thin evidence or research procedure?

### 4.1 How documented the subject is barely matters

Wikipedia language editions per Wikidata item were used as an outside proxy for how much is written
about someone (989 of 1,011 people have a QID; public data fetched 2026-12-14).

| Wikipedia editions | Eligible: n, median rows | Roster33-74: n, median rows, max |
|---|---|---|
| under 25 | 1, 21 | 131, 8, 16 |
| 25-49 | 5, 20 | 190, 7, 15 |
| 50-79 | 18, 21 | 201, 7, 16 |
| 80-119 | 24, 22 | 171, 8, 17 |
| 120 or more | 45, 22 | 93, 7, 18 |

* Within Roster33-74 the rank correlation between editions and rows is **-0.05** (median within a
  single roster: -0.04).
* Roster number accounts for about 38% of the variance in rows; editions account for under 1%. (With
  42 rosters, a few percent would be expected by chance.)
* Roster59-66 subjects (median 50.5 editions) got 5 rows; Roster67-74 subjects (median 28, more
  obscure) got 9.
* 264 Roster33+ people have 80 or more editions. Their profiles are as sparse as everyone else's.

Limits: editions measure fame, not the supply of concrete behavioural incidents. Living people and
some fields are probably thin for real reasons. The table shows that fame-level documentation does
not predict row count here, not that every subject could reach 20 rows.

### 4.2 The same people gain rows when researched harder

| Earlier experiment | Rows | Became eligible |
|---|---|---|
| Session 13: deeper sources for 6 held people | mean 6.8 -> 12.8 (+88%), five of 6 rose | 0 of 6 |
| Roster32 deepening cycle | +25 rows | 0 of 7 published |
| Expansion-125 first scoring | 11 of 12 scored to exactly 18, one to 15 | 0 of 12 |
| Expansion-125 deepening of 11 "recoverable" people | small changes | 1 of 11 |
| Session 18: episode-ledger protocol, 5 well-documented people | 18-26 rows | 3 of 5 |
| Session 19: same protocol, 5 well-documented people | 24-29 rows | 5 of 5 |

The "exactly 18" result suggests row counts follow the target given, as they appear to follow the
ranges given in later briefs.

### 4.3 The 22-row median of the eligible pool is also shaped by procedure

81 of 114 eligible people have 20-22 rows, 40 have coverage below 0.63 and 21 have exactly 12
high-confidence rows. That bunching just above the floors fits research that was aimed at the gates.
It is not proof of padding: `match-pool-integrity-post-roster32.md` found the pool mixed, with the
candidate-pipeline majority checking out, and a threshold-driven confidence incident was repaired
earlier (rubric section 10). So "22 versus 8" compares two procedures, not only two levels of
evidence.

Source counts do not help here. Roster33-74 files list a median 8 sources against 3 for the
eligible pool, but recent lists include identity, orientation and portrait records, so the counts are
not comparable.

### 4.4 Confidence is the second limit

| Group | Median row confidence | Rows below 0.5 | Rows 0.65+ | People whose high-confidence average passes 0.55 |
|---|---|---|---|---|
| Eligible | 0.55 | 25% | 28% | 114 of 114 |
| Roster33-44 | 0.58 | 9% | 24% | 148 of 168 |
| Roster45-58 | 0.55 | 13% | 5% | 147 of 226 |
| Roster59-66 | 0.50 | 34% | 1% | 45 of 170 |
| Roster67-74 | 0.50 | 41% | 4% | 84 of 222 |

In Roster67-74 only about 60% of a typical profile's rows count as high-confidence, so reaching 12
would take about 20 rows, against a current median of 9. For pre-modern subjects, prompts that capped
confidence at 0.55, 0.50 or 0.45 made the 0.55 average unreachable or nearly so before any evidence was read.
`scoring-rubric-v1.md` section 8 puts the ancient/medieval ceiling at roughly 0.7, so those caps were
stricter than the written rubric. This document does not say which is right, and no stored value
should be changed to suit eligibility.

## 5. What deeper research on a small sample would yield

No new research or scoring was done for this document: the author had already read the gates and
every person's distance from them, so any scoring would not have been blind.

From section 4.2:

* **Rows**: expect a large gain, roughly 1.5 to 2 times for thin profiles.
* **Eligibility with a modest extra pass**: low, between 0 and 1 in 10 (0/6, 0/7, 1/11).
* **Eligibility with a full episode-ledger protocol on richly documented people**: 8 of 10 in
  Sessions 18-19.
* **Under today's rules**: unknown. Sessions 18-19 came before the source-concentration check and the
  lower-only calibration pass, both of which pull confidence down. Expect a lower yield than 8 of 10.
* **Cost**: the full protocol used 23-45 evidence episodes per person (8-11 substantive sources in Session 19),
  several times a normal candidate. No measured per-person cost exists.

## 6. What a larger pool would change for users

Match eligibility gates match results, category matches, "similar people", Compare and interest
pools (`rankMatches`, `rankSimilarPeople`, `selectors.ts`). Non-eligible profiles stay browsable,
searchable and shareable, and show a "not in matching" note instead of the Compare button. Browsing
growth therefore changes nothing about anyone's matches.

### 6.1 Simulated pool size

3,000 simulated quiz takers (`simulateQuizProfile`), ranked with the live `rankMatches`; smaller
pools are random subsets of the 114, averaged over 20 draws. A diagnostic only, not the canonical
10,000-profile protocol.

| Pool | Median top match | 10th percentile | Largest #1 share | Different #1 from the 114 pool | #1 minus #3 |
|---|---|---|---|---|---|
| 30 | 79.1 | 67.4 | 19.5% | 73.4% | 9.0 |
| 57 | 82.6 | 72.4 | 15.0% | 47.9% | 6.8 |
| 80 | 84.1 | 74.6 | 12.7% | 27.5% | 6.0 |
| 100 | 84.9 | 75.9 | 11.0% | 11.2% | 5.2 |
| 114 | 85.0 | 76.0 | 10.2% | 0% | 5.0 |

* Match strength is close to flat: the last 14 people add 0.1 to the median top match.
* Who wins still changes: the last 14 people changed the #1 for 11% of takers. New members would
  change more results, probably a smaller share each if their profiles sit near the coverage floor
  (an inference, not simulated).
* 14 of the 114 never ranked #1 in this run, and 13 people take half of all #1 results.
* The current pool is healthy. Nothing here says it must grow.

### 6.2 Variety and representation, where growth would matter

| Slice | Match pool (of 114) | Directory (of 1,010) |
|---|---|---|
| East Asia | 5 (4%) | 122 (12%) |
| West Asia | 2 (2%) | 27 (3%) |
| North America + Western and Southern Europe | 77 (68%) | 607 (60%) |
| Building and discovery category | 15 (13%) | 306 (30%) |
| Contemporary era | 10 (9%) | 148 (15%) |

Categories overlap. The building-and-discovery interest pool is the thinnest.

### 6.3 Cost of growing the pool

Dispersion weights, calibration anchors and archetype centroids are all computed from eligible
people, so promoting people means recalibration, simulation and sensitivity runs, and version checks
for saved results. Browsing-only growth avoids this.

## 7. Options

| Option | What it is | For | Against |
|---|---|---|---|
| A. Keep as is | Expand the Directory; pool stays 114 | No cost or matching risk; pool healthy | 89% of profiles cannot be compared, and the share rises |
| B. One written research instruction | One standing rule for rows and confidence: no row range, no cap stricter than the rubric unless stated and justified; forward-only | Cheap; makes cohorts comparable | Creates no eligible people by itself |
| C. Blind yield test | 6-8 people, pre-registered, under B | Gives the missing number before money is spent | Several candidates' worth of effort |
| D. Deepening programme | Grow the pool in chosen weak areas | Better representation | Unknown yield; recalibration; risk of research aimed at gates |
| E. Change thresholds | Admit thinner profiles | Larger pool at once | No evidence supports it; reopens the sparse-profile domination risk |

### Recommendation

**Keep A for now, and do C (using B as its instruction) before deciding on D. Do not do E.**

Suggested test design:

* Choose 6-8 non-eligible Roster33+ people by documentation level and representation need, **not** by
  closeness to a gate. Fix the list before any research.
* One agent builds a trait-blind episode ledger; a separate scorer, told nothing about eligibility or
  this test, applies the current rubric including the lower-only pass.
* Run `evaluateMatchEligibility` once. No rescue and no second round.
* Record rows, high-confidence share and average, coverage and effort.
* Agree the reading in advance, for example: half or more eligible means a deepening programme is
  worth planning; rows rise but confidence blocks means the question is how confidence is calibrated;
  little gain means keep A.

Any later proposal to change eligibility or matching would need simulation and sensitivity evidence
first. This document provides none for such a change.

## 8. What this does not establish

* No individual score was re-verified, and no private condition was considered or inferred.
* The cause analysis is observational; instruction changes, cost caps, portrait-first selection and
  cohort mix overlap in time.
* Instruction wording was recovered from local agent prompts and briefs. Not every roster's brief
  survives, and the Roster38-41 instructions were not traced.
* Historical deepening results come from earlier rules and much smaller rosters.
