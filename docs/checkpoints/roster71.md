# Roster71 checkpoint

Branch `feat/roster71`. `ROSTER71_BASE_SHA` = `0e6b61b973d85af7640ff58ddfabf5f5bc09c7be` (merge of PR #87, already deployed and verified;
not repeated). Strategic lane **`EXPANSION_GREEN`**. Run 2026-11-30 to 2026-12-01.

## Result

| | Before (main) | After (this branch) |
|---|---|---|
| Production | 897 | **925** (+28) |
| Directory-visible | 896 | **924** |
| Match-eligible | 114 | **114** (0 of 28 eligible) |
| Candidate JSON | 1087 | **1117** (+30) |
| Static pages | 1818 | **1874** |
| Distance to 1000 | 103 | **75** |

30 frozen, **28 shipped, 2 held** on portrait rights. Cumulative Roster33-71: **700 shipped, 0 eligible**. No scale checkpoint (due near
1000). No legacy remediation. Roster72 not started.

## Discovery and gates

* Exclusion index before any name: 897 production people plus 212 non-production candidate files.
* 364 names proposed; **50 prevented** (40 production, 10 backlog); 314 kept, 297 resolved to human Wikidata items (alternate titles
  included); 42 screened out as very unlikely to have an open portrait (died after 1975 or living). **Pool 255** (above the 140-200 target).
* Repository identity gate: 255 probes, **0 hard duplicates**, 2 review-tier, both `different_person` (Marie Thomas / Thomas Mofolo;
  Maggie L. Walker / Madam C. J. Walker). Formal backlog check: **0 collisions**. No uncertain match.
* **Gap found:** the gate's name normalisation does not fold dotless i and similar letters. An extra folding pass found no collision;
  five proposal slugs that had lost a letter were fixed.
* **Historical attribution**: frozen 29 `attributable`, 1 `limited_but_usable` (Tinne). No uncertain or non-attributable candidate frozen.

## Portrait preflight

* Stage A: 255 scanned on Commons (0 search failures).
* Stage B: 50 candidates, holder item record plus terms. Agent grades were tightened by the lead: where the only holder statement was
  Internet Archive's hosting wording, or the sitter was identified by inference, `strong` was capped at `plausible`. Lead grades:
  **10 strong / 32 plausible / 8 risky**.
* **`ROSTER71_FROZEN_30`**: 8 building / 8 arts / 7 science / 7 leadership; **strong 9 / plausible 21 / risky 0**.

| Stage B grade | Frozen | Shipped | Held | Initial lead survived (shipped) | Replacement shipped |
|---|---|---|---|---|---|
| strong | 9 | 9 | 0 | 8 | 1 |
| plausible | 21 | 19 | 2 | 9 | 10 |
| **total** | 30 | **28** | **2** | **17** | **11** |

## Composition

Frozen: `zhang-jian`, `matsuura-takeshiro`, `andre-reboucas`, `jamsetjee-jejeebhoy`, `ida-pfeiffer`, `alexandrine-tinne`,
`raymonde-de-laroche`, `harriet-quimby`, `kawanabe-kyosai`, `namik-kemal`, `mirza-fatali-akhundov`, `maria-konopnicka`,
`helene-schjerfbeck`, `edmonia-lewis`, `teresa-carreno`, `toru-dutt`, `florence-bascom`, `ida-kahn`, `aletta-jacobs`,
`prafulla-chandra-ray`, `li-shanlan`, `andres-manuel-del-rio`, `wu-lien-teh`, `yamakawa-sutematsu`, `cornelia-sorabji`,
`edward-wilmot-blyden`, `apolo-kagwa`, `alikhan-bukeikhanov`, `jamal-al-din-al-afghani`, `ahn-chang-ho`.

* **Women: 14 of 30 frozen, 14 of 28 shipped** (Roster70: 4 of 30).
* Shipped regions: east_asia 7, south_asia 5, western_europe 4, north_america 3, central_europe 2, latin_america 2, sub_saharan_africa 2,
  west_asia 2, central_asia 1. **19 of 28 outside Europe and North America** (Roster70: 16 of 27).
* Deviations: East Asia is the largest group because its open holder routes were the most reliable. North Africa has nobody (no shortlisted
  candidate from it had a usable route) and sub-Saharan Africa only two.

## Research, scoring and review

* Up to four researchers at a time. Interruptions: repeated 5-hour usage limits and one network outage; work was saved to disk and
  resumed or handed to a fresh researcher.
* **Rows: 320 initial -> 305 final**; 15 removed by researchers; **286 lowered** (282 scores, 286 confidences, 40 evidence types);
  **0 raised**; **170 source-family concentration corrections** (those for Jacobs and Ray were reconstructed by a successor).
