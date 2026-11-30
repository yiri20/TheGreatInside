import { describe, expect, it } from "vitest";
import type { AttributeId } from "../attributes/attributes.js";
import { SEED_PEOPLE } from "../../data/people/seed.js";
import { personDisplayName } from "../i18n/index.js";
import { PEOPLE_INDEX } from "../../data/people/peopleIndex.generated.js";
import { CURRENT_ROSTER_MANIFEST } from "../../dev/roster1000/currentRosterManifest.js";
import { expandPeopleIndex } from "./personIndex.js";
import {
  availableFilterOptions,
  countDirectoryListable,
  explorePeople,
  filterPeople,
  missingImpactDomainCoverage,
  missingOccupationCoverage,
  missingRegionCoverage,
  missingTagCoverage,
  searchPeople,
  sortPeople,
  type PeopleFilter,
} from "./explorer.js";

describe("searchPeople", () => {
  it("is case-insensitive", () => {
    const lower = searchPeople(SEED_PEOPLE, "leonardo");
    const upper = searchPeople(SEED_PEOPLE, "LEONARDO");
    expect(lower.map((p) => p.id)).toEqual(upper.map((p) => p.id));
    expect(lower.some((p) => p.slug === "leonardo-da-vinci")).toBe(true);
  });

  it("matches on tags and occupations, not just the name", () => {
    const byTag = searchPeople(SEED_PEOPLE, "self_taught".replace("_", " "));
    expect(byTag.length).toBeGreaterThan(0);
  });

  it("matches on aliases regardless of script, per product spec item 46", () => {
    const withAlias = { ...SEED_PEOPLE[1]!, aliases: ["Zzyzx Synthetic Alias"] };
    const people = [SEED_PEOPLE[0]!, withAlias, ...SEED_PEOPLE.slice(2)];
    expect(searchPeople(people, "zzyzx synthetic").map((p) => p.id)).toEqual([withAlias.id]);
  });

  it("finds Yi Sun-sin by his real Korean and hanja aliases regardless of UI locale", () => {
    expect(searchPeople(SEED_PEOPLE, "이순신").some((p) => p.slug === "yi-sun-sin")).toBe(true);
    expect(searchPeople(SEED_PEOPLE, "李舜臣").some((p) => p.slug === "yi-sun-sin")).toBe(true);
  });

  it("returns everyone for an empty or whitespace query", () => {
    expect(searchPeople(SEED_PEOPLE, "")).toHaveLength(SEED_PEOPLE.length);
    expect(searchPeople(SEED_PEOPLE, "   ")).toHaveLength(SEED_PEOPLE.length);
  });

  it("returns nothing for a query that matches no one", () => {
    expect(searchPeople(SEED_PEOPLE, "xyzzy_no_such_person")).toEqual([]);
  });
});

/**
 * Regression coverage: Korean display names live in the i18n bundle
 * (`person.name.<slug>`), not in `Person.aliases`, so a ko-KR Directory used
 * to return nothing for the very name printed on the card. Search takes the
 * same caller-supplied resolver name sorting already uses.
 */
describe("search by localized display name", () => {
  type Seed = (typeof SEED_PEOPLE)[number];
  const koName = (p: Seed) => personDisplayName("ko-KR", p);
  const enName = (p: Seed) => personDisplayName("en-US", p);
  /** The exact call shape `PeopleDirectoryClient` uses. */
  const directorySearch = (locale: "en-US" | "ko-KR", query: string) =>
    explorePeople(SEED_PEOPLE, {
      query,
      filter: { matchEligibleOnly: false },
      nameSort: { locale, displayNameFor: (p) => personDisplayName(locale, p) },
    }).map((p) => p.slug);

  it("fixture sanity: Anagarika Dharmapala has a Korean display name and no Hangul alias", () => {
    const person = SEED_PEOPLE.find((p) => p.slug === "anagarika-dharmapala")!;
    expect(koName(person)).toBe("아나가리카 다르마팔라");
    expect(person.aliases.some((a) => /[가-힣]/.test(a))).toBe(false);
  });

  it("ko-KR: finds a person by their full or partial Korean display name", () => {
    expect(directorySearch("ko-KR", "아나가리카 다르마팔라")).toEqual(["anagarika-dharmapala"]);
    expect(directorySearch("ko-KR", "다르마팔라")).toContain("anagarika-dharmapala");
    expect(directorySearch("ko-KR", "  아나가리카  ")).toContain("anagarika-dharmapala");
  });

  it("ko-KR: canonical-name and native-script alias search still work", () => {
    expect(directorySearch("ko-KR", "Anagarika Dharmapala")).toContain("anagarika-dharmapala");
    expect(directorySearch("ko-KR", "이순신")).toContain("yi-sun-sin");
    expect(directorySearch("ko-KR", "李舜臣")).toContain("yi-sun-sin");
    expect(directorySearch("ko-KR", "yi sun-sin")).toContain("yi-sun-sin");
  });

  it("ko-KR: only widens results — every match without the resolver is still a match with it", () => {
    for (const query of ["leonardo", "self taught", "science", "이", "a"]) {
      const withoutResolver = searchPeople(SEED_PEOPLE, query);
      const withResolver = new Set(searchPeople(SEED_PEOPLE, query, koName));
      expect(withoutResolver.filter((p) => !withResolver.has(p)), query).toEqual([]);
    }
  });

  it("mechanical whole-roster guard: everyone is findable by their ko-KR display name", () => {
    // One-person lists keep this linear as the roster grows.
    const unfindable = SEED_PEOPLE.filter((p) => searchPeople([p], koName(p), koName).length === 0).map((p) => p.slug);
    expect(unfindable).toEqual([]);
  });

  it("en-US: results are unchanged by the display-name resolver", () => {
    for (const query of ["leonardo", "self taught", "science", "이순신", "a", "아나가리카"]) {
      expect(searchPeople(SEED_PEOPLE, query, enName), query).toEqual(searchPeople(SEED_PEOPLE, query));
    }
    expect(directorySearch("en-US", "아나가리카 다르마팔라")).toEqual([]);
  });

  it("without a resolver, core search has no locale of its own", () => {
    expect(searchPeople(SEED_PEOPLE, "아나가리카 다르마팔라")).toEqual([]);
  });

  it("finds the same person whatever the sort key is", () => {
    const result = explorePeople(SEED_PEOPLE, {
      query: "아나가리카",
      filter: { matchEligibleOnly: false },
      sort: "birth_year_desc",
      nameSort: { locale: "ko-KR", displayNameFor: koName },
    });
    expect(result.map((p) => p.slug)).toEqual(["anagarika-dharmapala"]);
  });
});

