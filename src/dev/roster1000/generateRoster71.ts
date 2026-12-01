/**
 * ROSTER 71 generator (created by wireRoster.ts). Rendering and the fail-closed promotion checks live in
 * `rosterGeneratorCore.ts`; this file supplies only the literal shipped-slug allowlist (held candidates are
 * deliberately absent) and the header text.
 *
 * Usage: corepack pnpm@10 exec tsx src/dev/roster1000/generateRoster71.ts
 */
import { generateRosterModule } from "./rosterGeneratorCore.js";

const ROSTER_71_SLUGS = [
  "ahn-chang-ho",
  "aletta-jacobs",
  "alexandrine-tinne",
  "alikhan-bukeikhanov",
  "andre-reboucas",
  "apolo-kagwa",
  "cornelia-sorabji",
  "edmonia-lewis",
  "edward-wilmot-blyden",
  "florence-bascom",
  "harriet-quimby",
  "helene-schjerfbeck",
  "ida-kahn",
  "ida-pfeiffer",
  "jamal-al-din-al-afghani",
  "jamsetjee-jejeebhoy",
  "kawanabe-kyosai",
  "li-shanlan",
  "maria-konopnicka",
  "matsuura-takeshiro",
  "namik-kemal",
  "prafulla-chandra-ray",
  "raymonde-de-laroche",
  "teresa-carreno",
  "toru-dutt",
  "wu-lien-teh",
  "yamakawa-sutematsu",
  "zhang-jian",
];

generateRosterModule({
  roster: 71,
  slugs: ROSTER_71_SLUGS,
  intro: "fresh new-candidate cycle",
});
