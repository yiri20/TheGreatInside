# 1,000-person milestone and scale checkpoint

Measured 2026-12-14 on `139cbed1ad3b2d03a781307c62b006c75758f797`
(`CHECKPOINT1000_BASE_SHA`: the Roster74 merge, PR #91; parents
`541a7c0` and `2b9fd71`). Production **1011**, directory-visible **1010**,
match-eligible **114**.

This is a measurement and assessment checkpoint. No application code, score,
confidence, eligibility rule, matching logic or research standard was changed.

## Verdict

**EXPANSION_GREEN holds for technical scale**, with two qualifications that the
earlier checkpoints did not need:

1. Rendering all cards at once now produces long tasks of **about 0.5 to 1 s
   on a 4x CPU-throttled 375 px profile** (English 0.5 to 0.8 s, Korean 0.8 to
   1.1 s, with one 1.6 s outlier). That is over the 750 checkpoint's own
   re-check line (about 100 to 150 ms). The 762 build does the same
   (0.3 to 0.9 s in this session, one 1.3 s outlier; it had not been measured
   throttled before), so it is a newly measured limit, not a new
   regression. It should be fixed in a bounded task, not by stopping the roster.
2. **Technical readiness says nothing about product value.** Matching and Compare
   still draw from the same 114 people; Roster33 to Roster74 added 786 people
   and 0 of them are eligible (section 9).

## 0. How to read the numbers

- **Comparable**: measured in this session on the same machine, control against
  current. The ratio is the evidence.