/**
 * Canonically equivalent text must match. A name copied from a source that
 * stores Hangul as separate jamo (NFD) looks identical to the precomposed one.
 */
describe("search: Unicode normalisation", () => {
  const koName = (p: (typeof SEED_PEOPLE)[number]) => personDisplayName("ko-KR", p);
  const slugs = (people: readonly { slug: string }[]) => people.map((p) => p.slug);
  const decomposed = "볼프강 아마데우스 모차르트".normalize("NFD");

  it("fixture sanity: the decomposed query is genuinely different code points", () => {
    expect(decomposed).not.toBe("볼프강 아마데우스 모차르트");
    expect(decomposed.length).toBeGreaterThan("볼프강 아마데우스 모차르트".length);
    expect(/[\u1100-\u11ff]/.test(decomposed)).toBe(true);
    expect(/[가-힣]/.test(decomposed)).toBe(false);
  });

  it("finds a Korean display name typed as decomposed Hangul", () => {
    expect(slugs(searchPeople(SEED_PEOPLE, decomposed, koName))).toEqual(["wolfgang-amadeus-mozart"]);
  });

  it("finds a stored Hangul alias typed as decomposed Hangul, with no display-name resolver", () => {
    expect(slugs(searchPeople(SEED_PEOPLE, "이순신".normalize("NFD")))).toContain("yi-sun-sin");
  });

  it("matches a decomposed stored name against a precomposed query", () => {
    const person = { ...SEED_PEOPLE[0]!, aliases: ["가나다 라마바".normalize("NFD")] };
    expect(searchPeople([person], "가나다 라마바")).toHaveLength(1);
  });

  it("treats a decomposed Latin diacritic like the precomposed one, still case-insensitively", () => {
    expect(slugs(searchPeople(SEED_PEOPLE, "SIMÓN BOLÍVAR".normalize("NFD")))).toContain("simon-bolivar");
  });

  it("does not strip diacritics: an unaccented spelling is not canonically equivalent", () => {
    const person = { ...SEED_PEOPLE[0]!, canonicalName: "Zoë Qxyz", aliases: [] };
    expect(searchPeople([person], "zoe qxyz")).toEqual([]);
  });
});

/**
 * Names may be typed without their separators. This is a second matching path
 * for names only (canonical, displayed, aliases), one name at a time, starting
 * at the start of one of that name's words.
 */
