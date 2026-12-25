/**
 * RESULT STORY SELECTION — story_v1
 *
 * Decides what the Results page says about a match that has ALREADY been
 * computed: which shared trait leads, which differences are worth showing, and
 * which sourced moment from the person's life goes with each. It reads scores
 * and never writes them. The closest match is taken exactly as the engine ranks
 * it; nobody is moved up because a story exists for them.
 *
 * Three rules carry the honesty of the page:
 *  - A shared trait only counts when it is unusual for the visitor
 *    (`UNUSUAL_Z` from the modelling reference). "You are both ordinary at
 *    this" is true of almost anyone, so it is a last resort (`leadIsOrdinary`).
 *  - A sourced moment is preferred, but a missing one is reported as missing.
 *  - The choice never depends on the locale: a moment counts only when its
 *    text exists in every launch language.
 *
 * Pure and deterministic: ties always end on the attribute id.
 */
import { ATTRIBUTES, ATTRIBUTE_IDS, type AttributeId } from "../attributes/attributes.js";
import { editorialText } from "../i18n/editorial.js";
import { developmentGuide } from "../interpretation/development.js";
import { advantageTraits, distinctiveTraits, HELPS_WHEN_HIGHER_SHAPES, type DistinctiveTrait } from "../interpretation/rules.js";
import { selectLearnFromSuggestions } from "../interpretation/targetComparison.js";
import { matchUserToPerson, type RankedMatch } from "../matching/similarity.js";
import { sourceCitation } from "../people/sourceCitation.js";
import { LAUNCH_LOCALES, type Person, type PersonEditorialItem, type TraitComparison, type UserProfile } from "../types.js";

/** How far from the reference mean, in standard deviations, a visitor's score must be to be worth leading with. */
export const UNUSUAL_Z = 0.75;
export const MIN_STORY_CONFIDENCE = 0.5;
/** Matches closer than this, in points, are described as equally close. */
export const NEAR_TIE_POINTS = 1;
const MAX_SHARED = 2;
const GROWTH_SCORE_CEILING = 55;

export interface TraitStory {
  comparison: TraitComparison;
  /** Which side of the reference mean the visitor is on; picks the sentence. */
  side: "high" | "low";
  moment: PersonEditorialItem | undefined;
}

export interface MatchStory {
  lead: TraitStory | undefined;
  /** True when no unusual shared trait exists, so `lead` is just the closest one. */
  leadIsOrdinary: boolean;
  /** Further unusual shared traits, never repeating the lead. */
  shared: TraitStory[];
  /** One trait where the person goes further, chosen for its moment when there is one. */
  personFurther: TraitStory | undefined;
  /** One trait where the visitor goes further. */
  userFurther: TraitStory | undefined;
}

function zScore(attributeId: AttributeId, score: number): number {
  const { mean, sd } = ATTRIBUTES[attributeId].reference;
  return (score - mean) / sd;
}

/**
 * The sourced moment tied to this trait, if there is one. Complexities are left
 * out: they exist to complicate a positive reading, so they are the one kind of
 * item that may not support the score. `profileOnly` passages are left out too:
 * nobody's abuse, illness or loss is a point of likeness with a visitor.
 */
export function traitMoment(person: Person, attributeId: AttributeId): PersonEditorialItem | undefined {
  const editorial = person.editorial;
  if (!editorial) return undefined;
  return [...editorial.moments, ...editorial.turningPoints, ...editorial.achievements].find(
    (item) =>
      item.attributeId === attributeId &&
      !item.profileOnly &&
      item.interpretationKey !== undefined &&
      (item.sourceIds?.length ?? 0) > 0 &&
      LAUNCH_LOCALES.every((locale) => editorialText(locale, item.textKey) !== undefined),
  );
}

