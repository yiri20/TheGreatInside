# Content quality and beta readiness (Phase 3B, 2026-12-23)

From `main` at `1c431ee`. No score, question, match rule, pool member, result format or counted
action changed. Counts stay 1011 / 1010 / 114.

## Changed

| Problem | Change |
|---|---|
| Every source on a profile was listed by its research note (median 509 characters; 343 with internal terms) | `src/core/people/sourceCitation.ts` derives a citation of at most 240 characters from the record. The records, their ids and their links to people and traits are untouched; 13 titles that could not be derived are in `sourceCitationOverrides.ts` |
| 13 dead source links | 12 repaired: 5 at a live address with the same content, 7 at an archived copy |
| Internal words in visitors' text ("roster", "dataset", "scored directly", "이 배치") | Reworded in EN and KO, facts unchanged; `editorialWording.test.ts` keeps them out |
| The privacy policy blurred anonymous counts, progress kept in the browser, result links and saved results | Reworded in EN and KO; all 22 counted actions are covered |
| Six portraits with weak records or low resolution | Replaced, see below |
| After a failed sign-in, a tampered return cookie could lead off the site; an unreadable one crashed the callback | `safeOAuthReturnPath` checks the origin and falls back to the home page |

## Portraits

| Person | Now | Before |
|---|---|---|
| André Rebouças | Oil by Rodolfo Bernardelli (d. 1931), Museu Histórico Nacional | Unsigned drawing printed in 1927 |
| Maria Goeppert Mayer | US Department of Energy, HD.3A.050 | 280 x 396 Nobel photograph |
| Gregor Mendel | Frontispiece of Bateson's 1902 book | Unknown photographer, undocumented source |
| Sofya Kovalevskaya | Plate in the 1895 Macmillan biography | 345 x 420, source "likely" |
| Hypatia | Jules Maurice Gaspard, 1908 | Engraving with an unclear origin |
| Omar Khayyam | Adelaide Hanscom, 1905 | Uploader's licence claim only |

Kept: Bardeen and Abdus Salam (the AIP archive refuses automated reading, so its page was not
rechecked), Haydn (documented), Segrè (adequate), Taha Hussein (nothing better found), Pina Bausch
(the larger files are restricted by the BnF) and Frederick Sanger (the CC BY 4.0 press photographs of
1960 show him in profile in a crowd, overexposed when cropped).

## Checking Firefox without another browser install

The installed Firefox can be driven headless through `--remote-debugging-port` (WebDriver BiDi) and a
throwaway profile. Two traps:

- Keys reach the page but do not press buttons until the page has focus. Set
  `focusmanager.testmode` and open a new window with `browsingContext.create`; confirm with a plain
  button first.
- Starting it can apply a waiting Firefox update.

## Open

- **Before any monetization**: the Gallica portraits and the other points in
  `launch-readiness.md`.
- One dead link: ASK Rare Books, "Neruda, Poetry and Green Ink" (Pablo Neruda). No copy was found; the
  record is kept.
- The 7 archived copies were confirmed through the archive's index, not opened: it was limiting
  requests.
- Not tested: Safari or WebKit, a physical phone, a screen reader, and real Google sign-in, saving and
  deletion.
- Compare's back link reads "Your Closest Great Match" although it leads to the whole result.