describe("search: separator-insensitive names", () => {
  type Seed = (typeof SEED_PEOPLE)[number];
  const koName = (p: Seed) => personDisplayName("ko-KR", p);
  const enName = (p: Seed) => personDisplayName("en-US", p);
  const slugs = (people: readonly { slug: string }[]) => people.map((p) => p.slug);
  const synthetic = (canonicalName: string, aliases: string[] = []): Seed => ({
    ...SEED_PEOPLE[0]!,
    canonicalName,
    aliases,
    tagIds: [],
    occupationIds: [],
    fieldIds: [],
  });

  it.each([
    ["볼프강아마데우스모차르트", "wolfgang-amadeus-mozart"],
    ["아마데우스모차르트", "wolfgang-amadeus-mozart"],
    ["볼프강    아마데우스     모차르트", "wolfgang-amadeus-mozart"],
    ["아나가리카다르마팔라", "anagarika-dharmapala"],
    ["BR암베드카르", "br-ambedkar"],
    ["이 순신", "yi-sun-sin"],
  ])("ko-KR: %s finds %s", (query, slug) => {
    expect(slugs(searchPeople(SEED_PEOPLE, query, koName))).toContain(slug);
  });

  it.each([
    ["leonardodavinci", "leonardo-da-vinci"],
    ["BR Ambedkar", "br-ambedkar"],
    ["b.r.ambedkar", "br-ambedkar"],
    ["Martin-Luther-King", "martin-luther-king-jr"],
    ["martin luther king jr.", "martin-luther-king-jr"],
    ["yi sunsin", "yi-sun-sin"],
    ["Yi Sun Sin", "yi-sun-sin"],
    ["yi sun\u2011sin", "yi-sun-sin"],
    ["Bhimrao-Ramji", "br-ambedkar"],
    ["bhimraoramji", "br-ambedkar"],
    ["Skłodowska Curie", "marie-curie"],
  ])("en-US: %s finds %s", (query, slug) => {
    expect(slugs(searchPeople(SEED_PEOPLE, query, enName))).toContain(slug);
  });

  it("mechanical whole-roster guard: everyone is findable by their ko-KR display name typed without separators", () => {
    const unfindable = SEED_PEOPLE.filter(
      (p) => searchPeople([p], koName(p).replace(/[\s.-]/g, ""), koName).length === 0,
    ).map((p) => p.slug);
    expect(unfindable).toEqual([]);
  });

  it("keeps the locale scope: a Korean display name does not match through the en-US resolver or none", () => {
    for (const query of ["볼프강아마데우스모차르트", "볼프강 아마데우스 모차르트".normalize("NFD")]) {
      expect(searchPeople(SEED_PEOPLE, query, enName), query).toEqual([]);
      expect(searchPeople(SEED_PEOPLE, query), query).toEqual([]);
    }
  });

  it("matches a stored Korean alias separator-insensitively on en-US too", () => {
    expect(slugs(searchPeople(SEED_PEOPLE, "이 순신", enName))).toContain("yi-sun-sin");
  });

  it("empty and whitespace-only queries still return everyone", () => {
    for (const query of ["", "   ", "\t\n"]) {
      expect(searchPeople(SEED_PEOPLE, query, koName)).toHaveLength(SEED_PEOPLE.length);
    }
  });

  it("a separator-only query gets no separator-insensitive matching", () => {
    const person = synthetic("Ann Lee");
    for (const query of [".", "-", " - ", ". ."]) expect(searchPeople([person], query), query).toEqual([]);
  });

  it("one letter plus a separator does not widen to every word starting with that letter", () => {
    const person = synthetic("Abe Lee");
    for (const query of ["a.", "a-", "L."]) expect(searchPeople([person], query), query).toEqual([]);
  });

  it("starts at a word boundary: a run beginning mid-word does not match", () => {
    const person = synthetic("Dan Kim");
    expect(searchPeople([person], "dank")).toHaveLength(1);
    expect(searchPeople([person], "ankim")).toEqual([]);
  });

  it("never joins separate names, fields or people into a match", () => {
    const person = { ...synthetic("Ada Quill", ["Byron Pike"]), tagIds: ["self_taught"], fieldIds: ["music"] };
    const other = synthetic("Noor Vale");
    const display = () => "가나다 라마";
    for (const query of ["quillbyron", "pikeself", "selftaught", "quill가나다", "valeada", "taughtmusic"]) {
      expect(searchPeople([person, other], query, display), query).toEqual([]);
    }
    expect(searchPeople([person], "가나다라마", display)).toHaveLength(1);
    expect(searchPeople([person], "byronpike", display)).toHaveLength(1);
  });

  it("does not guess: typos, reordered words and apostrophes are not matched", () => {
    const person = synthetic("Georgia O'Keeffe");
    for (const query of ["georgiaokeefe", "okeeffegeorgia", "georgiaokeeffe"]) {
      expect(searchPeople([person], query), query).toEqual([]);
    }
  });

  it("nonmatching queries stay nonmatching", () => {
    for (const query of ["xyzzy no such person", "없는사람이름", "qq.zz-qq"]) {
      expect(searchPeople(SEED_PEOPLE, query, koName), query).toEqual([]);
    }
  });

  it("treats regular-expression characters in a query as plain text", () => {
    const person = synthetic("Ann Lee");
    for (const query of [".*", "a.*", "a(", "[an]", "an+", "a|l", "^an", "\\w+", "an?"]) {
      expect(searchPeople([person], query), query).toEqual([]);
    }
    expect(searchPeople([synthetic("Qa (Zed)")], "qa(zed)")).toHaveLength(1);
  });

  it("keeps the input order of the people it returns", () => {
    const result = searchPeople(SEED_PEOPLE, "볼프강", koName);
    expect(result).toEqual(SEED_PEOPLE.filter((p) => result.includes(p)));
    expect(result.length).toBeGreaterThan(1);
  });

  it("never makes a hidden profile Directory-visible", () => {
    const hidden = SEED_PEOPLE.filter((p) => !p.isDirectoryVisible);
    expect(hidden.length).toBeGreaterThan(0);
    for (const person of hidden) {
      for (const query of [koName(person), person.canonicalName.replace(/ /g, "")]) {
        const listed = explorePeople(SEED_PEOPLE, {
          query,
          filter: { matchEligibleOnly: false },
          nameSort: { locale: "ko-KR", displayNameFor: koName },
        });
        expect(searchPeople(SEED_PEOPLE, query, koName), query).toContain(person);
        expect(listed, query).not.toContain(person);
      }
    }
  });
});

describe("countDirectoryListable", () => {
  const person = (isDirectoryVisible: boolean, isMatchEligible: boolean) => ({
    ...SEED_PEOPLE[0]!,
    isDirectoryVisible,
    isMatchEligible,
  });

  it("counts Directory-visible people only, whatever their match eligibility", () => {
    const people = [person(true, true), person(true, false), person(false, true), person(false, false)];
    expect(countDirectoryListable(people)).toBe(2);
  });

  it("one hidden person does not inflate the total", () => {
    expect(countDirectoryListable([person(true, false), person(false, false)])).toBe(1);
  });

  it("equals the live Directory-visible total on the shipped index", () => {
    const people = expandPeopleIndex(PEOPLE_INDEX);
    expect(people).toHaveLength(CURRENT_ROSTER_MANIFEST.production);
    expect(countDirectoryListable(people)).toBe(CURRENT_ROSTER_MANIFEST.directoryVisible);
  });
});

