/**
 * PEOPLE EXPLORER — explorer_v1
 *
 * Pure search, filter and sort over the canonical `Person[]` dataset. No I/O,
 * no React, no randomness — this runs identically whether it backs a static
 * directory page today or a paginated database query later.
 *
 * SCOPE NOTE: search matches `canonicalName`, `aliases`, `tagIds`,
 * `occupationIds` and `fieldIds`, plus the localised display name when the
 * caller supplies a resolver for it (see `searchPeople`, also for the
 * separator-insensitive matching applied to names only). This module never
 * looks a localised name up itself — which locale is on screen is the
 * caller's knowledge.
 *
 * FACETING RULE: values *within* one filter field are OR'd (era: ["ancient",
 * "medieval"] means either), values *across* fields are AND'd (era AND
 * region AND ...) — the standard faceted-search convention and what "allow
 * multi-filter" means in the product spec.
 *
 * This module intentionally does not hardcode named presets ("Highly
 * Curious", "Perfectionists", "Self-taught") — those are UI-level
 * compositions of `minAttributeScores` / `attributeImpacts` / `tagIds` and
 * belong with the presentation layer, not the core selector.
 */

import { ATTRIBUTES, type AttributeId } from "../attributes/attributes.js";
import { IMPACT_DOMAINS, type Era, type ImpactDomain, type Person, type TraitImpact } from "../types.js";
import { en } from "../i18n/en.js";
import { ko } from "../i18n/ko.js";
import type { MessageKey } from "../i18n/en.js";

export const EXPLORER_VERSION = "explorer_v1";

/**
 * Structural subset of `Person` — exactly the fields this module's search/
 * filter/sort logic reads, nothing else (no `sources`, `doNotCopyKeys`,
 * explanation keys, `externalIdentity`, ...). Roster-scale note (2026-08,
 * see `src/data/people/personIndex.ts`): a full `Person` already satisfies
 * this interface (it's a strict superset), so this change is purely
 * additive — every existing caller passing `Person[]`/`SEED_PEOPLE`
 * continues to typecheck and behave identically. It exists so a CLIENT
 * component can instead pass the much smaller generated `PersonIndexEntry[]`
 * (see `personIndex.ts`) without this module ever importing or depending on
 * that narrower type — `explorer.ts` stays the single source of truth for
 * search/filter/sort logic regardless of which shape calls it.
 */
export interface ExplorablePerson {
  id: string;
  slug: string;
  canonicalName: string;
  aliases: string[];
  birthYear?: number;
  deathYear?: number;
  isLiving: boolean;
  era: Era;
  regionCode: string;
  occupationIds: string[];
  fieldIds: string[];
  impactDomains: ImpactDomain[];
  tagIds: string[];
  archetypeIds: string[];
  isMatchEligible: boolean;
  isDirectoryVisible: boolean;
  overallProfileConfidence: number;
  attributes: { attributeId: AttributeId; score: number; confidence: number; impact: TraitImpact }[];
}

/* ------------------------------------------------------------------ search */

/** The fields search itself reads, plus the slug a result is linked and named
 *  by. A client component that only searches is sent nothing more than this. */
export type SearchablePerson = Pick<
  ExplorablePerson,
  "slug" | "canonicalName" | "aliases" | "tagIds" | "occupationIds" | "fieldIds"
>;

export function toSearchablePerson(person: SearchablePerson): SearchablePerson {
  return {
    slug: person.slug,
    canonicalName: person.canonicalName,
    aliases: person.aliases,
    tagIds: person.tagIds,
    occupationIds: person.occupationIds,
    fieldIds: person.fieldIds,
  };
}

/** Lower-cased, trimmed and in Unicode NFC, so canonically equivalent text
 *  (e.g. precomposed and decomposed Hangul) compares equal. Composed after
 *  lower-casing because some letters only have a precomposed lower-case form. */
function normalise(text: string): string {
  return text.toLowerCase().normalize("NFC").trim();
}

/** What may be left out of, or swapped inside, a typed name: whitespace,
 *  periods, and hyphens/dashes (U+002D, U+2010 to U+2013). Nothing else, so
 *  apostrophes, commas and brackets still have to be typed. */
const NAME_SEPARATORS = /[\s.\-\u2010-\u2013]+/;

/** A single remaining character is too little to match on without its
 *  separators: "a." would otherwise find every word starting with "a". */
const MIN_JOINED_QUERY_LENGTH = 2;

