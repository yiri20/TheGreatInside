# Roster70 checkpoint

Branch `feat/roster70`. `ROSTER70_BASE_SHA` = `a8c7b6315f0285026e8d79aef66de6a4d9f05160` (merge of PR #84, Roster69; parents `f8c9298`,
`66d467c`). Strategic lane **`EXPANSION_GREEN`**. Roster70 is the third cycle on the checked-in wiring workflow and the first run as
**source-led regional discovery** with named holder-open routes for non-Western sitters.

## Result

| | Before (main) | After (this branch) |
|---|---|---|
| Production | 870 | **897** (+27) |
| Directory-visible | 869 | **896** |
| Match-eligible | 114 | **114** (0 of 27 eligible) |
| Candidate JSON | 1057 | **1087** (+30) |
| Distance to 1000 | 130 | **103** |

30 frozen, **27 shipped, 3 held** (two portrait-rights holds; David Unaipon on Indigenous cultural permission, decided at the final
pre-merge review). Cumulative Roster33-70: **672 shipped, 0 eligible**. No scale checkpoint
(the maximum reachable was 900); the ~750 classification stands. No Legacy Batch 6. Roster71 not started.

**Instruction note.** The cycle prompt arrived truncated inside section 2 (it ended at "Check `CURRENT_ROSTER_MANIFEST"). The stage order
was taken from the prompt's header and the detail of each stage from the Roster69 workflow and the repository rules. Any Roster70-specific
rule that was only in the missing part has **not** been applied.

## PR #84 and the deployed Roster69

PR #84 was guard-checked (open, non-draft, `MERGEABLE`/`CLEAN`, base `f8c9298`, head `66d467c`, 0 behind, Vercel SUCCESS, 0 review threads,
only the Vercel bot comment, two commits as expected) and merged with a normal merge commit (`--match-head-commit`) as `a8c7b63`.
Production (`thegreatinside.com`) verified after the deploy: Directory **"869 people"**; all **26** Roster69 people returned EN 200, KO 200
and portrait 200; Mboya, E. W. Roebling, Visvesvaraya and Fanny Mendelssohn 404 in both locales. `categoryCounts.ts`: production
362 / 327 / 178 / 273, visible 362 / 327 / 177 / 272 (science / arts / leadership / building), Zheng He visible gap unchanged; manifest
69 / 870 / 869 / 114 / 1057 and `currentRosterState.test.ts` 9/9; the Roster68 category correction (science 355, building 270) is present.

## Backlog-first pool

* Exclusion set exported before brainstorming: 870 production people plus 209 non-production candidate files (5837 name keys). The QID set
  was completed from the Roster69 export because 43 production records carry no QID in `SEED_PEOPLE` (17 of them older records with no
  candidate file at all; name keys cover those).
* **221 names brainstormed; 114 were already in production** and were stopped by the early filter (the obvious non-Western names are by now
  largely shipped). 101 clean new names resolved to human Wikidata items (non-humans, unresolved and QID duplicates dropped).
* Pool **275** = 101 new + 187 unused Roster69 pool members (13 overlaps).
* **Formal backlog verification** against the candidate files at the base SHA: 209 backlog files, 275 pool names, **0 collisions**.
* **Observation, not acted on:** about 123 older backlog candidates are `evidence_approved` with a held portrait. "Backlog-first" was applied
  in its established sense (exclusion before discovery). Re-attempting those portraits under the current holder-terms rules is a possible
  cheaper source of shipments and needs its own decision.

## Gates

* **Identity gate: 275 probes, 0 hard duplicates**; 46 token-level review hits, all generic-token false positives (for example "al-Din",
  "de Jesus", "J. R. R." against "C. L. R.").
* **Attribution screen**: names with hagiographic or legendary records were not shortlisted. In the frozen set 26 `attributable`,
  4 `limited_but_usable` (among them Vespucci, Cabral and Camoes, whose thin documentary records limit the rows).