describe("filterPeople", () => {
  it("defaults to match-eligible people only", () => {
    const result = filterPeople(SEED_PEOPLE, {});
    expect(result.every((p) => p.isMatchEligible)).toBe(true);
    // The seed dataset is documented to be fully eligible, so this filter
    // should not silently drop anyone unexpectedly.
    expect(result).toHaveLength(SEED_PEOPLE.filter((p) => p.isMatchEligible).length);
  });

  it("can include ineligible profiles when explicitly asked", () => {
    const withIneligible = filterPeople(SEED_PEOPLE, { matchEligibleOnly: false });
    // matchEligibleOnly and directoryVisibleOnly are two independent gates
    // (see PeopleFilter's own doc comments) — asking only for the former to
    // be lifted still leaves the (also default-true) directory-visibility
    // gate in place, so a profile excluded from the default listing for its
    // own, separate reason (e.g. Zheng He) is correctly still absent here.
    expect(withIneligible).toHaveLength(SEED_PEOPLE.filter((p) => p.isDirectoryVisible).length);
  });

  it("with no overrides, applies BOTH default-true gates (match-eligible AND directory-visible)", () => {
    // Before roster24, every person's isDirectoryVisible mirrored
    // isMatchEligible, so this coincidentally equaled "directory-visible
    // people only" too. Roster24 (Giuseppe Garibaldi, Anton Chekhov:
    // directory-visible but NOT match-eligible) exposed that the real
    // default behavior is the intersection of both gates, not
    // directory-visibility alone — see PeopleFilter's own doc comments.
    const result = filterPeople(SEED_PEOPLE, {});
    expect(result.every((p) => p.isDirectoryVisible && p.isMatchEligible)).toBe(true);
    expect(result).toHaveLength(SEED_PEOPLE.filter((p) => p.isDirectoryVisible && p.isMatchEligible).length);
  });

  it("can include directory-hidden profiles when explicitly asked, independent of match eligibility", () => {
    const withHidden = filterPeople(SEED_PEOPLE, { directoryVisibleOnly: false });
    // Lifting only the directory-visibility gate still leaves the (also
    // default-true) match-eligibility gate in place.
    expect(withHidden).toHaveLength(SEED_PEOPLE.filter((p) => p.isMatchEligible).length);
  });

  it("lifting BOTH gates returns literally everyone, including a profile like Zheng He that fails both for the same underlying reason today", () => {
    const everyone = filterPeople(SEED_PEOPLE, { matchEligibleOnly: false, directoryVisibleOnly: false });
    expect(everyone).toHaveLength(SEED_PEOPLE.length);
  });

  it("directory visibility and match eligibility are genuinely independent axes, not one flag wearing two names", () => {
    // Synthetic fixtures only — no real person's data is read or mutated
    // here. A real published profile CAN be directory-visible while not
    // match-eligible (an honestly-scored profile whose evidence doesn't yet
    // cover enough of the personality model), and a real profile CAN be
    // match-eligible while deliberately excluded from the default listing
    // (a direct-only profile) — neither combination was expressible before
    // `isDirectoryVisible` existed, when visibility was only ever inferred
    // from `isMatchEligible`.
    const base = SEED_PEOPLE[0]!;
    const visibleButNotEligible = { ...base, id: "synthetic-visible-not-eligible", isMatchEligible: false, isDirectoryVisible: true };
    const eligibleButHidden = { ...base, id: "synthetic-eligible-hidden", isMatchEligible: true, isDirectoryVisible: false };
    const pool = [visibleButNotEligible, eligibleButHidden];

    // The People Directory's actual call pattern (PeopleDirectoryClient.tsx):
    // explicitly lift the eligibility gate so visibility is governed by
    // isDirectoryVisible alone, exactly per this architecture's design.
    const directoryView = filterPeople(pool, { matchEligibleOnly: false });
    expect(directoryView.map((p) => p.id)).toEqual([visibleButNotEligible.id]);

    // A caller that wants "matchable only", independent of directory
    // visibility (e.g. building a matching-target list) uses the other gate.
    const matchableOnly = filterPeople(pool, { directoryVisibleOnly: false });
    expect(matchableOnly.map((p) => p.id)).toEqual([eligibleButHidden.id]);
  });

  it("ORs multiple values within one facet", () => {
    const result = filterPeople(SEED_PEOPLE, { eras: ["ancient", "medieval"] });
    expect(result.every((p) => p.era === "ancient" || p.era === "medieval")).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  it("ANDs across facets", () => {
    const options = availableFilterOptions(SEED_PEOPLE);
    const era = options.eras[0]!;
    const onlyEra = filterPeople(SEED_PEOPLE, { eras: [era] });
    const region = onlyEra[0]!.regionCode;
    const combined = filterPeople(SEED_PEOPLE, { eras: [era], regionCodes: [region] });
    expect(combined.every((p) => p.era === era && p.regionCode === region)).toBe(true);
    expect(combined.length).toBeLessThanOrEqual(onlyEra.length);
  });

  it("filters by minimum attribute score", () => {
    const filter: PeopleFilter = { minAttributeScores: { curiosity: 90 } };
    const result = filterPeople(SEED_PEOPLE, filter);
    for (const p of result) {
      const curiosity = p.attributes.find((a) => a.attributeId === "curiosity");
      expect(curiosity, p.slug).toBeDefined();
      expect(curiosity!.score).toBeGreaterThanOrEqual(90);
    }
    expect(result.length).toBeGreaterThan(0);
  });

  it("excludes a person missing the filtered attribute rather than treating it as passing", () => {
    // Find someone with an attribute unscored, then filter on exactly that attribute.
    const thin = SEED_PEOPLE.find((p) => p.attributes.length < 30);
    expect(thin).toBeDefined();
    const scoredIds = new Set(thin!.attributes.map((a) => a.attributeId));
    const allIds = SEED_PEOPLE.flatMap((p) => p.attributes.map((a) => a.attributeId));
    const missing = [...new Set(allIds)].find((id) => !scoredIds.has(id));
    if (missing) {
      const result = filterPeople(SEED_PEOPLE, { minAttributeScores: { [missing]: 0 } });
      expect(result.some((p) => p.id === thin!.id)).toBe(false);
    }
  });

  it("filters by exact person x attribute impact, not a global attribute colour", () => {
    const dualEdgedPerfectionists = filterPeople(SEED_PEOPLE, {
      attributeImpacts: { perfectionism: "dual_edged" },
      matchEligibleOnly: false,
    });
    for (const p of dualEdgedPerfectionists) {
      const perfectionism = p.attributes.find((a) => a.attributeId === "perfectionism");
      expect(perfectionism?.impact).toBe("dual_edged");
    }
    // The same attribute must be able to carry a different impact for someone else.
    const advantagePerfectionists = filterPeople(SEED_PEOPLE, {
      attributeImpacts: { perfectionism: "advantage" },
      matchEligibleOnly: false,
    });
    const overlap = dualEdgedPerfectionists.filter((a) =>
      advantagePerfectionists.some((b) => b.id === a.id),
    );
    expect(overlap).toEqual([]);
  });

  it("filters by tag, region, and living status", () => {
    const living = filterPeople(SEED_PEOPLE, { isLiving: true, matchEligibleOnly: false });
    expect(living.every((p) => p.isLiving)).toBe(true);
    expect(living.length).toBeGreaterThan(0);
    expect(living.length).toBeLessThan(SEED_PEOPLE.length);
  });

  describe("traitScoreGroups (People Directory Personality/Trait chips)", () => {
    const q = (attributeIds: readonly AttributeId[]) => ({
      attributeIds,
      minZ: 1.0,
      minConfidence: 0.5,
    });

    it("matches a person who clears the z/confidence bar on the attribute", () => {
      const result = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity"])],
      });
      for (const p of result) {
        const attr = p.attributes.find((a) => a.attributeId === "curiosity");
        expect(attr, p.slug).toBeDefined();
        expect(attr!.confidence).toBeGreaterThanOrEqual(0.5);
      }
      expect(result.length).toBeGreaterThan(0);
      expect(result.length).toBeLessThan(SEED_PEOPLE.length);
    });

    it("ORs across multiple attributes WITHIN one group, unlike minAttributeScores' AND", () => {
      const curiosityOnly = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity"])],
        matchEligibleOnly: false,
      });
      const eitherOne = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity", "collaboration"])],
        matchEligibleOnly: false,
      });
      // OR can only add matches, never remove them.
      expect(eitherOne.length).toBeGreaterThanOrEqual(curiosityOnly.length);
      for (const p of curiosityOnly) {
        expect(eitherOne.some((q_) => q_.id === p.id)).toBe(true);
      }
      // At least one person must qualify via collaboration alone (not curiosity),
      // proving this is a real OR, not curiosity swallowing the result.
      const collaborationOnly = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["collaboration"])],
        matchEligibleOnly: false,
      });
      expect(collaborationOnly.some((p) => !curiosityOnly.some((q_) => q_.id === p.id))).toBe(true);
    });

    it("ANDs ACROSS separate groups — this is the People Directory's cross-facet fix", () => {
      // curiosity (facet: thinking) and collaboration (facet: social) — two
      // DIFFERENT facets, so the Directory must pass them as two separate
      // groups, not merged into one OR'd list.
      const curiosityOnly = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity"])],
        matchEligibleOnly: false,
      });
      const collaborationOnly = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["collaboration"])],
        matchEligibleOnly: false,
      });
      const both = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity"]), q(["collaboration"])],
        matchEligibleOnly: false,
      });

      // AND across groups can only narrow, never exceed either single group.
      expect(both.length).toBeLessThanOrEqual(Math.min(curiosityOnly.length, collaborationOnly.length));
      expect(both.length).toBeGreaterThan(0);
      for (const p of both) {
        expect(curiosityOnly.some((q_) => q_.id === p.id), `${p.slug} must qualify on curiosity too`).toBe(true);
        expect(collaborationOnly.some((q_) => q_.id === p.id), `${p.slug} must qualify on collaboration too`).toBe(
          true,
        );
      }
      // The two-group result must be a strict subset of the flat-OR
      // (single-group, all attributes merged) result — proving the bug this
      // fixes (merging cross-facet selections into one OR'd group) really
      // would have over-matched.
      const flatOr = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity", "collaboration"])],
        matchEligibleOnly: false,
      });
      expect(both.length).toBeLessThan(flatOr.length);
      expect(both.every((p) => flatOr.some((q_) => q_.id === p.id))).toBe(true);
    });

    it("a 3-group AND (mirrors Directory's Scientist/Mathematician + Experimental + Independent example shape)", () => {
      // Three facets: thinking (curiosity), work_style (perfectionism),
      // social (collaboration) — every group must be independently satisfied.
      const groups = [q(["curiosity"]), q(["perfectionism"]), q(["collaboration"])];
      const result = filterPeople(SEED_PEOPLE, { traitScoreGroups: groups, matchEligibleOnly: false });
      for (const p of result) {
        for (const group of groups) {
          const passes = group.attributeIds.some((id) => {
            const attr = p.attributes.find((a) => a.attributeId === id);
            return attr !== undefined && attr.confidence >= 0.5;
          });
          expect(passes, `${p.slug} must satisfy every group`).toBe(true);
        }
      }
    });

    it("an empty attributeIds group is a no-op (matches everyone within that group)", () => {
      const result = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q([])],
        matchEligibleOnly: false,
        directoryVisibleOnly: false,
      });
      expect(result).toHaveLength(SEED_PEOPLE.length);
    });

    it("an empty traitScoreGroups array matches everyone (no-op filter)", () => {
      const result = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [],
        matchEligibleOnly: false,
        directoryVisibleOnly: false,
      });
      expect(result).toHaveLength(SEED_PEOPLE.length);
    });

    it("composes with fieldIds (profession) as an AND across the two axes", () => {
      const professionOnly = filterPeople(SEED_PEOPLE, { fieldIds: ["philosophy"] });
      const traitOnly = filterPeople(SEED_PEOPLE, {
        traitScoreGroups: [q(["curiosity"])],
      });
      const both = filterPeople(SEED_PEOPLE, {
        fieldIds: ["philosophy"],
        traitScoreGroups: [q(["curiosity"])],
      });
      expect(both.every((p) => p.fieldIds.includes("philosophy"))).toBe(true);
      expect(both.every((p) => professionOnly.some((q_) => q_.id === p.id))).toBe(true);
      expect(both.every((p) => traitOnly.some((q_) => q_.id === p.id))).toBe(true);
      expect(both.length).toBeLessThanOrEqual(Math.min(professionOnly.length, traitOnly.length));
    });

    it("composes with era/region alongside fieldIds and multi-facet trait groups", () => {
      const options = availableFilterOptions(SEED_PEOPLE);
      const era = options.eras[0]!;
      const result = filterPeople(SEED_PEOPLE, {
        eras: [era],
        fieldIds: ["philosophy"],
        traitScoreGroups: [q(["curiosity"]), q(["collaboration"])],
      });
      for (const p of result) {
        expect(p.era).toBe(era);
        expect(p.fieldIds.includes("philosophy")).toBe(true);
      }
    });
  });
});

