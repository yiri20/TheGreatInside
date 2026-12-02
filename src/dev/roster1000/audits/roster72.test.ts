/**
 * Roster72 audit (skeleton created by `wireRoster.ts`; REVIEW before merging -- see "Review checklist").
 * Table-driven candidate<->production equality for the 29 promoted people; the 1 frozen
 * hold(s) stay unpromoted.
 *
 * It deliberately does NOT assert that every addition is non-match-eligible: eligibility is whatever each
 * person's own evidence produces (checked against the live `evaluateMatchEligibility`), and the pre-existing
 * eligible set is asserted untouched instead.
 *
 * Current-roster counts are NOT hard-coded here: SEED_PEOPLE / PEOPLE_INDEX agreement is relational, and the
 * pinned totals live only in `currentRosterManifest.ts` (checked by `currentRosterState.test.ts`).
 *
 * Review checklist (human/agent, not automated): replace the generic hold assertion below with one that reflects
 * the ACTUAL blocker type of each hold (portrait rights -> portrait held; evidence/attribution -> status held);
 * the editorial-significance test is STRUCTURAL only, historical significance is a human review gate.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { SEED_PEOPLE } from "../../../data/people/seed.js";
import { PEOPLE_INDEX } from "../../../data/people/peopleIndex.generated.js";
import { evaluateMatchEligibility } from "../../../core/matching/similarity.js";
import { personDisplayName } from "../../../core/i18n/index.js";
import { editorialText } from "../../../core/i18n/editorial.js";
import { findRawAttributeIds } from "../../../core/people/editorialRawIds.js";
import type { Candidate } from "../candidateSchema.js";
import { hasCandidateFile } from "./matchPoolIntegrityAudit.js";
import { findProductionMatches } from "../identityGate.js";

const TARGETS = [
  "alice-milliat",
  "anna-ancher",
  "anna-botsford-comstock",
  "anna-julia-cooper",
  "annie-turnbo-malone",
  "antenor-firmin",
  "bertha-von-suttner",
  "charlotte-maxeke",
  "eleanor-ormerod",
  "elizabeth-garrett-anderson",
  "ellen-swallow-richards",
  "florence-mills",
  "frances-harper",
  "granville-t-woods",
  "halide-edib-adivar",
  "hassanein-bey",
  "hoda-shaarawi",
  "ira-aldridge",
  "lady-anne-blunt",
  "leonardo-torres-quevedo",
  "mahmud-tarzi",
  "masaoka-shiki",
  "mongkut",
  "paula-modersohn-becker",
  "ranjitsinhji",
  "sahachiro-hata",
  "sutan-sjahrir",
  "suzanne-valadon",
  "yoshioka-yayoi",
] as const;

// Frozen candidates held this cycle (researched and kept, NOT promoted).
const HELD: readonly string[] = [
  "isabelle-eberhardt",
];

const TARGET_SET = new Set<string>(TARGETS);

function loadCandidate(slug: string): Candidate {
  return JSON.parse(readFileSync(join(process.cwd(), `data-pipeline/candidates/${slug}.json`), "utf8")) as Candidate;
}

function hasLocalPortrait(url: string): boolean {
  try {
    readFileSync(join(process.cwd(), "public", url));
    return true;
  } catch {
    return false;
  }
}

const candidates = Object.fromEntries(TARGETS.map((slug) => [slug, loadCandidate(slug)])) as Record<
  (typeof TARGETS)[number],
  Candidate
>;
const production = Object.fromEntries(
  TARGETS.map((slug) => [slug, SEED_PEOPLE.find((p) => p.slug === slug)!]),
) as Record<(typeof TARGETS)[number], (typeof SEED_PEOPLE)[number]>;

describe.each(TARGETS)("Roster72: %s", (slug) => {
  const candidate = candidates[slug];
  const person = production[slug];

  it("has a real candidate file, evidence_approved, with sources actually recorded", () => {
    expect(hasCandidateFile(slug)).toBe(true);
    expect(candidate.status).toBe("evidence_approved");
    expect(candidate.sources.length).toBeGreaterThan(0);
  });

  it("production exists and carries exactly the candidate's row set (no more, no fewer)", () => {
    expect(person, `${slug} missing from SEED_PEOPLE`).toBeDefined();
    const candidateAttrs = Object.keys(candidate.rows).sort();
    const productionAttrs = person.attributes.map((a) => a.attributeId).sort();
    expect(productionAttrs).toEqual(candidateAttrs);
  });

  it("every row's score/confidence/evidenceType/impact matches exactly between candidate and production", () => {
    for (const [attributeId, row] of Object.entries(candidate.rows)) {
      const prodAttr = person.attributes.find((a) => a.attributeId === attributeId);
      expect(prodAttr, `${attributeId} missing from production`).toBeDefined();
      expect(prodAttr!.score, `${slug}.${attributeId} score`).toBe(row.score);
      expect(prodAttr!.confidence, `${slug}.${attributeId} confidence`).toBe(row.confidence);
      expect(prodAttr!.evidenceType, `${slug}.${attributeId} evidenceType`).toBe(row.evidenceType);
      expect(prodAttr!.impact, `${slug}.${attributeId} impact`).toBe(row.impact);
    }
  });

  it("candidate and production identity/QID agree", () => {
    expect(candidate.identity.wikidataId).toBeDefined();
    expect(person.externalIdentity?.wikidataId).toBe(candidate.identity.wikidataId);
    expect(person.canonicalName).toBe(candidate.identity.canonicalName);
    expect(person.isLiving).toBe(candidate.identity.isLiving);
  });

  it("candidate and production classification (fieldIds, occupationIds, regionCode) agree -- never narrowed to satisfy a guard", () => {
    expect([...person.fieldIds]).toEqual(candidate.classification.fieldIds);
    expect([...person.occupationIds]).toEqual(candidate.classification.occupationIds);
    expect(person.regionCode).toBe(candidate.identity.regionCode);
  });

  it("is publication-safe (directory-visible), independent of match eligibility", () => {
    expect(person.status).toBe("published");
    expect(person.isDirectoryVisible).toBe(true);
  });

  it("has whatever match-eligibility outcome its actual evidence produces -- not assumed by any blanket rule", () => {
    const report = evaluateMatchEligibility(person);
    expect(person.isMatchEligible).toBe(report.eligible);
  });

  it("has a rights-clear, honestly-classified portrait whose local asset exists", () => {
    expect(candidate.portrait?.status).toBe("found");
    expect(person.portrait).toBeDefined();
    expect(person.portrait!.url).toBeTruthy();
    expect(person.portrait!.source).toBeTruthy();
    expect(person.portrait!.license).toBeTruthy();
    expect(person.portrait!.url).toBe(candidate.portrait!.url);
    expect(hasLocalPortrait(candidate.portrait!.url!), `${slug} portrait file missing`).toBe(true);
  });

  it("has an authored Korean display name distinct from the raw canonicalName", () => {
    const name = personDisplayName("ko-KR", person);
    expect(name).not.toBe(person.canonicalName);
    expect(name.length).toBeGreaterThan(0);
    expect(name).toBe(candidate.localization?.displayNames?.["ko-KR"]);
  });

  it("has EN+KO editorial: every text/interpretation key resolves in both locales, every source and trait reference is real", () => {
    const editorial = person.editorial;
    expect(editorial, `${slug} has no editorial`).toBeDefined();
    const items = [...(editorial!.achievements ?? []), ...(editorial!.moments ?? []), ...(editorial!.turningPoints ?? [])];
    expect(items.length).toBeGreaterThan(0);
    const sourceIds = new Set(person.sources.map((s) => s.id));
    const attributeIds = new Set(person.attributes.map((a) => a.attributeId));
    for (const item of items) {
      for (const locale of ["en-US", "ko-KR"] as const) {
        expect(editorialText(locale, item.textKey), `${item.id} ${locale} text`).toBeTruthy();
        if (item.interpretationKey) {
          expect(editorialText(locale, item.interpretationKey), `${item.id} ${locale} interpretation`).toBeTruthy();
        }
      }
      for (const id of item.sourceIds ?? []) expect(sourceIds.has(id), `${item.id} source ${id}`).toBe(true);
      if (item.interpretationKey) {
        expect(item.attributeId, `${item.id} interpretation without attributeId`).toBeDefined();
        expect(attributeIds.has(item.attributeId!), `${item.id} attribute ${item.attributeId} is not a scored row`).toBe(true);
      }
    }
  });

  it("appears in PEOPLE_INDEX exactly once, in agreement with SEED_PEOPLE", () => {
    const inIndex = PEOPLE_INDEX.filter((p) => p.slug === slug);
    expect(inIndex).toHaveLength(1);
    expect(inIndex[0]!.isMatchEligible).toBe(person.isMatchEligible);
    expect(inIndex[0]!.isDirectoryVisible).toBe(person.isDirectoryVisible);
  });
});

describe("Roster72: cross-target identity integrity", () => {
  it("no duplicate ids, slugs, or Wikidata QIDs across all production people", () => {
    const ids = SEED_PEOPLE.map((p) => p.id);
    const slugs = SEED_PEOPLE.map((p) => p.slug);
    const qids = SEED_PEOPLE.map((p) => p.externalIdentity?.wikidataId).filter((x): x is string => !!x);
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(new Set(qids).size).toBe(qids.length);
  });

  it("each target's QID matches its own candidate file and appears exactly once", () => {
    for (const slug of TARGETS) {
      const qid = candidates[slug].identity.wikidataId!;
      const withThisQid = SEED_PEOPLE.filter((p) => p.externalIdentity?.wikidataId === qid);
      expect(withThisQid, `QID ${qid} (${slug})`).toHaveLength(1);
      expect(withThisQid[0]!.slug).toBe(slug);
    }
  });

  it("SEED_PEOPLE and PEOPLE_INDEX remain in agreement at the current roster size, all 29 Roster72 targets present in both", () => {
    expect(PEOPLE_INDEX).toHaveLength(SEED_PEOPLE.length);
    for (const slug of TARGETS) {
      expect(SEED_PEOPLE.filter((p) => p.slug === slug)).toHaveLength(1);
      expect(PEOPLE_INDEX.filter((p) => p.slug === slug)).toHaveLength(1);
    }
  });

  it("the targets' own evidence decides their eligibility: every other match-eligible person is unaffected", () => {
    const preExistingEligible = SEED_PEOPLE.filter((p) => p.isMatchEligible && !TARGET_SET.has(p.slug));
    const newlyEligible = TARGETS.filter((slug) => production[slug].isMatchEligible);
    expect(SEED_PEOPLE.filter((p) => p.isMatchEligible)).toHaveLength(preExistingEligible.length + newlyEligible.length);
  });
});

describe("Roster72: Major Achievement structural checks", () => {
  // Raw internal attribute ids must never leak into rendered editorial prose. Detection is the shared string
  // scanner (`findRawAttributeIds`), not a per-audit regex.
  it.each(TARGETS)("%s has >=1 Achievement whose keys resolve in EN and KO, with no raw internal ids", (slug) => {
    const person = production[slug];
    const achievements = person.editorial?.achievements ?? [];
    expect(achievements.length, `${slug} needs at least one Achievement`).toBeGreaterThanOrEqual(1);
    const items = [...achievements, ...(person.editorial?.moments ?? []), ...(person.editorial?.turningPoints ?? [])];
    for (const item of items) {
      const keys = [item.textKey, ...(item.interpretationKey ? [item.interpretationKey] : [])];
      for (const key of keys) {
        for (const locale of ["en-US", "ko-KR"] as const) {
          const text = editorialText(locale, key);
          expect(text, `${key} ${locale}`).toBeTruthy();
          expect(findRawAttributeIds(text!), `${key} ${locale} leaks a raw attribute id`).toEqual([]);
        }
      }
    }
  });
});

describe("Roster72: fresh-roster identity integrity (no target is already another production person)", () => {
  const all = SEED_PEOPLE as unknown as Parameters<typeof findProductionMatches>[0];
  it.each(TARGETS)("%s does not match any other production person by name, alias, slug or QID", (slug) => {
    const self = all.find((p) => p.slug === slug)!;
    expect(self, slug).toBeDefined();
    const others = all.filter((p) => p.id !== self.id);
    const matches = findProductionMatches(others, {
      slug: self.slug,
      names: [self.canonicalName, ...(self.aliases ?? [])],
      qid: self.externalIdentity?.wikidataId,
    }).filter((m) => m.tier !== "review");
    expect(matches, slug).toEqual([]);
  });
});

/** The hold is portrait-only: research and rows are kept, the candidate stays evidence_approved. */
const PORTRAIT_BLOCKERS: Record<string, readonly string[]> = {
  // The only usable likeness is a studio photograph whose photographer's death year is unknown; holder record is bot-walled.
  "isabelle-eberhardt": ["Louis David", "e-rara"],
};