## Two-stage portrait preflight with holder terms and open routes

* **Stage A**: 101 new names scanned (0 search failures) plus the 187 Roster69 scans reused.
* **Stage B**: two rounds, 60 candidates, holder item record plus holder terms, with a brief naming holder-open routes by region (ColBase,
  NDL, KOGL, Smithsonian OA, Wellcome, Rijksmuseum, Met, KITLV, Nationaal Archief, ...). Round 1 (44): 4 strong / 16 plausible / 24 risky.
  Round 2 (16, added because round 1 left too few viable): 6 / 6 / 4. **Total 10 strong / 22 plausible / 28 risky**; 14 strong grades
  downgraded by the terms rule. Three Roster69 `plausible` preflights (Monteverdi, Sabin, Bassi) were reused.
* **`ROSTER70_FROZEN_30`** (immutable): 7 building / 8 arts / 7 science / 8 leadership; **strong 10 / plausible 20 / risky 0**. Holder terms
  in the frozen set: 11 read-open, 7 ambiguous, 3 unread, 3 bot-walled, 6 not applicable.
* **Regions: 19 of 30 frozen and 16 of 27 shipped are from outside Europe and North America** (Roster69: 6 of 30). Final region codes
  (frozen): east_asia 9, western_europe 5 (includes Unaipon, Australasian precedent), southern_europe 5, latin_america 4, south_asia 3,
  central_europe 1, west_asia 1, sub_saharan_africa 1, north_america 1. Africa and West/Central Asia remain thin: their leads mostly failed
  on unknown creator or publication chain.
* **Women: 4 of 30** (Roster69: 15 of 30), all 4 shipped. This is a real regression of the selection, which optimised for open portrait
  routes and regions; the next cycle should set a floor before shortlisting.

### Preflight conversion

| Stage B grade | Frozen | Shipped | Held | Initial lead survived (shipped) | Replacement shipped |
|---|---|---|---|---|---|
| strong | 10 | 10 | 0 | 10 | 0 |
| plausible | 20 | 17 | 3 (Rondon, Torres Garcia, Unaipon) | 8 | 9 |
| **total** | 30 | **27** | **3** | **18** | **9** |

Roster69: 26 shipped / 4 holds / 10 replacements. The Rondon and Torres Garcia blockers were named at Stage B; Unaipon's
cultural-permission blocker was settled only at the final review. No strong grade held.

## Research, scoring, review

* 15 pairs, at most four agents at a time; 5-hour limits interrupted agents repeatedly and all resumed from saved files.
* **Initial scored rows 296 -> final 294** (2 removed by agents: Nazrul risk tolerance as a double count, Omura mastery orientation as
  single-source). **237 of the final rows lowered** (234 scores, 237 confidences, 54 evidence types), **0 raised**, **172 source-family
  concentration corrections**. Disclosure: the Rong Hong / Phan Chau Trinh agent made no early on-disk snapshot, so their "initial" values
  are the draft values held in its build script.
* **Lead review**: highest rows read; **1 `RUBRIC_CORRECTION`** (Nambu creative originality 82 / 0.66 / documented -> 76 / 0.60 /
  strong_inference: award-body and obituary concentration, priority shared with Goldstone), logged in the candidate. Metadata: Besant and
  Slessor region -> `western_europe` (born in Britain; Matteo Ricci birthplace precedent); 2 hold statuses set to the repository convention
  (`evidence_approved`, `portrait.status: held`). Theiler stays `sub_saharan_africa` (birthplace precedent).
* **Not independently re-verified by the lead** (at cycle close): the lead did not re-open scoring sources; row-level claims rest on the
  research agents' handbacks, plus mechanical checks (source ids, source kinds, raw ids, editorial attribute ids) and a visual contact sheet
  of the 28 portraits then shipped. Holder records for Unaipon, Hikmet, Burle Marx, Pelli and Yoshida were re-examined at the final pre-merge
  review (below); the other 23 portraits' rights still rest on the handbacks.
