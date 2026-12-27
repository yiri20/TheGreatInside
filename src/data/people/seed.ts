/**
 * SEED DATASET — roster 1 (the original 10 reviewed profiles).
 *
 * Purpose: exercise the engine, not to be the product's content. Combined with
 * roster 2 (src/data/people/roster2.ts, +24 — see that file's header for the
 * 2026-08 inclusion_v1 removal) below into the exported SEED_PEOPLE.
 * Deliberately spread across era, region, field and — most
 * importantly — trait SHAPE, so match distributions can be inspected.
 *
 * SCORING DISCIPLINE
 * - Scores are inferred from documented biographical accounts. They are not
 *   psychological assessments, and `confidence` + `evidenceType` say so per trait.
 * - `impact` is always PERSON x ATTRIBUTE x CONTEXT. Perfectionism is marked
 *   dual-edged for Miyazaki and da Vinci but is not globally "amber".
 * - Living people: only tendencies that published accounts describe directly.
 *   No inference about health, relationships, orientation, or clinical labels.
 * - Metadata (nationality, region, era, occupation) is present for filtering and
 *   for the Unexpected Match selector. It NEVER enters similarity.
 */

import type { Person } from "../../core/types.js";
import { build, bio, wiki, type PersonSeed } from "./builder.js";
import { ROSTER_2 } from "./roster2.js";
import { ROSTER_3 } from "./roster3.js";
import { ROSTER_4 } from "./roster4.js";
import { ROSTER_5 } from "./roster5.js";
import { ROSTER_6 } from "./roster6.js";
import { ROSTER_7 } from "./roster7.js";
import { ROSTER_8 } from "./roster8.js";
import { ROSTER_9 } from "./roster9.js";
import { ROSTER_10 } from "./roster10.js";
import { ROSTER_11 } from "./roster11.js";
import { ROSTER_12 } from "./roster12.js";
import { ROSTER_14 } from "./roster14.js";
import { ROSTER_15 } from "./roster15.js";
import { ROSTER_16 } from "./roster16.js";
import { ROSTER_24 } from "./roster24.js";
import { ROSTER_25 } from "./roster25.js";
import { ROSTER_26 } from "./roster26.js";
import { ROSTER_27 } from "./roster27.js";
import { ROSTER_28 } from "./roster28.js";
import { ROSTER_29 } from "./roster29.js";
import { ROSTER_30 } from "./roster30.js";
import { ROSTER_31 } from "./roster31.js";
import { ROSTER_32 } from "./roster32.js";
import { ROSTER_33 } from "./roster33.js";
import { ROSTER_34 } from "./roster34.js";
import { ROSTER_35 } from "./roster35.js";
import { ROSTER_36 } from "./roster36.js";
import { ROSTER_37 } from "./roster37.js";
import { ROSTER_38 } from "./roster38.js";
import { ROSTER_39 } from "./roster39.js";
import { ROSTER_40 } from "./roster40.js";
import { ROSTER_41 } from "./roster41.js";
import { ROSTER_42 } from "./roster42.js";
import { ROSTER_43 } from "./roster43.js";
import { ROSTER_44 } from "./roster44.js";
import { ROSTER_45 } from "./roster45.js";
import { ROSTER_46 } from "./roster46.js";
import { ROSTER_47 } from "./roster47.js";
import { ROSTER_48 } from "./roster48.js";
import { ROSTER_49 } from "./roster49.js";
import { ROSTER_50 } from "./roster50.js";
import { ROSTER_51 } from "./roster51.js";
import { ROSTER_52 } from "./roster52.js";
import { ROSTER_53 } from "./roster53.js";
import { ROSTER_54 } from "./roster54.js";
import { ROSTER_55 } from "./roster55.js";
import { ROSTER_56 } from "./roster56.js";
import { ROSTER_57 } from "./roster57.js";
import { ROSTER_58 } from "./roster58.js";
import { ROSTER_59 } from "./roster59.js";
import { ROSTER_60 } from "./roster60.js";
import { ROSTER_61 } from "./roster61.js";
import { ROSTER_62 } from "./roster62.js";
import { ROSTER_63 } from "./roster63.js";
import { ROSTER_64 } from "./roster64.js";
import { ROSTER_65 } from "./roster65.js";
import { ROSTER_66 } from "./roster66.js";
import { ROSTER_67 } from "./roster67.js";
import { ROSTER_68 } from "./roster68.js";
import { ROSTER_69 } from "./roster69.js";
import { ROSTER_70 } from "./roster70.js";
import { ROSTER_71 } from "./roster71.js";
import { ROSTER_72 } from "./roster72.js";
import { ROSTER_73 } from "./roster73.js";
import { ROSTER_74 } from "./roster74.js";
import { PERSON_EDITORIAL } from "./editorial.js";