* **Lead review**: highest rows read; **2 `RUBRIC_CORRECTION` lowerings**, 0 removals: Jacobs proactive agency 82/0.68 -> 78/0.64
  (sources disagree on who wrote the 1871 request); Schjerfbeck experimentation 78/0.66 -> 76/0.60 (one exhibition source family).
* Other lead changes: Wu Lien-teh region `south_asia` (born in Penang; Southeast Asian precedent); Jejeebhoy portrait
  `historical_depiction`; two candidates set to `evidence_approved` with a held portrait.
* The lead did not re-open scoring sources beyond the three published complications below.
* **Major Achievement gate**: passed in every handback; every first Achievement card rendered first in QA.

## Historical complexities

Published (EN and KO, hand-added because the wiring tool writes only the three core sections; pinned by `roster71.test.ts`; the lead
re-read the saved source passages):

| Person | What it states | Attribution kept |
|---|---|---|
| Jamsetjee Jejeebhoy | much of the wealth came from the opium trade with China | Encyclopaedia Iranica; a Scroll.in account |
| Jamal al-Din al-Afghani | encouraged the man who killed Nasir al-Din Shah; a recalled plot against Ismail | Keddie; Abduh's 1903 recollection, never carried out |
| Apolo Kagwa | costs of the 1900 land allocation and blocked rent reductions | FitzSimons (citing Hanson); Stevens-Hall's different reading |

