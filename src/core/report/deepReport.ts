/**
 * DEEP INSIDE: the long report. deep_report_v1
 *
 * Turns a result that has ALREADY been computed into ten chapters of plain text
 * blocks. It reads scores and rankings and never changes them. No generated
 * text: every sentence is written in advance and chosen by rule.
 *
 * What keeps it honest:
 *  - Only people who have died are written about; the reader is told when a
 *    closer match was left out for that reason.
 *  - Every statement about a person's life is an existing sourced moment and
 *    carries a number that leads to chapter 10. A missing moment is reported.
 *  - A moment is told once, so nothing is repeated to look like more.
 *  - `depth` counts sourced, unusual, shared traits across the five closest
 *    people. Below `DEPTH_GATE` the report says so on its first page.
 *
 * Pure and deterministic; the page that shows it lives in `app/`.
 */
import { ATTRIBUTES, ATTRIBUTES_BY_FACET, ATTRIBUTE_IDS, FACETS, type AttributeId } from "../attributes/attributes.js";
import { growthPlan, resolveMentors, type GrowthPlan, type GrowthTheme } from "../growth/growthThemes.js";
import { deepText, type DeepKey } from "../i18n/deepInside.js";
import { deepTraitText } from "../i18n/deepInsideTraits.js";
import { editorialText } from "../i18n/editorial.js";
import { personDisplayName, t, type MessageKey } from "../i18n/index.js";
import { BAND_BOUNDARIES, bandForScore } from "../interpretation/development.js";
import { attributeName, distinctiveTraits } from "../interpretation/rules.js";
import { helpsWhenKey, missingTradeoffCoverage, selectLearnFromSuggestions } from "../interpretation/targetComparison.js";
import { matchUserToPerson, type RankedMatch } from "../matching/similarity.js";
import { selectOppositeProfile } from "../matching/selectors.js";
import { computeResultView } from "../results/resultView.js";
import {
  MIN_STORY_CONFIDENCE,
  momentSources,
  nearTies,
  selectGrowthThemes,
  selectMatchStory,
  traitMoment,
  UNUSUAL_Z,
} from "../results/storySelection.js";
import type { Locale, Person, PersonEditorialItem, TraitComparison, UserProfile } from "../types.js";

export const DEEP_REPORT_VERSION = "deep_report_v1";
/** Sourced shared traits the five closest people must offer together. */
export const DEPTH_GATE = 3;
/** Below this share of the intended questions, a trait counts as measured weakly. */
export const WEAK_CONFIDENCE = 0.75;

export const CHAPTERS = ["short", "pattern", "lives", "part", "setbacks", "others", "opposite", "mentors", "unknown", "sources"] as const;
export type ChapterKey = (typeof CHAPTERS)[number];

export interface TraitRow {
  attributeId: AttributeId;
  name: string;
  place: string;
  score: number;
}
export interface SourceRow {
  n: number;
  label: string;
  url: string | undefined;
  usedFor: string;
}
export type Block =
  | { type: "text"; text: string; tone?: "lead" | "muted" | "notice" }
  | { type: "heading"; text: string }
  | { type: "trait"; name: string; score: number; text: string }
  | { type: "compare"; name: string; userScore: number; personName: string; personScore: number; text?: string }
  | { type: "table"; groups: { name: string; rows: TraitRow[] }[] }
  | { type: "person"; person: Person; name: string; match?: string }
  | { type: "moment"; personName: string; text: string; cites: number[] }
  | { type: "plan"; theme: string; plan: GrowthPlan; end: string }
  | { type: "sources"; rows: SourceRow[] };

export interface DeepReport {
  chapters: { key: ChapterKey; title: string; blocks: Block[] }[];
  depth: number;
  meetsDepth: boolean;
  /** People written about, in order of appearance. */
  people: Person[];
  sources: SourceRow[];
}

type Side = "high" | "low";
const z = (id: AttributeId, score: number) => (score - ATTRIBUTES[id].reference.mean) / ATTRIBUTES[id].reference.sd;