const seeds: PersonSeed[] = [
  {
    id: "p_leonardo_da_vinci",
    slug: "leonardo-da-vinci",
    canonicalName: "Leonardo da Vinci",
    aliases: ["Leonardo di ser Piero da Vinci"],
    birthYear: 1452,
    deathYear: 1519,
    isLiving: false,
    era: "early_modern",
    nationalityCodes: ["IT"],
    regionCode: "southern_europe",
    // No historicalPolityKey: he worked across the Republic of Florence, the
    // Duchy of Milan and finally the Kingdom of France, with no single
    // "primary" polity that isn't a contested oversimplification — left unset
    // rather than forced, same discipline as an unscored trait attribute.
    occupationIds: ["painter", "engineer", "anatomist"],
    fieldIds: ["art", "engineering", "natural_science"],
    impactDomains: ["artistic", "engineering", "scientific", "innovation"],
    tagIds: ["polymath", "self_taught", "renaissance"],
    archetypeIds: ["cross_disciplinary_generalist", "creative_creator"],
    // Verified 2026-08 via a direct Wikidata fetch (see CLAUDE.md "External
    // identity & media metadata"), not guessed from training data.
    externalIdentity: {
      wikidataId: "Q762",
      wikipediaUrls: {
        "en-US": "https://en.wikipedia.org/wiki/Leonardo_da_Vinci",
        "ko-KR": "https://ko.wikipedia.org/wiki/레오나르도_다_빈치",
      },
    },
    // Verified 2026-08 via a direct fetch of the Commons file page, license
    // and attribution reproduced as given, not paraphrased or translated.
    portrait: {
      url: "/portraits/leonardo-da-vinci-self-portrait.jpg",
      width: 420,
      height: 659,
      source: "Wikimedia Commons",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Leonardo_self.jpg",
      attribution: "Leonardo da Vinci — Biblioteca Reale di Torino",
    },
    sources: [
      wiki("davinci", "Leonardo da Vinci"),
      { id: "src_davinci_ng_sfumato", kind: "institution", title: "National Gallery, London — Sfumato (glossary)", url: "https://www.nationalgallery.org.uk/paintings/glossary/sfumato" }, bio("davinci", "Walter Isaacson, Leonardo da Vinci (2017)"),
      { id: "src_davinci_rct_water", kind: "institution", title: "Royal Collection Trust — Studies of water and a seated old man", url: "https://www.rct.uk/collection/exhibitions/leonardo-da-vinci-a-life-in-drawing/the-queens-gallery-palace-of/recto-studies-of-water-and-a-seated-old-man-verso-architectural-studies" },
      { id: "src_davinci_notebooks_richter", kind: "archive", title: "The Notebooks of Leonardo da Vinci, §389 (trans. J. P. Richter, Project Gutenberg)", url: "https://www.gutenberg.org/cache/epub/5000/pg5000-images.html" },
      { id: "src_davinci_mona_lisa_wikipedia", kind: "wikipedia", title: "Mona Lisa", url: "https://en.wikipedia.org/wiki/Mona_Lisa" },
    ],
    doNotCopyKeys: ["dontcopy.davinci.unfinished_work"],
    rows: {
      curiosity: [97, 0.92, "d", "A"],
      analytical_rigor: [82, 0.7, "s", "N"],
      intuitive_synthesis: [88, 0.7, "s", "N"],
      systems_abstraction: [86, 0.72, "s", "A"],
      independent_thinking: [91, 0.82, "s", "A"],
      creative_originality: [96, 0.89, "d", "A"],
      experimentation: [92, 0.85, "d", "A"],
      cross_domain_range: [98, 0.94, "d", "A"],
      aesthetic_sensitivity: [95, 0.9, "d", "A"],
      discipline: [58, 0.55, "i", "D"],
      deep_focus: [78, 0.65, "s", "N"],
      detail_orientation: [90, 0.85, "d", "A"],
      perfectionism: [88, 0.78, "s", "D"],
      execution_speed: [32, 0.8, "d", "D"],
      planning_orientation: [45, 0.5, "i", "N"],
      persistence: [62, 0.55, "i", "D"],
      adaptability: [78, 0.6, "s", "N"],
      risk_tolerance: [55, 0.5, "i", "N"],
      ambiguity_tolerance: [88, 0.7, "s", "A"],
      decisiveness: [40, 0.6, "s", "D"],
      social_assertiveness: [55, 0.5, "i", "N"],
      collaboration: [58, 0.5, "i", "N"],
      leadership_drive: [45, 0.5, "i", "N"],
      persuasiveness: [62, 0.5, "i", "N"],
      conflict_tolerance: [45, 0.45, "i", "N"],
      mastery_orientation: [92, 0.85, "d", "A"],
      achievement_drive: [65, 0.5, "i", "N"],
      competitiveness: [55, 0.45, "i", "N"],
      autonomy_need: [85, 0.7, "s", "A"],
      impact_motivation: [70, 0.5, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6). Three DISTINCT episodes used,
      // tracked for the episode-reuse audit — none shared across traits:
      //   - opportunity_sensing (78, 0.6, s): his 1482 letter to Ludovico
      //     Sforza (survives) leads with engineering/military capabilities,
      //     not painting — a documented, correct read of what that specific
      //     patron/political moment needed, distinct from cross_domain_range
      //     (already scored 98) which is about his own work spanning
      //     domains, not reading an external situation.
      //   - proactive_agency (75, 0.62, s): self-directed human dissection
      //     for anatomical study, unprompted by any patron or institution
      //     and at real personal/legal risk — a different episode from the
      //     Sforza letter.
      //   - belief_updating (65, 0.5, i): repeated re-dissection and
      //     revision of his own earlier anatomical studies (e.g. heart
      //     function) as observation accumulated (Isaacson) — inference
      //     from a pattern of practice, not an explicit textual statement,
      //     hence lower confidence.
      // resourcefulness left unscored: the evidence is genuinely mixed, not
      // merely thin — many projects were abandoned or left unfinished when
      // circumstances weren't ideal (already reflected in his low
      // execution_speed and the unfinished-work doNotCopy caution), which
      // cuts against, not for, a confident resourcefulness score either way.
      opportunity_sensing: [78, 0.6, "s", "A"],
      proactive_agency: [75, 0.62, "s", "N"],
      belief_updating: [65, 0.5, "i", "A"],
    },
  },
  {
    id: "p_marie_curie",
    slug: "marie-curie",
    canonicalName: "Marie Curie",
    aliases: ["Maria Skłodowska-Curie", "마리 퀴리"],
    birthYear: 1867,
    deathYear: 1934,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["PL", "FR"],
    regionCode: "western_europe",
    // Born 1867 in Warsaw, then under Russian imperial partition — modern
    // "PL" (Poland) did not exist as a state until 1918. See CLAUDE.md
    // "External identity & media metadata".
    historicalPolityKey: "polity.congress_poland",
    occupationIds: ["physicist", "chemist"],
    fieldIds: ["natural_science"],
    impactDomains: ["scientific", "medical", "educational"],
    tagIds: ["nobel_laureate", "specialist", "late_recognition"],
    archetypeIds: ["scientific_explorer", "scholarly_specialist"],
    externalIdentity: {
      wikidataId: "Q7186",
      wikipediaUrls: {
        "en-US": "https://en.wikipedia.org/wiki/Marie_Curie",
        "ko-KR": "https://ko.wikipedia.org/wiki/마리_퀴리",
      },
    },
    // ROSTER-1000 portrait pilot (2026-08): verified live against the
    // actual Commons file page (license reason, author, dimensions) before
    // being added — same discipline as da Vinci's portrait above.
    // Portrait Reliability Localization Batch 2 (2026-08): high
    // Similar-People in-degree (18), 1.7% #1-match. Already a modest
    // source, so NOT resized -- re-hosted locally at
    // public/portraits/marie-curie-portrait-1900.jpg via a mozjpeg
    // quality-85 re-encode only (no crop/upscale/AI processing):
    // 609x894/313KB -> 609x894/67KB (78.7% smaller). licenseUrl still
    // points to the live Commons file page.
    portrait: {
      url: "/portraits/marie-curie-portrait-1900.jpg",
      width: 609,
      height: 894,
      source: "Wikimedia Commons (compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Marie_Curie,_portrait,_1900.jpg",
      attribution: "Collection Guy et Marie José Pallardy",
    },
    sources: [
      wiki("curie", "Marie Curie"), bio("curie", "Susan Quinn, Marie Curie: A Life (1995)"),
      { id: "src_curie_aip_discover", kind: "institution", title: "American Institute of Physics — Marie Curie and the Science of Radioactivity", url: "https://history.aip.org/exhibits/curie/discover.htm" },
      { id: "src_curie_1898_paper", kind: "archive", title: "Marie Curie, \"Rays emitted by compounds of uranium and of thorium\" (1898, translated)", url: "https://web.lemoyne.edu/giunta/EA/CURIEann.HTML" },
      { id: "src_curie_aip_war", kind: "institution", title: "American Institute of Physics — Marie Curie: War Duty (1914–1919)", url: "https://history.aip.org/exhibits/curie/war1.htm" },
      { id: "src_curie_aip_governess", kind: "institution", title: "American Institute of Physics — Marie Curie: Polish Girlhood", url: "https://history.aip.org/exhibits/curie/polgirl2.htm" },
      { id: "src_curie_aip_radioactivity", kind: "institution", title: "American Institute of Physics — Marie Curie: Research Breakthroughs", url: "https://history.aip.org/exhibits/curie/resbr1.htm" },
      { id: "src_curie_aip_1906", kind: "institution", title: "American Institute of Physics — Marie Curie: Tragedy and Adjustment", url: "https://history.aip.org/exhibits/curie/trag1.htm" },
      { id: "src_curie_aip_radium", kind: "institution", title: "American Institute of Physics — Marie Curie: The Discovery of Polonium and Radium", url: "https://history.aip.org/exhibits/curie/resbr2.htm" },
      { id: "src_curie_wikipedia", kind: "wikipedia", title: "Marie Curie", url: "https://en.wikipedia.org/wiki/Marie_Curie" },
      { id: "src_curie_nobel_discovery", kind: "archive", title: "The Nobel Prize — Marie and Pierre Curie and the Discovery of Polonium and Radium", url: "https://www.nobelprize.org/prizes/themes/marie-and-pierre-curie-and-the-discovery-of-polonium-and-radium/" },
      { id: "src_curie_nobel_1911", kind: "archive", title: "The Nobel Prize — Marie Curie, Nobel Lecture (1911)", url: "https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/lecture/" },
      { id: "src_curie_aip_student", kind: "institution", title: "American Institute of Physics — Marie Curie: A Student in Paris", url: "https://history.aip.org/exhibits/curie/stud1.htm" },
    ],
    rows: {
      curiosity: [92, 0.85, "d", "A"],
      analytical_rigor: [94, 0.9, "d", "A"],
      intuitive_synthesis: [60, 0.5, "i", "N"],
      systems_abstraction: [82, 0.7, "s", "A"],
      independent_thinking: [88, 0.82, "d", "A"],
      creative_originality: [78, 0.65, "s", "N"],
      experimentation: [90, 0.9, "d", "A"],
      cross_domain_range: [55, 0.6, "s", "N"],
      aesthetic_sensitivity: [40, 0.4, "i", "N"],
      discipline: [96, 0.92, "d", "A"],
      deep_focus: [95, 0.9, "d", "A"],
      detail_orientation: [92, 0.88, "d", "A"],
      perfectionism: [84, 0.7, "s", "D"],
      execution_speed: [60, 0.55, "i", "N"],
      planning_orientation: [78, 0.65, "s", "A"],
      persistence: [97, 0.94, "d", "A"],
      adaptability: [62, 0.5, "i", "N"],
      risk_tolerance: [70, 0.7, "s", "D"],
      ambiguity_tolerance: [78, 0.65, "s", "A"],
      decisiveness: [72, 0.5, "i", "N"],
      social_assertiveness: [42, 0.65, "s", "N"],
      collaboration: [68, 0.7, "s", "N"],
      leadership_drive: [55, 0.5, "i", "N"],
      persuasiveness: [50, 0.45, "i", "N"],
      conflict_tolerance: [62, 0.6, "s", "N"],
      mastery_orientation: [95, 0.9, "d", "A"],
      achievement_drive: [82, 0.7, "s", "N"],
      competitiveness: [48, 0.45, "i", "N"],
      autonomy_need: [82, 0.7, "s", "A"],
      impact_motivation: [80, 0.7, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6). Two distinct episodes:
      //   - resourcefulness (90, 0.8, d): processing tons of pitchblende
      //     ore in a leaky, minimally-heated/-ventilated shed with
      //     improvised equipment over several years to isolate radium and
      //     polonium — extensively documented, direct, not merely
      //     large-scale (she began with almost nothing, distinct from a
      //     well-funded operation).
      //   - proactive_agency (80, 0.68, s): pursued higher education via
      //     Warsaw's clandestine "Flying University" and then Paris, against
      //     restrictions on women's formal education — self-initiated, not
      //     assigned. A different episode from the shed lab.
      // opportunity_sensing left unscored: her path from Becquerel's
      // discovery to sustained radioactivity research is a documented
      // extension of an existing lead, not evidence of noticing a shift
      // others hadn't. belief_updating left unscored: no specific documented
      // instance of revising an articulated position under evidence, as
      // distinct from her already-scored analytical_rigor.
      resourcefulness: [90, 0.8, "d", "A"],
      proactive_agency: [80, 0.68, "s", "A"],
    },
  },
  {
    id: "p_richard_feynman",
    slug: "richard-feynman",
    canonicalName: "Richard Feynman",
    birthYear: 1918,
    deathYear: 1988,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["physicist", "teacher"],
    fieldIds: ["natural_science", "education"],
    impactDomains: ["scientific", "educational"],
    tagIds: ["nobel_laureate", "generalist", "communicator"],
    archetypeIds: ["scientific_explorer", "cross_disciplinary_generalist"],
    externalIdentity: { wikidataId: "Q39246" },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the proactive_agency rationale below already documents the
    // Rogers Commission O-ring demonstration this profile's Turning Point
    // is built on. The following ADDITIONAL editorial-content claims were
    // verified via a direct fetch and inspection of src_feynman_wikipedia
    // on 2026-08-29, not assumed from the URL's mere presence in this
    // array --
    //   - shared the 1965 Nobel Prize in Physics with Julian Schwinger and
    //     Sin-Itiro Tomonaga for quantum electrodynamics work, including
    //     Feynman diagrams and the path-integral formulation;
    //   - delivered the 1961-1964 Caltech undergraduate lectures published
    //     as The Feynman Lectures on Physics;
    //   - at Los Alamos, spent off-hours testing colleagues' combination
    //     locks and leaving prank notes, later recounted in his memoir
    //     Surely You're Joking, Mr. Feynman!;
    //   - while a visiting professor in Brazil (1949-1952), learned the
    //     frigideira and became an amateur bongo/conga player, later
    //     sitting in with pit orchestras for musicals;
    //   - the same article/memoir also documents him "holding meetings in
    //     strip clubs," "hiring a student as a nude life model," and
    //     "pretending to be an undergraduate to deceive younger women" --
    //     his own self-reported conduct, used for this profile's
    //     Complexity item as plain documented fact, not inferred, not
    //     diagnosed, and not extended beyond what the article states.
    // Legacy integrity remediation batch 4 (2026-09-13, docs/checkpoints/
    // legacy-integrity-batch4-three-person-remediation.md): audited from
    // scratch against Gleick's independent biography, Feynman's own 1974
    // Cargo Cult Science address and 1965 Nobel-remarks, Nautilus's
    // independent account of the Rogers Commission investigation, and
    // Stephen Wolfram's direct-witness account of the Gell-Mann
    // relationship. 11 of 31 original rows retained (rescored from
    // evidence, not reused); 20 removed for lacking individually-
    // attributable support -- see the checkpoint for the full ledger and
    // per-row disposition. Mirrors data-pipeline/candidates/richard-
    // feynman.json exactly.
    sources: [
      wiki("feynman", "Richard Feynman"),
      bio("feynman", "James Gleick, Genius (1992)"),
      { id: "src_feynman_cargo_cult", kind: "archive", title: "Richard Feynman, \"Cargo Cult Science\" (1974 Caltech commencement address)" },
      { id: "src_feynman_nautilus", kind: "press", title: "Nautilus, \"How Richard Feynman Found the Root of the Challenger Disaster\"" },
      { id: "src_feynman_wolfram_gellmann", kind: "press", title: "Stephen Wolfram, \"Remembering Murray Gell-Mann\" (2019)" },
      { id: "src_feynman_caltech_nobel", kind: "institution", title: "Caltech's own archived record of Feynman's remarks on the 1965 Nobel Prize" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: a
    // Manhattan-Project-era Los Alamos National Laboratory archive photo,
    // photographer unknown. Public domain in the US as a federal
    // government work (17 U.S.C. §105).
    portrait: {
      url: "/portraits/richard-feynman-los-alamos.jpg",
      width: 265,
      height: 284,
      source: "Wikimedia Commons",
      license: "Public Domain (US federal government work, Los Alamos National Laboratory)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Feynman_at_Los_Alamos.jpg",
      attribution: "Los Alamos National Laboratory archive, photographer unknown",
    },
    directoryVisible: true,
    rows: {
      // Los Alamos safecracking (self-taught, systematic against upgraded
      // security; Surely You're Joking / Open Culture's independent account).
      curiosity: [68, 0.52, "s", "A"],
      mastery_orientation: [75, 0.55, "s", "A"],
      // Cargo Cult Science (1974): "you must not fool yourself" + the Rogers
      // Commission's real management-vs-engineer risk-estimate gap (Nautilus).
      analytical_rigor: [85, 0.62, "s", "A"],
      // Rogers Commission: bypassed official process to interview engineers
      // directly (Nautilus); held his own terminology against Gell-Mann's
      // (Wolfram).
      independent_thinking: [85, 0.62, "s", "A"],
      // Sustained independent Rogers Commission investigation through to his
      // own published minority appendix (Nautilus).
      persistence: [80, 0.58, "s", "A"],
      // Insisted on his own investigative methods (Nautilus); explicit stated
      // value-ordering on the Nobel Prize (Caltech's own archived record).
      decisiveness: [78, 0.55, "s", "A"],
      // Institutional friction from going around the Commission's process
      // (Nautilus); decades of naming/credit friction with Gell-Mann,
      // corroborated by Gell-Mann's own later obituary of Feynman (Wolfram).
      conflict_tolerance: [72, 0.55, "s", "D"],
      // Real 1957 V-A theory collaboration with Gell-Mann alongside sustained
      // personal friction; Gell-Mann kept an office two doors away for 33
      // years regardless (Wolfram).
      collaboration: [55, 0.52, "s", "D"],
      // Decades of naming/credit one-upmanship with Gell-Mann (Wolfram).
      competitiveness: [62, 0.5, "s", "D"],
      // Called the Nobel Prize "a pain in the neck" (Caltech's own archived
      // record); ran the Rogers Commission investigation on his own terms
      // (Nautilus).
      autonomy_need: [82, 0.58, "s", "A"],
      // taxonomy_v1.1: unprompted, went beyond his assigned Rogers Commission
      // role to interview engineers directly and conduct his own live
      // ice-water O-ring demonstration (Nautilus; his own quoted words).
      proactive_agency: [78, 0.58, "s", "A"],
    },
  },
  {
    id: "p_ada_lovelace",
    slug: "ada-lovelace",
    canonicalName: "Ada Lovelace",
    birthYear: 1815,
    deathYear: 1852,
    isLiving: false,
    era: "19th_century",
    nationalityCodes: ["GB"],
    regionCode: "western_europe",
    occupationIds: ["mathematician", "writer"],
    fieldIds: ["mathematics", "computing"],
    impactDomains: ["scientific", "technological", "innovation"],
    tagIds: ["early_computing", "generalist", "self_taught"],
    archetypeIds: ["technical_innovator", "cross_disciplinary_generalist"],
    sources: [
      wiki("lovelace", "Ada Lovelace"), bio("lovelace", "Betty Alexandra Toole, Ada, the Enchantress of Numbers (1992)"),
      { id: "src_lovelace_letter_1843", kind: "archive", title: "Letter from Ada Lovelace to Charles Babbage, 10 July 1843 (TAPAS)", url: "https://tapas.neu.edu/node/3356" },
      { id: "src_lovelace_note_g_wikipedia", kind: "wikipedia", title: "Note G", url: "https://en.wikipedia.org/wiki/Note_G" },
      { id: "src_babbage_passages", kind: "archive", title: "Charles Babbage, Passages from the Life of a Philosopher (1864, Project Gutenberg)", url: "https://www.gutenberg.org/cache/epub/57532/pg57532-images.html" },
      { id: "src_lovelace_notes_text", kind: "archive", title: "Sketch of the Analytical Engine, with Notes by the Translator (1843)", url: "https://www.fourmilab.ch/babbage/sketch.html" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: Alfred
    // Edward Chalon's 1840 watercolor, held by the Science Museum, London
    // (accession 1995-0796). Public domain — faithful photographic
    // reproduction of a 2D public-domain work of art, published before 1931.
    // Portrait Reliability Localization Batch 2 (2026-08): high
    // Similar-People in-degree (21), 1.1% #1-match. Already a modest
    // source, so NOT resized -- re-hosted locally at
    // public/portraits/ada-lovelace-chalon-1840.jpg via a mozjpeg
    // quality-85 re-encode only (no crop/upscale/AI processing):
    // 1118x1118/586KB -> 1118x1118/280KB (52.2% smaller). licenseUrl
    // still points to the live Commons file page.
    portrait: {
      url: "/portraits/ada-lovelace-chalon-1840.jpg",
      width: 1118,
      height: 1118,
      source: "Wikimedia Commons (compressed)",
      license: "Public Domain (published before 1931; artist died 1860)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Ada_Lovelace_Chalon_portrait.jpg",
      attribution: "Alfred Edward Chalon, 1840 — Science Museum, London",
    },
    rows: {
      curiosity: [92, 0.8, "s", "A"],
      analytical_rigor: [90, 0.85, "d", "A"],
      intuitive_synthesis: [82, 0.7, "s", "N"],
      systems_abstraction: [94, 0.88, "d", "A"],
      independent_thinking: [88, 0.78, "s", "A"],
      creative_originality: [90, 0.82, "s", "A"],
      experimentation: [72, 0.55, "i", "N"],
      cross_domain_range: [88, 0.82, "d", "A"],
      aesthetic_sensitivity: [70, 0.6, "s", "N"],
      discipline: [78, 0.65, "s", "N"],
      deep_focus: [85, 0.72, "s", "A"],
      detail_orientation: [82, 0.72, "s", "A"],
      perfectionism: [72, 0.55, "i", "N"],
      execution_speed: [55, 0.5, "i", "N"],
      planning_orientation: [68, 0.5, "i", "N"],
      persistence: [80, 0.68, "s", "A"],
      adaptability: [65, 0.5, "i", "N"],
      risk_tolerance: [60, 0.5, "i", "N"],
      ambiguity_tolerance: [82, 0.68, "s", "A"],
      decisiveness: [62, 0.45, "i", "N"],
      social_assertiveness: [62, 0.5, "i", "N"],
      collaboration: [70, 0.65, "s", "N"],
      leadership_drive: [45, 0.45, "i", "N"],
      persuasiveness: [68, 0.55, "i", "N"],
      conflict_tolerance: [55, 0.45, "i", "N"],
      mastery_orientation: [85, 0.72, "s", "A"],
      achievement_drive: [75, 0.55, "i", "N"],
      competitiveness: [50, 0.45, "i", "N"],
      autonomy_need: [80, 0.65, "s", "N"],
      impact_motivation: [78, 0.55, "i", "N"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): opportunity_sensing (80, 0.65,
      // strong_inference) — her own surviving Notes on the Analytical Engine
      // articulate a broader significance of the machine (general symbol
      // manipulation, e.g. music composition) that Babbage himself hadn't
      // emphasized — a documented instance of perceiving a pattern/
      // implication in an existing object that its own creator had not.
      // proactive_agency deliberately left unscored despite the same Notes
      // also going well beyond her assigned translation task: on reflection
      // that is a weaker, "expanded an already-assigned task's scope" case,
      // not the same standard as an unassigned, self-initiated act (the bar
      // applied elsewhere in this migration) — kept out rather than
      // double-counting one episode under a second construct.
      // resourcefulness/belief_updating: no supporting evidence.
      opportunity_sensing: [80, 0.65, "s", "A"],
    },
  },
  {
    id: "p_steve_jobs",
    slug: "steve-jobs",
    canonicalName: "Steve Jobs",
    birthYear: 1955,
    deathYear: 2011,
    isLiving: false,
    era: "contemporary",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["entrepreneur", "executive", "product_designer"],
    fieldIds: ["technology", "business", "design"],
    impactDomains: ["entrepreneurial", "technological", "industrial", "cultural"],
    tagIds: ["founder", "perfectionist", "product_leader"],
    archetypeIds: ["entrepreneurial_builder", "organizational_leader"],
    externalIdentity: { wikidataId: "Q19837" },
    // No-Portrait Fill Batch 1 (2026-08): resized/recompressed derivative of
    // the Matthew Yohe headshot (2010 WWDC), the tightest well-composed crop
    // in the Yohe series -- verified live against the Commons file page.
    portrait: {
      url: "/portraits/steve-jobs-yohe-2010.jpg",
      width: 1001,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "CC BY-SA 3.0 / GFDL 1.2+",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Steve_Jobs_Headshot_2010-CROP2.jpg",
      attribution: "Photograph by Matthew Yohe, 2010, CC BY-SA 3.0",
    },
    // Remaining-19 Editorial Completion Batch 2 (2026-08): the opportunity_
    // sensing/proactive_agency/belief_updating rationale below already
    // documents the Xerox PARC visit, the NeXT/Apple return, and the App
    // Store reversal this profile's Moment/Turning Point/Achievement are
    // built on. The following ADDITIONAL claims were verified via a direct
    // fetch and inspection of src_jobs_wikipedia on 2026-08-30, not assumed
    // from the URL's mere presence in this array --
    //   - co-founded Apple with Steve Wozniak (and Ronald Wayne) on April 1,
    //     1976; the Apple II (1977) was among the first mass-produced
    //     microcomputers; the 1984 Macintosh was the first mass-produced
    //     computer with a graphical user interface, and launched the
    //     desktop-publishing industry alongside the Apple LaserWriter;
    //   - forced out of the Macintosh group in September 1985 after a
    //     boardroom power struggle with CEO John Sculley over open vs.
    //     closed architecture; resigned, and five senior Apple employees
    //     left with him to found NeXT; NeXT sold only about 50,000
    //     machines by 1993 and pivoted to software;
    //   - bought Lucasfilm's Graphics Group in 1986 for $10 million,
    //     renamed it Pixar; as majority shareholder/chairman backed Toy
    //     Story (1995), the first feature-length computer-animated film;
    //     Disney's 2006 acquisition of Pixar for $7.4 billion made him
    //     Disney's largest individual shareholder;
    //   - launched the iPhone on June 29, 2007;
    //   - diagnosed with a pancreatic neuroendocrine tumor in 2003; died of
    //     tumor-related respiratory arrest on October 5, 2011, age 56;
    //   - regarding a 1975 Atari deal, per Wozniak's own account cited in
    //     the article: Jobs told him Atari had paid a $750 bonus for a
    //     Breakout circuit-design job (Wozniak had done the actual
    //     engineering) when the real payment was $5,000, and split only
    //     the smaller figure with him; Wozniak did not learn the real
    //     amount for years;
    //   - denied paternity of his daughter Lisa (born May 17, 1978) until a
    //     court-ordered DNA test found a 94.1% probability he was the
    //     father; initially paid $385/month in child support, raised to
    //     $500/month only after Apple's IPO made him wealthy; he later
    //     named the Apple Lisa computer for her, telling Walter Isaacson
    //     directly "obviously, it was named for my daughter" (per the
    //     article, citing the Isaacson biography);
    //   - the article, again citing Isaacson, describes Jobs's post-1997
    //     management style: "summary executions" of underperforming
    //     employees/projects were rare in practice but frequent enough that
    //     staff reported anxiety about encountering him in an elevator.
    // Legacy integrity remediation batch 4 (2026-09-13, docs/checkpoints/
    // legacy-integrity-batch4-three-person-remediation.md): audited from
    // scratch against Isaacson's biography (including named colleagues Bud
    // Tribble/Andy Hertzfeld/Steve Wozniak's own direct testimony), Jobs's
    // own 2005 Stanford address, and his own 1995 "Lost Interview". 16 of
    // 33 original rows retained (rescored from evidence, not reused); 17
    // removed for lacking individually-attributable support -- see the
    // checkpoint for the full ledger and per-row disposition. Mirrors
    // data-pipeline/candidates/steve-jobs.json exactly.
    sources: [
      wiki("jobs", "Steve Jobs"),
      bio("jobs", "Walter Isaacson, Steve Jobs (2011)"),
      { id: "src_jobs_stanford_2005", kind: "institution", title: "Steve Jobs, Stanford University 2005 commencement address (\"Stay Hungry, Stay Foolish\")" },
      { id: "src_jobs_lost_interview", kind: "press", title: "Steve Jobs: The Lost Interview (1995, Robert X. Cringely / PBS \"Triumph of the Nerds\" outtake)" },
    ],
    doNotCopyKeys: ["dontcopy.jobs.demandingness"],
    directoryVisible: true,
    rows: {
      // Reality distortion field, independently named/described by Bud
      // Tribble and Andy Hertzfeld (Isaacson); "I don't really care about
      // being right, I just care about success" (The Lost Interview, 1995).
      independent_thinking: [82, 0.6, "s", "A"],
      // Isaacson: extreme attention to minute product detail, sustained
      // across decades.
      detail_orientation: [85, 0.6, "s", "D"],
      // Isaacson: exacting standard maintained partly by "berating and
      // belittling" employees; concrete instance persuading Corning's
      // Wendell Weeks to produce the iPhone glass against his own stated
      // limits.
      perfectionism: [88, 0.62, "s", "D"],
      // Personally backed Pixar through ~a decade of uncertain years to Toy
      // Story (1995); founded NeXT immediately after the 1985 ouster.
      persistence: [85, 0.6, "s", "A"],
      // His own words on the 1985 ouster: "the lightness of being a
      // beginner again, less sure about everything" (2005 Stanford address).
      adaptability: [75, 0.55, "s", "A"],
      // Sustained personal capital/reputation risk backing Pixar for years
      // before any payoff.
      risk_tolerance: [82, 0.58, "s", "D"],
      // Persuaded Corning's Wendell Weeks against the company's own stated
      // limits (Isaacson); blunt on-record Microsoft assessment ("no taste
      // ... third-rate ... no spirit", The Lost Interview, 1995).
      decisiveness: [88, 0.62, "s", "D"],
      // Real Apple co-founding partnership with Wozniak, marked by a
      // documented breach of trust: per Wozniak's own account (Isaacson),
      // misrepresented a 1975 Atari payout ($5,000 real vs. $750 told),
      // splitting only the smaller figure for years.
      collaboration: [45, 0.58, "s", "D"],
      // Isaacson: instilled an "abiding passion" and belief in the
      // impossible, reflected in employees' own "90 hours a week and loving
      // it" T-shirts, sustained via the reality-distortion-field pattern.
      leadership_drive: [90, 0.62, "s", "D"],
      // Concrete, named, dated: persuaded Corning CEO Wendell Weeks to
      // manufacture what became Gorilla Glass against his own stated view
      // it could not be done at scale (Isaacson).
      persuasiveness: [92, 0.65, "s", "A"],
      // Isaacson: sustained, documented pattern of "berating and belittling"
      // employees to extract higher output.
      conflict_tolerance: [85, 0.6, "s", "D"],
      // Blunt, dated, on-record: "The only problem with Microsoft is that
      // they have no taste... no spirit to them" (The Lost Interview, 1995).
      competitiveness: [80, 0.58, "s", "D"],
      // Founded NeXT rather than working under another company after 1985;
      // his own "beginner again" framing of reclaimed independence (2005
      // Stanford address).
      autonomy_need: [85, 0.6, "s", "A"],
      // taxonomy_v1.1: recognized the GUI/mouse's transformative potential
      // at the 1979 Xerox PARC visit when Xerox itself hadn't productized it
      // (pre-existing finding, re-verified).
      opportunity_sensing: [85, 0.65, "s", "A"],
      // 1996-97: after the NeXT acquisition brought him back only as an
      // adviser, deliberately maneuvered -- persuading the board,
      // contributing to Gil Amelio's ouster -- into the CEO role himself
      // rather than waiting to be reinstated (pre-existing finding,
      // re-verified).
      proactive_agency: [82, 0.62, "s", "D"],
      // Explicitly reversed his own stated opposition to third-party apps,
      // launching the App Store in 2008 -- a clean documented reversal of an
      // articulated position under evidence (pre-existing finding,
      // re-verified).
      belief_updating: [78, 0.62, "s", "A"],
    },
  },
  {
    id: "p_hayao_miyazaki",
    slug: "hayao-miyazaki",
    canonicalName: "Hayao Miyazaki",
    birthYear: 1941,
    isLiving: true,
    era: "contemporary",
    nationalityCodes: ["JP"],
    regionCode: "east_asia",
    occupationIds: ["animator", "film_director"],
    fieldIds: ["film", "art"],
    impactDomains: ["artistic", "cultural"],
    tagIds: ["perfectionist", "independent", "craft_focused"],
    archetypeIds: ["creative_creator", "independent_creator"],
    // Legacy integrity remediation batch 3 (2026-09-13,
    // docs/checkpoints/legacy-integrity-batch3-three-person-remediation.md):
    // ranked #3 among 31 legacy profiles with risk score 11 (first
    // alphabetically among a four-way tie with richard-feynman,
    // simone-biles, steve-jobs) -- 2 sources, 29 high-confidence rows
    // resting on an unsupported base set, 11 "documented"-tier claims
    // among them, no Wikidata QID. The first LIVING subject in this
    // remediation lane -- no death/health-crisis material applies.
    // Re-researched from scratch; a real candidate record now exists at
    // data-pipeline/candidates/hayao-miyazaki.json, the authoritative
    // source of truth this seed entry mirrors exactly. All 31 original
    // rows (30 base + 1 taxonomy_v1.1) audited against a fresh ledger
    // (his own Starting Point, the decade-long NHK documentary "10 Years
    // with Hayao Miyazaki", Margaret Talbot's New Yorker profile, and
    // multiply-corroborated coverage of the Goro Miyazaki/Tales from
    // Earthsea conflict). 12 retained and rescored, 19 removed for lack
    // of individually-attributable support this cycle. creative_
    // originality/aesthetic_sensitivity/intuitive_synthesis/independent_
    // thinking were all very high in the original profile reflecting his
    // acclaimed filmography, but no distinct behavioral incident from
    // this cycle's research supports them separately from the films' own
    // reception -- removed rather than re-justified from acclaim/output
    // alone. The Goro/Earthsea material is a real professional-and-
    // personal conflict with concrete actions, not a health/tragedy/
    // diagnosis matter, so it is used, but only for the specific actions
    // and quotes, never as a judgment on the parenting relationship
    // itself.
    externalIdentity: { wikidataId: "Q55400" },
    directoryVisible: true,
    // Verified 2026-08 via a direct fetch of the Commons file page. Lifetime
    // photograph, 2009.
    portrait: {
      url: "/portraits/hayao-miyazaki-2009.jpg",
      width: 342,
      height: 519,
      source: "Wikimedia Commons",
      license: "CC BY 2.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:HayaoMiyazakiCCJuly09.jpg",
      attribution: "Natasha Baucas",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the proactive_agency rationale below already documents
    // the 1985 Ghibli founding this profile's Achievement 1 is built on.
    // The following ADDITIONAL claims were verified via a direct fetch and
    // inspection of src_miyazaki_wikipedia on 2026-08-29 --
    //   - directed Nausicaä of the Valley of the Wind (1984, adapted from
    //     his own manga), whose success preceded Ghibli's founding;
    //   - Princess Mononoke (1997): first animated film to win the Japan
    //     Academy Film Prize for Picture of the Year, ¥2.35 billion budget
    //     (then the most expensive Japanese animated film), Japan's top
    //     domestic grosser for several months after release;
    //   - Spirited Away (2001): Japan's highest-grossing film at release,
    //     Academy Award for Best Animated Feature; The Boy and the Heron
    //     (2023) won the same award more than two decades later;
    //   - in 1964 at Toei Doga, became the labor union's chief secretary,
    //     forming a lifelong friendship/creative partnership with the
    //     union's vice-chairman, Isao Takahata;
    //   - announced retirement in January 1998, returned within days after
    //     Yoshifumi Kondō's death on January 21, 1998 to direct Spirited
    //     Away; announced retirement again in 2013, reversed in 2016 to
    //     make The Boy and the Heron.
    sources: [
      wiki("miyazaki", "Hayao Miyazaki"),
      bio("miyazaki", "Hayao Miyazaki, Starting Point: 1979-1996 (1996)"),
      { id: "src_miyazaki_nhk_10years", kind: "institution", title: "10 Years with Hayao Miyazaki (NHK, dir. Kaku Arakawa, 2019) -- decade-long observational documentary" },
      { id: "src_miyazaki_new_yorker", kind: "press", title: "Margaret Talbot, profile of Hayao Miyazaki, The New Yorker -- independent journalism" },
      { id: "src_miyazaki_goro_conflict", kind: "press", title: "Father and Child's 300 Day War (documentary) and related coverage of the Goro Miyazaki/Tales from Earthsea conflict" },
    ],
    doNotCopyKeys: ["dontcopy.miyazaki.exacting_standards"],
    rows: {
      // A decade-long observational documentary shows a consistent daily
      // studio routine and work rhythm sustained over years (NHK, "10
      // Years with Hayao Miyazaki").
      discipline: [88, 0.55, "s", "A"],
      // The same documentary shows sustained, absorbed working sessions
      // over years -- storyboard drawing, idea exploration, deliberately
      // discarding what doesn't work (NHK).
      deep_focus: [90, 0.55, "s", "A"],
      // Critiqued animator Tamura's work down to specific details (angles
      // of neck and arm, wrinkles in clothing) until Tamura redrew 18
      // sheets of his first Genga from scratch (Talbot, The New Yorker).
      detail_orientation: [92, 0.62, "s", "D"],
      // The Tamura redraw was not a one-off: a senior colleague confirms
      // this exacting standard is a standard "rite of passage" every
      // Ghibli animator goes through (Talbot, The New Yorker).
      perfectionism: [90, 0.6, "s", "D"],
      // Repeatedly announced retirement (1998, 2013) and returned to work
      // each time (pre-existing finding, re-verified); sustained the
      // Takahata creative partnership across 50+ years despite growing
      // strain.
      persistence: [82, 0.55, "s", "A"],
      // Walked out of his son Goro's film premiere after an hour for a
      // cigarette ("felt like three hours"), and when asked his assessment
      // gave an unambiguous answer ("I was looking at my kid. He's not an
      // adult yet") rather than a diplomatic hedge.
      decisiveness: [75, 0.55, "s", "D"],
      // 50+ year creative partnership with Isao Takahata: a genuinely
      // productive "perfect duo" in early years, but each other's
      // "harshest critics" throughout, growing more strained in later
      // decades (multiple independent accounts).
      collaboration: [55, 0.55, "s", "D"],
      // Institutionalized an exacting craft standard studio-wide (the
      // Tamura-style "rite of passage" every animator experiences); in
      // 1964 at Toei Doga became the labor union's chief secretary
      // (pre-existing finding, re-verified).
      leadership_drive: [78, 0.58, "s", "D"],
      // Sustained real conflict with his son Goro over Tales from Earthsea
      // (2006): felt Goro lacked the experience to direct, and the two did
      // not speak throughout the film's production (multiple accounts,
      // "Father and Child's 300 Day War").
      conflict_tolerance: [78, 0.58, "s", "D"],
      // Built and sustained a studio-wide culture of repeated redraws and
      // refinement as the norm for achieving Ghibli's standard of craft,
      // not merely his own personal habit (Talbot).
      mastery_orientation: [90, 0.6, "s", "A"],
      // Founded Studio Ghibli (1985) specifically to secure creative and
      // production control (pre-existing finding, re-verified); did not
      // soften his professional assessment of his own son's directorial
      // debut despite the real relational cost.
      autonomy_need: [88, 0.62, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): proactive_agency (78, 0.62,
      // strong_inference) — co-founded Studio Ghibli (1985) specifically to
      // secure creative/production control, unprompted by any employer
      // (pre-existing finding, re-verified).
      // opportunity_sensing/resourcefulness/belief_updating: checked again
      // this cycle, same conclusions as the pre-existing profile's own
      // reasoning (vision-adherence already captured elsewhere; industry-
      // wide budget constraints aren't personal resourcefulness; repeated
      // retirement reversals are a plan change, not evidence of revising a
      // substantive belief) — left unscored rather than stretched.
      proactive_agency: [78, 0.62, "s", "A"],
    },
  },
  {
    id: "p_yi_sun_sin",
    slug: "yi-sun-sin",
    canonicalName: "Yi Sun-sin",
    // Native script + hanja, resolving alias search regardless of the
    // current UI locale (product spec item 46).
    aliases: ["이순신", "李舜臣"],
    birthYear: 1545,
    deathYear: 1598,
    isLiving: false,
    era: "early_modern",
    nationalityCodes: ["KR"],
    regionCode: "east_asia",
    historicalPolityKey: "polity.joseon_dynasty",
    occupationIds: ["naval_commander", "strategist"],
    fieldIds: ["military", "engineering"],
    impactDomains: ["historical", "engineering", "social"],
    tagIds: ["strategist", "leader", "innovator"],
    archetypeIds: ["organizational_leader"],
    externalIdentity: {
      wikidataId: "Q50184",
      wikipediaUrls: {
        "en-US": "https://en.wikipedia.org/wiki/Yi_Sun-sin",
        "ko-KR": "https://ko.wikipedia.org/wiki/이순신",
      },
    },
    // Verified 2026-08 via a direct fetch of the Commons file page. NOT a
    // lifetime likeness — no contemporary depiction or photograph of Yi
    // Sun-sin survives (16th century, predates photography); a modern
    // reconstruction bust at the War Memorial of Korea, photographed 2019.
    // Portrait Reliability Localization Batch 2 (2026-08): confirmed
    // net::ERR_BLOCKED_BY_ORB on a live production Directory burst-load
    // (mandatory first target — see the reliability audit). Stored URL
    // was still current (verified via the MediaWiki API: same hash-path,
    // same 2000x3000 source dimensions — Wikimedia-side rate-limiting
    // under load, not a stale path). Re-hosted locally at
    // public/portraits/yi-sun-sin-war-memorial-bust.jpg -- resized to a
    // 1600px longest side + mozjpeg quality-85 re-encode (lanczos3, no
    // sharpening/upscale/crop/AI processing): 2000x3000/2.6MB ->
    // 1067x1600/172KB (93.4% smaller). licenseUrl still points to the
    // live Commons file page. Depiction caveat unchanged: modern
    // reconstruction bust, no contemporary depiction survives.
    // Visual Provenance Schema audit (2026-08): kind deliberately left
    // UNCLASSIFIED, not backfilled. This is a modern (photographed 2019)
    // commemorative reconstruction at a national memorial, not a period
    // artifact or an established historical portrait tradition -- the
    // same "modern reconstruction" case the policy explicitly warns
    // against assuming qualifies.
    portrait: {
      url: "/portraits/yi-sun-sin-war-memorial-bust.jpg",
      width: 1067,
      height: 1600,
      source: "Wikimedia Commons (resized and compressed)",
      license: "Korea Open Government License Type 1",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Bust_of_Yi_Sun-sin_01.jpg",
      attribution: "War Memorial of Korea (modern reconstruction — no contemporary depiction survives)",
    },
    sources: [
      wiki("yisunsin", "Yi Sun-sin"),
      { id: "src_yi_history_go_kr", kind: "institution", title: "National Institute of Korean History, 우리역사넷 — Myeongnyang (in Korean)", url: "https://contents.history.go.kr/mobile/kc/view.do?levelId=kc_i302300&code=kc_age_30" },
      { id: "src_yi_unesco_nanjung", kind: "institution", title: "UNESCO Memory of the World — Nanjung Ilgi: War Diary of Admiral Yi Sun-sin", url: "https://www.unesco.org/en/memory-world/nanjung-ilgi-war-diary-admiral-yi-sun-sin" }, bio("yisunsin", "Nanjung Ilgi (War Diary of Yi Sun-sin)"),
      { id: "src_yi_myeongnyang_wikipedia", kind: "wikipedia", title: "Battle of Myeongnyang", url: "https://en.wikipedia.org/wiki/Battle_of_Myeongnyang" },
      { id: "src_yi_nanjung_ilgi_wikipedia", kind: "wikipedia", title: "Nanjung ilgi", url: "https://en.wikipedia.org/wiki/Nanjung_ilgi" },
    ],
    rows: {
      curiosity: [68, 0.5, "i", "N"],
      analytical_rigor: [88, 0.82, "d", "A"],
      intuitive_synthesis: [78, 0.6, "s", "N"],
      systems_abstraction: [90, 0.85, "d", "A"],
      independent_thinking: [88, 0.85, "d", "A"],
      creative_originality: [82, 0.75, "s", "A"],
      experimentation: [78, 0.7, "s", "A"],
      cross_domain_range: [60, 0.5, "i", "N"],
      aesthetic_sensitivity: [45, 0.4, "i", "N"],
      discipline: [96, 0.94, "d", "A"],
      deep_focus: [82, 0.65, "s", "N"],
      detail_orientation: [90, 0.88, "d", "A"],
      perfectionism: [78, 0.6, "s", "N"],
      execution_speed: [80, 0.7, "s", "A"],
      planning_orientation: [95, 0.92, "d", "A"],
      persistence: [96, 0.94, "d", "A"],
      adaptability: [88, 0.85, "d", "A"],
      risk_tolerance: [72, 0.65, "s", "N"],
      ambiguity_tolerance: [82, 0.7, "s", "A"],
      decisiveness: [90, 0.88, "d", "A"],
      social_assertiveness: [68, 0.5, "i", "N"],
      collaboration: [70, 0.6, "s", "N"],
      leadership_drive: [92, 0.9, "d", "A"],
      persuasiveness: [75, 0.6, "s", "N"],
      conflict_tolerance: [85, 0.8, "d", "D"],
      mastery_orientation: [88, 0.75, "s", "A"],
      achievement_drive: [72, 0.5, "i", "N"],
      competitiveness: [62, 0.45, "i", "N"],
      autonomy_need: [72, 0.65, "s", "D"],
      impact_motivation: [92, 0.85, "d", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6). Unusually well-evidenced for this
      // era via his own war diary (Nanjung Ilgi). Three distinct episodes:
      //   - opportunity_sensing (82, 0.68, s): pushed for turtle-ship
      //     construction and naval defensive preparation before the wider
      //     Joseon court recognized the threat — Korea was famously
      //     under-prepared for the 1592 invasion despite warning signs;
      //     distinct from his already-scored systems_abstraction/
      //     analytical_rigor, which are about structural reasoning, not
      //     reading an unfolding external threat pattern early.
      //   - resourcefulness (92, 0.85, d): the Battle of Myeongnyang —
      //     decisively defeated a vastly larger Japanese fleet with as few
      //     as 12-13 remaining ships, through tactical use of strait
      //     currents/geography. One of the best-documented instances of
      //     making do with severely limited material means in the roster.
      //   - proactive_agency (78, 0.65, s): documented instances of acting
      //     on his own tactical judgment against specific court orders,
      //     leading to his own imprisonment and torture before
      //     reinstatement — marked dual-edged given the direct personal cost.
      // belief_updating left unscored: diary-documented tactical adjustments
      // read as adaptability (already scored), not a specific reversal of an
      // articulated belief.
      opportunity_sensing: [82, 0.68, "s", "A"],
      resourcefulness: [92, 0.85, "d", "A"],
      proactive_agency: [78, 0.65, "s", "D"],
    },
  },
  {
    id: "p_frida_kahlo",
    slug: "frida-kahlo",
    canonicalName: "Frida Kahlo",
    birthYear: 1907,
    deathYear: 1954,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["MX"],
    regionCode: "latin_america",
    occupationIds: ["painter"],
    fieldIds: ["art"],
    impactDomains: ["artistic", "cultural", "social"],
    tagIds: ["independent", "self_taught", "late_recognition"],
    archetypeIds: ["independent_creator", "creative_creator"],
    sources: [
      wiki("kahlo", "Frida Kahlo"),
      bio("kahlo", "Hayden Herrera, Frida: A Biography of Frida Kahlo (1983)"),
      {
        id: "src_kahlo_nlr",
        kind: "press",
        title: "Peter Wollen, \"Fridamania\", New Left Review 22 (July–August 2003)",
        url: "https://newleftreview.org/issues/ii22/articles/peter-wollen-fridamania.pdf",
      },
      {
        id: "src_kahlo_auction2025",
        kind: "press",
        title: "Smithsonian Magazine — \"A Frida Kahlo Painting Just Became the Most Expensive Work by a Female Artist Ever Auctioned\"",
        url: "https://www.smithsonianmag.com/smart-news/a-frida-kahlo-painting-just-became-the-most-expensive-work-by-a-female-artist-ever-auctioned-180987735/",
      },
      {
        id: "src_kahlo_herrera_film",
        kind: "wikipedia",
        title: "Frida: A Biography of Frida Kahlo (book article — 2002 film adaptation)",
        url: "https://en.wikipedia.org/wiki/Frida:_A_Biography_of_Frida_Kahlo",
      },
      { id: "src_kahlo_nmwa", kind: "archive", title: "Frida Kahlo (National Museum of Women in the Arts)", url: "https://www.nmwa.org/art/artists/frida-kahlo/" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: a
    // gelatin silver print by her father, Guillermo Kahlo, dated 16 October
    // 1932. Public domain (artist died 1941, in both Mexico and the US).
    portrait: {
      url: "/portraits/frida-kahlo-1932.jpg",
      width: 1067,
      height: 1600,
      source: "Wikimedia Commons",
      license: "Public Domain (artist died 1941)",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Frida_Kahlo,_by_Guillermo_Kahlo.jpg",
      attribution: "Guillermo Kahlo, 16 October 1932",
    },
    rows: {
      curiosity: [75, 0.55, "i", "N"],
      analytical_rigor: [48, 0.45, "i", "N"],
      intuitive_synthesis: [90, 0.75, "s", "N"],
      systems_abstraction: [52, 0.45, "i", "N"],
      independent_thinking: [95, 0.9, "d", "A"],
      creative_originality: [96, 0.92, "d", "A"],
      experimentation: [78, 0.65, "s", "N"],
      cross_domain_range: [58, 0.5, "i", "N"],
      aesthetic_sensitivity: [95, 0.92, "d", "A"],
      discipline: [78, 0.65, "s", "N"],
      deep_focus: [85, 0.72, "s", "A"],
      detail_orientation: [82, 0.7, "s", "N"],
      perfectionism: [82, 0.65, "s", "D"],
      execution_speed: [62, 0.5, "i", "N"],
      planning_orientation: [42, 0.45, "i", "N"],
      persistence: [95, 0.9, "d", "A"],
      adaptability: [72, 0.6, "s", "N"],
      risk_tolerance: [78, 0.65, "s", "N"],
      ambiguity_tolerance: [75, 0.55, "i", "N"],
      decisiveness: [78, 0.5, "i", "N"],
      social_assertiveness: [82, 0.7, "s", "N"],
      collaboration: [55, 0.5, "i", "N"],
      leadership_drive: [48, 0.45, "i", "N"],
      persuasiveness: [72, 0.55, "i", "N"],
      conflict_tolerance: [82, 0.7, "s", "N"],
      mastery_orientation: [82, 0.68, "s", "A"],
      achievement_drive: [68, 0.5, "i", "N"],
      competitiveness: [45, 0.45, "i", "N"],
      autonomy_need: [92, 0.88, "d", "A"],
      impact_motivation: [78, 0.65, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): resourcefulness (85, 0.72,
      // strong_inference) — after her 1925 bus accident, painted while
      // largely bedridden using a specially-mounted mirror and easel
      // arranged by her mother so she could paint lying down; a concrete,
      // well-corroborated case of continuing creative work under severe
      // physical/material constraint via improvised equipment.
      // proactive_agency (65, 0.5, inference, lower confidence — more
      // biographical-tradition than firmly documented) — approached Diego
      // Rivera unprompted as a young unknown artist seeking his judgment on
      // her work. opportunity_sensing/belief_updating: no supporting
      // evidence found.
      resourcefulness: [85, 0.72, "s", "A"],
      proactive_agency: [65, 0.5, "i", "N"],
    },
  },
  {
    id: "p_serena_williams",
    slug: "serena-williams",
    canonicalName: "Serena Williams",
    birthYear: 1981,
    isLiving: true,
    era: "contemporary",
    nationalityCodes: ["US"],
    regionCode: "north_america",
    occupationIds: ["athlete", "entrepreneur"],
    fieldIds: ["sport", "business"],
    impactDomains: ["athletic", "cultural", "social"],
    tagIds: ["competitor", "career_changer", "sustained_excellence"],
    archetypeIds: ["competitive_performer"],
    externalIdentity: { wikidataId: "Q11459" },
    // No-Portrait Fill Batch 1 (2026-08): cropped/resized derivative of the
    // Doha 2013 press-conference photo -- the neutral, non-branded
    // composition preferred over a brighter Australian Open 2015 alternate
    // that shows her in bright competition kit with visible logos. A bottom
    // crop removes a microphone that was in the original frame; no other
    // alteration. Verified live against the Commons file page.
    portrait: {
      url: "/portraits/serena-williams-doha-2013.jpg",
      width: 1360,
      height: 1600,
      source: "Wikimedia Commons (cropped and resized)",
      license: "CC BY 2.0",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Serena_Williams_Doha_2013_(cropped).jpg",
      attribution: "Photograph by Vinod Divakaran / Doha Stadium Plus Qatar, 2013, CC BY 2.0",
    },
    // Remaining-19 Editorial Completion Batch 1 -- evidence remediation
    // (2026-08): the proactive_agency rationale below already documents
    // the maternal-health advocacy following her childbirth complications
    // this profile's Turning Point is built on. The following ADDITIONAL
    // claims were verified via a direct fetch and inspection of
    // src_serena_wikipedia on 2026-08-29 --
    //   - 23 Grand Slam singles titles (1995-2022 career), most in the
    //     Open Era; Career Golden Slam in singles and doubles;
    //   - held all four major titles at once twice (2002-2003, 2014-2015,
    //     the "Serena Slam");
    //   - father Richard Williams moved the family to Compton, California
    //     and coached Serena and Venus there from early childhood;
    //   - won the 2017 Australian Open (23rd major) at ~8 weeks pregnant,
    //     defeating Venus in the final;
    //   - after her September 2017 childbirth, developed a pulmonary
    //     embolism and related complications; the article states medical
    //     staff did not initially act on her own account of her symptoms
    //     until she pressed for specific tests; announced retirement
    //     ("evolution") in 2022.
    // Legacy integrity remediation batch 5 (2026-09-14, docs/checkpoints/
    // legacy-integrity-batch5-three-person-remediation.md): audited from
    // scratch against the 2018 US Open final dispute, Serena Ventures' own
    // stated mission/figures, and her own 2022 Vogue retirement essay. 10
    // of 31 original rows retained (rescored from evidence, not reused);
    // 21 removed for lacking individually-attributable support -- see the
    // checkpoint for the full ledger and per-row disposition. Mirrors
    // data-pipeline/candidates/serena-williams.json exactly.
    sources: [
      wiki("serena", "Serena Williams"),
      bio("serena", "Serena Williams, On the Line (2009)"),
      { id: "src_serena_2018usopen", kind: "press", title: "Independent journalism on the 2018 US Open final code-violation dispute with umpire Carlos Ramos" },
      { id: "src_serena_ventures", kind: "press", title: "Serena Williams's own quoted statements on Serena Ventures" },
      { id: "src_serena_vogue_2022", kind: "press", title: "Serena Williams, \"The Hardest Part\" (Vogue, September 2022)" },
    ],
    directoryVisible: true,
    rows: {
      // Pressed medical staff for specific tests after her own account of
      // postpartum symptoms was not initially acted on.
      independent_thinking: [78, 0.6, "s", "A"],
      // Built Serena Ventures over 14+ years while still competing: "make
      // a plan B while I was doing my plan A" (her own words).
      planning_orientation: [75, 0.58, "s", "A"],
      // Won the 2017 Australian Open at ~8 weeks pregnant; returned to
      // public life/advocacy after serious postpartum complications.
      persistence: [72, 0.55, "s", "A"],
      // 2018 US Open final: confronted umpire Carlos Ramos directly; her
      // own words rejecting "retirement" for "evolution" (Vogue, 2022).
      decisiveness: [85, 0.62, "s", "D"],
      // Directly confronted umpire Carlos Ramos on court at the 2018 US
      // Open final, then publicly alleged gender-based differential
      // treatment afterward.
      social_assertiveness: [80, 0.6, "s", "D"],
      // 2018 US Open final: coaching warning, racket break, then a direct
      // verbal confrontation escalating to a game penalty -- a specific,
      // dated, multiply-reported sequence.
      conflict_tolerance: [82, 0.62, "s", "D"],
      // The 2018 US Open final confrontation reflects direct competitive
      // intensity toward an official's ruling, distinct from her overall
      // win record (achievement/output, not used here).
      competitiveness: [68, 0.52, "s", "D"],
      // Independent 14+-year parallel venture career; pressed for her own
      // medical judgment; explicitly rejected the conventional framing of
      // "retirement" in her own words.
      autonomy_need: [85, 0.62, "s", "A"],
      // Serena Ventures' stated mission, in her own words: investing to
      // "level the playing field for women and people of colour."
      impact_motivation: [72, 0.55, "s", "A"],
      // taxonomy_v1.1: began building Serena Ventures 14+ years before this
      // cycle while still competing, unprompted by her tennis career;
      // became a public maternal-health advocate following her own
      // complications, self-initiated.
      proactive_agency: [80, 0.6, "s", "A"],
    },
  },
  {
    id: "p_alan_turing",
    slug: "alan-turing",
    canonicalName: "Alan Turing",
    birthYear: 1912,
    deathYear: 1954,
    isLiving: false,
    era: "20th_century",
    nationalityCodes: ["GB"],
    regionCode: "western_europe",
    occupationIds: ["mathematician", "computer_scientist"],
    fieldIds: ["mathematics", "computing"],
    impactDomains: ["scientific", "technological", "historical", "innovation"],
    tagIds: ["theorist", "independent", "early_computing"],
    archetypeIds: ["technical_innovator", "scientific_explorer"],
    // Profile V2 evidence closure (2026-08): src_turing_aps_burglary added,
    // directly fetched and inspected, to close the January 1952 burglary
    // detail -- src_turing_wikipedia's own article text does not state how
    // Turing came to police attention, only that he was prosecuted.
    sources: [
      wiki("turing", "Alan Turing"),
      { id: "src_turing_sep_machines", kind: "institution", title: "Stanford Encyclopedia of Philosophy — Turing Machines", url: "https://plato.stanford.edu/entries/turing-machine/" },
      { id: "src_turing_sep_test", kind: "institution", title: "Stanford Encyclopedia of Philosophy — The Turing Test", url: "https://plato.stanford.edu/entries/turing-test/" },
      { id: "src_turing_national_archives", kind: "archive", title: "The National Archives (UK) — A dramatic plea for Churchill's help from Bletchley Park (HW 1/155, 1941)", url: "https://www.nationalarchives.gov.uk/explore-the-collection/stories/a-dramatic-plea-for-churchills-help/" },
      bio("turing", "Andrew Hodges, Alan Turing: The Enigma (1983)"),
      {
        id: "src_turing_aps_burglary",
        kind: "press",
        title: "American Physical Society — \"January 23, 1952: Alan Turing's House Is Burglarized\"",
        url: "https://www.aps.org/apsnews/2014/01/alan-turing-house-burglarized",
      },
      { id: "src_turing_copeland_codebreaker", kind: "archive", title: "AlanTuring.net — Alan Turing, Codebreaker (Copeland and Proudfoot)", url: "https://alanturing.net/turing_archive/pages/Reference%20Articles/codebreaker.html" },
      { id: "src_turing_iwm_enigma", kind: "institution", title: "Imperial War Museums — How Alan Turing Cracked The Enigma Code", url: "https://www.iwm.org.uk/history/how-alan-turing-cracked-the-enigma-code" },
      { id: "src_turing_dnb_hodges", kind: "biography", title: "Andrew Hodges — Alan Turing, short biography (turing.org.uk)", url: "https://www.turing.org.uk/publications/dnb.html" },
      { id: "src_turing_enigma_wikipedia", kind: "wikipedia", title: "Cryptanalysis of the Enigma", url: "https://en.wikipedia.org/wiki/Cryptanalysis_of_the_Enigma" },
    ],
    // Verified 2026-08 via a direct fetch of the Commons file page: Elliott
    // & Fry studio photograph, dated 29 March 1951. Public domain (Creative
    // Commons Public Domain Mark 1.0) in both the UK and US.
    // Portrait Reliability Localization Batch 2 (2026-08): highest
    // Similar-People in-degree remaining remote portrait in the
    // reliability audit (28). Already a modest source, so NOT resized --
    // re-hosted locally at public/portraits/alan-turing-1951.jpg via a
    // mozjpeg quality-85 re-encode only (no crop/upscale/AI processing):
    // 800x1067/93KB -> 800x1067/76KB (17.6% smaller). licenseUrl still
    // points to the live Commons file page.
    portrait: {
      url: "/portraits/alan-turing-1951.jpg",
      width: 800,
      height: 1067,
      source: "Wikimedia Commons (compressed)",
      license: "Public Domain",
      licenseUrl: "https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg",
      attribution: "Elliott & Fry, 29 March 1951",
    },
    rows: {
      curiosity: [94, 0.88, "d", "A"],
      analytical_rigor: [96, 0.94, "d", "A"],
      intuitive_synthesis: [82, 0.7, "s", "N"],
      systems_abstraction: [97, 0.95, "d", "A"],
      independent_thinking: [95, 0.92, "d", "A"],
      creative_originality: [92, 0.88, "d", "A"],
      experimentation: [82, 0.75, "s", "A"],
      cross_domain_range: [82, 0.8, "d", "A"],
      aesthetic_sensitivity: [52, 0.45, "i", "N"],
      discipline: [82, 0.68, "s", "N"],
      deep_focus: [95, 0.9, "d", "A"],
      detail_orientation: [80, 0.65, "s", "N"],
      perfectionism: [70, 0.5, "i", "N"],
      execution_speed: [68, 0.5, "i", "N"],
      planning_orientation: [58, 0.5, "i", "N"],
      persistence: [92, 0.85, "d", "A"],
      adaptability: [72, 0.6, "s", "N"],
      risk_tolerance: [65, 0.5, "i", "N"],
      ambiguity_tolerance: [92, 0.82, "s", "A"],
      decisiveness: [72, 0.5, "i", "N"],
      social_assertiveness: [35, 0.7, "s", "N"],
      collaboration: [58, 0.6, "s", "N"],
      leadership_drive: [38, 0.55, "i", "N"],
      persuasiveness: [45, 0.5, "i", "N"],
      conflict_tolerance: [50, 0.45, "i", "N"],
      mastery_orientation: [92, 0.85, "d", "A"],
      achievement_drive: [72, 0.5, "i", "N"],
      competitiveness: [55, 0.45, "i", "N"],
      autonomy_need: [88, 0.78, "s", "A"],
      impact_motivation: [78, 0.65, "s", "A"],
      // taxonomy_v1.1 (Stage 5, Phase 6.6): proactive_agency (78, 0.65,
      // strong_inference) — in 1941, wrote directly to Winston Churchill
      // with colleagues, bypassing the normal chain of command, to request
      // more resources for Bletchley Park when official channels weren't
      // acting with urgency (the letter survives; Churchill's "action this
      // day" response is documented). Not "d" tier since it was a
      // group-authored letter, not solely his individual act.
      // opportunity_sensing/resourcefulness/belief_updating left unscored:
      // his 1936 computability insight and later morphogenesis work are
      // theoretical breakthroughs already reflected in systems_abstraction/
      // creative_originality/cross_domain_range, not distinct evidence of
      // environmental scanning; Bletchley's resource constraints are
      // attributable to the wider wartime effort, not a personal
      // resourcefulness episode specific to him; no documented reversal of
      // an articulated belief.
      proactive_agency: [78, 0.65, "s", "A"],
    },
  },
];

const ROSTER_1: readonly Person[] = seeds.map(build);

/**
 * Combined seed dataset: the original 10 (roster 1) plus the 25 added in
 * Phase 2 (roster 2, src/data/people/roster2.ts) for match-frequency and
 * signature-trait stress testing, plus the roster-1000 expansion batches
 * (roster 3, session 3, +16; roster 4, session 4, +16; roster 5, session 5,
 * +3; roster 6, session 6, +5; roster 7, session 10, +9 eligibility_v2
 * promotions; roster 8, session 11, +20 fresh candidates). See CLAUDE.md
 * "Seed dataset" and docs/roster-1000-checkpoint.md for the current count
 * and simulation results.
 */
const ALL_ROSTERS: readonly Person[] = [
  ...ROSTER_1,
  ...ROSTER_2,
  ...ROSTER_3,
  ...ROSTER_4,
  ...ROSTER_5,
  ...ROSTER_6,
  ...ROSTER_7,
  ...ROSTER_8,
  ...ROSTER_9,
  ...ROSTER_10,
  ...ROSTER_11,
  ...ROSTER_12,
  ...ROSTER_14,
  ...ROSTER_15,
  ...ROSTER_16,
  ...ROSTER_24,
  ...ROSTER_25,
  ...ROSTER_26,
  ...ROSTER_27,
  ...ROSTER_28,
  ...ROSTER_29,
  ...ROSTER_30,
  ...ROSTER_31,
  ...ROSTER_32,
  ...ROSTER_33,
  ...ROSTER_34,
  ...ROSTER_35,
  ...ROSTER_36,
  ...ROSTER_37,
  ...ROSTER_38,
  ...ROSTER_39,
  ...ROSTER_40,
  ...ROSTER_41,
  ...ROSTER_42,
  ...ROSTER_43,
  ...ROSTER_44,
  ...ROSTER_45,
  ...ROSTER_46,
  ...ROSTER_47,
  ...ROSTER_48,
  ...ROSTER_49,
  ...ROSTER_50,
  ...ROSTER_51,
  ...ROSTER_52,
  ...ROSTER_53,
  ...ROSTER_54,
  ...ROSTER_55,
  ...ROSTER_56,
  ...ROSTER_57,
  ...ROSTER_58,
  ...ROSTER_59,
  ...ROSTER_60,
  ...ROSTER_61,
  ...ROSTER_62,
  ...ROSTER_63,
  ...ROSTER_64,
  ...ROSTER_65,
  ...ROSTER_66,
  ...ROSTER_67,
  ...ROSTER_68,
  ...ROSTER_69,
  ...ROSTER_70,
  ...ROSTER_71,
  ...ROSTER_72,
  ...ROSTER_73,
  ...ROSTER_74,
];

/**
 * Editorial narrative content (achievements/moments/turning points, see
 * `editorial.ts` and CLAUDE.md's editorial-content section) is merged onto
 * the built roster by slug here, rather than inlined into each roster
 * file's `PersonSeed` literal — a pure, additive transform that touches no
 * existing roster file and cannot affect `build()`/scoring/matching. Most
 * people have no entry in `PERSON_EDITORIAL` yet; `editorial` is simply
 * left `undefined` for them, which every consumer already treats as "no
 * editorial content authored yet", not an error.
 */
export const SEED_PEOPLE: readonly Person[] = ALL_ROSTERS.map((person) => {
  const editorial = PERSON_EDITORIAL[person.slug];
  return editorial ? { ...person, editorial } : person;
});

export function personBySlug(slug: string): Person | undefined {
  return SEED_PEOPLE.find((p) => p.slug === slug);
}
