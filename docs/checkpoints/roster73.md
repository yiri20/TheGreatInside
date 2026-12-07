# Roster73 checkpoint

Branch `feat/roster73`. `ROSTER73_BASE_SHA` = `8cc4fa1befd97200c312836118639d3852828f2f` (merge of PR #89, Roster72; merged by this cycle after a
recheck of head `6422c2b`, Vercel SUCCESS, 0 behind main, 0 review threads, then `gh pr merge --merge --match-head-commit`). Strategic lane
**`EXPANSION_GREEN`**. Run 2026-12-05 to 2026-12-06. The ~1000 scale checkpoint was not run (production 982, not 1000).

## Result

| | Before (main) | After (this branch) |
|---|---|---|
| Production | 954 | **982** (+28) |
| Directory-visible | 953 | **981** |
| Match-eligible | 114 | **114** (0 of 28 eligible) |
| Candidate JSON | 1147 | **1177** (+30) |
| Static pages | 1932 | **1988** (= 2 x 982 + 24) |
| Distance to 1000 | 46 | **18** |

30 frozen, **28 shipped, 2 held** on portrait rights. Cumulative Roster33-73: **757 shipped, 0 eligible**. Roster74 not started.

## Roster72 merge gate (nothing in Roster72 was changed)

* PR #89 rechecked before merging: open, non-draft, mergeable and CLEAN, head `6422c2b16ae49f0a956a347ca52470cf9dd423af`, base
  `041caf4`, Vercel SUCCESS on that head, 0 unresolved review threads, 0 commits behind main.
* The three published Complexities notes (Halide Edib Adivar, Yoshioka Yayoi, Mongkut) were re-read against the saved source passages:
  Deringil's article states the Islamization of the Antoura orphans as established, argues Edib's involvement and reports her own
  denials; the Yoshioka chronology has no purge entry; the Mongkut proclamation passage is as quoted. Preserved unchanged.
* BnF Agence Rol portraits (Alice Milliat, Florence Mills): the item records state public domain, BnF's general terms charge for
  commercial reuse only. Same basis as Roster62-64; the live Gallica record could not be re-read (Cloudflare block, not bypassed).
  Remains an open owner decision.

## Discovery and gates

* Pool: Roster72's identity-gated pool of 348, minus the 30 frozen and shipped last cycle = **318**; no new brainstorm was needed
  (pool above the 140-200 target). Re-gated against the new exclusion index (982 production people, 215 non-production candidate
  files).
* Repository identity gate: 318 probes, **0 hard duplicates**, 6 review-tier, all `different_person` (Ahmed Zaki Pasha / Hassanein Bey,
  Alice Hamilton / Alexander Hamilton, Amanullah Khan / Amir Kabir, Julia Morgan / J. P. Morgan, Maggie L. Walker / Madam C. J. Walker,
  Soraya Tarzi / Mahmud Tarzi; `dispositions73.json` in the scratch folder). Backlog check: **0 collisions**.
* **Historical attribution** (frozen 30): 26 `attributable`, 4 `limited_but_usable` (Benz, Digby, Rossetti, Ogata Koan). No pre-modern or
  legend-heavy figure was shortlisted.
* The ~129 older backlog candidates that are `evidence_approved` with held portraits were not used: recovering them needs an owner
  decision (carried since Roster70).

## Portrait preflight

* Stage A reused the Roster72 Commons scan (280 of 318 with a named open-looking lead). Stage B ran in two rounds: **98 candidates**
  (51 + 47; 70 women). Round one yielded only 19 viable, so a second round of 47 was added before freezing. Overall **49 viable**
  (11 strong / 38 plausible). Most failures were unknown photographers, jurisdiction-only tags, bot-walled holders, or holders that
  charge or require permission.
* Native American, First Nations and Native Hawaiian sitters were not shortlisted.
* **`ROSTER73_FROZEN_30`** (declared 2026-12-05, immutable): 8 building / 9 arts / 4 science / 9 leadership, 19 women, lead grades
  **strong 10 / plausible 20**. Science had only four viable candidates; the group split follows viability, not the earlier 8/8/7/7.