/** Tendencies that often compete, with the side of each that makes them do so. */
export const TENSIONS: readonly (readonly [DeepKey, AttributeId, Side, AttributeId, Side])[] = [
  ["tension.perfect_fast", "perfectionism", "high", "execution_speed", "high"],
  ["tension.perfect_slow", "perfectionism", "high", "execution_speed", "low"],
  ["tension.curious_focus", "curiosity", "high", "deep_focus", "high"],
  ["tension.alone_together", "collaboration", "high", "autonomy_need", "high"],
  ["tension.goal_routine", "achievement_drive", "high", "discipline", "low"],
  ["tension.new_plan", "creative_originality", "high", "planning_orientation", "high"],
  ["tension.own_open", "independent_thinking", "high", "belief_updating", "high"],
  ["tension.own_firm", "independent_thinking", "high", "belief_updating", "low"],
  ["tension.see_wait", "opportunity_sensing", "high", "risk_tolerance", "low"],
  ["tension.wide_deep", "cross_domain_range", "high", "mastery_orientation", "high"],
  ["tension.quiet_dissent", "independent_thinking", "high", "conflict_tolerance", "low"],
  ["tension.act_unled", "proactive_agency", "high", "leadership_drive", "low"],
  ["tension.rival_partner", "collaboration", "high", "competitiveness", "high"],
  ["tension.proof_hunch", "intuitive_synthesis", "high", "analytical_rigor", "high"],
];

