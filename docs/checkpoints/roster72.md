# Roster72 checkpoint

Branch `feat/roster72`. `ROSTER72_BASE_SHA` = `041caf42715ab775ab061fdbe77ab9c1b43a35b3` (merge of PR #88, Roster71; verified as the
`origin/main` head at the start, with the production deployment reported READY by the task statement and the live Directories at
924, not re-read here). Strategic lane **`EXPANSION_GREEN`**. Run 2026-12-02. The ~1000 scale checkpoint was not run (production
954, not 1000).

## Result

| | Before (main) | After (this branch) |
|---|---|---|
| Production | 925 | **954** (+29) |
| Directory-visible | 924 | **953** |
| Match-eligible | 114 | **114** (0 of 29 eligible) |
| Candidate JSON | 1117 | **1147** (+30) |
| Static pages | 1874 | **1932** (= 2 x 954 + 24) |
| Distance to 1000 | 75 | **46** |

30 frozen, **29 shipped, 1 held** on portrait rights. Cumulative Roster33-72: **729 shipped, 0 eligible**. Roster73 not started.

## Roster71 retrospective (bounded; nothing in Roster71 was changed)

* PR #88 is **merged** (`041caf4`, 2026-12-01). The "unmerged" wording in older `CURRENT_STATE.md` paragraphs is outdated.
* The three published Roster71 Complexities notes (Jejeebhoy opium trade, al-Afghani and the 1896 assassination, Kagwa and the 1900 land
  allocation) were re-read against the saved source wording in the candidate rows. Each names who reports what; no misleading
  omission or wrongly sourced allegation was found, so no separate correction PR is opened.
* The drafted-but-unpublished Roster71 notes (Tinne, Pfeiffer, Zhang Jian, Wu Lien-teh, Ahn Chang-ho and others) remain editorial
  decisions of that cycle, not approvals by the owner. They are statements of opinion or disputed matters, none is a materially
  misleading omission, and Roster72 does not depend on them.
* Roster71 portrait caveats (13 Internet Archive based portraits, Schjerfbeck, Wu Lien-teh) stay documented for separate review and are
  **not** presented here as cleared. David Unaipon stays held; nothing new was received.

## Discovery and gates

* Exclusion index before any name: 925 production people plus 214 non-production candidate files (6293 name keys, 1122 QIDs).
* **655 names proposed; 229 prevented before entering the pool (182 production, 47 backlog)**; 426 kept; 13 had no Wikidata item,
  7 were not human items, 6 matched an excluded QID, 50 were screened out (died after 1975 or living), 2 shared a QID: **pool 348**
  (above the 140-200 target). Roster71's non-frozen Stage B leftovers were used only through four carry-overs (Knight, Johnson,
  Ormerod, Maxeke), each re-verified under the stricter rules.
* Repository identity gate: 348 probes, **0 hard duplicates**, 5 review-tier, all `different_person` (`dispositions72.json` in the
  scratch folder: Alice Hamilton / Alexander Hamilton, Amanullah Khan / Amir Kabir, Hassanein Bey / Osman Hamdi Bey, Julia Morgan /
  J. P. Morgan, Maggie L. Walker / Madam C. J. Walker). Formal backlog check: **0 collisions**. Extra dotless-i/stroke folding pass: 0
  collisions (four slugs that had lost a letter were fixed). No uncertain identity.
* **Historical attribution** (frozen 30): 23 `attributable`, 7 `limited_but_usable` (Malone, Woods, Eberhardt, Valadon, Aldridge, Mills,
  Maxeke). Pre-modern and legend-heavy figures (Jabir ibn Hayyan, Yunus Emre, Tran Hung Dao and similar) were classified
  `non_attributable` or `uncertain` and never shortlisted.

## Portrait preflight

* Stage A: 348 scanned on Commons, 0 search failures; 310 had a named, open-looking lead.
* Stage B: 53 candidates (35 women). Agent grades **4 strong / 37 plausible / 12 risky**. The lead capped two strong grades at plausible
  (Woods and Edib: only a scan-hosting statement from Internet Archive). Frozen: **strong 2 (Ranjitsinhji, Richards) / plausible 28
  / risky 0**.
