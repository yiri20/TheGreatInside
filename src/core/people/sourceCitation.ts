/**
 * What a visitor reads in a profile's source list.
 *
 * A source's `title` is a research record: the citation first, then what was
 * read, how it was checked and how far it was relied on. Those notes stay in
 * the data unchanged. This takes the citation from the front of the record and
 * leaves the working notes out. `sourceCitation.test.ts` runs it over the whole
 * roster; a record it cannot read well gets an entry in `CITATION_OVERRIDES`.
 */
import type { Person } from "../types.js";
import { CITATION_OVERRIDES } from "./sourceCitationOverrides.js";

type PersonSource = Person["sources"][number];

const CLOSERS: Readonly<Record<string, string>> = { "'": "'", '"': '"', "‘": "’", "“": "”", "「": "」", "『": "』", "«": "»" };

/** Phrases that describe the research, not the publication. */
const NOTE =
  /\b(?:re-?)?(?:read|fetched|verified|checked|re-?checked|consulted|retrieved|accessed|downloaded|opened|viewed|seen|quoted|rendered|extracted|transcribed|searched|used|cited|confirmed|located|examined)\b(?! (?:by|before|to|at|aloud|out|with) (?:the )?[A-Z])|\b(?:OCR|HTTP \d|HTTP|API|wbgetentities|WebFetch|wikitext|image info|curl|paywall\w*|subscription wall|subscriber|full[- ]text|in full|text[- ]layer|(?:as |for )?orientation|identity (?:only|match)|not relied|not independent|independent of|only the|first page|abstract (?:only|page)|snippet|excerpts? only|undated|no (?:date|author|byline)|unsigned|page scans?|scan pages?|via (?:a |the )?(?:text|summaris|summariz|web|fetch|search|Wayback|proxy)|Wayback|archived copy|machine[- ]translat\w*|same (?:as|publisher|author)|SHA-?1|scor(?:ed|ing)|corroborat\w*|adversarial|firsthand|first-hand|non-self|self-?(?:source|report\w*|authored)|SELF|ORIENTATION|INDEPENDENT|CONTEMPORARY|CANONICAL|ADVERSARIAL|FIRSTHAND|about [\d,]+ words|[\d,]+ words)\b/;

