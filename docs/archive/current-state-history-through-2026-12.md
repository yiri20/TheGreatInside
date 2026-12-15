# Current-state history through 2026-12

> Archived from `docs/context/CURRENT_STATE.md` on 2026-12-14, when that file was compacted.
> Everything below the line is unchanged and is **not current**: counts, branch rows, test figures and
> "unmerged" wording describe the time each note was written. For current facts see
> [`CURRENT_STATE.md`](../context/CURRENT_STATE.md). Links to sibling files such as `TESTING.md`
> refer to `docs/context/`. The linked `scalability-audit-2026-09.md` was never committed.

---

# Current state

**Authority for volatile facts below**: where a live tool/audit exists, it
is the source of truth, not this file's cached number. Re-run the tool if
the task depends on an exact current figure.

**Top summary, 2026-12-14 (release after the 1,000-person checkpoint)**: PRs #92-#96 are merged; the app is at `7aabef9` (PR #96), deployed and checked on thegreatinside.com in EN and KO. Production **1011**, directory-visible **1010**, match-eligible **114**, candidate JSON **1207** (Roster74, PR #91, was the last roster; Roster75 not started). No scoring, matching, calibration, eligibility or roster data changed in this release. Classification **EXPANSION_GREEN** (technical).

- **Explore Your Matches (PR #96)**: Results lists all 114 eligible people with area, era, region and name filters; ranking and percentages are unchanged; filters are not kept in the URL. It costs about 0.15 s of hydration on Korean at 4x CPU (`docs/checkpoints/match-explorer.md`).
- **Speed and accessibility (PR #94)**, fixing the checkpoint's findings: the Directory redraws in batches (much shorter freezes; by that PR's own measurement the full list takes about 1.1-1.7 s to finish at 4x, against 0.2-0.4 s before), a tokened Compare page is about 180 KB (was about 1.1 MB), unstyled links are readable in dark mode, and the result count is announced (not tried with a real screen reader).
- **Matching pool (PRs #93 and #95, documentation only)**: 897 of 1,011 profiles cannot be matched, mostly because of the research procedure; no threshold change is recommended. Deeper research made 4 of 8 sampled people eligible; a repeat scoring also gave 4 but two verdicts changed, so by its own rule the test cannot support a decision. None of its scores are in production.
- **Open, owner's call**: the Kuroda Seiki portrait text overstates an NDL rights code; BnF commercial terms must be settled before any monetization; Vercel usage was not verified (sign-in required); David Unaipon stays held. Full checkpoint record: `docs/checkpoints/1000-person-performance.md`.

**Superseded Roster73 note (2026-12-06)**: production **982**, directory-visible **981**, match-eligible **114** (unchanged), on `main` since PR #90 merged (`541a7c0`). **Correction: Roster72 PR #89 is merged** (`8cc4fa1`, 2026-12-05) and Roster71 PR #88 is merged (`041caf4`); older paragraphs below that call them unmerged are outdated. Latest roster: **Roster73**: 30 frozen (8 building / 9 arts / 4 science / 9 leadership; Stage B lead grades strong 10 / plausible 20, from a two-round preflight of 98 candidates of which 49 were viable), **28 shipped, 2 held on portrait rights** (Bertha Benz: no holder record for the only photograph; Ogata Koan: the only likeness is a posthumous painting at a centre that prohibits unauthorised reproduction), 0 of 28 eligible; 18 of 28 shipped are women, only 7 are from outside Europe and North America (open holder-verified portrait routes for non-Western sitters were again scarce). Nine Complexities notes were published (Johnson, Williams, Lovett Cameron, Duncan, Dunbar, Stopes, Cama, Fawcett, Princess Isabel); omitted ones are recorded in the checkpoint. Directory field `theater` curated. Candidate JSON **1177**, distance to 1000 **18**, classification **EXPANSION_GREEN**; the ~1000 scale checkpoint is not yet due. Open, owner's call: BnF commercial-reuse terms behind two Agence Rol portraits, Roster71's 13 Internet Archive based portraits, the older backlog portrait-recovery question, unpublished complexity notes named in the checkpoint; David Unaipon stays held. Roster74 not started. Full record: `docs/checkpoints/roster73.md`.

**Superseded Roster72 note (2026-12-02)**: production **954**, directory-visible **953**, match-eligible **114** (unchanged), on `main` since PR #89 merged (`8cc4fa1`). **Correction: Roster71 PR #88 is merged** (`041caf4`, 2026-12-01); the older paragraphs below that call it unmerged are outdated. Latest roster: **Roster72**: 30 frozen (8 building / 8 arts / 7 science / 7 leadership; Stage B lead grades strong 2 / plausible 28), **29 shipped, 1 held on portrait rights** (Isabelle Eberhardt: the photographer's dates and the holder record are unresolved), 0 of 29 eligible; 18 of 29 shipped are women, 12 are from outside Europe and North America (fewer than Roster71: the pool's non-Western candidates mostly lacked an open portrait route). Three Complexities notes were published (Edib Adivar, Yoshioka, Mongkut); the others considered are recorded as intentionally omitted in the checkpoint. Candidate JSON **1147**, distance to 1000 **46**, classification **EXPANSION_GREEN**; the ~1000 scale checkpoint is not yet due. Directory field `performing_arts` curated. Internet Archive scans were not treated as a rights basis. Open, owner's call: Garrett Anderson and Richards complexity notes left unpublished, Roster71's 13 Internet Archive based portraits (`docs/checkpoints/roster71.md`), the BnF commercial-reuse terms behind two Agence Rol portraits; David Unaipon stays held. Roster73 not started. Full record: `docs/checkpoints/roster72.md`.

**Superseded Roster71 note (2026-12-01)**: production **925**, directory-visible **924**, match-eligible **114** (unchanged) on the unmerged `feat/roster71` branch (PR pending; `main` is at 897/896/114, the PR #87 merge `0e6b61b`, until it merges; PR #87 is merged and verified in production). Latest roster: **Roster71**: 30 frozen (8 building / 8 arts / 7 science / 7 leadership; Stage B strong 9 / plausible 21), **28 shipped, 2 held on portrait rights** (Mirza Fatali Akhundov, Andres Manuel del Rio), 0 of 28 eligible; 14 of 28 shipped are women and 19 are from outside Europe and North America. Candidate JSON **1117**, distance to 1000 **75**, classification **EXPANSION_GREEN**; the ~1000 scale checkpoint is not yet due. Directory fields `history` and `economics` added. New tool `src/dev/roster1000/editorialLock.ts` checks wired text against locked drafts. Open, owner's call: complexity notes drafted but not published, and the Internet Archive reading behind 13 portraits (`docs/checkpoints/roster71.md`); David Unaipon stays held. Roster72 not started.

**Superseded Roster70 note (2026-11-29)**: production **897**, directory-visible **896**, match-eligible **114** (unchanged), on `main` since PR #85 merged (`a2beba5`). Latest roster: **Roster70**, a source-led global cycle: 30 frozen (7 building / 8 arts / 7 science / 8 leadership; Stage B strong 10 / plausible 20), **27 shipped, 3 held** (Candido Rondon and Joaquin Torres Garcia on portrait rights; David Unaipon on Indigenous cultural permission), 0 of 27 eligible; 16 of 27 shipped from outside Europe and North America, but only 4 women of 30 frozen. Candidate JSON **1087**, distance to 1000 **103**, classification **EXPANSION_GREEN**. Juan Luna's profile mentions the 1892 killings (a sourced Complexities entry naming both accounts). Pelli's portrait licence was corrected to CC BY-SA 2.0 and the Hikmet and Yoshida credits completed. Open, owner's action: the drafted and unsent State Library Victoria permission question (Unaipon) and Deutsche Fotothek online-use notice (Hikmet). Korean-name Directory search was fixed by PR #86 (`d68fa94`). Compare-switcher Korean names, space/hyphen/period-insensitive and decomposed-Hangul search, and the Directory's filtered total (now out of 896) were fixed by PR #87, since merged (`0e6b61b`) and verified in production (`docs/checkpoints/korean-search-consistency-after-pr86.md`). Full record: `docs/checkpoints/roster70.md`.

**Superseded Roster69 note (2026-11-24)**: production **870**, directory-visible **869**, match-eligible **114** (unchanged) on the unmerged `feat/roster69` branch (PR pending; `main` is at 844/843/114, the Roster68 merge `f8c9298`, until it merges). Latest roster: **Roster69**, the first backlog-first pool (0 backlog collisions) and the first with a mandatory holder terms-of-use review in Stage B (strong 6 / plausible 18 / risky 6 frozen; 13 strong grades downgraded for unread or ambiguous terms): 30 frozen (8 building / 8 arts / 7 science / 7 leadership), **26 shipped, 4 held on portrait rights** (Tom Mboya, Emily Warren Roebling, M. Visvesvaraya, Fanny Mendelssohn; all four foreseeable at Stage B, no strong grade held), 0 eligible; cumulative Roster33-69: 645 shipped, 0 eligible. 16 of the 26 shipped portraits are the initial lead and 10 are replacements. Production categories now science 362 / arts 327 / leadership 178 / building 273 (the Roster68 record was corrected: post-curation science 355 / building 270). Strategic lane **~1000, now 130 people away**, classification **EXPANSION_GREEN**; the ~1000 scale checkpoint was not due and did not run. **The checked-in wiring workflow passed two-cycle acceptance** (Roster69 needed 0 tooling fixes, 0 old tests edited, second dry run a no-op). Only 6 of the 30 frozen people are from outside Europe and North America: the next pool should deliberately search for open, holder-verified routes for non-Western figures. Next recommended task: **Roster70** with the same workflow (not started). Full record: `docs/checkpoints/roster69.md`.

**Superseded Roster68 note (2026-11-18)**: production **844**, directory-visible **843**, match-eligible **114** (unchanged) on the unmerged `feat/roster68` branch (PR pending; `main` is at 816/815/114, the maintenance merge `d7ab2ca`, until it merges). Latest roster: **Roster68**, the first cycle on the checked-in wiring workflow and the first with a two-stage portrait preflight: 30 frozen (8 building / 8 arts / 7 science / 7 leadership; Stage B grades strong 18 / plausible 10 / risky 2), **28 shipped, 2 held on portrait rights** (Anna Akhmatova, Janusz Korczak), 0 eligible; cumulative Roster33-68: 619 shipped, 0 eligible. 20 of the 28 shipped portraits are the initial lead and 8 are replacements (Roster67: 7 / 20). The ~750-person checkpoint classification **EXPANSION_GREEN** stands; strategic lane **~1000, now 156 people away**; next planned scale checkpoint at about 1000 production people. `wireRoster.ts` was used for all wiring (0 old count-sensitive tests edited; two tool defects found and fixed: a `--generator-only` phase and a live-manifest-coupled test fixture). Roster68 curated `anthropology` and `aviation` Directory fields (EN/KO) and added `occupation.industrialist`. Raw-id ratchet unchanged (189 legacy people / 480 texts, 0 new). Next recommended task: **Roster69** with the same workflow (not started). Full record: `docs/checkpoints/roster68.md`.

**Superseded Roster67 note (2026-11-14)**: production **816**, directory-visible **815**, match-eligible **114** (unchanged since the 251-person checkpoint) on the unmerged `feat/roster67` branch (PR pending; `main` is at 789/788/114, the Roster66 merge `33921f2`, until it merges). Latest roster: **Roster67**, the thirteenth 30-candidate batch and the sixth selected from a portrait-preflighted pool, the first with the agent-side source-family concentration check: 30 frozen (8 building / 8 arts / 7 science / 7 leadership; preflight plausible 27 / risky 3), **27 shipped, 3 held on portrait rights** (Mahmoud Mokhtar, Feza Gursey, Te Rangi Hiroa), 0 eligible; cumulative Roster33-67: 591 shipped, 0 eligible. 7 of the 27 shipped portraits are the initial lead and 20 are replacements. Agents lowered 208 rows (150 for source-family concentration, none raised); the lead then made 19 corrections on 10 candidates (Roster66: 58 on 22). The ~750-person scale checkpoint (`docs/checkpoints/750-person-performance.md`) classified the product **EXPANSION_GREEN** and that classification stands. Current strategic lane: **~1000 expansion, now 184 people from 1000**; the next planned scale checkpoint is about **1000** production people (earlier only on a real regression). Next recommended task: the bounded maintenance PR (shared production-count constant + checked-in wiring script; Roster67 touched 44 count-sensitive files and needed 2 helper-script patches again), then **Roster68** (not started). Taxonomy note: Roster67 made `microbiology` and `psychology` (each >=2 people) curated Directory fields under `science_knowledge` with EN/KO labels (science totals are now 340 production / 340 visible); Reed and Mach keep their legitimate `fieldIds`. A raw-attribute-id editorial guard was repaired (per-roster audit regexes since Roster42 were dead) and 189 older people still render raw trait ids in interpretations (known debt, ratcheted in `editorialValidation.test.ts`). Full record: `docs/checkpoints/roster67.md`.

**Post-Roster67 maintenance (2026-11-14, `chore/roster-tooling-maintenance`; PR pending)**: no roster added, production **816** / visible **815** / eligible **114** unchanged, distance to 1000 still **184**, classification still **EXPANSION_GREEN**. The bounded maintenance task centralized current-count handling (`src/dev/roster1000/currentRosterManifest.ts` is the one pinned copy; old audits are relational/derived; 43 count-literal test files -> 0, a roster cycle now edits 3 existing files instead of 44), checked in the roster wiring tool (`src/dev/roster1000/wireRoster.ts`, dry-run by default, idempotent, never touches candidates or semantic data), and hardened/superseded the raw-id guard path (shared string-scan detector, ratchet baseline still 189 people / 480 texts, repo-wide control-character guard; the dead Roster42-66 regexes are left as historical and superseded). Next expansion task: **Roster68** (not started). Full record: `docs/checkpoints/roster-maintenance-after-67.md`.

**Superseded Roster66-era note (2026-11-06)**: Roster66 shipped 27 of 30 (762 -> 789, visible 788, eligible 114), merged as PR #80 (`33921f2`); see `docs/checkpoints/roster66.md`.

**Minimal update, 2026-10-17 (Roster51)**: the paragraph and Product-section
headline below this note are stale (they predate Roster17-51 and describe a
125-person/124-match-eligible state). Current mechanically-verified truth,
recorded here rather than by rewriting the outdated narrative that
follows (see `docs/checkpoints/roster51.md` for the full record):

- Production: **491** people. Directory-visible: **490**. Match-eligible:
  **114** (unchanged since Legacy Integrity Batch 1; nineteenth consecutive
  new-candidate cycle at 114, the diagnostic-confirmed expected pattern, see
  `docs/checkpoints/recent-cohort-matching-architecture.md`). *(These are the
  numbers on the unmerged `feat/roster51` branch, PR pending; `main` is at
  478/477/114 until it merges.)*
- Latest merged `main` SHA: `7aa323fdc7912d3f670ca13fc607dadb47bcd3ff`
  (PR #62, Roster50 merge).
- Latest roster: **Roster51 (sixteenth fresh cycle after the diagnostic: 15
  frozen, 13 shipped, 2 held** - Kurt Godel and Maryam Mirzakhani,
  evidence_approved, portrait rights unresolved; Robert Hooke (no authenticated
  likeness: a product-model question), Erwin Schrodinger, Ferruccio Lamborghini,
  Caravaggio, Henry Royce, Louis Sullivan and Beatrix Potter stay
  portrait-held), zero backlog reuse (2026-10-17; shipped 6 building_discovery
  / 6 arts_culture / 5 science_knowledge by directory taxonomy deltas; building
  stayed broad: one sport profile of six). Combined Roster33-51: 266
  new-candidate people shipped, 0 match-eligible - recorded, not
  re-investigated.
- **Direction**: continue the 250 -> 500 expansion lane; next scale checkpoint
  around 500 production people (now 491, i.e. **9 to go**; not started).
  **Roster52 is expected to be the first roster that crosses 500** (any 9 or
  more shipped from a 15-person freeze); that roster completes and merges
  normally, then roster expansion stops and hands off to the 500-person
  checkpoint. Do not run the checkpoint before the crossing is real.
- **Portrait rule (since Roster44)**: a generic Commons PD template is not
  enough when the authoritative institutional page shows a conflicting live
  copyright notice, or author and source are unknown; reconcile with concrete
  facts, choose another image, or hold.
- **Editorial significance standard active** (`docs/editorial-content.md`
  Major Achievement Selection Standard); Roster51 was its tenth cycle and the
  third with the mandatory CANONICAL SIGNIFICANCE SOURCE plus agent-level
  self-gate: 15/15 PASS; agents caught 5 first-pass top-omission failures plus
  3 novelty and 3 side-project flags, the lead found 0 new failures. New this
  cycle: an agent-level high-row self-calibration pass (agents lowered 97 of
  118 rows, close to a blanket cap, so keep it selective next cycle) and a
  brief cost cap (6-9 sources per candidate). Known non-blocking editorial
  debt: henry-ford, vincent-van-gogh, stephen-hawking (older control-sample
  failures) and raw internal ids in Rembrandt/Kubrick public source notes.
- Next recommended task: **Roster52** (same discipline and gates, workflow
  unchanged; leadership_society lowest priority; building_discovery 153 still
  the thinnest published category vs. arts_culture 179 / science_knowledge 204;
  Oceania nationals remain blocked by the missing region bucket). Legacy
  Integrity Batch 6 not started. Do not repeat the recent-cohort matching
  diagnostic without genuinely new evidence.

Superseded Roster50-era note (kept short for continuity): Roster50 shipped
15 (478/477/114), see `docs/checkpoints/roster50.md`.

Superseded Roster49-era note (kept short for continuity): Roster49 shipped
14 (463/462/114), see `docs/checkpoints/roster49.md`.

Superseded Roster48-era note (kept short for continuity): Roster48 shipped
14 (449/448/114), see `docs/checkpoints/roster48.md`.

Superseded Roster47-era note (kept short for continuity): Roster47 shipped
13 (435/434/114), see `docs/checkpoints/roster47.md`.

Superseded Roster46-era note (kept short for continuity): Roster46 shipped
14 (422/421/114), see `docs/checkpoints/roster46.md`.

Superseded Roster45-era note (kept short for continuity): Roster45 shipped
15 (408/407/114), see `docs/checkpoints/roster45.md`.

Superseded Roster44-era note (kept short for continuity): Roster44 shipped
15 (393/392/114), see `docs/checkpoints/roster44.md`.

Superseded Roster43-era note (kept short for continuity): Roster43 shipped
14 (378/377/114), see `docs/checkpoints/roster43.md`.

Superseded Roster42-era note (kept short for continuity): Roster42 shipped
14 (364/363/114), see `docs/checkpoints/roster42.md`.

Superseded Roster41-era note (kept short for continuity): Roster41 shipped
14 (350/349/114), see `docs/checkpoints/roster41.md`.

Older Roster33-era paragraph and Product-section headline below (both
now superseded by the above, kept for historical continuity only, not
rewritten in full per this session's minimal-update instruction):

Last updated: 2026-09-16 (Roster33: new-candidate roster-expansion cycle,
`feat/roster33`, unmerged — a return to the roster24-32 new-candidate lane
after Legacy Integrity Batches 1-5 (2026-09-13 -- 2026-09-14, each its own
checkpoint under `docs/checkpoints/legacy-integrity-*`) ran in between and
dropped match-eligible 127 -> 114 by honestly rescoring 13 legacy people;
that program stays paused, untouched by this cycle. Froze 15 candidates
targeting the roster's weakest interest-area pools: 6 building_discovery,
5 arts_culture, 4 science_knowledge (leadership_society not a priority).
Zero-politics screening applied to all 15 at selection (not retroactive to
the paused legacy cohort). **14 of 15 shipped** — Haruki Murakami's
evidence pack is publication-safe but no rights-clear portrait was found,
so `checkPromotionReadiness()` correctly held him on that gate alone (the
same qa_passed-but-portrait-blocked outcome as Che Guevara's roster-12
precedent). Two of the 14 (Josephine Baker, Jonas Salk) are pre-existing
`held` candidates from roster-1000/roster-19, reused and deepened rather
than freshly researched, each with a concrete blocker actually resolved
(portrait; thin evidence base). A real gap was caught mid-cycle: the first
portrait-block drafts cited plausible but unverified Commons filenames with
no actual image files saved — all 14 were re-sourced, license-verified, and
downloaded for real. All 14 non-match-eligible by design (publication
architecturally independent of `eligibility_v2`); calibration anchors came
back bit-identical to Batch-5's (zero drift, since the eligible cohort
didn't change) — `CALIBRATION_VERSION` stays `calibration_v3`. Interest
pools: building_discovery 33->39 (the weakest pool, biggest lift),
arts_culture 85->90, science_knowledge 92->99, leadership_society unchanged
at 74. Roster: **239 total / 238 default-directory-visible / 114
match-eligible** (was 225/224/114). 11 people short of the 250 milestone;
Roster34 (not started) recommended at 10-12. Full record:
[`roster33.md`](../checkpoints/roster33.md).

Last updated (superseded above): 2026-09-12 (Roster32: evidence-deepening + match-pool-balance
cycle, `feat/roster32-evidence-deepening-balance-cycle`, unmerged —
corrected after an initial pass wrongly gated publication on
`eligibility_v2`. NOT a bulk-publication batch by design: the Directory
(218/217) was growing while the match pool (127) stayed flat, so this
cycle deepened 8 existing `held` candidates with new, bounded,
source-grounded research instead of freezing new ones. Mechanically
inspected the held pool after Group-B/zero-politics exclusion and found
Building & Discovery down to exactly **one** viable candidate (Pelé) —
every other B&D-tagged held person was either Group-B (Ibn Battuta, Mary
Seacole, John von Neumann, Marco Polo) or zero-politics (Marcus Garvey).
Froze 1 Building & Discovery + 7 Arts & Culture: Pelé, Fahrelnissa Zeid,
Virginia Woolf, Matsuo Bashō, James Baldwin, Al-Farabi, George Bernard
Shaw, Pablo Neruda. **Zero politics/state/military/activist-primary people
(0/8)** — the rule governs primary product identity, not absence of any
political fact from a biography; Neruda's and Shaw's own pre-existing rows
legitimately include political/diplomatic/Fabian material, unsanitized.
New research (primary disciple records, institutional archives, scholarly
biography) mechanically added **25 rows and modified 17** (42 total
row-level changes) across the 8. A factual-gate re-verification against
the actual primary text caught a real misattribution in Bashō's draft
(fixed before staging, not after). **A second, eligibility-BLIND
publication review — reasoning from evidence quality alone, eligibility
appended only afterward — found 7 of 8 publication-safe.** Pelé,
Fahrelnissa Zeid, Virginia Woolf, Matsuo Bashō, James Baldwin, George
Bernard Shaw, and Pablo Neruda are now `evidence_approved`, published,
directory-visible, and honestly non-match-eligible (Shaw passes 2 of 4
eligibility_v2 sub-gates; Neruda passes 3 of 4, short by exactly 2
high-confidence rows — neither rescued). **Al-Farabi remains `held`** on a
concrete, unrelated defect: his existing `autonomy_need` row rests on the
same late medieval biographical-dictionary tradition this cycle's own
research found unreliable for personal-life claims about him — not a
row-count issue. Real, rights-clear portraits sourced for all 7 (one, a
Nobel Foundation Neruda photo, was caught mistagged CC-BY and rejected
after checking NobelPrize.org's own copyright policy directly); Bashō's
portrait is honestly classified `historical_depiction` (his own disciple's
painting; no photograph can exist). Full EN/KO editorial authored from
locked evidence only. **Zero newly match-eligible; interest-area category
counts unchanged** (science_knowledge 53, arts_culture 49, leadership_society
44, building_discovery 19) since none of the 7 published people are
match-eligible. Roster: **225 total / 224 default-directory-visible / 127
match-eligible** (was 218/217/127). Full record:
[`roster32-evidence-deepening-balance-cycle.md`](../checkpoints/roster32-evidence-deepening-balance-cycle.md).

Last updated (superseded above): 2026-09-11 (Roster31: fourteen-person zero-politics
production batch, `feat/roster31-fifteen-person-zero-politics-batch`
[filename preserved from the freeze target; fourteen shipped], unmerged —
same mechanical-intake discipline as Roster25-30, continuing Roster30's
hard constraint: zero political/state/military/activist-primary people.
Linus Pauling, Robert Falcon Scott, Luis Alvarez, Ahmed Zewail, Gregor
Mendel, Emilio Segrè, Taha Hussein, Sofia Kovalevskaya, Maria
Goeppert-Mayer, Michael Faraday, Homi Bhabha, Rosalyn Yalow, Enrico Fermi,
and Dorothy Hodgkin — all honestly failing `eligibility_v2`, none rescued.
**Booker T. Washington was frozen and initially promoted, then reverted to
`held`** after cross-checking Roster30's own checkpoint doc found it had
already excluded this exact candidate on the same primary-significance-
ambiguity grounds (Atlanta Compromise / Du Bois rivalry read as ideological
movement leadership, not merely education) — this session's initial
contrary judgment was caught and corrected before merge; his
evidence/portrait/localization remain resolved for a future cycle. Four
rows across two candidates (Faraday's Christmas Lectures claim; Zewail's
Zewail-City funding figures, chair name, and Science Envoy framing) were
narrowed as `ERROR_CORRECTION`s during the factual-exactness gate, none
touching any score/confidence/evidenceType/impact value; one classification
metadata fix (Yalow's source `kind` `"journal_article"` → `"press"`, not a
valid enum value). One taxonomy/i18n fix: `chemistry`/`biology` added to
`science_knowledge`'s `fieldIds` (both newly crossed the >=2-person curation
floor), plus `field.chemistry`/`field.biology` EN/KO translations — mirrors
the Roster27-29 precedent for crossing that same threshold. **Zero newly
match-eligible people** this cycle — all fourteen fail the confidence/
coverage sub-gates by varying margins; `dispersion.generated.ts`/
calibration correctly left untouched. Interest-area category counts
(diagnostic only) unchanged: science_knowledge 53, arts_culture 49,
leadership_society 44, building_discovery 19 — none of the fourteen are
match-eligible, so the interest-area quiz feature cannot surface any of
them regardless of category. This batch's non-political, adequately-
evidenced pool turned out heavily concentrated in science/medicine (12 of
14) rather than spread across all four interest-area categories — a
mechanically-verified fact about pool composition, not a selection
preference; the Building & Discovery (1) and Arts & Culture (1) soft
targets were honestly missed rather than padded with thinner or
politically-ambiguous substitutes. Roster: **218 total / 217 default-
directory-visible / 127 match-eligible** (was 204/203/127). Full record:
[`roster31-fifteen-person-zero-politics-batch.md`](../checkpoints/roster31-fifteen-person-zero-politics-batch.md).

Last updated (superseded above): 2026-09-10 (Roster30: twenty-person zero-politics fast
production batch, `feat/roster30-twenty-person-zero-politics-batch`,
post-PR factual/evidence-attribution correction pass applied — same
mechanical-intake discipline as Roster25-29, plus a hard constraint: **zero
political/state/military/activist-primary people** (a correction to a
composition imbalance flagged after Roster29). Nineteen promoted (of twenty
originally frozen): Barbara McClintock, Chien-Shiung Wu, Frederick Sanger,
Hypatia, Jean-François Champollion, Mary Shelley, Omar Khayyam, Mary
Anning, Al-Khwarizmi, Baruch Spinoza, Sebastião Salgado, J.R.R. Tolkien,
Antoni Gaudí, Georgia O'Keeffe, Andrew Carnegie, Madam C.J. Walker, Jesse
Owens, Roald Amundsen, and Paul Erdős — all honestly failing
`eligibility_v2`, none rescued. **Hippocrates was returned to `held`** on
post-PR evidence-attribution review: nearly every row converted anonymous/
collective Hippocratic Corpus material into documented personal behavior,
and two rows plus the Oath-based row rested on claims (a founded school;
personal Oath authorship) the candidate's own cited Wikipedia source does
not support — see the checkpoint doc's full row-by-row audit. Original
pre-PR gate: two `RUBRIC_CORRECTION`s (McClintock and Sanger's
`analytical_rigor` rows, both narrowed off an outcome-based "eventual Nobel
recognition implies rigor" inference), one `ERROR_CORRECTION` (Sanger's row
and editorial text both wrongly said "the only person" to win Chemistry
twice — Karl Barry Sharpless also has, per a live Wikipedia re-check —
narrowed to "one of only two"), and three classification-metadata fixes
(two invalid `impactDomains` values, one invalid source `kind`). Post-PR
review additionally found and corrected factual/attribution errors in Mary
Anning (father's death year, ichthyosaur/plesiosaur dating, an overstated
"immediate takeover" claim), Madam C.J. Walker ("40,000 employees" narrowed
to the Library of Congress's own "20,000+ agents"), Jean-François
Champollion ("six languages by age 12" narrowed after the cited source
didn't support that precision; `mastery_orientation`/`curiosity` re-audited
and lowered), Chien-Shiung Wu (xenon-135 credit narrowed to "helped
identify"; the `independent_thinking` row removed since its sole basis
didn't survive), and Andrew Carnegie (Homestead casualty count narrowed
after sources disagreed) — all labeled `ERROR_CORRECTION`; plus a
confirmed-accurate precision check on Al-Khwarizmi's "founded algebra"
language and stale-status provenance cleanup across five candidate files.
Full details: `docs/checkpoints/roster30-twenty-person-zero-politics-batch.md`.
Production 185→204, directory-visible 184→203, match-eligible unchanged at
127. **Handoff for Roster31**: the same zero-politics rule applies; not yet
started.

Last updated (superseded above): 2026-09-10 (Roster29: fifteen-person fast production batch,
`feat/roster29-fifteen-person-fast-batch`, unmerged — mechanical intake from
the existing `held` pool only, no new candidate discovery, evidence-viability
weighted first, recognizability second. Gabriel García Márquez, Murasaki
Shikibu, Zora Neale Hurston, Seneca, Jean Piaget, Ibn al-Haytham, Dorothea
Lange, Katherine Dunham, Wilma Rudolph, William Wilberforce, Desmond Tutu,
Ratan Tata, Indira Gandhi, Ulysses S. Grant, and Suleiman the Magnificent —
all honestly failing `eligibility_v2`, none rescued — passed a targeted
evidence-approval audit that excluded the same 22 Group-B held candidates
Roster28 identified (unchanged). **Zero `RUBRIC_CORRECTION`s and zero
`ERROR_CORRECTION`s at the row-scoring level** — this pool had already been
through remediation/evidence-lock passes in prior sessions and the audit
found nothing further to correct; one `ERROR_CORRECTION` to rationale text
only (Jean Piaget's `curiosity` row: "at age 11" was an unsupported
precision, found during the pre-commit factual gate and corrected to "as a
youth" to match what Britannica actually says — score/confidence/
evidenceType/impact unchanged). All fifteen promoted via
`generateRoster29.ts` (same architecture as `generateRoster28.ts`), with
real rights-clear portraits (Wikimedia Commons throughout — LOC/Van Vechten,
LOC/FSA, LOC/NYWT&S, Nationaal Archief/Anefo, National Portrait Gallery
London, GODL-India, and three deliberately non-photographic
`historical_depiction` sourcings for pre-photography subjects: a Tosa
Mitsuoki Edo-period painting for Murasaki Shikibu, a Wawel Castle Museum
painting for Seneca — explicitly not the debunked "Pseudo-Seneca" bust
tradition Commons itself flags as misidentified — and the genuine 1647
Hevelius engraving for Ibn al-Haytham, deliberately not the 2021 Commons
upload most Wikipedia editions actually use, whose own uploader labeled it
an "imaginary drawing" with no historical basis) and full EN/KO editorial
content, including a pre-commit source-claim gate that caught and narrowed
two real overclaims against their own cited sources (Wilma Rudolph's "first
three gold medals" claim needed a "in track and field" qualifier; the Piaget
age fix above). **Zero newly match-eligible people** this cycle — all
fifteen fail the high-confidence-count/coverage sub-gates by varying
margins; `dispersion.generated.ts`/calibration correctly left untouched.
**5 product taxonomy/i18n coverage fixes**: `occupation.photographer`
(Dorothea Lange, first production photographer), `occupation.religious_leader`
(Desmond Tutu, first production religious leader), and three `field.*`
values crossing the Directory's >=2-person curation threshold for the first
time (`religion`, `dance`, `journalism`) — each added to
`PROFESSION_CATEGORIES` plus EN/KO translations. Roster: **185 total / 184
default-directory-visible / 127 match-eligible** (was 170/169/127). Zheng
He, Giuseppe Garibaldi, Anton Chekhov, and the roster25-28 additions
unchanged. Full record:
[`roster29-fifteen-person-fast-batch.md`](../checkpoints/roster29-fifteen-person-fast-batch.md).

Prior update, 2026-09-10 (Roster28: fifteen-person fast production batch,
`feat/roster28-fifteen-person-fast-batch`, unmerged — mechanical intake
from the existing `held` pool only, no new candidate discovery, this time
weighted toward broad public recognizability among evidence-viable
candidates (recognizability affected productization order only, never
scores/confidence/evidenceType/impact/eligibility). Agatha Christie,
Winston Churchill, Thomas Jefferson, Sun Yat-sen, Katharine Hepburn, Henry
Ford, Eleanor Roosevelt, Stephen Hawking, Diego Rivera, Naguib Mahfouz,
Ida B. Wells, Junko Tabei, Ravi Shankar, Winnie Madikizela-Mandela, and
Amartya Sen — all honestly failing `eligibility_v2`, none rescued —
passed a first-time evidence-approval audit that explicitly excluded 22
Group-B held candidates with evidence-integrity/identity/sourcing
concerns (17 flagged by a prior "session-11" confidence-inflation
incident, plus John von Neumann, Marco Polo, Sun Tzu, Sitting Bull, and
Rigoberta Menchú). 3 `RUBRIC_CORRECTION`s across 2 candidates for
single-episode scores that had drifted into the 85+ band, all moving the
score *down* (Sun Yat-sen `risk_tolerance` 88→80; Wells `risk_tolerance`
90→80 and `proactive_agency` 88→80). All fifteen promoted via
`generateRoster28.ts` (same architecture as `generateRoster27.ts`), with
real rights-clear portraits (Nationaal Archief/Anefo, UK National
Archives, White House Collection, PD-China/Taiwan, PD-documented-
non-renewal, The Henry Ford, FDR Library, NASA, Museo Frida Kahlo,
Wikimedia contributor-licensed photos — one `editorial_nonlikeness`,
Mahfouz, honestly labeled where no rights-clear personal likeness was
found) and full EN/KO editorial content. **Zero newly match-eligible
people** this cycle — several candidates clear raw `coverage ≥ 0.6`
comfortably but all fifteen fail the high-confidence-count/average
sub-gate; `dispersion.generated.ts`/calibration correctly left untouched.
**1 classification metadata correction** (Tabei's `impactDomains`
`"environmental"`→`"social"`, not a valid `IMPACT_DOMAINS` value) and **2
product taxonomy/i18n coverage fixes** (`occupation.economist` — Sen is
the first production economist; `field.diplomacy` — now used by ≥2
people, wired into `PROFESSION_CATEGORIES`). Roster: **170 total / 169
default-directory-visible / 127 match-eligible** (was 155/154/127). Zheng
He, Giuseppe Garibaldi, Anton Chekhov, the roster25 six, the roster26 ten,
and the roster27 twelve unchanged. Full record:
[`roster28-fifteen-person-fast-batch.md`](../checkpoints/roster28-fifteen-person-fast-batch.md).

Prior update, 2026-09-10 (Roster27: twelve-person fast production batch,
`feat/roster27-twelve-person-fast-batch`, unmerged, later merged as PR
#26 — mechanical intake, zero political/state leaders, 12 promoted, 6
`RUBRIC_CORRECTION`s, 3 classification metadata corrections, 2 product
taxonomy/i18n fixes, zero newly match-eligible. Roster 143/142/127 →
155/154/127. A same-day post-PR review separately fixed two factual
wording errors (Hedy Lamarr's patent description, Amelia Earhart's 1937
flight framed as attempt vs. completed record) — `ERROR_CORRECTION`/
editorial-only, no score/eligibility change. Full record:
[`roster27-twelve-person-fast-batch.md`](../checkpoints/roster27-twelve-person-fast-batch.md).

Prior update, 2026-09-10 (Roster26: ten-person fast production batch,
`feat/roster26-ten-person-fast-batch`, merged to `main` as PR #25, merge
commit `badba33d3b7f079c099bc31959f660735730f690` — mechanical
intake from existing `data-pipeline/candidates/*.json` only, no new
candidate discovery. Che Guevara was already `qa_passed`/match-eligible
and preserved as-is. Fidel Castro, Jawaharlal Nehru, Ho Chi Minh, Salvador
Allende, Corazon Aquino, Muhammad Ali Jinnah, Nawal El Saadawi, Puyi, and
King Hussein of Jordan — all honestly failing `eligibility_v2`, none
rescued — passed a first-time evidence-approval audit; two received a
`RUBRIC_CORRECTION` for a single-instance score that had drifted into the
85+ band, both moving the score *down* (Castro's `persistence` 85→80;
Allende's `risk_tolerance` 88→80). All ten promoted via
`generateRoster26.ts` (same architecture as `generateRoster25.ts`:
`preparePersonSeedForPromotion()`, never checks
`computedEligibility.eligible`), with real rights-clear portraits (LOC,
Nationaal Archief, Vietnam-PD, Biblioteca del Congreso Nacional de Chile,
US federal government works, Flickr CC BY, PD-China/Taiwan) and full
EN/KO editorial content. The match-eligible set grew by exactly Che
Guevara (126→127, mechanically verified — no other person's eligibility
changed); `dispersion.generated.ts` was regenerated but calibration
anchors were left unchanged (drift ≤0.007, negligible) and a
matching-health simulation confirmed no domination (max #1 frequency
9.0%, Warren Buffett). Roster: **143 total / 142
default-directory-visible / 127 match-eligible** (was 133/132/126). Zheng
He, Giuseppe Garibaldi, Anton Chekhov, and the roster25 six unchanged.
Full record:
[`roster26-ten-person-fast-batch.md`](../checkpoints/roster26-ten-person-fast-batch.md).

Prior update, 2026-09-08 (Roster25: fast production batch,
`feat/roster25-fast-production-batch`, merged to `main` — a fixed
six-candidate intake, no new candidate discovery, audited proportional to
risk rather than another slow methodology cycle. Nellie Bly and Carl Jung
were already `qa_passed`/match-eligible and preserved as-is after a
fast-path integrity check (no rescoring). Vera Rubin, Subrahmanyan
Chandrasekhar, Fridtjof Nansen, and Isabella Bird — all honestly failing
`eligibility_v2`, none rescued — passed a first-time evidence-approval
audit; two received a `RUBRIC_CORRECTION` for a single-source score that
had drifted into the 85+ band, both corrections moving the score *down*
(Rubin's `curiosity` 88→78; Chandrasekhar's `mastery_orientation` 85→78).
All six promoted via `generateRoster25.ts` (same architecture as
`generateRoster24.ts`: `preparePersonSeedForPromotion()`, never checks
`computedEligibility.eligible`), with real rights-clear portraits (LOC,
ETH-Bibliothek, AIP Emilio Segrè Visual Archives, NYPL) and full EN/KO
editorial content. The match-eligible set grew by exactly Bly and Jung
(124→126, mechanically verified — no other person's eligibility
changed); `dispersion.generated.ts` was regenerated but calibration
anchors were left unchanged (drift ≤0.006, negligible) and a
matching-health simulation confirmed no domination (max #1 frequency
10.5%, Warren Buffett). Roster: **133 total / 132
default-directory-visible / 126 match-eligible** (was 127/126/124). Zheng
He, Giuseppe Garibaldi, and Anton Chekhov unchanged. Full record:
[`roster25-fast-production-batch.md`](../checkpoints/roster25-fast-production-batch.md).

Prior update, 2026-09-08 (Roster24: evidence-approved publications,
`feat/roster24-evidence-approved-publications`, merged to `main` as PR
#22, merge commit `23e403cdfe44d57b55633901248119676091df36` — the first
real production use of the profile-publication/match-eligibility
separation architecture (PR #21, merged to `main` at `bd32497`). Giuseppe Garibaldi
(roster22) and Anton Chekhov (roster23) — both honestly failing
`eligibility_v2` on 3 of 4 criteria, neither rescued — passed a new
row-by-row evidence-approval audit (all 17 and all 14 rows
`SUPPORTED_AS_WRITTEN` against `docs/scoring-rubric-v1.md`, spot-verified
against primary sources via live browser text extraction; zero
`RUBRIC_CORRECTION`/`ERROR_CORRECTION` on any row) and were promoted via
`generateRoster24.ts` — the first generator written under the new
architecture, calling `preparePersonSeedForPromotion()` and never checking
`computedEligibility.eligible`. Two mechanical classification-metadata
fixes were made on Garibaldi (an invalid `impactDomains` id and a
nonexistent `archetypeIds` id, neither ever checked by
`validateCandidates.ts`) — no trait score touched. Both people are now
`published`/`isDirectoryVisible: true`/`isMatchEligible: false` by design,
with real rights-clear photographic portraits (Fratelli Alinari, 1866;
unknown photographer via *Литературное наследство*, 1903-04) and full
EN/KO editorial content (achievements/moments/turning points). Verified
mechanically that the match-eligible set (124 ids) is byte-identical to
before, so `dispersion.generated.ts`/calibration were correctly left
untouched. Adding the first people whose `isDirectoryVisible` genuinely
diverges from `isMatchEligible` exposed 3 vitest tests and 3 Playwright
specs whose baseline-count/invariant assumptions had only ever been
exercised by coincidentally-mirrored data — all corrected (see the
checkpoint for detail on the one genuine test-assumption bug found, in
`explorer.test.ts`). Roster: **127 total / 126 default-directory-visible /
124 match-eligible** (was 125/124/124). Zheng He unchanged. Full record:
[`roster24-evidence-approved-publications.md`](../checkpoints/roster24-evidence-approved-publications.md).

Prior update, 2026-09-08 (profile publication vs. match eligibility —
architecture separation, `feat/separate-profile-publication-match-
eligibility`, merged to `main` as PR #21, merge commit
`bd3249711e672917b709abda63e109a86fbceb63` — the deliberate decision
`ROSTER_EXPANSION_METHOD_REQUIRES_DECISION` called for. `eligibility_v2`
is **not** lowered or replaced; instead, "evidence-backed profile good
enough to publish" and "broad enough to match" are now separately
representable. Two changes: (1) `Person.isDirectoryVisible` (new field,
independent of `isMatchEligible`, computed to mirror it for every
existing profile via `build()` — zero live-product change, since every
current profile's value is mechanically identical to its
`isMatchEligible` today) is the field that actually controls default
People Directory visibility now (`PeopleFilter.directoryVisibleOnly`,
new, default true; `PeopleDirectoryClient.tsx` now explicitly passes
`matchEligibleOnly: false` and relies on this gate alone). (2)
`CandidateStatus: "evidence_approved"` (new) represents the evidence-
approval review outcome independently of `eligibility_v2`, distinct from
`qa_passed`'s established, narrower "also match-eligible" historical
meaning (no past candidate relabeled); `checkPromotionReadiness()` (new,
`candidateSchema.ts`) is the promotion gate a future `generateRosterN.ts`
should call, and deliberately does not check
`computedEligibility.eligible` — every generator through roster16 hard-
required that, contradicting `docs/adding-a-person.md`'s own
long-standing prose that a non-eligible candidate is still a legitimate
non-matching publish. A non-match-eligible profile's page
(`app/[locale]/people/[slug]/page.tsx`) now shows a short honest EN/KO
note in place of the silently-omitted compare CTA; the Compare route
distinguishes "doesn't exist" from "exists but not match-eligible" with
distinct honest copy, never exposing internal terms
(`eligibility_v2`/coverage/confidence counts). Zero candidates
researched/scored/promoted; `ELIGIBILITY_VERSION`, every threshold,
matching weights, coverage shrinkage, dispersion, and the similarity
formula are byte-identical; `rankMatches`/`rankSimilarPeople`/
`TargetSwitcher`/Compare target selection still gate on `isMatchEligible`
alone. Roster unaffected at merge time: 125 people, 124
default-directory-visible (Zheng He's existing exclusion unchanged), same
match-eligible set — see the Roster24 entry above for what changed next.
Full record:
[`profile-publication-vs-match-eligibility.md`](../checkpoints/profile-publication-vs-match-eligibility.md).
Prior update, 2026-09-08 (roster-23 broad-context deep-evidence intake,
`feat/roster23-broad-context-deep-evidence`, merged to `main` as PR #20,
merge commit `3b53868b1a48a3cddca62c16e5edc0c7bed49393`, research-only —
tested whether a source ecosystem spanning genuinely DIFFERENT life
contexts (not just more sources on the same public-achievement domain,
roster22's Garibaldi limitation) would beat Garibaldi's breadth/coverage.
`eligibility_v2` left completely unchanged. Selected **Anton Chekhov** —
his own letters (1875-1904) plus three separately-authored independent
memoirs (Maxim Gorky, Alexander Kuprin, Ivan Bunin) — genuinely broad
context coverage confirmed (formation, family, work habits, mentorship
given and received, criticism, the 1896 Seagull premiere failure and
recovery, the 1898 Dreyfus Affair, civic engagement, later-life illness),
not `CONTEXTUALLY_THIN`. Scored once to 14 attributes, coverage 0.416, 7
high-confidence rows, average 0.566 — **worse than Garibaldi (roster22) on
every metric** (17 scored/0.501 coverage/9 high-confidence/0.604 average)
despite richer absolute context coverage. The mechanism: broad-context
sources each covered different, non-overlapping facets of his life, so
most canonical dimensions rested on only one source, while Garibaldi's
narrower, public-life-concentrated sources repeatedly corroborated the
SAME few dimensions at high confidence — breadth of life-context and
depth of per-dimension corroboration are in tension, not aligned, a
concrete finding for this program. Held honestly with the validator's
exact numbers; no rescue attempted. Two consecutive deep-research cycles
using deliberately opposite evidence strategies (roster22: narrow/deep;
roster23: broad/deep) have now both failed `eligibility_v2` in the same
structural way (3 of 4 criteria, only high-confidence average clearing) —
per the brief's explicit stop condition, roster24 was **not**
automatically started. `ROSTER_EXPANSION_METHOD_REQUIRES_DECISION`: the
next decision (whether `eligibility_v2` is miscalibrated against what
current research depth can produce, whether a different evidence
architecture is needed, or whether to pause the expansion program) must
be made deliberately in a future session, not resolved here. Zero
production people, candidate lifecycle of any pre-existing file, seed/
roster/index/dispersion/editorial/portrait/i18n data touched — diff is
exactly 1 new candidate JSON plus 2 checkpoint-doc updates plus this file.
Roster unaffected: still 125 people, 124 match-eligible.
`corepack pnpm@10 exec tsx src/dev/roster1000/validateCandidates.ts` 0
errors/0 warnings across 277 candidate files; `checkScoringLockIntegrity.ts`
0 flagged across 276 previously-committed files; `tsc --noEmit` clean;
`vitest run rosterQuality` 18/18 passed (research-only path — no full
build, no Playwright). Full record:
[`roster23-broad-context-deep-evidence.md`](../checkpoints/roster23-broad-context-deep-evidence.md).
Prior update, 2026-09-07 (roster-22 deep-evidence intake,
`feat/roster22-deep-evidence-intake`, merged to `main` as PR #19, merge
commit `5b4fd65208aa7640829af647ca79d1640912967c`, research-only — changed
research depth, not `eligibility_v2` (left completely unchanged). Rather
than a wide discovery pool (roster21's approach), tested source depth
directly for a small number of candidates and found one exceptional
ecosystem: **Giuseppe Garibaldi**, with 3 genuinely independent,
substantially-read provenance perspectives — his own Autobiography, G. M.
Trevelyan's independent scholarly biography (2 of 3 volumes), and Margaret
Fuller's own eyewitness dispatches from the 1849 siege of Rome. A real
tooling obstacle (this session's page-fetch tool truncated these very long
19th-century documents at an early page) was resolved by opening the pages
in a real browser tab and using targeted JavaScript text-window extraction
to reach later chapters, rather than concluding the sources were shallow.
Per the brief's explicit permission, all research effort concentrated on
this one candidate rather than splitting across weaker alternatives.
Scored once to 17 attributes, coverage 0.501 — still short of
`eligibility_v2`'s 18/0.6 floors — but **9 attributes reached confidence
>=0.5 (more than double roster21's best of 4) with a high-confidence
average of 0.604, the first candidate across the entire roster17-22 arc to
clear the gate's 0.55 high-confidence-average floor.** Held honestly with
the validator's exact numbers; no rescue attempted. Zero production
people, candidate lifecycle of any pre-existing file, seed/roster/index/
dispersion/editorial/portrait/i18n data touched — diff is exactly 1 new
candidate JSON plus 2 checkpoint-doc updates plus this file. Roster
unaffected: still 125 people, 124 match-eligible.
`corepack pnpm@10 exec tsx src/dev/roster1000/validateCandidates.ts` 0
errors/0 warnings across 276 candidate files; `checkScoringLockIntegrity.ts`
0 flagged across 275 previously-committed files; `tsc --noEmit` clean;
`vitest run rosterQuality` 18/18 passed (research-only path — no full
build, no Playwright). Full record:
[`roster22-deep-evidence-intake.md`](../checkpoints/roster22-deep-evidence-intake.md).
Prior update, 2026-09-07 (roster-21 simplified evidence-first intake,
`feat/roster21-simplified-evidence-intake`, merged to `main` as PR #18,
merge commit `a30b9ca89f255c8e84c688e3524a92400456172c` — research-only —
applied the eligibility-evidence-calibration audit's recommendation by
retiring roster20's pre-freeze hard gates (`>=12` incidents, `>=6`
clusters, `>=20` attributes) while leaving `eligibility_v2` itself
completely unchanged. Built a fresh 8-candidate discovery pool
deliberately spanning exploration/military/activism/filmmaking (0
scientists); 5 passed a lightweight actual-source-access gate (Robert
Falcon Scott, William Tecumseh Sherman, Fridtjof Nansen, Isabella Bird,
Sylvia Pankhurst — each webfetch-opened, not just found via search), 3
did not (Clara Schumann, Sergei Eisenstein, Beatrice Webb — every checked
edition of their diaries/memoirs/independent biographies was
access-restricted on Internet Archive). Froze and scored 4 to completion,
each from 2 genuinely independent, actually-opened sources: Scott (his
own Terra Nova journal + Cherry-Garrard's independent memoir), Sherman
(his own Memoirs + the Sherman Letters correspondence with his brother),
Nansen (his own Farthest North + Bain's independent 1897 biography), Bird
(her own Japan travel letters + Stoddart's independent 1906 biography).
**0 of 4 crossed `eligibility_v2`**: Scott 14 scored/coverage 0.412,
Sherman 12 scored/coverage 0.361, Nansen 14 scored/coverage 0.415, Bird 17
scored/coverage 0.511 (closest miss — 1 attribute short of the 18 floor,
separately capped by only 2 high-confidence rows). All 4 honestly `held`
with the validator's exact numbers in each `holdReason`; no rescue
attempted after seeing the eligibility result; no roster20-style hard gate
reintroduced under another name. A post-PR#18 minimal cleanup (no new
research) corrected Sherman's provenance claim from 2 to 1 usable
perspective after review found every passage actually extracted from his
2nd nominal source was his own words, not his brother's — added to his
`holdReason` as `SOURCE_DEPTH_INSUFFICIENT`; no row rescored. Zero production people, candidate
lifecycle of any pre-existing file, seed/roster/index/dispersion/
editorial/portrait/i18n data touched — diff is exactly 4 new candidate
JSON files. Roster unaffected: still 125 people, 124 match-eligible.
`corepack pnpm@10 exec tsx src/dev/roster1000/validateCandidates.ts` 0
errors/0 warnings across 275 candidate files; `checkScoringLockIntegrity.ts`
0 flagged across 271 previously-committed files; `tsc --noEmit` clean;
`vitest run rosterQuality` 18/18 passed (research-only path — no full
build, no Playwright, per this project's own validation-scope rule for a
cycle that touches no production data). Full record:
[`roster21-simplified-evidence-intake.md`](../checkpoints/roster21-simplified-evidence-intake.md).
Prior update, 2026-09-06 (eligibility/evidence methodology calibration
audit, `chore/eligibility-evidence-calibration`, PR #17 — read-only,
corrected across two review passes: before starting roster21, audited
whether a normal-scale intake research pass can reproduce the roster20
pre-freeze gate on a deterministic, mechanically-sampled set of 5
already-live production people (Julius Caesar, Isaac Newton, Ludwig van
Beethoven, Malala Yousafzai, Abraham Lincoln). First review pass corrected
two counting errors (an unauditable Beethoven incident row; a
Malala provenance source that documented others' actions toward her, not
her own behavior). A second, narrowly-scoped **mechanical traceability
audit** then found the corrected row-level tables still used generic
labels (`background`, `independent`) in place of real source IDs — tracing
every incident to its exact tool call revealed several "actually opened"
sources were in fact only ever retrieved via a `WebSearch` summary, never
a `WebFetch` of one specific page. Excluding those (Newton's Hooke letter
and 3 more items; Beethoven's Ninth Symphony premiere and 2 more;
Lincoln's Grant letter and 2 more) drops Newton and Lincoln to 1 total
provenance perspective each (now failing criterion 1, joining Malala) but
*raises* Beethoven's to 3 total/2 non-self (his custody-battle source was
genuinely opened). A semantic-fit re-audit against each attribute's actual
operational definition additionally dropped several mismatched mappings
(no replacements invented). **Final corrected result: provenance 2/5 pass
(Caesar, Beethoven), incidents 0/5, clusters 2/5, attributes 0/5** —
median fresh literal attribute count **5** (down from 9 across both prior
drafts), range 4-10 (down from 5-13). Both diagnosis levels retained on
reassessment, now more strongly evidenced: workflow calibration —
`CURRENT_WORKFLOW_PREFREEZE_MISALIGNED` — and gate calibration —
`GATE_MISALIGNMENT_PROVISIONAL`. Recommendation unchanged: keep
`eligibility_v2` and every existing threshold unchanged; revisit the
pre-freeze prediction rule before roster21 — left to a separate future
task. Zero production people, candidate JSON,
seed/roster/index/dispersion/editorial/portrait/i18n data touched across
any of the three passes. Full record, including the source registry
(every source tagged by exact retrieval method) and row-level attribute
traceability tables for all 5 people:
[`eligibility-evidence-calibration.md`](../checkpoints/eligibility-evidence-calibration.md).
Prior update, 2026-09-06 (roster-20 auditable-breadth intake,
`feat/roster20-auditable-breadth-intake`, PR #16 — corrected, completed,
and **merged** as `57ae109e3b9263cf682116ef99c34e77fb57b3ff`: replaced
roster19's *informal* pre-freeze breadth estimate with a literal, counted,
fact-cluster-capped attribute map built and audited *before* any candidate
JSON is created, and normalized one definition used inconsistently across
two earlier drafts — **independent-provenance count = the number of
genuinely distinct provenance perspectives in usable evidence, where
every document by the same person (including the subject) counts as ONE
perspective; criterion 1 requires >=2 total.** Under that definition, of
the 5 candidates that passed raw source readability (Helen Keller,
Aleksandr Solzhenitsyn, Emma Goldman, Clara Barton, John Muir; 4 others —
Charles Lindbergh, P. T. Barnum, Carl Sagan, Jackie Robinson — failed
`SOURCE_ACCESS_INSUFFICIENT`), only **Barton (3 total perspectives, 2
non-self: Epler, William E. Barton) and Muir (2 total perspectives, 1
non-self: Bade) clear criterion 1**; Keller, Goldman, and Solzhenitsyn
each have only 1 total perspective (their own voice, however many books).
All 5 were carried through a full literal incident/fact-cluster/attribute
map: Keller 12 incidents/6 clusters/11 attributes, Goldman 12/5/8,
Solzhenitsyn 9(7 scoreable)/3/5-6, Barton 13/6/11, Muir 14/7/13. **All 5
fail the freeze gate**, but not for the same reason: Keller, Goldman, and
Solzhenitsyn fail **primarily on criterion 1** (source independence,
reported as their leading disposition, not a footnote to a later failure)
— Goldman and Solzhenitsyn additionally fail the fact-cluster floor, and
Solzhenitsyn also the incident floor. **Barton and Muir both genuinely
clear criterion 1 and every criterion through 7, failing *only* attribute
breadth** (11 and 13 respectively, against a >=20 floor) — Muir is the
strongest result of the cycle, still 7 short. **Zero candidates frozen,
zero candidate JSON created, zero scoring performed.** Roster unaffected:
still 125 people, 124 match-eligible. Research-only outcome, per plan.
Full record, including the literal per-candidate fact-cluster tables and
the roster18-vs-19-vs-20 methodology comparison:
[`roster20-auditable-breadth-intake.md`](../checkpoints/roster20-auditable-breadth-intake.md).
Prior update, 2026-09-05 (PR #9 merged and production-verified:
`feat/roster16-final-intake` merged to `main` — merge commit
`7a6e306e6ce0f3bed43eecaceb1856b0004d43d8`, first-parent diff mechanically
confirmed to exactly match the reviewed 36-file PR scope, no extra file
entered `main`. Production deployment succeeded on Vercel. Live-verified
on thegreatinside.com: People Directory shows "124 people"; internal
`peopleIndex`/`SEED_PEOPLE` count is 125 (0 duplicate ids/slugs/Wikidata
QIDs); all 9 roster-16 promotees (Duke Ellington, Martha Graham, Bertrand
Russell, Charles Dickens, George Orwell, T. E. Lawrence, Elizabeth Cady
Stanton, John D. Rockefeller, Bette Davis) render correctly in both EN and
KO with working portraits (all HTTP 200) and full editorial content;
Nellie Bly, Carl Jung, Katharine Hepburn, and Che Guevara all correctly
404 in production (none promoted); Miriam Makeba, Marcus Aurelius,
Abraham Lincoln, and Ruth Bader Ginsburg spot-checked with no regression;
Zheng He's default-directory exclusion is unchanged. **`ROSTER_125_TARGET_REACHED`,
production-verified — target 125, gap 0.** While closing this out, also
mechanically corrected a merge-commit misidentification from an earlier
report: PR #8's actual merge commit is `33654c3876a2857836c4af9754938d17b1c1b83c`
(two parents: `1decf00` and `c55cb57`) — `c55cb57` is
`feat/roster15-coverage-aware-intake`'s own head/feature commit, not a
merge commit; both this file's Product section and its roster-15/16
per-cycle bullets below are corrected accordingly (docs-only fix, no
candidate or roster data touched). Full record:
[`roster16-final-intake.md`](../checkpoints/roster16-final-intake.md).
Prior update, 2026-09-05 (roster-16 final intake,
`feat/roster16-final-intake`: refined the coverage-aware preflight with a
depth question (>=12 attributes plausibly supportable near the
high-confidence threshold via genuinely repeated/independent/multi-source
corroboration, not just broad topic coverage), because roster-15's four
misses all had adequate breadth but insufficient high-confidence-row
count. Built a fresh 27-person discovery pool (9 carried forward from
roster-15's own leftover, never-scored pool; 3 genuinely new), froze 12,
scored every candidate to 22-23 attributes. **11 of 12 crossed
`eligibility_v2` honestly** — Duke Ellington, Martha Graham, Bertrand
Russell, Charles Dickens, George Orwell, T. E. Lawrence, Elizabeth Cady
Stanton, John D. Rockefeller, Katharine Hepburn, Bette Davis, Nellie Bly,
Carl Jung — 91.7% pass rate, matching roster-14 and exceeding roster-15's
66.7%. Only 9 production slots remained before the 125 target, so the
**first 9 `qa_passed` by frozen intake order were promoted** via
`generateRoster16.ts` into `roster16.ts` (Duke Ellington, Martha Graham,
Bertrand Russell, Charles Dickens, George Orwell, T. E. Lawrence,
Elizabeth Cady Stanton, John D. Rockefeller, Bette Davis) — all fully
product-complete from first promotion (real Public Domain/CC0/CC BY 4.0
portraits verified live against Wikimedia Commons/Library of Congress/
Rijksmuseum/DPLA license metadata, full EN/KO editorial content, Korean
display names). **Nellie Bly and Carl Jung remain `qa_passed` but
target-cap-deferred** (not held, not portrait-blocked — deferred solely
because the target was reached before reaching them in frozen order).
**Katharine Hepburn** (22 attributes, coverage 0.642, 14 high-confidence
rows — clearing the depth-count gate comfortably) is `held`: her
high-confidence *average* (0.54) fell just under the 0.55 threshold, a
genuinely different miss pattern than any prior cycle. 116->125 people,
115->124 match-eligible. **Target: 125. Gap: 0.
`ROSTER_125_TARGET_REACHED`.** One mechanical test-threshold fix (not a
score/calibration change): `greatness.test.ts`'s `independent_creator`/
`leadership_drive` archetype-centroid guard raised from 60 to 65 after
Charles Dickens's real, honestly-scored `leadership_drive` row (68,
confidence 0.5) shifted the shrinkage-blended centroid to 60.25. No
previously-committed candidate's score/confidence/evidence/lifecycle
altered (scoring-lock integrity: 0 flagged). Full record:
[`roster16-final-intake.md`](../checkpoints/roster16-final-intake.md).
Prior update, 2026-09-05 (roster-15 coverage-aware intake,
`feat/roster15-coverage-aware-intake`: used roster-14's coverage-aware
preflight as the standing method (unchanged: ≥21-22-attribute-capable
evidence required before freezing, no `baseWeight`-driven attribute
selection, no post-validator rescue). Built a fresh 34-person discovery
pool (19 carried forward from roster-14's own preflighted-but-never-scored
pool, 15 genuinely new), froze 12, scored every candidate to 22
attributes. **8 of 12 crossed `eligibility_v2` honestly** — Catherine the
Great, Frederick the Great, James Joyce, Marlene Dietrich, Maya Angelou,
Miles Davis, Nina Simone, Ruth Bader Ginsburg — promoted via
`generateRoster15.ts` into `roster15.ts`, all fully product-complete from
first promotion (real Public Domain/CC0 portraits — 4 of the 8 are
recent-enough deaths, Angelou/Davis/Simone/Dietrich, where portrait rights
were resolved via U.S. federal government works and Dutch Nationaal
Archief/Anefo CC0 photographs — full EN/KO editorial content, Korean
display names). Agatha Christie, Thomas Jefferson, Ulysses S. Grant, and
Henry Ford (all 22 scored attributes, all coverage ≥0.648) missed solely
on the high-confidence-count gate and remain `held` — the attribute-count
preflight was 100% accurate again (12/12 frozen candidates reached the
predicted ≥22), the miss pattern is purely a confidence-distribution
question the preflight doesn't target. 108→116 people, 107→115
match-eligible, gap to 125 now 9. Three objectively-stale hardcoded
roster-count Playwright fixtures updated (108→116/5→5 filtered,
107→115 unfiltered ×2) — mechanical count corrections only. No
previously-committed candidate's score, confidence, evidence, or
lifecycle altered (scoring-lock integrity: 0 flagged). Full record:
[`roster15-coverage-aware-intake.md`](../checkpoints/roster15-coverage-aware-intake.md).
Prior update, 2026-09-05 (PR #6 and PR #7 merged to `main` — see the
Branches section below for both merge commits; roster-14's branch
description below is retained for its own historical detail but the
branch itself is no longer unmerged as of this update). Prior update,
2026-09-05 (roster-14 coverage-aware intake,
`feat/roster14-coverage-aware-intake`: applied the roster-12/13 coverage
postmortem's finding directly — raised the pre-freeze evidence-depth target
to ≥21-22-attribute-capable, built a fresh 33-person discovery pool, froze
12 (down from roster-12/13's 15-18), and scored every frozen candidate to
22-23 attributes before running `eligibility_v2` once. **11 of 12 crossed
eligibility_v2 honestly** — Abraham Lincoln, Theodore Roosevelt, Alexander
Hamilton, Mark Twain, Ernest Hemingway, Elizabeth I, Otto von Bismarck, Leo
Tolstoy, Sigmund Freud, Pablo Picasso, Gertrude Bell — a sharp reversal from
roster-12/13's combined 2 of 33, confirming the postmortem's mathematical
prediction (n=22 scored attributes essentially guarantees the 0.6 coverage
floor) in practice. Queen Victoria (22 attributes, coverage 0.655) is the
sole miss, short only on the high-confidence-count gate (4 of 22 at
confidence ≥0.5, need 12) — remains `held`, untouched. All 11 promoted are
fully product-complete from first promotion: real rights-clear Public
Domain portraits (verified live against Wikimedia Commons license
metadata — 2 are `historical_depiction`, Alexander Hamilton's 1805
posthumous Trumbull painting and Elizabeth I's c.1600 copy-of-a-lost-
original; the other 9 are lifetime photographs), full EN/KO editorial
content, Korean display names. Roster: 97→108 people, 96→107
match-eligible; gap to 125 now 17. Two objectively-stale hardcoded
roster-count Playwright fixtures updated (97→108/4→5 filtered,
96→107 unfiltered ×2) — mechanical count corrections, no calibration/
matching/scoring code touched. No previously-committed candidate's score,
confidence, evidence, or lifecycle altered (scoring-lock integrity: 0
flagged). Full record: [`roster14-coverage-aware-intake.md`](../checkpoints/roster14-coverage-aware-intake.md).
Prior update, 2026-09-05 (roster-12/13 coverage-bottleneck postmortem,
analysis-only, no candidate changed: a mechanical review of all 33
roster-12+13 first-scored candidates found `eligibility_v2`'s weighted
`coverage` floor (0.6) is mathematically unreachable at 18-19 scored
attributes regardless of evidence quality — confirmed no implementation
bug, independently recomputed coverage from `ATTRIBUTES[*].baseWeight`
and matched the validator's own output in all 33 cases. Every held
candidate in both cycles scored 17-20 attributes; none were rejected for
narrow or weak evidence. Roster-14's preflight must target ≥21-attribute-
capable evidence before freezing and use a smaller batch (10-14). Full
record: [`roster12-13-coverage-postmortem.md`](../checkpoints/roster12-13-coverage-postmortem.md).
Prior update, 2026-09-04 (roster-13 new-intake batch,
`feat/roster13-new-intake-batch`, merged to `main` as `023df19`: built a
fresh 29-person discovery
pool, froze 18 for full evidence packs and first scoring. **0 of 18
crossed `eligibility_v2`** — every one missed solely on the weighted
coverage floor (0.6), Fidel Castro closest at 0.599. All 18 are `held`
with exact numbers recorded. A bounded, single-check portrait retry for
Che Guevara found no rights-clear alternative (a newly-checked 1964
photo carries an explicit, self-acknowledged Cuban-state-copyright-
transfer risk and a questionable rationale for a non-Cuban photographer;
another lead was released only "by a webmaster" with no actual rights to
grant) — his portrait blocker from roster-12 stands unchanged. No
candidate promoted this cycle; no `roster13.ts` created. Roster counts
unchanged: 97 people, 96 match-eligible, gap to 125 still 28. No
previously-committed candidate's score/confidence/evidence/lifecycle
altered (scoring-lock integrity: 0 flagged). Full record:
[`roster13-new-intake-batch.md`](../checkpoints/roster13-new-intake-batch.md).
Prior update, 2026-09-04 (roster-12 new-intake batch,
`feat/roster12-new-intake-batch`, now merged to `main`: with zero
unpromoted `qa_passed` candidates left after Miriam Makeba, built a fresh
27-person discovery pool, froze 15 for full evidence packs and first
scoring. 2 crossed `eligibility_v2` honestly: Marcus Aurelius (promoted,
with a real CC BY 2.5 Louvre-bust portrait and full EN/KO editorial
content from first promotion — 96->97 people, 95->96 match-eligible) and
Che Guevara (NOT promoted — no rights-clear, non-AI-generated portrait
could be sourced that cycle; his `qa_passed` candidate JSON left
untouched). The other 13 frozen candidates remain `held` — real evidence
packs, genuine first scores, all missed only on `eligibility_v2`'s
weighted coverage floor, not attribute count or confidence. No
previously-committed candidate's score, confidence, evidence, or
lifecycle was altered (scoring-lock integrity: 0 flagged). Full record:
[`roster12-new-intake-batch.md`](../checkpoints/roster12-new-intake-batch.md).
Prior update, 2026-09-04 (corrective fix, `fix/miriam-makeba-complete-profile`:
the prior Miriam Makeba promotion was declared production-complete from
data-layer checks alone and was incomplete in the actual product — no
portrait, no editorial content, and an unverified user-visible-count
claim. Corrected: added a CC0-licensed portrait (Rob Mieremet/Anefo,
1969, Nationaal Archief — `roster11.ts`) and editorial content (2
achievements, 2 moments, 1 turning point, 2 interpretations, EN+KO) using
only her already-approved candidate evidence, no new research. Verified
live in-browser (not just data-layer): portrait renders on both her
PersonCard and detail hero, editorial sections render in both locales
with no raw i18n keys. Count semantics clarified: 96 total roster
(`SEED_PEOPLE`/`peopleIndex.generated.ts`) vs the People Directory's
default unfiltered view, which shows 95 — `filterPeople()`
(`src/core/people/explorer.ts`) defaults `matchEligibleOnly` to true,
which has always excluded Zheng He; both counts are correct and measure
different things, this fix did not change either filtering rule. Full
record: [`roster11-miriam-makeba-profile-fix.md`](../checkpoints/roster11-miriam-makeba-profile-fix.md).
Prior update, 2026-08-30 (Remaining-19 Editorial Completion merged to
`main`, fast-forward `9828fdd` → `37bfc23`, pushed and live in
production. **Editorial coverage is now 95/95, COMPLETE** — every
roster person has content; Tier A 8/8, Tier B 52/52, Tier C 35/35
(was 76/95 before this program). Bundled in the same lineage: Yayoi
Kusama's roster data corrected — `isLiving: false`, `deathYear: 2026`
(died 2026-08-14, independently confirmed via CNN/NPR/Washington
Post/ABC News/her official site) — a factual fix, not editorial
content. Full detail: [`docs/checkpoints/editorial.md`](../checkpoints/editorial.md).
No `rows`/matching/scoring changes, no portrait changes, no
monetization changes — portrait completion remains its own,
separately-tracked acquisition program (see Portrait delivery below,
unchanged by this merge: still 89 local / 0 remote / 6 no-portrait).
Prior update, 2026-08-28 (Portrait Completion: Final Free-Source
Recovery — Muhammad Ali merged to `main`, fast-forward `5af8e81` →
`d1b5652`. Muhammad Ali: a 1967 bust portrait by Ira Rosenberg, Library
of Congress New York World-Telegram & Sun Collection (digital IDs
LC-DIG-ds-13998 / cph.3c15435), the same pre-1968 work-for-hire rights
basis already used for Martin Luther King Jr. and Malcolm X, verified
at item level against both the Commons file page and the LOC catalog
record rather than inferred from a different NYWTS photo being clean
elsewhere. Resized to 1600px longest side (native 2932×3669),
recompressed, no crop needed — already a solo bust portrait with a
clean background. Portrait delivery: **89 local / 0 remote / 6
no-portrait** (Bruce Lee, Coco Chanel, Fela Kuti, Rumi, Umm Kulthum,
Zheng He remain)).

## Branches

| Branch | Status |
|---|---|
| `main` | **Production.** Deployed to `https://thegreatinside.com`. HEAD `7a6e306` — merge commit for PR #9 (`feat/roster16-final-intake`, 2026-09-05), the roster-16 final coverage-and-confidence-aware intake batch (9 people: Duke Ellington, Martha Graham, Bertrand Russell, Charles Dickens, George Orwell, T. E. Lawrence, Elizabeth Cady Stanton, John D. Rockefeller, Bette Davis) — internal roster reached exactly 125, `ROSTER_125_TARGET_REACHED`, production-verified live post-deploy (all 9 promotees render correctly EN/KO with working portraits and editorial content; Nellie Bly, Carl Jung, Katharine Hepburn, and Che Guevara all correctly absent/404; Miriam Makeba, Marcus Aurelius, Abraham Lincoln, Ruth Bader Ginsburg, and Zheng He's default-exclusion all verified unregressed) — see this file's own top "Last updated"/"Prior update" history and `docs/checkpoints/roster16-final-intake.md` for full detail; not repeated here. Prior HEAD `33654c3` — merge commit for PR #8 (`feat/roster15-coverage-aware-intake`, 2026-09-05; note: `c55cb57` is that branch's own head/feature commit, not the merge commit — a prior report conflated the two, corrected here), the roster-15 coverage-aware intake batch (8 people: Catherine the Great, Frederick the Great, James Joyce, Marlene Dietrich, Maya Angelou, Miles Davis, Nina Simone, Ruth Bader Ginsburg) — see `docs/checkpoints/roster15-coverage-aware-intake.md`. Prior HEAD `1decf00` — merge commit for PR #7 (`feat/roster14-coverage-aware-intake`, 2026-09-05), the roster-14 coverage-aware intake batch (11 people: Abraham Lincoln, Theodore Roosevelt, Alexander Hamilton, Mark Twain, Ernest Hemingway, Elizabeth I, Otto von Bismarck, Leo Tolstoy, Sigmund Freud, Pablo Picasso, Gertrude Bell) — see this file's own top "Last updated"/"Prior update" history and `docs/checkpoints/roster14-coverage-aware-intake.md` for full detail; not repeated here. Prior HEAD `8612e4c` — merge commit for PR #6 (`docs/roster12-13-coverage-postmortem`, 2026-09-05), the roster-12/13 coverage-bottleneck postmortem (analysis-only, no candidate changed) — see `docs/checkpoints/roster12-13-coverage-postmortem.md`. Prior HEAD `88897df` — fast-forward merge of `feat/life-arc-backfill-batch-5` (2026-08-31/09-01), Life Arc Backfill Batch 5 (4 commits preserved unsquashed: `a07caaa` implementation — Ludwig Wittgenstein, Nicolaus Copernicus, Wu Zetian, Averroes, C. V. Raman, Franz Kafka, Katherine Johnson, Maimonides, Mary Wollstonecraft, Michelangelo, Octavia Butler; `619bb19` e2e fixture fix; `6491ce1` CURRENT_STATE update; `88897df` QA-driven wording fixes). Life Arc coverage 73/95 → 84/95. This row previously described Batch 5 as unmerged on its own branch and cited a stale HEAD (`1a8259f`) — corrected here per the repo-state-is-authoritative rule (CLAUDE.md invariant 8): the merge had already happened before this correction, the row simply hadn't been updated to say so. Full detail for that release: that branch's own commits. Prior HEAD `1a8259f` — fast-forward merge of `feat/life-arc-backfill-batch-4` (2026-08-30/31), Life Arc Backfill Batch 4 (3 commits preserved unsquashed: `5950da9` implementation — Niels Bohr, Rachel Carson, Simón Bolívar, Sojourner Truth, Sor Juana Inés de la Cruz, Toussaint Louverture, Wole Soyinka, Aristotle, B. R. Ambedkar, Sequoyah, Elizabeth Blackwell, Harriet Tubman; `e0363f6` e2e fixture fix; `1a8259f` CURRENT_STATE update). Life Arc coverage 61/95 → 73/95. This row previously described Batch 4 as unmerged on its own branch and cited a stale HEAD (`37bfc23`) — corrected here per the repo-state-is-authoritative rule (CLAUDE.md invariant 8): the merge had already happened before this correction, the row simply hadn't been updated to say so. Full detail for that release: `docs/context/CURRENT_STATE.md`'s own Product section below and that branch's own commits. Prior HEAD `37bfc23` — fast-forward merge of `integration/editorial-remaining-19` (2026-08-30), Remaining-19 Editorial Completion (5 commits preserved unsquashed: `c1ed67c` Kusama factual correction, `194d6f3` Batch 1 (10 people), `fdae862` Kusama stale-comment cleanup, `cafebd4` Batch 2 (9 people), `37bfc23` closure provenance fix). Editorial coverage 95/95 COMPLETE (Tier A 8/8, Tier B 52/52, Tier C 35/35), 100% Korean coverage. Full detail: `docs/checkpoints/editorial.md`. No `rows`/matching/portrait/monetization changes. Production verified live post-deploy: a newly-completed modern profile (Steve Jobs) and premodern profile (Genghis Khan, including its Complexities section) both render correctly, a Korean profile (Rumi) renders correctly, Yayoi Kusama's lifespan displays `1929–2026`, Directory/Quiz routes load, a previously-editorialized profile (Leonardo da Vinci) still renders normally, zero console errors on every checked page. Prior HEAD `d1b5652` — fast-forward merge of `feat/portrait-muhammad-ali-nywts-1967` (2026-08-28), Portrait Completion: Final Free-Source Recovery — Muhammad Ali. A 1967 bust portrait by Ira Rosenberg, New York World-Telegram & Sun Newspaper Photograph Collection, Library of Congress (digital IDs LC-DIG-ds-13998 / cph.3c15435), verified at item level — not inferred from a different NYWTS photo being clean elsewhere — against both the Commons file page and the LOC catalog record: a pre-1968 staff work-for-hire whose reproduction rights were transferred to the Library of Congress via the collection's Instrument of Gift, the same rights basis already used for Martin Luther King Jr. and Malcolm X earlier in this program. LOC's own rights advisory ("No known copyright restriction") is preserved verbatim rather than strengthened. Resized to 1600px longest side (native 2932×3669), recompressed, no crop needed — already a solo bust portrait with a clean background; served at 1279×1600. Bruce Lee remains HOLD / FREE PATH EXHAUSTED, not touched in this release. Local validation gate: `tsc --noEmit` clean, `vitest run` 670/670, `next build --webpack` clean (confirmed via the Playwright harness's own build-then-serve step after standalone builds intermittently crashed on this machine from worker-process memory contention — an environment constraint, not a code issue; Vercel's own production build succeeded independently, confirmed by the live deployment), `peopleDirectory.spec.ts`/`person.visual.spec.ts`/`compare.visual.spec.ts` 109/109 (full 286-spec Playwright suite not re-run this release). Live production verification (EN ~1280px, KO, ~390px mobile, Directory/PersonCard): correct local portrait `src`, approved uncropped framing, face sharp, attribution/license correct, zero console errors, zero horizontal overflow, zero external portrait dependency; a fresh roster-wide live sweep of all 95 production person pages confirmed **89 local / 0 remote / 6 no-portrait**, all 89 declared local portrait URLs returning HTTP 200. **Portrait delivery: 89 local / 0 remote / 6 no-portrait**, coverage 88/95 → 89/95 (93.7%). Prior HEAD `e5b3b1e` — fast-forward merge of `feat/portrait-phase2d2-ibn-khaldun` (2026-08-28), Portrait Completion Phase 2D-2 — the first production `editorial_nonlikeness` person. Ibn Khaldun: folio 7a from a lifetime manuscript of his own al-Muqaddima — MS Atıf Efendi 1936, Süleymaniye Library, Istanbul — whose own on-page annotation identifies the boxed inscription as being in his handwriting; deliberately **not** upgraded to an unconditional autograph claim, since Rosenthal's scholarly account places this manuscript's confirmed authorial subscription elsewhere in the codex, a discrepancy this program could not independently reconcile with fol. 7a specifically. Every widely-circulated "portrait" of him (stock-image bust, the Tunisian banknote engraving, the Tunis monument) traces to a modern invented face with no historical source; the specific Commons file once titled "Ibn Khaldun.jpg" was deleted twice (2007, 2017) as a copyright violation. Sourced from Wikimedia Commons (Public Domain, faithful reproduction, already in use on English and Arabic Wikipedia), resized to 1600px longest side (native 1788×1282), recompressed, no upscale, no crop — the boxed inscription and its adjacent attribution annotation both stay in frame. First live exercise of the Phase 2D-1 `PortraitCredit` UI treatment: "Editorial visual · Not a likeness" / "편집용 이미지 · 실제 초상 아님" renders above the caption on his page only; verified live that Genghis Khan, Joan of Arc (`historical_depiction`), and Leonardo da Vinci (unclassified) show no label, and that his PersonCard carries no separate badge. One Playwright fixture migrated (`e2e/results.visual.spec.ts`): the "closest match has no portrait" test depended on Ibn Khaldun being portrait-less via `FIXTURES.neutral`; replaced with a new token (deterministic random search over `scoreQuiz`/`buildResultSet`, not handcrafted) whose closest match is Coco Chanel, the same no-portrait-fixture migration pattern used when Socrates gained a portrait. Full validation gate: `tsc` clean, `vitest` **670/670** (669 + 1 new), `next build --webpack` clean, `peopleDirectory.spec.ts`/`person.visual.spec.ts`/`compare.visual.spec.ts` 109/109, full Playwright **286/286** at `--workers=1`, plus a fresh roster-wide live sweep of all 95 production person pages (0 broken, 0 external/non-local portrait `src`). **Portrait delivery: 88 local / 0 remote / 7 no-portrait**, coverage 87/95 → 88/95 (92.6%). Prior HEAD `23b0f46` — fast-forward merge of `feat/portrait-editorial-nonlikeness-ui-2d1` (2026-08-28), Portrait Completion Phase 2D-1 Part 1. Adds `PortraitCredit` (`src/ui/components/portraitCredit.tsx`), which shows one standalone line — EN "Editorial visual · Not a likeness", KO "편집용 이미지 · 실제 초상 아님" — above the existing attribution/license caption on the Person detail page, only when `portrait.kind === "editorial_nonlikeness"`; `historical_depiction` and unclassified portraits render unchanged. Server-side only (reads the full `Person.portrait` the page already has, per `PersonPortrait.kind`'s doc comment in `core/types.ts`); no change to `peopleIndex.generated.ts`, `IdentityHero`'s API, `PersonCard`, or Directory/Similar-People/Results/Compare rendering. No Ibn Khaldun (or any) visual was added — no production person carries this `kind` yet, so this is deliberately a zero-visible-change release; tests use a fabricated `PersonPortrait` fixture (`src/ui/ui.test.ts`), not a real person's provenance. Full validation gate: `tsc` clean, `vitest` **669/669** (663 + 6 new), `next build --webpack` clean, `peopleDirectory.spec.ts`/`person.visual.spec.ts`/`compare.visual.spec.ts` 104/104, full Playwright **281/281** at `--workers=1`. Live production smoke (Genghis Khan and Joan of Arc, both `historical_depiction`; Leonardo da Vinci, unclassified; EN + KO): no label rendered anywhere, captions unchanged, zero console errors, zero horizontal overflow. Portrait delivery unchanged: **87 local / 0 remote / 8 no-portrait**. Prior HEAD `6de9c9c` — fast-forward merge of `feat/portrait-phase2c4-joan-of-arc` (2026-08-28), Portrait Completion Phase 2C-4. Joan of Arc: a miniature from *Les Vigiles du roi Charles VII* (Martial d'Auvergne, c.1484, Bibliothèque nationale de France, Français 5054, fol. 55v) depicting her being conducted to Chinon — painted roughly 50 years after her death, not a lifetime or eyewitness likeness (the only depiction from her own lifetime, Clément de Fauquembergue's 1429 marginal sketch, remains rejected for having no discernible face). Sourced via Wikimedia Commons' BnF/Gallica digitization (`Vigiles du roi Charles VII 08.jpg`), Public Domain. Locally hosted crop (640×1090, native resolution, no upscale, no AI processing, recompressed only) isolates Joan — the sole female figure in the procession, explicitly named in the BnF catalog description — from the full miniature; `kind: "historical_depiction"` set directly at implementation, not backfilled. Full validation gate: `tsc` clean, `vitest` 663/663, `next build --webpack` clean, `peopleDirectory.spec.ts`/`person.visual.spec.ts`/`compare.visual.spec.ts` 104/104, full Playwright **281/281** at `--workers=1`, plus a fresh roster-wide live sweep of all 95 production person pages (0 broken, 0 external/non-local portrait `src`). **Portrait delivery: 87 local / 0 remote / 8 no-portrait**, coverage 86/95 → 87/95 (91.6%). **Zheng He investigated (Phase 2C-2) and classified RIGHTS INQUIRY REQUIRED**: a genuine Ming-era painted clay figure (显应宫/Xianying Temple, Changle, Fujian — one of a "Patrol Sea Minister" devotional group excavated 1992, scholarly-attributed to Zheng He since a 2003 expert panel including the Chinese Academy of Social Sciences) is real and well-documented, but every publicly reachable photograph found (two Fuzhou Changle District government pages, one watermarked) is either too low-resolution or rights-unstated; the likely better source, 郑和史迹陈列馆 (the Zheng He Historical Relics Exhibition Hall, credited elsewhere on the same government pages), was identified but not contacted — no image was implemented. **Rumi re-investigated (Phase 2C-3) and confirmed HOLD**: a broader pixel-level sweep of Morgan MS M.466 (5 folios checked directly, including a third traceable copy of the tradition at the L.A. Mayer Museum, Jerusalem) found every publicly-servable image capped at roughly 310-350px on the short edge for the whole page — a hard resolution ceiling, not just the crowding problem identified in Phase 2A-1 — and confirmed the Morgan's own reproduction policy requires a paid/formal license for any use beyond personal/non-commercial; the Topkapi 1599 sister manuscript (catalog reference K.1479/R.1068 located) has no public digitized viewer found. Prior HEAD `844eca4` — fast-forward merge of `feat/portrait-phase2a-benjamin-banneker` (2026-08-28), the first completed item of Portrait Completion Phase 2 (see the Portrait Completion Phase 2 strategy audit for the full 10-person breakdown into free-source/rights-acquisition/historical-depiction tiers). Benjamin Banneker: the cover woodcut of his own 1795 almanac (*Pennsylvania, Delaware, Maryland, and Virginia Almanac, for the Year of our Lord 1795*; printed for and sold by John Fisher, Stationer, Baltimore; engraver unknown) — published in his lifetime and traditionally associated with him, but explicitly **not** presented as drawn from life, authenticated, or a confirmed likeness (no confirmed portrait of Banneker survives; his possessions were destroyed by fire the day of his funeral). Provenance cross-checked against PBS, the Maryland Center for History and Culture, the People's Graphic Design Archive, and Bedini's biography, which all independently converge on the same account. Recompressed only (mozjpeg quality 85, ~18.5% smaller, no visible linework damage at 4x magnification) — not resized, not upscaled, not AI-processed; native resolution (339×413) exceeds every UI slot's rendered size at every checked breakpoint, so the browser only ever downscales it. Full validation gate: `tsc` clean, `vitest` 662/662, `next build --webpack` clean, `peopleDirectory.spec.ts`/`person.visual.spec.ts`/`compare.visual.spec.ts` 104/104, full Playwright **281/281** at `--workers=1`, plus a fresh roster-wide live sweep of all 95 production person pages (0 broken, 0 external/non-local portrait `src`). **Portrait delivery: 86 local / 0 remote / 9 no-portrait**, coverage 85/95 → 86/95 (90.5%). **Rumi investigated and left at HOLD, deliberately untouched**: the genuinely-traceable source (Morgan Library MS M.466, a 1590s Ottoman illustrated manuscript of Aflākī's hagiography of Rumi, confirmed via the Morgan's own collection records) turned out to be a busy multi-figure narrative miniature with no confidently isolatable solo figure; the one compositionally-plausible alternative found on Commons had no traceable provenance at all. Neither clears this project's evidence bar. Prior HEAD `1a31807` — fast-forward merge of `feat/final-tier-a-portrait-recovery` (2026-08-28). A prior exposure-weighted audit (#1-match frequency, Similar-People in-degree, Directory clustering) ranked Akio Morita, Akira Kurosawa, Martin Luther King Jr., and Malcolm X as the highest-payoff remaining no-portrait people; this batch sourced all four from source families genuinely distinct from whatever blocked each of them before — Morita: a Brazilian state-archive photo (Avelino Ginjo, 1972, Arquivo Público do Estado de São Paulo), a pre-1983 government work so URAA restoration never attaches, cropped from a 4-person meeting scene per an approved crop region; Kurosawa: a 1953 Eiga no Tomo set photo whose Japanese copyright had already expired by 1970 under the old pre-1957-photograph term, before the 1996 URAA reference date, unlike the post-1957 corporate photos rejected earlier in the program; MLK: Dick DeMarsico, 1964, Library of Congress NYWTS collection, pre-1968 work-for-hire via Instrument of Gift (explicitly not the separate federal-§105 LBJ-Library backup found in the same pass); Malcolm X: Marion S. Trikosko, 1964, Library of Congress U.S. News & World Report collection, rights affirmatively dedicated to the public via USNWR's deed of gift, the unmodified original scan (not the colorized or "Remini enhanced" AI-upscaled derivatives found and rejected on Commons). All processed with sharp/mozjpeg (quality 85, 1600px-longest-side ceiling, no upscale, no AI processing); Morita's is the only one requiring a documented crop, the other three are already-solo compositions. Full validation gate: `tsc` clean, `vitest` 662/662, `next build --webpack` clean, `peopleDirectory.spec.ts`/`person.visual.spec.ts`/`compare.visual.spec.ts` 104/104, full Playwright **281/281** at `--workers=1`, plus a fresh roster-wide live sweep of all 95 production person pages (0 broken, 0 external/non-local portrait `src`). **Portrait delivery: 85 local / 0 remote / 10 no-portrait**, coverage 81/95 → 85/95 (89.5%). Prior HEAD `1278609` — fast-forward merge of `feat/final-no-portrait-coverage` (2026-08-28), closing out the No-Portrait Coverage program's active sourcing phase. Sourced and localized 3 more portraits — Octavia Butler (Nikolas Coukouma, CC BY 2.5, 2006 — a real event/signing photograph, not a publisher publicity portrait), Genghis Khan (Yuan dynasty imperial portrait album, c.1350, National Palace Museum Taipei, Public Domain — explicitly posthumous, painted ~120+ years after his death, part of a Yuan court ancestor-portrait tradition, not a lifetime/eyewitness likeness), and Socrates (Eric Gaba/"Sting", CC BY-SA 2.5, Louvre Ma 59 — a Roman-era copy within the ancient Socrates portrait tradition, explicitly not a lifetime or contemporary likeness). All hosted locally under `public/portraits/`, processed with sharp/mozjpeg (1600px-longest-side ceiling, quality 85, no upscale, no AI processing). **Umm Kulthum and Joan of Arc deliberately held**: every Umm Kulthum candidate traced to Pinterest/Facebook with no photographer credit and, on visual inspection, one didn't even resemble her; the sole contemporary Joan of Arc depiction (the 1429 Fauquembergue marginal sketch) is a crude schematic doodle with no discernible facial features, failing the strict hero/PersonCard visual threshold — no later invented likeness was substituted. **Socrates's E2E no-portrait fixture role was migrated to Coco Chanel** (`e2e/person.visual.spec.ts`, `e2e/compare.visual.spec.ts`) after verifying live that no remaining no-portrait person has a single-word display name in both locales (Rumi's English display falls back to the full multi-word canonicalName, no `en.ts` override shortens it); Coco Chanel is firmly HOLD after three separate rounds of sourcing research this program, so a stable long-term fixture, with assertions rewritten to match her real two-grapheme initials ("CC" / "코샤") rather than the old single-word assumption — original test intent (initials fallback renders, sizing matches, EN/KO both covered) fully preserved and re-verified live post-deploy. Verified via a dedicated Chromium script (zero broken images, zero console errors, zero overflow, zero Wikimedia network requests, correct attribution/caveat text) both pre-merge and again live post-deploy, plus a precise `<img src>` check across **all 95 live person pages** confirming zero Wikimedia references anywhere in the roster. Full validation gate: `tsc` clean, `vitest` 662/662, `next build --webpack` clean, 72/72 relevant Playwright specs, full Playwright **281/281** at `--workers=1` (this session repeatedly found a stale `next start` process left over from a prior session occupying the shared test port with an old build — now a known recurring gotcha, not a regression, killed before each run). **Portrait delivery split: 81 local / 0 remote-Wikimedia / 14 no-portrait**, coverage 78/95 → 81/95. |
| `feat/portrait-phase2a-benjamin-banneker`, `feat/final-tier-a-portrait-recovery`, `fix/ko-person-name-corrections-batch-1`, `feat/final-no-portrait-coverage`, `feat/no-portrait-fill-batch-2`, `feat/no-portrait-fill-batch-1`, `fix/portrait-final-remote-replacement`, `fix/portrait-reliability-batch-4`, `fix/portrait-reliability-batch-3`, `fix/portrait-reliability-batch-2`, `feat/portrait-sourcing-batch-1`, `fix/yayoi-kusama-portrait-v2` | Superseded/subsumed, cleanup candidates, not deleted. All are 0 commits ahead of `main` after their respective fast-forward merges (the latter two's portrait-data commits were cherry-picked into their own `-integration` branches, already merged into the history above; stale/unrelated commits on the originals were intentionally dropped). |
| `feat/monetization-v1` | Deliberately isolated, **not merged**, no external payment infra activated. Do not read its docs unless the task is monetization. |
| `chore/consolidated-dev-2026-08`, `chore/context-architecture`, `chore/domain-migration`, `chore/self-made-audit-2026-08`, `fix/mobile-likert-wrap`, `fix/quiz-likert-endpoint-clarity`, `fix/yayoi-kusama-portrait`, `scale/roster-1000`, `feat/editorial-backfill-batch-1..6`, `feat/editorial-qa-pilot`, `feat/launch-readiness-95`, `feat/profile-editorial-depth`, `feat/directory-taxonomy-filter-ux`, `feat/landing-cta-hierarchy`, `feat/profile-hero-polish`, `feat/profile-v2-pilot-batch-1`, `feat/profile-v2-pilot-clean`, `feat/editorial-achievements-correction-batch-1`, `feat/portrait-sourcing-batch-1-integration`, `fix/yayoi-kusama-portrait-v2-integration`, `fix/portrait-reliability-batch-1`, `fix/malcolm-x-ko-name-spelling`, `fix/landing-cta-arrow-spacing` | Fully subsumed by `main` (0 unique commits each) — cleanup candidates, not deleted (no established convention to do so; deletion needs an explicit human decision, not made here). Branch new work from `main`. |

## Product

- **Roster: 125 people, 124 match-eligible.** The 125-person target was
  reached and closed out by roster-16 (below). A roster-17 intake cycle
  (2026-09) researched 13 genuinely new candidates and initially promoted
  one, John von Neumann; a subsequent evidence-integrity audit found that
  promotion's evidence pack rested on a single actually-consulted source
  (Wikipedia) with two named biographies cited but never independently
  read, and a large share of its rows re-derived from the same 2-4
  achievement facts. A genuine multi-source correction (reading the real
  1958 National Academy of Sciences biographical memoir and a 2023
  scholarly essay quoting his own resignation letter and several firsthand
  witnesses) produced a stronger but narrower profile that honestly came
  out **below** `eligibility_v2`'s attribute-count floor — the promotion
  was reverted rather than kept or rescued. Roster remains 125/124,
  unchanged by this cycle. Full record, including the complete before/
  after row-by-row audit:
  [`docs/checkpoints/roster17-intake-and-safety.md`](../checkpoints/roster17-intake-and-safety.md).
  6 other candidates from the same cycle (Andrei Sakharov, J. R. R.
  Tolkien, George Bernard Shaw, Thurgood Marshall, Dolores Huerta, Paul
  Erdős) remain `held` — evidence-limited by the same single-source
  research pass, not by weak underlying evidence; each `holdReason` names
  what a deeper pass would need.
  A roster-18 intake cycle (2026-09, `feat/roster18-multisource-intake`)
  applied a stricter post-roster-17 gate requiring >=2 genuinely
  independent, actually-opened sources per candidate before any scoring
  (Wikipedia counted as orientation only, never as one of the two).
  8 candidates (Linus Pauling, Elinor Ostrom, Norman Borlaug, Emilio
  Segrè, Luis Alvarez, I. I. Rabi, Maria Goeppert Mayer, Rosalyn Yalow)
  were frozen from a fresh 15-person discovery pool, each with a real
  National Academy of Sciences biographical memoir (or, for Yalow, whose
  memoir could not be located, a PMC/NIH tribute article) plus a second,
  genuinely different source (mostly Encyclopedia.com's Complete
  Dictionary of Scientific Biography reprints), both actually fetched and
  read before any row was scored. All 8 scored honestly and **all 8 came
  out below `eligibility_v2`'s 18-attribute floor** (range: 8-14 scored
  attributes, 0.245-0.426 coverage) — a real two-source research pass,
  even against unusually rich individual sources (Alvarez's NAS memoir
  in particular), was not enough to reach the depth a committed roster
  profile needs. No candidate was rescued or padded to cross the floor;
  all 8 are held honestly. **Zero roster-18 candidates promoted; the
  live roster is unaffected by this cycle** (still 125/124). Research-only
  outcome, per plan. Full record:
  [`docs/checkpoints/roster18-multisource-intake.md`](../checkpoints/roster18-multisource-intake.md).
  A roster-19 intake cycle (2026-09, `feat/roster19-incident-depth-intake`)
  added a stricter gate on top of roster-18's: a preliminary behavioral-
  incident ledger must plausibly support ~20-22 attributes *before* a
  candidate is frozen, not just after. 5 candidates frozen from an
  11-person pool (Chandrasekhar, Rubin, Heisenberg, Salk, Bell Burnell),
  each with >=2 genuinely independent sources actually fetched and read,
  including Rubin's own 28-page autobiography and, for Heisenberg, real
  primary material (the Farm Hall transcripts, Bohr's own unsent letters).
  **All 5 held. Vera Rubin reached 19 scored attributes, 0.571 coverage —
  the first candidate in the roster-17/18/19 arc to clear the raw
  18-attribute floor** — yet still falls short of full `eligibility_v2` on
  coverage and the high-confidence gate; not rescored after seeing this
  near-miss. **Zero promotions; roster unaffected, still 125/124.**
  Full record:
  [`docs/checkpoints/roster19-incident-depth-intake.md`](../checkpoints/roster19-incident-depth-intake.md).
  All roster-11 through roster-16 batches are merged to `main`: roster-16's
  9-person final intake batch merged as PR #9 (merge commit `7a6e306`);
  roster-15's 8-person batch merged as PR #8 (merge commit `33654c3` —
  note: an earlier report cited `c55cb57` as the roster-15 merge commit,
  but `c55cb57` is actually the `feat/roster15-coverage-aware-intake`
  branch's own head/feature commit, not the merge commit; corrected here
  per CLAUDE.md invariant 8, repository state over cached claims);
  roster-14's 11-person batch merged as PR #7 (merge commit `1decf00`);
  roster-12's Marcus Aurelius promotion merged to `main`; roster-13
  produced zero new promotions — see below. Zheng He is the sole
  non-match-eligible exception (browsable, fails only the coverage gate).
  Authority: `evaluateMatchEligibility()` in
  `src/core/matching/similarity.ts`; re-run `corepack pnpm@10 exec tsx
  src/dev/simulate.ts 10000 quiz` for a live health check. Miriam Makeba
  (`roster11.ts`) promoted 2026-09 from the roster-expansion-125 evidence
  program, merged to `main`, profile completed by a corrective fix. Marcus
  Aurelius (`roster12.ts`) promoted 2026-09 from the roster-12 new-intake
  batch, with a real portrait and editorial content from first promotion —
  see the Roster 12 entry below. **The 125-person target was reached and
  closed exactly (roster-16) and remains 125/124 after the roster-17
  cycle's promotion was reverted on evidence-integrity grounds** — see the
  scalability audit
  ([`docs/checkpoints/scalability-audit-2026-09.md`](../checkpoints/scalability-audit-2026-09.md))
  for the architecture basis (`CURRENT_ARCHITECTURE_SAFE_TO_250`) and the
  roster17 checkpoint for the full audit/correction/reversion record.
- **Eligibility rule: `eligibility_v2`** (`scored>=18`, `coverage>=0.6`,
  high-confidence-subset `count>=12`/`avgConf>=0.55`). See
  [`docs/reference/matching.md`](../reference/matching.md).
- **Matching health**: max #1 match frequency ~9.8-12.0% (Warren Buffett)
  across sessions, well under the 20%-at-n≥30 threshold. Stable across
  roster growth.
- **Editorial content** (achievements/moments/turning points on person
  pages): **125/125 COMPLETE**, 655 total editorial items — re-verified
  live via `src/dev/editorialCoverageAudit.ts` (2026-09). The
  Remaining-19 Editorial Completion program reached **95/95 COMPLETE**
  on 2026-08-30 (Tier A 8/8, Tier B 52/52, Tier C 35/35, 505 total
  editorial items, 100% Korean coverage) for the roster as it stood then;
  roster11 through roster16's 30 new people (2026-09) each shipped with
  full EN/KO editorial content from their own first promotion (see each
  batch's own checkpoint), bringing evidence tiers to A 8/8, B 82/82, C
  35/35 — 125/125 total — without a dedicated backfill program. Profile V2 sections
  (`lifeArc`/`complexities`/`legacy`) remain evidence-gated and
  asymmetric by design — omitted, not padded, where the record doesn't
  support them. **Profile Quality Normalization Batches A + B**
  (2026-08, `main` `022f274`) then ran an evidence-gated audit/edit pass
  on 7 profiles (Pasteur, Edison, Atatürk, Octavia Butler, Frida Kahlo,
  Vincent van Gogh, Simón Bolívar): Pasteur's vaccine-substitution item
  moved Moment → Complexity; Atatürk gained a second core Achievement
  (reform program); Butler gained an Achievement + Legacy; Kahlo and Van
  Gogh each gained a Legacy; Edison and Bolívar were audited and kept
  unchanged. See
  [`docs/checkpoints/editorial.md`](../checkpoints/editorial.md).
- **Profile V2 fields** (`lifeArc`/`complexities`/`legacy` on
  `PersonEditorial`): **Life Arc coverage: 95/95 COMPLETE** (2026-09,
  mechanically verified) — every roster person now has a Life Arc; the
  batch-by-batch rollout inconsistency the program ran through Batches
  1–6 to close is now fully resolved, and Life Arc is a universal
  chronological-orientation section present on every profile.
  `complexities`/`legacy` remain evidence-gated and asymmetric by
  design — present only where the record supports them, never padded —
  and this closure does **not** imply all 95 profiles now share an
  identical section structure: Turning Points, Complexity, and Legacy
  stay optional and asymmetric exactly as before, only Life Arc itself is
  now universal. 25 profiles predate the Life Arc Backfill program.
  **Batch 1**
  (2026-08, merged to `main`) added 12 (Ada Lovelace, Frida Kahlo, Leonardo
  da Vinci, Marie Curie, Yi Sun-sin, Benjamin Franklin, Jane Goodall,
  Mahatma Gandhi, Nelson Mandela, Oprah Winfrey, Srinivasa Ramanujan,
  Wangari Maathai) plus a follow-up factual closure (Jane Goodall's
  `deathYear`/`isLiving`, since corrected). **Batch 2** (2026-08, merged to
  `main`) added a further 12 (Albert Einstein, Ernest Shackleton, Frederick
  Douglass, Galileo Galilei, Hildegard of Bingen, Ibn Sina, Isaac Newton,
  Jane Austen, Martin Luther King Jr., Rabindranath Tagore, Thomas Aquinas,
  Thomas Edison). **Batch 3** (2026-08, merged to `main`) added a further 12
  (Umm Kulthum, Vincent van Gogh, Wilbur Wright, Benjamin Banneker, Chinua
  Achebe, Emmy Noether, Fela Kuti, Florence Nightingale, Grace Hopper,
  Immanuel Kant, Malcolm X, Muhammad Ali). **Batch 4** (2026-08, merged to
  `main`) added a further 12 (Niels Bohr, Rachel Carson, Simón Bolívar,
  Sojourner Truth, Sor Juana Inés de la Cruz, Toussaint Louverture, Wole
  Soyinka, Aristotle, B. R. Ambedkar, Sequoyah, Elizabeth Blackwell,
  Harriet Tubman — Aristotle at 5 beats, D-caution, all others at 6).
  **Batch 5** (2026-08, merged to `main`) added a further 11 (Ludwig
  Wittgenstein, Nicolaus Copernicus, Wu Zetian, Averroes, C. V. Raman,
  Franz Kafka, Katherine Johnson, Maimonides, Mary Wollstonecraft,
  Michelangelo, Octavia Butler — all at 6 beats; Wu Zetian, Averroes, and
  Maimonides are D-caution profiles that received a dedicated
  chronology/attribution review). **Batch 6 — FINAL** (2026-09, branch
  `feat/life-arc-backfill-batch-6`, unmerged) added the last 11 (Susan B.
  Anthony, Benito Juárez, Joan of Arc, Julius Caesar, Fyodor Dostoevsky,
  Louis Armstrong, Louis Pasteur, Akio Morita, Anna Pavlova, Mustafa Kemal
  Atatürk, Oscar Niemeyer — 10 at 6 beats, Anna Pavlova at 5), closing
  coverage to 95/95. Joan of Arc and Julius Caesar (D-caution) received a
  dedicated chronology/attribution review; the review caught and fixed
  one internal inconsistency on Joan of Arc (a drafted beat's "arrow"
  detail corrected to match this profile's own already-published
  "crossbow bolt" claim). Does not reopen the already-approved Louis
  Pasteur Moment→Complexity reclassification or the Mustafa Kemal
  Atatürk reform-program Achievement addition from the Profile Quality
  Normalization program — both verified unchanged. Same P1/P2/P3
  provenance model throughout all six batches (see each batch's own
  commits for the full per-person audit). A roster-wide final integrity
  audit (post-Batch-6) found: 7 five-beat arcs, 88 six-beat arcs, 563
  total beats, 0 missing/unresolvable `sourceId`s, 0 duplicate beat
  `textKey`s, 0 EN/KO parity gaps.
- **Person Profile Hero redesign + mobile Trait Constellation
  progressive disclosure** (2026-08): the hero moved from a fragmented
  3-column `Rail(hero, Known For)` composition to one coherent
  `IdentityHero` (portrait | identity info, Known For now living inside
  the identity column), with a compact one-line-clamped portrait credit
  and a left-aligned back-nav link. Below 640px, Trait Constellation now
  shows only the strongest 4 trait cards by default (already
  distinctiveness-ordered, no re-ranking) behind a quiet "Show all
  traits" / "모든 특성 보기" toggle — desktop/tablet grid unchanged. A
  trait-card click-to-explain affordance was evaluated and deliberately
  deferred at the time (no existing popover/dialog primitive to reuse, no
  attribute-description content yet) — since implemented, see **Profile
  Trait Explanation UX** below.
  `IdentityHero`'s missing-portrait initials fallback
  (`src/ui/components/layout.tsx`) predates this redesign (2026-08,
  `chore/consolidated-dev-2026-08`) and is unchanged by it.
- **Portrait coverage: 89/95** (55→60, Portrait Sourcing Batch 1;
  60→69, No-Portrait Fill Batch 1; 69→78, No-Portrait Fill Batch 2;
  78→81, Final No-Portrait Coverage batch; 81→85, FINAL Tier-A Portrait
  Recovery batch; 85→86, Portrait Completion Phase 2A-1 (Benjamin
  Banneker); 86→87, Portrait Completion Phase 2C-4 (Joan of Arc);
  87→88, Portrait Completion Phase 2D-2 (Ibn Khaldun); 88→89, Portrait
  Completion: Final Free-Source Recovery (Muhammad Ali), 2026-08-28 —
  see branch table above for names/sources; every other release was
  replacement/delivery-only). **Portrait
  delivery: 89 local / 0 remote-Wikimedia / 6 no-portrait** (Zheng He
  non-eligible, 5 eligible) — every portrait in the roster is self-hosted
  under `public/portraits/`, so the categorical `ERR_BLOCKED_BY_ORB` risk
  this whole program existed to fix no longer applies to any person
  page. `PersonPortrait.kind?` (`likeness`/`historical_depiction`/
  `editorial_nonlikeness`, added 2026-08) is now available — optional,
  structural, and (Phase 2D-1) has a visible UI treatment for
  `editorial_nonlikeness` only (`PortraitCredit`, see the branch table
  row above); `historical_depiction` and unclassified portraits still
  render with zero change. See
  [`docs/reference/data-model.md`](../reference/data-model.md). 7
  already-implemented portraits (Genghis Khan, Socrates, Thomas Aquinas,
  Averroes, Wu Zetian, Sor Juana Inés de la Cruz, Benjamin Banneker)
  are backfilled `historical_depiction`; Joan of Arc's portrait (Phase
  2C-4) was implemented with that `kind` directly, not backfilled. **Ibn
  Khaldun (Phase 2D-2) is the first and only `editorial_nonlikeness`
  instance** — not `historical_depiction`: no defensible historical
  likeness of him survives at all, so his visual is a real manuscript
  folio explicitly presented as not a portrait, not a later-depiction
  tradition (see the branch table row above for the full provenance).
  Ibn Sina, Maimonides, and Yi Sun-sin were deliberately left unclassified
  (modern institutional custody or a modern reconstruction, no
  established historical tradition — see each entry's own roster
  comment). **Tier-A Free-Source Recovery is COMPLETE**; the long-term
  target remains **95/95**. **Portrait Completion Phase 2 is ACTIVE**,
  four people resolved (Benjamin Banneker and Joan of Arc via
  historically-grounded later-depiction paths, Ibn Khaldun via
  editorial_nonlikeness, Muhammad Ali via free-source recovery — the
  same pre-1968 LOC NYWTS work-for-hire basis as Martin Luther King Jr.
  and Malcolm X) of the original 9: Bruce
  Lee, Fela Kuti (Tier B) and Coco Chanel,
  Umm Kulthum (Tier C) remain fully open; Zheng He (Tier C) is now
  classified RIGHTS INQUIRY REQUIRED (Phase 2C-2 — a genuine artifact
  exists, but every reachable photograph is too low-resolution or
  rights-unstated); Rumi (Tier B) was re-investigated (Phase 2C-3, a
  broader pixel-level sweep across 3 institutions) and remains HOLD for
  a different, more specific reason than Phase 2A-1 found — a hard
  resolution ceiling on every publicly-servable image, not just
  crowding. See the branch table row above for both investigations'
  detail. Repeating generic Commons searches on the rest is not expected to
  succeed — Phase 2 instead needs differentiated strategies per person:
  rights acquisition/special-source recovery (e.g. direct contact with
  an estate, archive, or rights-holder), institutional archive recovery
  (unindexed/undigitized holdings a general web search won't surface),
  and — for pre-photography subjects — historically defensible
  depiction resolution (an image whose artistic/reconstruction status is
  itself honestly documented, not a search problem to solve). "HOLD" on
  any of these means no acceptable path exists under the sourcing
  methods tried so far, not permanent abandonment — every one stays
  revisitable under a new strategy, while provenance honesty and the
  existing rights standards stay non-negotiable. See the exposure audit
  for the full priority-score derivation. Full batch-by-batch history
  lives in `git log` (each release's own commit message), not restated
  here.
  Exposure-Priority Portrait Pass (2026-08, `chore/consolidated-dev-2026-08`)
  added 13 portraits (Gandhi, Atatürk, Julius Caesar, Ibn Sina, Toni
  Morrison, Wangari Maathai, Aung San Suu Kyi, Oprah Winfrey, Maimonides,
  Averroes, Yi Sun-sin, Hayao Miyazaki, Yayoi Kusama), selected by
  deterministic exposure signals (#1-match frequency, Similar-People
  in-degree, Opposite selection, editorial status) rather than raw
  coverage. Result: Top-20 Similar-in-degree coverage 11→20/20, Top-20
  #1-match coverage 13→16/20, portrait-less share of Similar-rail
  exposure mass 48.2%→16.5%, of #1-match mass 33.6%→19.8%. All sourced
  from Wikimedia Commons/PD/CC-compatible licenses only (Akira Kurosawa,
  Akio Morita deliberately skipped over unresolved US-copyright/URAA
  ambiguity; Yi Sun-sin, Ibn Sina, Maimonides, Averroes use later
  depictions with an explicit not-a-lifetime-likeness caveat in
  `portrait.attribution`). `e2e/person.visual.spec.ts`'s no-portrait
  fixture: socrates.
- **Custom domain**: `https://thegreatinside.com` is the canonical
  production origin (migrated from `the-great-inside.vercel.app`, which
  now permanently redirects). `www` also redirects to the apex.
- **Monetization**: "Deep Inside" (one-time paid feature) implemented on
  `feat/monetization-v1`, intentionally unmerged, no live payment infra.
- **Quiz Likert endpoint-clarity hotfix (2026-08)**: the 1-7 scale's two
  endpoint descriptions now sit together in one row beneath the
  unchanged 1-7 options row at every viewport, instead of splitting
  awkwardly into a column below 640px. Presentation only —
  `src/ui/components/quiz.tsx`'s `LikertScale`.
- **Directory taxonomy + progressive disclosure** (`directory_taxonomy_v1`,
  2026-08): the People Directory's filter UI is two collapsed-by-default
  axes — Profession/Activity and the 34-attribute/7-facet Personality/
  Trait taxonomy — replacing the old flat `tagIds` checklist. See
  [`docs/reference/directory-taxonomy.md`](../reference/directory-taxonomy.md).
- **Self-made/earned-distinction philosophy audit (2026-08)**: all 95
  people classified against `inclusion_v1`'s counterfactual test — 69
  Strong Self-Made Fit, 26 Earned but Advantaged, 0 Weak Fit. No roster
  change. Full record:
  [`docs/checkpoints/self-made-earned-distinction-audit-2026-08.md`](../checkpoints/self-made-earned-distinction-audit-2026-08.md).
- **Roster Expansion 125 evidence program (2026-09)**: 30 candidates
  researched/scored toward a future 96->125 expansion — 26 adequately
  evidenced (1, Miriam Makeba, `qa_passed` -> **promoted**, see below;
  rest `held`), 2 `IMPROVED_BUT_CEILING_REMAINS`, 2 `STRUCTURALLY_THIN`
  (Ibn Battuta, Ashoka). Alternate search for both `STRUCTURALLY_THIN`
  candidates is closed (`NO_PROVEN_REPLACEMENT` for both Chandragupta
  Maurya and Rabban Bar Sauma) — no swap performed. The other 29
  candidates: no live-roster or `src/` change. Full evidence state:
  [`docs/checkpoints/roster-expansion-125-FINAL-CONVERGENCE-DRAFT.md`](../checkpoints/roster-expansion-125-FINAL-CONVERGENCE-DRAFT.md).
- **Miriam Makeba promoted and profile-completed (2026-09, merged to
  `main`)**: promoted via `generateRoster11.ts` (single-slug allowlist,
  `feat/roster11-miriam-makeba`) — 95->96 people (`SEED_PEOPLE`/
  `peopleIndex.generated.ts`), 94->95 in the People Directory's default
  match-eligible-filtered view (both counts correct — see the
  count-semantics note at the top of this file). A follow-up corrective
  fix (`fix/miriam-makeba-complete-profile`) then completed her live
  profile, which the original promotion had left incomplete: a
  CC0-licensed portrait (Rob Mieremet/Anefo, 1969, Nationaal Archief) and
  editorial content (2 achievements, 2 moments, 1 turning point, 2
  interpretations, EN+KO), sourced entirely from her already-approved
  candidate evidence — no new research, no score/confidence/evidence
  changes. Editorial coverage for the pre-existing 95-person roster is
  unaffected (remains complete); Miriam Makeba now has editorial content
  too. Full record, delta, and validation for both the promotion and the
  corrective fix:
  [`roster11-miriam-makeba-promotion-DRAFT.md`](../checkpoints/roster11-miriam-makeba-promotion-DRAFT.md),
  [`roster11-miriam-makeba-profile-fix.md`](../checkpoints/roster11-miriam-makeba-profile-fix.md).
- **Roster-12 new-intake batch (2026-09, merged to `main`)**: with zero
  unpromoted `qa_passed` candidates left after Miriam Makeba, built a fresh 27-person discovery
  pool (none previously scored, none already live), froze 15 for full
  evidence packs and first scoring — 2 crossed `eligibility_v2` honestly.
  **Marcus Aurelius** promoted via `generateRoster12.ts` (single-slug
  allowlist) into `roster12.ts` — 96->97 people, 95->96 match-eligible —
  with a real portrait (Louvre Antonine-period bust, CC BY 2.5) and full
  EN/KO editorial content from first promotion, not a follow-up fix.
  **Che Guevara is `qa_passed` but not promoted**: no rights-clear,
  non-AI-generated portrait could be sourced this cycle (the Korda
  "Guerrillero Heroico" photograph's international copyright status is
  genuinely disputed — Korda himself successfully sued over commercial
  use in 2000; several Commons alternatives were rejected for the same
  reason, a false rights claim, or an AI-modification flag); his
  candidate JSON and lifecycle are untouched. The other 13 frozen
  candidates remain `held` — real evidence packs, genuine first scores,
  all missed only on `eligibility_v2`'s weighted coverage floor (not
  attribute count or confidence), a concrete target for a future
  evidence-deepening pass rather than new research. No previously-
  committed candidate's score/confidence/evidence/lifecycle changed
  (scoring-lock integrity: 0 flagged). Target remains 125; gap now 28.
  Full record: [`roster12-new-intake-batch.md`](../checkpoints/roster12-new-intake-batch.md).
- **Roster-13 new-intake batch (2026-09, `feat/roster13-new-intake-batch`,
  candidate-intake-only, merged to `main` as `023df19`)**: built a fresh
  29-person discovery pool, froze 18 for full evidence packs and first scoring.
  **0 of 18 crossed `eligibility_v2`** — every one missed solely on the
  weighted coverage floor (0.6), Fidel Castro closest at 0.599; two
  candidates (Robert Mugabe, Juan Perón) also came in at 17 rather than
  the intended 18 scored attributes due to a disclosed drafting
  miscount, left uncorrected since it does not change either outcome
  (both sit at coverage 0.505). All 18 `held` with exact numbers
  recorded. A bounded, single-check portrait retry for Che Guevara found
  no rights-clear alternative; his roster-12 blocker stands unchanged,
  candidate JSON untouched. No candidate promoted; no `roster13.ts`
  created (nothing product-ready to allowlist). Roster counts unchanged:
  97 people, 96 match-eligible, gap to 125 still 28. No previously-
  committed candidate's score/confidence/evidence/lifecycle altered
  (scoring-lock integrity: 0 flagged). Full record:
  [`roster13-new-intake-batch.md`](../checkpoints/roster13-new-intake-batch.md).
- **Roster-14 coverage-aware intake (2026-09,
  `feat/roster14-coverage-aware-intake`, merged to `main` as PR #7,
  merge commit `1decf00`)**: applied the
  roster-12/13 coverage postmortem's finding directly — raised the
  pre-freeze evidence target to ≥21-22-attribute-capable, built a fresh
  33-person discovery pool, froze 12 (smaller than roster-12/13's 15-18),
  scored every frozen candidate to 22-23 attributes. **11 of 12 crossed
  `eligibility_v2` honestly**: Abraham Lincoln, Theodore Roosevelt,
  Alexander Hamilton, Mark Twain, Ernest Hemingway, Elizabeth I, Otto von
  Bismarck, Leo Tolstoy, Sigmund Freud, Pablo Picasso, Gertrude Bell — all
  promoted via `generateRoster14.ts` (11-slug allowlist) into `roster14.ts`,
  all fully product-complete from first promotion (real Public Domain
  portraits verified live against Commons license metadata, full EN/KO
  editorial content, Korean display names) — zero product-blocked
  `qa_passed` this cycle. Queen Victoria (22 attributes, coverage 0.655) is
  the sole miss, short only on the high-confidence-count gate (4 of 22 at
  confidence ≥0.5, need 12) — remains `held`, untouched. 97->108 people,
  96->107 match-eligible, gap to 125 now 17. Two mechanical data-entry
  fixes made before eligibility was first computed (an invalid
  `impactDomains` value, five invalid `impact: "contextual"` values) — no
  score/confidence/evidenceType touched. No previously-committed
  candidate's score/confidence/evidence/lifecycle altered (scoring-lock
  integrity: 0 flagged). Full record:
  [`roster14-coverage-aware-intake.md`](../checkpoints/roster14-coverage-aware-intake.md).
- **Roster-15 coverage-aware intake (2026-09,
  `feat/roster15-coverage-aware-intake`, merged to `main` as PR #8,
  merge commit `33654c3` — not `c55cb57`, which is the branch's own
  head/feature commit)**: used roster-14's
  coverage-aware preflight as the standing method, unchanged. Built a
  fresh 34-person discovery pool (19 carried forward from roster-14's own
  preflighted-but-never-scored pool, 15 genuinely new), froze 12, scored
  every candidate to 22 attributes. **8 of 12 crossed `eligibility_v2`
  honestly**: Catherine the Great, Frederick the Great, James Joyce,
  Marlene Dietrich, Maya Angelou, Miles Davis, Nina Simone, Ruth Bader
  Ginsburg — all promoted via `generateRoster15.ts` (8-slug allowlist)
  into `roster15.ts`, all fully product-complete from first promotion
  (real Public Domain/CC0 portraits — 4 of 8 are recent-enough deaths
  where portrait rights were a genuine risk, resolved via U.S. federal
  government works and Dutch Nationaal Archief/Anefo CC0 photographs —
  full EN/KO editorial content, Korean display names) — zero
  product-blocked `qa_passed` this cycle. Agatha Christie, Thomas
  Jefferson, Ulysses S. Grant, and Henry Ford (all 22 attributes, all
  coverage ≥0.648) missed solely on the high-confidence-count gate and
  remain `held`. Notably, Thomas Jefferson's and Henry Ford's scoring
  deliberately included their most serious documented conduct (Jefferson's
  Sally Hemings relationship and sustained enslavement of over 600 people;
  Ford's Dearborn Independent antisemitic publishing campaign) rather than
  omitting or softening it, per CLAUDE.md's instruction never to rig
  results to flatter. 108->116 people, 107->115 match-eligible, gap to 125
  now 9. No previously-committed candidate's score/confidence/evidence/
  lifecycle altered (scoring-lock integrity: 0 flagged). Full record:
  [`roster15-coverage-aware-intake.md`](../checkpoints/roster15-coverage-aware-intake.md).
- **Roster-16 final intake (2026-09, `feat/roster16-final-intake`,
  merged to `main` as PR #9, merge commit `7a6e306`)**: refined the
  coverage-aware preflight with a depth question
  (>=12 attributes plausibly supportable near the high-confidence
  threshold via genuinely repeated/independent/multi-source
  corroboration), responding directly to roster-15's finding that its
  four misses all had adequate breadth but insufficient high-confidence-
  row count. Built a fresh 27-person discovery pool (9 carried forward
  from roster-15's own leftover pool, 3 genuinely new), froze 12, scored
  every candidate to 22-23 attributes. **11 of 12 crossed
  `eligibility_v2` honestly**: Duke Ellington, Martha Graham, Bertrand
  Russell, Charles Dickens, George Orwell, T. E. Lawrence, Elizabeth Cady
  Stanton, John D. Rockefeller, Katharine Hepburn, Bette Davis, Nellie
  Bly, Carl Jung — a 91.7% pass rate, matching roster-14 and exceeding
  roster-15's 66.7%. Only 9 production slots remained before the
  125-person target, so the first 9 `qa_passed` by frozen intake order
  were promoted via `generateRoster16.ts` (9-slug allowlist) into
  `roster16.ts`: Duke Ellington, Martha Graham, Bertrand Russell, Charles
  Dickens, George Orwell, T. E. Lawrence, Elizabeth Cady Stanton, John D.
  Rockefeller, Bette Davis — all fully product-complete from first
  promotion (real Public Domain/CC0/CC BY 4.0 portraits verified live
  against Commons/LOC/Rijksmuseum/DPLA license metadata, full EN/KO
  editorial content, Korean display names) — zero product-blocked
  `qa_passed` this cycle. **Nellie Bly and Carl Jung remain `qa_passed`
  but target-cap-deferred**, not held — fully eligible for a future cycle
  if the 125 target is ever raised. **Katharine Hepburn** (22 attributes,
  coverage 0.642, 14 high-confidence rows, clearing the depth-count gate
  comfortably) is `held`: her high-confidence *average* (0.54) fell just
  under the 0.55 threshold, a genuinely new miss pattern this cycle
  surfaced — the preflight's depth question predicts row *count*, not
  average strength within that band. 116->125 people, 115->124
  match-eligible. **Target: 125. Gap: 0. `ROSTER_125_TARGET_REACHED`.**
  Several turning points handle genuinely negative or complex documented
  conduct directly rather than flattering it (Bertrand Russell's three
  failed marriages, Charles Dickens's damaging 1858 separation, Bette
  Davis's Joan Crawford feud, Elizabeth Cady Stanton's split with her own
  movement over the 15th Amendment, John D. Rockefeller's predatory
  competitive tactics per Ida Tarbell's contemporary account, Martha
  Graham's one-directional studio culture). One mechanical test-threshold
  fix, not a score/calibration change: `greatness.test.ts`'s
  `independent_creator`/`leadership_drive` archetype-centroid guard
  raised 60->65 after Dickens's real `leadership_drive` row (68,
  confidence 0.5) shifted the shrinkage-blended centroid to 60.25. No
  previously-committed candidate's score/confidence/evidence/lifecycle
  altered (scoring-lock integrity: 0 flagged). Full record:
  [`roster16-final-intake.md`](../checkpoints/roster16-final-intake.md).

## Completed major phases (durable summary — do not re-read the archive for these)

- Phases 0–8: architecture, design system, dataset to 35→95 people, quiz
  v1→v2 (64 items, `taxonomy_v1.1`), matching hardening (`matching_v2`),
  quiz/results UI, target comparison + development content, full `ko-KR`
  localization. All closed, human-approved.
- Phase 9: Supabase accounts (Auth + Postgres), sign-in/out, historical
  result-snapshot fidelity (`ResultSnapshotV1`), account history. Closed.
- Phase 10: production deployment, wide-desktop editorial visual layout
  (Landing/Person/Results/Saved-Result/Compare), SEO/locale foundation,
  sharing/OG images, custom domain migration, legal pages (Privacy/Terms),
  "Delete all saved results." Closed, launched.
- Roster-1000 program (19 sessions): grew roster 35→95, built and froze
  `Roster Research & Scoring Protocol v1`, implemented `eligibility_v2`.
  See [`docs/checkpoints/roster.md`](../checkpoints/roster.md) for the
  current protocol summary.
- Editorial narrative content (`editorial_v1`): pilot + 6 backfill
  batches, Tier A/B complete. See
  [`docs/checkpoints/editorial.md`](../checkpoints/editorial.md).

Full historical detail for any of the above: `docs/archive/` — read only
to resolve a specific historical question, not by default.

## Test baseline (last known-good, re-verify before trusting)

**Latest, 2026-12-14** (PRs #94 and #96 together): `tsc --noEmit` clean, Vitest 11,568/11,568,
clean `next build --webpack` (2,046 static pages), Playwright 1,094/1,094 with `--workers=4`. With the
default 11 workers, three quiz-completion tests in `interestAreaMatching.spec.ts` timed out on this
machine, on unchanged `main` too. The paragraph below is from 2026-08 and is kept as history.

Verified on `main` at the 2026-08-28 Portrait Completion: Final
Free-Source Recovery — Muhammad Ali release (commit `d1b5652`): `tsc
--noEmit` clean · `vitest run` 670/670 (unchanged — this release added
no test files) · `next build --webpack` clean (via the Playwright
harness's build-then-serve step; standalone `next build` runs
intermittently crashed on this machine from worker-process memory
contention — see branch table row above) · `peopleDirectory.spec.ts` +
`person.visual.spec.ts` + `compare.visual.spec.ts` 109/109 (full
286-spec Playwright suite not re-run this release). Live production
check for Muhammad Ali (hero/PersonCard, ~1280px + ~390px, EN + KO):
all checks pass — serves from `/portraits/`, uncropped bust framing
intact, face sharp, attribution ("Ira Rosenberg, 1967 — Library of
Congress, New York World-Telegram & Sun Collection") and Public
Domain/pre-1968 work-for-hire rights wording unchanged, zero console
errors, zero horizontal overflow, zero external portrait dependency. A
roster-wide live sweep of all 95 production person pages confirmed
**89 local / 0 remote / 6 no-portrait**, all 89 declared local
portrait URLs returning HTTP 200. Prior baseline (2026-08-28 Portrait
Completion Phase 2D-2, commit `e5b3b1e`): `tsc --noEmit` clean ·
`vitest run` 670/670 · `next build --webpack` clean ·
`peopleDirectory.spec.ts` + `person.visual.spec.ts` +
`compare.visual.spec.ts` 109/109 · Playwright **286/286** at
`--workers=1`. Live production check for Ibn Khaldun
(hero/PersonCard, ~1280px + ~390px, EN + KO): all checks pass — serves
from `/portraits/`, boxed inscription and adjacent attribution
annotation both legible, editorial-nonlikeness label ("Editorial visual
· Not a likeness" / "편집용 이미지 · 실제 초상 아님") renders above the
caption, confirmed absent on Genghis Khan/Joan of Arc
(`historical_depiction`) and Leonardo da Vinci (unclassified), zero
console errors, zero horizontal overflow, zero external portrait
dependency. A roster-wide live sweep of all 95 production person pages
confirmed **88 local / 0 remote / 7 no-portrait**, 0 broken, and 0
external/non-local `src` — **zero** Wikimedia image references anywhere
in the roster. Prior baseline (2026-08-28 Portrait Completion Phase
2C-4, commit `6de9c9c`): same full gate, `vitest` 663/663, 87 local / 0
remote / 8 no-portrait at that point. Earlier baseline (2026-08-28
Portrait Completion Phase 2A-1, commit `844eca4`): same full gate,
`vitest` 662/662, 86 local / 0 remote / 9 no-portrait at that point.
Earlier baseline (2026-08-28 FINAL Tier-A Portrait Recovery batch,
commit `1a31807`): same full gate, 85 local / 0 remote / 10 no-portrait
at that point. Earlier baseline (2026-08 Final No-Portrait Coverage
batch, commit `1278609`): `tsc` clean, `vitest` 662/662, full
Playwright 281/281, a precise `<img src>` check across all 95 live
person pages confirming zero Wikimedia references anywhere in the
roster at that point too. Earlier baseline (2026-08 Editorial
Achievements Correction Batch 1 / Profile V2 / Hero redesign, commit
`b7a30ec`):
`editorialValidation.test.ts` 20/20, `i18n-audit.ts` zero missing keys,
matching simulation max #1 frequency 12.0% (Warren Buffett) —
unaffected by any portrait release, none of which touched editorial or
matching/scoring code. See [`docs/context/TESTING.md`](TESTING.md) for
what to run per change type.

## Next product checkpoint

Post-release, no blocking work outstanding. Zero remote-Wikimedia
portrait dependency remains anywhere in the roster; the categorical
`ERR_BLOCKED_BY_ORB` risk the Portrait Reliability Localization program
existed to fix stays closed. The Tier-A portrait-recovery queue (Martin
Luther King Jr., Malcolm X, Akira Kurosawa, Akio Morita) is fully
resolved, closing out the free-source/high-probability recovery phase.
Portrait Completion Phase 2 is now **active**: Benjamin Banneker
(Phase 2A-1) and Joan of Arc (Phase 2C-4) resolved via
historically-grounded later-depiction paths; Ibn Khaldun (Phase 2D-2)
resolved as the first `editorial_nonlikeness` instance — a real
manuscript folio explicitly presented as not a portrait, chosen only
after a final re-audit confirmed no defensible historical likeness of
him survives at all (unlike Banneker/Joan of Arc, this is not a
later-depiction tradition); Muhammad Ali (Final Free-Source Recovery)
resolved via the same pre-1968 LOC NYWTS work-for-hire rights basis
already used for Martin Luther King Jr. and Malcolm X. Zheng He
(Phase 2C-2) is
classified RIGHTS INQUIRY REQUIRED — a genuine Ming-era artifact exists,
but no reachable photograph clears the resolution/rights bar; the
Zheng He Historical Relics Exhibition Hall (Changle) is the identified
but not-yet-contacted next step. Rumi (Phase 2A-1, re-investigated
Phase 2C-3) remains HOLD — a genuinely traceable 1590s Ottoman
manuscript tradition exists across 3 institutions, but every publicly
reachable image is capped at a resolution too low for production use.
Portrait completion overall stays open with a long-term target of
95/95, 4 people remaining: differentiated strategies per person rather
than another generic Commons pass — rights acquisition/special-source
recovery, institutional archive recovery, or historically defensible
depiction resolution for pre-photography subjects (Tier B: Bruce Lee,
Fela Kuti; Tier C: Coco Chanel, Umm Kulthum)
— with "HOLD"/"RIGHTS INQUIRY REQUIRED" meaning no acceptable path yet,
not permanent abandonment. Candidates for a future session (none started
here): a human decision on deleting the now-fully-subsumed dev branches
listed above. Editorial content is fully closed (95/95, see above) —
not a candidate. The trait-card click-to-explain affordance once listed
here is done — see **Profile Trait Explanation UX** below.

- **Profile Trait Explanation UX** (2026-08, `feat/trait-explanation-ux`,
  **not yet merged**): clicking/tapping a Trait Constellation card opens
  an explanation — trait name, score + a 5-band 0-100 reading (Very Low
  … Very High, `src/core/interpretation/traitScoreBands.ts`), a
  centralized plain-language definition for all 34 attributes
  (`attribute.description.*` in `en.ts`/`ko.ts`), and, only when this
  person's own editorial content already ties that attribute to a
  concrete episode (`src/core/interpretation/traitExplanation.ts` reuses
  `PersonEditorialItem.attributeId`/`interpretationKey` — no new
  interpretation content authored), that interpretation text. Desktop:
  an anchored, edge-aware popover (non-modal `<dialog>` — a true modal
  would block clicking a different trait card to switch, which the spec
  requires). Mobile (≤640px, the existing breakpoint): the same `<dialog>`
  restyled as a bottom sheet, opened as a genuine modal (`showModal()`,
  not `.show()`) — corrected by a follow-up semantic/accessibility audit
  (`cdf6e9e`) after the original non-modal-everywhere version was found
  to let Tab/Shift+Tab reach trait cards still visible behind the sheet;
  `showModal()`'s native inert background/focus containment fixes this
  without a hand-rolled focus trap. That same audit also replaced the
  score bands' boundaries — originally mirrored from the unrelated
  Greatness Potential bands — with `docs/scoring-rubric-v1.md` §4's own
  center-out structure (45-55 as the rubric's explicit neutral center,
  not the low end). `tsc` clean, `vitest` 689/689,
  `e2e/traitExplanation.spec.ts` 14/14. No roster/editorial/matching/
  scoring/portrait/monetization files touched (either commit).