/** The person's own names, each one separate. */
function personNames(person: SearchablePerson, displayName: string | undefined): string[] {
  return [
    person.canonicalName,
    ...(displayName !== undefined && displayName !== person.canonicalName ? [displayName] : []),
    // Alternate names/spellings/native-script forms — e.g. "이순신" should
    // find Yi Sun-sin regardless of the current UI locale, per product spec
    // item 46. `aliases` is presentation/search metadata; it never touches
    // matching (see the "metadata must never influence matching" tests).
    ...person.aliases,
  ];
}

/** `names` must already be normalised; the ids are ASCII, so lower-casing is
 *  all they need. */
function personSearchHaystack(person: SearchablePerson, names: readonly string[]): string {
  const ids = [...person.tagIds, ...person.occupationIds, ...person.fieldIds];
  const idText = ids.join(" · ").replace(/_/g, " ").toLowerCase();
  return [...names, ...(idText === "" ? [] : [idText])].join(" · ");
}

/** A pattern for one normalised name: `joinedQuery` (a query with its
 *  separators removed) starting at a word, reading on across any separators.
 *  One native regular expression per search keeps typing responsive. */
function joinedNamePattern(joinedQuery: string): RegExp {
  const characters = [...joinedQuery].map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const separators = NAME_SEPARATORS.source;
  return new RegExp(`(?:^|${separators})${characters.join(`(?:${separators})?`)}`);
}

/**
 * Case-insensitive search. Empty/whitespace query matches everyone.
 *
 * A person matches when the query is a substring of their names, tags,
 * occupations or fields. Failing that, their names alone are also compared
 * with separators ignored on both sides ("leonardodavinci", "BR Ambedkar"),
 * one name at a time and starting at a word, so nothing is matched across two
 * names or from the middle of a word. No fuzzy or romanised matching.
 *
 * `displayNameFor` resolves the name actually shown to the user (e.g. the
 * Korean one from `personDisplayName()`, `core/i18n/index.ts`), so typing
 * what is on screen finds it. It only adds a way to match: canonical-name and
 * alias search work with or without it.
 */
export function searchPeople<T extends SearchablePerson>(
  people: readonly T[],
  query: string,
  displayNameFor?: (person: T) => string,
): T[] {
  const q = normalise(query);
  if (q === "") return [...people];
  const joinedQuery = q.split(NAME_SEPARATORS).join("");
  const joinedPattern = joinedQuery.length >= MIN_JOINED_QUERY_LENGTH ? joinedNamePattern(joinedQuery) : undefined;
  return people.filter((p) => {
    // Normalised once and used by both comparisons: this runs on every keystroke.
    const names = personNames(p, displayNameFor?.(p)).map(normalise);
    if (personSearchHaystack(p, names).includes(q)) return true;
    return joinedPattern !== undefined && names.some((name) => joinedPattern.test(name));
  });
}

/* ----------------------------------------------------------------- filter */

