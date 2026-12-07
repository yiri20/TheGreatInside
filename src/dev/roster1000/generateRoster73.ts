/**
 * ROSTER 73 generator (created by wireRoster.ts). Rendering and the fail-closed promotion checks live in
 * `rosterGeneratorCore.ts`; this file supplies only the literal shipped-slug allowlist (held candidates are
 * deliberately absent) and the header text.
 *
 * Usage: corepack pnpm@10 exec tsx src/dev/roster1000/generateRoster73.ts
 */
import { generateRosterModule } from "./rosterGeneratorCore.js";

const ROSTER_73_SLUGS = [
  "alice-hamilton",
  "alice-masaryk",
  "amy-beach",
  "amy-johnson",
  "bert-williams",
  "bhikaiji-cama",
  "carter-g-woodson",
  "christina-rossetti",
  "delia-akeley",
  "elsie-inglis",
  "henry-ossawa-tanner",
  "hermila-galindo",
  "hilma-af-klint",
  "isadora-duncan",
  "ishikawa-takuboku",
  "jack-johnson",
  "jane-digby",
  "kishida-toshiko",
  "lewis-latimer",
  "lottie-dod",
  "lucretia-mott",
  "marie-stopes",
  "millicent-fawcett",
  "miyazawa-kenji",
  "paul-laurence-dunbar",
  "princess-isabel-of-brazil",
  "tsuda-sen",
  "verney-lovett-cameron",
];

generateRosterModule({
  roster: 73,
  slugs: ROSTER_73_SLUGS,
  intro: "fresh new-candidate cycle",
});