| Stage B lead grade | Frozen | Shipped | Held |
|---|---|---|---|
| strong | 10 | 10 | 0 |
| plausible | 20 | 18 | 2 |
| **total** | 30 | **28** | **2** |

Initial portrait lead survived for 14 of 30; 16 were replaced or re-sourced after verification.

## Composition (28 shipped)

Building 7, arts 9, science 3, leadership 9. **18 women, 10 men.** Regions: North America 11, Western Europe 9, East Asia 4, Latin America 2,
South Asia 1, Central Europe 1. **Only 7 of 28 are from outside Europe and North America** (Roster72: 12 of 29). The pool's non-Western
candidates again mostly lacked an open, holder-verified portrait route, and every viable non-Western candidate was frozen. Science is
thin (3) for the same reason. Fewer than the philosophy aims for; recorded, not hidden.

## Research, scoring and review

* 30 researchers' handbacks, final before the lock: 245 initial rows, **243 final** (2 removed: Latimer, Stopes), **0 raised**; 212 scores
  and 218 confidences lowered by researchers, **160 concentration corrections**.
* Lead review: four further downward corrections (`RUBRIC_CORRECTION`), none raised: Lottie Dod cross-domain range 76/0.62 documented
  -> 70/0.56 (the rationale says the range is within sport), Isadora Duncan impact motivation 78/0.62 documented -> 74/0.58, Lucretia
  Mott conflict tolerance 78/0.60 -> 74/0.56 and impact motivation 78/0.58 -> 74/0.54 (one reference-biography family). No row is above 78.
* Major Achievement gate passed for all 30 (first card states the defining contribution). All editorial prose is plain-style Korean, with
  no raw attribute ids.

## Historical complexities

**Published (9):** Jack Johnson (1913 Mann Act prosecution and 2018 pardon; reported 1910 beating of Etta Duryea, with the couple's own
fall account), Bert Williams (blackface and the competing readings), Verney Lovett Cameron (travel with slave-trading caravans, his
own account), Isadora Duncan (racial language in *My Life*, Gittinger's reading), Paul Laurence Dunbar (the January 1902 assault on
Alice Dunbar per the National Park Service; Wiggins 1907 omits it), Marie Stopes (compulsory-sterilisation advocacy in *Radiant
Motherhood*), Bhikaiji Cama (1911 incitement quoted by the adversarial 1918 Sedition Committee report; authorship of the April article
not stated), Millicent Fawcett (1901 camps commission, the African camps not visited), Princess Isabel (the limits of the Golden Law for
the freed). Each names who reports what and separates established facts from interpretations; `editorialLock.ts` verifies them with
`--allowed-extra-keys`.

**Intentionally omitted (reasons in handbacks):** Akeley (the porter and blackface claims rest on one unsourced press paragraph), Digby
(one hostile second-hand allegation), Kishida (one rhetorical use of a derogatory term), Takuboku (debts already carried by a lowered row;
only second-hand reviews read), Mott (sources contradict on the 15th Amendment; the lead found no established harm), Woodson, Tanner,
Rossetti, Beach, Galindo, Tsuda Sen, af Klint, Inglis, Hamilton, Dod, Masaryk, Miyazawa, A. Johnson, Latimer, Benz and Ogata Koan.
**Owner calls:** Takuboku's debts note and the Mott neutral sentence were left unpublished; the Cama and Fawcett notes rest partly on
sources the researchers could not read in full (Laursen's article, the 1902 report).

## Korean display names

Established 1 (Rossetti), authoritative label 18, **transliteration 11 flagged for review:** 델리아 에이클리, 버니 러빗 캐머런, 제인 디그비,
헨리 오사와 태너, 엘시 잉글리스, 마리 스톱스, 밀리센트 포셋, 기시다 도시코, 비카이지 카마, 앨리스 마사리크, 에르밀라 갈린도. Isabel's
Wikidata label carries the title (브라질 황태녀 이자베우). Variants noted for Duncan (이사도라 던컨), Dunbar and Ogata.

## Final portrait review

* **Replaced after the lead's contact-sheet review:** Miyazawa Kenji (the first NDL photo was a distant figure with the face hidden; the close
  seated frontispiece from the same NDL entry replaced it) and Amy Johnson (the State Library of NSW Hood plate had an unresolved creator,
  Sam Hood d.1953 vs Ted Hood, and an unverified US status, so it was replaced by the State Library of Queensland copy of a plate first
  published in *The Queenslander*, 5 June 1930, a lightly blurred halftone).
