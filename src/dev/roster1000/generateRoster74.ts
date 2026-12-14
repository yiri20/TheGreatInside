/**
 * ROSTER 74 generator (created by wireRoster.ts). Rendering and the fail-closed promotion checks live in
 * `rosterGeneratorCore.ts`; this file supplies only the literal shipped-slug allowlist (held candidates are
 * deliberately absent) and the header text.
 *
 * Usage: corepack pnpm@10 exec tsx src/dev/roster1000/generateRoster74.ts
 */
import { generateRosterModule } from "./rosterGeneratorCore.js";

const ROSTER_74_SLUGS = [
  "abala-bose",
  "abu-l-qasim-arif-qazvini",
  "asako-hirooka",
  "carl-christian-reindorf",
  "casely-hayford",
  "chika-kuroda",
  "dorabji-tata",
  "eloisa-diaz-insunza",
  "esther-kim-pak",
  "ganga-ram",
  "haji-agus-salim",
  "hattori-kintaro",
  "john-tengo-jabavu",
  "kinue-hitomi",
  "louisa-may-alcott",
  "mary-putnam-jacobi",
  "motoko-hani",
  "mustafa-kamil",
  "niko-pirosmani",
  "sadayakko",
  "sven-hedin",
  "tamaki-miura",
  "tawfiq-canaan",
  "tjong-a-fie",
  "tomitaro-makino",
  "upendranath-brahmachari",
  "vicente-huidobro",
  "yamei-kin",
  "zhang-boling",
];

generateRosterModule({
  roster: 74,
  slugs: ROSTER_74_SLUGS,
  intro: "fresh new-candidate cycle",
});
