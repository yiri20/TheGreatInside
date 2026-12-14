import { readdirSync, statSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
// Usage: node sizes.mjs <label=built-checkout-dir> [...]
const trees = Object.fromEntries(process.argv.slice(2).map((a) => a.split("=")));
const walk = (d) => { let out = []; for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) out = out.concat(walk(p)); else out.push([p, statSync(p).size]); } return out; };
const sum = (l) => l.reduce((a, [, s]) => a + s, 0);
for (const [k, r] of Object.entries(trees)) {
  const next = walk(join(r, ".next"));
  const rel = (p) => p.slice(join(r, ".next").length + 1).replaceAll("\\", "/");
  const top = {}; for (const [p, s] of next) { const t = rel(p).split("/")[0]; top[t] = (top[t] ?? 0) + s; }
  const portraits = walk(join(r, "public/portraits")).map(([, s]) => s).sort((a, b) => a - b);
  const files = walk(join(r, "public/portraits"));
  const hashes = new Set(files.map(([p]) => createHash("sha256").update(readFileSync(p)).digest("hex")));
  const chunks = walk(join(r, ".next/static/chunks")).filter(([p]) => p.endsWith(".js")).map(([p, s]) => { const b = readFileSync(p); const t = b.toString("utf8"); return { name: rel(p).split("/").slice(2).join("/"), raw: s, gz: gzipSync(b, { level: 9 }).length, hasIndex: t.includes("leonardo-da-vinci") && t.includes("fieldIds"), sources: (t.match(/doNotCopy|rationale|"?sources"?:\[/g) || []).length }; });
  const idx = chunks.filter((c) => c.hasIndex).sort((a, b) => b.raw - a.raw);
  const src = walk(join(r, "src"));
  const f = (p) => statSync(join(r, p)).size;
  console.log(JSON.stringify({ tree: k, nextTotal: sum(next), top, html: next.filter(([p]) => p.endsWith(".html")).length, deployish: sum(next.filter(([p]) => !rel(p).startsWith("cache/"))) , portraits: { n: portraits.length, total: portraits.reduce((a, b) => a + b, 0), median: portraits[Math.floor(portraits.length / 2)], p95: portraits[Math.floor(portraits.length * 0.95)], max: portraits.at(-1), over1MiB: portraits.filter((s) => s > 1048576).length, dupContent: files.length - hashes.size }, chunks: { count: chunks.length, totalRaw: chunks.reduce((a, c) => a + c.raw, 0), totalGz: chunks.reduce((a, c) => a + c.gz, 0), indexChunks: idx.slice(0, 4), largest: [...chunks].sort((a, b) => b.raw - a.raw).slice(0, 4), sourcesHits: chunks.filter((c) => c.sources).map((c) => [c.name, c.sources]) }, files: { index: f("src/data/people/peopleIndex.generated.ts"), i18nEditorial: f("src/core/i18n/editorial.ts"), dataEditorial: f("src/data/people/editorial.ts"), ko: f("src/core/i18n/ko.ts"), srcTotal: sum(src), srcFiles: src.length, candidates: sum(walk(join(r, "data-pipeline/candidates"))), candidateFiles: walk(join(r, "data-pipeline/candidates")).length } }));
}