* **Held (portrait only, research kept, no substitute):** Bertha Benz (no holder record for the c.1871 Buhler photograph; no usable pre-1931
  publication found after a bounded retry) and Ogata Koan (the only likeness is a posthumous painting at a centre that prohibits
  unauthorised reproduction; no request was sent).
* **Kind:** 27 `likeness`, 1 `historical_depiction` (Carter G. Woodson, the 1943 Charles Alston drawing; the NARA record does not say if
  Alston was an Office of War Information employee, so its hold risk is medium).
* **Caveats shipped, not hidden:** small or soft files for Hilma af Klint (269x360), Bhikaiji Cama (314x450), Alice Masaryk (333x465) and
  Lewis Latimer (a microfilm halftone); the Bert Williams sitter rests on Harvard's catalogue title and a face match; Tsuda Sen's and
  Ishikawa Takuboku's NDL lettering was not readable; Christina Rossetti's route is age-based and the National Portrait Gallery's Elliott &
  Fry print was bot-walled and unread; Marie Stopes' LOC Bain frame has no documented first publication; Alice Hamilton the same; the
  Hermila Galindo and Princess Isabel holder terms were unread; Internet Archive scans were never treated as a rights basis.

## Editorial lock

`ROSTER73_RESEARCH_AND_EDITORIAL_LOCKED` declared 2026-12-06 18:47 UTC: 88 files (30 candidates, drafts and 28 portraits).
`editorialLock.ts verify`: **0 problems** (28 shipped people, after wiring and the nine hand-added Complexities keys).

## Wiring

`wireRoster.ts` only: `--generator-only`, generator run, then the full plan with `--write`; a second dry run was a **no-op**. 982/981/114/1177.
The nine Complexities notes were added by a script that refuses to run if its input hash changed. `audits/roster73.test.ts` carries the
portrait-only hold assertions (Benz, Ogata Koan), the nine-note audit, the four lead corrections and the Woodson portrait kind.

## Taxonomy, eligibility, categories

* Directory field `theater` (used by three people) curated into Arts & culture with EN/KO labels ("Theater" / "연극"); no candidate
  classification was narrowed.
* Eligibility_v2: **0 of 28 eligible**, no rescue. Match-eligible stays 114.
* Production categories (a person can count in more than one): science 408 / arts 375 / leadership 235 / building 300, as
  `categoryCounts.ts` prints. Visible: science 408, arts 375, leadership 234, building 299.

## Validation (final code)

`tsc --noEmit` clean; `validateCandidates` 0 errors, 0 warnings; full Vitest **11161/11161** (107 files); calibration twice identical (and
identical to Roster72, pool unchanged); clean `next build --webpack` **1988/1988** pages; focused Playwright **178/178** (Person, Editorial,
Directory, Compare, Trait Explanation; not the full suite); 375px EN/KO QA **56 pages, 0 problems**, 28/28 portraits 200, held pages 404;
Directory search 56 checks, 0 problems. **Source links** 266 unique URLs: 253 x 200, 12 x 403 bot walls, 1 x 202 (PubMed), **0 broken**.
**Scoring lock**, run after the implementation commit `3cb0816`: **1177** committed candidate files checked, **0 flagged**; legacy 22 covered, **0 flagged**.

## Process notes

* No message, request or form was sent to any holder, family or institution. Bot checks were not bypassed.
* Agents hit 5-hour limits repeatedly (research on 8 of 15 pairs was resumed from saved files); nothing was lost.
* Vercel retention settings and billing untouched; one push at the end.

## Not done