export interface PeopleFilter {
  eras?: readonly Era[];
  regionCodes?: readonly string[];
  occupationIds?: readonly string[];
  fieldIds?: readonly string[];
  tagIds?: readonly string[];
  impactDomains?: readonly ImpactDomain[];
  archetypeIds?: readonly string[];
  isLiving?: boolean;
  /** Excludes profiles the matching engine would exclude. Default true.
   *  Independent of `directoryVisibleOnly` below — see
   *  `docs/checkpoints/profile-publication-vs-match-eligibility.md`.
   *  Callers that want a default directory listing which may include a
   *  fully published, non-match-eligible profile should combine
   *  `matchEligibleOnly: false` with the (still-default-true)
   *  `directoryVisibleOnly` gate, rather than relying on this flag alone —
   *  this flag's own default/semantics are otherwise unchanged from
   *  before `directoryVisibleOnly` existed. */
  matchEligibleOnly?: boolean;
  /** Excludes profiles not flagged for the default directory listing
   *  (`Person.isDirectoryVisible`). Default true. This is the gate that
   *  actually controls default browsing visibility — a profile can be
   *  `directoryVisibleOnly`-excluded while being fully `isMatchEligible`
   *  (a deliberately direct-only profile, e.g. Zheng He today), or
   *  `directoryVisibleOnly`-included while `isMatchEligible: false` (a
   *  published, honestly-scored profile whose evidence doesn't cover
   *  enough of the personality model to match, but is still worth
   *  browsing). Independent of `matchEligibleOnly` — set both explicitly
   *  when a caller wants "browsable AND matchable only". */
  directoryVisibleOnly?: boolean;
  /** e.g. { curiosity: 80 } => curiosity score >= 80. All keys AND'd. */
  minAttributeScores?: Readonly<Partial<Record<AttributeId, number>>>;
  /** e.g. { perfectionism: "dual_edged" }. All keys AND'd. Attribute must be
   *  scored with that exact impact for this specific person — impact is
   *  never global, so this filter is inherently person x attribute. */
  attributeImpacts?: Readonly<Partial<Record<AttributeId, TraitImpact>>>;
  /** Grouped trait-score query: OR *within* one group's `attributeIds`
   *  (unlike `minAttributeScores`, which ANDs), AND *across* the groups in
   *  this array. A person passes a single group if they clear `minZ`
   *  standard deviations above `reference_v3`'s mean, with confidence >=
   *  `minConfidence`, on ANY ONE of that group's attributes; they pass the
   *  whole filter only if EVERY group is satisfied. A single-group array
   *  reproduces plain "match any of these" OR semantics; multiple groups is
   *  how "this condition AND that condition, each itself an OR of several
   *  attributes" is expressed.
   *
   *  This is the general-purpose primitive the People Directory's
   *  Personality/Trait filter chips are built from — grouped by FACET
   *  (`ATTRIBUTES[id].facet`, `src/core/attributes/attributes.ts`), so
   *  chips selected within one facet OR and chips selected across
   *  different facets AND. `explorer.ts` itself stays unaware of
   *  "facet"/"directory" as a concept — it only knows how to evaluate an
   *  already-partitioned list of groups, deliberately staying general (see
   *  this module's own doc on not hardcoding named presets); the caller
   *  decides how attributes get partitioned into groups. */
  traitScoreGroups?: readonly {
    attributeIds: readonly AttributeId[];
    minZ: number;
    minConfidence: number;
  }[];
}

function intersects<T>(values: readonly T[] | undefined, has: (value: T) => boolean): boolean {
  if (!values || values.length === 0) return true;
  return values.some(has);
}

function passesAttributeFilters(person: ExplorablePerson, filter: PeopleFilter): boolean {
  const byId = new Map(person.attributes.map((a) => [a.attributeId, a]));

  if (filter.minAttributeScores) {
    for (const [attributeId, min] of Object.entries(filter.minAttributeScores)) {
      const attr = byId.get(attributeId as AttributeId);
      if (!attr || attr.score < (min as number)) return false;
    }
  }
  if (filter.attributeImpacts) {
    for (const [attributeId, impact] of Object.entries(filter.attributeImpacts)) {
      const attr = byId.get(attributeId as AttributeId);
      if (!attr || attr.impact !== impact) return false;
    }
  }
  return true;
}

type TraitScoreGroup = NonNullable<PeopleFilter["traitScoreGroups"]>[number];

function passesTraitScoreGroup(person: ExplorablePerson, group: TraitScoreGroup): boolean {
  if (group.attributeIds.length === 0) return true;
  return group.attributeIds.some((attributeId) => {
    const attr = person.attributes.find((a) => a.attributeId === attributeId);
    if (!attr || attr.confidence < group.minConfidence) return false;
    const ref = ATTRIBUTES[attributeId].reference;
    return (attr.score - ref.mean) / ref.sd >= group.minZ;
  });
}

function passesTraitScoreGroups(person: ExplorablePerson, groups: PeopleFilter["traitScoreGroups"]): boolean {
  if (!groups || groups.length === 0) return true;
  return groups.every((group) => passesTraitScoreGroup(person, group));
}

export function filterPeople<T extends ExplorablePerson>(people: readonly T[], filter: PeopleFilter): T[] {
  const eligibleOnly = filter.matchEligibleOnly ?? true;
  const directoryVisibleOnly = filter.directoryVisibleOnly ?? true;
  return people.filter((p) => {
    if (eligibleOnly && !p.isMatchEligible) return false;
    if (directoryVisibleOnly && !p.isDirectoryVisible) return false;
    if (filter.isLiving !== undefined && p.isLiving !== filter.isLiving) return false;
    if (!intersects(filter.eras, (v) => p.era === v)) return false;
    if (!intersects(filter.regionCodes, (v) => p.regionCode === v)) return false;
    if (!intersects(filter.occupationIds, (v) => p.occupationIds.includes(v))) return false;
    if (!intersects(filter.fieldIds, (v) => p.fieldIds.includes(v))) return false;
    if (!intersects(filter.tagIds, (v) => p.tagIds.includes(v))) return false;
    if (!intersects(filter.impactDomains, (v) => p.impactDomains.includes(v))) return false;
    if (!intersects(filter.archetypeIds, (v) => p.archetypeIds.includes(v))) return false;
    if (!passesAttributeFilters(p, filter)) return false;
    if (!passesTraitScoreGroups(p, filter.traitScoreGroups)) return false;
    return true;
  });
}