**Drafted in handbacks, not published (owner's decision)**: Zhang Jian (company funds; the loans already appear in a scored row), Matsuura
(a 2022 study doubting one book's reliability), Pfeiffer (racist descriptions in the travel books), Tinne (enslaved servants and plantation
wealth), Sorabji (support for British rule and the Mayo episode), Blyden (opposition to racial mixing, view of partition), Bukeikhanov
(1916 labour decree, 1917 remarks), Jacobs (colonial outlook in 1911-12 letters), Wu (coercive plague measures), Ahn (the 1919 merger),
Namik Kemal, Akhundov (held), Reboucas, and optional notes for Konopnicka and Quimby. The lead published only concrete harmful acts and
left statements of opinion and disputed matters out.

## Korean display names

5 established, 11 authoritative-label, **14 reasoned transliterations** (Reboucas, Jejeebhoy, Tinne, de Laroche, Quimby, Dutt, Bascom,
Kahn, Ray, del Rio [held], Yamakawa, Sorabji, Blyden, Kagwa). Lead review kept every candidate name; variants worth a later look: Zhang Jian
`장건`, Namik Kemal `나므크 케말`, Bukeikhanov `앨리한 뵈케이한`, al-Afghani `자말 압딘 알아프가니`, Kagwa `아폴로 카그와`. All shipped names are
found in the Directory as displayed, without spaces, and decomposed.

## Final portrait review

All portraits were viewed together on a contact sheet. 24 `likeness`, 4 `historical_depiction`; none upscaled.

* **Replaced in a final bounded retry**: Sorabji (1903 photograph instead of a Google-digitised 1889 page that asks for non-commercial use),
  de Laroche (captioned 1910 print), Quimby (captioned 1912 print) and Wu Lien-teh (captioned 1916 print), the last three in place of
  Library of Congress images whose publication was undocumented. Bukeikhanov kept after the 1908 printed page was seen.
* **Lead image changes**: Namik Kemal now uses the same booklet's cover portrait (the title-page print has a crease across the face);
  brightness and contrast were raised on that and on Sorabji's dark microfilm scan, and the credits say so. Namik Kemal's image is coarse.
* **Holds**

| Slug | Exact blocker | Next route |
|---|---|---|
| `mirza-fatali-akhundov` | the only scan found is the National Library of Azerbaijan's: download switched off, "all rights reserved", reading rules restrict copying | written permission, or the 1911 issue scanned by a holder with open terms |
| `andres-manuel-del-rio` | reuse terms of the scanning university (UANL) unread; open question whether Mexico's monuments law reaches an 1891 print after an 1825 painting | read the UANL terms and settle the law question; a prepared crop is in the handback notes |

Research, rows and editorial drafts are kept for both. David Unaipon stays held; nothing new was received.

* **Caveats the owner may want to revisit**
  * 13 shipped portraits rest on Internet Archive scans of pre-1931 printing (Reboucas, Jejeebhoy, de Laroche, Quimby, Namik Kemal,
    Carreno, Dutt, Ray, Wu, Sorabji, Blyden, Kagwa, al-Afghani). The basis is the expired copyright of the printed work; Internet Archive's
    general terms speak of scholarship and research access, and the lead read that as hosting wording, not a claim over the public-domain
    page. De Laroche and some others also carry a holder statement (Smithsonian or university).
  * Schjerfbeck's 1915 self-portrait carries the Finnish National Gallery's copyright-free mark; no pre-1931 reproduction was found, so a
    small United States publication question remains.
  * Wu's 1916 print is an uploaded scan of unstated origin. Aletta Jacobs's photographer death year (1951) rests on Wikidata citing RKD.
  * Individual records carry further notes (unnamed photographers, unread general terms) in their candidate `provenance.notes`.

## Editorial lock

`ROSTER71_RESEARCH_AND_EDITORIAL_LOCKED` was declared 2026-12-01 07:30 UTC over 88 files (candidates, drafts, portraits) plus the
complexity text. **The lock was reopened twice, both after the first wiring, and re-declared**:

1. 26 Korean strings for three people (Reboucas, Blyden, Kagwa) were in the polite style while app editorial text uses the plain style.
   Only sentence endings changed. The three editorial files were restored and rewired with the tool.
2. Four candidates used an impact domain that does not exist (`political`); replaced by `social`. `validateCandidates.ts` had accepted it;
   the type check caught it.

Final verification (new checked-in tool `src/dev/roster1000/editorialLock.ts`, 8 tests, also run clean on Roster70): **88 locked files,
28 shipped people, 0 problems**: every wired editorial string, source reference and Korean name equals the locked drafts, and
`roster71.ts` equals a fresh rendering of the locked candidates. Run it after wiring in later cycles.

## Wiring

`--generator-only` dry run then write (1 file); generator (28 people); full dry run 0 errors, transition 897/896/114/1087 ->
925/924/114/1117; write (7 files); second dry run all no-op. 0 wiring-tool fixes. Hand edits: audit hold, complexity and lead-decision
assertions; the three complexity notes; one e2e filter count (17 -> 18, Prafulla Chandra Ray crosses both thresholds).

## Taxonomy, eligibility, categories

* Directory fields **`history`** and **`economics`** added to Science and Knowledge with EN/KO labels; `occupation.philanthropist` labels
  added. No classification was narrowed.
* **Eligibility 0 of 28.** Scored rows min 5 / median 10 / max 15; coverage 0.153 / 0.288 / 0.447; high-confidence rows 4 / 6 / 11;
  high-confidence average 0.528 / 0.575 / 0.608. No rescue.
* **Raw-id ratchet** unchanged (189 legacy people / 480 texts); no raw id in new prose.

| Category (`categoryCounts.ts 71`) | Production before -> after | Visible before -> after |
|---|---|---|
| science_knowledge | 373 -> 388 (+15) | 373 -> 388 |
| arts_culture | 336 -> 351 (+15) | 336 -> 351 |
| leadership_society | 189 -> 206 (+17) | 188 -> 205 |
| building_discovery | 278 -> 287 (+9) | 277 -> 286 |

"Before" applies the new field curation to the old roster: science is 373, one more than the 372 recorded after Roster70 (Amartya Sen,
through `economics`).

## Validation (final code)

`tsc --noEmit` clean; `validateCandidates` 0 errors / 0 warnings; **full Vitest 10385 / 10385 (105 files)** including the Roster71 audit,
roster state, wiring tool, editorial lock, taxonomy, raw-id ratchet and control-character guard. **Calibration** twice, identical, and
identical to Roster70 (`meanSd` 11.704; `dispersion.generated.ts` same blob `73e03834`). **Clean build 1874 / 1874 = 2 x 925 + 24.**
**Focused Playwright 178 / 178** (Person, Editorial, Directory, Compare, Trait Explanation; the full suite was not run), on a separate port
with server reuse off.

**Mobile QA** (production build, 375 x 812): 28 people x EN/KO, 56 pages, 0 problems (status 200, portrait 200 and shown, displayed name,
first Achievement card first, credit and licence link, complexity notes, no raw ids, broken images, overflow, console errors or failed
requests); both holds 404 in both locales; Directory shows 924, finds all 28 by displayed name and without spaces (and decomposed in
Korean), never lists a hold, and the History and Economics filters count correctly; the Compare switcher offers no new person (none is
eligible) and still finds an eligible one.

**Source links**: 255 unique URLs: 238 x 200, 13 x 403 bot walls, 1 x 202/203, and 3 transient failures that returned 200 on retry (one
only after 35 seconds). **0 broken.**

**Scoring lock**, run after implementation commit `8f4702e`: committed = on disk = checked = **1117** candidate files, **0 flagged**;
legacy lock **22** covered, **0 flagged**.

## Process notes

* Two researchers reported that a web-search summary claimed some result snippets contained instructions aimed at AI tools. The text was
  not shown to them and nothing was acted on.
* No message, request or form was sent to any holder, family or institution. Bot checks were not bypassed.
* **Vercel storage**: retention settings and billing untouched; usage was not re-read (it needs a signed-in session). Research and testing
  were local, with one push at the end.

## Not done

No scale checkpoint, no legacy remediation or raw-id cleanup, no scoring, eligibility or matching change, no portrait recovery for older
backlog holds, Roster72 not started.
