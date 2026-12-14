# Roster74 checkpoint

Branch `feat/roster74`. `ROSTER74_BASE_SHA` = `541a7c0070246a2275d891b25c24db602feebaf1`, the merge commit of PR #90 (Roster73), made with a normal
merge commit (no squash, no rebase) guarded by the exact reviewed head `c1b4a20a28b0367d859e120bbf946b53dc577560`; parents are `8cc4fa1`
(previous `main`) and `c1b4a20` (the pre-merge correction commit). Strategic lane **`EXPANSION_GREEN`**. Run 2026-12-07 (start), paused on the
weekly usage cap, resumed and finished 2026-12-13. **Production crosses 1,000 in this PR: 1,011.**

## Result

| | Before (main, `541a7c0`) | After (this branch) |
|---|---|---|
| Production | 982 | **1011** (+29) |
| Directory-visible | 981 | **1010** |
| Match-eligible | 114 | **114** (0 of 29 eligible) |
| Candidate JSON | 1177 | **1207** (+30) |
| Static pages | 1988 | **2046** (= 2 x 1011 + 24) |
| Above 1000 | 18 short | **11 above** |

30 frozen, **29 shipped, 1 held** on portrait rights. Cumulative Roster33-74: **786 shipped, 0 eligible**. Roster75 not started.

**The 1,000-person scale checkpoint is due after this PR merges and the production deployment is verified.** It was not run here. Its scope (a separate
task): production/Directory/eligible counts and tier distribution against 1,000, region/category/gender balance of the whole roster, build time and
output size and deployment-storage trend against the baseline below, Directory and Compare performance at 4-digit size (including the 1010 count display),
scoring-lock and raw-id ratchet status, and the open portrait-rights questions.

## Roster73 merge gate (PR #90)

* Rechecked before merging: open, non-draft, CLEAN, 0 behind main, Vercel SUCCESS, 0 unresolved threads; after the corrections commit `c1b4a20`
  the exact new head was re-verified (Vercel SUCCESS on that head) before `gh pr merge --merge --match-head-commit`. Merge `541a7c0`; production deployment
  of that merge verified live at 982/981/114 before discovery.
* The pre-merge review findings and their final dispositions are recorded in `docs/checkpoints/roster73.md` ("Pre-merge review"): Bhikaiji Cama and
  Millicent Fawcett notes corrected against the 1918 Sedition Committee report and the 1901 Ladies' Committee report/Hobhouse; the other seven notes consistent;
  Carter G. Woodson drawing kept with softened licence wording (still an **owner decision**); Hamilton licence reworded; Galindo, Isabel, Rossetti, Stopes
  re-checked and kept; Bertha Benz and Ogata Koan stay held; the BnF Agence Rol commercial-reuse question (Alice Milliat, Florence Mills) is **still open**.

## Discovery and gates

* Backlog-first: the proposals and every prior roster, backlog and hold were excluded (3,548 names, 1,199 exclusion records) before any new search.
  Five discovery agents (D1 East/Southeast Asia, D2 West Asia/Africa/Latin America, D3-D5 further regional and field sweeps; 204 proposals) fed a
  resolved pool of **201**, **199** after the identity gate.
* Identity gate (`identityGate.ts`, QID plus name/alias probes): 201 probes; 2 hard duplicates removed (Marie Stopes and Florence Sabin were already in
  production under other slugs); 3 names needed adjudication and were all `different_person` (Muhammad Alim Khan, Malkom Khan vs Amir Kabir; Mizoguchi
  Kenji vs Miyazawa Kenji); 0 blocked uncertain. Thirteen suspect QID matches (life-date or non-human mismatches) were dropped rather than trusted.
  Aref Qazvini's QID was found after freezing (Q2654962) and re-run through the gate: clean.