/** Everyone the Directory can list before any search or filter: the "M" in
 *  its "N of M people". Visibility only; match eligibility plays no part. */
export function countDirectoryListable(people: readonly ExplorablePerson[]): number {
  return filterPeople(people, { matchEligibleOnly: false }).length;
}

/* ------------------------------------------------------------------- sort */

export type PeopleSortKey =
  | "name_asc"
  | "name_desc"
  | "birth_year_asc"
  | "birth_year_desc"
  | "confidence_desc";

/**
 * Optional context for name-based sorting (`explorePeople` also hands its
 * `displayNameFor` to search). `explorer.ts` does no name lookup of its own
 * and must not hardcode any one locale's — the caller (e.g.
 * `PeopleDirectoryClient`) is the one that knows the current UI locale and
 * how to resolve a person's actually-DISPLAYED name (`personDisplayName()`,
 * `core/i18n/index.ts`). Omitting this preserves every existing caller's
 * exact prior behavior: sort by `canonicalName` under the runtime's default
 * locale, search without a localised name.
 */
export interface NameSortContext<T extends ExplorablePerson = ExplorablePerson> {
  /** BCP-47 tag driving collation order, e.g. "ko-KR" for 가나다 order. */
  locale?: string;
  /** Resolves the name actually shown to the user. Sorting must always
   *  agree with what's rendered — never sort by an invisible alternative
   *  name. Defaults to `canonicalName`. Search matches this name in
   *  addition to `canonicalName` and aliases. */
  displayNameFor?: (person: T) => string;
}

/** Stable regardless of sort key: ties break on id, never popularity or recency. */
export function sortPeople<T extends ExplorablePerson>(
  people: readonly T[],
  sortKey: PeopleSortKey,
  nameSort?: NameSortContext<T>,
): T[] {
  const withFallback = (a: ExplorablePerson, b: ExplorablePerson) => a.id.localeCompare(b.id);
  const byBirthYear = (p: ExplorablePerson) => p.birthYear ?? Number.NEGATIVE_INFINITY;

  // `new Intl.Collator(undefined).compare` is spec-equivalent to bare
  // `String.prototype.localeCompare` (both resolve the runtime's default
  // locale the same way), so omitting `nameSort` reproduces the prior
  // `canonicalName.localeCompare(...)` behavior exactly.
  const displayNameFor = nameSort?.displayNameFor ?? ((p: T) => p.canonicalName);
  const collator = new Intl.Collator(nameSort?.locale);
  const compareNames = (a: T, b: T) => collator.compare(displayNameFor(a), displayNameFor(b));

  const comparators: Record<PeopleSortKey, (a: T, b: T) => number> = {
    name_asc: (a, b) => compareNames(a, b) || withFallback(a, b),
    name_desc: (a, b) => compareNames(b, a) || withFallback(a, b),
    birth_year_asc: (a, b) => byBirthYear(a) - byBirthYear(b) || withFallback(a, b),
    birth_year_desc: (a, b) => byBirthYear(b) - byBirthYear(a) || withFallback(a, b),
    confidence_desc: (a, b) =>
      b.overallProfileConfidence - a.overallProfileConfidence || withFallback(a, b),
  };
  return [...people].sort(comparators[sortKey]);
}

/* ---------------------------------------------------------------- combined */

export interface ExplorePeopleOptions<T extends ExplorablePerson = ExplorablePerson> {
  query?: string;
  filter?: PeopleFilter;
  sort?: PeopleSortKey;
  nameSort?: NameSortContext<T>;
}

export function explorePeople<T extends ExplorablePerson>(
  people: readonly T[],
  { query = "", filter = {}, sort = "name_asc", nameSort }: ExplorePeopleOptions<T> = {},
): T[] {
  const searched = searchPeople(people, query, nameSort?.displayNameFor);
  const filtered = filterPeople(searched, filter);
  return sortPeople(filtered, sort, nameSort);
}

/* ------------------------------------------------------- facet inventory */

export interface FacetOptions {
  eras: Era[];
  regionCodes: string[];
  occupationIds: string[];
  fieldIds: string[];
  tagIds: string[];
  impactDomains: ImpactDomain[];
  archetypeIds: string[];
}

