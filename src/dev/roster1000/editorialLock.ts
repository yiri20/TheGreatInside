/**
 * EDITORIAL LOCK -- proves that what shipped is what was locked.
 *
 * Roster70 wired before one researcher had finished revising: stale prose and a stale factual correction reached the
 * generated files and no test noticed, because roster audits compare row values, not prose or sources. This tool
 *
 *   lock    hashes the candidate files, editorial drafts and portraits a roster is locked on;
 *   verify  re-hashes them, compares every wired editorial string, editorial source reference and Korean name with the
 *           locked drafts, and compares the generated roster module with a fresh rendering of the locked candidates.
 *
 * Usage:
 *   tsx src/dev/roster1000/editorialLock.ts lock   --roster N --slugs a,b --drafts-dir DIR --out LOCK.json
 *   tsx src/dev/roster1000/editorialLock.ts verify --roster N --shipped a,b --drafts-dir DIR --lock LOCK.json
 *
 * Read-only apart from the lock file. Dev tooling: nothing under app/ or src/core imports it.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { PersonEditorial, PersonEditorialItem } from "../../core/types.js";
import { renderRosterModule, loadRosterCandidates } from "./rosterGeneratorCore.js";
import { buildEditorialArtifacts, type CandidateFacts, type DraftItem, type EditorialDraft } from "./wireRosterCore.js";

/** Content hash that ignores line-ending style, so a checkout's CRLF conversion is not a change. */
export function contentHash(content: Buffer, isText: boolean): string {
  const bytes = isText ? Buffer.from(content.toString("utf8").split("\r\n").join("\n"), "utf8") : content;
  return createHash("sha256").update(bytes).digest("hex");
}

export interface LockEntry {
  path: string;
  sha256: string;
}

/** Problems for every locked file that is now missing or different. `read` returns null for a missing file. */
export function diffLock(entries: readonly LockEntry[], read: (path: string) => Buffer | null): string[] {
  const problems: string[] = [];
  for (const entry of entries) {
    const content = read(entry.path);
    if (content === null) problems.push(`locked file is missing: ${entry.path}`);
    else if (contentHash(content, entry.path.endsWith(".json")) !== entry.sha256) problems.push(`locked file changed: ${entry.path}`);
  }
  return problems;
}

export interface WiredEditorial {
  en: Readonly<Record<string, string>>;
  ko: Readonly<Record<string, string>>;
  persons: Readonly<Record<string, PersonEditorial>>;
  koreanName: (slug: string) => string | undefined;
}

const SECTIONS = [
  { field: "achievements", idLabel: "achievement", keyLabel: "achievement" },
  { field: "moments", idLabel: "moment", keyLabel: "moment" },
  { field: "turningPoints", idLabel: "turning-point", keyLabel: "turning_point" },
] as const;

function expectedItem(slug: string, section: (typeof SECTIONS)[number], draft: DraftItem, n: number): PersonEditorialItem {
  return {
    id: `${slug}-${section.idLabel}-${n}`,
    textKey: `${slug}.${section.keyLabel}.${n}`,
    ...(draft.interpretationEn !== undefined
      ? {
          interpretationKey: `${slug}.interpretation.${section.keyLabel}.${n}`,
          attributeId: draft.attributeId as NonNullable<PersonEditorialItem["attributeId"]>,
        }
      : {}),
    sourceIds: draft.sourceIds,
  };
}

const stable = (item: PersonEditorialItem | undefined) =>
  item === undefined
    ? "absent"
    : JSON.stringify([item.id, item.textKey, item.interpretationKey ?? null, item.attributeId ?? null, item.sourceIds ?? []]);

/**
 * Every difference between the locked drafts and the wired app text. `allowedExtraKeys` names editorial keys added
 * deliberately outside the wiring tool (a Complexities entry); any other unexpected key for a person is a problem.
 */
export function compareDraftsWithWired(
  drafts: readonly EditorialDraft[],
  facts: ReadonlyMap<string, CandidateFacts>,
  wired: WiredEditorial,
  allowedExtraKeys: ReadonlySet<string> = new Set(),
): string[] {
  const problems: string[] = [];
  const expected = buildEditorialArtifacts(drafts, facts);
  for (const [locale, entries] of [["en", expected.en], ["ko", expected.ko]] as const) {
    const table = wired[locale];
    for (const { key, text } of entries) {
      if (table[key] !== text) problems.push(`${locale} ${key}: wired text ${key in table ? "differs from" : "is missing, expected by"} the draft`);
    }
    const expectedKeys = new Set(entries.map((e) => e.key));
    for (const draft of drafts) {
      for (const key of Object.keys(table)) {
        if (key.startsWith(`${draft.slug}.`) && !expectedKeys.has(key) && !allowedExtraKeys.has(key)) {
          problems.push(`${locale} ${key}: wired but not in the draft`);
        }
      }
    }
  }
  for (const { slug, name } of expected.koreanNames) {
    if (wired.koreanName(slug) !== name) problems.push(`${slug}: wired Korean name ${wired.koreanName(slug)} differs from candidate ${name}`);
  }
  for (const draft of drafts) {
    const person = wired.persons[draft.slug];
    if (!person) {
      problems.push(`${draft.slug}: no PERSON_EDITORIAL block`);
      continue;
    }
    for (const section of SECTIONS) {
      const want = (draft[section.field] ?? []).map((item, i) => expectedItem(draft.slug, section, item, i + 1));
      const have = person[section.field] ?? [];
      for (let i = 0; i < Math.max(want.length, have.length); i += 1) {
        if (stable(want[i]) !== stable(have[i])) problems.push(`${draft.slug} ${section.field}[${i}]: wired entry differs from the draft`);
      }
    }
  }
  return problems;
}

