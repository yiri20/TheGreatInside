/**
 * ROSTER 2 — 25 additional match-eligible profiles.
 *
 * Purpose per CLAUDE.md Phase 2 objective: stress-test the numerical system,
 * not content completeness. Chosen deliberately AGAINST clustering around the
 * "extraordinary achiever" stereotype the original 10 leaned toward:
 *
 *   - low risk tolerance as the ADVANTAGE it was (Buffett), not a flaw
 *   - high collaboration / low autonomy (Mandela, Goodall) alongside the
 *     original set's heavy tilt toward solitary independents
 *   - low leadership_drive specialists (Ramanujan, Rosalind Franklin, Rumi)
 *   - explicit conflict-seekers (Genghis Khan) vs. harmony-seekers (Confucius)
 *   - extreme specialists (Ramanujan: mathematics only) vs. generalists
 *     (Benjamin Franklin: science, politics, invention, diplomacy; Ibn
 *     Khaldun: history, sociology, philosophy, law)
 *   - regions absent from roster 1: sub-Saharan Africa, South Asia, Central
 *     Asia, North Africa, West Asia, Central Europe
 *   - eras absent or thin in roster 1: ancient (2), medieval (4)
 *
 * ANCIENT / MEDIEVAL EVIDENCE NOTE: Confucius, Socrates, Genghis Khan, Zheng
 * He, Rumi and Ibn Khaldun are scored on a DELIBERATELY SMALLER set of
 * attributes (18-22 of 30) — only the ones with real corroboration across
 * historical sources — rather than diluted across all 30 at low confidence.
 * This keeps eligibility honest: a thin ancient/medieval record should not be
 * forced to a full profile just to hit a target count. Confidence tops out
 * around 0.7 for these figures; documented-tier evidence is reserved for
 * eras with primary sources.
 *
 * REMOVED (2026-08, inclusion_v1 audit, see CLAUDE.md "Inclusion philosophy"):
 * Cleopatra VII. Her primary historical prominence is inseparable from an
 * inherited Ptolemaic throne — the counterfactual test fails: without the
 * throne, none of her diplomatic or administrative acts would have had a
 * platform to be notable from.
 *
 * REPLACED WITH (2026-08): Ibn Khaldun (1332-1406). Passes the counterfactual
 * test cleanly — the Muqaddimah's historiographic/sociological/economic
 * theory is recognized on its own intellectual merit, independent of his
 * family's minor administrative background. Restores North Africa
 * representation and adds a fourth medieval profile with a distinct
 * scholar-generalist trait shape (high cross_domain_range + systems_
 * abstraction alongside real, repeatedly-exercised political/judicial
 * leadership — unlike the pure-specialist or pure-conqueror shapes already
 * in the set).
 */
import { build, bio, wiki, type PersonSeed } from "./builder.js";
import type { Person } from "../../core/types.js";