No scale checkpoint, no legacy remediation or raw-id cleanup, no scoring, eligibility or matching change, no portrait recovery for older
backlog holds, no Roster72 content change, Roster74 not started. Open owner decisions: BnF commercial-reuse terms behind the Milliat and
Mills portraits, Roster71's Internet Archive based portraits, the older backlog portrait-recovery question, the unpublished complexity notes
named above, and David Unaipon (held).

## Pre-merge review (done at the start of the Roster74 cycle, 2026-12-07)

PR #90 was re-read before merging; two notes and two portrait licences were corrected on this branch (one extra commit, tests and lock re-run).

* **Bhikaiji Cama note, corrected.** The 1918 Sedition Committee report (full OCR read, paragraph 152 checked against the page image) calls it "Madame Cama's paper
  called Bande Mataram" and does not say who wrote the April 1911 article (the note was right on that). For July 1911 it says "Madame Cama tried to show" that the
  assassinations accorded with the Gita, but the passage it then quotes does not mention the Gita, so "herself argued" was too strong; the note now uses the report's
  own verb and says the quoted passage lacks the Gita. The 2020 *History Workshop Journal* article was not read (bot wall; abstract only); the note does not claim it.
  Sources conflict on who edited the paper; the note says she launched it with Har Dayal, as the first achievement card already did.
* **Millicent Fawcett note, corrected.** The commission's own General Report (UCT scan, paragraphs 1-40 read, per-camp reports by heading) and Hobhouse's 1902 book
  were read; both added as sources (`src_fawcett_ladies_report`, `src_fawcett_hobhouse_1902`). Findings: it upheld much of Hobhouse's account and its recommendations were
  adopted; the report itself attributes part of the mortality to the inmates' habits and home remedies (so this is the commission's own conclusion, which Hobhouse called
  unfortunate in 1902, not only a later gloss); every camp report read is for a burgher camp and Hobhouse and the editors (citing Krebs 1992 and Lally 2015, unread) say
  the African camps were not visited; "fortune of war" is from her 4 July 1901 article. "Never changed that view" is now attributed to the editors, tied to the 1929
  letter to the *Times Literary Supplement*, and "critics then and since" was replaced by the named critics. Krebs, Lally, Strachey, the TLS letter and Britannica were not read in this pass.
* **Other seven notes** (Johnson, Williams, Cameron, Duncan, Dunbar, Stopes, Princess Isabel): checked against each handback's confirmed/disputed evidence; no change.
* **Carter G. Woodson portrait** (1943 Alston drawing, NARA 535622, series creator the OWI News Bureau): the rights basis is inferential, roughly 70-80% on employment alone.
  NARA records no restriction and no copyright statement; "Alston for OWI" and NARA's blog ("hired"), the African American National Biography via the LC name authority
  ("began working for the U.S. OWI as an illustrator", 1942) support employee status, but no personnel or contract record was found and the Archives of American Art oral
  history was bot-walled. No better rights-clear Woodson portrait exists (alternatives are weaker: a 1923 yearbook photo with a dead holder link, an NPS 1915 photograph
  and a UMass c.1920 print with unresolved rights). **Kept, with the licence text rewritten** to "treated as a U.S. government work, not a conclusive copyright determination".
  This remains an owner decision.
* **Galindo, Princess Isabel, Rossetti, Stopes, Hamilton:** re-checked, all kept. Galindo: US basis sound (1917 magazine page), no CEHM Carso terms found, Mexican status
  unconfirmed. Isabel: Pacheco died 1912, expired in the US and Brazil, BNDigital terms still unread. Rossetti: nothing contradicts public domain; Elliott died 1903.
  Stopes and Hamilton: Bain press photographs with LC "no known restrictions", first publication undocumented; Hamilton's licence now reads "presumed public domain".
* **Held portraits unchanged:** Bertha Benz and Ogata Koan stay held. The BnF/Gallica commercial-reuse question behind the Alice Milliat and Florence Mills portraits is **not** resolved.
* Re-run after the corrections: `editorialLock.ts lock`/`verify` (88 files, 0 problems), full Vitest **11163/11163**, `tsc` clean, candidate validation 0 errors. Counts unchanged (982/981/114/1177).