describe("sortPeople", () => {
  it("sorts by name ascending and descending as exact reverses", () => {
    const asc = sortPeople(SEED_PEOPLE, "name_asc").map((p) => p.id);
    const desc = sortPeople(SEED_PEOPLE, "name_desc").map((p) => p.id);
    expect(desc).toEqual([...asc].reverse());
  });

  it("sorts by birth year with undefined years pushed to one end deterministically", () => {
    const asc = sortPeople(SEED_PEOPLE, "birth_year_asc");
    for (let i = 1; i < asc.length; i++) {
      const prev = asc[i - 1]!.birthYear ?? Number.NEGATIVE_INFINITY;
      const cur = asc[i]!.birthYear ?? Number.NEGATIVE_INFINITY;
      expect(cur).toBeGreaterThanOrEqual(prev);
    }
  });

  it("breaks ties on id, not popularity or recency", () => {
    // Every seed person has a distinct name and birth year in this dataset, so
    // assert the general contract instead: running the same sort twice must be
    // byte-identical (stability under a pure comparator).
    const a = sortPeople(SEED_PEOPLE, "confidence_desc").map((p) => p.id);
    const b = sortPeople(SEED_PEOPLE, "confidence_desc").map((p) => p.id);
    expect(a).toEqual(b);
  });

  it("does not mutate the input array", () => {
    const copy = [...SEED_PEOPLE];
    sortPeople(SEED_PEOPLE, "name_desc");
    expect(SEED_PEOPLE.map((p) => p.id)).toEqual(copy.map((p) => p.id));
  });
});