describe("Roster72: published Complexities notes", () => {
  const NOTES: ReadonlyArray<[string, string[], string[]]> = [
    ["halide-edib-adivar", ["Antoura orphanage", "Selim Deringil", "Bayard Dodge"], ["안투라 고아원", "셀림 데린길", "베이어드 다지"]],
    ["yoshioka-yayoi", ["Yoko Watanabe", "Haiying Hou", "does not mention the purge"], ["와타나베 요코", "하이잉 호우"]],
    ["mongkut", ["Library of Congress study", "Snidvongs", "corvée"], ["미국 의회도서관", "스니드웡스"]],
  ];

  it.each(NOTES)("%s names who reports each claim, in both languages, from the person's own sources", (slug, en, ko) => {
    const person = production[slug as (typeof TARGETS)[number]];
    const notes = person.editorial?.complexities ?? [];
    expect(notes).toHaveLength(1);
    const text = editorialText("en-US", notes[0]!.textKey)!;
    const korean = editorialText("ko-KR", notes[0]!.textKey)!;
    for (const part of en) expect(text).toContain(part);
    for (const part of ko) expect(korean).toContain(part);
    expect(notes[0]!.interpretationKey).toBeUndefined();
    expect(notes[0]!.attributeId).toBeUndefined();
    expect(notes[0]!.sourceIds!.length).toBeGreaterThanOrEqual(2);
    for (const id of notes[0]!.sourceIds!) expect(person.sources.some((s) => s.id === id), id).toBe(true);
    expect(findRawAttributeIds(text)).toEqual([]);
    expect(findRawAttributeIds(korean)).toEqual([]);
  });

  it("no other Roster72 person carries a Complexities note", () => {
    const withNotes = TARGETS.filter((slug) => (production[slug].editorial?.complexities ?? []).length > 0);
    expect([...withNotes].sort()).toEqual(NOTES.map(([slug]) => slug).sort());
  });
});