* **Internet Archive scans were never treated as a rights basis.** Each age-based route records the first publication of the printed
  work (not the scan), the creator and death year where known, the source country and United States, and any later claim. Holders
  that ask for permission or fees (Hirschsprung, Kunstmuseum Den Haag, BnF commercial terms, V&A, NPG London, Roger-Viollet) were
  excluded or flagged.
* **`ROSTER72_FROZEN_30`** (declared 2026-12-02, immutable): 8 building / 8 arts / 7 science / 7 leadership, 19 women. Rejected as
  unresolved at freeze: sitters with an unresolved Native American or Native Hawaiian cultural-permission question (Johnson, Eastman,
  Liliuokalani) were left unfrozen; 12 risky Stage B candidates were not frozen.

| Stage B lead grade | Frozen | Shipped | Held |
|---|---|---|---|
| strong | 2 | 2 | 0 |
| plausible | 28 | 27 | 1 |
| **total** | 30 | **29** | **1** |

Initial portrait lead survived for 13 shipped people; 16 shipped portraits are replacements (the lead did not clear, or a better item
was found).

## Composition

Frozen: `alice-milliat`, `annie-turnbo-malone`, `granville-t-woods`, `isabelle-eberhardt`, `lady-anne-blunt`, `leonardo-torres-quevedo`,
`ranjitsinhji`, `hassanein-bey`, `suzanne-valadon`, `paula-modersohn-becker`, `anna-ancher`, `frances-harper`, `halide-edib-adivar`,
`ira-aldridge`, `masaoka-shiki`, `florence-mills`, `ellen-swallow-richards`, `elizabeth-garrett-anderson`, `yoshioka-yayoi`,
`sahachiro-hata`, `antenor-firmin`, `eleanor-ormerod`, `anna-botsford-comstock`, `hoda-shaarawi`, `charlotte-maxeke`,
`anna-julia-cooper`, `bertha-von-suttner`, `mongkut`, `sutan-sjahrir`, `mahmud-tarzi`.

* Shipped by group: building 7, arts 8, science 7, leadership 7. **Women: 19 of 30 frozen, 18 of 29 shipped** (Roster71: 14 of 28).
* Shipped regions: north_america 8, western_europe 6, east_asia 3, south_asia 3 (Ranjitsinhji; Mongkut and Sjahrir under the
  Southeast Asian precedent), central_europe 2, north_africa 2, one each southern_europe, west_asia, latin_america,
  sub_saharan_africa, central_asia. **12 of 29 outside Europe and North America** (Roster71: 19 of 28).
* Deviations, stated plainly: the pool's non-Western candidates mostly had no open, holder-verified portrait route, so this cycle is
  more Western and more North American than Roster71; every shipped person was born 1800-1900 except Sjahrir (1909); no one is
  pre-1800, because early-modern likeness routes were not found for candidates with usable behavioural records.

## Research, scoring and review

* Up to four researchers at a time; the weekly and 5-hour usage limits interrupted work several times (nothing was lost: work was on
  disk and resumed or reassigned to fresh researchers).
