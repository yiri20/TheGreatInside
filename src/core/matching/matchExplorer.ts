/**
 * MATCH EXPLORER — browsing the Results page's existing ranking.
 *
 * Same rule as `interestScope.ts` and `selectors.ts`: select, never re-score.
 * The input is `ResultSet.ranked` (match-eligible only, already in rank order);
 * every function here keeps that order and passes `overallMatch` through
 * untouched. Filtering changes which entries are shown, nothing else.
 *
 * `MatchExplorerEntry` is also the data boundary: it is everything the browser
 * is sent about a ranked person. No attributes, raw similarity, confidence,
 * sources or editorial text.
 *
 * Only type imports from the matching engine, so none of it reaches the client.
 */
import { searchPeople, type ExplorablePerson } from "../people/explorer.js";
import { PROFESSION_CATEGORIES, type ProfessionCategoryId } from "../people/directoryTaxonomy.js";
import type { Era } from "../types.js";
import type { InterestScope } from "./interestScope.js";
import type { RankedMatch } from "./similarity.js";

export interface MatchExplorerEntry {
  slug: string;
  canonicalName: string;
  aliases: string[];
  /** `RankedMatch.overallMatch`, unchanged. */
  match: number;
  /** Categories the person belongs to; they overlap, and may be empty. */
  categoryIds: ProfessionCategoryId[];
  era: Era;
  regionCode: string;
  occupationId?: string;
  birthYear?: number;
  deathYear?: number;
  isLiving: boolean;
  portraitUrl?: string;
}

/** Keeps the order of `ranked`, so an entry's index is its overall rank. */
export function toMatchExplorerEntries(ranked: readonly RankedMatch[]): MatchExplorerEntry[] {
  return ranked.map(({ person, overallMatch }) => ({
    slug: person.slug,
    canonicalName: person.canonicalName,
    aliases: person.aliases,
    match: overallMatch,
    // The same membership test as `selectInterestMatch`.
    categoryIds: PROFESSION_CATEGORIES.filter((c) => person.fieldIds.some((f) => c.fieldIds.includes(f))).map((c) => c.id),
    era: person.era,
    regionCode: person.regionCode,
    ...(person.occupationIds[0] !== undefined ? { occupationId: person.occupationIds[0] } : {}),
    ...(person.birthYear !== undefined ? { birthYear: person.birthYear } : {}),
    ...(person.deathYear !== undefined ? { deathYear: person.deathYear } : {}),
    isLiving: person.isLiving,
    ...(person.portrait ? { portraitUrl: person.portrait.url } : {}),
  }));
}

export interface MatchExplorerFilter {
  scope: InterestScope;
  /** Empty string means every era. */
  era: Era | "";
  /** Empty string means every region. */
  regionCode: string;
  query: string;
}

export const NO_MATCH_FILTER: MatchExplorerFilter = { scope: "all", era: "", regionCode: "", query: "" };

export function isMatchFilterActive(filter: MatchExplorerFilter): boolean {
  return filter.scope !== "all" || filter.era !== "" || filter.regionCode !== "" || filter.query.trim() !== "";
}

/** `searchPeople` reads names, aliases and the three id lists. The id lists are
 *  left empty so this searches person names only; the rest are fields its
 *  parameter type asks for and it never reads. */
function toNameSearchable(entry: MatchExplorerEntry): ExplorablePerson & { entry: MatchExplorerEntry } {
  return {
    entry,
    id: entry.slug,
    slug: entry.slug,
    canonicalName: entry.canonicalName,
    aliases: entry.aliases,
    tagIds: [],
    occupationIds: [],
    fieldIds: [],
    era: entry.era,
    regionCode: entry.regionCode,
    isLiving: entry.isLiving,
    impactDomains: [],
    archetypeIds: [],
    isMatchEligible: true,
    isDirectoryVisible: true,
    overallProfileConfidence: 0,
    attributes: [],
  };
}

/**
 * The entries passing every filter, in rank order. `displayNameFor` gives the
 * name shown on screen (the Korean one in ko-KR), so it can be searched too.
 */
export function filterMatches(
  entries: readonly MatchExplorerEntry[],
  filter: MatchExplorerFilter,
  displayNameFor: (entry: MatchExplorerEntry) => string,
): MatchExplorerEntry[] {
  const kept = entries.filter(
    (e) =>
      (filter.scope === "all" || e.categoryIds.includes(filter.scope)) &&
      (filter.era === "" || e.era === filter.era) &&
      (filter.regionCode === "" || e.regionCode === filter.regionCode),
  );
  if (filter.query.trim() === "") return kept;
  return searchPeople(kept.map(toNameSearchable), filter.query, (p) => displayNameFor(p.entry)).map((p) => p.entry);
}

const ERA_CHRONOLOGY: readonly Era[] = [
  "ancient",
  "medieval",
  "early_modern",
  "19th_century",
  "20th_century",
  "contemporary",
];

/** Only the eras and regions someone in the ranking actually has, so no option
 *  on its own leads to an empty list. Eras run oldest first. */
export function matchFilterOptions(entries: readonly MatchExplorerEntry[]): { eras: Era[]; regionCodes: string[] } {
  const eras = new Set(entries.map((e) => e.era));
  return {
    eras: ERA_CHRONOLOGY.filter((era) => eras.has(era)),
    regionCodes: [...new Set(entries.map((e) => e.regionCode))].sort(),
  };
}
