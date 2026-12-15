# Match explorer ("Explore Your Matches") — 2026-12-14

Branch `feat/match-explorer`, from `main` at `139cbed` (production 1011, visible 1010,
match-eligible 114). No candidate, score, eligibility, calibration or count change.

## Feature

A section on Results (`#explore`) replacing "More People Worth Meeting" (5 cards).

- The whole match-eligible ranking (114), best first, with its overall rank.
- Area: All matches or one of the four profession categories. Categories overlap: 33 of the
  114 are in more than one; all 114 are in at least one (science 50, arts 43, society 42,
  building 15).
- Name search, era filter, region filter, filtered/total count (a `role="status"` region),
  clear button.
- 6 cards first, 12 more per "Show more".
- Starts from the page's interest scope. The filters are local state: no reload, and the
  `r` token and `scope` in the URL are untouched.
- Each card links to the profile and to Compare with the exact result token.

Era and region options list only values someone in the ranking has.

## Matching invariants

The section reads `results.ranked` and calls no matching or calibration code
(`src/core/matching/matchExplorer.ts` has type-only imports from the engine). Order and
`overallMatch` pass through unchanged. The closest match, interest spotlight, facet matches,
unexpected and opposite sections, share URL and saved-result format are unchanged. People who
are not match-eligible are not in the input, so they get no score; the section says so and
links to the Directory.

Area membership is the same `fieldIds` test as `selectInterestMatch`. It is unrelated to the
personality-facet matches.

Name search reuses `searchPeople` (English, on-screen Korean name, aliases, separators,
NFC). The explorer hands it empty tag, occupation and field lists, so it searches names only,
unlike the Directory.

## Data boundary

Per ranked person the browser receives only: slug, canonical name, aliases, match percentage,
category ids, era, region code, first occupation id, birth and death year, living flag,
portrait URL. A unit test fails if a field is added. No attributes, raw similarity,
confidence, sources or editorial text.

The private saved-result route (`/account/results/[id]`) is untouched: it renders the stored
snapshot, which holds no full ranking, and recomputing one would break its historical
fidelity rule. Its own "More People Worth Meeting" list stays.

## Payload

Results page, fixed synthetic token.

| | main | branch |
|---|---|---|
| HTML, en-US | 167,999 B | 209,341 B |
| HTML gzip, en-US | 16.1 KB | 23.7 KB (+7.6 KB) |
| HTML gzip, ko-KR | 17.9 KB | 25.8 KB (+7.9 KB) |
| JS transferred (gzip) | 296.8 KB | 300.8 KB (+4.0 KB) |
| DOM elements | 933 | 1,027 |

## Performance

`docs/checkpoints/benchmarks/results-explorer.mjs`, 375px viewport, medians of 5; data in
`results-explorer-2026-12-14.json`. Two back-to-back rounds on a machine that was also running
other programs, so absolute times are high; compare the two columns, not to other documents.

| en-US / ko-KR | main | branch |
|---|---|---|
| Load, no throttle (ms) | 388–422 / 599–635 | 406–438 / 620–822 |
| Load, 4x CPU (ms) | 3,498–3,992 / 5,171–5,298 | 3,575–3,692 / 6,075–6,113 |
| Longest task, 4x CPU (ms) | 821–1,185 / 904–1,168 | 925–1,004 / 857–1,121 |

Interactions on the branch, event to next frame:

| | no throttle | 4x CPU |
|---|---|---|
| Search keystroke, clear | 3–10 ms | 45–170 ms |
| Change area | 4–12 ms | 90–167 ms |
| Show more | 5–17 ms | 98–284 ms |

An earlier run of the same day on a quiet machine (with 12 first cards) had 4x interactions of
16–63 ms and 4x load within 75 ms of main in both languages.

### Integration review: the slowdown, remeasured

30 alternating rounds, production builds of main `139cbed`, PR #94 alone and both PRs
together, 375px, EN and KO, no throttle and 4x CPU. Differences are medians of same-round
pairs, both PRs against PR #94 alone:

| | hydrated | load |
|---|---|---|
| EN, no throttle | +28 ms | +15 ms |
| EN, 4x | +90 ms | +35 ms |
| KO, no throttle | +26 ms | +10 ms (interval includes 0) |
| KO, 4x | +152 ms | +84 ms |

- The cost is real and small. The 0.8–0.9 s seen earlier did not reproduce and is treated
  as machine load.
- It comes from the added content (about 90 elements, 8 KB of compressed HTML, 4 KB of
  script): mostly layout, plus hydration.
- `content-visibility: auto` on the section was tried and not adopted. It saved about
  0.12 s of KO 4x load and then cost about 0.15 s on the first scroll to the section
  (23 ms to 169 ms), so it moves the work rather than removing it.
- PR #94 alone against main showed no measurable difference on Results.

## Validation

- Typecheck clean; Vitest 11,566 of 11,566; clean build, 2,046 static pages.
- New: `matchExplorer.test.ts` (11 unit tests) and `e2e/matchExplorer.spec.ts` (population,
  order, percentages, filters, empty and reset, EN and Korean/NFD search, scope start, Compare
  token, keyboard, 375/768/1280px).
- Changed: `results.visual.spec.ts` expects 6 cards where it expected 5.
- Full Playwright: 1,088 of 1,088 with 4 workers. With the default 11 workers, three quiz-completion
  tests in `interestAreaMatching.spec.ts` time out; the same three time out on unchanged main,
  and all 18 in that file pass alone. No assertion or timeout was changed.
- Integration review: PR #94 (`0fb64ff`) merged locally with this code, including the focus
  fix for "Clear filters": no conflicts, typecheck clean, Vitest 11,568 of 11,568, build,
  Playwright 1,094 of 1,094 (4 workers).

## Limitations

- Filters are not kept in the URL; leaving Results and coming back may reset them.
- Only match-eligible people appear (114 of 1,010 visible). Widening that is the separate
  scoring-repeatability work (PR #95), which this branch does not touch.
- Not tried with a real screen reader or on a physical phone.
- `CURRENT_STATE.md` is not edited here, to avoid colliding with PR #92.
