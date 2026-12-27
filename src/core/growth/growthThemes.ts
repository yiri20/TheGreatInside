/**
 * GROWTH THEMES: one idea to try, with people whose record shows it.
 *
 * The advice is the existing development guidance, which belongs to traits and
 * not to people. A mentor adds one sourced moment and nothing else: no score, no
 * match, no claim that the method caused the outcome. Pure and deterministic.
 */
import type { AttributeId } from "../attributes/attributes.js";
import { t, type MessageKey } from "../i18n/index.js";
import { developmentGuide, type ScoreBand } from "../interpretation/development.js";
import { attributeName } from "../interpretation/rules.js";
import type { Locale, Person, PersonEditorialItem } from "../types.js";

export interface MentorEntry {
  personSlug: string;
  momentId: string;
}
export interface GrowthTheme {
  attributeId: AttributeId;
  mentors: readonly MentorEntry[];
}
export interface Mentor {
  person: Person;
  moment: PersonEditorialItem;
}

/** The listed people with their moment. An entry that no longer resolves is left out, and a test fails. */
export function resolveMentors(theme: GrowthTheme, people: readonly Person[]): Mentor[] {
  return theme.mentors.flatMap(({ personSlug, momentId }) => {
    const person = people.find((p) => p.slug === personSlug);
    const e = person?.editorial;
    const moment = [...(e?.moments ?? []), ...(e?.turningPoints ?? []), ...(e?.achievements ?? [])].find((i) => i.id === momentId);
    return person && moment ? [{ person, moment }] : [];
  });
}

/**
 * One mentor and "someone else who did this". People the visitor has already met
 * on the page come last, and the second person works in another field.
 */
export function mentorPair(mentors: readonly Mentor[], seen: ReadonlySet<string>): Mentor[] {
  const order = [...mentors.filter((m) => !seen.has(m.person.slug)), ...mentors.filter((m) => seen.has(m.person.slug))];
  const first = order[0];
  if (!first) return [];
  const second = order.find((m) => m !== first && m.person.fieldIds[0] !== first.person.fieldIds[0]) ?? order[1];
  return second ? [first, second] : [first];
}

export interface GrowthPlan {
  weekOne: string;
  weekTwo: string;
  caution: string;
}

/** Two weeks from the two existing experiments for this trait and starting point. */
export function growthPlan(locale: Locale, id: AttributeId, band: ScoreBand): GrowthPlan {
  const guide = developmentGuide(id)![band];
  const text = (key: string | undefined) => t(locale, key as MessageKey);
  return { weekOne: text(guide.experimentKeys[0]), weekTwo: text(guide.experimentKeys[1]), caution: text(guide.cautionKeys[0]) };
}

/** The plan as plain text for the clipboard. It holds no score, answer or result link. */
export function growthPlanText(locale: Locale, id: AttributeId, plan: GrowthPlan, themeUrl: string): string {
  return [
    t(locale, "growth.plan.copy_title", { theme: attributeName(locale, id) }),
    "",
    `${t(locale, "growth.plan.week_one")}: ${plan.weekOne}`,
    `${t(locale, "growth.plan.week_two")}: ${plan.weekTwo}`,
    `${t(locale, "growth.plan.end")}: ${t(locale, "growth.plan.end_text")}`,
    "",
    `${t(locale, "compare.learn.watch_for")} ${plan.caution}`,
    "",
    themeUrl,
  ].join("\n");
}