export function selectMatchStory(user: UserProfile, person: Person): MatchStory {
  const match = matchUserToPerson(user, person, { breakdownSize: ATTRIBUTE_IDS.length });
  const toStory = (comparison: TraitComparison): TraitStory => ({
    comparison,
    side: zScore(comparison.attributeId, comparison.userScore) >= 0 ? "high" : "low",
    moment: traitMoment(person, comparison.attributeId),
  });
  const measured = (c: TraitComparison) =>
    c.confidence >= MIN_STORY_CONFIDENCE && (user.confidence[c.attributeId] ?? 0) >= MIN_STORY_CONFIDENCE;
  const distance = (c: TraitComparison) => Math.abs(zScore(c.attributeId, c.userScore));

  const unusual = match.closestTraits
    .filter((c) => measured(c) && distance(c) >= UNUSUAL_Z)
    .sort((a, b) => distance(b) - distance(a) || a.attributeId.localeCompare(b.attributeId))
    .map(toStory);
  const leadUnusual = unusual.find((s) => s.moment) ?? unusual[0];
  const fallback = match.closestTraits[0];
  const lead = leadUnusual ?? (fallback ? toStory(fallback) : undefined);

  const shared = unusual
    .filter((s) => s !== lead)
    // Stable sort: within "has a moment" and "has none", distance order is kept.
    .sort((a, b) => Number(b.moment !== undefined) - Number(a.moment !== undefined))
    .slice(0, MAX_SHARED);

  const learn = selectLearnFromSuggestions(match.largestDifferences.filter(measured), 3)
    .map((s) => match.largestDifferences.find((c) => c.attributeId === s.attributeId)!)
    .map(toStory);
  const personFurther = learn.find((s) => s.moment) ?? learn[0];

  const ahead = advantageTraits(match.largestDifferences.filter(measured), 1)[0];
  return {
    lead,
    leadIsOrdinary: leadUnusual === undefined,
    shared,
    personFurther,
    userFurther: ahead ? toStory(ahead) : undefined,
  };
}

/** Everyone within `NEAR_TIE_POINTS` of first place, in ranked order. */
export function nearTies(ranked: readonly RankedMatch[]): RankedMatch[] {
  const first = ranked[0];
  return first ? ranked.slice(1).filter((m) => first.overallMatch - m.overallMatch < NEAR_TIE_POINTS) : [];
}

/** The visitor's most distinctive traits that no earlier part of the page has already used. */
export function selectOwnPattern(user: UserProfile, used: ReadonlySet<AttributeId>, limit = 2): DistinctiveTrait[] {
  return distinctiveTraits(user, ATTRIBUTE_IDS.length)
    .filter((d) => !used.has(d.attributeId))
    .slice(0, limit);
}

/**
 * Themes the visitor may pick to try something, out of the `offered` ones.
 * `first` is the difference the page has just shown, so the theme follows from
 * it; then come the visitor's lower scores on traits where more can plausibly
 * help. If those run out, the next lowest fill the list, so that everyone has a
 * choice. These are offers, not weaknesses, and the copy must keep saying so.
 */
export function selectGrowthThemes(
  user: UserProfile,
  first: AttributeId | undefined,
  offered: ReadonlySet<AttributeId>,
  limit = 3,
): AttributeId[] {
  const others = ATTRIBUTE_IDS.filter(
    (id) =>
      id !== first &&
      offered.has(id) &&
      HELPS_WHEN_HIGHER_SHAPES.has(ATTRIBUTES[id].contributionShape) &&
      (user.confidence[id] ?? 0) >= MIN_STORY_CONFIDENCE &&
      developmentGuide(id) !== undefined,
  ).sort(
    (a, b) =>
      Number((user.scores[a] ?? 50) > GROWTH_SCORE_CEILING) - Number((user.scores[b] ?? 50) > GROWTH_SCORE_CEILING) ||
      zScore(a, user.scores[a]) - zScore(b, user.scores[b]) ||
      a.localeCompare(b),
  );
  return [...(first && offered.has(first) ? [first] : []), ...others].slice(0, limit);
}

export interface MomentSource {
  label: string;
  url: string | undefined;
}

/** Only sources consulted for this item, never the person's whole list. */
export function momentSources(person: Person, item: PersonEditorialItem): MomentSource[] {
  return (item.sourceIds ?? []).flatMap((id) => {
    const source = person.sources.find((s) => s.id === id);
    if (!source) return [];
    // The record behind a source carries research notes; readers get the citation.
    return [{ label: sourceCitation(person.slug, source), url: source.url }];
  });
}
