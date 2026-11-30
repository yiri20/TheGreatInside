# Korean search consistency and Directory count (after PR #86)

2026-11-29. Bounded product-correctness fix. No roster, data, scoring,
portrait, eligibility, taxonomy, calibration or editorial change.

## Baseline

- Base: `main` at `d68fa94410ed94f637339af679a85f4eea5daa30`, which includes
  PR #85 (Roster70, `a2beba5d7d31cc61794aa9ac9e496db087fffaec`) and PR #86
  (Korean Directory search, `d68fa94`).
- Branch: `fix/korean-search-consistency`. Code commit: `00133c3`.
- Production 897, Directory-visible 896, match-eligible 114, candidate JSON
  1087, latest roster 70.

## The four defects (all older than PR #86)

| | Symptom | Root cause |
|---|---|---|
| A | The Compare target switcher missed people by the Korean name it shows | `TargetSwitcher` called `searchPeople` without a display-name resolver |
| B | A name typed without spaces, periods or hyphens found nobody | plain substring match only |
| C | Decomposed (NFD) Hangul found nobody | `normalise()` only lower-cased and trimmed |
| D | A filtered Directory said "out of 897" while listing 896 | the total was `people.length`, which counts the hidden profile |

## Baseline reproduction (tests written first)

- Unit: new tests in `explorer.test.ts` against unchanged source:
  **28 failed, 71 passed** (99).
- Browser: Directory and Compare specs against unchanged behaviour:
  **25 failed, 77 passed**. Caveat: Playwright reused a server already
  listening on port 3177, left over from the PR #86 session and serving that
  session's build (PR #86 head, same tree as `main`). That was noticed only
  later, when a rebuild under the same server caused HTTP 500s (see
  Validation). The unit baseline does not depend on it.

## Changes

- `src/core/people/explorer.ts`: NFC normalisation, separator-insensitive
  name matching, `countDirectoryListable`.
- `app/[locale]/compare/[slug]/TargetSwitcher.tsx`: passes the same
  locale-aware resolver as the Directory (`personDisplayName`). Eligibility
  filter, current-target exclusion, six-result cap, order, link URL and quiz
  token are unchanged.
- `app/[locale]/people/PeopleDirectoryClient.tsx`: the filtered total is
  `countDirectoryListable(people)`.
- Tests: `explorer.test.ts`, `e2e/peopleDirectory.spec.ts` (one existing
  expected total moved from the production to the visible count),
  `e2e/compare.visual.spec.ts`.

## Normalisation and separator semantics

- Query and searched text are lower-cased, then NFC-composed, then trimmed.
  NFKC is not applied.
- The original substring search over names, tags, occupations and fields runs
  first and is unchanged.
- Fallback, names only (canonical, displayed, aliases): separators are
  whitespace, `.` and `-` / U+2010 to U+2013. The query's separators are
  removed; it must start at a word of one name and may read on across that
  name's separators.
- No fallback when fewer than two characters remain (so `a.` does not widen),
  or for separator-only queries.
- Locale scope is unchanged: a Korean display name matches only where it is
  displayed; stored Korean aliases match in every locale.

## Callers

`searchPeople` has two product callers: the Directory (through
`explorePeople`) and the Compare target switcher. Both now pass the resolver.
There is no other caller, so none was left on canonical-only search. The
resolver stays optional in core.

## Directory denominator

`countDirectoryListable` is `filterPeople(people, { matchEligibleOnly: false })`,
the same visibility rule as the listing. It does not use match eligibility and
hard-codes no number. Tests derive totals from `CURRENT_ROSTER_MANIFEST`.

## Negative controls and measured widening

Covered by tests: empty and whitespace queries; separator-only queries; no
match across two names, two fields or two people; none from the middle of a
word through the fallback; typos, reordered words and missing apostrophes stay
unmatched; regular-expression characters are plain text; input order kept; the
hidden profile never listed; ineligible people and the current target never
offered in Compare.

Compared with `main` on the shipped index, both locales (en-US / ko-KR):

| Query set | Queries | Results lost | Queries with extra results | Extra results |
|---|---|---|---|---|
| Every canonical, displayed and alias name | 2293 / 3184 | 0 / 0 | 0 / 0 | 0 / 0 |
| Every single word of those names | 2713 / 4212 | 0 / 0 | 23 / 24 | 36 / 37 |
| Every two-letter Latin pair | 676 / 676 | 0 / 0 | 99 / 99 | 121 / 121 |
| Every tag, occupation and field id | 174 / 174 | 0 / 0 | 0 / 0 | 0 / 0 |

The extras are the intended cost of ignoring separators: `Mariam` now also
finds five people with "Maria M..." in a name, and `hc` finds two "Hans
Christian" names and Francis Harry Compton Crick.

## Typing cost

Chromium, ko-KR Directory, a query matching nobody, median per keystroke:

| | Normal CPU | 4x slower CPU |
|---|---|---|
| Production (`main`) | 8.9 ms | 80 ms |
| This build (local) | 9.6 ms | 107 ms |

Timings vary between runs (production measured 80 to 92 ms at 4x). A first
version measured 141 ms at 4x; names are now normalised once per person per
search and the fallback is one regular expression. No cache was added.

## Validation (final source)

- `tsc --noEmit`: clean.
- Candidate validation: 0 errors, 0 warnings.
- Explorer, roster-state, publication-separation, index and taxonomy tests:
  148/148.
- Full Vitest: **9997/9997** (103 files).
- `next build --webpack`: passed, **1818/1818** static pages (unchanged).
- Focused Playwright (Person, Editorial, Directory, Compare, Trait
  Explanation): **178/178**. The full browser suite was not run.
- A first focused run failed 75 tests with HTTP 500 because it reused the
  leftover port-3177 server over a new build. The passing runs used a temporary
  config on port 3186 with server reuse off, then deleted. `playwright.config.ts`
  is unchanged; its `reuseExistingServer: true` will reuse any such leftover.
- Calibration was not re-run: no data, scoring or calibration file differs from
  `main`.

## Browser QA

Production build, scripted real Chromium (temporary Playwright script, not
committed), en-US and ko-KR at 375x812 and 1440x900:

- Directory: spaced name, name without spaces, decomposed Hangul and initials
  typed into the search box each showed the one expected card, "1 of 896".
- Music filter: 77 of 896; clearing restores 896.
- Compare: the switcher found a target by displayed name (decomposed in ko-KR)
  and a second one by initials; both switches kept the quiz token.
- No horizontal overflow, no console errors or warnings, no failed requests.
  Visible portraits loaded; all 891 grid images stay lazy.
- A held profile still returns 404 (checked separately).

## Unchanged state

Production 897, Directory-visible 896, match-eligible 114, candidate JSON 1087.
No diff under `data-pipeline/`, `public/`, `src/data/`, `src/core/i18n/`,
`src/core/calibration/` or `src/core/matching/`. Raw-id ratchet unchanged (its
test passes). Scoring lock, run after the code commit: **1087** candidate files
checked, **0** flagged; legacy lock **22** covered, **0** flagged.

## Unresolved search limitations

- Apostrophes, commas, brackets and middle dots must be typed as stored.
- Diacritics are not folded (`Zoe` does not match `Zoë`); no typo tolerance,
  word reordering or romanisation guessing.
- Full-width forms and Hangul compatibility jamo are not unified (NFC only);
  a half-composed syllable while typing matches as before.
- The fallback cannot start in the middle of a word.
- Directory filter options are still derived from all production people,
  including the hidden one; today it adds no visible option.

## Next

Roster71 (not started), continuing the portrait-aware expansion toward about
1000 people.
