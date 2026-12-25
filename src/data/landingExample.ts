/**
 * The example result on the landing page. Fixed content, not computed for the
 * visitor: the answers are made up (a simulated answer set) and the page says
 * so. `landingExample.test.ts` replays `token` through the real quiz scoring and
 * matching and fails when any figure here stops being what the site would show.
 */
import type { AttributeId } from "../core/attributes/attributes.js";

export const LANDING_EXAMPLE = {
  token: "quiz_v2.b333c45b345b3c345434a53363a55cd56b5353a3332b2b2332a4545453767635",
  personSlug: "marie-curie",
  match: 93,
  attributeId: "resourcefulness" as AttributeId,
  userScore: 92,
  personScore: 90,
  momentId: "marie-curie-achievement-3",
};

/**
 * People from the match pool whose portraits are in the public domain and light
 * enough that a phone loads under 250 KB of pictures before any scrolling
 * (checked by landing.visual.spec.ts). Phones show the first four.
 */
export const LANDING_PEOPLE = [
  "benjamin-banneker",
  "emmy-noether",
  "wu-zetian",
  "thomas-edison",
  "leonardo-da-vinci",
] as const;