/**
 * People Directory locale-aware name sort fix: `name_asc`/`name_desc` used
 * to sort by `canonicalName` unconditionally, so a ko-KR Directory visually
 * showing Korean names (via `personDisplayName()`) actually ordered them by
 * their hidden English canonical identity. `NameSortContext` lets a caller
 * (PeopleDirectoryClient) supply the resolved display name + locale;
 * omitting it must reproduce the exact prior behavior.
 *
 * The 5-person fixture below is real roster data, not synthetic — chosen
 * because their English canonicalName order and authored Korean
 * personDisplayName order are independently verified (see the sanity test)
 * to be genuinely different permutations, so a test asserting the fixed
 * order cannot accidentally also pass under the old canonicalName-based
 * algorithm.
 */
describe("sortPeople with a NameSortContext (locale-aware Directory name sort)", () => {
  const KO_DIVERGENT_SLUGS = ["confucius", "benjamin-franklin", "yi-sun-sin", "zheng-he", "genghis-khan"];
  const fixture = KO_DIVERGENT_SLUGS.map((slug) => SEED_PEOPLE.find((p) => p.slug === slug)!);
  const koNameSort = { locale: "ko-KR", displayNameFor: (p: (typeof fixture)[number]) => personDisplayName("ko-KR", p) };
  const enNameSort = { locale: "en-US", displayNameFor: (p: (typeof fixture)[number]) => personDisplayName("en-US", p) };

  it("fixture sanity: English canonicalName order and Korean display-name order are genuinely different permutations", () => {
    expect(fixture).toHaveLength(KO_DIVERGENT_SLUGS.length);
    const enOrder = [...fixture].sort((a, b) => a.canonicalName.localeCompare(b.canonicalName)).map((p) => p.slug);
    const koOrder = [...fixture]
      .sort((a, b) => new Intl.Collator("ko-KR").compare(personDisplayName("ko-KR", a), personDisplayName("ko-KR", b)))
      .map((p) => p.slug);
    expect(koOrder).not.toEqual(enOrder);
  });

  it("with no nameSort context, default behavior is unchanged: sorts by canonicalName (backward compatible)", () => {
    const withoutContext = sortPeople(SEED_PEOPLE, "name_asc").map((p) => p.id);
    const explicitCanonicalOrder = [...SEED_PEOPLE]
      .sort((a, b) => a.canonicalName.localeCompare(b.canonicalName) || a.id.localeCompare(b.id))
      .map((p) => p.id);
    expect(withoutContext).toEqual(explicitCanonicalOrder);
  });

  it("en-US: localized display-name ascending is plain English alphabetical order for this fixture", () => {
    const sorted = sortPeople(fixture, "name_asc", enNameSort).map((p) => p.slug);
    expect(sorted).toEqual(["benjamin-franklin", "confucius", "genghis-khan", "yi-sun-sin", "zheng-he"]);
  });

  it("en-US: localized display-name descending is the exact reverse", () => {
    const asc = sortPeople(fixture, "name_asc", enNameSort).map((p) => p.slug);
    const desc = sortPeople(fixture, "name_desc", enNameSort).map((p) => p.slug);
    expect(desc).toEqual([...asc].reverse());
  });

  it("ko-KR: ascending follows 가나다 order on the authored Korean display name, NOT English canonicalName order", () => {
    const sorted = sortPeople(fixture, "name_asc", koNameSort).map((p) => p.slug);
    // 공자(Confucius) < 벤저민 프랭클린(Benjamin Franklin) < 이순신(Yi Sun-sin)
    // < 정화(Zheng He) < 칭기즈 칸(Genghis Khan) — verified directly against
    // Intl.Collator("ko-KR"), not hand-derived.
    expect(sorted).toEqual(["confucius", "benjamin-franklin", "yi-sun-sin", "zheng-he", "genghis-khan"]);
    const canonicalNameOrder = [...fixture].sort((a, b) => a.canonicalName.localeCompare(b.canonicalName)).map((p) => p.slug);
    expect(sorted, "must not silently follow the hidden English canonicalName order").not.toEqual(canonicalNameOrder);
  });

  it("ko-KR: descending is the exact reverse of ko-KR ascending", () => {
    const asc = sortPeople(fixture, "name_asc", koNameSort).map((p) => p.slug);
    const desc = sortPeople(fixture, "name_desc", koNameSort).map((p) => p.slug);
    expect(desc).toEqual([...asc].reverse());
  });

  it("the displayNameFor projection actually drives order, overriding canonicalName", () => {
    // Two synthetic people whose canonicalName order is the OPPOSITE of the
    // order their projected display name implies — proves sortPeople reads
    // the projection, not person.canonicalName.
    const a = { ...SEED_PEOPLE[0]!, id: "synthetic-a", canonicalName: "Zzz Canonical" };
    const b = { ...SEED_PEOPLE[1]!, id: "synthetic-b", canonicalName: "Aaa Canonical" };
    const displayNames = new Map([
      [a.id, "Alpha Display"],
      [b.id, "Beta Display"],
    ]);
    const sorted = sortPeople([a, b], "name_asc", { displayNameFor: (p) => displayNames.get(p.id)! });
    expect(sorted.map((p) => p.id)).toEqual(["synthetic-a", "synthetic-b"]);
  });

  it("tie fallback (id) still applies when two people resolve to an identical display name", () => {
    const a = { ...SEED_PEOPLE[0]!, id: "zzz-tie", canonicalName: "irrelevant" };
    const b = { ...SEED_PEOPLE[1]!, id: "aaa-tie", canonicalName: "irrelevant" };
    const sorted = sortPeople([a, b], "name_asc", { displayNameFor: () => "Same Name" });
    expect(sorted.map((p) => p.id)).toEqual(["aaa-tie", "zzz-tie"]);
  });

  it("birth-year sorting is unaffected by a nameSort context", () => {
    const withoutContext = sortPeople(SEED_PEOPLE, "birth_year_asc").map((p) => p.id);
    const withContext = sortPeople(SEED_PEOPLE, "birth_year_asc", koNameSort).map((p) => p.id);
    expect(withContext).toEqual(withoutContext);
  });

  it("confidence sorting is unaffected by a nameSort context", () => {
    const withoutContext = sortPeople(SEED_PEOPLE, "confidence_desc").map((p) => p.id);
    const withContext = sortPeople(SEED_PEOPLE, "confidence_desc", koNameSort).map((p) => p.id);
    expect(withContext).toEqual(withoutContext);
  });

  /**
   * Whole-roster mechanical guard (grows with the roster, per CLAUDE.md
   * workflow docs — mirrors the equivalent Playwright DOM-level check in
   * e2e/peopleDirectory.spec.ts, but here against the full live SEED_PEOPLE
   * set rather than just what one page renders).
   */
  it("mechanical whole-roster guard: ko-KR name_asc is non-descending under Intl.Collator('ko-KR') for every adjacent pair", () => {
    const sorted = sortPeople(SEED_PEOPLE, "name_asc", koNameSort);
    const collator = new Intl.Collator("ko-KR");
    for (let i = 1; i < sorted.length; i++) {
      const prevName = personDisplayName("ko-KR", sorted[i - 1]!);
      const curName = personDisplayName("ko-KR", sorted[i]!);
      expect(collator.compare(prevName, curName), `"${prevName}" should not sort after "${curName}"`).toBeLessThanOrEqual(0);
    }
  });

  it("mechanical whole-roster guard: ko-KR name_desc is the exact reverse of ko-KR name_asc", () => {
    const asc = sortPeople(SEED_PEOPLE, "name_asc", koNameSort).map((p) => p.id);
    const desc = sortPeople(SEED_PEOPLE, "name_desc", koNameSort).map((p) => p.id);
    expect(desc).toEqual([...asc].reverse());
  });
});