/** Words after which a full stop does not end a sentence. */
const ABBREVIATION =
  /(?:^|[\s(.'"-])(?:[A-Z]|\p{Lu}|Dr|med|phil|Vol|Vols|No|Nos|Nr|Art|fasc|Th|Ll|Abd|McT|Etc|n\.s|N\.S|Mr|Messrs|Mrs|Ms|St|Sr|Jr|Prof|Rev|Hon|Lt|Col|Capt|Gen|Maj|Sgt|Gov|Sen|Pres|Fr|Bro|ed|eds|trans|transl|tr|vol|vols|no|nos|nr|pp|p|ch|chap|chs|pt|ser|rev|approx|ca|c|cf|et al|al|Inc|Ltd|Co|Corp|Bros|Dept|Univ|vs|v|fol|fols|ff|art|arts|sec|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec|Mt|Ft|Ste|Mme|Mlle|M|Bd|Bull|Proc|Trans|Soc|J|Acad|Sci|Am|Amer|Brit|Hist|Lit|Rom|Eng|Phil|Mag|Quart|Ph|D|U\.S|a\.k\.a|i\.e|e\.g|Ph\.D|b|d|fl|r|n|Nat|Natl|Int|Assoc|Mus|Lib|Gt|Jas|Wm|Chas|Geo|Thos|Edw|Robt|Jos|Benj|Alex)$/u;

function closingQuote(text: string, open: number): number {
  const mark = text[open]!;
  const close = CLOSERS[mark]!;
  let found = -1;
  // ''A quoted phrase' in a title': skip the phrase, then find the title's end.
  if (text[open + 1] === mark && mark === close) {
    const inner = closingQuote(text, open + 1);
    return inner === -1 ? -1 : closingQuote(text, inner);
  }
  for (let i = open + 1; i < text.length; i++) {
    const before = text[i - 1]!;
    const after = text[i + 1] ?? " ";
    if (text[i] === close && !/\s/.test(before) && /[\s,.;:)\]!?—–-]/.test(after)) {
      found = i;
      // Unless it is a plural possessive (players' union), this is the end.
      if (close !== "'" || !/s/.test(before) || !/\s/.test(after) || !/^\s[a-z]/.test(text.slice(i + 1))) return i;
      const next = text.slice(i + 1).search(/'(?=[\s,.;:)\]]|$)/);
      const reopen = text.slice(i + 1).search(/(?:^|[\s(])'(?=\S)/);
      if (next === -1 || (reopen !== -1 && reopen < next)) return i;
    }
  }
  return found;
}

function closingBracket(text: string, open: number): number {
  let depth = 0;
  for (let i = open; i < text.length; i++) {
    if (text[i] === "(" || text[i] === "[") depth++;
    if ((text[i] === ")" || text[i] === "]") && --depth === 0) return i;
  }
  return -1;
}

/** Keeps the parts of `(London: Murray, 1880; read in full)` that cite. */
function citingPart(inside: string): string {
  const kept: string[] = [];
  for (const part of inside.split(/;\s+/)) {
    const clean: string[] = [];
    for (const piece of part.split(/,\s+/)) {
      if (NOTE.test(piece) || /^(?:[a-z]+[\d_-]+[a-z\d_-]*|bub_gb_\S+)$/.test(piece)) break;
      clean.push(piece);
    }
    if (clean.length === 0) break;
    kept.push(clean.join(", "));
    if (clean.length < part.split(/,\s+/).length) break;
  }
  const text = kept.join("; ").trim();
  return text.length > 110 ? "" : text;
}

function tidy(text: string): string {
  return text
    .replace(/\s+/g, " ")
    .replace(/ -- /g, " — ")
    .replace(/\b(?:OWN|OTHERS|CONTEMPORANEOUS)\b/g, (word) => word.toLowerCase())
    .replace(/\s+([,.;:)])/g, "$1")
    .replace(/\(\s*\)/g, "")
    .replace(/(?:[\s,;:–—-]|\s(?:and|with|as|in|on|at|from|via|the|a|an|by|of|for|which|that))+$/u, "")
    .replace(/([^.A-Z])\.$/, "$1")
    .trim();
}

/** Longer citations lose their asides, then their last details. */
const LONGEST = 235;

/** `[start, end]` of every quoted title and bracket, outermost only. */
function wholes(text: string): [number, number][] {
  const spans: [number, number][] = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]!;
    const opens = CLOSERS[ch] && /[\s([—–:-]/.test(text[i - 1] ?? " ") && /\S/.test(text[i + 1] ?? " ");
    const end = ch === "(" || ch === "[" ? closingBracket(text, i) : opens ? closingQuote(text, i) : -1;
    if (end !== -1) {
      spans.push([i, end]);
      i = end;
    }
  }
  return spans;
}

function shorten(citation: string): string {
  let text = citation;
  while (text.length > LONGEST) {
    const aside = wholes(text).filter(([a, b]) => text[a] === "(" && b - a > 45).at(-1);
    if (!aside) break;
    text = tidy(text.slice(0, aside[0]) + text.slice(aside[1] + 1));
  }
  if (text.length <= LONGEST) return text;
  const spans = wholes(text);
  let cut = -1;
  for (const m of text.matchAll(/, |; | — | and | \(/g)) {
    if (m.index > LONGEST) break;
    if (m.index > 40 && !spans.some(([a, b]) => m.index > a && m.index < b)) cut = m.index;
  }
  return cut === -1 ? text : tidy(text.slice(0, cut));
}

/** The citation at the front of a research record. */
export function citationFromRecord(record: string): string {
  const text = record.replace(/\s+/g, " ").trim();
  let out = "";
  let i = 0;
  while (i < text.length) {
    const ch = text[i]!;
    const prev = text[i - 1] ?? " ";
    if (CLOSERS[ch] && /[\s([—–:-]/.test(prev) && /\S/.test(text[i + 1] ?? " ")) {
      const end = closingQuote(text, i);
      if (end !== -1) {
        out += text.slice(i, end + 1);
        i = end + 1;
        continue;
      }
    }
    if (ch === "(" || ch === "[") {
      const end = closingBracket(text, i);
      if (end === -1) break;
      const kept = citingPart(text.slice(i + 1, end));
      if (kept) out += `${ch}${kept}${text[end]}`;
      i = end + 1;
      continue;
    }
    const rest = text.slice(i);
    // A dash starts the notes, unless the publication's title follows it.
    if (/^ (?:--|—|–) /.test(rest) && out.length > 0) {
      const next = rest.replace(/^ \S+ /, "");
      const clause = next.split(/ (?:--|—|–) |[:;.(]\s?|, /)[0]!;
      const bare = out.length < 45 && !/["”]|\S'(?:\s|$)|\(/.test(out);
      if (/^['"‘“]/.test(next) || ((bare || (out.length < 45 && /^[A-Z0-9]/.test(next))) && clause.length < 90 && !NOTE.test(clause))) {
        out += " — ";
        i += rest.length - next.length;
        continue;
      }
      break;
    }
    if (ch === ";") break;
    if (ch === "." && /^\.(?:\s|$)/.test(rest) && !ABBREVIATION.test(out) && !(/[A-Za-z]$/.test(out) && /^\. (?:[a-z]+ \d|\d)/.test(rest)) && !/(?:^|\s)[XVI]+$|\.\.$/.test(out)) break;
    if (ch === ":" && /^: /.test(rest)) {
      // A subtitle runs on to its publication details; notes do not.
      const subtitle =
        /^: ((?:The |An? )?[\p{Lu}\d][^:;()]{2,110}?)(?= \(|, \d{4}|, [\p{Lu}'"]| -- | — |\. |$)/u.exec(rest) ??
        /^: ([\p{Lu}][^:;(),]{2,80}?)(?=: | \d+[(:])/u.exec(rest);
      const quoted = /^: ['"‘“]\S/.test(rest) && !/['"’”]/.test(out.replace(/\w['’]\w/g, ""));
      if (quoted) {
        out += ":";
        i += 1;
        continue;
      }
      if (subtitle && !/[)'"’”\d]$/.test(out) && !NOTE.test(subtitle[1]!) && !NOTE.test(out.split(/, /).at(-1)!)) {
        out += ":";
        i += 1;
        continue;
      }
      break;
    }
    if (ch === "," && /^, /.test(rest)) {
      const clause = /^, ((?:(?! (?:--|—|–) )[^,;:.('"]|\.(?=\S)|(?<=\S)'(?=\S)){0,160})/.exec(rest)![1]!;
      if (NOTE.test(clause)) break;
    }
    if (ch === " " && /^ (?:read|fetched|verified|checked|consulted|accessed|retrieved)\b/.test(rest)) break;
    out += ch;
    i += 1;
  }
  return shorten(tidy(out));
}

/** The line shown in the source list. */
export function sourceCitation(personSlug: string, source: Pick<PersonSource, "id" | "kind" | "title">): string {
  const override = CITATION_OVERRIDES[`${personSlug}/${source.id}`];
  if (override) return override;
  if (source.kind === "wikidata" || source.kind === "wikipedia") {
    const site = source.kind === "wikidata" ? "Wikidata" : "Wikipedia";
    const name = tidy(citationFromRecord(source.title).replace(/\s*\(Q\d+\)/, "").replace(/\bQ\d+\b/, ""));
    return new RegExp(site, "i").test(name) ? name : `${name} — ${site}`;
  }
  return citationFromRecord(source.title);
}
