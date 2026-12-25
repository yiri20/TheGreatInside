/**
 * SHARE CARD CONTENT — share_card_v1
 *
 * Everything a picture for sharing may say, and nothing else. The card is
 * built from this object alone, so what is missing here cannot leak into the
 * picture, its file name or its link: no answers, no result token, no trait
 * list, no scores. One finished sentence about one shared trait is the most it
 * ever says about the visitor.
 *
 * Pure: the browser does the drawing (`src/ui/share/drawShareCard.ts`).
 */
import { personDisplayName, t, type MessageKey } from "../i18n/index.js";
import type { MatchStory } from "../results/storySelection.js";
import type { Locale, Person } from "../types.js";

export const SHARE_CARD_VERSION = "share_card_v1";

export interface ShareCardContent {
  heading: string;
  name: string;
  /** Occupation and years. */
  meta: string;
  /** The one shared trait, as a sentence the visitor could say aloud. */
  line: string;
  /** Shown only when the visitor leaves it on. */
  match: string;
  portrait: { url: string; credit: string } | undefined;
}

/**
 * A portrait may leave the site inside a picture only when nobody's permission
 * or credit line is needed: public domain or CC0, and the person is not living.
 * CC BY and CC BY-SA would need their full credit and terms to travel with every
 * copy, which a picture passed from phone to phone cannot promise. An
 * illustration that is not a likeness would lose the note that says so. A
 * holder's own conditions ("free for non-commercial reuse", a CC BY scan of an
 * old engraving) also rule a portrait out, even when the picture itself is old.
 */
export function portraitMayBeShared(person: Person): boolean {
  const { portrait } = person;
  return (
    !person.isLiving &&
    portrait !== undefined &&
    portrait.kind !== "editorial_nonlikeness" &&
    /^(public domain|cc0)\b/i.test(portrait.license) &&
    !/non-commercial|\bCC BY\b/i.test(portrait.license)
  );
}

/**
 * The shared phrases address the reader ("change your position when the
 * evidence changes"). On a card the visitor is speaking, so English moves from
 * "you" to "we". Korean phrases name no one and need no change.
 */
export function inFirstPerson(phrase: string): string {
  return phrase
    .replace(/\byourself\b/g, "ourselves")
    .replace(/\byour\b/g, "our")
    .replace(/\b(to|of) you\b/g, "$1 us")
    .replace(/\byou\b/g, "we");
}

export function buildShareCard({
  locale,
  person,
  story,
  heading,
  occupation,
  lifespan,
  match,
}: {
  locale: Locale;
  person: Person;
  story: Pick<MatchStory, "lead" | "leadIsOrdinary">;
  heading: string;
  occupation: string | undefined;
  lifespan: string;
  /** Already formatted for the locale. */
  match: string;
}): ShareCardContent {
  const { lead, leadIsOrdinary } = story;
  const line =
    lead && !leadIsOrdinary
      ? t(locale, "share.card.both", {
          phrase: inFirstPerson(t(locale, `story.phrase.${lead.comparison.attributeId}.${lead.side}` as MessageKey)),
        })
      : t(locale, "share.card.ordinary");
  return {
    heading,
    name: personDisplayName(locale, person),
    meta: [occupation, lifespan].filter(Boolean).join(" · "),
    line,
    match: t(locale, "share.card.match", { match }),
    portrait:
      portraitMayBeShared(person) && person.portrait
        ? { url: person.portrait.url, credit: t(locale, "share.card.portrait_credit", { source: person.portrait.source.split(" (")[0]! }) }
        : undefined,
  };
}

/** Says nothing about the visitor or the match. */
export function shareCardFileName(format: "post" | "story"): string {
  return `the-great-inside-${format}.png`;
}