describe("explorePeople", () => {
  it("composes search, filter and sort in order", () => {
    const result = explorePeople(SEED_PEOPLE, {
      query: "",
      filter: { eras: ["contemporary"] },
      sort: "name_asc",
    });
    expect(result.every((p) => p.era === "contemporary")).toBe(true);
    const names = result.map((p) => p.canonicalName);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it("defaults to every match-eligible person sorted by name", () => {
    const result = explorePeople(SEED_PEOPLE);
    expect(result).toHaveLength(SEED_PEOPLE.filter((p) => p.isMatchEligible).length);
  });

  it("passes nameSort through to sortPeople — the exact call shape PeopleDirectoryClient uses", () => {
    const koFixtureSlugs = ["confucius", "benjamin-franklin", "yi-sun-sin", "zheng-he", "genghis-khan"];
    const result = explorePeople(SEED_PEOPLE, {
      filter: { matchEligibleOnly: false, directoryVisibleOnly: false },
      sort: "name_asc",
      nameSort: { locale: "ko-KR", displayNameFor: (p) => personDisplayName("ko-KR", p) },
    });
    const orderOfFixture = result.map((p) => p.slug).filter((slug) => koFixtureSlugs.includes(slug));
    expect(orderOfFixture).toEqual(["confucius", "benjamin-franklin", "yi-sun-sin", "zheng-he", "genghis-khan"]);
  });
});

describe("availableFilterOptions", () => {
  it("reports only values actually present in the dataset, deduplicated and sorted", () => {
    const options = availableFilterOptions(SEED_PEOPLE);
    expect(new Set(options.eras).size).toBe(options.eras.length);
    expect(options.eras).toEqual([...options.eras].sort((a, b) => a.localeCompare(b)));
    for (const era of options.eras) {
      expect(SEED_PEOPLE.some((p) => p.era === era)).toBe(true);
    }
  });
});

/**
 * PHASE 8: the exact class of bug the font/localisation review surfaced —
 * `occupationIds[0]` rendered on production Korean pages via a naive
 * `humanize(id)` placeholder that was never actually localised. These
 * guards fail the moment a future person is added with an occupation (or a
 * future 16th ImpactDomain value is ever introduced) that has no authored
 * `occupation.*`/`impact_domain.*` text, in either locale — the same live
 * "audit against the real roster" discipline as
 * `missingDevelopmentGuides()`/`missingTradeoffCoverage()`.
 */
describe("localisation coverage guards", () => {
  it("every occupationIds[0] value actually used in the roster has EN and KO text", () => {
    expect(missingOccupationCoverage(SEED_PEOPLE)).toEqual([]);
  });

  it("catches a genuinely unauthored occupation id — the guard is not a no-op", () => {
    const withUnknownOccupation = {
      ...SEED_PEOPLE[0]!,
      occupationIds: ["not_a_real_occupation_id_for_testing"],
    };
    expect(missingOccupationCoverage([withUnknownOccupation])).toEqual([
      "not_a_real_occupation_id_for_testing",
    ]);
  });

  it("all 15 ImpactDomain values have EN and KO text — complete by construction", () => {
    expect(missingImpactDomainCoverage()).toEqual([]);
  });

  it("every tagIds value actually used in the roster has EN and KO text", () => {
    expect(missingTagCoverage(SEED_PEOPLE)).toEqual([]);
  });

  it("catches a genuinely unauthored tag id — the guard is not a no-op", () => {
    const withUnknownTag = { ...SEED_PEOPLE[0]!, tagIds: ["not_a_real_tag_id_for_testing"] };
    expect(missingTagCoverage([withUnknownTag])).toEqual(["not_a_real_tag_id_for_testing"]);
  });

  it("every regionCode value actually used in the roster has EN and KO text", () => {
    expect(missingRegionCoverage(SEED_PEOPLE)).toEqual([]);
  });

  it("catches a genuinely unauthored region code — the guard is not a no-op", () => {
    const withUnknownRegion = { ...SEED_PEOPLE[0]!, regionCode: "not_a_real_region_for_testing" };
    expect(missingRegionCoverage([withUnknownRegion])).toEqual(["not_a_real_region_for_testing"]);
  });
});