* **Rows 271 initial -> 265 final**; **6 removed by researchers** (Ranjitsinhji 1, Edib 1, Tarzi 2, Eberhardt 2); **about 209 scores and
  207 confidences lowered, 53 evidence types lowered, 0 raised** (counts are the researchers' own handback totals); **138
  source-family concentration corrections**.
* **Lead review**: highest rows read (only 7 rows at 78+ score or 0.66+ confidence); **2 `RUBRIC_CORRECTION` lowerings**, 0 removals:
  Garrett Anderson persistence 78/0.64 -> 74/0.60 (English episodes come from one biographical tradition); Shiki persistence
  80/0.66 -> 76/0.62 (late-life writing told mostly by institutional summaries and his circle). Log: `lead_corrections_log.json`
  (scratch).
* Other lead changes: Eberhardt candidate status `portrait_pending` -> `evidence_approved` with the portrait held; Maxeke portrait kind
  `likeness` -> `historical_depiction` (an engraving after a photograph; the lock was reopened and re-declared); a bounded retry
  replaced two poor card images (Lady Anne Blunt: a distant rider with her face hidden; Malone: a very dark newspaper halftone).
* **Major Achievement gate**: passed in every handback; the first two cards of every shipped person were read by the lead and the
  first card states the defining contribution in each case (Ancher's and Mills's first cards are broader career statements).

## Historical complexities

Published (EN and KO, hand-added because the wiring tool writes only the three core sections; pinned by `roster72.test.ts`):

| Person | What it states | Attribution kept |
|---|---|---|
| Halide Edib Adivar | Armenian orphans at the Antoura orphanage she ran under Cemal Pasha were renamed and forbidden their language | Deringil (personal involvement argued), her memoirs deny it, Dodge (conditions improved) |
| Yoshioka Yayoi | wartime posts in state-aligned women's organisations and support for expansion; purged 1947-51 | Watanabe, Hou; her university chronology omits the purge |
| Mongkut | defended polygamy, corvee and slavery in a proclamation; they continued through his reign | Snidvongs; Library of Congress study |

**Intentionally not published** (reason in each handback `complexityDecision`): Woods (contested birthplace, Edison story: already hedged
in the cards), Valadon (self-told biography: hedged in the cards; the Utter violence claim rests on one entry), Garrett Anderson (her
1870 pamphlet defending the Contagious Diseases Acts is a stated position; used in two scored rows; owner may want it), Richards
(Euthenics "race improvement" language, a stated position read differently by scholars; owner may want it), Ranjitsinhji (debts and
unpaid bills, minor; poisoning suspicion speculative), Ormerod (sparrow campaign and arsenical advice: contested science),
Aldridge (private-life judgment and family conduct), Firmin (limits of the 1885 book), Hoda Shaarawi (an antisemitic passage in the union's
journal reported by one source and not attributed to her), Sjahrir (one sentence in one source on the arrest of Tan Malaka and
followers), Eberhardt (held), and none-needed for the rest. The rule applied, as in Roster71: concrete acts or documented actions, not
statements of opinion or single-source remarks.

## Korean display names

0 established, **16 authoritative-label** (Wikidata `ko` label or Korean Wikipedia title), **14 reasoned transliterations**: Milliat,
Malone, Woods, Blunt, Torres Quevedo, Ranjitsinhji, Hassanein, Harper, Aldridge, Firmin, Ormerod, Comstock, Maxeke, Tarzi. Lead review
kept every name. Variants worth a later look: 아흐메드 하사네인 for Hassanein, 애나 줄리아 쿠퍼 for Cooper. All 29 shipped names are found
in the Directory as displayed, without spaces or periods, and (Korean) in decomposed Hangul (150 checks, 0 problems). New editorial
prose is plain-style Korean (checked by a guard and by the lock; 0 polite endings).

## Final portrait review

All portraits were viewed together on a contact sheet. **27 `likeness`, 2 `historical_depiction`** before the Maxeke change; final:
**26 likeness, 3 historical_depiction** (Woods: drawing after a photograph; Aldridge: engraving after a daguerreotype; Maxeke: engraving
after a photograph). None upscaled. Caveats the owner may want to revisit: Mongkut's Met record could only be read through the Open
Access API and README (the item page returns 429); Tarzi's plate is a two-person autochrome cropped to one sitter (sitter by museum
caption and couple logic, the plate label names the couple); Malone's image is an uploader-cleaned Commons copy of an NMAAHC booklet
photograph whose holder terms were bot-walled; Blunt's and Hoda Shaarawi's images are early-20th-century book or newspaper plates of
unnamed photographers, so rights rest on pre-1931 US publication only; Alice Milliat and Florence Mills use BnF Agence Rol items marked
public domain by the holder record while BnF's general terms charge for commercial reuse (same basis as Roster62-64); Valadon's
Centre Pompidou general terms are generic about reuse.

* **Hold**

| Slug | Exact blocker | Next route |
|---|---|---|
| `isabelle-eberhardt` | the only usable likeness is Louis David's 1895 studio photograph (first confirmed publication Paris 1925); the photographer's death year could not be established (an extra search found none) and the e-rara holder record is bot-walled; US public domain by 1925 publication is the only verified basis | a rights-clear alternative image, or the photographer's dates and an open holder record |