* **Achievement gate**: passed at agent level for every candidate; every first Achievement card rendered in QA.
* **Korean display names (30 frozen)**: 2 established, 23 authoritative-label, **5 reasoned transliterations** (Layard, Burle Marx,
  Torres Garcia [held], Unaipon [held], Slessor). Lead change: Burle Marx `호베르투 불리 마르크스` -> `호베르투 부를리 마르크스` (the
  first form dropped the r of "Burle"); a search found no established Korean usage, so it stays a transliteration. Unaipon's pronunciation
  could not be confirmed. Rondon's label `칸지두 혼동` reads like the Korean word for "confusion": review before that hold is ever lifted.
  Rong Hong keeps that production name (editorial prose opens "known in the West as Yung Wing"; "Yung Wing" is an indexed alias).
* **Eligibility**: **0 of 27**. Scored rows min 4 / median 10 / max 14; coverage 0.117 / 0.292 / 0.425; high-confidence count 0 / 6 / 10;
  high-confidence average 0 / 0.54 / 0.594. No rescue.
* **Taxonomy**: no addition needed. **Portraits**: 21 `likeness`, 6 `historical_depiction`.

## Juan Luna: the 1892 killings (decided at PR review: on the profile)

The research scored no trait row from the killings and left the publication question to the lead. At PR review the repository owner decided the
profile should mention them. One `complexities` entry (EN + KO), citing `src_luna_matibag` and `src_luna_vera`, was added by hand to the two
editorial files, because the wiring tool writes only the three core sections; `roster70.test.ts` pins it. The final pre-merge review re-read
the relevant passages (the researcher's saved copies, not re-fetched) and reworded the entry to **name both accounts**. It names Paz Pardo de
Tavera and Juliana Gorricho, records the wounding of Félix and the violence toward Paz that both accounts report, and sets out the
**disagreement on the verdict**: VERA Files (R. C. Ladrido) reports an acquittal on all charges on 8 February 1893; Eugenio Matibag reports
that on 7 February Luna was found guilty of a "crime of passion", fined 40 francs and ordered to leave Paris. Deliberately left out: the affair
allegation (disputed), the insanity ground Matibag also mentions (no mental-health claim is made) and motive. No trait, interpretation, score or
eligibility change.

## Final pre-merge portrait review (2026-11-29)

Pages behind a bot check (Trove/NLA, Deutsche Fotothek and Deutsche Digitale Bibliothek live pages, AIATSIS) were not bypassed. Nothing was
sent to any holder, family or institution, and no clearance is claimed from anyone.

| Person | Disposition | Basis |
|---|---|---|
| David Unaipon | **Held: not published** | copyright cleared for a replacement image, but the holder's cultural-permission rule is unresolved |
| Nâzım Hikmet | Retained, credit completed | holder's item record: CC BY-SA 4.0 for this exact photograph |
| Roberto Burle Marx | Retained, unchanged | Arquivo Nacional's Public Domain Mark on the item |
| César Pelli | Retained, **licence corrected** to CC BY-SA 2.0 | the licence Commons documents for 2010 Casa Rosada files, permission on file |
| Yoshida Shoin | Retained, link and credit fixed | Kyoto University free licence (web publication expressly allowed); old by age |

### David Unaipon: portrait hold

**State Library of NSW print** (manuscript A 1929, frontispiece), the portrait first wired: **not usable**.
* Australia: out of copyright (photograph taken before 1955; the Library's copyright page says so).
* United States: **not established**. It is the frontispiece of a 1924-25 manuscript that was not published then, and no publication of that
  print before 1978 was found in a bounded search (Trove could not be searched). Australian expiry does not settle it.
* Holder permission: **none usable**. Flickr Commons says "no known copyright restrictions", but the Encyclopedia of Australian Science and
  Innovation transcribes the Library's collection record for A 1929, portrait included, as *In copyright*, holder Ms Judy Kropinyieri, with the
  Library authorised to approve publication. The Library's own record pages returned HTTP 403, so the transcription was not checked against them.

**Prepared replacement** (a different photograph, front cover of Unaipon's booklet *Native Legends*; State Library Victoria entity IE4110952):
* Australia: out of copyright (a photograph taken before 1955).
* United States: public domain. Published abroad in the booklet (catalogued [1929?] by the National Library of Australia, [1932?] by State
  Library Victoria), with no copyright notice on the scanned cover, title page or final page, and out of copyright in Australia on 1 January
  1996. Under the Cornell term chart that is public domain whether the printing is before 1931 or from 1931 to 1977.
* Holder statement: the catalogue record says "No copyright restrictions apply"; the viewer allows use "for any purpose, including commercial
  uses", without endorsing derogatory uses, with creator, title and Library acknowledged. Neither mentions cultural permission.
* **Cultural permission: unresolved, and the reason for the hold.** The same Library's page on ordering copies says that for works with
  Indigenous content there is a need to consult the community and to obtain and record permission for the specific uses, and that its Koori
  liaison officer advises requesters on permission that may be required. Its Cultural Permissions Program lets descendant groups approve or
  refuse uses. Whether that reaches a freely downloadable, out-of-copyright booklet is not stated. State Library of NSW guidance likewise says
  to consult about images of Aboriginal people from its collections. No law requiring clearance was found. **No permission has been sought or
  given, by anyone.**
* An earlier state of this review (commits `fa51683`, `1ed224e`) shipped the replacement and called clearance recommended rather than required.
  That was written before the Library's Indigenous-content rules had been read, and is withdrawn.
* Other photographs of Unaipon are held by libraries or institutes with their own Indigenous-material rules, and the question attaches to the
  likeness, so no independently clear alternative was found. Research, rows, status `evidence_approved` and the editorial drafts (in git
  history at `1ed224e`) are kept; the prepared 713 x 1000 crop is in `fa51683`.

**To lift the hold**, State Library Victoria needs to confirm that no cultural permission is needed for this use, or the appropriate
descendants need to give it. Draft for the owner to send through the Library's Ask a Librarian service (**not sent**):

> **Subject:** Cultural permission question: cover portrait of *Native Legends* (IE4110952)
>
> Hello, we run The Great Inside (thegreatinside.com), which compares quiz results with profiles of historical people. We would like to show,
> on a profile of David Unaipon, a crop of the photograph on the cover of his booklet *Native Legends* from your digitised copy
> (https://handle.slv.vic.gov.au/10381/243650). Your record says no copyright restrictions apply. Your guidance on works with Indigenous
> content asks for community consultation and permission. Does that apply to this use? If so, how do we apply through the Cultural Permissions
> Program? We have not published the image.

### Nâzım Hikmet

* The holder's item record for object 90080184 (Internet Archive snapshot, 4 September 2025) reads "© Deutsche Fotothek / Hans-Joachim Koch"
  and CC BY-SA 4.0. Commons records the same and cites that object; the holder's mid-size image is the same photograph. The Deutsche Digitale
  Bibliothek record was read at preflight and could not be re-read now.
* The SLUB fee schedule (snapshot 9 June 2026) still names CC BY-SA **3.0** for Fotothek digital objects. It is general text; the item
  statement was followed.
* Licence conditions, now all on the person page: creator, copyright notice, record address, licence name and link, and the resizing. The
  downscale is treated as a technical modification (BY-SA 4.0 section 2(a)(4)), so no adapted material is created; the credit says what changed.
* **Not a licence condition, still open:** the fee schedule says the address of an online use "is to be sent to" the Fotothek. **It has not been
  sent.** Draft for the owner to send after deployment (the printed address, `fothothek@slub-dresden`, looks mistyped; confirm it first):

> **Subject:** Online use of Deutsche Fotothek photograph, record 90080184 (Hans-Joachim Koch)
>
> Dear Deutsche Fotothek team, your fee schedule asks for the address of online uses. We show "Porträt Nazim Hikmet" (Hans-Joachim Koch,
> January 1956, record 90080184), licensed CC BY-SA 4.0, at https://thegreatinside.com/en-US/people/nazim-hikmet and
> https://thegreatinside.com/ko-KR/people/nazim-hikmet. We resized it to 707 x 1000 pixels and made no other changes. The pages credit
> © Deutsche Fotothek / Hans-Joachim Koch, link the licence and give your record address. Please tell us if you want the credit worded differently.

### Roberto Burle Marx

* The Arquivo Nacional's official Flickr marks this item with the Public Domain Mark (re-read).
* Its FAQ requires a signed responsibility term and payment for reproductions it supplies. That is a general rule of its reproduction service,
  not a statement about this release (unlike the Rondon hold, which had no item-level open statement).
* Possible additional basis, **not established**: Brazil's 1916 Civil Code art. 662 and Law 5.988/1973 art. 46 gave government works 15 years,
  while art. 45 of that law gave photographs 60. Whether the short term applied to this Agência Nacional photograph depends on facts not
  verified. The research record had treated the photograph as still in term.

### César Pelli

* Not a conflict between licences: Commons' template documentation assigns CC BY-SA 2.0 to Presidency works published 27 October 2009 to
  8 December 2015 (VRT ticket 2007042610015988) and the 2.5 Argentina version only to later ones. The earlier credit led with 2.5 AR; corrected.
* The holder's 2010 item page (snapshot) names Pelli in its caption and shows no licence wording.

### Yoshida Shoin

* The Japanese licence text expressly allows publication on websites, free and without application, with holder credit, a link to the archive,
  a statement of changes, and download from the archive. Purpose is not limited, so silence on commercial use is not a conflict.
* The person page renders only the licence link, so that link now goes to the item page and the holder credit is in the visible text.
* Independent basis: an 1859 scroll, out of copyright by age.

## Portrait caveats still recorded (not re-opened)

* **Kim Jeong-hui**: a Heo Ryeon copy-portrait from the Korea Copyright Commission portal ("free use, expired"); owner of the original not
  named, one colophon writer's death year not established.
* **Age-based or terms-unread**: Cabral (1817 engraving, Internet Archive scan, terms unread), Slessor (1915 frontispiece, Internet Archive
  terms unread), Monteverdi (1644 title page, Yale), Phan Chau Trinh (studio print first shown in print in 1926; photographer read from a
  partly legible imprint; no Gallica file shipped because Gallica charges for commercial reuse), Lukasiewicz (1884 oil, no current holder,
  356 x 486), Nazrul (1923 weekly, 376 x 492), Sabin (c1922 photogravure, LOC states it does not own rights), Uchimura (NDL statement plus
  age), Theiler (Wellcome's own Public Domain Mark on a studio photograph).
* **Site-wide, not changed here:** the person page cuts the attribution line to one line and does not render `attributionUrl`, so required
  credit must be carried in `source` and `license`. Done for the entries reviewed above.

## Category accounting (canonical `categoryCounts.ts`, after the final edit)

| | Production before -> after | Visible before -> after |
|---|---|---|
| science_knowledge | 362 -> 372 (+10) | 362 -> 372 |
| arts_culture | 327 -> 336 (+9) | 327 -> 336 |
| leadership_society | 178 -> 189 (+11) | 177 -> 188 |
| building_discovery | 273 -> 278 (+5) | 272 -> 277 |

Deltas sum to 35 memberships for 27 people (categories are not exclusive). The Zheng He visible gap is unchanged.

## Tooling, third cycle

`--generator-only` dry run and write (1 file), full dry run 0 errors, full write 7 files, second dry run all no-op, **0 tool code fixes, 0 old
count-sensitive tests edited**. Hand edit as before: the generated audit skeleton's hold assertion.

**Process defect found and fixed.** Wiring ran after the last pair's handback files existed but before that agent reported finished; it then
changed its candidate and editorial files. `roster70.ts` and the editorial text for Rong Hong and Phan Chau Trinh were stale (including a
factual correction to one Rong Hong moment) and the full test suite did not notice, because the audit compares row values, not prose or
sources. It was caught by a routine regeneration diff, fixed by regenerating and re-wiring from the base files (only those 10 text lines
differed), checked by comparing all 500 wired editorial strings with the drafts, and the validation gate was re-run. **Rule: wire only after
every research agent has reported.** Possible tool improvement: have the roster audit compare editorial text and source ids with the drafts,
or candidate sources and rationales with the generated module.

## Validation

All re-run on the final code, after the Unaipon hold: `tsc --noEmit` clean; `validateCandidates` 0 errors / 0 warnings; `wireRoster.ts` dry
run for 27 shipped / 3 held all no-op; Roster70 audit, editorial raw-id ratchet, directory taxonomy and current-roster-state tests 424 / 424;
**full Vitest 9950 / 9950 (103 files)**; **clean build 1818 / 1818 = 2 x 897 + 24**; **focused Playwright 142 / 142** (Person, Editorial,
Directory, Compare, Trait Explanation; the full suite was not run). **Calibration** re-run once because the roster changed: output identical to
the cycle's (`meanSd` 11.704), `dispersion.generated.ts` the same blob as on `main` (`73e03834`); no score, confidence or evidence type
changed. **Scoring lock** after the final commit: see the PR description.

**Mobile QA** (production server, 375 x 812): 27 shipped x EN/KO page loads, 54 pages with 0 problems, 27/27 portraits 200, all three holds
404 in both locales; in-app navigation (Directory search, tap, profile) for Hikmet, Pelli, Yoshida, Burle Marx and Luna in both locales,
10 pages with 0 problems, credit text and licence link as recorded, no horizontal overflow; the Directory shows 896 people with no Unaipon
result and both Unaipon image files return 404. That navigation searched by English name in both locales: **Directory search does not match
most Korean display names** (7 of 898 people had a Hangul alias when counted). That predates this cycle and was not changed.

**Source links**: the changed credit links (Creative Commons 2.0 and 4.0, Kyoto item page) return 200. A full sweep during the review, before
the hold, covered 267 URLs: 0 x 404 (238 x 200, 27 x 403 bot walls, 1 x 429 rate limit, 1 x 202/203). The hold only removes URLs.

## Holds (frozen, preserved)

| Slug | Type | Exact blocker | Next step |
|---|---|---|---|
| `candido-rondon` | portrait rights | Arquivo Nacional terms bar passing reproductions to third parties, no item-level open statement, item records bot-walled; open alternatives have faces too small or no creator chain | permission or an open statement from Arquivo Nacional, or a captioned pre-1931 solo portrait |
| `david-unaipon` | Indigenous cultural permission | State Library Victoria asks for community permission for works with Indigenous content and has not said whether that covers its open booklet scan; the manuscript print's US status is not established | the Library's confirmation, or permission from the appropriate descendants (draft above) |
| `joaquin-torres-garcia` | portrait rights | MNAC drawing: site terms CC BY-NC-SA / NC conflict with the "public domain" item field; Girona photo: halftone, sitter by catalogue heading only, no holder terms | MNAC permission, or verify the Girona sitter against a captioned print |

Candidate JSON, research, rows and editorial drafts are kept for all three (status `evidence_approved`, `portrait.status: held`).

## Not done

No scale checkpoint, no Legacy Batch 6, no legacy raw-id cleanup, no scoring/eligibility/matching change, no backlog portrait recovery,
Roster71 not started.