/* ------------------------------------------------------------------ command line */

function arg(argv: readonly string[], name: string): string {
  const at = argv.indexOf(name);
  const value = at >= 0 ? argv[at + 1] : undefined;
  if (value === undefined) throw new Error(`missing ${name}`);
  return value;
}

interface LockedCandidate {
  sources?: Array<{ id: string }>;
  rows?: Record<string, unknown>;
  localization?: { displayNames?: Record<string, string> };
  portrait?: { url?: string };
}

function readCandidate(root: string, slug: string): LockedCandidate {
  return JSON.parse(readFileSync(join(root, `data-pipeline/candidates/${slug}.json`), "utf8")) as LockedCandidate;
}

async function main(argv: readonly string[]): Promise<number> {
  const command = argv[0];
  const root = process.cwd();
  const roster = Number(arg(argv, "--roster"));
  const draftsDir = resolve(arg(argv, "--drafts-dir"));
  if (command === "lock") {
    const entries: LockEntry[] = [];
    const add = (path: string) => entries.push({ path, sha256: contentHash(readFileSync(resolve(root, path)), path.endsWith(".json")) });
    for (const slug of arg(argv, "--slugs").split(",")) {
      add(`data-pipeline/candidates/${slug}.json`);
      const draft = join(draftsDir, `${slug}.json`);
      if (existsSync(draft)) add(draft);
      const url = readCandidate(root, slug).portrait?.url;
      if (url && existsSync(join(root, "public", url))) add(`public${url}`);
    }
    writeFileSync(arg(argv, "--out"), JSON.stringify({ roster, entries }, null, 1));
    console.log(`locked ${entries.length} files for roster ${roster}`);
    return 0;
  }
  if (command !== "verify") throw new Error("first argument must be lock or verify");

  const lock = JSON.parse(readFileSync(arg(argv, "--lock"), "utf8")) as { roster: number; entries: LockEntry[] };
  const shipped = arg(argv, "--shipped").split(",");
  const problems = diffLock(lock.entries, (path) => (existsSync(resolve(root, path)) ? readFileSync(resolve(root, path)) : null));

  const drafts = shipped.map((slug) => JSON.parse(readFileSync(join(draftsDir, `${slug}.json`), "utf8")) as EditorialDraft);
  const facts = new Map<string, CandidateFacts>(
    shipped.map((slug) => {
      const c = readCandidate(root, slug);
      return [
        slug,
        { slug, sourceIds: (c.sources ?? []).map((s) => s.id), rowAttributeIds: Object.keys(c.rows ?? {}), koreanName: c.localization?.displayNames?.["ko-KR"] },
      ];
    }),
  );
  const { EDITORIAL_EN, EDITORIAL_KO } = await import("../../core/i18n/editorial.js");
  const { PERSON_EDITORIAL } = await import("../../data/people/editorial.js");
  const { tOptional } = await import("../../core/i18n/index.js");
  const allowedAt = argv.indexOf("--allowed-extra-keys");
  const allowed = new Set(allowedAt >= 0 ? argv[allowedAt + 1]!.split(",") : []);
  problems.push(
    ...compareDraftsWithWired(
      drafts,
      facts,
      { en: EDITORIAL_EN, ko: EDITORIAL_KO, persons: PERSON_EDITORIAL, koreanName: (slug) => tOptional("ko-KR", `person.name.${slug}`) },
      allowed,
    ),
  );

  // Sources, rows, rationales and portrait fields: the checked-in module must equal a fresh rendering.
  const modulePath = join(root, `src/data/people/roster${roster}.ts`);
  const candidates = loadRosterCandidates({ roster, slugs: shipped, root });
  const wiredModule = readFileSync(modulePath, "utf8").split("\r\n").join("\n");
  const rendered = renderRosterModule(candidates, { roster, slugs: shipped, root });
  const body = (src: string) => src.slice(src.indexOf("const seeds: PersonSeed[]"));
  if (body(wiredModule) !== body(rendered)) problems.push(`src/data/people/roster${roster}.ts differs from a fresh rendering of the locked candidates`);
  if (candidates.length !== shipped.length) problems.push(`only ${candidates.length} of ${shipped.length} shipped candidates are promotable`);

  for (const p of problems) console.log(`PROBLEM ${p}`);
  console.log(`verified ${lock.entries.length} locked files and ${shipped.length} shipped people: ${problems.length} problem(s)`);
  return problems.length === 0 ? 0 : 1;
}

if (process.argv[1] && /editorialLock\.(ts|js)$/.test(process.argv[1])) {
  main(process.argv.slice(2)).then(
    (code) => {
      process.exitCode = code;
    },
    (error: unknown) => {
      console.error(error instanceof Error ? error.message : String(error));
      process.exitCode = 1;
    },
  );
}