Research, rows and editorial drafts are kept (candidate `evidence_approved`, portrait held; a prepared copy sits in the researcher notes).

## Editorial lock

`ROSTER72_RESEARCH_AND_EDITORIAL_LOCKED` was declared 2026-12-02 23:10 UTC over 87 files and **re-declared twice**: after the Maxeke kind
change, and after the Blunt and Malone portraits were replaced (final lock 87 files). Final verification with
`src/dev/roster1000/editorialLock.ts verify`: **87 locked files, 29 shipped people, 0 problems**; the three hand-added Complexities keys
are passed with the tool's existing `--allowed-extra-keys` option (they are not in the drafts by design).

## Wiring

`--generator-only` dry run then write (1 file); generator (29 people); full dry run 0 errors, transition 925/924/114/1117 ->
954/953/114/1147; write (7 files); second dry run all no-op. 0 wiring-tool fixes. Hand edits: the audit hold, complexity and
lead-decision assertions; the three complexity notes; taxonomy labels below.

## Taxonomy, eligibility, categories

* Directory field **`performing_arts`** (Anna Pavlova and the new Ira Aldridge reach the two-person threshold) curated under Arts and Culture with EN/KO labels (Performing arts /
  공연예술); `occupation.anthropologist` and `occupation.educator` labels added (EN/KO). No classification was narrowed.
* **Eligibility 0 of 29.** Scored rows min 4 / median 9 / max 16; coverage 0.120 / 0.266 / 0.477; high-confidence rows 1 / 5 / 11;
  high-confidence average 0.500 / 0.533 / 0.583. No rescue.
* **Raw-id ratchet** unchanged (189 legacy people / 480 texts); no raw id in new prose.

| Category (`categoryCounts.ts 72`) | Production before -> after | Visible before -> after |
|---|---|---|
| science_knowledge | 388 -> 399 (+11) | 388 -> 399 |
| arts_culture | 351 -> 363 (+12) | 351 -> 363 |
| leadership_society | 206 -> 221 (+15) | 205 -> 220 |
| building_discovery | 287 -> 294 (+7) | 286 -> 293 |

(People can count in more than one category through their fields.)

## Validation (final code)

`tsc --noEmit` clean; `validateCandidates` 0 errors / 0 warnings; **full Vitest 10775 / 10775 (106 files)** including the Roster72 audit,
roster state, wiring tool, editorial lock, taxonomy, raw-id ratchet and control-character guard. **Calibration** twice, identical, and
identical to Roster71 (`meanSd` 11.704; `dispersion.generated.ts` same blob `73e03834`). **Clean build 1932 / 1932 = 2 x 954 + 24.**
**Focused Playwright 178 / 178** (Person, Editorial, Directory, Compare, Trait Explanation; the full suite was not run), on a separate
port with server reuse off, run twice (before and after the final portrait replacements).

**Mobile QA** (production build, 375 x 812): 29 people x EN/KO, 58 pages, 0 problems (status 200, portrait 200 and shown, displayed
name, first Achievement card, credit and licence, complexity notes where published, no raw ids, broken images, overflow, console errors or
failed requests); the hold 404s in both locales; Directory shows 953 and finds every shipped name as displayed, without spaces or
periods, and decomposed in Korean (150 checks), never listing the hold.

**Source links**: 267 unique URLs: 244 x 200, 22 x 403 bot walls, 1 x 429 (the Met item page rate-limits automated requests; the Met
collection API object returns 200). **0 broken.**

**Scoring lock**, run after implementation commit `f8c294d`: committed = on disk = checked = **1147** candidate files, **0 flagged**;
legacy lock **22** covered, **0 flagged**.

## Process notes

* No message, request or form was sent to any holder, family or institution. Bot checks were not bypassed.
* **Vercel storage**: retention settings and billing untouched; usage was not re-read (it needs a signed-in session). Research and
  testing were local, with one push at the end.

## Not done

No scale checkpoint, no legacy remediation or raw-id cleanup, no scoring, eligibility or matching change, no portrait recovery for older
backlog holds, no Roster71 content change, Roster73 not started.