const seeds: PersonSeed[] = [
  {
    id: "p_mozart",
    slug: "wolfgang-amadeus-mozart",
    canonicalName: "Wolfgang Amadeus Mozart",
    birthYear: 1756,
    deathYear: 1791,
    isLiving: false,
    era: "early_modern",
    nationalityCodes: ["AT"],
    regionCode: "central_europe",
    occupationIds: ["composer"],
    fieldIds: ["music"],
    impactDomains: ["artistic", "cultural"],
    tagIds: ["prodigy", "specialist"],
    archetypeIds: ["creative_creator"],
    // Portrait Sourcing Batch 1 (2026-08): REPLACES the prior Barbara Krafft
    // 1819 painting, which was posthumous (Mozart died 1791). This Lange
    // portrait was painted from life in 1782 by Mozart's own brother-in-law,
    // when Mozart was 26, and is regarded by historians as the most accurate
    // surviving likeness of Mozart -- the splotchy cheek texture visible in
    // the original (Mozart Museum, Salzburg) was verified by his own
    // contemporaries as true to life. Originally a small study later
    // affixed to a larger canvas intended to show Mozart at the piano,
    // which was never completed -- hence "unfinished." Verified live
    // against the Commons file page.
    //
    // Portrait Reliability Closure (2026-08): re-hosted locally at
    // public/portraits/wolfgang-amadeus-mozart-lange-1782.jpg after real
    // Playwright/Chromium verification reproduced intermittent
    // net::ERR_BLOCKED_BY_ORB on upload.wikimedia.org hotlinks (the CDN
    // returning HTTP 429 + an HTML body during request bursts, which
    // Chromium then blocks as a non-image response -- affected both new and
    // pre-existing portraits, an infrastructure issue, not a bad URL).
    //
    // Asset-Weight Closure (2026-08): the initially-localized file was the
    // untouched original (4180x5776, 11.2MB) -- far larger than any actual
    // render size (hero maxes out around 240px wide). Re-encoded via sharp/
    // mozjpeg, proportional resize to a 1600px longest side (lanczos3, no
    // sharpening) + quality-85 mozjpeg re-encode, metadata stripped -- no
    // crop, no upscale, no AI processing, aspect ratio preserved to within
    // integer-pixel rounding (0.723684 -> 0.723750). 4180x5776 -> 1158x1600,
    // 11.2MB -> 207KB (98.2% smaller). This is now a resized/recompressed
    // derivative of the approved original, not a byte-identical copy --
    // licenseUrl below still points to the live, full-resolution Commons
    // file page.
    portrait: {
      url: "/portraits/wolfgang-amadeus-mozart-lange-1782.jpg",
      width: 1158,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "Public Domain (artist died 1831)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Mozart_(unfinished)_by_Lange_1782.jpg",
      attribution: "Painted from life by Joseph Lange, 1782 — Mozart Museum, Salzburg",
    },
    // Profile V2 evidence closure (2026-08): two additional Wikipedia
    // articles, each directly fetched and inspected, close specific claims
    // (the 1762 Vienna/grand-tour details; the exact three-symphony dates)
    // the general biography article doesn't itself state in enough detail.
    sources: [
      wiki("mozart", "Wolfgang Amadeus Mozart"),
      {
        id: "src_mozart_grand_tour_wikipedia",
        kind: "wikipedia",
        title: "Mozart family grand tour",
        url: "https://en.wikipedia.org/wiki/Mozart_family_grand_tour",
      },
      {
        id: "src_mozart_symphony41_wikipedia",
        kind: "wikipedia",
        title: "Symphony No. 41 (Mozart)",
        url: "https://en.wikipedia.org/wiki/Symphony_No._41_(Mozart)",
      },
      { id: "src_mozart_linz_wikipedia", kind: "wikipedia", title: "Symphony No. 36 (Mozart)", url: "https://en.wikipedia.org/wiki/Symphony_No._36_(Mozart)" },
      { id: "src_mozart_haydn_quartets_wikipedia", kind: "wikipedia", title: "Haydn Quartets (Mozart)", url: "https://en.wikipedia.org/wiki/Haydn_Quartets_(Mozart)" },
      { id: "src_mozart_wikipedia", kind: "wikipedia", title: "Wolfgang Amadeus Mozart", url: "https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart" },
      { id: "src_mozart_own_words", kind: "archive", title: "Mozart: The Man and the Artist, as Revealed in His Own Words (letters, ed. Friedrich Kerst, Project Gutenberg)", url: "https://www.gutenberg.org/cache/epub/4042/pg4042.txt" },
      { id: "src_mozart_cambridge_dedication", kind: "archive", title: "Cambridge University Press — Mozart's Dedication Page (1785), translated", url: "https://www.cambridge.org/core/books/abs/mozart-the-haydn-quartets/appendix-mozarts-dedication-page-1785/4AD67F009CF900027487DF71668E37F4" },
      { id: "src_mozart_hollywood_bowl_linz", kind: "institution", title: "Hollywood Bowl — Symphony No. 36, \"Linz\" (programme note, quoting the letter of 31 October 1783)", url: "https://www.hollywoodbowl.com/works/symphony-no-36-linz" },
      { id: "src_mozart_indianapolis_39", kind: "institution", title: "Indianapolis Symphony Orchestra — Mozart: Symphony No. 39 (programme note)", url: "https://www.indianapolissymphony.org/backstage/program-notes/mozart-symphony-no-39/" },
    ],
    rows: {
      curiosity: [78, 0.6, "s", "N"],
      analytical_rigor: [68, 0.5, "i", "N"],
      intuitive_synthesis: [96, 0.85, "d", "A"],
      systems_abstraction: [72, 0.55, "i", "N"],
      independent_thinking: [78, 0.6, "s", "N"],
      creative_originality: [94, 0.88, "d", "A"],
      experimentation: [75, 0.6, "s", "N"],
      cross_domain_range: [55, 0.45, "i", "N"],
      aesthetic_sensitivity: [97, 0.92, "d", "A"],
      discipline: [72, 0.6, "s", "N"],
      deep_focus: [88, 0.75, "s", "A"],
      detail_orientation: [80, 0.65, "s", "N"],
      perfectionism: [78, 0.6, "s", "N"],
      execution_speed: [90, 0.8, "d", "A"],
      planning_orientation: [42, 0.5, "i", "N"],
      persistence: [78, 0.6, "s", "N"],
      adaptability: [72, 0.55, "i", "N"],
      risk_tolerance: [58, 0.45, "i", "N"],
      ambiguity_tolerance: [65, 0.45, "i", "N"],
      decisiveness: [75, 0.55, "i", "N"],
      social_assertiveness: [68, 0.55, "i", "N"],
      collaboration: [62, 0.5, "i", "N"],
      leadership_drive: [45, 0.45, "i", "N"],
      persuasiveness: [55, 0.4, "i", "N"],
      conflict_tolerance: [55, 0.4, "i", "N"],
      mastery_orientation: [92, 0.8, "d", "A"],
      achievement_drive: [68, 0.5, "i", "N"],
      competitiveness: [55, 0.4, "i", "N"],
      autonomy_need: [65, 0.5, "i", "N"],
      impact_motivation: [58, 0.4, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol): proactive_
      // agency (68, 0.55, s, D) — the 1781 break from the Archbishop of
      // Salzburg's employment, actively pursued to establish an independent
      // freelance career in Vienna rather than continuing an assigned
      // position; financially precarious for the rest of his life, hence
      // dual-edged. opportunity_sensing/resourcefulness/belief_updating:
      // checked against both poles, no qualifying episode found in either
      // direction — left missing, not defaulted from absence of high
      // evidence alone.
      proactive_agency: [68, 0.55, "s", "D"],
    },
  },
  {
    id: "p_beethoven",
    slug: "ludwig-van-beethoven",
    canonicalName: "Ludwig van Beethoven",
    birthYear: 1770,
    deathYear: 1827,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["DE"],
    regionCode: "central_europe",
    occupationIds: ["composer"],
    fieldIds: ["music"],
    impactDomains: ["artistic", "cultural"],
    tagIds: ["specialist", "overcame_adversity"],
    archetypeIds: ["creative_creator", "independent_creator"],
    // Legacy integrity remediation batch 2 (2026-09-13,
    // docs/checkpoints/legacy-integrity-batch2-three-person-remediation.md):
    // ranked #2 by a deterministic risk-triage of the 34-person
    // pre-candidate-pipeline cohort (only 1 source, 23 high-confidence rows
    // resting on an unsupported base set, 6 "documented"-tier claims among
    // them, no Wikidata QID). Re-researched from scratch; a real candidate
    // record now exists at
    // data-pipeline/candidates/ludwig-van-beethoven.json, the authoritative
    // source of truth this seed entry mirrors exactly. All 32 original
    // rows (30 base + 2 taxonomy_v1.1) audited against a fresh ledger (Jan
    // Swafford's independent biography, his own published letters, the
    // historical/legal record of the 1815-1820 custody battle for nephew
    // Karl, and the century-long sketchbook scholarship tradition
    // beginning with Nottebohm). 11 rows retained and rescored from that
    // evidence, 21 removed for lack of individually-attributable,
    // non-duplicative support this cycle. The Heiligenstadt Testament's
    // content of despair over his deafness was deliberately NOT used as
    // evidence for any row, per this project's standing precedent against
    // inferring personality from tragedy/health circumstance; the
    // already-established deafness-driven compositional method
    // substitution is kept for `resourcefulness` because it is his
    // constructive behavioral adaptation, not the health crisis itself.
    externalIdentity: { wikidataId: "Q255" },
    directoryVisible: true,
    // ROSTER-1000 portrait sourcing (2026-08): the best-known portrait of
    // Beethoven, painted from life in 1820. Verified live against the
    // Commons file page.
    // Portrait Reliability Localization Batch 1 (2026-08): confirmed
    // net::ERR_BLOCKED_BY_ORB in the roster-wide reliability audit. Root
    // cause resolved via the MediaWiki API (imageinfo): Wikimedia's storage
    // hash-path for this file changed since it was first sourced (old path
    // 6/6f/, current 2/2d/) -- the stored URL was pointing at a stale path
    // that now 404s from Wikimedia's own Swift storage, not a deleted or
    // replaced file. Identity verified via the API before downloading:
    // same file title/page, same 1598x1986 source dimensions. Re-hosted
    // locally at public/portraits/ludwig-van-beethoven-stieler-1820.jpg --
    // resized to a 1600px longest side + mozjpeg quality-85 re-encode
    // (lanczos3, no sharpening/upscale/crop/AI processing): 1598x1986/
    // 494KB -> 1287x1600/364KB (26.4% smaller). licenseUrl still points to
    // the live Commons file page.
    portrait: {
      url: "/portraits/ludwig-van-beethoven-stieler-1820.jpg",
      width: 1287,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Ludwig_van_Beethoven_(Stieler,_1820).jpg",
      attribution: "Painted from life by Joseph Karl Stieler, 1820, Beethoven-Haus, Bonn, Public Domain",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): this profile's own rationale below already documents the
    // deafness-driven method change and the 1809 three-patron annuity this
    // profile's Turning Point and a Moment are built on. The following
    // ADDITIONAL specifics were verified via a direct fetch and inspection
    // of src_beethoven_wikipedia on 2026-08-29 --
    //   - moved permanently to Vienna in November 1792, shortly before
    //     learning of his father's death;
    //   - told pianist Charles Neate in 1815 that his hearing loss began
    //     in 1798; secluded himself at Heiligenstadt April-October 1802,
    //     where he wrote the never-sent letter to his brothers (discovered
    //     posthumously) now called the Heiligenstadt Testament; the
    //     article states he "never became totally deaf," still able to
    //     distinguish low tones and sudden loud sounds in his final years;
    //   - completed and premiered the Ninth Symphony in 1824;
    //   - the three 1809 patrons were Archduke Rudolph, Prince Kinsky, and
    //     Prince Lobkowitz; Kinsky died in a riding accident in 1812,
    //     Lobkowitz went bankrupt in 1811, and Beethoven pursued legal
    //     action, recovering part of what he was owed by 1815;
    //   - middle-period ("heroic") works cited in Achievements: the Third
    //     Symphony (Eroica, 1803-04), Fifth Symphony (1808), opera Fidelio
    //     (premiered 1805).
    sources: [
      wiki("beethoven", "Ludwig van Beethoven"),
      { id: "src_beethoven_swafford", kind: "biography", title: "Jan Swafford, Beethoven: Anguish and Triumph (Houghton Mifflin Harcourt, 2014) -- independent scholarly biography" },
      { id: "src_beethoven_letters", kind: "archive", title: "Beethoven's own published correspondence to his nephew Karl (e.g. signed 'your most faithful father')" },
      { id: "src_beethoven_custody_history", kind: "press", title: "Historical/legal account of the 1815-1820 custody battle for nephew Karl, drawn from court and family records" },
      { id: "src_beethoven_sketchbooks", kind: "institution", title: "Sketchbook scholarship tradition originating with Gustav Nottebohm -- analysis of Beethoven's surviving manuscript sketchbooks, studied continuously for over a century" },
    ],
    doNotCopyKeys: ["dontcopy.beethoven.volatility"],
    rows: {
      // Surviving sketchbooks document him reimagining entire sections of
      // the Eroica Symphony's structure across many drafts, not merely
      // polishing detail -- a documented pattern of genuinely
      // restructuring rather than refining (Nottebohm-tradition
      // scholarship).
      creative_originality: [88, 0.62, "s", "A"],
      // First composer known to use sketchbooks in any systematic way,
      // devoting an unusually large proportion of his working time to
      // sustained, methodical refinement across decades.
      discipline: [88, 0.65, "s", "A"],
      // Fine-grained, note-by-note revision documented across surviving
      // sketchbooks, examined by generations of scholars down to
      // individual pitch and rhythm choices.
      detail_orientation: [85, 0.62, "s", "A"],
      // Sketchbooks show he "rejected initial drafts, striving to perfect
      // every note ... made many changes, rejected and reattempted until
      // he was satisfied" -- physically documented via surviving
      // manuscripts. Dual-edged: the same standard that produced his
      // mature style also strained relationships (Swafford: his temper
      // "occasionally drove away longtime friends and supporters").
      perfectionism: [90, 0.68, "s", "D"],
      // Sketchbook revision sustained across decades; separately, pursued
      // patrons who delayed payment relentlessly (Swafford), and pursued
      // legal action after patron Prince Lobkowitz's 1811 bankruptcy,
      // recovering part of what he was owed by 1815.
      persistence: [92, 0.65, "s", "A"],
      // During the 1815-1820 custody battle for nephew Karl: in 1816
      // forbade Karl from seeing his mother Johanna (enforced by police
      // when Karl attempted to see her); in 1817 enrolled Karl in a
      // boarding school and forbade Johanna from visiting without
      // permission. Dual-edged given the contested, traumatic effect on
      // Karl.
      decisiveness: [72, 0.55, "s", "D"],
      // During the custody battle, historians document "a wholesale
      // disregard for any point of view but his own"; he "began labeling
      // Karl as bad" while "constantly badmouthing" Johanna. Not scored at
      // floor: he also signed letters to Karl "your most faithful father,"
      // and sustained aristocratic patron relationships for decades
      // despite recurring friction (Swafford).
      collaboration: [35, 0.55, "s", "D"],
      // Relentless, friction-generating pursuit of patrons over delayed
      // payment (Swafford); separately, willingly sustained a 5-year
      // custody battle at real personal/professional cost -- during its
      // peak his compositional output "dipped considerably."
      conflict_tolerance: [80, 0.6, "s", "D"],
      // Near-total insistence on controlling decisions regarding Karl
      // without deferring to Johanna's views (1816 contact prohibition,
      // 1817 boarding-school placement); the same disposition is evident
      // in his general pattern of resisting external authority in patron
      // relationships.
      autonomy_need: [85, 0.6, "s", "D"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      //   - resourcefulness (82, 0.65, s, A) — progressive deafness from his
      //     late 20s forced a fundamental adaptation of his compositional
      //     method (specially cut pencils/notebooks, feeling vibrations,
      //     eventually composing entirely by internal imagination without
      //     hearing performances) — a genuine constraint met by
      //     recombining available means. The crisis itself (his despair,
      //     documented in the private Heiligenstadt Testament) is not used
      //     as evidence, only this constructive behavioral adaptation.
      //   - proactive_agency (75, 0.58, s, A) — the 1809 annuity: personally
      //     negotiated a stipend from three aristocratic patrons to remain
      //     in Vienna without a formal court/church position, self-directed
      //     rather than assigned, when he was being courted to leave for a
      //     position elsewhere.
      // opportunity_sensing/belief_updating: checked again this cycle,
      // still no qualifying episode either direction — left missing.
      resourcefulness: [82, 0.65, "s", "A"],
      proactive_agency: [75, 0.58, "s", "A"],
    },
  },
  {
    id: "p_nelson_mandela",
    slug: "nelson-mandela",
    canonicalName: "Nelson Mandela",
    birthYear: 1918,
    deathYear: 2013,
    isLiving: false,
    era: "contemporary",
    nationalityCodes: ["ZA"],
    regionCode: "sub_saharan_africa",
    occupationIds: ["political_leader", "lawyer"],
    fieldIds: ["politics", "civil_rights"],
    impactDomains: ["historical", "social"],
    tagIds: ["leader", "reconciliation", "endured_imprisonment"],
    archetypeIds: ["organizational_leader", "social_influencer"],
    sources: [
      wiki("mandela", "Nelson Mandela"),
      { id: "src_mandela_trc", kind: "archive", title: "Truth and Reconciliation Commission — official website", url: "https://www.justice.gov.za/trc/" },
      { id: "src_mandela_foundation_language", kind: "institution", title: "Nelson Mandela Foundation — Learning the Language of the Enemy: 1962 to 1985", url: "https://www.nelsonmandela.org/learning-the-language-of-the-enemy-1962-to-1985" },
      { id: "src_mandela_world_rugby", kind: "institution", title: "World Rugby — On this day in 1995: Mandela, Williams and Pienaar help unite South Africa", url: "https://www.world.rugby/news/572348/on-this-day-in-1995-mandela-williams-and-pienaar-help-to-change-south-africa" }, bio("mandela", "Nelson Mandela, Long Walk to Freedom (1994)"),
      { id: "src_mandela_foundation_1985", kind: "institution", title: "Nelson Mandela Foundation — 25 years since Nelson Mandela rejected PW Botha's offer", url: "https://nelsonmandela.org/news/entry/foundation-marks-25-years-since-nelson-mandela-rejected-pw-bothas-offer-of-" },
      { id: "src_mandela_rivonia_speech_wikipedia", kind: "wikipedia", title: "I Am Prepared to Die", url: "https://en.wikipedia.org/wiki/I_Am_Prepared_to_Die" },
      { id: "src_mandela_foundation_dock", kind: "archive", title: "Nelson Mandela Foundation — I am prepared to die", url: "https://www.nelsonmandela.org/news/entry/i-am-prepared-to-die" },
      { id: "src_mandela_coetsee_pbs", kind: "press", title: "Interview with Kobie Coetsee (PBS Frontline)", url: "https://www.pbs.org/wgbh/pages/frontline/shows/mandela/interviews/coetsee.html" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page:
    // originally sourced from Flickr (South Africa The Good News), dated
    // 13 May 2008, verified by a Commons administrator in 2010. Licensed
    // CC BY 2.0 — reuse permitted with attribution, not public domain.
    // Portrait Reliability Localization Batch 2 (2026-08): high
    // Similar-People in-degree (27), 2.2% #1-match. Already a modest
    // source, so NOT resized -- re-hosted locally at
    // public/portraits/nelson-mandela-2008.jpg via a mozjpeg quality-85
    // re-encode only (no crop/upscale/AI processing): 657x778/328KB ->
    // 657x778/69KB (79.0% smaller). licenseUrl still points to the live
    // Commons file page.
    portrait: {
      url: "/portraits/nelson-mandela-2008.jpg",
      width: 657,
      height: 778,
      source: "Wikimedia Commons (compressed)",
      license: "CC BY 2.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Nelson_Mandela-2008_(edit).jpg",
      attribution: "South Africa The Good News (sagoodnews.co.za), 2008, CC BY 2.0",
    },
    rows: {
      curiosity: [60, 0.45, "i", "N"],
      analytical_rigor: [68, 0.55, "s", "N"],
      intuitive_synthesis: [72, 0.5, "i", "N"],
      systems_abstraction: [72, 0.55, "s", "N"],
      independent_thinking: [85, 0.75, "s", "A"],
      creative_originality: [55, 0.4, "i", "N"],
      experimentation: [50, 0.4, "i", "N"],
      cross_domain_range: [52, 0.4, "i", "N"],
      aesthetic_sensitivity: [42, 0.35, "i", "N"],
      discipline: [88, 0.78, "d", "A"],
      deep_focus: [72, 0.6, "s", "N"],
      detail_orientation: [58, 0.45, "i", "N"],
      perfectionism: [52, 0.4, "i", "N"],
      execution_speed: [52, 0.4, "i", "N"],
      planning_orientation: [80, 0.65, "s", "A"],
      persistence: [98, 0.94, "d", "A"],
      adaptability: [88, 0.78, "d", "A"],
      risk_tolerance: [82, 0.7, "s", "D"],
      ambiguity_tolerance: [82, 0.65, "s", "A"],
      decisiveness: [80, 0.65, "s", "A"],
      social_assertiveness: [82, 0.7, "s", "N"],
      collaboration: [85, 0.75, "s", "A"],
      leadership_drive: [92, 0.85, "d", "A"],
      persuasiveness: [90, 0.82, "d", "A"],
      conflict_tolerance: [90, 0.8, "d", "D"],
      mastery_orientation: [62, 0.45, "i", "N"],
      achievement_drive: [75, 0.58, "s", "N"],
      competitiveness: [38, 0.4, "i", "N"],
      autonomy_need: [58, 0.45, "i", "N"],
      impact_motivation: [96, 0.9, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6). Considered opportunity_sensing
      // (reading that reconciliation, not retribution, was becoming
      // strategically necessary) but dropped on reflection: it clusters too
      // closely with proactive_agency below (same broad transition period)
      // and risks the "dramatic transformation as evidence for everything"
      // pattern this migration is explicitly auditing against. Kept only
      // the two most behaviorally distinct cells from that period, plus one
      // from a separate episode:
      //   - resourcefulness (75, 0.6, s): organized informal prisoner
      //     education on Robben Island using smuggled books and improvised
      //     study groups under harsh, materially poor conditions (Long Walk
      //     to Freedom) — a separate episode from the negotiations below.
      //   - proactive_agency (78, 0.62, s): initiated secret negotiations
      //     with the apartheid government from prison, without his own
      //     movement's full knowledge or authorization at first — a
      //     specific, controversial-at-the-time behavioral act (dual-edged).
      //   - belief_updating (72, 0.58, s): explicit shift from advocating
      //     armed struggle (co-founded Umkhonto we Sizwe) to prioritizing
      //     negotiated settlement as a matter of principle, not just
      //     tactics, developed during imprisonment.
      resourcefulness: [75, 0.6, "s", "A"],
      proactive_agency: [78, 0.62, "s", "D"],
      belief_updating: [72, 0.58, "s", "A"],
    },
  },
  {
    id: "p_mahatma_gandhi",
    slug: "mahatma-gandhi",
    canonicalName: "Mahatma Gandhi",
    birthYear: 1869,
    deathYear: 1948,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IN"],
    regionCode: "south_asia",
    occupationIds: ["political_leader", "lawyer"],
    fieldIds: ["politics", "civil_rights"],
    impactDomains: ["historical", "social"],
    tagIds: ["leader", "nonviolence", "ascetic"],
    archetypeIds: ["organizational_leader", "social_influencer"],
    // Verified 2026-08 via a direct fetch of the Commons file page. Chosen
    // over the more commonly used 1931 studio portrait (Elliott & Fry)
    // specifically because that file carries an active US-copyright warning
    // (URAA restoration risk, publication history unclear) — this one has an
    // explicit, unambiguous PD-US rationale instead. License/attribution
    // reproduced as given, not paraphrased or translated.
    // Portrait Reliability Localization Batch 2 (2026-08): highest
    // Similar-People in-degree of all 39 remaining remote portraits (30).
    // Data-hygiene correction while here (flagged by the prior reliability
    // audit): `attribution` was empty -- filled in from the Commons file
    // page's own extmetadata (photographer genuinely unrecorded; image
    // description + credit trace to the Gandhi Heritage Portal's Collected
    // Works of Mahatma Gandhi archive). No change to license/licenseUrl/
    // the image itself. Already a modest source, so NOT resized --
    // re-hosted locally at public/portraits/mahatma-gandhi-london-student.jpg
    // via a mozjpeg quality-85 re-encode only (no crop/upscale/AI
    // processing): 534x734/607KB -> 534x734/76KB (87.5% smaller).
    // licenseUrl still points to the live Commons file page.
    portrait: {
      url: "/portraits/mahatma-gandhi-london-student.jpg",
      width: 534,
      height: 734,
      source: "Wikimedia Commons (compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Gandhi_as_a_student_in_London.png",
      attribution: "Photographer unknown — Gandhi as a law student in London, c. 1888–1891; reproduced via the Gandhi Heritage Portal (Collected Works of Mahatma Gandhi archive)",
    },
    sources: [wiki("gandhi", "Mahatma Gandhi"),
      { id: "src_gandhi_ucla_dandi", kind: "institution", title: "UCLA, MANAS — Dandi: Salt March", url: "https://southasia.ucla.edu/history-politics/gandhi/dandi-march/" },
      { id: "src_gandhi_mkgandhi_salt", kind: "institution", title: "mkgandhi.org (Gandhi foundations) — Salt Satyagraha and Dandi March", url: "https://www.mkgandhi.org/articles/salt_satya.php" }, bio("gandhi", "Gandhi, An Autobiography: The Story of My Experiments with Truth (1927)")],
    doNotCopyKeys: ["dontcopy.gandhi.self_denial"],
    rows: {
      curiosity: [62, 0.45, "i", "N"],
      analytical_rigor: [58, 0.42, "i", "N"],
      intuitive_synthesis: [78, 0.55, "s", "N"],
      systems_abstraction: [68, 0.5, "i", "N"],
      independent_thinking: [90, 0.8, "d", "A"],
      creative_originality: [68, 0.5, "s", "N"],
      experimentation: [72, 0.55, "s", "N"],
      cross_domain_range: [50, 0.4, "i", "N"],
      aesthetic_sensitivity: [38, 0.35, "i", "N"],
      discipline: [95, 0.85, "d", "A"],
      deep_focus: [78, 0.6, "s", "N"],
      detail_orientation: [55, 0.4, "i", "N"],
      perfectionism: [72, 0.5, "s", "D"],
      execution_speed: [42, 0.4, "i", "N"],
      planning_orientation: [65, 0.48, "i", "N"],
      persistence: [96, 0.88, "d", "A"],
      adaptability: [75, 0.58, "s", "N"],
      risk_tolerance: [78, 0.62, "s", "D"],
      ambiguity_tolerance: [78, 0.58, "s", "A"],
      decisiveness: [70, 0.5, "i", "N"],
      social_assertiveness: [78, 0.6, "s", "N"],
      collaboration: [78, 0.62, "s", "A"],
      leadership_drive: [88, 0.75, "d", "A"],
      persuasiveness: [92, 0.82, "d", "A"],
      conflict_tolerance: [85, 0.7, "s", "D"],
      mastery_orientation: [65, 0.48, "i", "N"],
      achievement_drive: [68, 0.48, "i", "N"],
      competitiveness: [28, 0.42, "i", "N"],
      autonomy_need: [65, 0.48, "i", "N"],
      impact_motivation: [97, 0.88, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): opportunity_sensing (65, 0.5,
      // inference) — developed and tested satyagraha (mass civil
      // disobedience) against local grievances in South Africa before
      // recognizing and generalizing its potential at a much larger scale
      // for Indian independence; moderate confidence given the interpretive
      // framing involved. proactive_agency (88, 0.75, documented) — the
      // 1930 Salt March: personally organized and led a 24-day, 240-mile
      // march in deliberate defiance of British law, entirely self-
      // initiated. belief_updating (60, 0.45, inference, low confidence) —
      // biographical accounts describe an evolution in his stated positions
      // on caste over time under sustained challenge (notably from
      // B.R. Ambedkar); framed here only as documented change over time,
      // not an assessment of its adequacy. resourcefulness left unscored:
      // his ashram simple-living philosophy (already flagged via his own
      // doNotCopyKeys self-denial caution) is a stance, not evidenced
      // improvisation under constraint — same distinction applied to
      // Socrates's asceticism in Batch 1.
      opportunity_sensing: [65, 0.5, "i", "A"],
      proactive_agency: [88, 0.75, "d", "A"],
      belief_updating: [60, 0.45, "i", "N"],
    },
  },
  {
    id: "p_confucius",
    slug: "confucius",
    canonicalName: "Confucius",
    birthYear: -551,
    deathYear: -479,
    isLiving: false,
    era: "ancient",
    nationalityCodes: ["CN"],
    regionCode: "east_asia",
    occupationIds: ["philosopher", "teacher"],
    fieldIds: ["philosophy", "education"],
    impactDomains: ["historical", "educational", "cultural"],
    tagIds: ["philosopher", "administrator"],
    archetypeIds: ["scholarly_specialist", "organizational_leader"],
    // ROSTER-1000 portrait pilot (2026-08): a traditional, idealized
    // depiction (Tang Dynasty, ~750 CE, ~1,200 years after Confucius's
    // death — photography obviously did not exist) rather than a lifetime
    // likeness, per Part 17's explicit allowance for "non-photographic
    // historical representations... acceptable when defensibly
    // identified." This is the canonical traditional depiction widely used
    // across encyclopedic sources for exactly this reason, not an
    // arbitrary pick. Verified live against the Commons file page.
    portrait: {
      url: "/portraits/confucius-tang-dynasty.jpg",
      width: 350,
      height: 640,
      source: "Wikimedia Commons",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Confucius_Tang_Dynasty.jpg",
      attribution: "Traditional portrait attributed to Wu Daozi, Tang Dynasty (c. 8th century) — an idealized historical depiction, not a lifetime likeness",
    },
    // Ancient sourcing: scored on a smaller, better-corroborated subset rather
    // than diluted across all 30. See file header.
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the proactive_agency rationale below already documents
    // the private teaching pioneered open to all social classes, and the
    // Chen/Cai hardship anecdote, that this profile's Achievement and one
    // Moment are built on. The following ADDITIONAL claims were verified
    // via a direct fetch and inspection of src_confucius_wikipedia on
    // 2026-08-29, preserving the article's own chronology caveats rather
    // than flattening them --
    //   - born c. 551 BCE in the state of Lu (present-day Qufu, Shandong);
    //     father died when he was three, raised by his mother;
    //   - held official posts in Lu, reportedly rising to Minister of
    //     Crime, by 501 BCE; left Lu c. 497 BCE after his reforms went
    //     unadopted, then traveled among neighboring states for over a
    //     decade;
    //   - per the Analects (the article states this was compiled by
    //     disciples "not until many years after his death," not a
    //     contemporary record), Confucius described himself as "a
    //     transmitter, not a maker" -- consistent with, and more specific
    //     than, this profile's own existing "positions him as preserving
    //     received wisdom" framing above;
    //   - from c. 140 BCE, ideas developed under his name became the Han
    //     dynasty's official state philosophy and the basis of its
    //     civil-service examinations, a status that endured (with
    //     interruptions) into 1912; the article distinguishes Confucius's
    //     own teaching from later elaboration by Mencius, Xunzi, and
    //     Han/Song compilers (Zhu Xi named specifically), and separately
    //     notes 20th-century Cultural Revolution attacks on the LATER
    //     Confucian tradition. EVIDENCE-REMEDIATION DECISION: this material
    //     is about later reception/institutional transformation of his
    //     name, not a contested fact about Confucius's OWN conduct or
    //     legacy -- moved into this profile's Legacy synthesis, not kept
    //     as a Complexity item (a prior draft of this profile had
    //     mis-categorized it as one; corrected here).
    sources: [
      wiki("confucius", "Confucius"),
      { id: "src_confucius_sep", kind: "institution", title: "Stanford Encyclopedia of Philosophy — Confucius", url: "https://plato.stanford.edu/entries/confucius/" }, bio("confucius", "The Analects (compiled by disciples)"),
      { id: "src_confucius_analects_legge", kind: "archive", title: "The Analects of Confucius, Book VII (trans. James Legge, Project Gutenberg)", url: "https://www.gutenberg.org/cache/epub/3330/pg3330.html" },
    ],
    rows: {
      curiosity: [68, 0.6, "s", "N"],
      analytical_rigor: [62, 0.55, "s", "N"],
      systems_abstraction: [80, 0.62, "s", "A"],
      independent_thinking: [68, 0.55, "s", "N"],
      discipline: [90, 0.68, "s", "A"],
      deep_focus: [76, 0.58, "s", "N"],
      detail_orientation: [68, 0.55, "s", "N"],
      perfectionism: [60, 0.5, "i", "N"],
      planning_orientation: [80, 0.62, "s", "A"],
      persistence: [85, 0.65, "s", "A"],
      risk_tolerance: [32, 0.55, "s", "N"],
      social_assertiveness: [60, 0.5, "i", "N"],
      collaboration: [68, 0.55, "s", "N"],
      leadership_drive: [62, 0.5, "i", "N"],
      persuasiveness: [78, 0.6, "s", "A"],
      conflict_tolerance: [40, 0.55, "s", "N"],
      mastery_orientation: [88, 0.68, "s", "A"],
      achievement_drive: [60, 0.5, "i", "N"],
      competitiveness: [28, 0.55, "s", "N"],
      impact_motivation: [82, 0.6, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): pioneered private teaching open
      // regardless of hereditary/aristocratic status — self-initiated, not
      // commissioned by any ruler or office. opportunity_sensing,
      // resourcefulness, and belief_updating left unscored: no evidence of
      // environmental/pattern scanning (his framing is explicitly
      // backward-looking, "a transmitter, not a maker"); the Chen/Cai
      // hardship anecdote evidences endurance, not resourceful improvisation;
      // and his self-description positions him as preserving received wisdom,
      // not revising a position under evidence.
      proactive_agency: [72, 0.55, "s", "A"],
    },
  },
  {
    id: "p_socrates",
    slug: "socrates",
    canonicalName: "Socrates",
    birthYear: -470,
    deathYear: -399,
    isLiving: false,
    era: "ancient",
    nationalityCodes: ["GR"],
    regionCode: "southern_europe",
    occupationIds: ["philosopher"],
    fieldIds: ["philosophy"],
    impactDomains: ["historical", "educational"],
    tagIds: ["philosopher", "nonconformist"],
    archetypeIds: ["independent_creator", "scholarly_specialist"],
    // Final No-Portrait Coverage batch (2026-08): historical-ceiling case --
    // Socrates left no image made in his lifetime. This is the Louvre's
    // Roman-era marble bust (Ma 59), a copy of a lost Greek original
    // possibly by Lysippos, within the established ancient Socrates
    // portrait tradition -- NOT contemporary with him and NOT a lifetime
    // likeness; the tradition itself postdates him by centuries. Resized/
    // recompressed derivative. Verified live against the Commons file page.
    // Visual Provenance Schema backfill (2026-08): kind classified
    // historical_depiction -- a real, named ancient portrait tradition
    // (attributed original, documented Roman-era copying practice), not a
    // modern invention.
    portrait: {
      url: "/portraits/socrates-louvre-ma59.jpg",
      width: 1200,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "CC BY-SA 2.5",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Socrate_du_Louvre.jpg",
      attribution: "Photograph by Eric Gaba (\"Sting\"), 2005, CC BY-SA 2.5 — Louvre, Ma 59, a Roman-era copy (1st century AD) within the later ancient Socrates portrait tradition, not a lifetime likeness",
      kind: "historical_depiction",
    },
    // Remaining-19 Editorial Completion Batch 2 (2026-08): verified via a
    // direct fetch and inspection of src_socrates_wikipedia on 2026-08-30.
    // Ancient-evidence discipline applied throughout this profile: claims
    // are attributed to WHICH source they come from (Plato, Xenophon,
    // Aristophanes) rather than presented as flat historical fact, per the
    // article's own framing of the unresolved "Socratic problem" --
    //   - the elenchus (his questioning method) and his refusal of payment,
    //     unlike the fee-charging Sophists, are the closest things to
    //     consensus historical fact about his practice;
    //   - Plato's dialogues are the primary source for Socratic philosophy,
    //     but Plato outlived him by 50 years and "likely imported his own
    //     philosophical views into later dialogues" per the article --
    //     scholarly consensus does NOT treat Plato's Socrates as a verbatim
    //     historical transcript;
    //   - Xenophon's Memorabilia/Apology give an independent, "duller, less
    //     ironic" portrait lacking Plato's elenchus/ignorance themes --
    //     added as its own dedicated source below rather than folded into
    //     the existing Plato bio entry, so claims can cite the specific
    //     account they rest on;
    //   - Aristophanes's The Clouds (performed in his lifetime) caricatures
    //     him as an atheist Sophist; the article itself says "it is not
    //     clear whether [it] is useful in reconstructing the historical
    //     Socrates" -- used here only to note the caricature existed, not
    //     as evidence of his actual views;
    //   - born c. 470 BC in the Athenian deme of Alopece to a stoneworker
    //     father and a midwife mother; inherited enough of the family
    //     estate to be free of serious financial need despite his later
    //     reputation for poverty/asceticism;
    //   - married Xanthippe (in his fifties) and had three sons
    //     (Lamprocles, Menexenus, Sophroniscus);
    //   - per Plato, served in three Peloponnesian War campaigns (Potidaea,
    //     Delium, Amphipolis) and was noted for personal courage; a later
    //     tradition additionally credits him with saving Alcibiades's life
    //     at Potidaea, a specific detail the article flags as less certain
    //     than his service itself;
    //   - in 404 BC, under the oligarchic Thirty Tyrants, was ordered to
    //     help arrest a fellow Athenian, Leon of Salamis, for execution and
    //     was "the sole abstainer," risking the regime's retribution rather
    //     than comply (Plato's Apology);
    //   - tried in 399 BC on charges of impiety and corrupting the city's
    //     youth; per Plato's Apology, when the jury -- having convicted him
    //     -- asked him to propose his own penalty, he suggested free meals
    //     for life at public expense rather than exile or silence; the
    //     jury instead sentenced him to death;
    //   - executed the next morning by drinking hemlock, as depicted in
    //     Plato's Phaedo; the article notes only three trial-related works
    //     survive at all (Plato's Apology, Xenophon's Apology, Xenophon's
    //     Memorabilia), and more recent scholarship treats Plato's Apology
    //     as carrying more historical weight than the more literary Phaedo
    //     death scene;
    //   - nearly every major philosophical school of the following
    //     centuries -- Plato's Academy, Aristotle's Lyceum, the Cynics, the
    //     Stoics -- traced its roots back to him in some form.
    sources: [
      wiki("socrates", "Socrates"),
      bio("socrates", "Plato's dialogues (secondary account)"),
      bio("socrates_xenophon", "Xenophon, Memorabilia and Apology of Socrates (secondary account)"),
    ],
    rows: {
      curiosity: [90, 0.65, "s", "A"],
      analytical_rigor: [82, 0.6, "s", "A"],
      independent_thinking: [95, 0.68, "s", "A"],
      creative_originality: [70, 0.5, "i", "N"],
      discipline: [65, 0.5, "i", "N"],
      deep_focus: [78, 0.55, "s", "N"],
      execution_speed: [35, 0.5, "i", "N"],
      planning_orientation: [30, 0.5, "i", "N"],
      persistence: [82, 0.6, "s", "A"],
      ambiguity_tolerance: [85, 0.6, "s", "A"],
      decisiveness: [55, 0.45, "i", "N"],
      social_assertiveness: [88, 0.62, "s", "N"],
      collaboration: [45, 0.5, "i", "N"],
      leadership_drive: [40, 0.5, "s", "N"],
      persuasiveness: [82, 0.6, "s", "A"],
      conflict_tolerance: [92, 0.68, "s", "D"],
      mastery_orientation: [78, 0.55, "s", "N"],
      competitiveness: [55, 0.42, "i", "N"],
      autonomy_need: [90, 0.65, "s", "A"],
      impact_motivation: [72, 0.52, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): sustained unlicensed public
      // questioning in the Athenian agora, unaffiliated with any office or
      // institution, continued despite social friction and his own trial —
      // self-initiated and unassigned (Apology). opportunity_sensing,
      // resourcefulness, and belief_updating left unscored: his method
      // targets OTHERS' beliefs, not a documented instance of revising his
      // own; his asceticism is a philosophical stance toward material
      // things, not evidenced improvisation under constraint; no evidence of
      // environmental/pattern scanning.
      proactive_agency: [82, 0.6, "s", "D"],
    },
  },
  {
    id: "p_warren_buffett",
    slug: "warren-buffett",
    canonicalName: "Warren Buffett",
    birthYear: 1930,
    isLiving: true,
    era: "contemporary",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["investor"],
    fieldIds: ["finance", "business"],
    impactDomains: ["wealth_creation", "industrial"],
    tagIds: ["specialist", "low_risk", "patient"],
    archetypeIds: ["scholarly_specialist"],
    // ROSTER-1000 portrait pilot (2026-08): a US federal government work
    // (White House official photography, 2010 Presidential Medal of
    // Freedom ceremony) — public domain in the US under 17 U.S.C. §105,
    // verified live against the Commons file page. Low resolution
    // (231x228) is a real, honestly-recorded limitation of this specific
    // source image, not a licensing concern.
    // Portrait Reliability Localization Batch 2 (2026-08): highest-
    // exposure remaining remote portrait in the reliability audit
    // (12.0% #1-match frequency, in-degree 12). Already a small source,
    // so NOT resized -- re-hosted locally at
    // public/portraits/warren-buffett-white-house-2010.jpg via a mozjpeg
    // quality-85 re-encode only (no crop/upscale/AI processing):
    // 231x228/26KB -> 231x228/8KB (68.8% smaller). licenseUrl still
    // points to the live Commons file page.
    portrait: {
      url: "/portraits/warren-buffett-white-house-2010.jpg",
      width: 231,
      height: 228,
      source: "Wikimedia Commons (compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Warren_Buffett_in_2010_(cropped).jpg",
      attribution: "The White House, 2010",
    },
    // Profile V2 evidence closure (2026-08): two primary-source additions,
    // both directly fetched and inspected (not assumed from a general
    // Wikipedia/biography citation) to close specific claims the original
    // pilot pass had mis-cited to src_buffett_wikipedia without the article
    // actually stating them.
    sources: [
      wiki("buffett", "Warren Buffett"),
      bio("buffett", "Alice Schroeder, The Snowball (2008)"),
      {
        id: "src_buffett_1998_letter",
        kind: "archive",
        title: "Berkshire Hathaway 1998 Chairman's Letter to Shareholders",
        url: "https://www.berkshirehathaway.com/letters/1998htm.html",
      },
      {
        id: "src_buffett_1996_annual_report",
        kind: "archive",
        title: "Berkshire Hathaway 1996 Annual Report (Chairman's Letter)",
        url: "https://www.berkshirehathaway.com/1996ar/1996.html",
      },
      { id: "src_buffett_1989_letter", kind: "archive", title: "Berkshire Hathaway: Chairman's Letter, 1989", url: "https://www.berkshirehathaway.com/letters/1989.html" },
    ],
    rows: {
      curiosity: [65, 0.55, "s", "N"],
      analytical_rigor: [92, 0.85, "d", "A"],
      intuitive_synthesis: [55, 0.45, "i", "N"],
      systems_abstraction: [82, 0.68, "s", "A"],
      independent_thinking: [85, 0.75, "s", "A"],
      creative_originality: [45, 0.4, "i", "N"],
      experimentation: [35, 0.4, "i", "N"],
      cross_domain_range: [50, 0.42, "i", "N"],
      aesthetic_sensitivity: [30, 0.35, "i", "N"],
      discipline: [95, 0.88, "d", "A"],
      deep_focus: [88, 0.75, "s", "A"],
      detail_orientation: [85, 0.72, "s", "A"],
      perfectionism: [58, 0.45, "i", "N"],
      execution_speed: [42, 0.5, "s", "N"],
      planning_orientation: [82, 0.68, "s", "A"],
      persistence: [92, 0.82, "d", "A"],
      adaptability: [55, 0.45, "i", "N"],
      risk_tolerance: [25, 0.72, "d", "A"],
      ambiguity_tolerance: [60, 0.48, "i", "N"],
      decisiveness: [70, 0.55, "s", "N"],
      social_assertiveness: [62, 0.5, "i", "N"],
      collaboration: [58, 0.45, "i", "N"],
      leadership_drive: [58, 0.48, "i", "N"],
      persuasiveness: [70, 0.55, "s", "N"],
      conflict_tolerance: [45, 0.4, "i", "N"],
      mastery_orientation: [90, 0.78, "d", "A"],
      achievement_drive: [78, 0.6, "s", "N"],
      competitiveness: [65, 0.5, "i", "N"],
      autonomy_need: [72, 0.55, "s", "N"],
      impact_motivation: [55, 0.42, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6).
      //   - opportunity_sensing (60, 0.58, s, D) — MIXED-EVIDENCE RE-SCORE
      //     (symmetry audit, 2026-08; was 92, d, A). HIGH evidence: value
      //     investing's core skill, recognizing mispriced opportunities
      //     before the wider market within his analytical frame (American
      //     Express during the salad-oil scandal, GEICO), central to his
      //     identity and extensively documented, beyond generic
      //     analytical_rigor. LOW evidence, equally well documented and
      //     self-acknowledged: decades-long avoidance of technology
      //     investing (no major position until IBM 2011, Apple 2016)
      //     despite the rise of transformative technology companies being
      //     an increasingly obvious, non-speculative shift, not a weak
      //     signal — he has repeatedly stated in shareholder letters and
      //     interviews that this was an error, not merely caution. His own
      //     "circle of competence" doctrine is itself a stated, deliberate
      //     policy of NOT scanning broadly outside a bounded domain — close
      //     to the opposite of the general, cross-domain construct this
      //     attribute is defined to measure (see attribute definition:
      //     must generalize beyond one person's chosen niche). Read on the
      //     BROAD construct as instructed (general environmental scanning,
      //     not "skill within a self-chosen frame"), the well-documented,
      //     self-admitted failure to sense a major, obvious, sustained
      //     shift outweighs the narrow-frame skill enough to move the score
      //     substantially below its original value, not merely trim it —
      //     not averaged mechanically, reasoned as a single judgment call
      //     given the genuine tension. Marked dual-edged: the same
      //     narrow-frame discipline that caused the tech-investing miss
      //     also protected him from the dot-com crash.
      //   - proactive_agency (75, 0.65, s): took control of Berkshire
      //     Hathaway in 1965 by buying up shares after a dispute with
      //     existing management, rather than waiting to be invited.
      //   - belief_updating (85, 0.75, d): explicitly and repeatedly
      //     discussed, in his own shareholder letters and interviews, his
      //     shift from Benjamin Graham's "cigar-butt" cheap-but-mediocre
      //     investing toward "wonderful companies at fair prices" under
      //     Charlie Munger's influence and specific evidence (See's
      //     Candies) — one of the most clearly self-articulated reversals
      //     in the roster.
      //   - resourcefulness: re-tested against the symmetry audit's strict
      //     three-part low-pole test (genuine constraint + viable
      //     substitute existed + demonstrated refusal to adapt) — no
      //     qualifying episode found in either direction. Childhood
      //     entrepreneurial ventures are real but minor next to his
      //     defining adult career, which operates with abundant capital.
      //     Left missing.
      opportunity_sensing: [60, 0.58, "s", "D"],
      proactive_agency: [75, 0.65, "s", "N"],
      belief_updating: [85, 0.75, "d", "A"],
    },
  },
  {
    id: "p_coco_chanel",
    slug: "coco-chanel",
    canonicalName: "Coco Chanel",
    birthYear: 1883,
    deathYear: 1971,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["FR"],
    regionCode: "western_europe",
    occupationIds: ["fashion_designer", "entrepreneur"],
    fieldIds: ["design", "business"],
    impactDomains: ["cultural", "entrepreneurial", "industrial"],
    tagIds: ["founder", "self_taught", "independent"],
    archetypeIds: ["creative_creator", "entrepreneurial_builder"],
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the opportunity_
    // sensing/proactive_agency rationale below already documents the
    // post-WWI jersey-fabric shift and the Boy Capel buyout this profile's
    // Moment/Achievement are built on. The following ADDITIONAL claims were
    // verified via a direct fetch and inspection of src_chanel_wikipedia on
    // 2026-08-30 --
    //   - born 1883 in Saumur; entered the Aubazine orphanage at 11 after
    //     her mother's death, where she learned to sew;
    //   - opened a millinery boutique at 21 rue Cambon, Paris, in 1910, and
    //     a Deauville shop in 1913 financed by her then-lover Arthur "Boy"
    //     Capel; by 1935 her house employed 4,000 people;
    //   - introduced Chanel No. 5 in 1921; the 1926 "little black dress"
    //     (Vogue compared its democratizing reach to the Ford Model T); the
    //     1923 Chanel suit (functional pockets, no restrictive darts,
    //     tested on models performing ordinary movement); the 1955 2.55
    //     quilted bag;
    //   - closed her house at the outbreak of WWII in 1939, putting roughly
    //     4,000 employees out of work, and did not return to design for
    //     fifteen years; reopened in 1954 at 70, financed again by Pierre
    //     Wertheimer, to initial press skepticism that Vogue's March 1954
    //     feature reversed, restoring the house's standing;
    //   - died in Paris in 1971.
    // WARTIME CONDUCT (COMPLEXITY): during the German occupation of Paris
    // she resided at the Hotel Ritz (also German military headquarters)
    // and began a relationship with Baron Hans Gunther von Dincklage, a
    // German diplomat with intelligence ties; she separately petitioned
    // German officials to gain sole control of Parfums Chanel by invoking
    // Aryan property law against her Jewish business partners, the
    // Wertheimer family, who had preemptively transferred nominal
    // ownership to a non-Jewish associate. This is verified via a
    // dedicated additional source (Hal Vaughan's Sleeping with the Enemy,
    // added below as its own bio() entry, not folded into the general
    // Wikipedia citation) which examined declassified French intelligence
    // files listing her under an agent number and describing a wartime
    // mission ("Operation Modellhut") to carry a German peace feeler to
    // Winston Churchill that collapsed when her own intermediary denounced
    // her to British intelligence. What the article treats as documented:
    // the Ritz residence, the Dincklage relationship, the attempt on the
    // Wertheimers' ownership. What it treats as disputed among historians:
    // the extent of her active participation in German intelligence work
    // versus a wartime relationship of convenience -- French Resistance
    // historian Serge Klarsfeld is quoted cautioning "having a spy number
    // doesn't necessarily mean she was personally involved." She was
    // interrogated after Paris's 1944 liberation but never charged, then
    // lived in Switzerland for several years before her 1954 return.
    sources: [wiki("chanel", "Coco Chanel"),
      { id: "src_chanel_house_1910s", kind: "institution", title: "Chanel — The 1910s (company history)", url: "https://www.chanel.com/us/about-chanel/the-house-of-chanel/1910/" },
      { id: "src_chanel_vam", kind: "institution", title: "Victoria and Albert Museum — Gabrielle Chanel: dressing the modern woman", url: "https://www.vam.ac.uk/articles/gabrielle-chanel-dressing-the-modern-woman" }, bio("chanel_vaughan", "Hal Vaughan, Sleeping with the Enemy: Coco Chanel's Secret War (2011)")],
    rows: {
      curiosity: [72, 0.55, "s", "N"],
      analytical_rigor: [58, 0.45, "i", "N"],
      intuitive_synthesis: [85, 0.68, "s", "A"],
      systems_abstraction: [55, 0.42, "i", "N"],
      independent_thinking: [92, 0.8, "d", "A"],
      creative_originality: [90, 0.78, "d", "A"],
      experimentation: [78, 0.62, "s", "A"],
      cross_domain_range: [55, 0.42, "i", "N"],
      aesthetic_sensitivity: [96, 0.9, "d", "A"],
      discipline: [82, 0.65, "s", "A"],
      deep_focus: [78, 0.6, "s", "N"],
      detail_orientation: [82, 0.65, "s", "A"],
      perfectionism: [85, 0.68, "s", "D"],
      execution_speed: [75, 0.58, "s", "N"],
      planning_orientation: [62, 0.48, "i", "N"],
      persistence: [90, 0.75, "s", "A"],
      adaptability: [82, 0.65, "s", "A"],
      risk_tolerance: [85, 0.7, "s", "D"],
      ambiguity_tolerance: [72, 0.55, "i", "N"],
      decisiveness: [85, 0.7, "s", "A"],
      social_assertiveness: [82, 0.68, "s", "N"],
      collaboration: [48, 0.5, "s", "N"],
      leadership_drive: [80, 0.65, "s", "A"],
      persuasiveness: [78, 0.62, "s", "A"],
      conflict_tolerance: [78, 0.6, "s", "D"],
      mastery_orientation: [80, 0.62, "s", "A"],
      achievement_drive: [85, 0.68, "s", "N"],
      competitiveness: [78, 0.6, "s", "N"],
      autonomy_need: [92, 0.78, "d", "A"],
      impact_motivation: [72, 0.55, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      //   - opportunity_sensing (82, 0.68, s, A) — recognized the post-WWI
      //     shift toward practical, comfortable women's clothing (moving
      //     away from corsetry) and popularized jersey fabric for fashion
      //     before mainstream houses did.
      //   - proactive_agency (75, 0.6, s, A) — bought out her early backer
      //     Boy Capel's financial stake to secure full ownership/control of
      //     her business, a self-directed assertion of independence.
      // resourcefulness deliberately left unscored despite jersey fabric
      // also being cheap/utilitarian at the time: on reflection this is the
      // same underlying episode as opportunity_sensing (one story of
      // adopting an available material for an emerging need), not two
      // independently observable facts — kept out rather than
      // double-counted, per the episode-reuse discipline. belief_updating:
      // no supporting evidence either direction.
      opportunity_sensing: [82, 0.68, "s", "A"],
      proactive_agency: [75, 0.6, "s", "A"],
    },
  },
  {
    id: "p_nikola_tesla",
    slug: "nikola-tesla",
    canonicalName: "Nikola Tesla",
    birthYear: 1856,
    deathYear: 1943,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["RS", "US"],
    regionCode: "central_europe",
    occupationIds: ["inventor", "engineer"],
    fieldIds: ["engineering", "physics"],
    impactDomains: ["technological", "engineering", "innovation"],
    tagIds: ["independent", "poor_business_sense"],
    archetypeIds: ["technical_innovator", "independent_creator"],
    // Legacy integrity remediation batch 2 (2026-09-13,
    // docs/checkpoints/legacy-integrity-batch2-three-person-remediation.md):
    // ranked #3 by a deterministic risk-triage of the 34-person
    // pre-candidate-pipeline cohort (only 1 source, 24 high-confidence rows
    // resting on an unsupported base set, 8 "documented"-tier claims among
    // them, no Wikidata QID). Re-researched from scratch; a real candidate
    // record now exists at data-pipeline/candidates/nikola-tesla.json, the
    // authoritative source of truth this seed entry mirrors exactly. All
    // 31 original rows (30 base + 1 taxonomy_v1.1) audited against a fresh
    // ledger (Tesla's own 1919 autobiography My Inventions, fetched
    // directly from Wikisource; W. Bernard Carlson's independent modern
    // scholarly biography; Marc Seifer's independent biography). 13 rows
    // retained and rescored, creative_originality re-added on separate
    // grounds (the AC induction motor/Tesla coil as documented inventions,
    // distinct from the mental-simulation-method evidence), 1 new row
    // added (opportunity_sensing), 17 removed for lack of
    // individually-attributable, non-duplicative support this cycle.
    // Popular sources frame Tesla's counting/calculation habits as
    // symptoms of a diagnosed condition; per this project's standing
    // prohibition on inferring diagnosis or mental illness for any person,
    // no diagnostic framing is used anywhere below -- detail_orientation/
    // perfectionism are sourced to the documented BEHAVIOR alone, never a
    // label.
    externalIdentity: { wikidataId: "Q9036" },
    directoryVisible: true,
    // ROSTER-1000 portrait pilot (2026-08): verified live against the
    // actual Commons file page before being added.
    portrait: {
      url: "/portraits/nikola-tesla-circa-1890.jpg",
      width: 940,
      height: 1260,
      source: "Wikimedia Commons",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Tesla_circa_1890.jpeg",
      attribution: "Napoleon Sarony",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the proactive_agency rationale below already documents
    // the Edison pay dispute and the self-directed shift to Westinghouse
    // this profile's Turning Point and a Moment are built on. The
    // following ADDITIONAL claims were verified via a direct fetch and
    // inspection of src_tesla_wikipedia on 2026-08-29 --
    //   - patented an AC induction motor in 1888, licensed to Westinghouse
    //     that year ($60,000 cash/stock plus $2.50/horsepower royalty);
    //     Westinghouse's AC system powered the 1893 World's Columbian
    //     Exposition and won the Niagara Falls power contract;
    //   - introduced the resonant high-voltage transformer known as the
    //     Tesla coil in 1891;
    //   - in 1891, released Westinghouse from its royalty-payment clause
    //     to help the company survive the aftermath of the Panic of 1890;
    //   - built the Wardenclyffe Tower (1901-1905) on Long Island as a
    //     wireless transmission station after J.P. Morgan's $150,000
    //     investment; the project collapsed in 1905 after Marconi's
    //     December 1901 transatlantic transmission and the loss of
    //     further backing;
    //   - died in New York in January 1943, effectively bankrupt, most
    //     patents already expired.
    sources: [
      wiki("tesla", "Nikola Tesla"),
      { id: "src_tesla_my_inventions", kind: "archive", title: "Nikola Tesla, My Inventions (serialized autobiography, Electrical Experimenter, 1919; public domain) -- his own words" },
      { id: "src_tesla_carlson", kind: "biography", title: "W. Bernard Carlson, Tesla: Inventor of the Electrical Age (Princeton University Press, 2013) -- independent, widely-regarded modern scholarly biography" },
      { id: "src_tesla_seifer", kind: "biography", title: "Marc J. Seifer, Wizard: The Life and Times of Nikola Tesla (1996) -- independent biography using primary sources (letters, notebooks, FBI files)" },
    ],
    doNotCopyKeys: ["dontcopy.tesla.commercialisation"],
    rows: {
      // His own account: "It is absolutely immaterial to me whether I run
      // my turbine in thought or test it in my shop ... In twenty years
      // there has not been a single exception" -- a specific, extraordinary
      // claim about the verification reliability of his mental-simulation
      // method (My Inventions).
      analytical_rigor: [88, 0.62, "s", "A"],
      // His own description of his invention method: "When I get an idea I
      // start at once building it up in my imagination. I change the
      // construction, make improvements and operate the device in my
      // mind" -- constructing and refining a complete working system
      // entirely through mental synthesis before physical construction.
      intuitive_synthesis: [90, 0.65, "s", "A"],
      // His own account of his Polytechnic Institute year: "I regularly
      // started my work at three o'clock in the morning and continued
      // until eleven at night, no Sundays or holidays excepted"; under
      // Edison, "my regular hours were from 10.30 A.M. until 5 o'clock the
      // next morning without a day's exception" for nearly a year (My
      // Inventions).
      discipline: [92, 0.68, "s", "A"],
      // The same documented multi-month/near-year work-hour regimens
      // required sustained continuous engagement for 18-20 hour stretches,
      // not merely long total hours (My Inventions).
      deep_focus: [88, 0.62, "s", "A"],
      // His own account describes precise, quantified personal habits --
      // counting his steps on walks and calculating the cubic content of
      // his food -- documented behavior, not a diagnosis, used here only
      // as evidence of exacting attention to minute detail (My Inventions).
      detail_orientation: [82, 0.58, "s", "N"],
      // His own words: of his counting habit, "if I missed I felt impelled
      // to do it all over again ... even if it took hours" -- an extremely
      // low self-imposed tolerance for an incomplete or imperfect
      // self-set task (My Inventions), used purely as documented behavior.
      perfectionism: [85, 0.6, "s", "D"],
      // Left Edison's company after a documented pay dispute over dynamo
      // improvements, then partnered with Westinghouse to champion AC
      // power on his own technical conviction, directly against his former
      // employer's competing DC standard (Carlson).
      independent_thinking: [90, 0.65, "s", "A"],
      // In 1891, voluntarily released Westinghouse from its royalty-
      // payment clause on his AC patents specifically to help the company
      // survive the financial aftermath of the Panic of 1890 -- prioritizing
      // his invention's broader commercial survival over personal royalty
      // income.
      impact_motivation: [80, 0.6, "s", "A"],
      // Self-directed departure from Edison's company and initiation of
      // the Westinghouse partnership to champion AC power, unprompted by
      // any employer (Carlson).
      proactive_agency: [75, 0.58, "s", "A"],
      // Walked away from Edison over an unmet compensation promise,
      // accepting only "a beautifully engraved certificate of stock of
      // hypothetical value" rather than the promised payment (his own
      // account, My Inventions); separately bet his career on the
      // then-contested AC approach against the era's dominant DC
      // establishment.
      risk_tolerance: [80, 0.58, "s", "D"],
      // Secured J.P. Morgan's $150,000 investment in the Wardenclyffe
      // wireless-transmission project on a promised 6-month
      // Atlantic-spanning timeline; Carlson describes him as an inventor
      // who "skillfully sold his inventions to the public through
      // mythmaking and illusion." The same skill that secured major
      // backing also produced a commitment he could not deliver.
      persuasiveness: [72, 0.5, "s", "D"],
      // Aboard the S.S. Oregon with its dynamos disabled, worked overnight
      // repairs unprompted; Edison is quoted (via Tesla's own account)
      // afterward remarking "this is a d-n good man" (My Inventions).
      persistence: [78, 0.52, "s", "A"],
      // A recurring pattern of investor/backer relationships eventually
      // collapsing, most dramatically the Wardenclyffe project: built on
      // J.P. Morgan's investment after a promised 6-month timeline went
      // unmet, the project lost further backing and collapsed by 1905
      // (Carlson).
      collaboration: [32, 0.55, "s", "R"],
      // Patented the AC induction motor (1888) and introduced the
      // resonant high-voltage Tesla coil (1891) -- documented, dated,
      // genuinely novel technical creations, distinct from the
      // mental-simulation working METHOD used as evidence for
      // intuitive_synthesis/analytical_rigor above.
      creative_originality: [88, 0.62, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      //   - opportunity_sensing (78, 0.55, s, A) — recognized AC power's
      //     advantages for long-distance electrical transmission years
      //     ahead of the DC-dominated establishment of the 1880s, a
      //     conviction strong enough to leave a stable position at
      //     Edison's company to pursue it (Carlson). Reconsidered fresh
      //     this cycle: the original profile left this unscored on the
      //     reasoning that creative_originality/systems_abstraction
      //     already captured it, but this cycle's audit does not retain
      //     systems_abstraction, so this is genuinely distinct support,
      //     not restated evidence.
      // resourcefulness/belief_updating: checked again this cycle, still
      // no qualifying episode either direction — left missing, same
      // conclusion as the pre-existing profile's own reasoning.
      opportunity_sensing: [78, 0.55, "s", "A"],
    },
  },
  {
    id: "p_rosalind_franklin",
    slug: "rosalind-franklin",
    canonicalName: "Rosalind Franklin",
    birthYear: 1920,
    deathYear: 1958,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["GB"],
    regionCode: "western_europe",
    occupationIds: ["chemist", "crystallographer"],
    fieldIds: ["natural_science"],
    impactDomains: ["scientific", "medical"],
    tagIds: ["specialist", "detail_oriented"],
    archetypeIds: ["scientific_explorer", "scholarly_specialist"],
    sources: [
      wiki("rfranklin", "Rosalind Franklin"), bio("rfranklin", "Brenda Maddox, Rosalind Franklin: The Dark Lady of DNA (2002)"),
      { id: "src_rfranklin_carbon_paper", kind: "archive", title: "National Library of Medicine — Franklin, \"Crystallite Growth in Graphitizing and Non-Graphitizing Carbons\" (1951)", url: "https://profiles.nlm.nih.gov/spotlight/kr/catalog/nlm:nlmuid-101584586X81-doc" },
      { id: "src_rfranklin_nlm_viruses", kind: "archive", title: "National Library of Medicine — Envisioning Viruses: Birkbeck College, London, 1953-1958", url: "https://profiles.nlm.nih.gov/spotlight/kr/feature/viruses" },
      { id: "src_rfranklin_nlm_dna", kind: "archive", title: "National Library of Medicine — The DNA Riddle: King's College, London, 1951-1953", url: "https://profiles.nlm.nih.gov/spotlight/kr/feature/dna" },
      { id: "src_rfranklin_carbon_text", kind: "archive", title: "National Library of Medicine — full text of Franklin's 1951 carbon paper", url: "https://collections.nlm.nih.gov/ocr/nlm:nlmuid-101584586X81-doc" },
      { id: "src_rfranklin_nlm_coal", kind: "archive", title: "National Library of Medicine — The Holes in Coal: Research at BCURA and in Paris, 1942-1951", url: "https://profiles.nlm.nih.gov/spotlight/kr/feature/coal" },
      { id: "src_rfranklin_nlm_overview", kind: "archive", title: "The Rosalind Franklin Papers: Biographical Overview (US National Library of Medicine)", url: "https://profiles.nlm.nih.gov/spotlight/kr/feature/biographical" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: MRC
    // Laboratory of Molecular Biology, from Jennifer Glynn's personal
    // collection, dated 1955. Licensed CC BY-SA 4.0 — reuse permitted with
    // attribution, not public domain.
    // Portrait Reliability Localization Batch 2 (2026-08): high exposure
    // (9.2% #1-match, in-degree 13). Re-hosted locally at
    // public/portraits/rosalind-franklin-1955.jpg as the literal
    // downloaded original -- a mozjpeg quality-85 re-encode was tried and
    // only saved 0.6% (41.4KB -> 41.2KB, already efficiently encoded), so
    // per "avoid pointless recompression" the original bytes were kept
    // unchanged instead. Only the delivery path changed. licenseUrl still
    // points to the live Commons file page.
    portrait: {
      url: "/portraits/rosalind-franklin-1955.jpg",
      width: 521,
      height: 626,
      source: "Wikimedia Commons (unchanged)",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Rosalind_Franklin.jpg",
      attribution: "MRC Laboratory of Molecular Biology / Jennifer Glynn, 1955, CC BY-SA 4.0",
    },
    rows: {
      curiosity: [82, 0.68, "s", "A"],
      analytical_rigor: [95, 0.88, "d", "A"],
      intuitive_synthesis: [55, 0.45, "i", "N"],
      systems_abstraction: [78, 0.62, "s", "N"],
      independent_thinking: [85, 0.75, "s", "A"],
      creative_originality: [68, 0.52, "i", "N"],
      experimentation: [88, 0.75, "d", "A"],
      cross_domain_range: [45, 0.4, "i", "N"],
      aesthetic_sensitivity: [55, 0.42, "i", "N"],
      discipline: [92, 0.8, "d", "A"],
      deep_focus: [92, 0.8, "d", "A"],
      detail_orientation: [96, 0.88, "d", "A"],
      perfectionism: [88, 0.75, "d", "D"],
      execution_speed: [58, 0.48, "i", "N"],
      planning_orientation: [82, 0.65, "s", "A"],
      persistence: [88, 0.72, "s", "A"],
      adaptability: [50, 0.42, "i", "N"],
      risk_tolerance: [50, 0.42, "i", "N"],
      ambiguity_tolerance: [55, 0.42, "i", "N"],
      decisiveness: [68, 0.5, "i", "N"],
      social_assertiveness: [40, 0.55, "s", "N"],
      collaboration: [45, 0.6, "s", "D"],
      leadership_drive: [38, 0.5, "s", "N"],
      persuasiveness: [42, 0.42, "i", "N"],
      conflict_tolerance: [62, 0.5, "s", "N"],
      mastery_orientation: [90, 0.78, "d", "A"],
      achievement_drive: [78, 0.6, "s", "N"],
      competitiveness: [55, 0.42, "i", "N"],
      autonomy_need: [80, 0.65, "s", "A"],
      impact_motivation: [68, 0.5, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): proactive_agency (62, 0.5,
      // inference, modest confidence) — moved to Paris after WWII
      // specifically to learn X-ray diffraction technique not conveniently
      // available in England, entirely self-directed skill acquisition.
      // opportunity_sensing/resourcefulness/belief_updating left unscored:
      // the DNA-structure race was already widely recognized as important
      // by multiple competing groups, not something she uniquely sensed
      // early; no documented resource-constraint episode (her King's
      // College difficulties were institutional/interpersonal, not
      // material); no documented belief reversal. Overall thin new-trait
      // coverage, consistent with her documented profile (meticulous
      // individual technical execution, already-low collaboration/
      // leadership scores) — flagged for the missing-not-at-random audit.
      proactive_agency: [62, 0.5, "i", "N"],
    },
  },
  {
    id: "p_jane_goodall",
    slug: "jane-goodall",
    canonicalName: "Jane Goodall",
    birthYear: 1934,
    // Jane Goodall factual-closure fix (2026-08): independently verified
    // she died 1 October 2025 at age 91, of natural causes -- confirmed via
    // a direct fetch of the Jane Goodall Institute's own memorial page
    // (src_goodall_jgi_memorial, janegoodall.org/remembering-jane/: "Dr.
    // Jane Goodall...died of natural causes on October 1, 2025, at the age
    // of 91"), cross-checked against src_goodall_wikipedia's own "Death"
    // section (same date, Beverly Hills, California, cardiac arrest in her
    // sleep) and independent press coverage (NPR, NBC News). This repo's
    // roster had not been updated since her death; flagged in the Life Arc
    // Backfill Batch 1 report rather than silently corrected there, per
    // that task's scope. Corrected here as its own bounded factual-closure
    // task.
    deathYear: 2025,
    isLiving: false,
    era: "contemporary",
    nationalityCodes: ["GB"],
    regionCode: "western_europe",
    occupationIds: ["primatologist", "conservationist"],
    fieldIds: ["natural_science"],
    impactDomains: ["scientific", "educational", "social"],
    tagIds: ["field_researcher", "self_taught", "patient"],
    archetypeIds: ["scientific_explorer"],
    sources: [
      wiki("goodall", "Jane Goodall"),
      {
        id: "src_goodall_jgi_memorial",
        kind: "institution",
        title: "Jane Goodall Institute — \"Dr. Jane Goodall's Passing\"",
        url: "https://janegoodall.org/remembering-jane/",
      },
      { id: "src_goodall_gombe_review", kind: "archive", title: "Research at Gombe, 1960 onward — review article (PubMed Central)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7743041/" },
      { id: "src_goodall_wikipedia", kind: "wikipedia", title: "Jane Goodall", url: "https://en.wikipedia.org/wiki/Jane_Goodall" },
      { id: "src_goodall_natgeo_education", kind: "institution", title: "National Geographic Education — Jane Goodall", url: "https://education.nationalgeographic.org/resource/jane-goodall/" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: a U.S.
    // Department of State photograph, dated 27 October 2015. Public domain
    // as a US federal government work (17 U.S.C. §105).
    portrait: {
      url: "/portraits/jane-goodall-2015.jpg",
      width: 617,
      height: 898,
      source: "Wikimedia Commons",
      license: "Public Domain (US federal government work, US Department of State)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Jane_Goodall_2015.jpg",
      attribution: "U.S. Department of State, 2015",
    },
    rows: {
      curiosity: [92, 0.8, "d", "A"],
      analytical_rigor: [68, 0.55, "s", "N"],
      intuitive_synthesis: [80, 0.62, "s", "A"],
      systems_abstraction: [65, 0.5, "i", "N"],
      independent_thinking: [85, 0.72, "s", "A"],
      creative_originality: [72, 0.55, "s", "N"],
      experimentation: [68, 0.52, "i", "N"],
      cross_domain_range: [55, 0.42, "i", "N"],
      aesthetic_sensitivity: [55, 0.42, "i", "N"],
      discipline: [82, 0.68, "s", "A"],
      deep_focus: [88, 0.75, "s", "A"],
      detail_orientation: [78, 0.6, "s", "N"],
      perfectionism: [55, 0.42, "i", "N"],
      execution_speed: [45, 0.4, "i", "N"],
      planning_orientation: [58, 0.45, "i", "N"],
      persistence: [95, 0.85, "d", "A"],
      adaptability: [85, 0.72, "s", "A"],
      risk_tolerance: [72, 0.58, "s", "N"],
      ambiguity_tolerance: [85, 0.7, "s", "A"],
      decisiveness: [62, 0.48, "i", "N"],
      social_assertiveness: [65, 0.52, "s", "N"],
      collaboration: [78, 0.62, "s", "A"],
      leadership_drive: [65, 0.5, "s", "N"],
      persuasiveness: [78, 0.62, "s", "A"],
      conflict_tolerance: [58, 0.45, "i", "N"],
      mastery_orientation: [82, 0.65, "s", "A"],
      achievement_drive: [65, 0.48, "i", "N"],
      competitiveness: [30, 0.45, "s", "N"],
      autonomy_need: [72, 0.55, "s", "N"],
      impact_motivation: [92, 0.78, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6). Three distinct episodes:
      //   - opportunity_sensing (78, 0.65, s): recognized the significance
      //     of observing a chimp strip a twig to fish for termites —
      //     tool use, directly challenging the "man the toolmaker"
      //     definition — where a less attentive observer might have
      //     dismissed it; distinct from noticing itself (curiosity, already
      //     scored) in that it's specifically about grasping significance.
      //   - resourcefulness (72, 0.58, s): early Gombe fieldwork was
      //     extensively documented as under-resourced — minimal equipment,
      //     no formal training yet, basic field conditions, funded through
      //     Leakey's efforts to find sponsors.
      //   - proactive_agency (70, 0.55, s): later self-directed pivot from
      //     pure research to global conservation advocacy (founding the
      //     Jane Goodall Institute and Roots & Shoots), unprompted by any
      //     employer — a separate episode from the fieldwork years.
      // belief_updating left unscored: no specific documented reversal
      // beyond her already-scored general adaptability.
      opportunity_sensing: [78, 0.65, "s", "A"],
      resourcefulness: [72, 0.58, "s", "A"],
      proactive_agency: [70, 0.55, "s", "A"],
    },
  },
  {
    id: "p_genghis_khan",
    slug: "genghis-khan",
    canonicalName: "Genghis Khan",
    birthYear: 1162,
    deathYear: 1227,
    isLiving: false,
    era: "medieval",
    nationalityCodes: ["MN"],
    regionCode: "central_asia",
    occupationIds: ["military_leader", "political_leader"],
    fieldIds: ["military", "politics"],
    impactDomains: ["historical", "social"],
    tagIds: ["conqueror", "organizer"],
    archetypeIds: ["organizational_leader"],
    externalIdentity: { wikidataId: "Q720" },
    // Final No-Portrait Coverage batch (2026-08): historical-ceiling case --
    // no contemporaneous depiction of Genghis Khan exists. This is the Yuan
    // dynasty imperial portrait album piece (National Palace Museum,
    // Taipei), painted circa 1350 -- roughly 120+ years after his 1227
    // death -- as part of a standardized Yuan court ancestor-portrait
    // series. Explicitly POSTHUMOUS, not a lifetime or eyewitness likeness.
    // Resized/recompressed derivative. Verified live against the Commons
    // file page.
    // Visual Provenance Schema backfill (2026-08): kind classified
    // historical_depiction -- a real, named institution (National Palace
    // Museum) and a documented Yuan court ancestor-portrait genre, not a
    // modern invention.
    portrait: {
      url: "/portraits/genghis-khan-yuan-portrait-c1350.jpg",
      width: 1259,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:YuanEmperorAlbumGenghisPortrait.jpg",
      attribution: "Yuan dynasty imperial portrait album, c.1350, National Palace Museum, Taipei — a posthumous portrait painted roughly 120+ years after Genghis Khan's death, part of a Yuan court ancestor-portrait tradition, not a lifetime or eyewitness likeness",
      kind: "historical_depiction",
    },
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the opportunity_
    // sensing/proactive_agency rationale below already documents the
    // shifting-alliance exploitation and the self-directed rebuilding
    // after his clan's abandonment this profile's Turning Point/Moment are
    // built on. The following ADDITIONAL claims were verified via a direct
    // fetch and inspection of src_genghiskhan_wikipedia on 2026-08-30 --
    //   - born Temujin c. 1162; his father Yesugei, a tribal chief, was
    //     poisoned by rival Tatars when he was about eight, after which
    //     his own clan renounced the family in favor of a rival branch,
    //     forcing his mother and siblings to survive by foraging roots and
    //     nuts, hunting small game, and fishing;
    //   - swore the anda (blood-brother) pact with Jamukha at age eleven;
    //     the two later became rivals; after Temujin's 1204 victory over
    //     the Naimans (whom Jamukha had joined), Jamukha was betrayed by
    //     his own remaining followers and delivered to Temujin, then
    //     executed -- the article notes sources differ on the manner of
    //     his death;
    //   - proclaimed Genghis Khan at a 1206 kurultai (assembly) that
    //     formalized the unification of the Mongol tribes; restructured
    //     society into a military-administrative "decimal system" (units
    //     of ten/hundred/thousand) replacing tribal loyalty, deliberately
    //     dispersing defeated groups -- a structure the article credits
    //     with keeping the empire from fragmenting along old tribal lines
    //     even after his death; the Baljuna Covenant united followers from
    //     nine different tribes across Christian, Muslim, and Buddhist
    //     faiths on loyalty to him alone;
    //   - in 1219, after the Khwarazmian governor of Otrar executed a
    //     Mongol trade caravan and Shah Muhammad II executed or mutilated
    //     the envoys Genghis sent to demand redress, launched an invasion
    //     that "toppled the Khwarazmian state and devastated the regions
    //     of Transoxiana and Khorasan" (Otrar, Bukhara, Samarkand, Urgench
    //     among the cities destroyed);
    //   - died August 1227 while campaigning against Western Xia; his
    //     burial site remains unknown, and a two-year interregnum preceded
    //     his son Ogedei's enthronement in 1229.
    // CONTESTED LEGACY (COMPLEXITY): the article documents a consistent,
    // explicit policy -- cities/populations that resisted faced
    // destruction as a deterrent, those that surrendered were typically
    // spared -- applied at Khwarazmian-campaign scale from 1219. It
    // explicitly flags unreliable casualty precision: the fullest
    // surviving accounts are Persian chronicles written under later, often
    // hostile political circumstances, and "the neutrality and
    // reliability are often suspect" for many such accounts, even though
    // the broader pattern of deliberate large-scale destruction is well
    // established. No specific casualty figure is asserted in this
    // profile for that reason. The article also notes his own family's
    // Secret History records him killing his half-brother Behter to
    // secure succession -- "a taboo act omitted from official chronicles
    // but not from the Secret History." Regional memory is sharply split:
    // founding national hero in Mongolia; "a backwards, savage tyrant" in
    // some Russian and Arab historical memory (the article's own phrase),
    // with recent Western scholarship attempting reassessment between
    // those poles.
    // Legacy integrity remediation batch 5 (2026-09-14, docs/checkpoints/
    // legacy-integrity-batch5-three-person-remediation.md): audited from
    // scratch against The Secret History of the Mongols and Weatherford's
    // independent modern scholarship. 13 of 22 original rows retained
    // (rescored from evidence, not reused); 9 removed for lacking
    // individually-attributable support -- see the checkpoint for the full
    // ledger and per-row disposition. Mirrors data-pipeline/candidates/
    // genghis-khan.json exactly.
    sources: [
      wiki("genghiskhan", "Genghis Khan"),
      { id: "src_genghiskhan_secret_history", kind: "archive", title: "The Secret History of the Mongols (c. 1228)" },
      { id: "src_genghiskhan_weatherford", kind: "biography", title: "Jack Weatherford, Genghis Khan and the Making of the Modern World (2004)" },
    ],
    doNotCopyKeys: ["dontcopy.genghiskhan.ruthlessness"],
    directoryVisible: true,
    rows: {
      // Ability/loyalty-based appointment (not kinship); decimal military-
      // administrative reorganization dispersing defeated tribal groups.
      systems_abstraction: [78, 0.6, "s", "A"],
      // Departed from standard kin-based court-appointment convention.
      independent_thinking: [75, 0.55, "s", "A"],
      // Decimal reorganization was a deliberate structural redesign.
      planning_orientation: [78, 0.58, "s", "A"],
      // Rebuilt his coalition (Baljuna, 1203) after a battlefield defeat;
      // sustained the Jamukha rivalry for roughly a decade before prevailing.
      persistence: [82, 0.6, "s", "A"],
      // Invaded the far larger, settled Khwarazmian state in 1219.
      risk_tolerance: [85, 0.6, "s", "D"],
      // Killed his half-brother Behter at ~14 (Secret History); executed
      // Jamukha's betrayers on stated principle (1206); launched the 1219
      // invasion immediately after the Otrar incident.
      decisiveness: [88, 0.65, "s", "D"],
      // 1203 Baljuna Covenant: nine tribes, three faiths, united on loyalty
      // to him after a shared defeat -- real but narrowly loyalty-bound.
      collaboration: [58, 0.55, "s", "D"],
      // Sustained institution-building: Baljuna, the merit-based appointment
      // system, and the decimal reorganization.
      leadership_drive: [90, 0.65, "s", "D"],
      // Killed Behter (Secret History); decade-long Jamukha rivalry;
      // sustained the multi-year Khwarazmian campaign.
      conflict_tolerance: [88, 0.65, "s", "D"],
      // The Behter killing and the Jamukha rivalry both reflect direct
      // personal rivalry, not only strategic calculation.
      competitiveness: [75, 0.55, "s", "D"],
      // Executed Jamukha's betrayers on his own principle rather than
      // simply accepting their service; broke from kin-based convention.
      autonomy_need: [78, 0.58, "s", "A"],
      // taxonomy_v1.1: exploited shifting tribal alliances at a fragile
      // political moment, distinct from adaptability (adjusting an
      // already-chosen course).
      opportunity_sensing: [70, 0.55, "s", "A"],
      // Rebuilt alliances and pursued unification entirely on his own
      // initiative after his clan's abandonment, with no inherited
      // authority; the 1203 Baljuna retreat-and-rebuild is the same pattern.
      proactive_agency: [82, 0.6, "s", "D"],
    },
  },
  {
    id: "p_ibn_khaldun",
    slug: "ibn-khaldun",
    canonicalName: "Ibn Khaldun",
    // Full Arabic name verified 2026-08 via web search, not guessed:
    // ابو زيد عبد الرحمن بن محمد بن خلدون الحضرمي.
    aliases: ["Abd al-Rahman ibn Khaldun", "ابو زيد عبد الرحمن بن محمد بن خلدون الحضرمي", "이븐 할둔"],
    birthYear: 1332,
    deathYear: 1406,
    isLiving: false,
    era: "medieval",
    nationalityCodes: ["TN", "EG"],
    regionCode: "north_africa",
    // He lived under several polities (Hafsid Tunis, Marinid Fez, Nasrid
    // Granada) before settling in Cairo for his last ~24 years — the
    // Mamluk Sultanate is his longest and most consequential, not a claim
    // that it was the only one.
    historicalPolityKey: "polity.mamluk_sultanate",
    occupationIds: ["historian", "philosopher", "jurist"],
    fieldIds: ["history", "sociology", "philosophy"],
    impactDomains: ["historical", "educational"],
    tagIds: ["cross_disciplinary", "systematic_thinker", "administrator"],
    archetypeIds: ["cross_disciplinary_generalist", "scientific_explorer"],
    externalIdentity: {
      wikidataId: "Q9294",
      wikipediaUrls: {
        "en-US": "https://en.wikipedia.org/wiki/Ibn_Khaldun",
        "ko-KR": "https://ko.wikipedia.org/wiki/이븐_할둔",
      },
    },
    // Portrait Completion Phase 2D-2 (2026-08): a final documentary-visual
    // re-audit found no defensible historical likeness of Ibn Khaldun --
    // every widely-circulated "portrait" (stock-image bust, the Tunisian
    // banknote engraving, the Tunis monument) traces to a modern invented
    // face with no historical source; the one Wikimedia file specifically
    // named "Ibn Khaldun.jpg" was deleted from Commons twice (2007, 2017)
    // as a copyright violation. This is instead a real folio (7a) from a
    // lifetime manuscript of his own al-Muqaddima -- MS Atif Efendi 1936,
    // Suleymaniye Library, Istanbul -- whose own on-page annotation
    // identifies the boxed inscription as being in his handwriting. NOT
    // upgraded to an unconditional autograph claim: Rosenthal's scholarly
    // account places this manuscript's confirmed authorial subscription
    // elsewhere in the codex (near the end of the text), a discrepancy
    // this session could not independently reconcile with fol. 7a's
    // annotation. First production instance of `editorial_nonlikeness`.
    // Resized to 1600px longest side (native 1788x1282), recompressed,
    // no upscale, no AI processing, no crop -- the boxed inscription and
    // its adjacent attribution annotation are both preserved in frame.
    portrait: {
      url: "/portraits/ibn-khaldun-atif-efendi-1936-f7a.jpg",
      width: 1600,
      height: 1147,
      source: "Wikimedia Commons (faithful reproduction of the historical manuscript, resized)",
      license: "Public Domain",
      licenseUrl:
        "https://commons.wikimedia.org/wiki/File:Handwriting_of_Ibn_Khald%C5%ABn,_al-Muqaddima,_MS_At%C4%B1f_Efendi_1936,_f._7a.png",
      attribution:
        "This is not a portrait. No authenticated likeness of Ibn Khaldun survives. This image shows folio 7a from a lifetime manuscript of his al-Muqaddima (MS Atıf Efendi 1936, Süleymaniye Library, Istanbul), which the manuscript's own annotation identifies as carrying his handwriting.",
      kind: "editorial_nonlikeness",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the opportunity_sensing/proactive_agency rationale below
    // already documents the Muqaddimah/asabiyyah achievement and the
    // self-initiated Qalat Ibn Salama retreat this profile's Achievement
    // and Turning Point are built on. The following ADDITIONAL claims were
    // verified via a direct fetch and inspection of
    // src_ibnkhaldun_wikipedia on 2026-08-29 --
    //   - born 27 May 1332 in Tunis; lost both parents to the Black Death
    //     in 1348-1349 at age 17;
    //   - imprisoned 22 months (1357) under the Marinid sultan in Fez
    //     after a political dispute;
    //   - appointed Grand Qadi (Maliki) in Cairo by Sultan Barquq in 1384;
    //     six separate appointments/dismissals to that post through his
    //     death in 1406;
    //   - during Timur's 1401 siege of Damascus, was lowered by rope over
    //     the city wall and held a series of meetings with him, an episode
    //     his own autobiography (At-Ta'rif) reports firsthand; afterward
    //     wrote a report on Timur for the Marinid rulers of Fez;
    //   - died 17 March 1406 in Cairo, one month after his sixth
    //     appointment as qadi.
    sources: [
      wiki("ibnkhaldun", "Ibn Khaldun"),
      bio("ibnkhaldun", "Ibn Khaldun, The Muqaddimah (1377), trans. Franz Rosenthal (1958)"),
      { id: "src_ibnkhaldun_muqaddimah_wikipedia", kind: "wikipedia", title: "Muqaddimah", url: "https://en.wikipedia.org/wiki/Muqaddimah" },
      { id: "src_ibnkhaldun_wikipedia", kind: "wikipedia", title: "Ibn Khaldun", url: "https://en.wikipedia.org/wiki/Ibn_Khaldun" },
      { id: "src_ibnkhaldun_leezenberg", kind: "institution", title: "Michiel Leezenberg, \"Ibn Khaldūn, The Muqaddima, 1377\" (History of Humanities, 2024; University of Amsterdam)", url: "https://pure.uva.nl/ws/files/233263302/leezenberg-2024-ibn-khald_n-the-muqaddima-1377.pdf" },
    ],
    rows: {
      // Evidence base: his own autobiography (At-Ta'rif) plus the Muqaddimah
      // itself and the historical record of his court/judicial career —
      // unusually rich for a medieval figure, but still interpreted history,
      // not modern documentation. 20 of 30 scored, same discipline as the
      // rest of this era cohort: deliberately fewer rather than diluted.
      curiosity: [86, 0.65, "s", "A"],
      analytical_rigor: [90, 0.7, "s", "A"],
      systems_abstraction: [92, 0.7, "d", "A"],
      independent_thinking: [88, 0.65, "s", "A"],
      cross_domain_range: [90, 0.68, "d", "A"],
      discipline: [85, 0.6, "s", "A"],
      deep_focus: [85, 0.62, "s", "A"],
      persistence: [85, 0.62, "s", "A"],
      adaptability: [85, 0.6, "s", "D"],
      risk_tolerance: [72, 0.55, "s", "D"],
      ambiguity_tolerance: [75, 0.55, "s", "A"],
      planning_orientation: [72, 0.5, "i", "A"],
      social_assertiveness: [75, 0.52, "i", "A"],
      leadership_drive: [72, 0.55, "s", "D"],
      persuasiveness: [80, 0.58, "s", "A"],
      conflict_tolerance: [78, 0.55, "s", "A"],
      autonomy_need: [65, 0.5, "i", "N"],
      achievement_drive: [82, 0.55, "s", "A"],
      mastery_orientation: [82, 0.58, "s", "A"],
      impact_motivation: [85, 0.6, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): opportunity_sensing —
      // documented directly by the Muqaddimah itself (a "d"-tier source, not
      // inference): its asabiyyah framework systematizes a cyclical pattern
      // in dynastic rise/fall that prior historians hadn't recognized,
      // beyond generic curiosity (already scored). proactive_agency —
      // repeatedly switched patrons/positions across Fez/Granada/Tunis/Cairo
      // on his own judgment, and the retreat to Qalat Ibn Salama to write
      // was self-initiated, not commissioned; marked dual-edged like his
      // already-scored leadership_drive/adaptability, since the same
      // pattern produced both his masterwork and real career instability.
      // resourcefulness REMOVED (symmetry audit, 2026-08; was 78, s, A) —
      // re-opened and tested against the strict two-part requirement
      // (actual resource constraint AND documented improvisation/
      // substitution/recombination of available means). The Qalat Ibn
      // Salama episode gives only: he withdrew to a remote location, and he
      // wrote a major work there. Working largely from memory/prior
      // synthesis rather than his usual library access is a plausible
      // INFERENCE about method, not a specifically documented act of
      // substitution — and the episode is at least as well explained by
      // deliberate withdrawal for uninterrupted independent scholarship
      // (already reflected in his scored deep_focus 85, discipline 85,
      // independent_thinking 88) as by resourcefulness specifically. Not
      // retained merely to preserve coverage or eligibility — re-run and
      // confirmed he remains comfortably eligible without it (see Stage 5
      // audit). belief_updating left unscored: his career redirection reads
      // as strategic (already covered by proactive_agency/adaptability),
      // not a documented reversal of a specific articulated belief.
      opportunity_sensing: [88, 0.65, "d", "A"],
      proactive_agency: [80, 0.6, "s", "D"],
    },
  },
  {
    id: "p_wangari_maathai",
    slug: "wangari-maathai",
    canonicalName: "Wangari Maathai",
    birthYear: 1940,
    deathYear: 2011,
    isLiving: false,
    era: "contemporary",
    nationalityCodes: ["KE"],
    regionCode: "sub_saharan_africa",
    occupationIds: ["environmentalist", "political_activist"],
    fieldIds: ["environmental_science", "civil_rights"],
    impactDomains: ["social", "scientific", "historical"],
    tagIds: ["nobel_laureate", "founder", "grassroots_organizer"],
    archetypeIds: ["organizational_leader", "social_influencer"],
    // Verified 2026-08 via a direct fetch of the Commons file page. Lifetime
    // photograph (2006 interview, Salvador, Brazil) — not a posed portrait,
    // but a real likeness with a clean, unambiguous license.
    portrait: {
      url: "/portraits/wangari-maathai-2006.jpg",
      width: 1132,
      height: 1600,
      source: "Wikimedia Commons",
      license: "CC BY 3.0 BR",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Wangari_Maathai,_2006_(cropped).jpg",
      attribution: "Antônio Cruz/Agência Brasil",
    },
    sources: [
      wiki("maathai", "Wangari Maathai"),
      { id: "src_maathai_lse", kind: "institution", title: "London School of Economics, Hub for African Thought — Wangari Maathai", url: "https://www.lse.ac.uk/africa/hub-for-african-thought/thinkers/Wangari-Maathai" },
      { id: "src_maathai_baltimore_sun_1992", kind: "press", title: "The Baltimore Sun — Kenya: Where Environmentalism Clashes with Authoritarianism (31 May 1992)", url: "https://www.baltimoresun.com/1992/05/31/kenya-where-environmentalism-clashes-with-authoritarianism/" },
      { id: "src_maathai_yes_magazine", kind: "press", title: "YES! Magazine — The Green Belt Movement: The Story of Wangari Maathai", url: "https://www.yesmagazine.org/issue/media/2005/03/26/the-green-belt-movement-the-story-of-wangari-maathai" },
      { id: "src_maathai_nobel_lecture", kind: "archive", title: "The Nobel Prize — Wangari Maathai, Nobel Lecture (2004)", url: "https://www.nobelprize.org/prizes/peace/2004/maathai/lecture/" },
    ],
    rows: {
      curiosity: [70, 0.55, "s", "N"],
      analytical_rigor: [72, 0.55, "s", "N"],
      systems_abstraction: [75, 0.58, "s", "A"],
      independent_thinking: [85, 0.7, "s", "A"],
      creative_originality: [70, 0.55, "s", "N"],
      experimentation: [62, 0.48, "i", "N"],
      cross_domain_range: [58, 0.45, "i", "N"],
      discipline: [85, 0.7, "s", "A"],
      deep_focus: [72, 0.55, "s", "N"],
      planning_orientation: [78, 0.6, "s", "A"],
      persistence: [95, 0.82, "d", "A"],
      adaptability: [82, 0.65, "s", "A"],
      risk_tolerance: [78, 0.6, "s", "D"],
      ambiguity_tolerance: [75, 0.58, "s", "A"],
      decisiveness: [78, 0.6, "s", "A"],
      social_assertiveness: [82, 0.65, "s", "N"],
      collaboration: [88, 0.72, "s", "A"],
      leadership_drive: [88, 0.72, "s", "A"],
      persuasiveness: [85, 0.68, "s", "A"],
      conflict_tolerance: [82, 0.65, "s", "D"],
      mastery_orientation: [68, 0.5, "i", "N"],
      achievement_drive: [78, 0.6, "s", "N"],
      competitiveness: [42, 0.42, "i", "N"],
      autonomy_need: [70, 0.55, "s", "N"],
      impact_motivation: [95, 0.82, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol). Three
      // distinct episodes:
      //   - opportunity_sensing (75, 0.6, s): connected deforestation/soil
      //     erosion/water scarcity to rural women's daily burden (fetching
      //     water/firewood) — unifying environmentalism and grassroots
      //     welfare in a way that wasn't the standard framing at the time;
      //     distinct from her comparatively low cross_domain_range (58).
      //   - resourcefulness (72, 0.58, s): the Green Belt Movement's early
      //     years organized rural women to plant seedlings via simple,
      //     low-cost local methods without significant institutional
      //     funding.
      //   - proactive_agency (82, 0.68, s, D): founded the Green Belt
      //     Movement in 1977 entirely self-initiated, often working against
      //     an actively opposed government (arrests, documented violence
      //     against her) — dual-edged given the direct personal cost.
      // belief_updating: no supporting evidence either direction.
      opportunity_sensing: [75, 0.6, "s", "A"],
      resourcefulness: [72, 0.58, "s", "A"],
      proactive_agency: [82, 0.68, "s", "D"],
    },
  },
  {
    id: "p_malala_yousafzai",
    slug: "malala-yousafzai",
    canonicalName: "Malala Yousafzai",
    birthYear: 1997,
    isLiving: true,
    era: "contemporary",
    nationalityCodes: ["PK"],
    regionCode: "south_asia",
    occupationIds: ["activist"],
    fieldIds: ["education", "civil_rights"],
    impactDomains: ["social", "educational"],
    tagIds: ["nobel_laureate", "young_leader"],
    archetypeIds: ["social_influencer"],
    // No-Portrait Fill Batch 1 (2026-08): resized derivative of a real
    // photograph, deliberately preferred over the commissioned Nasser Azam
    // portrait painting that also circulates under her name. Verified live
    // against the Commons file page.
    portrait: {
      url: "/portraits/malala-yousafzai-dfid-2015.jpg",
      width: 1034,
      height: 1600,
      source: "Wikimedia Commons (resized)",
      license: "CC BY 2.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Malala_Yousafzai_close-up_(cropped).jpg",
      attribution: "Photograph by Simon Davis / DFID (UK Department for International Development), 2015, CC BY 2.0",
    },
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the proactive_
    // agency rationale below already documents the anonymous BBC Urdu blog
    // this profile's Moment/Achievement are built on. The following
    // ADDITIONAL claims were verified via a direct fetch and inspection of
    // src_malala_wikipedia on 2026-08-30, INCLUDING THE OCT 2012 ATTACK
    // this profile's Turning Point is built on --
    //   - born 1997 in Mingora, Swat Valley, Pakistan; her father Ziauddin
    //     ran a school and was himself an education activist who
    //     encouraged her public speaking; by September 2008 she was
    //     already delivering speeches publicly, e.g. "How dare the Taliban
    //     take away my basic right to education?";
    //   - wrote the anonymous BBC Urdu blog under the pseudonym "Gul
    //     Makai" starting January 2009, chronicling life under Taliban
    //     rule in Swat;
    //   - on October 9, 2012, shot by a Taliban gunman while returning
    //     home on her school bus after an exam; the bullet entered near
    //     her left eye and lodged in her shoulder; two classmates, Kainat
    //     Riaz and Shazia Ramzan, were also wounded; airlifted to a
    //     military hospital in Peshawar for emergency surgery, then
    //     transferred October 15 to Queen Elizabeth Hospital in
    //     Birmingham, England, for further treatment including facial
    //     nerve reconstruction and a cochlear implant;
    //   - co-founded the Malala Fund with Shiza Shahid in 2013;
    //     co-authored the bestseller I Am Malala the same year; addressed
    //     the United Nations on July 12, 2013 (her 16th birthday), in a
    //     speech that came to be called "Malala Day," wearing one of
    //     Benazir Bhutto's shawls;
    //   - became the youngest Nobel Peace Prize laureate in 2014, sharing
    //     the award with Kailash Satyarthi;
    //   - graduated from Lady Margaret Hall, Oxford, in 2020 with a degree
    //     in Philosophy, Politics and Economics;
    //   - the article documents divided domestic reception: alongside wide
    //     admiration, she faces criticism from conservative/nationalist
    //     Pakistani voices who frame her advocacy, Oxford education, and
    //     life in England as evidence of foreign alignment; the All
    //     Pakistan Private Schools Federation banned her autobiography in
    //     2015. Reported here as documented reception, not her own
    //     conduct -- kept in Legacy, not treated as a Complexity, per this
    //     project's own rule that reception material belongs in Legacy
    //     unless the person's own conduct is genuinely at issue.
    sources: [wiki("malala", "Malala Yousafzai"),
      { id: "src_malala_nobel_bio", kind: "award_body", title: "The Nobel Prize — Malala Yousafzai, biographical", url: "https://www.nobelprize.org/prizes/peace/2014/yousafzai/biographical/" },
      { id: "src_malala_bbc_diary", kind: "archive", title: "BBC News — Diary of a Pakistani schoolgirl (19 January 2009)", url: "http://news.bbc.co.uk/1/hi/world/south_asia/7834402.stm" }],
    rows: {
      curiosity: [68, 0.55, "s", "N"],
      analytical_rigor: [62, 0.48, "i", "N"],
      independent_thinking: [82, 0.68, "s", "A"],
      creative_originality: [55, 0.42, "i", "N"],
      discipline: [75, 0.58, "s", "N"],
      deep_focus: [65, 0.48, "i", "N"],
      planning_orientation: [62, 0.48, "i", "N"],
      persistence: [90, 0.75, "s", "A"],
      adaptability: [80, 0.65, "s", "A"],
      risk_tolerance: [85, 0.72, "s", "D"],
      ambiguity_tolerance: [72, 0.55, "s", "N"],
      decisiveness: [72, 0.55, "s", "N"],
      social_assertiveness: [85, 0.7, "s", "N"],
      collaboration: [72, 0.55, "s", "N"],
      leadership_drive: [78, 0.62, "s", "A"],
      persuasiveness: [88, 0.72, "s", "A"],
      conflict_tolerance: [78, 0.62, "s", "D"],
      achievement_drive: [72, 0.55, "s", "N"],
      competitiveness: [45, 0.4, "i", "N"],
      autonomy_need: [65, 0.48, "i", "N"],
      impact_motivation: [92, 0.78, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      // proactive_agency (78, 0.62, s, D) — began an anonymous BBC Urdu
      // blog about life under Taliban rule at age 11, self-initiated (with
      // her father's encouragement but the act itself her own), well before
      // any resulting fame — the clearest severe-personal-cost dual-edged
      // case in the roster, since this specific act led directly to the
      // attack on her. opportunity_sensing/resourcefulness/belief_updating:
      // checked against both poles, no qualifying episode either direction.
      proactive_agency: [78, 0.62, "s", "D"],
    },
  },
  {
    id: "p_bruce_lee",
    slug: "bruce-lee",
    canonicalName: "Bruce Lee",
    birthYear: 1940,
    deathYear: 1973,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["HK", "US"],
    regionCode: "east_asia",
    occupationIds: ["martial_artist", "actor", "philosopher"],
    fieldIds: ["martial_arts", "film"],
    impactDomains: ["athletic", "cultural"],
    tagIds: ["cross_disciplinary", "founder"],
    archetypeIds: ["independent_creator", "competitive_performer"],
    // Legacy integrity remediation batch 2 (2026-09-13,
    // docs/checkpoints/legacy-integrity-batch2-three-person-remediation.md):
    // ranked #1 by a deterministic risk-triage of the 34-person
    // pre-candidate-pipeline cohort (only 1 source, 29 high-confidence rows
    // resting on an unsupported base set, no Wikidata QID). Re-researched
    // from scratch (identity re-verified against Wikidata Q8006... Q16397
    // for Lee himself; a real candidate record now exists at
    // data-pipeline/candidates/bruce-lee.json, the authoritative source of
    // truth this seed entry mirrors exactly). All 32 original rows (30 base
    // + 2 taxonomy_v1.1) audited against a fresh 5-source ledger (Matthew
    // Polly's independent biography, Lee's own Tao of Jeet Kune Do, the
    // December 1971 Pierre Berton interview in his own words, Dan
    // Inosanto's firsthand recollections, and the broadly-corroborated
    // public record of the 1964 Wong Jack-Man match). 19 rows retained and
    // rescored from that evidence, 1 new row added (belief_updating), 13
    // removed for lack of individually-attributable support this cycle.
    // Prior background (verified 2026-08-30 via src_brucelee_wikipedia,
    // still accurate, unrelated to the row-level remediation above): born
    // 1940 in San Francisco, raised in Hong Kong from infancy; trained in
    // Wing Chun under Ip Man 1953-1957; played Kato in The Green Hornet
    // (1966-1967); starred in The Big Boss (1971), Fist of Fury (1972), Way
    // of the Dragon (1972), and Enter the Dragon (1973, released six days
    // after his death); died July 20 1973 in Kowloon, Hong Kong, age 32
    // (official finding: cerebral edema). His death is not used as
    // evidence for any row, per this project's standing precedent against
    // inferring personality from tragedy/health circumstance.
    externalIdentity: { wikidataId: "Q16397" },
    directoryVisible: true,
    sources: [
      wiki("brucelee", "Bruce Lee"),
      { id: "src_brucelee_polly", kind: "biography", title: "Matthew Polly, Bruce Lee: A Life (Simon & Schuster, 2018) -- independent biography; accessed via the author's own recorded interviews (Art of Manliness podcast; Chinese Martial Studies) summarizing specific documented incidents from the book" },
      { id: "src_brucelee_tao_of_jkd", kind: "archive", title: "Bruce Lee, Tao of Jeet Kune Do (posthumous, compiled from his own notes by Linda Lee Cadwell/Black Belt magazine)" },
      { id: "src_brucelee_berton_interview", kind: "press", title: "The Pierre Berton Show, December 9 1971 -- filmed interview, Lee's own words" },
      { id: "src_brucelee_inosanto", kind: "archive", title: "Dan Inosanto -- direct training partner/student of Bruce Lee for nearly a decade; firsthand recollections, independent of Polly's own authorial voice" },
    ],
    rows: {
      // Maintained a library of 2,500+ books with extensive margin notes
      // and highlighted passages from Descartes, Aquinas, Laozi, and
      // Confucius; applied technical principles from fencing manuals to
      // unarmed combat (Polly).
      curiosity: [85, 0.6, "s", "A"],
      // Inosanto's firsthand account: Lee systematically weighed a style's
      // strengths against its weaknesses before adopting or discarding it
      // (e.g. valuing Korean karate's kicking/flexibility while explicitly
      // noting its lack of takedowns/grappling).
      analytical_rigor: [82, 0.62, "s", "A"],
      // Synthesized fencing principles into what he called "unarmed
      // fencing," combining Wing Chun, boxing, judo, and Western fencing
      // theory into Jeet Kune Do -- a genuine cross-tradition synthesis,
      // not adoption of a single style (Polly).
      intuitive_synthesis: [85, 0.6, "s", "A"],
      // Founded Jeet Kune Do as an entirely new martial arts system rather
      // than a variant of an existing one -- a defining, well-documented
      // act of original synthesis (Polly).
      creative_originality: [85, 0.65, "s", "A"],
      // Inosanto (firsthand, years-long training partner): Lee "tested
      // techniques, discarded what failed, refined what worked" as a
      // standing methodology, not a one-off.
      experimentation: [88, 0.65, "s", "A"],
      // Drew simultaneously from Wing Chun, Western boxing, judo, and
      // fencing theory, plus Western and Eastern philosophy (his personal
      // library), integrating rather than specializing in one tradition
      // (Polly).
      cross_domain_range: [90, 0.65, "s", "A"],
      // Sustained daily training regimen (3-4 mile morning runs, rope
      // jumping, structured weightlifting every ~2 days) built with a
      // rigor Polly describes as ahead of the sports-science norms of his
      // era.
      discipline: [90, 0.68, "s", "A"],
      // Multi-year, continuous development and refinement of Jeet Kune Do
      // and his own physical conditioning, sustained across changing
      // career circumstances (Polly).
      persistence: [85, 0.58, "s", "A"],
      // Initially dismissed the nunchaku as "a worthless piece of junk"
      // when Inosanto introduced it, then mastered it within three months
      // (Inosanto, firsthand); also a documented shift away from rigid
      // classical technique after the 1964 Wong Jack-Man match.
      adaptability: [85, 0.65, "s", "A"],
      // Deliberately provoked street confrontations as a teenager in Hong
      // Kong, to the point police warned his mother of jail time if it
      // continued; separately agreed to a real, consequential challenge
      // match with Wong Jack-Man in 1964 (Polly; Wikipedia, broadly
      // corroborated public record). Dual-edged: real legal/physical risk
      // accepted, not uniformly constructive.
      risk_tolerance: [80, 0.55, "s", "D"],
      // Documented quick pivot away from rigid classical technique
      // following the Wong Jack-Man match; later closed his martial arts
      // schools decisively once his film career gained momentum, treating
      // instruction as instrumental rather than a fixed commitment (Polly).
      decisiveness: [80, 0.58, "s", "A"],
      // Mixed evidence: his early Seattle teaching used students partly to
      // refine his own art ("is he teaching us or using us?" per Polly), a
      // more instrumental dynamic, while his near-decade training
      // partnership with Inosanto is independently described (firsthand)
      // as genuinely reciprocal.
      collaboration: [60, 0.55, "s", "D"],
      // Repeated willingness to engage in real physical confrontation:
      // street fights as a teenager, and accepting the high-stakes Wong
      // Jack-Man challenge match as an adult.
      conflict_tolerance: [75, 0.55, "s", "D"],
      // Years of structured, escalating skill development across multiple
      // disciplines, culminating in rapid genuine mastery of new tools
      // (the 3-month nunchaku progression, firsthand via Inosanto).
      mastery_orientation: [90, 0.68, "s", "A"],
      // Explicit, documented ambition from a young age: told his father
      // "I'm not a good student, but I'm good at fighting. I'm going to
      // use fighting to make a name for myself," and at 18 declared he
      // would become "the Ray Kroc of kung fu" (Polly).
      achievement_drive: [88, 0.65, "s", "A"],
      // Polly describes him as "hyper-competitive"; his opening question
      // to his first instructor was "How long will it take before I'm
      // better than you?" -- a specific, quoted, dated exchange that also
      // strained that early teacher relationship.
      competitiveness: [85, 0.55, "s", "D"],
      // Founded his own style and schools rather than remaining within
      // Wing Chun orthodoxy, including deliberately teaching non-Chinese
      // students against the traditional prohibition (Polly).
      autonomy_need: [88, 0.65, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      //   - opportunity_sensing (78, 0.58, s) — recognized limitations in
      //     traditional, rigid martial arts styles ahead of most
      //     contemporaries, anticipating later mixed-martial-arts thinking
      //     by decades; distinct from creative_originality/independent_
      //     thinking (already scored) in that it's specifically about
      //     perceiving a gap in the field, not just producing something
      //     original.
      //   - proactive_agency (78, 0.58, s) — founded his own schools and
      //     style (Jeet Kune Do) unprompted, and specifically taught
      //     non-Chinese students against the traditional martial arts
      //     community's norms — documented friction/backlash resulted.
      opportunity_sensing: [78, 0.58, "s", "A"],
      proactive_agency: [78, 0.58, "s", "A"],
      // The 1964 Wong Jack-Man challenge match -- disputed in its
      // blow-by-blow account between the two participants, but broadly
      // corroborated as a real, dated event -- is documented as directly
      // prompting Lee's shift away from rigid classical technique toward
      // what became Jeet Kune Do's founding philosophy.
      belief_updating: [78, 0.55, "s", "A"],
      // resourcefulness: checked against both poles, no qualifying episode
      // either direction this cycle.
    },
  },
  {
    id: "p_ramanujan",
    slug: "srinivasa-ramanujan",
    canonicalName: "Srinivasa Ramanujan",
    birthYear: 1887,
    deathYear: 1920,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["IN"],
    regionCode: "south_asia",
    occupationIds: ["mathematician"],
    fieldIds: ["mathematics"],
    impactDomains: ["scientific"],
    tagIds: ["self_taught", "specialist", "intuitive"],
    archetypeIds: ["scholarly_specialist", "scientific_explorer"],
    // Legacy integrity remediation batch 3 (2026-09-13,
    // docs/checkpoints/legacy-integrity-batch3-three-person-remediation.md):
    // ranked #1 among 31 legacy profiles with risk score 12 (only 1 source,
    // 16 high-confidence rows resting on an unsupported base set, 6
    // "documented"-tier claims among them, no Wikidata QID). Re-researched
    // from scratch; a real candidate record now exists at
    // data-pipeline/candidates/srinivasa-ramanujan.json, the authoritative
    // source of truth this seed entry mirrors exactly. All 32 original
    // rows (30 base + 2 taxonomy_v1.1) audited against a fresh ledger
    // (Kanigel's independent biography, his own 1913 letters to Hardy,
    // Wolfram's account quoting them directly, and Hardy/Littlewood's own
    // recorded actions). 13 retained and rescored, 19 removed for lack of
    // individually-attributable support this cycle. Hardy's informal
    // "100 on a scale to 100" rating and the "Goddess Namagiri"
    // dream-revelation framing were read but not used as row evidence
    // (third-party reputation and legend/tradition, respectively, per
    // this cycle's own evidence discipline). His declining health and
    // 1920 death were not used as evidence, per this project's standing
    // precedent against inferring personality from tragedy/health
    // circumstance.
    externalIdentity: { wikidataId: "Q83163" },
    directoryVisible: true,
    // ROSTER-1000 portrait pilot (2026-08): verified live against the
    // actual Commons file page before being added.
    // Portrait Reliability Localization Batch 2 (2026-08): high
    // Similar-People in-degree (21), 1.5% #1-match. Already a modest
    // source, so NOT resized -- re-hosted locally at
    // public/portraits/srinivasa-ramanujan-opc.jpg via a mozjpeg
    // quality-85 re-encode only (no crop/upscale/AI processing):
    // 960x1315/522KB -> 960x1315/108KB (79.4% smaller). licenseUrl still
    // points to the live Commons file page.
    portrait: {
      url: "/portraits/srinivasa-ramanujan-opc.jpg",
      width: 960,
      height: 1315,
      source: "Wikimedia Commons (compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Srinivasa_Ramanujan_-_OPC_-_1.jpg",
      attribution: "Oberwolfach Photo Collection",
    },
    sources: [
      wiki("ramanujan", "Srinivasa Ramanujan"),
      { id: "src_ramanujan_kanigel", kind: "biography", title: "Robert Kanigel, The Man Who Knew Infinity: A Life of the Genius Ramanujan (1991) -- independent biography" },
      { id: "src_ramanujan_letters", kind: "archive", title: "Ramanujan's own 1913 letters to G.H. Hardy" },
      { id: "src_ramanujan_wolfram", kind: "press", title: "Stephen Wolfram, \"Who Was Ramanujan?\" (2016) -- independent account quoting directly from his letters" },
      { id: "src_ramanujan_hardy_littlewood", kind: "archive", title: "G.H. Hardy's and J.E. Littlewood's own recorded actions/assessments (Trinity fellowship advocacy)" },
    ],
    rows: {
      // Conducted independent research on Euler's constant and Bernoulli
      // numbers while still in high school; obtained G.S. Carr's Synopsis
      // at 16 and studied it intensively, adopting its terse presentation
      // style (Wolfram).
      curiosity: [88, 0.62, "s", "A"],
      // His notebooks show a distinctive, sustained working style of
      // arriving at complex results with no intermediate proofs or
      // references -- e.g. the 1729 "taxi number" class of results, which
      // he had recorded years before the famous anecdote took place
      // (multiple independent accounts tracing to his own notebooks).
      intuitive_synthesis: [92, 0.62, "s", "A"],
      // Wrote unprompted to Hardy and several other mathematicians before
      // him (mostly ignored), with no formal credentials, and used his own
      // idiosyncratic terse notation rather than conventional mathematical
      // exposition.
      independent_thinking: [88, 0.6, "s", "A"],
      // His singular mathematical focus led him to fail his other college
      // coursework and leave home at 18, prompting his mother to place a
      // missing-person notice -- a specific, dated episode showing the
      // real cost of his focus alongside its intensity (Wolfram, via
      // Kanigel).
      deep_focus: [90, 0.6, "s", "D"],
      // During WWI, explicitly decided (in his own letters) to hold
      // publication of his older notebook results until after the war
      // while continuing to pursue new results in the meantime -- a
      // considered, deliberate choice about timing and priority.
      planning_orientation: [68, 0.55, "s", "A"],
      // His Trinity College fellowship was secured only after a first
      // unsuccessful attempt (Littlewood had to advocate directly); he had
      // reportedly "invented the method eight years earlier" for results
      // he later shared, and continued working through WWI disruption.
      persistence: [85, 0.58, "s", "A"],
      // Was explicit and self-aware in his letters to Hardy about his
      // actual goal -- verification of his results, not necessarily
      // validating his proof methodology -- even joking about how
      // unconventional this looked.
      decisiveness: [72, 0.52, "s", "A"],
      // Sustained, real collaboration with Hardy over years producing
      // genuine joint advances, plus regular Sunday walks and discussions
      // with Mahalanobis -- but a collaboration marked by persistent
      // friction over differing standards, not an easy partnership
      // (Kanigel).
      collaboration: [55, 0.5, "s", "D"],
      // Directly rebutted Littlewood's suspicion that he withheld proofs
      // out of fear of theft; sustained disagreement with Hardy over the
      // importance of formal proof and rigor without capitulating to
      // Hardy's preferred standard.
      conflict_tolerance: [68, 0.52, "s", "D"],
      // Systematic, sustained notebook development over many years,
      // recording entire classes of results (like the numbers behind the
      // 1729 anecdote) long before any external prompting to do so.
      mastery_orientation: [92, 0.62, "s", "A"],
      // Left home at 18 to pursue mathematics independently against his
      // family's expectations; held his own epistemic and methodological
      // standards against Hardy's sustained pressure to conform to
      // conventional proof-writing.
      autonomy_need: [85, 0.58, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      //   - resourcefulness (85, 0.62, s, A) — as a poor, self-taught
      //     mathematician in colonial India with no access to advanced
      //     mathematical literature, reconstructed and extended vast areas
      //     of mathematics using essentially one outdated textbook (G.S.
      //     Carr's Synopsis) — a severe, genuine resource constraint met by
      //     independent reconstruction from what little was available.
      //     Reinforced by a second, distinct instance: proactively
      //     arranged for tamarind and coconut oil to be shipped from India
      //     to maintain his diet while in Cambridge (Wolfram).
      //   - proactive_agency (80, 0.6, s, A) — wrote unprompted, with no
      //     formal credentials or introduction, directly to G.H. Hardy at
      //     Cambridge (and several other mathematicians before him, mostly
      //     ignored), sending his own derived results.
      // opportunity_sensing/belief_updating: checked again this cycle,
      // still no supporting evidence either direction — left missing,
      // same conclusion as the pre-existing profile's own reasoning.
      resourcefulness: [85, 0.62, "s", "A"],
      proactive_agency: [80, 0.6, "s", "A"],
    },
  },
  {
    id: "p_toni_morrison",
    slug: "toni-morrison",
    canonicalName: "Toni Morrison",
    birthYear: 1931,
    deathYear: 2019,
    isLiving: false,
    era: "contemporary",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["writer", "editor"],
    fieldIds: ["literature"],
    impactDomains: ["literary", "cultural"],
    tagIds: ["nobel_laureate", "independent"],
    archetypeIds: ["creative_creator", "independent_creator"],
    // Legacy integrity remediation batch 3 (2026-09-13,
    // docs/checkpoints/legacy-integrity-batch3-three-person-remediation.md):
    // ranked #2 among 31 legacy profiles with risk score 12, tied (only 1
    // source, 24 high-confidence rows resting on an unsupported base set,
    // 3 "documented"-tier claims among them, no Wikidata QID). Re-researched
    // from scratch; a real candidate record now exists at
    // data-pipeline/candidates/toni-morrison.json, the authoritative
    // source of truth this seed entry mirrors exactly. All 31 original
    // rows (30 base + 1 taxonomy_v1.1) audited against a fresh ledger (her
    // own 1993 Paris Review interview and Dana A. Williams's independent,
    // Random-House-archive-based account of her editorial career). 12
    // retained and rescored, 19 removed for lack of individually-
    // attributable support this cycle. creative_originality/intuitive_
    // synthesis/aesthetic_sensitivity/independent_thinking were all high
    // in the original profile reflecting her literary reputation, but no
    // distinct behavioral incident from this cycle's research supports
    // them separately from the acclaimed novels themselves -- removed
    // rather than re-justified from acclaim/output alone. Her son Slade's
    // 2010 death and her Nobel Prize/other awards were read but not used
    // as row evidence (bereavement and achievement/outcome, respectively).
    externalIdentity: { wikidataId: "Q72334" },
    directoryVisible: true,
    // Verified 2026-08 via a direct fetch of the Commons file page. Lifetime
    // photograph, 1998.
    portrait: {
      url: "/portraits/toni-morrison-1998.jpg",
      width: 1123,
      height: 1600,
      source: "Wikimedia Commons",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Toni_Morrison.jpg",
      attribution: "John Mathew Smith",
    },
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the proactive_
    // agency rationale below already documents her Random House
    // acquisitions of Black authors this profile's Moment/Achievement are
    // built on. The following ADDITIONAL claims were verified via a
    // direct fetch and inspection of src_morrison_wikipedia on
    // 2026-08-30 --
    //   - born Chloe Ardelia Wofford, February 18, 1931, in Lorain, Ohio;
    //     graduated Howard University (1953) and earned an MA from
    //     Cornell (1955);
    //   - joined Random House in 1965, becoming its first Black female
    //     senior fiction editor (1967-1983); beyond the authors already
    //     scored, edited the anthology Contemporary African Literature
    //     (1972) and The Black Book (1974), a visual history of Black
    //     American life from slavery through the 1920s; brought Muhammad
    //     Ali's 1975 autobiography The Greatest: My Own Story to
    //     publication, and championed poet Henry Dumas -- shot dead by
    //     NYC transit police in 1968 -- posthumously;
    //   - wrote her debut novel The Bluest Eye (1970, published at 39)
    //     while working full-time and raising two children alone, rising
    //     at 4am to write before the day's other demands;
    //   - Song of Solomon (1977) became the first novel by a Black writer
    //     selected by the Book of the Month Club since Richard Wright's
    //     Native Son in 1940, and won the National Book Critics Circle
    //     Award;
    //   - Beloved (1987), drawing on the true story of Margaret Garner,
    //     did NOT win the National Book Award that year -- 48 Black
    //     writers and critics, including Maya Angelou, publicly protested
    //     the omission -- but won the 1988 Pulitzer Prize; Jazz (1992)
    //     and Paradise (1997) completed an informal trilogy;
    //   - won the 1993 Nobel Prize in Literature, the first Black woman of
    //     any nationality to do so; in 2006 the New York Times named
    //     Beloved the best American work of fiction of the previous 25
    //     years; received the Presidential Medal of Freedom in 2012;
    //   - taught at Princeton (1989-2006), holding the Robert F. Goheen
    //     Chair and developing the Princeton Atelier;
    //   - Oprah Winfrey's book club selected four Morrison novels
    //     beginning in 1996, producing a sales surge (roughly 800,000
    //     additional copies of The Bluest Eye alone in 2000) the article
    //     describes as exceeding the commercial impact of her Nobel Prize;
    //   - when her son Slade died of pancreatic cancer in 2010, she halted
    //     work on the novel Home, then resumed, reasoning (per the
    //     article) "He would be really put out if he thought that he had
    //     caused me to stop";
    //   - died August 5, 2019, in the Bronx, New York, of pneumonia
    //     complications, age 88.
    sources: [
      wiki("morrison", "Toni Morrison"),
      { id: "src_morrison_paris_review", kind: "press", title: "Toni Morrison, \"The Art of Fiction No. 134\", The Paris Review (1993) -- her own words, primary" },
      { id: "src_morrison_toni_at_random", kind: "biography", title: "Dana A. Williams, Toni at Random: The Iconic Writer's Legendary Editorship -- independent account drawing on Random House archives, quoting her own editorial letters" },
    ],
    rows: {
      // Her own words: "There's a line between revision and fretting...
      // when you are fretting it because it is not working, it needs to be
      // scrapped" -- a specific, reasoned standard for distinguishing
      // productive revision from unproductive over-working (Paris Review).
      analytical_rigor: [75, 0.55, "s", "A"],
      // Wrote her debut novel The Bluest Eye (1970) while working
      // full-time and raising two children alone, rising at 4am to write
      // before the day's other demands.
      discipline: [85, 0.62, "s", "A"],
      // Her own words: "I've tried to overcome not having orderly spaces
      // by substituting compulsion for discipline... when something is
      // urgently there... I would move everything aside and write for
      // sustained periods of time" (Paris Review).
      deep_focus: [82, 0.6, "s", "A"],
      // As an editor, gave Lucille Clifton a specific, precise suggestion
      // to cut a particular stanza from "To Ms. Ann," identifying exactly
      // how it undermined the poem's sophistication (Williams, quoting
      // Morrison's own editorial letters).
      detail_orientation: [72, 0.52, "s", "A"],
      // Pursued June Jordan's poetry through months of negotiation and a
      // real communication breakdown to a successful multibook contract;
      // sustained a decades-long editorial career championing overlooked
      // authors (Williams).
      persistence: [80, 0.55, "s", "A"],
      // Cut through a stalled negotiation with June Jordan via a direct
      // four-page letter stating plainly "Random House... are not at all
      // interested in publishing your poetry. I am" (Williams, quoting the
      // letter).
      decisiveness: [75, 0.55, "s", "A"],
      // Sustained real, productive editorial relationships with multiple
      // authors (Clifton, Bambara, Jones) alongside genuinely difficult
      // ones -- the direct Jordan letter was effective but the two never
      // developed a friendship despite a successful publishing outcome.
      collaboration: [58, 0.52, "s", "D"],
      // Secured a 5,000-copy print run for Barbara Chase-Riboud's novel
      // against an expected 1,500 ("astounded myself"); built an explicit
      // business case to overcome publisher reluctance to acquire June
      // Jordan's poetry (Williams, quoting her letters).
      persuasiveness: [78, 0.58, "s", "A"],
      // Sent a blunt, unambiguous letter to June Jordan that Jordan
      // herself found shocking in tone; gave direct, sometimes unwelcome,
      // craft-focused critique in rejection letters rather than vague or
      // evasive feedback (Williams).
      conflict_tolerance: [72, 0.55, "s", "D"],
      // A recurring, career-long pattern (not a single incident) of
      // championing unconventional or overlooked Black authors --
      // Chase-Riboud, Clifton, Jordan, Bambara -- against institutional
      // and commercial resistance at Random House (Williams).
      autonomy_need: [82, 0.6, "s", "A"],
      // Repeatedly prioritized the literary and cultural significance of
      // underrepresented voices over safer commercial bets, documented
      // across several separate acquisition decisions during her Random
      // House career (Williams).
      impact_motivation: [82, 0.6, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      // proactive_agency (75, 0.58, s, A) — actively recruited and
      // championed Black authors and poets beyond her formally assigned
      // editorial duties, including building an unsolicited business case
      // to acquire June Jordan's poetry against publisher reluctance
      // (reinforced this cycle with new specific instances beyond the
      // original Bambara/Jones examples).
      // resourcefulness considered (writing her early novels in stolen
      // early-morning hours as a working single mother) and left unscored:
      // that is better characterized as discipline/persistence (already
      // scored) than resourcefulness's specific means-substitution
      // definition. opportunity_sensing/belief_updating: checked again
      // this cycle, still no supporting evidence either direction.
      proactive_agency: [75, 0.58, "s", "A"],
    },
  },
  {
    id: "p_akira_kurosawa",
    slug: "akira-kurosawa",
    canonicalName: "Akira Kurosawa",
    birthYear: 1910,
    deathYear: 1998,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["film_director"],
    fieldIds: ["film"],
    impactDomains: ["artistic", "cultural"],
    // "perfectionist" removed (legacy integrity remediation cycle,
    // 2026-09-12, downstream correction): the perfectionism row itself was
    // removed for lack of individually-attributable evidence (SS7 of
    // docs/checkpoints/legacy-integrity-kurosawa-remediation.md); keeping
    // this search/filter tag after deleting the trait it names was stale
    // metadata. "leader" retained: leadership_drive is a supported row.
    tagIds: ["leader"],
    archetypeIds: ["creative_creator", "organizational_leader"],
    // Verified live against Wikidata during the 2026-09 legacy integrity
    // remediation cycle (docs/checkpoints/legacy-integrity-kurosawa-
    // remediation.md) -- previously absent, a real gap this cycle closed.
    externalIdentity: { wikidataId: "Q8006" },
    // FINAL Tier-A Portrait Recovery (2026-08): verified live against the
    // Commons file page. NOT CC-licensed — public domain under the old
    // (pre-1971) Japanese Copyright Act's short term for photographs
    // (published before 1957, ~13 years from publication), so this
    // specific photo's Japanese copyright had already expired by 1970,
    // well before the 1996 URAA reference date — there was nothing left
    // for URAA to restore. This is a different legal basis from the
    // post-1957 Japanese corporate/press photos rejected in this same
    // recovery pass (those were still in-term in 1996 and URAA-restored).
    portrait: {
      url: "/portraits/akira-kurosawa-seven-samurai-set-1953.jpg",
      width: 955,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "Public Domain (Japan: pre-1957 photograph, old Copyright Act term expired by 1970; not restored by the Uruguay Round Agreements Act)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Akirakurosawa-onthesetof7samurai-1953-page88.jpg",
      attribution: "映画の友 (Eiga no Tomo) magazine, December 1953 — photographer uncredited",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): this profile's own rationale below already references the
    // Dodesukaden commercial failure and Dersu Uzala's Soviet (not
    // Japanese) funding. The following ADDITIONAL facts, INCLUDING THE
    // 1971 SUICIDE ATTEMPT this profile's Turning Point is built on, were
    // verified via a direct fetch and inspection of src_kurosawa_wikipedia
    // on 2026-08-29 --
    //   - Rashomon (1950) won the Golden Lion at the 1951 Venice Film
    //     Festival, then earned $35,000 in three weeks at a single New
    //     York theater on U.S. release;
    //   - Seven Samurai (1954): 45-day screenplay retreat, 148 days of
    //     shooting; voted best Japanese film ever in a 1999 critics' poll,
    //     ranked 20th worldwide in the 2022 Sight & Sound poll; influenced
    //     Star Wars (1977);
    //   - for The Most Beautiful (1944), had his cast live in a real
    //     factory, eat factory food, and use only their character names;
    //   - fired from the Hollywood co-production Tora! Tora! Tora! in
    //     1968, three weeks in, officially cited as fatigue;
    //   - the article states plainly: "On December 22, 1971, he slit his
    //     wrists and throat multiple times. He survived the suicide
    //     attempt, with his health recovering fairly quickly." Reported in
    //     this profile as a plain historical fact the article itself
    //     states, sequenced directly after the Tora! Tora! Tora! firing
    //     and Dodesukaden's failure -- no diagnostic gloss added, no
    //     speculation about cause beyond what the article itself
    //     sequences, no claim that the attempt itself produced his later
    //     international funding (Dersu Uzala's Soviet backing is a
    //     separate, already-documented fact, not presented as caused by
    //     the attempt);
    //   - Dersu Uzala (1975) won the Academy Award for Best Foreign
    //     Language Film; Kagemusha (1980, Cannes Palme d'Or, backed in
    //     part with help from George Lucas and Francis Ford Coppola) and
    //     Ran (1985) followed; received an Academy Honorary Award in 1990.
    // Legacy integrity remediation (2026-09-12,
    // docs/checkpoints/legacy-integrity-kurosawa-remediation.md): the
    // match-pool integrity audit (docs/checkpoints/match-pool-integrity-
    // post-roster32.md) found this profile's original 30 rows below
    // carried a score/confidence/evidenceType tuple but NO per-row
    // rationale text anywhere in the repository, sourced only to a single
    // Wikipedia article -- a real provenance gap, not evidence the
    // underlying facts were false. Fresh source-grounded research this
    // cycle (identity re-verified live against Wikidata Q8006; a real
    // candidate record now exists at
    // data-pipeline/candidates/akira-kurosawa.json, the authoritative
    // source of truth this seed entry mirrors exactly) built a fact ledger
    // BEFORE any row was scored, then audited all 30 original rows against
    // it. 10 rows below are retained with genuine, specific,
    // individually-attributable support, rescored directly from the new
    // evidence, not anchored to the old values. The other 20 (curiosity,
    // intuitive_synthesis, systems_abstraction, independent_thinking,
    // experimentation, cross_domain_range, aesthetic_sensitivity,
    // execution_speed, planning_orientation, persistence, adaptability,
    // risk_tolerance, ambiguity_tolerance, social_assertiveness,
    // persuasiveness, achievement_drive, competitiveness, impact_motivation,
    // deep_focus, perfectionism) were REMOVED: this cycle's research did
    // not surface individually-attributable behavioral support for them --
    // notably including aesthetic_sensitivity/creative acclaim generally,
    // where his critical reputation is undisputed but this cycle
    // deliberately declined to treat film acclaim/awards as personality
    // evidence without a specific behavioral anecdote, per this project's
    // own rubric discipline. This is a disclosed limitation of this
    // cycle's research scope, not a claim these traits are false. His
    // brother Heigo's 1933 suicide and Kurosawa's own 1971 suicide attempt
    // (already reflected only in existing non-trait editorial content
    // above) were deliberately NOT used as evidence for any row, per this
    // project's standing precedent against inferring personality from
    // tragedy or private health crises. Publication decision
    // (evidence_approved) was made from evidence quality alone, before
    // eligibility_v2 was computed: scored 30->10, coverage 0.883->0.295,
    // high-confidence count 27->10, eligible true->false (isMatchEligible
    // unchanged in kind -- was already the only meaningful gate; see the
    // checkpoint doc for the full before/after).
    sources: [
      wiki("kurosawa", "Akira Kurosawa"),
      { id: "src_kurosawa_autobiography", kind: "archive", title: "Akira Kurosawa, Something Like an Autobiography (trans. Audie E. Bock, Vintage, 1983)" },
      { id: "src_kurosawa_richie", kind: "biography", title: "Donald Richie, The Films of Akira Kurosawa (University of California Press, 3rd ed. 1996)" },
      { id: "src_kurosawa_galbraith", kind: "biography", title: "Stuart Galbraith IV, The Emperor and the Wolf: The Lives and Films of Akira Kurosawa and Toshiro Mifune (Faber and Faber, 2002)" },
      { id: "src_kurosawa_hashimoto", kind: "archive", title: "Shinobu Hashimoto, Compound Cinematics: Akira Kurosawa and I (Vertical, Inc., English trans.)" },
      { id: "src_kurosawa_nogami", kind: "archive", title: "Teruyo Nogami, Waiting on the Weather: Making Movies with Akira Kurosawa (Stone Bridge Press, 2006; foreword by Donald Richie)" },
      { id: "src_kurosawa_criterion_technique", kind: "institution", title: "The Criterion Collection -- production/rehearsal-method material accompanying its Kurosawa releases" },
      { id: "src_kurosawa_kagemusha_press", kind: "press", title: "Multiply-corroborated production-history accounts of the March 1979 Kagemusha recasting (TCM, BFI Southbank programme notes, IMDb trivia)" },
      { id: "src_kurosawa_yamamoto", kind: "archive", title: "Secondary compilation of Kurosawa's 1936-1941 PCL apprenticeship under director Kajiro Yamamoto (Britannica; akirakurosawa.info)" },
    ],
    // Explicit override: without this, `build()` falls back to mirroring
    // `isMatchEligible` (now false at only 10 rows), which would silently
    // pull this publication-safe, evidence_approved profile out of the
    // Directory too. See `PersonSeed.directoryVisible`'s own doc comment
    // in builder.ts.
    directoryVisible: true,
    rows: {
      // From the late 1940s through Red Beard (1965), Kurosawa ran a deliberately
      // bias-resistant screenplay process with a rotating group of co-writers
      // (Hisaita, Kikushima, Hashimoto, Oguni, Ide): sequestered together at a
      // hot-spring inn, multiple writers independently drafted the SAME scene,
      // and Kurosawa selected the strongest version -- a structure Hashimoto's
      // own memoir describes as designed "so that each contributor might
      // function as a kind of foil, checking the dominance of any one person's
      // point of view." Documented firsthand by a direct participant
      // (Hashimoto), corroborated by general film scholarship.
      analytical_rigor: [85, 0.65, "s", "A"],
      // The competitive multi-writer method itself (see analytical_rigor) was,
      // by the standards of the contemporary Japanese studio system, a
      // distinctive process of Kurosawa's own design, not an inherited
      // convention -- a different claim from the rigor of the process itself:
      // this row is about the novelty of having designed it at all,
      // corroborated by Hashimoto's firsthand account and general
      // film-historical treatment of the method as unusual for its era.
      creative_originality: [78, 0.55, "s", "A"],
      // Ran full-costume, full-makeup rehearsals beginning in the actors'
      // dressing rooms and progressively building to complete run-throughs
      // covering camera movement and lighting before any filming began, a
      // practice documented via Criterion's production-history material
      // (drawing on production designer Yoshiro Muraki's own account) and
      // consistent with the general record of his working method.
      detail_orientation: [82, 0.6, "s", "A"],
      // Two distinct, moderately-sourced instances: maintained a self-imposed
      // habit of writing at least one page daily during his apprenticeship
      // years (secondary biographical compilation, not independently
      // corroborated this cycle), and sustained the exhaustive full-rehearsal
      // production method (see detail_orientation) across his career. Kept at
      // strong_inference/moderate confidence given the daily-writing claim
      // traces to a single lower-authority biographical summary rather than a
      // named book.
      discipline: [76, 0.5, "s", "N"],
      // On the first day of principal photography for Kagemusha (March 1979),
      // lead actor Shintaro Katsu arrived with his own television camera and
      // crew to film his own performance for later study; Kurosawa objected
      // that it would appear in his own shots, Katsu refused to remove it, and
      // Kurosawa fired him immediately rather than negotiate, absorbing the
      // cost and schedule disruption of recasting the lead role (replaced by
      // Tatsuya Nakadai). Corroborated across multiple independent
      // production-history accounts (TCM, BFI Southbank programme notes, and
      // referenced as "the falling out... on Kagemusha" in a review of
      // Nogami's own memoir).
      decisiveness: [82, 0.6, "s", "A"],
      // The same Kagemusha incident (see decisiveness) turned specifically on
      // Kurosawa's insistence that he alone, as director, would judge Katsu's
      // performance -- not a general dispute but a documented refusal to
      // share evaluative authority over an actor's own work, at real
      // practical cost.
      autonomy_need: [74, 0.55, "s", "N"],
      // A pattern across two distinct, independently-documented episodes of
      // asserting final creative authority over collaborators rather than
      // delegating or compromising: choosing the winning draft among
      // competing co-writers in the screenplay process (Hashimoto's own
      // account), and firing his lead actor outright on the first day of
      // Kagemusha's shoot rather than share control (see decisiveness).
      // Marked dual_edged: the same pattern that produced disciplined,
      // coherent films also produced real professional ruptures.
      leadership_drive: [80, 0.55, "s", "D"],
      // A specific, two-source-corroborated contrast: production manager
      // Teruyo Nogami, who worked with Kurosawa continuously across 19 films
      // from Rashomon (1950) to Madadayo (1993), is independently described
      // in her own memoir AND in Donald Richie's foreword to that same memoir
      // as "the sole person with whom Kurosawa never lost his temper and who
      // he never criticised" -- a genuinely exceptional 43-year working
      // relationship -- set against the broader, separately-corroborated
      // record of his volatility with others (see conflict_tolerance). Scored
      // at the center with dual_edged impact because the evidence is
      // specifically mixed, not uniformly high or low.
      collaboration: [55, 0.6, "s", "D"],
      // During his 1936-1941 PCL apprenticeship, mentor Kajiro Yamamoto was
      // reportedly concerned enough about Kurosawa's temper that he required
      // him to vow not to lose it when assigned to work with other film crews
      // (secondary biographical compilation, moderate confidence) -- a
      // pattern later corroborated at higher confidence by the Nogami/Richie
      // contrast (see collaboration) and the willingness to accept the
      // Kagemusha rupture (see decisiveness) rather than avoid confrontation.
      conflict_tolerance: [65, 0.5, "s", "D"],
      // Completed a full five-year assistant-director apprenticeship at PCL
      // (1936-1941) under Kajiro Yamamoto before directing his first feature,
      // a structured, sustained skill-building period independently
      // documented across multiple biographical sources (Britannica, general
      // film-historical accounts) rather than an assumed credential.
      mastery_orientation: [70, 0.5, "s", "A"],
    },
  },
  {
    id: "p_benjamin_franklin",
    slug: "benjamin-franklin",
    canonicalName: "Benjamin Franklin",
    birthYear: 1706,
    deathYear: 1790,
    isLiving: false,
    era: "early_modern",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["statesman", "scientist", "inventor", "writer"],
    fieldIds: ["politics", "natural_science", "diplomacy"],
    impactDomains: ["historical", "scientific", "engineering", "entrepreneurial"],
    tagIds: ["generalist", "self_taught", "founder"],
    archetypeIds: ["cross_disciplinary_generalist", "entrepreneurial_builder"],
    // Key Achievements Correction Batch 1 (2026-08): two additional
    // Wikipedia articles, each directly fetched and inspected, close
    // specific claims (the kite experiment's actual mechanism and date; the
    // 1778 Treaty of Alliance's terms and signatories) the general
    // biography article doesn't itself state in enough detail.
    sources: [
      wiki("bfranklin", "Benjamin Franklin"),
      bio("bfranklin", "Walter Isaacson, Benjamin Franklin: An American Life (2003)"),
      wiki("bfranklin_kite", "Kite experiment"),
      wiki("bfranklin_treaty", "Treaty of Alliance (1778)"),
      { id: "src_bfranklin_autobiography", kind: "archive", title: "Benjamin Franklin, Autobiography (Project Gutenberg)", url: "https://www.gutenberg.org/cache/epub/148/pg148-images.html" },
      { id: "src_bfranklin_founders_1747", kind: "archive", title: "Founders Online — Benjamin Franklin to Peter Collinson, 28 July 1747", url: "https://founders.archives.gov/documents/Franklin/01-03-02-0072" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: Joseph-
    // Siffred Duplessis's c. 1785 oil portrait. Public domain (published
    // before 1931; artist died 1802).
    // Portrait Reliability Localization Batch 2 (2026-08): confirmed
    // net::ERR_BLOCKED_BY_ORB on a live production Directory burst-load
    // (mandatory first target — see the reliability audit). Unlike Batch
    // 1's finding, this file's stored URL was still current (verified via
    // the MediaWiki API: same hash-path, same 5679x6992 source dimensions
    // — no stale-path issue here, this is Wikimedia-side rate-limiting
    // under load on an unusually large source file). Re-hosted locally at
    // public/portraits/benjamin-franklin-duplessis-1778.jpg -- resized to
    // a 1600px longest side + mozjpeg quality-85 re-encode (lanczos3, no
    // sharpening/upscale/crop/AI processing): 5679x6992/10.3MB ->
    // 1300x1600/145KB (98.6% smaller). licenseUrl still points to the
    // live Commons file page.
    portrait: {
      url: "/portraits/benjamin-franklin-duplessis-1778.jpg",
      width: 1300,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "Public Domain (published before 1931; artist died 1802)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Benjamin_Franklin_by_Joseph_Duplessis_1778.jpg",
      attribution: "Joseph-Siffred Duplessis, c. 1785",
    },
    rows: {
      curiosity: [95, 0.82, "d", "A"],
      analytical_rigor: [80, 0.65, "s", "N"],
      intuitive_synthesis: [72, 0.55, "s", "N"],
      systems_abstraction: [78, 0.6, "s", "A"],
      independent_thinking: [85, 0.7, "s", "A"],
      creative_originality: [82, 0.65, "s", "A"],
      experimentation: [90, 0.78, "d", "A"],
      cross_domain_range: [95, 0.85, "d", "A"],
      aesthetic_sensitivity: [55, 0.42, "i", "N"],
      discipline: [85, 0.68, "s", "A"],
      deep_focus: [68, 0.52, "i", "N"],
      detail_orientation: [70, 0.55, "s", "N"],
      perfectionism: [55, 0.42, "i", "N"],
      execution_speed: [78, 0.6, "s", "A"],
      planning_orientation: [75, 0.58, "s", "A"],
      persistence: [85, 0.68, "s", "A"],
      adaptability: [88, 0.72, "s", "A"],
      risk_tolerance: [68, 0.52, "i", "N"],
      ambiguity_tolerance: [78, 0.6, "s", "A"],
      decisiveness: [75, 0.58, "s", "N"],
      social_assertiveness: [85, 0.7, "s", "N"],
      collaboration: [78, 0.6, "s", "A"],
      leadership_drive: [72, 0.55, "s", "N"],
      persuasiveness: [88, 0.72, "s", "A"],
      conflict_tolerance: [65, 0.5, "i", "N"],
      mastery_orientation: [72, 0.55, "i", "N"],
      achievement_drive: [82, 0.65, "s", "N"],
      competitiveness: [62, 0.48, "i", "N"],
      autonomy_need: [72, 0.55, "s", "N"],
      impact_motivation: [80, 0.62, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6). Four distinct episodes — one of
      // the most extensively documented people in the roster (own
      // Autobiography), no reuse concern:
      //   - opportunity_sensing (85, 0.7, s): the 1754 Albany Plan of
      //     Union — proposed unified colonial governance decades before
      //     independence, reading a structural need others hadn't yet
      //     judged urgent (rejected at the time, seen historically as
      //     prescient).
      //   - resourcefulness (78, 0.65, s): arrived in Philadelphia
      //     essentially penniless after leaving his Boston apprenticeship,
      //     built his printing business from very little (his own
      //     Autobiography).
      //   - proactive_agency (88, 0.75, d): founded the Junto, the Library
      //     Company of Philadelphia, a volunteer fire department, and the
      //     American Philosophical Society — self-initiated civic
      //     institutions, none commissioned by any authority, a pattern his
      //     own Autobiography emphasizes directly.
      //   - belief_updating (78, 0.65, s): long a loyalist seeking
      //     reconciliation with Britain, shifted to supporting independence
      //     only after direct evidence of the Crown's intransigence
      //     (notably the 1774 "Cockpit" hearing humiliation and repeated
      //     failed reconciliation efforts) — a specific, documented
      //     political reversal under evidence, not a single event but a
      //     tracked change over time.
      opportunity_sensing: [85, 0.7, "s", "A"],
      resourcefulness: [78, 0.65, "s", "A"],
      proactive_agency: [88, 0.75, "d", "A"],
      belief_updating: [78, 0.65, "s", "A"],
    },
  },
  {
    id: "p_zheng_he",
    slug: "zheng-he",
    canonicalName: "Zheng He",
    aliases: ["郑和", "鄭和", "Ma He", "马和", "정화"],
    birthYear: 1371,
    deathYear: 1433,
    isLiving: false,
    era: "medieval",
    nationalityCodes: ["CN"],
    regionCode: "east_asia",
    historicalPolityKey: "polity.ming_dynasty",
    occupationIds: ["admiral", "diplomat"],
    fieldIds: ["exploration", "military"],
    impactDomains: ["historical", "engineering"],
    tagIds: ["explorer", "organizer"],
    archetypeIds: ["organizational_leader"],
    externalIdentity: {
      wikidataId: "Q7333",
      wikipediaUrls: {
        "en-US": "https://en.wikipedia.org/wiki/Zheng_He",
        "ko-KR": "https://ko.wikipedia.org/wiki/정화_(명나라)",
      },
    },
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the "Zheng He
    // hard gate" rationale below already documents, and explicitly
    // defends, the attribution problem this project applies to him -- the
    // strategic decisions behind the voyages were the Yongle Emperor's,
    // not demonstrably Zheng He's own. The editorial content below
    // follows the same discipline: it reports what he DID (command,
    // execute, defend) without claiming what he personally wanted, chose,
    // or intended beyond what the record supports. Verified via a direct
    // fetch and inspection of src_zhenghe_wikipedia on 2026-08-30 --
    //   - born Ma He c. 1371 in Kunming, Yunnan; captured by Ming forces
    //     during the 1381 conquest of Yunnan and castrated between the
    //     ages of 10 and 14, then placed in the household of the Prince
    //     of Yan (later the Yongle Emperor) -- an externally imposed
    //     circumstance, not a documented choice of his own;
    //   - defended Beiping's Zhenglunba reservoir during the 1399
    //     rebellion; after the prince's 1402 Jingnan campaign victory made
    //     him emperor, was granted the surname Zheng in 1404;
    //   - commanded seven treasure-fleet voyages (1405-1433); the first
    //     fleet alone (departed July 11, 1405) comprised 317 ships and
    //     nearly 28,000 crew, reaching Southeast Asia, South Asia, the
    //     Arabian Peninsula, and the East African coast;
    //   - defeated the pirate captain Chen Zuyi near Palembang and
    //     returned him to China for execution; during one voyage waged a
    //     land engagement against the Kingdom of Kotte on Ceylon after
    //     local officials threatened the fleet; brought back a giraffe
    //     from Malindi that was presented at the Ming court as a qilin, a
    //     mythical auspicious creature;
    //   - the voyages were suspended after the Yongle Emperor's death in
    //     1424; his successor ended further expeditions that September as
    //     contrary to the dynastic founder's frugality/isolationism
    //     edicts, though one further voyage later took place under the
    //     Xuande Emperor before the program ended for good;
    //   - died in 1433 during or shortly after the seventh voyage,
    //     probably near Calicut; formally buried at sea -- he has a
    //     commemorative tomb in China, but it is empty;
    //   - after his death, official Ming annals recorded the voyages
    //     "incomplete and even erroneous," and later official publications
    //     omitted them entirely; the voyages remained largely forgotten
    //     until historian Liang Qichao's 1904 biography revived interest.
    //     Reported here as the historical record's fate, not a claim
    //     about how Zheng He himself was regarded in his own lifetime.
    sources: [wiki("zhenghe", "Zheng He")],
    rows: {
      systems_abstraction: [78, 0.6, "s", "A"],
      independent_thinking: [68, 0.55, "s", "N"],
      discipline: [85, 0.65, "s", "A"],
      planning_orientation: [88, 0.68, "s", "A"],
      persistence: [85, 0.65, "s", "A"],
      adaptability: [82, 0.62, "s", "A"],
      risk_tolerance: [80, 0.62, "s", "N"],
      ambiguity_tolerance: [78, 0.6, "s", "A"],
      decisiveness: [82, 0.62, "s", "A"],
      social_assertiveness: [68, 0.52, "s", "N"],
      collaboration: [75, 0.6, "s", "N"],
      leadership_drive: [85, 0.65, "s", "A"],
      persuasiveness: [72, 0.55, "s", "N"],
      conflict_tolerance: [62, 0.5, "i", "N"],
      achievement_drive: [78, 0.6, "s", "N"],
      competitiveness: [55, 0.48, "i", "N"],
      autonomy_need: [60, 0.5, "i", "N"],
      impact_motivation: [75, 0.58, "s", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6) — Zheng He hard gate: ALL FOUR
      // new attributes left unscored, deliberately, after individual
      // consideration of each (not a blanket skip):
      //   - opportunity_sensing: the strategic decision to engage the
      //     Indian Ocean world was the Yongle Emperor's, not demonstrably
      //     Zheng He's own — an attribution problem, not merely thin
      //     evidence.
      //   - resourcefulness: considered and REJECTED on reflection. The
      //     treasure fleets were one of the best-funded state naval efforts
      //     in pre-modern history — the opposite of the resource
      //     constraint this trait requires. Scoring it would conflate
      //     "large complex operation" with "improvising under scarcity".
      //   - proactive_agency: all seven voyages were direct imperial
      //     commissions — the cleanest assigned-not-self-initiated case in
      //     the roster. Left missing rather than inferring a LOW score:
      //     an assigned formal role doesn't tell us his personal
      //     disposition when latitude existed, and no specific evidence
      //     either way survives.
      //   - belief_updating: surviving sources (Ming court/administrative
      //     records, his own commemorative inscriptions) are administrative
      //     and factual, not reflective — no basis to infer a reversed
      //     position either way.
      // This is expected to leave him below the taxonomy_v1.1 coverage
      // floor; see docs/phase6.6-taxonomy-v1.1-implementation.md for the
      // resulting eligibility determination. Not engineered around.
    },
  },
  {
    id: "p_rumi",
    slug: "rumi",
    canonicalName: "Jalal ad-Din Muhammad Rumi",
    birthYear: 1207,
    deathYear: 1273,
    isLiving: false,
    era: "medieval",
    nationalityCodes: ["IR"],
    regionCode: "west_asia",
    occupationIds: ["poet", "theologian"],
    fieldIds: ["literature", "philosophy"],
    impactDomains: ["literary", "cultural", "historical"],
    tagIds: ["mystic", "specialist"],
    archetypeIds: ["independent_creator"],
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the belief_
    // updating/proactive_agency rationale below already documents the
    // Shams-e Tabrizi encounter and reorientation this profile's Turning
    // Point is built on -- called "the single strongest case in this
    // batch" for belief_updating. The following ADDITIONAL claims were
    // verified via a direct fetch and inspection of src_rumi_wikipedia on
    // 2026-08-30. Evidence kept deliberately lean rather than padded, per
    // the person-specific caution against treating popular Western "Rumi
    // quotes" or later hagiographic elaboration as settled history --
    //   - born September 30, 1207, in Wakhsh, in Persian-speaking Greater
    //     Khorasan (present-day Tajikistan);
    //   - as Mongol invasions swept Central Asia between roughly 1215 and
    //     1220, his father led the family west through Iran, Baghdad, and
    //     Damascus; the family settled in Konya, Anatolia, around 1228,
    //     where Rumi inherited his father's position as an Islamic jurist
    //     and teacher, issuing fatwas and preaching in mosques -- a
    //     conventional scholarly role, well before his mystic-poet period;
    //   - met the wandering mystic Shams-e Tabrizi in Konya on November
    //     15, 1244; on December 5, 1248, Shams disappeared -- the article
    //     states "there are many theories as to Shams's disappearance,"
    //     including murder, none established with certainty here;
    //   - his major works: the Masnavi, a six-volume, roughly 27,000-line
    //     spiritual epic "often called a 'Qur'an in Persian'"; and the
    //     Diwan-e Shams-e Tabrizi, roughly 35,000 Persian couplets;
    //   - died in Konya in 1273; his followers founded the Mevlevi Sufi
    //     order afterward, developing the whirling-dervish sema ceremony;
    //   - today ranks among the world's most widely read poets -- per the
    //     article, "the best-selling poet in recent years" in the United
    //     States -- but the article explicitly cautions that many "Rumi
    //     quotes" circulating in Western popular culture are loose
    //     paraphrases rather than faithful translations; Coleman Barks's
    //     popular English renderings are interpretive adaptations, not
    //     literal translations, distinct from more rigorous scholarly
    //     translations (Arberry, Nicholson, Lewis).
    sources: [wiki("rumi", "Rumi")],
    rows: {
      intuitive_synthesis: [95, 0.68, "s", "A"],
      independent_thinking: [85, 0.62, "s", "A"],
      creative_originality: [90, 0.65, "s", "A"],
      aesthetic_sensitivity: [92, 0.68, "s", "A"],
      discipline: [72, 0.55, "s", "N"],
      deep_focus: [85, 0.6, "s", "A"],
      execution_speed: [40, 0.5, "i", "N"],
      planning_orientation: [30, 0.5, "i", "N"],
      persistence: [78, 0.58, "s", "N"],
      ambiguity_tolerance: [90, 0.65, "s", "A"],
      social_assertiveness: [55, 0.48, "i", "N"],
      collaboration: [50, 0.48, "i", "N"],
      leadership_drive: [45, 0.48, "i", "N"],
      persuasiveness: [78, 0.58, "s", "A"],
      conflict_tolerance: [45, 0.45, "i", "N"],
      mastery_orientation: [80, 0.58, "s", "N"],
      competitiveness: [20, 0.55, "s", "N"],
      autonomy_need: [82, 0.6, "s", "A"],
      impact_motivation: [72, 0.55, "s", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): proactive_agency — after meeting
      // Shams-e Tabrizi, abandoned his formal jurist/professorial role
      // (self-directed, not requested; reportedly disruptive to his
      // students and family per Sultan Walad's near-contemporary account).
      // belief_updating — the single strongest case in this batch: the
      // post-Shams reorientation from formal legal/scholarly religious
      // authority toward direct mystical experience is the repeatedly
      // attested narrative core of his biography, not a peripheral detail,
      // and his own poetry extensively reflects on the change itself.
      // opportunity_sensing and resourcefulness left unscored: the Shams
      // encounter is a relational/spiritual transformation, not documented
      // environmental scanning; he inherited an established scholarly
      // position (his father was a respected theologian) rather than
      // facing evidenced material constraint requiring improvisation.
      proactive_agency: [68, 0.52, "s", "D"],
      belief_updating: [75, 0.55, "s", "A"],
    },
  },
  {
    id: "p_oprah_winfrey",
    slug: "oprah-winfrey",
    canonicalName: "Oprah Winfrey",
    birthYear: 1954,
    isLiving: true,
    era: "contemporary",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["media_executive", "entertainer"],
    fieldIds: ["media", "business"],
    impactDomains: ["cultural", "entrepreneurial", "social"],
    tagIds: ["founder", "communicator", "overcame_adversity"],
    archetypeIds: ["social_influencer", "entrepreneurial_builder"],
    externalIdentity: { wikidataId: "Q55800" },
    // Verified 2026-08 via a direct fetch of the Commons file page. US State
    // Dept official-duty photograph (2016) — public domain as a work of a
    // federal employee, not merely US-government-hosted.
    portrait: {
      url: "/portraits/oprah-winfrey-2016.jpg",
      width: 1105,
      height: 1600,
      source: "Wikimedia Commons",
      license: "Public Domain (U.S. Government work)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Oprah_Winfrey_2016.jpg",
      attribution: "U.S. Embassy South Africa",
    },
    // Legacy integrity remediation batch 5 (2026-09-14, docs/checkpoints/
    // legacy-integrity-batch5-three-person-remediation.md): audited from
    // scratch against the 1998 Texas cattlemen trial record, the 2007
    // Leadership Academy crisis response, and her own described Book Club
    // process. 13 of 32 original rows retained (rescored from evidence,
    // not reused); 19 removed for lacking individually-attributable
    // support -- see the checkpoint for the full ledger and per-row
    // disposition. Mirrors data-pipeline/candidates/oprah-winfrey.json
    // exactly.
    sources: [
      wiki("oprah", "Oprah Winfrey"),
      { id: "src_oprah_cattlemen_trial", kind: "press", title: "Independent journalism and court record on the 1998 Texas cattlemen \"mad cow\" lawsuit" },
      { id: "src_oprah_academy_scandal", kind: "press", title: "Independent journalism on the 2007 Leadership Academy for Girls abuse allegations and her institutional response" },
      { id: "src_oprah_book_club_process", kind: "press", title: "Multiple outlets describing Oprah's own described Book Club selection process" },
    ],
    directoryVisible: true,
    rows: {
      // Personally selects every Book Club title herself, without
      // financial benefit, by skimming candidate titles for what resonates.
      intuitive_synthesis: [75, 0.55, "s", "A"],
      // Personally defended her 1996 on-air comments through a 1998 trial
      // rather than retracting; maintains a personal, non-commercial
      // book-selection standard.
      independent_thinking: [80, 0.62, "s", "A"],
      // Sustained the same personal, hands-on selection practice for every
      // pick since 1996.
      discipline: [68, 0.52, "s", "N"],
      // Chose a full ~6-week jury trial over retracting/settling the
      // cattlemen lawsuit.
      risk_tolerance: [72, 0.55, "s", "D"],
      // Personally testified at the 1998 trial; immediately brought in her
      // own private investigators upon learning of the 2007 academy
      // allegations rather than relying solely on the school's process.
      decisiveness: [82, 0.62, "s", "A"],
      // Sat for public courtroom testimony in the 1998 trial, stating her
      // position directly to the jury and press.
      social_assertiveness: [85, 0.65, "s", "A"],
      // Took direct personal ownership of the 2007 academy crisis --
      // traveling to the school twice, publicly apologizing, and pledging
      // to "clean house" -- rather than delegating to administration.
      leadership_drive: [80, 0.6, "s", "A"],
      // Framed her 1998 trial defense around consumer-protection
      // principle, not a narrow personal defense, before a jury that
      // ruled in her favor.
      persuasiveness: [85, 0.65, "s", "A"],
      // Sustained direct engagement through the cattlemen trial rather
      // than settling; sustained the multi-year academy-crisis reckoning,
      // including public disappointment at the eventual acquittal.
      conflict_tolerance: [75, 0.58, "s", "D"],
      // Founded Harpo Productions in 1986 rather than remaining hired
      // talent; maintains an editorially independent selection standard;
      // personally defended her own position in court.
      autonomy_need: [82, 0.62, "s", "A"],
      // Framed the 2007 crisis response explicitly around the students'
      // welfare, not reputational management.
      impact_motivation: [75, 0.58, "s", "A"],
      // taxonomy_v1.1: shifted her show in the 1980s toward personal,
      // issue-driven content ahead of competitors' tabloid-style format
      // (pre-existing finding, re-verified).
      opportunity_sensing: [68, 0.55, "s", "A"],
      // Founded Harpo Productions in 1986 (pre-existing finding,
      // re-verified); brought in her own external investigators in 2007
      // unprompted by any requirement to do so.
      proactive_agency: [78, 0.6, "s", "A"],
    },
  },
  {
    id: "p_simone_biles",
    slug: "simone-biles",
    canonicalName: "Simone Biles",
    birthYear: 1997,
    isLiving: true,
    era: "contemporary",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["athlete"],
    fieldIds: ["sport"],
    impactDomains: ["athletic", "cultural"],
    // "competitor" removed 2026-09 (legacy integrity remediation batch 4):
    // stale trait-claiming tag, same pattern as Kurosawa's "perfectionist"
    // (PR #36) -- competitiveness had no individually-attributable
    // behavioral incident distinct from her competitive record/medal count
    // itself, and was removed from rows below for that reason. "advocate"
    // retained -- well-supported by the Nassar disclosure/testimony rows.
    tagIds: ["advocate"],
    archetypeIds: ["competitive_performer"],
    externalIdentity: { wikidataId: "Q7520267" },
    // No-Portrait Fill Batch 1 (2026-08): resized derivative, uncropped --
    // an earlier crop attempt to remove a teammate's arm at the frame edge
    // instead clipped her smile, so the full frame was kept (the arms of
    // teammates on both sides read as an incidental team-photo frame, not a
    // distraction). Verified live against the Commons file page.
    portrait: {
      url: "/portraits/simone-biles-national-team-2024.jpg",
      width: 1109,
      height: 1600,
      source: "Wikimedia Commons (resized)",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Simone_Biles_National_Team_2024.jpg",
      attribution: "Ocoudis, CC BY-SA 4.0, via Wikimedia Commons",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the proactive_agency rationale below already documents
    // the 2021 Tokyo Olympics withdrawal this profile's Turning Point is
    // built on. The following ADDITIONAL claims were verified via a
    // direct fetch and inspection of src_biles_wikipedia on 2026-08-29 --
    //   - born in Columbus, Ohio; adopted in 2003, with her younger
    //     sister, by her maternal grandfather and his wife after a period
    //     in foster care;
    //   - across 2016/2020/2024 Olympics and six World Championships:
    //     11 Olympic medals, 30 World Championship medals (23 gold);
    //     first American and tenth gymnast from any country to medal on
    //     every event at a single Worlds (2018, Doha); four skills across
    //     vault/floor/beam carry the difficulty-rated name "the Biles";
    //   - January 18, 2018: publicly stated USA Gymnastics team physician
    //     Larry Nassar had sexually assaulted her and the organization
    //     helped cover it up; awarded the Arthur Ashe Courage Award later
    //     that year; wore a teal leotard at the 2018 U.S. Nationals in
    //     solidarity with other survivors;
    //   - at the 2018 Doha Worlds, went to the ER the night before
    //     qualifying with a kidney stone, then won the all-around final by
    //     1.7 points despite falls, and the first-ever world vault title
    //     with a new named skill;
    //   - withdrew from most Tokyo 2020 events citing "the twisties" (a
    //     loss of spatial awareness while airborne) and her mental health;
    //     returned in 2023, won Olympic all-around/vault gold again in
    //     2024.
    // Legacy integrity remediation batch 4 (2026-09-13, docs/checkpoints/
    // legacy-integrity-batch4-three-person-remediation.md): audited from
    // scratch against her own memoir, her 2018 Nassar disclosure, her 2021
    // Senate testimony, her 2021 Tokyo-withdrawal statements, and a 2023
    // comeback interview. 11 of 27 original rows retained (rescored from
    // evidence, not reused); 16 removed for lacking individually-
    // attributable support -- see the checkpoint for the full ledger,
    // per-row disposition, and a disclosed source-independence limitation
    // (this profile's substantive sources are predominantly her own public
    // statements rather than a third-party biography). Mirrors
    // data-pipeline/candidates/simone-biles.json exactly.
    sources: [
      wiki("biles", "Simone Biles"),
      bio("biles", "Simone Biles with Michelle Burford, Courage to Soar (2016)"),
      { id: "src_biles_nassar_disclosure", kind: "press", title: "Simone Biles's January 18, 2018 public disclosure of Larry Nassar's abuse" },
      { id: "src_biles_congressional_testimony", kind: "institution", title: "Simone Biles's September 15, 2021 testimony before the U.S. Senate Judiciary Committee" },
      { id: "src_biles_tokyo_explanation", kind: "press", title: "Simone Biles's own 2021 public statements explaining her Tokyo Olympics withdrawal" },
      { id: "src_biles_comeback_interview", kind: "press", title: "Simone Biles, NBC News interview on her Paris 2024 comeback (2023)" },
    ],
    directoryVisible: true,
    rows: {
      // "Intentional" weekly-therapy-day practice built into her comeback
      // training schedule, described in her own words (NBC News, 2023).
      discipline: [78, 0.58, "s", "A"],
      // Explicitly restructured priorities/definition of success ahead of
      // the comeback: "what success means to me is a bit different than
      // before" (NBC News, 2023).
      planning_orientation: [72, 0.55, "s", "A"],
      // Returned to elite competition at the 2023 U.S. Classic after a
      // two-year absence, won Olympic all-around/vault gold again in 2024.
      persistence: [85, 0.62, "s", "A"],
      // Adopted a more "cautious" competitive approach and changed personal
      // definition of success for the comeback, in her own words.
      adaptability: [78, 0.58, "s", "A"],
      // Withdrew from most Tokyo 2020 events mid-competition, explained
      // clearly in real time: "I didn't quit, my mind & body are simply not
      // in sync... I put my health first."
      decisiveness: [85, 0.65, "s", "A"],
      // January 18, 2018 public disclosure ("I am not afraid to tell my
      // story anymore") and September 2021 Senate testimony.
      social_assertiveness: [75, 0.58, "s", "A"],
      // Senate testimony explicitly widened the account beyond her own
      // case: "I blame Larry Nassar and I also blame an entire system that
      // enabled and perpetrated his abuse."
      leadership_drive: [68, 0.52, "s", "A"],
      // Sustained direct, public, adversarial stance against USA Gymnastics
      // and the FBI over the Nassar investigation, 2018-2021.
      conflict_tolerance: [78, 0.6, "s", "D"],
      // Withdrew from Tokyo competition against immense public/institutional
      // expectation, on her own explicit safety judgment: "I don't have to
      // explain why I put my health first. Physical health is mental
      // health."
      autonomy_need: [80, 0.6, "s", "A"],
      // Framed her 2018 disclosure partly in terms of other survivors, not
      // only herself: "I am not afraid to tell my story anymore."
      impact_motivation: [70, 0.55, "s", "A"],
      // taxonomy_v1.1: came forward about Nassar unprompted by any legal
      // requirement (2018); proactively withdrew from Tokyo before injury
      // forced the issue, explicitly to protect her own safety (2021) -- a
      // self-directed decision genuinely contested at the time (drew public
      // criticism before being reassessed later), so dual-edged rather than
      // a clean advantage; keeps editorial's interpretation.turning_point.1
      // ("dual-edged proactive_agency score") accurate.
      proactive_agency: [78, 0.6, "s", "D"],
    },
  },
  {
    id: "p_yayoi_kusama",
    slug: "yayoi-kusama",
    canonicalName: "Yayoi Kusama",
    birthYear: 1929,
    // Roster factual correction (2026-08): Kusama died 2026-08-14 in Tokyo
    // (multiple organ failure, age 97), publicly announced 2026-08-27 --
    // independently confirmed via CNN, NPR, The Washington Post, Legacy.com,
    // and her own official site (verified twice, most recently 2026-08-29;
    // see the "Remaining-19 Editorial Completion Batch 1" editorial-content
    // branch, which found this and flagged it as a separate follow-up
    // rather than editing roster data itself). Narrow correction only:
    // isLiving/deathYear below, and the era field, are unaffected by
    // isLiving (deceased "contemporary"-era people are the existing norm
    // in this file, e.g. Steve Jobs) -- no other field changed.
    deathYear: 2026,
    isLiving: false,
    era: "contemporary",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["artist"],
    fieldIds: ["art"],
    impactDomains: ["artistic", "cultural"],
    tagIds: ["independent", "prolific"],
    archetypeIds: ["independent_creator", "creative_creator"],
    // Portrait-quality emergency fix (2026-08): the prior portrait (George
    // Quasha's "circa 2004" video still) was an extreme, uncomfortably close
    // face crop — eyes/nose/mouth filling the entire frame — that read
    // poorly in both PersonCard and the profile hero. Replaced after
    // evaluating every candidate in Commons' own Category:Yayoi_Kusama:
    // the 2013 courtesy-call-to-PM-Abe photo set (same Cabinet Public
    // Relations Office source) has three other frames (File:20130918Yayoi
    // Kusama1.jpg, ...2.jpg, ...3.jpg), all showing Abe and/or several other
    // officials in the same frame — unsuitable for a solo portrait hero,
    // where the source image renders edge-to-edge with no auto-crop. This
    // "(cropped)" derivative is the one exception: a clean solo bust crop
    // with no other people visible, verified 2026-08 via a direct fetch of
    // the Commons file page and the MediaWiki imageinfo API (extmetadata) —
    // notably also the exact file English Wikipedia's own infobox uses for
    // her. Lower resolution than most portraits in this roster (160x240,
    // vs. this project's usual few-hundred-px-wide floor), but still above
    // the Aung San Suu Kyi portrait already in this file from the same
    // office at a comparable resolution (444x592) — accepted as the actual
    // display sizes here (person-page hero maxes out at 12rem/192px) don't
    // need much more than this. Off-axis gaze and low source resolution are
    // known, accepted trade-offs — currently the best legally reusable
    // practical choice; this portrait is final, not a placeholder pending
    // further research.
    //
    // Portrait Reliability Closure (2026-08): re-hosted locally at
    // public/portraits/yayoi-kusama-japan-2013-cropped.jpg, consistent with
    // Portrait Sourcing Batch 1's closure of the same upload.wikimedia.org
    // net::ERR_BLOCKED_BY_ORB reliability issue (Wikimedia-side rate-
    // limiting — HTTP 429 + HTML body during request bursts, an
    // infrastructure issue, not a bad source URL). Source is already only
    // 160x240, so NOT downscaled further; the local file is a straight
    // mozjpeg recompression of the exact approved original (quality 85,
    // metadata/embedded-thumbnail stripped) — same 160x240 pixel data,
    // 71.4KB -> 8.6KB (88.0% smaller) with no visible difference, verified
    // by direct visual comparison. No crop change, no upscale, no AI
    // processing, no face alteration. licenseUrl still points to the live
    // Commons file page.
    portrait: {
      url: "/portraits/yayoi-kusama-japan-2013-cropped.jpg",
      width: 160,
      height: 240,
      source: "Wikimedia Commons (compressed)",
      license: "CC BY 4.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:20130918Yayoi_Kusama1_(cropped).jpg",
      attribution: "Cabinet Public Relations Office, Japan, 2013",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the resourcefulness/proactive_agency rationale below
    // already documents the 1957 US move and O'Keeffe letter this
    // profile's Moment 1 is built on. The following ADDITIONAL claims were
    // verified via a direct fetch and inspection of src_kusama_wikipedia
    // on 2026-08-29 --
    //   - began the mirrored "Infinity Mirror Room" installations in
    //     1965; a 2017 Hirshhorn Museum retrospective of six of these
    //     rooms drew record attendance and traveled to five more North
    //     American museums;
    //   - represented Japan at the 1993 Venice Biennale; ranked among
    //     Sotheby's top 50 artists by 2023 auction market survey, after
    //     roughly two decades of comparative international obscurity
    //     following her 1973 return to Japan;
    //   - after her June 1963 Green Gallery soft-sculpture show, Claes
    //     Oldenburg exhibited visually similar sewn soft sculptures that
    //     September; the article cites art historian Midori Yamamura's
    //     scholarship concluding Oldenburg was likely influenced by
    //     Kusama's work, and states Kusama "became depressed over the
    //     incident"; a similar pattern is noted with an Andy Warhol
    //     installation shortly after Kusama's own photo-covered exhibit;
    //   - returned to Japan in 1973 to an "unsympathetic" reception; in
    //     1977, by her own choice, took up residence at a Tokyo
    //     psychiatric hospital, continuing to work at a nearby studio "for
    //     the rest of her life, by choice" (the article's own phrasing,
    //     preserved rather than a diagnostic gloss) -- she has said making
    //     art was what allowed her to keep going through this period,
    //     paraphrased rather than directly quoted in the published
    //     editorial text out of respect for the source's gravity.
    // Racism-apology Complexity -- separately and additionally verified
    // (2026-08) beyond src_kusama_wikipedia's own brief mention, via NBC
    // News (see the new src_kusama_nbc_apology source added below): her
    // 2003 memoir and other published writing contained derogatory,
    // racially essentializing descriptions of Black people; ahead of her
    // 2023 SFMOMA retrospective she apologized, telling the San Francisco
    // Chronicle (as quoted by NBC News) that she "deeply regret[ted] using
    // hurtful and offensive language" and that her work's message "has
    // always been one of love, hope, compassion, and respect for all
    // people."
    // KUSAMA DIED 2026-08-14 (confirmed independently via CNN/NPR/
    // Washington Post/ABC News/her official site, checked 2026-08-29) --
    // this roster entry's isLiving/deathYear fields now correctly reflect
    // that (see the roster factual correction note near birthYear above,
    // applied earlier in this integration lineage). The editorial content
    // in src/data/people/editorial.ts and src/core/i18n/editorial.ts is
    // still deliberately written in tense-neutral language -- it states
    // the death as a fact in Life Arc/Legacy without the rest of the
    // profile asserting she is currently alive.
    sources: [
      wiki("kusama", "Yayoi Kusama"),
      {
        id: "src_kusama_nbc_apology",
        kind: "press",
        title: "NBC News — \"Yayoi Kusama apologizes for past derogatory comments about Black people ahead of new show\" (2023)",
        url: "https://www.nbcnews.com/news/asian-america/yayoi-kusama-apologizes-racist-comments-black-people-ahead-new-art-sho-rcna121272",
      },
    ],
    rows: {
      curiosity: [70, 0.55, "s", "N"],
      analytical_rigor: [48, 0.4, "i", "N"],
      intuitive_synthesis: [90, 0.75, "s", "A"],
      systems_abstraction: [55, 0.42, "i", "N"],
      independent_thinking: [95, 0.85, "d", "A"],
      creative_originality: [96, 0.88, "d", "A"],
      experimentation: [85, 0.7, "s", "A"],
      cross_domain_range: [58, 0.45, "i", "N"],
      aesthetic_sensitivity: [94, 0.82, "d", "A"],
      discipline: [90, 0.75, "s", "A"],
      deep_focus: [92, 0.78, "s", "A"],
      detail_orientation: [85, 0.68, "s", "A"],
      perfectionism: [82, 0.65, "s", "D"],
      execution_speed: [72, 0.55, "s", "N"],
      planning_orientation: [45, 0.42, "i", "N"],
      persistence: [92, 0.78, "s", "A"],
      adaptability: [65, 0.5, "i", "N"],
      risk_tolerance: [72, 0.55, "s", "N"],
      ambiguity_tolerance: [78, 0.6, "s", "A"],
      decisiveness: [68, 0.5, "i", "N"],
      social_assertiveness: [45, 0.5, "s", "N"],
      collaboration: [38, 0.5, "s", "N"],
      leadership_drive: [42, 0.45, "i", "N"],
      persuasiveness: [55, 0.42, "i", "N"],
      conflict_tolerance: [55, 0.42, "i", "N"],
      mastery_orientation: [82, 0.65, "s", "A"],
      achievement_drive: [72, 0.55, "i", "N"],
      competitiveness: [45, 0.4, "i", "N"],
      autonomy_need: [92, 0.78, "d", "A"],
      impact_motivation: [70, 0.52, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6, symmetric protocol):
      //   - resourcefulness (75, 0.58, s, A) — moved to the US in 1957 with
      //     very limited money, sewing her own clothes and doing odd work
      //     to survive while creating art in an unfamiliar country before
      //     gaining any recognition — a genuine constraint met by
      //     improvised means, distinct from her already-scored persistence.
      //   - proactive_agency (70, 0.55, s, A) — self-initiated the move
      //     itself, including writing directly to Georgia O'Keeffe for
      //     advice/encouragement beforehand, entirely self-directed.
      // opportunity_sensing/belief_updating: no supporting evidence either
      // direction.
      resourcefulness: [75, 0.58, "s", "A"],
      proactive_agency: [70, 0.55, "s", "A"],
    },
  },
];

export const ROSTER_2: readonly Person[] = seeds.map(build);