export function buildDeepReport(
  user: UserProfile,
  people: readonly Person[],
  themes: readonly GrowthTheme[],
  locale: Locale,
): DeepReport {
  const say = (key: DeepKey, values?: Record<string, string | number>) => deepText(locale, key, values);
  const ui = (key: string) => t(locale, key as MessageKey);
  const trait = (id: AttributeId) => attributeName(locale, id);
  const phrase = (id: AttributeId) => ui(`story.phrase.${id}.${z(id, user.scores[id]) >= 0 ? "high" : "low"}`);
  const nameOf = (person: Person) => personDisplayName(locale, person);
  const percent = (match: RankedMatch) => `${Math.round(match.overallMatch)}%`;
  const list = (items: readonly string[]) => items.join(", ");

  const { results } = computeResultView(user, people);
  const written = results.ranked.filter((m) => !m.person.isLiving);
  const five = written.slice(0, 5);
  const closest = five[0]!;
  const livingAhead = results.ranked.filter((m, i) => m.person.isLiving && i < results.ranked.indexOf(five[2]!)).length;

  /* Bookkeeping: each moment once, each source numbered at first use. */
  const told = new Set<string>();
  const described: Person[] = [];
  const sources: SourceRow[] = [];
  let gaps = 0;
  const meet = (person: Person) => {
    if (!described.includes(person)) described.push(person);
  };
  const momentKey = (person: Person, item: PersonEditorialItem) => `${person.slug}/${item.id}`;
  const fresh = (person: Person, id: AttributeId) => {
    const item = traitMoment(person, id);
    return item && !told.has(momentKey(person, item)) ? item : undefined;
  };
  const tell = (person: Person, item: PersonEditorialItem): Block => {
    told.add(momentKey(person, item));
    meet(person);
    const usedFor = nameOf(person);
    const cites = momentSources(person, item).map(({ label, url }) => {
      const known = sources.find((s) => s.label === label && s.url === url && s.usedFor === usedFor);
      if (known) return known.n;
      sources.push({ n: sources.length + 1, label, url, usedFor });
      return sources.length;
    });
    return { type: "moment", personName: usedFor, text: editorialText(locale, item.textKey)!, cites };
  };

  const measured = (c: TraitComparison) =>
    c.confidence >= MIN_STORY_CONFIDENCE && (user.confidence[c.attributeId] ?? 0) >= MIN_STORY_CONFIDENCE;
  const full = new Map(five.map((m) => [m.personId, matchUserToPerson(user, m.person, { breakdownSize: ATTRIBUTE_IDS.length })]));
  /** Close scores on traits where the reader is away from the middle, furthest first. */
  const unusualShared = (m: RankedMatch) =>
    full
      .get(m.personId)!
      .closestTraits.filter((c) => measured(c) && Math.abs(z(c.attributeId, c.userScore)) >= UNUSUAL_Z)
      .sort(
        (a, b) =>
          Math.abs(z(b.attributeId, b.userScore)) - Math.abs(z(a.attributeId, a.userScore)) || a.attributeId.localeCompare(b.attributeId),
      );
  const depth = five.reduce((n, m) => n + unusualShared(m).filter((c) => traitMoment(m.person, c.attributeId)).length, 0);

  /* ------------------------------------------------ 2. your pattern in full */
  const top = distinctiveTraits(user, 5);
  const inPattern = new Set(top.map((d) => d.attributeId));
  const sideOf = (id: AttributeId): Side => (z(id, user.scores[id]) >= 0 ? "high" : "low");
  const strength = (id: AttributeId, side: Side) => (side === "high" ? 1 : -1) * z(id, user.scores[id]);
  const tensions = TENSIONS.map(([key, a, sideA, b, sideB]) => ({ key, a, b, pull: Math.min(strength(a, sideA), strength(b, sideB)) }))
    .filter((x) => x.pull >= UNUSUAL_Z)
    .sort((x, y) => y.pull - x.pull || x.key.localeCompare(y.key))
    .slice(0, 2);
  const place = (id: AttributeId) => {
    const d = z(id, user.scores[id]);
    return say(d >= 1.5 ? "place.very_high" : d >= 0.5 ? "place.high" : d > -0.5 ? "place.mid" : d > -1.5 ? "place.low" : "place.very_low");
  };
  const traitBlock = (id: AttributeId): Block => ({
    type: "trait",
    name: trait(id),
    score: user.scores[id],
    text: deepTraitText(locale, id, sideOf(id)),
  });
  const pattern: Block[] = [
    { type: "text", text: say("pattern.intro") },
    ...top.map((d) => traitBlock(d.attributeId)),
    { type: "heading", text: say("pattern.pull") },
    ...(tensions.length > 0
      ? tensions.flatMap((x): Block[] => [
          { type: "text", text: `${trait(x.a)} · ${trait(x.b)}`, tone: "muted" },
          { type: "text", text: say(x.key) },
        ])
      : [{ type: "text", text: say("pattern.pull_none", { count: TENSIONS.length }) } as Block]),
    { type: "heading", text: say("pattern.all") },
    { type: "text", text: say("pattern.all_intro"), tone: "muted" },
    {
      type: "table",
      groups: FACETS.map((facet) => ({
        name: ui(`facet.${facet}`),
        rows: ATTRIBUTES_BY_FACET[facet].map((id) => ({ attributeId: id, name: trait(id), place: place(id), score: user.scores[id] })),
      })),
    },
  ];

  /* ---------------------------------------------- 3. three lives beside yours */
  const lives: Block[] = [{ type: "text", text: say("lives.intro") }];
  if (livingAhead > 0)
    lives.push({ type: "text", tone: "muted", text: livingAhead === 1 ? say("lives.living_one") : say("lives.living", { count: livingAhead }) });
  const openings = new Set<AttributeId>();
  for (const m of five.slice(0, 3)) {
    meet(m.person);
    lives.push({ type: "person", person: m.person, name: nameOf(m.person), match: say("lives.match", { match: percent(m) }) });
    const shared = unusualShared(m);
    const sourced = shared.filter((c) => fresh(m.person, c.attributeId));
    const chosen = [
      ...sourced.filter((c) => !openings.has(c.attributeId)),
      ...sourced.filter((c) => openings.has(c.attributeId)),
      ...shared.filter((c) => !sourced.includes(c)),
    ].slice(0, 2);
    if (chosen.length === 0) lives.push({ type: "text", text: say("lives.ordinary", { person: nameOf(m.person) }) });
    for (const c of chosen) {
      openings.add(c.attributeId);
      lives.push({
        type: "compare",
        name: trait(c.attributeId),
        userScore: c.userScore,
        personName: nameOf(m.person),
        personScore: c.personScore,
        text: say("lives.shares", { phrase: phrase(c.attributeId) }),
      });
      const item = fresh(m.person, c.attributeId);
      if (item) lives.push(tell(m.person, item));
      else {
        gaps++;
        lives.push({ type: "text", tone: "muted", text: say("lives.no_moment") });
      }
    }
    const weakest = [...FACETS].filter((f) => m.facetMatches[f] > 0).sort((a, b) => m.facetMatches[a] - m.facetMatches[b])[0];
    if (weakest) lives.push({ type: "text", tone: "muted", text: say("lives.weakest", { facet: ui(`facet.${weakest}`) }) });
  }
  lives.push({ type: "heading", text: say("lives.more") });
  for (const m of five.slice(3)) {
    meet(m.person);
    const c = unusualShared(m).find((x) => fresh(m.person, x.attributeId));
    if (!c) {
      lives.push({ type: "text", text: say("lives.more_none", { person: nameOf(m.person), match: percent(m) }) });
      continue;
    }
    lives.push({ type: "person", person: m.person, name: nameOf(m.person), match: say("lives.match", { match: percent(m) }) });
    lives.push({ type: "text", text: say("lives.shares", { phrase: phrase(c.attributeId) }) });
    lives.push(tell(m.person, fresh(m.person, c.attributeId)!));
  }

  /* -------------------------------------------------- 4. where you part ways */
  const part: Block[] = [{ type: "text", text: say("part.intro") }];
  const discussed = new Set<AttributeId>();
  const noTradeoff = new Set(missingTradeoffCoverage());
  for (const m of five.slice(0, 3)) {
    const differences = full.get(m.personId)!.largestDifferences.filter(measured);
    const learn = selectLearnFromSuggestions(differences, ATTRIBUTE_IDS.length).filter((s) => !discussed.has(s.attributeId));
    const further = learn.find((s) => fresh(m.person, s.attributeId)) ?? learn[0];
    const ahead = differences.find((c) => c.delta < 0 && !discussed.has(c.attributeId) && !noTradeoff.has(c.attributeId));
    if (!further && !ahead) {
      part.push({ type: "text", text: say("part.even", { person: nameOf(m.person) }) });
      continue;
    }
    part.push({ type: "person", person: m.person, name: nameOf(m.person) });
    if (further) {
      const id = further.attributeId;
      discussed.add(id);
      part.push({
        type: "compare",
        name: say("part.person_further", { person: nameOf(m.person), trait: trait(id) }),
        userScore: further.userScore,
        personName: nameOf(m.person),
        personScore: further.targetScore,
        text: ui(helpsWhenKey(id)),
      });
      const item = fresh(m.person, id);
      if (item) part.push(tell(m.person, item));
      else if (!traitMoment(m.person, id)) {
        gaps++;
        part.push({ type: "text", tone: "muted", text: say("part.no_moment") });
      }
      if (further.userScore <= BAND_BOUNDARIES.lowMax && further.guide.cautionKeys[0])
        part.push({ type: "text", text: `${say("part.keep")}: ${ui(further.guide.cautionKeys[0])}` });
    }
    if (ahead) {
      discussed.add(ahead.attributeId);
      part.push({
        type: "compare",
        name: say("part.you_further", { trait: trait(ahead.attributeId) }),
        userScore: ahead.userScore,
        personName: nameOf(m.person),
        personScore: ahead.personScore,
        text: ui(`dontcopy.tradeoff.${ahead.attributeId}`),
      });
    }
  }

  /* ---------------------------------------- 5 and 6. two pairs of tendencies */
  const pair = (heading: DeepKey, a: AttributeId, b: AttributeId): Block[] => {
    const middling = [a, b].filter((id) => Math.abs(z(id, user.scores[id])) < 0.5);
    const letter = (id: AttributeId) => (sideOf(id) === "high" ? "h" : "l");
    return [
      { type: "heading", text: say(heading) },
      { type: "text", tone: "muted", text: `${trait(a)} ${Math.round(user.scores[a])} · ${trait(b)} ${Math.round(user.scores[b])}` },
      { type: "text", text: say(`${heading}.${letter(a)}${letter(b)}` as DeepKey) },
      ...(middling.length > 0
        ? [{ type: "text", tone: "muted", text: say("quad.mid", { traits: list(middling.map(trait)) }) } as Block]
        : []),
    ];
  };
  const oneOfFive = (heading: DeepKey, none: DeepKey, ids: readonly AttributeId[]): Block[] => {
    const best = five
      .flatMap((m) =>
        ids.flatMap((id) => {
          const own = m.person.attributes.find((x) => x.attributeId === id);
          return own && fresh(m.person, id) ? [{ m, id, gap: Math.abs(own.score - user.scores[id]) }] : [];
        }),
      )
      .sort((x, y) => x.gap - y.gap || x.m.person.slug.localeCompare(y.m.person.slug))[0];
    return [
      { type: "heading", text: say(heading) },
      ...(best
        ? [
            { type: "text", tone: "muted", text: `${nameOf(best.m.person)} · ${trait(best.id)}` } as Block,
            tell(best.m.person, fresh(best.m.person, best.id)!),
          ]
        : [{ type: "text", tone: "muted", text: say(none) } as Block]),
    ];
  };
  const setbacks: Block[] = [
    { type: "text", text: say("setbacks.intro") },
    ...pair("setbacks.hold", "persistence", "adaptability"),
    ...pair("setbacks.unsure", "ambiguity_tolerance", "decisiveness"),
    ...oneOfFive("setbacks.moment", "setbacks.no_moment", ["persistence", "adaptability", "ambiguity_tolerance", "decisiveness"]),
    { type: "text", tone: "muted", text: say("setbacks.note") },
  ];
  const others: Block[] = [
    { type: "text", text: say("others.intro") },
    ...pair("others.room", "collaboration", "social_assertiveness"),
    ...pair("others.friction", "conflict_tolerance", "persuasiveness"),
    ...(inPattern.has("leadership_drive") ? [] : [{ type: "heading", text: say("others.lead") } as Block, traitBlock("leadership_drive")]),
    ...oneOfFive("others.moment", "others.no_moment", [
      "collaboration",
      "social_assertiveness",
      "conflict_tolerance",
      "persuasiveness",
      "leadership_drive",
    ]),
  ];

  /* ------------------------------------------------------- 7. your opposite */
  const far = selectOppositeProfile(written)!;
  meet(far.person);
  const farDifferences = matchUserToPerson(user, far.person, { breakdownSize: ATTRIBUTE_IDS.length }).largestDifferences.filter(measured);
  const farSourced = farDifferences.find((c) => fresh(far.person, c.attributeId));
  const farShown = [...new Set([...farDifferences.slice(0, 2), ...(farSourced ? [farSourced] : farDifferences.slice(2, 3))])];
  const opposite: Block[] = [
    { type: "text", text: say("opposite.intro", { person: nameOf(far.person) }) },
    ...(results.opposite?.person.isLiving ? [{ type: "text", tone: "muted", text: say("opposite.living") } as Block] : []),
    { type: "person", person: far.person, name: nameOf(far.person), match: say("lives.match", { match: percent(far) }) },
    { type: "heading", text: say("opposite.widest") },
    ...farShown.map(
      (c): Block => ({
        type: "compare",
        name: trait(c.attributeId),
        userScore: c.userScore,
        personName: nameOf(far.person),
        personScore: c.personScore,
      }),
    ),
    { type: "heading", text: say("opposite.record") },
    farSourced
      ? tell(far.person, fresh(far.person, farSourced.attributeId)!)
      : { type: "text", tone: "muted", text: say("opposite.no_moment") },
    { type: "heading", text: say("opposite.question") },
    { type: "text", text: say("opposite.question_text") },
  ];

  /* ------------------------------------------- 8. three mentors, three plans */
  const story = selectMatchStory(user, closest.person);
  const offered = new Set(themes.map((th) => th.attributeId));
  const chosenThemes = selectGrowthThemes(user, story.personFurther?.comparison.attributeId, offered);
  const mentors: Block[] = [
    { type: "text", text: say("mentors.intro") },
    { type: "text", tone: "muted", text: say("mentors.outside") },
  ];
  for (const id of chosenThemes) {
    const candidates = resolveMentors(themes.find((th) => th.attributeId === id)!, people);
    const unmet = candidates.filter((c) => !described.includes(c.person));
    // The free result opens with the first listed person; the report brings another.
    const mentor = unmet.find((c) => c !== candidates[0]) ?? unmet[0] ?? candidates[0]!;
    mentors.push({ type: "heading", text: trait(id) });
    mentors.push({ type: "text", text: `${ui(`attribute.description.${id}`)} ${ui(helpsWhenKey(id))}` });
    mentors.push({ type: "person", person: mentor.person, name: nameOf(mentor.person) });
    mentors.push(tell(mentor.person, mentor.moment));
    mentors.push({
      type: "plan",
      theme: trait(id),
      plan: growthPlan(locale, id, bandForScore(user.scores[id])),
      end: ui("growth.plan.end_text"),
    });
  }
  mentors.push({ type: "text", tone: "muted", text: ui("growth.limits.text") });

  /* ------------------------------------------------------ 9. what we don't know */
  const byConfidence = [...ATTRIBUTE_IDS].sort((a, b) => (user.confidence[a] ?? 0) - (user.confidence[b] ?? 0) || a.localeCompare(b));
  const weak = byConfidence.filter((id) => (user.confidence[id] ?? 0) < WEAK_CONFIDENCE);
  const ties = nearTies(written);
  const thinnest = [...described].sort((a, b) => a.overallProfileConfidence - b.overallProfileConfidence || a.slug.localeCompare(b.slug))[0]!;
  const unknown: Block[] = [
    { type: "text", text: say("unknown.intro") },
    { type: "heading", text: say("unknown.weak") },
    {
      type: "text",
      text: weak.length > 0
        ? say("unknown.weak_text", { traits: list(weak.map(trait)) })
        : say("unknown.weak_none", { traits: list(byConfidence.slice(0, 3).map(trait)) }),
    },
    { type: "heading", text: say("unknown.answers") },
    { type: "text", text: say("unknown.answers_text") },
    { type: "heading", text: say("unknown.ties") },
    {
      type: "text",
      text: ties.length > 0
        ? say("unknown.ties_text", { people: list(ties.map((m) => nameOf(m.person))), person: nameOf(closest.person) })
        : say("unknown.ties_none", { person: nameOf(closest.person) }),
    },
    { type: "heading", text: say("unknown.people") },
    { type: "text", text: say("unknown.people_text") },
    { type: "text", text: say("unknown.record", { count: described.length, person: nameOf(thinnest) }) },
    { type: "heading", text: say("unknown.gaps") },
    { type: "text", text: gaps > 0 ? say("unknown.gaps_text", { count: gaps }) : say("unknown.gaps_none") },
    { type: "heading", text: say("unknown.not") },
    { type: "text", text: say("unknown.not_text") },
  ];

  /* ---------------------------------------------------- 1. the short version */
  const lead = unusualShared(closest)[0];
  // The next two things that stand out, without repeating the one just named.
  const [first, second] = top.map((d) => d.attributeId).filter((id) => id !== lead?.attributeId);
  const meetsDepth = depth >= DEPTH_GATE;
  const tension = tensions[0];
  const short: Block[] = [
    ...(meetsDepth ? [] : [{ type: "text", tone: "notice", text: say("depth.short") } as Block]),
    { type: "text", tone: "lead", text: say("short.closest", { person: nameOf(closest.person), match: percent(closest) }) },
    ...(results.ranked[0]!.person.isLiving ? [{ type: "text", tone: "muted", text: say("short.living") } as Block] : []),
    { type: "text", text: lead ? say("short.shared", { phrase: phrase(lead.attributeId) }) : say("short.shared_none") },
    { type: "text", text: say("short.stands_out", { first: phrase(first!), second: phrase(second!) }) },
    { type: "text", text: tension ? say("short.tension", { first: phrase(tension.a), second: phrase(tension.b) }) : say("short.no_tension") },
    ...(chosenThemes[0] ? [{ type: "text", text: say("short.try", { theme: trait(chosenThemes[0]) }) } as Block] : []),
    { type: "heading", text: say("short.how") },
    { type: "text", text: say("short.how_text") },
  ];

  const body: Record<ChapterKey, Block[]> = {
    short,
    pattern,
    lives,
    part,
    setbacks,
    others,
    opposite,
    mentors,
    unknown,
    sources: [{ type: "text", text: say("sources.intro") }, { type: "sources", rows: sources }],
  };
  return {
    chapters: CHAPTERS.map((key) => ({ key, title: say(`ch.${key}`), blocks: body[key] })),
    depth,
    meetsDepth,
    people: described,
    sources,
  };
}

/** Everything a reader reads, one passage per entry. For word counts and tests. */
export function reportPassages(report: DeepReport): string[] {
  return report.chapters.flatMap(({ title, blocks }) => [
    title,
    ...blocks.flatMap((b): string[] => {
      switch (b.type) {
        case "text":
        case "heading":
          return [b.text];
        case "trait":
          return [b.name, b.text];
        case "compare":
          return b.text ? [b.name, b.text] : [b.name];
        case "table":
          return b.groups.flatMap((g) => [g.name, ...g.rows.map((r) => `${r.name} ${r.place}`)]);
        case "person":
          return b.match ? [b.name, b.match] : [b.name];
        case "moment":
          return [b.text];
        case "plan":
          return [b.plan.weekOne, b.plan.weekTwo, b.end, b.plan.caution];
        case "sources":
          return b.rows.map((r) => r.label);
      }
    }),
  ]);
}