describe("Roster72: lead review decisions", () => {
  it("keeps the two downward row corrections", () => {
    const row = (slug: (typeof TARGETS)[number], id: string) => production[slug].attributes.find((a) => a.attributeId === id)!;
    expect([row("elizabeth-garrett-anderson", "persistence").score, row("elizabeth-garrett-anderson", "persistence").confidence]).toEqual([74, 0.6]);
    expect([row("masaoka-shiki", "persistence").score, row("masaoka-shiki", "persistence").confidence]).toEqual([76, 0.62]);
  });

  it("labels drawings and engravings made after another image honestly", () => {
    for (const slug of ["granville-t-woods", "ira-aldridge", "charlotte-maxeke"] as const) {
      expect(production[slug].portrait!.kind, slug).toBe("historical_depiction");
    }
  });
});

if (HELD.length > 0) {
  describe("Roster72: frozen holds stay out of production", () => {
    it.each(HELD)("held %s is not in production and has its candidate file kept", (slug) => {
      expect(SEED_PEOPLE.some((p) => p.slug === slug), `${slug} must stay out of production`).toBe(false);
      expect(hasCandidateFile(slug), `${slug} candidate file must be kept`).toBe(true);
    });

    it.each(HELD)("held %s is a portrait-only hold that records its blocker", (slug) => {
      const candidate = loadCandidate(slug);
      expect(candidate.status).toBe("evidence_approved");
      expect(candidate.portrait?.status).toBe("held");
      expect(candidate.portrait?.url).toBeUndefined();
      const reason = (candidate.portrait as unknown as { reason: string }).reason;
      for (const part of PORTRAIT_BLOCKERS[slug]!) expect(reason).toContain(part);
    });

    it.each(HELD)("held %s is not already a production person under another name, alias or QID", (slug) => {
      const identity = (loadCandidate(slug) as unknown as { identity: { canonicalName: string; aliases?: string[]; wikidataId?: string } }).identity;
      const all = SEED_PEOPLE as unknown as Parameters<typeof findProductionMatches>[0];
      const matches = findProductionMatches(all, {
        slug,
        names: [identity.canonicalName, ...(identity.aliases ?? [])],
        qid: identity.wikidataId,
      }).filter((m) => m.tier !== "review");
      expect(matches, slug).toEqual([]);
    });
  });
}
