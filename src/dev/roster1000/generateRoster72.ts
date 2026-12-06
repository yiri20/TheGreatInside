/**
 * ROSTER 72 generator (created by wireRoster.ts). Rendering and the fail-closed promotion checks live in
 * `rosterGeneratorCore.ts`; this file supplies only the literal shipped-slug allowlist (held candidates are
 * deliberately absent) and the header text.
 *
 * Usage: corepack pnpm@10 exec tsx src/dev/roster1000/generateRoster72.ts
 */
import { generateRosterModule } from "./rosterGeneratorCore.js";

const ROSTER_72_SLUGS = [
  "alice-milliat",
  "anna-ancher",
  "anna-botsford-comstock",
  "anna-julia-cooper",
  "annie-turnbo-malone",
  "antenor-firmin",
  "bertha-von-suttner",
  "charlotte-maxeke",
  "eleanor-ormerod",
  "elizabeth-garrett-anderson",
  "ellen-swallow-richards",
  "florence-mills",
  "frances-harper",
  "granville-t-woods",
  "halide-edib-adivar",
  "hassanein-bey",
  "hoda-shaarawi",
  "ira-aldridge",
  "lady-anne-blunt",
  "leonardo-torres-quevedo",
  "mahmud-tarzi",
  "masaoka-shiki",
  "mongkut",
  "paula-modersohn-becker",
  "ranjitsinhji",
  "sahachiro-hata",
  "sutan-sjahrir",
  "suzanne-valadon",
  "yoshioka-yayoi",
];

generateRosterModule({
  roster: 72,
  slugs: ROSTER_72_SLUGS,
  intro: "fresh new-candidate cycle",
});