* Portrait-route-first search (to correct the last two cycles' Western/male skew without lowering rights standards): Stage A graded the 199-candidate pool
  by an open, holder-verifiable portrait route; **Stage B** (two agents) deep-checked **40** (32 strong, 8 plausible). African, North African and Central
  Asian open routes were again scarce; D2 over-proposed Chilean figures.

## Frozen 30 (`ROSTER74_FROZEN_30`, declared 2026-12-07; no substitutions)

* **Building (7)**: Hirooka Asako, Hattori Kintaro, Dorabji Tata, Ganga Ram, Tjong A Fie, Margaret E. Knight, Sven Hedin.
* **Science (9)**: Kuroda Chika, Makino Tomitaro, Eloisa Diaz Insunza, Upendranath Brahmachari, Tawfiq Canaan, Mary Putnam Jacobi, Yamei Kin,
  Esther Kim Pak, Carl Christian Reindorf.
* **Arts (6)**: Miura Tamaki, Sadayakko, Aref Qazvini, Vicente Huidobro, Niko Pirosmani, Louisa May Alcott.
* **Leadership (8)**: Hani Motoko, Hitomi Kinue, Abala Bose, Zhang Boling, J. E. Casely Hayford, John Tengo Jabavu, Haji Agus Salim, Mustafa Kamil.

Target was 8/8/7/7; actual is 7/6/9/8 (the portrait-first filter favoured science and leadership). Three Roster73 reserves with finished Stage B
preflights (Knight, Hedin, Alcott) are in the frozen 30. Lead grades at freeze: 20 strong, 10 plausible.

## Portrait review

* **29 shipped, all `likeness`** (no historical depiction); files are cropped but never upscaled; all 29 render and return 200 on production build.
* **Held: Margaret E. Knight** (portrait only). The only captioned image is the 1912 Boston Sunday Post halftone, available only as a NewspaperArchive.com
  scan whose terms say its content "belongs solely to us, even when it is in the public domain" and allow only personal non-commercial use. Bounded retries
  (Commons category, Internet Archive, Smithsonian, Lemelson) found no independent copy. She stays in `data-pipeline/candidates` as `portrait_pending`,
  evidence complete, rows kept, absent from production (404 EN/KO). The underlying 1912 US newspaper page is public domain by age, so accepting the Commons copy
  despite the aggregator's terms is an **owner decision**; it was not taken.
* Age-based or "no known restrictions" bases are worded as the holder's statement or an age assessment, never a conclusive determination: the Library of
  Congress Bain portraits (Yamei Kin, the standard Bain stamp on the negative is not a rights claim), the Warren carte de visite (Alcott; sitter identified by a
  pencil notation and the Library's cataloguing; LOC pages are bot-walled so the JSON endpoint was read), Jacobi (1897 *American Women* plate, photographer
  "Wilhelm, New York"; the LOC copy is "rights not evaluated" and was not used as a basis), Esther Kim Pak (undated booklet portrait, "presumed US public domain"),
  Tawfiq Canaan (LOC "no known restrictions").
* Notes for review: Hani's portrait shows her looking to the side, and the researcher noted her eyes appear closed (an alternative 1937 Commons file was not verified); Pirosmani's file is small
  (265 x 410, shown at native size); Salim's holder says "Rechtenvrij", not CC0; Hedin's is a Florman 1889 carte de visite with his signature.
  Internet Archive page scans remain a source for the image but never the rights basis (Jacobi's rights rest on the 1897 publication).

## Composition (29 shipped)

* **Gender**: 12 women, 17 men (41%), against 13/30 frozen (Knight held).
* **Region by repository code**: East Asia 11, South Asia 6 (including two Southeast Asians, since the repository lumps them; by nationality: South Asia 4,
  Southeast Asia 2), Sub-Saharan Africa 3, Latin America 2, West Asia 2, North America 2, Western Europe 1, Central Asia 1, North Africa 1. **26 of 29 are from
  outside Europe and North America** (Roster73 had 7 of 28).
* **Category**: science 9, leadership 8, building 6, arts 6.
* **Quality mix**: 20 strong, 9 plausible lead grades. Shortfalls: no figure from Oceania; Africa is Ghana (2), South Africa and Egypt only;
  the Chile concentration in D2 was cut to two people (Diaz, Huidobro).

## Research, scoring and review

* Current rubric unchanged, downward-only. 30 candidates, **274 initial rows, 272 final** (2 removed: Hirooka, Kamil), **0 raised**; 219 rows touched, 212 scores
  lowered, 215 confidences lowered, 7 evidence types lowered; **95 concentration corrections** (behavioural detail traced to one source family). No lead
  `RUBRIC_CORRECTION` lowerings were needed beyond the researchers' own.
* Shipped: 267 scored rows over 29 people. None is match-eligible (the 114 are unchanged), so no matching behaviour changed and no calibration data moved.
* Major Achievement gate: every shipped person has a canonical-significance source and three achievements, two moments and a turning point, bilingual.
* Researchers' recommendations were not auto-accepted: the lead rewrote two turning-point interpretations (Mustafa Kamil, Tawfiq Canaan) that cited an
  `adaptability` row removed by self-calibration or never scored, now tied to `resourcefulness` and `persistence`, then re-locked.
* Not read, stated as limits: Bahl and Simeon on Tata; Al-Liwa and modern scholarship on Kamil; Canaan's 1936 pamphlet; Petroski and the 1913
  Times piece on Knight; Bittel on Jacobi; Alcott biographies after Cheney.

## Historical Complexities

Published (7, each one note naming who reports what, EN and KO, from the person's own sources, no attribute ties): **Hattori Kintaro** (auditor of the Chosen
Kogyo company; the source records his office, not his personal role), **Hani Motoko** (1938 national-savings committee, Beijing school; historians differ),
**John Tengo Jabavu** (support for the 1913 Natives Land Act; Plaatje's allegations attributed to Plaatje), **Tjong A Fie** (opium and gambling farms, a Dutch
socialist's 1913 observation, 1920 parliamentary criticism and a defence), **Vicente Huidobro** (1926 relationship with the teenage Ximena Amunategui; accounts
differ on her age, Federico Schopf writing of a fifteen-year-old), **Haji Agus Salim** (1915 police-informant tie: Chiara Formichi, corroborated by a 1996
McGill thesis whose footnoted sources were not read), **Sven Hedin** (support for Germany and the Nazi regime, the Foundation's account of his objections and later positions, and a
reference biography's report of his interventions, uncorroborated figure kept out). Agent recommendations were advisory; these seven are the lead's decision
and remain open to the owner (`complexities74.json`, hash recorded at lock time).
Omitted with reason (23, including held Knight): the researchers found nothing established, a single hostile or polemical source (Mustafa Kamil, Aref Qazvini), a disputed
allegation without established conduct (Brahmachari, Makino), a hedged news quotation (Yamei Kin), a contested professional position of her era on a single
secondary source (Jacobi's vivisection address, Zhang Boling's student discipline, Diaz's degeneration language), or a contested courtroom detail not stated
as fact (Knight). These are candidates for a later owner-approved pass.

## Final pre-merge review (2026-12-13)

* **Huidobro note narrowed.** Federico Schopf gives her age as fifteen but does not name her in that sentence; other accounts give fourteen or sixteen.
  The note now says she was a teenager and that accounts differ. The 1926 meeting and the 1929 Muslim-rite marriage are in the Memoria Chilena
  chronology; the flight and family recollections also appear in the Atenea reprint.
* **Agus Salim note corroborated.** Chiara Formichi (KITLV Press, 2012) states independently that he joined Sarekat Islam in 1915 as an informant for the
  colonial secret police and soon converted to its cause; added as `src_salim_formichi`. The thesis detail about ending the relationship remains attributed to the thesis.
* The other five notes were spot-checked against the saved source passages (company history, Hani study, Feinberg, Buiskool with van Kol, Hedin
  Foundation): no change. The Tjong A Fie note still rests on one modern scholar quoting contemporary critics.
* Holder statements re-checked: the Nationaal Archief record gives the rights holder of the Salim photograph as "Rechtenvrij"; the saved Library of
  Congress record for Yamei Kin says "No known restrictions on publication". Both are institutional statements, not independent copyright determinations.
* Editorial lock re-run after the source addition: 89 files, 0 problems. `peopleIndex.generated.ts` regenerated byte-identically; its order and content
  equal `buildPeopleIndex(SEED_PEOPLE)`.

## Korean display names

16 transliterations, 7 established, 7 authoritative labels (Wikidata ko label or Korean Wikipedia title). Plain style, no polite endings. Examples to confirm
if the owner prefers Sino-Korean readings: 야메이 킨 (Chinese name Jin Yunmei), 장보링, 총아피, 아레프 가즈비니. Directory search was checked for the
canonical name and the Korean name of every shipped person in both locales, plus separator-insensitive and decomposed-Hangul variants: **65 checks, 0
problems**; Knight is not discoverable.

## Editorial lock

`editorialLock.ts lock` (89 files: 30 candidates, 30 drafts, 29 portraits) declared `ROSTER74_RESEARCH_AND_EDITORIAL_LOCKED` after the lead review. Re-locked once
after the two turning-point corrections above, before wiring. `editorialLock.ts verify` after wiring and the seven hand-added Complexities keys:
**0 problems** (`--allowed-extra-keys` for the notes).

## Wiring

`wireRoster.ts` only: `--generator-only`, generator run, then the full plan with `--write`; a second dry run was a **no-op**. 1011/1010/114/1207. Complexities notes
added by a locked-hash script after wiring (the tool writes only the three core sections). The roster audit skeleton gained hold and Complexities assertions
(392 tests in `roster74.test.ts`).

## Taxonomy, eligibility, categories

* Primary-occupation `journalist` reached the roster for the first time (Mustafa Kamil), so the localisation guard required `occupation.journalist`; added as
  "journalist" / "언론인". No other taxonomy label was missing; no candidate classification was changed or deleted.
* Eligibility: 0 of 29 newly eligible; manifest 114. `categoryCounts.ts`: production science 421, arts 388, leadership 250, building 307; Directory-visible leadership 249, building 306.
* **Tooling fix needed at the 1,000 milestone**: with 1,011 entries the single array literal in `peopleIndex.generated.ts` failed `tsc` with **TS2590**
  ("union type too complex"). `generatePeopleIndex.ts` now emits typed chunks of at most 250 entries (five at this size: 250, 250, 250, 250, 11) spread into the same exported `PEOPLE_INDEX`
  (public type and order unchanged). A future cycle will need to watch the compile time of this file.

## Validation (final code)

`tsc --noEmit` clean; `validateCandidates` 0 errors, 0 warnings; full Vitest **11555/11555** (108 files); raw-id ratchet and control-character
guard are part of that suite (189 people / 480 locale texts preserved, no new leak); calibration run twice, byte-identical; clean `next build --webpack`
(no `.next`) **2046/2046** pages in **100 seconds**; focused Playwright **178/178** (Person, Editorial, Directory, Compare, Trait Explanation; not the full
suite); 375 x 812 EN/KO QA of every shipped profile: **58 pages, 0 problems** (route 200, name, first Achievement card, Complexity note where published, attribution
and licence, portrait loaded, no raw attribute IDs, no horizontal overflow, no console errors), portraits **29/29** 200, held page **404 in both locales**.
The Directory shows the count as **1010 people / 1010명** with no thousands separator (the existing format; no wrapping check beyond the search results).

**Build/deployment-storage baseline for the milestone checkpoint**: clean build 100 s on this machine; `.next` output **1,152 MB** (server 400 MB), 2,035 HTML
files; `peopleIndex.generated.ts` 1.17 MB; static pages 2046. Vercel retention, billing and protected deployments untouched.

**Source links**: 223 unique URLs: 211 x 200, 12 x 403 (britannica.com 4, loc.gov 3, europepmc.org 2, dawn.com, chemistryviews.org, nytimes.com: bot walls, not
bypassed), **0 broken**, no 404/429/5xx/timeouts.
**Scoring lock**, run after the implementation commit `ee6d7ba`: **1207** committed candidate files checked (committed = on disk), **0 flagged**; legacy 22 covered, **0 flagged**.

## Process notes

* No message, request or form was sent to any holder, family or institution; bot checks and CAPTCHAs were not bypassed; Internet Archive scans were never a rights basis.
* The cycle paused for five days on the Pro-plan weekly cap with 27 of 30 profiles saved to disk; nothing was lost, and the last three were researched on resume.
* Two builds were accidentally started at once (a kill command was missing); both were stopped, `.next` was removed and one clean build was timed.

## Not done / open for the owner

* The 1,000-person scale checkpoint (due after this PR merges and production is verified); Roster75.
* Owner decisions still open: BnF Agence Rol portraits (Milliat, Mills); Carter G. Woodson's Alston drawing basis; the NewspaperArchive-held Knight image;
  Roster71's Internet Archive based portraits; the older backlog portrait-recovery question; the unpublished complexity notes above; David Unaipon stays held.
* Unverified side observation, not ours to change: the existing Kuroda Seiki portrait text may misread an NDL source code ("ooc").
* Next cycle recommendation: begin with the scale checkpoint, then a Roster75 that continues portrait-route-first search for Africa, Oceania and Central Asia
  and keeps the women's share at or above 40%.