function distinctSorted<T extends string>(values: Iterable<T>): T[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b)) as T[];
}

/** Distinct values actually present in the dataset, for driving filter UI controls. */
export function availableFilterOptions(people: readonly ExplorablePerson[]): FacetOptions {
  return {
    eras: distinctSorted(people.map((p) => p.era)),
    regionCodes: distinctSorted(people.map((p) => p.regionCode)),
    occupationIds: distinctSorted(people.flatMap((p) => p.occupationIds)),
    fieldIds: distinctSorted(people.flatMap((p) => p.fieldIds)),
    tagIds: distinctSorted(people.flatMap((p) => p.tagIds)),
    impactDomains: distinctSorted(people.flatMap((p) => p.impactDomains)),
    archetypeIds: distinctSorted(people.flatMap((p) => p.archetypeIds)),
  };
}

/* --------------------------------------------- localisation coverage guards */

/**
 * PHASE 8: regression guard mirroring `missingDevelopmentGuides()`/
 * `missingTradeoffCoverage()`'s pattern (`interpretation/development.ts`,
 * `interpretation/targetComparison.ts`) — a live check against the actual
 * roster, not a hardcoded id list, so a future person introducing a new
 * `occupationIds[0]` value with no authored `occupation.*` key is caught
 * here rather than silently falling back to a raw, untranslated id on a
 * production Korean page. Checks BOTH `en`/`ko` have the key — a gap in
 * either locale is real, not just a Korean-specific concern. Only
 * `occupationIds[0]` is checked: it's the one slot actually rendered
 * anywhere in `app/` (verified directly, not assumed) — `fieldIds` is
 * still search/filter-only data, deliberately excluded rather than
 * over-covered. `tagIds` WAS in that same excluded category until the
 * roster-1000 People Directory UX rework added a real Tags filter
 * control — see `missingTagCoverage` below for its own coverage guard.
 */
export function missingOccupationCoverage(people: readonly Person[]): string[] {
  const used = new Set(people.map((p) => p.occupationIds[0]).filter((id): id is string => id !== undefined));
  return [...used]
    .filter(
      (id) =>
        en[`occupation.${id}` as MessageKey] === undefined || ko[`occupation.${id}` as MessageKey] === undefined,
    )
    .sort();
}

/**
 * `ImpactDomain` is a closed union (`IMPACT_DOMAINS`, `core/types.ts`), so
 * this is complete by construction whenever it returns `[]` — not
 * roster-dependent the way occupation coverage is, but checked the same
 * way for the same reason: a future 16th domain value must be caught here,
 * not discovered as an untranslated chip in production.
 */
export function missingImpactDomainCoverage(): ImpactDomain[] {
  return IMPACT_DOMAINS.filter(
    (id) =>
      en[`impact_domain.${id}` as MessageKey] === undefined ||
      ko[`impact_domain.${id}` as MessageKey] === undefined,
  );
}

/**
 * Roster-1000 People Directory UX rework: `tagIds` is now rendered as
 * real filter-chip labels (the new Tags disclosure control), so it needs
 * the same live-roster-audit coverage guard `missingOccupationCoverage`
 * already established — a future person introducing a new tag with no
 * authored `tag.*` key is caught here, not discovered as a raw
 * underscored id in production. Unlike `region.*` (a small, closed,
 * roster-1000-pipeline-enforced vocabulary), tags are expected to keep
 * growing, so this checks against whatever the roster actually contains
 * right now rather than a fixed list.
 */
export function missingTagCoverage(people: readonly Person[]): string[] {
  const used = new Set(people.flatMap((p) => p.tagIds));
  return [...used]
    .filter((id) => en[`tag.${id}` as MessageKey] === undefined || ko[`tag.${id}` as MessageKey] === undefined)
    .sort();
}

/**
 * `regionCode` controlled-vocabulary coverage guard — same pattern,
 * checking the closed set the roster-1000 pipeline is required to reuse
 * (Part 3 of the roster-expansion brief: "do not allow arbitrary
 * per-person free-text region labels"). A future person introducing an
 * unauthored `regionCode` value is caught here.
 */
export function missingRegionCoverage(people: readonly Person[]): string[] {
  const used = new Set(people.map((p) => p.regionCode));
  return [...used]
    .filter((id) => en[`region.${id}` as MessageKey] === undefined || ko[`region.${id}` as MessageKey] === undefined)
    .sort();
}