- **Hardware/version affected**: absolute times set against earlier documents.
  The machine ran **on battery** this time (charge 76% when sampled), the OS
  build changed, and the Directory harness changed (headless Chromium instead of
  the desktop app's browser pane). Treat absolute comparisons as soft.
- **Estimate**: labelled as such.

## 1. Environment and method

| Item | Value | 750 checkpoint |
|---|---|---|
| OS | Windows 11 Home 10.0.26300 | 10.0.26200 |
| CPU | Intel Core Ultra 7 155H (16 cores, 22 logical) | same |
| RAM | 31.6 GB, about 7 GB free | about 8.4 GB free |
| Power | **battery** | not recorded |
| Node / pnpm | v24.18.1 / 10.34.5 | same |
| Next / React / TypeScript | 16.3.0 (`--webpack`) / 19.2.8 / 5.9.3 | same |
| Vitest / Playwright / Chromium | 2.1.9 / 1.62.1 / 151.0.7922.34 | pane browser |

- **Current**: `139cbed` in a clean worktree with its own install.
- **Control**: `0f5e5a239ca0fb96bea34c9c4de81ada1975af07` (the 750 checkpoint's
  own base, 762 production), separate worktree and install.

Commands (run inside each worktree; control and current alternated):

```text
corepack pnpm@10 install --frozen-lockfile
rm -rf .next && corepack pnpm@10 exec next build --webpack      # 3 each, after 1 unrecorded warm-up
rm -f *.tsbuildinfo && corepack pnpm@10 exec tsc --noEmit       # 3 each
corepack pnpm@10 exec tsx src/dev/roster1000/validateCandidates.ts     # 3 each
corepack pnpm@10 exec vitest run                                # 3 each
corepack pnpm@10 exec tsx src/dev/roster1000/checkScoringLockIntegrity.ts  # 2 each
corepack pnpm@10 exec next start -p 3101   (control) / -p 3102 (current)
```

The benchmark scripts and the raw results (`results-2026-12-14.json`: every timed
run, matching figures, both Directory rounds) are kept in
`docs/checkpoints/benchmarks/`. Copy a script to the repository root to run it.

## 2. PR #91 and production verification

Final review narrowed one note (Huidobro's age: accounts differ) and added an
independent corroboration for another (Haji Agus Salim), then merged with the
exact reviewed head (`2b9fd71`), no squash or rebase. After the production
deployment reported success:

- 58 profile pages (29 new people, both locales): 0 problems; 29 of 29
  portraits served; the held person's route (Margaret E. Knight) returns 404 in
  both locales.
- Directory shows "1010 people" and "1010명"; sitemap has 2,032 URLs of which
  2,022 are profile URLs (2 x 1011).

## 3. Catalog integrity

Seed 1011, generated index 1011 and deep-equal to a fresh build from the seed,
directory-visible 1010 (hidden: `zheng-he`), eligible 114 (the
`isMatchEligible` flag and `evaluateMatchEligibility()` agree). Candidate files
1207, equal to the manifest. **No duplicate** id, slug, Wikidata id, normalized
name or candidate Wikidata id. No held candidate is in production. 22 production
people have no candidate file (legacy, scoring-locked); 10 people are absent
from the lineage map (the original hand-written seed).

Candidate files by status: 1028 `evidence_approved`, 93 `qa_passed`, 85 `held`,
1 `portrait_pending`. 136 researched people with a portrait hold are not shipped.

| Distribution (production) | Counts |
|---|---|
| Region | western Europe 303, North America 248, East Asia 123, South Asia 68 (includes Southeast Asia), central Europe 66, southern Europe 56, Latin America 54, sub-Saharan Africa 40, west Asia 27, north Africa 18, central Asia 8 |
| Era | 20th century 406, 19th 305, contemporary 148, early modern 111, medieval 31, ancient 10 |
| Directory categories (**overlapping**; per person 1: 692, 2: 283, 3: 36) | science 421, arts 388, building 307, leadership 250 |
| Sex or gender, from Wikidata P21 only | male 758, female 236 (23.7% of 994 with an id); 17 without an id, not inferred |
| Eligible by category | science 50, arts 43, leadership 42, building 15 |
| Eligible by region | North America 34, western Europe 33, southern Europe 10, Latin America 7, central Europe 7, sub-Saharan Africa 6, South Asia 6, East Asia 5, north Africa 3, west Asia 2, central Asia 1 |

No Oceania region code appears in production. Thin disciplines: theater 3,
jazz 2, economics 2, psychology 2, and thirteen fields with one person each. 6
production people have no portrait; 111 are living.

## 4. Build and tooling

Median (range), seconds.

| Metric | Control 762 | Current 1011 | Ratio | 750 doc (762, hardware affected) |
|---|---|---|---|---|
| Clean build, wall clock | 69.1 (62.8 to 79.6) | 73.4 (68.6 to 76.8) | 1.06 | 76.0 |
| Compile step | 14.6 (13.9 to 18.2) | 16.9 (16.4 to 17.0) | 1.16 | about 20 |
| Static generation | 16.1 (12.9 to 18.2), 1548 pages | 17.9 (17.2 to 24.0), 2046 pages | 1.11 | 11.05 |
| `tsc --noEmit` | 12.9 (12.8 to 13.6) | 11.2 (10.8 to 12.5) | **0.87** | 20.5 |
| Candidate validation | 1.6 | 1.8 | 1.13 | 1.4 |
| Vitest, full | 28.8 (95 files, 7,873 tests) | 34.5 (108 files, 11,555 tests) | 1.20 | 21.6 |
| Scoring lock | 55.0 (937 files) | 72.3 (1207 files) | 1.31 | 45.6 |

All runs succeeded, 0 scoring-lock flags, 0 validation errors or warnings.
Build and static generation are sublinear against 1.33x the people. The
scoring lock is linear in candidate files (about 60 ms per file today).

| Output | Control | Current |
|---|---|---|
| `.next` total (of which cache) | 913 MB (626) | 1,165 MB (780) |
| `.next` without cache | 287 MB | 385 MB |
| HTML files | 1,539 | 2,037 |
| Portraits | 759 files, 201.6 MiB; median 229 KB, p95 661 KB | 1,008 files, 242.3 MiB; median 209 KB, p95 578 KB; 8 over 1 MiB, max 3.42 MB; 0 duplicate files |
| `peopleIndex.generated.ts` | 0.90 MB | 1.19 MB |
| Editorial strings (server only) | 3.90 MB | 5.55 MB |
| `src` total | 19.1 MB (371 files) | 25.3 MB (411 files) |
| Candidate JSON | 17.0 MB (938) | 22.5 MB (1,208) |

### TypeScript index chunking (TS2590)

Tested by editing the generated file temporarily and restoring it.

| Case | `tsc` result | Types | Memory | Check time |
|---|---|---|---|---|
| Control, 762 in one literal | passes | 190,128 | 733 MB | 9.2 s |
| 1011 in one literal | **fails, TS2590** | 238,432 | 782 MB | 8.0 s |
| 1011 in typed chunks of 250 (shipped) | passes | 239,978 | 821 MB | 7.5 s |
| Synthetic 3,033 entries in 15 chunks | passes | 242,050 | 902 MB | 15.8 s |

The chunks solve the actual compiler limit (a union too complex to represent in
one literal), regenerate deterministically, keep order and content equal to
`buildPeopleIndex(SEED_PEOPLE)`, and add no client payload (the bundle holds one
flat array of the same entries). Three times today's size still type-checks with
no redesign; check time grows with entry count.

## 5. Client and server boundaries

Local production builds. "gz" is the server's gzip.

| Payload | Control 762 | Current 1011 | Note |
|---|---|---|---|
| Directory index chunk | 747,006 / 105,919 gz | 987,159 / 143,066 gz | same method as 750 |
| Directory page chunk | 7,036 | 7,066 | flat |
| `main-app` (holds both UI string tables) | 265,569 | 279,729 | grows with field and occupation labels |
| Directory HTML, EN | 445,113 / 37,235 gz | 582,332 / 47,213 gz | linear |
| Directory HTML, KO | 445,697 / 43,092 gz | 583,296 / 54,939 gz | linear |
| Profile (Leonardo), EN | 68,909 / 10,175 gz | 68,909 / 10,169 gz | independent of N |
| Quiz HTML | 14,520 / 3,334 gz | 14,520 / 3,330 gz | independent of N |
| Results HTML with a token | 172,504 / 17,404 gz | 172,504 / 17,400 gz | depends on eligible set |
| Compare, no token | 15,811 / 4,314 gz | 15,811 / 4,311 gz | |
| **Compare with a valid `?r=` token** | **1,126,512 / 104,784 gz** | **1,126,512 / 104,781 gz** | see below |
| JS downloaded, Directory route | 1,868,580 / 440,039 gz | 2,123,360 / 482,814 gz | |
| JS downloaded, Quiz route | 1,863,565 / 439,000 gz | 2,117,878 / 481,529 gz | includes the whole index |
| JS downloaded, profile route | 1,116,012 / 332,831 gz | 1,130,172 / 338,220 gz | no index |

Verified: no candidate research records, evidence or rationales in any client
chunk or in the index; no long-form editorial prose in client chunks; all 1,005
Directory portraits are `loading="lazy"`; the profile page does not load the
index.

**One boundary defect, pre-existing since the first Compare implementation.**
`app/[locale]/compare/[slug]/page.tsx` passes all eligible people to the client
`TargetSwitcher` as **full `Person` objects**. A Compare page opened with a
result token therefore carries 114 people's sources (3,739 `sourceIds`),
attributes and editorial keys: 1.13 MB of HTML (production: 1,128,142 bytes,
104,810 brotli). This is published data, not private research records, so it is
a payload defect rather than a disclosure problem. It scales with the eligible
count, not with the roster. The switcher needs only a few index fields.

The quiz loads the whole index (143 KB gzip, 1,011 people) to use 114. That
overhead is about 127 KB gzip, on one route, asynchronous.

## 6. Directory performance

Script: `benchmarks/directory.mjs`. Headless Chromium 151, fresh context per
profile, 1 warm-up plus 5 measured repetitions per action, medians. "Commit" is
input event to DOM mutation (the 750 method); "paint" adds two animation frames.

### Load (current, warm median)

| Profile | Usable (hydrated) EN / KO | First visit EN / KO | Control usable EN / KO | DOM nodes |
|---|---|---|---|---|
| Desktop 1280x900 | 188 / 190 ms | 464 / 752 ms | 148 / 179 ms | 8,552 (control 6,520) |
| Mobile 375x812 | 151 / 166 ms | 361 / 603 ms | 119 / 143 ms | 8,552 |
| Mobile, CPU 4x, run 1 | 1,107 / 2,220 ms | 2,153 / 5,719 ms | 686 / 837 ms | 8,552 |
| Mobile, CPU 4x, run 2 (order reversed) | 1,065 / 1,701 ms | 4,118 / 4,547 ms | 731 / 2,334 ms | 8,552 |

No horizontal overflow at any profile; layout shift 0.02 or less for the current
build; JS heap about 31 to 33 MB. **Throttled numbers vary up to 2x between runs
on this machine**, so read them as orders of magnitude.

Network and load work, current (control): desktop EN 63 requests (62), 45 of
them images; mobile 38 (39), 20 images; script bytes 447 KB (404). Long tasks
during load at 4x: EN 411 ms total, longest 252 ms; KO 1,115 ms total, longest
958 ms (run 1); control 141 and 159 ms total.

### Interactions, current 1011, commit ms (control 762 in brackets)

| Action | Desktop EN | Mobile EN | Mobile CPU 4x EN | Mobile CPU 4x KO | CPU 4x paint / long task EN |
|---|---|---|---|---|---|
| Common partial search (564 results) | 19 (17) | 20 (12) | 90 (72) | 112 (56) | 161 / 161 |
| Clear to all | 25 (21) | 25 (24) | 156 (99) | 266 (169) | 486 / 461 |
| Rare exact name | 18 (14) | 19 (14) | 93 (59) | 97 (43) | 105 / 94 |
| No result | 14 (13) | 16 (11) | 79 (47) | 144 (45) | 88 / 80 |
| No result back to all | 44 (26) | 36 (28) | 285 (172) | 780 (185) | 796 / 784 |
| Sort change | 27 (23) | 29 (24) | 177 (105) | 199 (137) | 628 / 610 |
| Profession filter on / off | 18 / 43 | 14 / 34 | 97 / 293 | 96 / 336 | off: 718 / 709 |
| Trait filter on / off | 19 / 34 | 13 / 35 | 77 / 286 | 97 / 347 | off: 698 / 691 |
| Combined filters | 2 to 16 | 2 to 13 | 9 to 85 | 13 to 95 | 27 to 124 / 0 to 85 |
| Reset all | 34 (32) | 37 (28) | 246 (167) | 357 (174) | 726 / 715 |

The second throttled run reproduced clear-to-all (166 / 270 ms) and no-result
back to all (267 / 318 ms); the 780 ms Korean figure in run 1 did not repeat.
Control at the same throttle in run 2: 172 / 300 and 251 / 287 ms, so **the
gap between 762 and 1011 is within run-to-run noise when throttled**; the cost
is the whole-list render itself, which was already there at 762. Korean full
redraws are the slowest (long tasks 0.8 to 1.1 s, one 1.6 s).

Search behaviour: spaced, unspaced, decomposed-Hangul and English-alias queries
all return results on the current build in every profile.

Scrolling loads all 1,005 images progressively (190 loaded at the top on
desktop, 74 on mobile); step p95 about 45 to 102 ms in the scripted scroll, with
2 to 4 long tasks.

### Against the projection

The 750 projection (about 60 ms median, 108 ms worst clear-to-all) came from the
pane browser. This harness measured the same 762 build at 21 ms where that one
measured 45 ms, so absolute values are not comparable. Same-session ratios on
desktop are 1.2x (clear) to 1.7x (no-result back to all) for 1.33x the cards:
linear to somewhat above linear, as predicted.

## 7. The four-digit count

"1010 people" and "1010명" render in one line without overflow at 375 px; the
filtered forms keep the listable total as denominator ("69 of 1010 people").
Neither locale uses a thousands separator, which is normal for a four-digit
count in both; adding one would be a presentation choice only.

The count is **not announced to screen readers**: it is plain text with no
`aria-live` or `role="status"`. Pre-existing.

## 8. Matching, similar people and Compare

`benchmarks/matching.ts`, medians, ms.

| Metric | Control 762 | Current 1011 |
|---|---|---|
| `rankMatches` | 2.89 | 2.85 |
| `buildResultSet` | 8.0 | 6.9 |
| Similar plus opposite, one anchor | 7.2 | 6.8 |
| All profiles, one locale (3 runs) | 5,348 to 5,721 | 7,255 to 7,663 |
| Per profile | 7.0 to 7.5 | 7.2 to 7.6 |

- **Independent of total N**: with E fixed at 114, similar plus opposite stays
  6.8 to 8.5 ms from 250 to a synthetic 2,000 people.
- **Proportional to E**: 20 eligible 1.3 ms, 114 about 6 to 9 ms, 227 about 15
  to 18 ms, 342 about 24 to 26 ms.
- **Results are stable**: 300 simulated users give identical closest, top ten,
  opposite and unexpected picks on both builds (0 differences), and all 114
  eligible anchors give identical similar and opposite people (0 differences).

In a browser (375 px): Compare with a token loads in 118 ms unthrottled and
323 ms at 4x; the target switcher answers in 1.5 ms and 7 ms; switching target
takes 153 ms and 430 ms; quiz and results load in under 300 ms at 4x.

## 9. Matching population

Eligible has been 114 since the 251-person checkpoint. Roster33 to Roster74
shipped **786** people, **0** eligible, so the eligible share fell from about 44%
at 262 to 11% at 1011.

This is not a malfunction. It follows from the recorded decision to separate
publication from match eligibility. The mechanical reason is depth: the median
eligible person has **22** scored trait rows, the median non-eligible person has
**8** (65 non-eligible people reach 18 rows and fail another gate).

So **recent expansion improves browsing, search and profiles, and does not
change what anyone is matched with**. The last architecture diagnostic
(`recent-cohort-matching-architecture.md`, at 262, 37 recent people) concluded
"continue as is" and flagged the falling row count as worth a small prospective
test, which was not run. With 786 people instead of 37, **a fresh read-only
diagnostic is warranted**. No threshold or score change is recommended.

## 10. Vercel

**Current usage is unverified**: the dashboard requires a sign-in that was not
available, so no meter was read. No setting, plan or deployment was touched.

- Retention settings, as approved by the owner on 2026-11-30 (not re-read):
  pre-production 1 day, production 1 week, cancelled or errored 30 days.
- Last audit (2026-11-29, before the retention change): Deployment Storage 4.15
  of 10 GB, ISR reads 508K of 1M, fast origin transfer 4 of 10 GB, active CPU
  1h22m of 4h; 0.56 GB per deployment at 867 profiles.
- **Estimate** for 1011, using that audit's composition method on the local
  build: **about 0.61 GB per deployment** (HTML 137.5, segment RSC 130.2, RSC
  65.6, portraits 242.3, static 5.6 MiB; functions not included). The audit
  projected about 0.62 GB.
- GitHub records 3 deployments in the last 7 days and 27 in the last 30.

On those figures, storage under the shorter retention should be well inside 10
GB at a normal pace. That is an inference, not a reading. ISR reads and origin
transfer were the meters nearest their limits and depend on traffic, which was
not measured. **Owner check**: read Usage once.

## 11. Editorial, sources and portrait rights

- Raw trait-id debt: **189 people, 480 locale texts**, unchanged; no new leaks.
- Editorial-lock, taxonomy and wiring-tool tests pass (section 13).
- Portraits: 1,005 of 1,011 have one, all local files, all with a licence and an
  attribution. Licence statements: 601 public domain, 114 CC BY, 113 CC0, 100
  CC BY-SA, 66 holder "no known restrictions", 11 other. 55 have neither a
  source-page nor a licence link (older entries).

Risk register. None of these is a legal determination.

| Item | Class | Evidence | Next step (owner's call) |
|---|---|---|---|
| Portraits taken from BnF Gallica (19 by a text match on the records) | **Material unresolved rights question if the site is ever commercial** | Gallica's terms, as recorded on Milliat and Mills, make commercial reuse subject to a licence and fee; only 5 of the 19 records mention a commercial condition. No advertising or payment code is on `main` | Decide before any monetization; audit all 19 then |
| Internet Archive sourced or hosted material (110 records mention it) | Attribution and provenance weakness | A text match, not a finding about each image; a scan's host is not a rights basis, and Roster71's 13 were recorded as open | Bounded re-check of the Roster71 13 first |
| Carter G. Woodson, Alston drawing | Material unresolved question (low) | Federal-work basis is inferred, as the record itself says | Keep the disclosure, or replace |
| Kuroda Seiki portrait | **Attribution and provenance weakness** | The image is on the NDL portrait site, whose terms say all its images are public domain and reusable commercially with a source credit. The record's extra claim that the NDL book item is marked "out of copyright" rests on the code `ooc`, which may instead mean out of commerce (not confirmed) | Reword that one sentence in a small fix |
| Margaret E. Knight | Held, not published | Only a scan whose host claims the content | None |
| David Unaipon | Held, not published | Indigenous cultural permission; no request sent | Owner |
| 136 researched people held for portraits | Missing evidence or inaccessible source | Candidate flags | Backlog recovery lane |
| Legacy portraits over 1 MiB (8) | Low-priority image quality | Max 3.42 MB | Recompress |

No published asset was found to be materially unsafe for the current
non-commercial site. No correspondence was sent.

## 12. Accessibility and mobile

Automated DOM checks in headless Chromium on six pages (Directory EN and KO, a
long-named profile, quiz, results, Compare) at 320 and 1280 px, light and dark,
plus a keyboard walk. This is a spot check, **not a WCAG conformance claim**; no
screen reader and no dedicated audit library was used. Nothing found is a
regression from this milestone; all of it is older behaviour.

Passed: one `h1` and no skipped heading levels; one `main`; correct `lang`; no
unnamed control or link; no duplicate ids; every image has an `alt` (empty on
portraits, which sit beside the name); no horizontal overflow at 320 px; visible
focus on all 16 Tab stops walked (header, search, selects, filter summaries,
cards).

| Finding | Severity | Detail |
|---|---|---|
| Unstyled links in dark mode | **Real defect** | Source, licence and Wikipedia links on profiles keep the browser's default blue: contrast 1.9 to 2.0 to 1 |
| Result count not announced | Moderate | No live region on the Directory |
| 1,085 focusable elements, no skip link on the Directory | Moderate | 1,010 card links to tab through to reach the footer; filters come first, so they are not blocked |
| Muted text in light mode | Minor | 4.23 and 4.48 to 1 (a few at 3.88) against the 4.5 guideline |
| Truncated card subtitle at 320 px | Minor | 838 English cards cut the occupation line with an ellipsis (5 in Korean); the full text is on the profile |

Search and filter controls have accessible names; quiz and Compare were usable
in the browser suite and in the timing runs.

## 13. Regression

| Check | Result |
|---|---|
| `tsc --noEmit` | clean |
| Candidate validation | 0 errors, 0 warnings |
| Full Vitest (includes roster-state, raw-id ratchet, taxonomy, wiring-tool and editorial-lock tests) | 11,555 of 11,555 (108 files) |
| Scoring lock | 1,207 files, 0 flagged; legacy 22, 0 flagged |
| Full Playwright suite (23 files, Chromium only) | **1,075 of 1,076 on the full run** |

The one failure was `interestAreaMatching.spec.ts:117` (quiz draft keeps its
scope after a refresh): a 30 s timeout with 11 parallel workers. Its failure
snapshot already shows the expected scoped Results page, and the test passed
**10 of 10** when run alone on one worker (about 14 s each). It is recorded as a
load-sensitive test; no assertion or timeout was changed.

## 14. Scorecard: the ~1000 projections against 1011

Projections are quoted from the 750 checkpoint (section 17) and, where it differs
usefully, the 500 checkpoint. Neither document was edited. 750 projected for
1000; 1011 is 1% above it.

| Metric | 750 projection (500's) | Actual at 1011 | Verdict and reason |
|---|---|---|---|
| Static pages | 2,024 (2,024) | 2,046 = 2N+24 | Exact formula |
| Portrait storage | about 255 to 265 MiB (about 300) | 242.3 MiB | Good; recent portraits are smaller than assumed |
| Index chunk raw / gz | about 940 / 135 KB (977 / 136) | 987 / 143 KB | Under by 5 to 6%: more aliases, fields and tags per person, and 1% more people |
| Directory HTML raw / gz | about 573 / 47 KB (574) | 582 / 47 KB | Good |
| Clean build | about 90 s, 80 to 100 (98) | 73.4 s | Over-predicted; same-session ratio is only 1.06 |
| Static generation | about 14 s (16.1) | 17.9 s | Under by 28% in absolute terms; the ratio 1.11 is below linear, so this is the machine (the 762 control also ran at 16.1 against 11.05 before) |
| Type check | none made | 11.2 s | Faster than 762 in-session |
| Scoring lock | about 60 s at 1,230 files (40) | 72.3 s at 1,207 files | Under by 20%; control also ran 1.2x slower than in the 750 session |
| Quiz `buildResultSet` | about 8 ms (about 8) | 6.9 ms | Good |
| Similar aggregate, one locale | about 3.5 s (500: 8 s two locales) | 7.4 s | Under by about 2x in absolute terms. Per-profile cost is 7 ms here against 3.45 ms then, **on the control too**, so it is this session's machine and harness, not growth |
| Directory clear-to-all | about 60 ms median, 108 worst | 25 / 44 ms (desktop) | Not comparable (different harness); ratio matches the linear shape |
| Local `.next` | about 1.1 GB | 1.17 GB | Good |
| Deployment storage per deployment | about 0.62 GB (audit) | about 0.61 GB estimate | Good, unverified on Vercel |

## 15. Maintenance and optimization reassessment

| Item | Class | Benefit | Cost and risk |
|---|---|---|---|
| Directory rendering (virtualize, paginate, or cheaper re-render) | **Useful bounded follow-up, first in line** | Removes 0.5 to 1 s long tasks on slow phones | Medium: must keep search, scroll, keyboard order and in-page find. Try `content-visibility: auto` first and measure; it is small and reversible |
| Compare `TargetSwitcher`: pass index entries, not full `Person` | **Useful bounded follow-up** | Cuts about 1.1 MB HTML (about 100 KB gz) per tokened Compare view | Small and low risk |
| Announce the result count; small a11y fixes | **Useful bounded follow-up** | Screen-reader users learn the result of a search | Small |
| Eligible-only quiz index | Watch-only | About 127 KB gz on the quiz route | A second generated artifact to keep in step |
| Scoring-lock git-object batching | Watch-only | Saves about 60 s per run | Gate code; revisit past about 2 minutes (about 2,000 files) |
| Large legacy portraits | Watch-only (optional) | About 15 MB | Image replacement needs care |
| Generated-index chunking | Done; no further work | | Tested to 3x |
| More roster wiring automation | Not justified | | No repeated failure recorded since the maintenance task |
| Automatic Complexities insertion | **Not justified** | | These notes need human-level judgment about sources |
| More precise hold types | Useful bounded follow-up (low) | Makes the backlog queryable | Schema touch |
| Deployment Storage optimization | Watch-only | | Read Usage first |

## 16. Classification and direction

**EXPANSION_GREEN** (technical): build, type check, payload and matching costs
are linear or flatter; the one limit found (throttled whole-list rendering) has a
bounded fix and predates this milestone. It should be fixed **before the roster
grows much further**, because it is linear in cards.

Recommended next lanes, in order:

1. **Bounded performance and accessibility maintenance** (Directory rendering,
   Compare payload, dark-mode link contrast, count announcement).
2. **Read-only evidence-depth and matching-pool diagnostic.** This is the open
   product question; more 8-row profiles do not change any match.
3. **Portrait-rights remediation** before any monetization.
4. Further expansion after 1 and 2, if the owner still wants breadth.

Roster75 was not started.

## 17. Limitations

- One machine, on battery; throttled results vary up to 2x.
- Headless Chromium with CPU throttling is not a real phone; no network
  throttling.
- Vercel usage not read.
- Rights entries come from the records' own text plus one bounded check (NDL);
  no new holder research across the roster.
- Gender counts are Wikidata's statements, not this project's.
