// Matching and similarity benchmark. Copy to the repository root, then:
//   pnpm exec tsx matching.ts all out.json        (single-process timings and stability fixtures)
//   pnpm exec tsx matching.ts aggregate out.json  (similar/opposite over every profile)
import { performance } from "node:perf_hooks";
import { writeFileSync } from "node:fs";
import { SEED_PEOPLE } from "./src/data/people/seed.js";
import { simulateProfile } from "./src/dev/simulate.js";
import { rankMatches, evaluateMatchEligibility } from "./src/core/matching/similarity.js";
import { buildResultSet } from "./src/core/matching/selectors.js";
import { rankSimilarPeople, selectOppositePerson } from "./src/core/matching/personSimilarity.js";
import type { Person } from "./src/core/types.js";

const mode = process.argv[2] ?? "all";
const out = process.argv[3]!;
const median = (a: number[]) => { const s = [...a].sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2]! : (s[s.length / 2 - 1]! + s[s.length / 2]!) / 2; };
const time = (f: () => void, warm: number, n: number) => { for (let i = 0; i < warm; i++) f(); const t: number[] = []; for (let i = 0; i < n; i++) { const a = performance.now(); f(); t.push(performance.now() - a); } return +median(t).toFixed(3); };
const eligible = SEED_PEOPLE.filter((p) => evaluateMatchEligibility(p).eligible);
const anchor = SEED_PEOPLE.find((p) => p.slug === "leonardo-da-vinci")!;
const res: Record<string, unknown> = { N: SEED_PEOPLE.length, E: eligible.length };

if (mode === "aggregate") {
  const a = performance.now();
  for (const p of SEED_PEOPLE) { rankSimilarPeople(p, SEED_PEOPLE).slice(0, 6); selectOppositePerson(p, SEED_PEOPLE); }
  const ms = performance.now() - a;
  res.aggregateMs = +ms.toFixed(0); res.perPersonMs = +(ms / SEED_PEOPLE.length).toFixed(3);
} else {
  const user = simulateProfile(424242);
  res.rankMatches = time(() => { rankMatches(user, SEED_PEOPLE); }, 10, 40);
  res.buildResultSet = time(() => { buildResultSet(user, SEED_PEOPLE); }, 10, 40);
  res.similarOne = time(() => { rankSimilarPeople(anchor, SEED_PEOPLE); }, 10, 100);
  res.bothOne = time(() => { rankSimilarPeople(anchor, SEED_PEOPLE).slice(0, 6); selectOppositePerson(anchor, SEED_PEOPLE); }, 10, 100);
  // total-N independence at fixed E: eligible people plus synthetic non-eligible padding
  const nonEligible = SEED_PEOPLE.filter((p) => !p.isMatchEligible);
  const pad = (n: number): Person[] => { const out = [...eligible]; for (let i = 0; out.length < n; i++) { const s = nonEligible[i % nonEligible.length]!; out.push({ ...s, id: `${s.id}_pad${i}`, slug: `${s.slug}-pad${i}` }); } return out; };
  res.byN = Object.fromEntries([250, 503, 762, 1011, 2000].map((n) => { const list = pad(n); return [n, { both: time(() => { rankSimilarPeople(anchor, list).slice(0, 6); selectOppositePerson(anchor, list); }, 5, 40), resultSet: time(() => { buildResultSet(user, list); }, 5, 30) }]; }));
  // sensitivity to the eligible count at fixed N
  const rest = nonEligible.slice(0, 500);
  const withE = (e: number): Person[] => { const el: Person[] = []; for (let i = 0; i < e; i++) { const s = eligible[i % eligible.length]!; el.push(i < eligible.length ? s : { ...s, id: `${s.id}_e${i}`, slug: `${s.slug}-e${i}` }); } return [...el, ...rest]; };
  res.byE = Object.fromEntries([20, 50, 114, 227, 342].map((e) => { const list = withE(e); return [e, { both: time(() => { rankSimilarPeople(anchor, list).slice(0, 6); selectOppositePerson(anchor, list); }, 5, 40), resultSet: time(() => { buildResultSet(user, list); }, 5, 30) }]; }));
  // stability fixtures: identical inputs, ids compared across checkouts
  res.fixtures = Array.from({ length: 300 }, (_, i) => { const r = buildResultSet(simulateProfile(1000 + i), SEED_PEOPLE); return [r.closest?.person.slug, r.closest?.similarity, r.opposite?.person.slug, r.unexpected?.person.slug, r.top10.map((m) => m.person.slug).join(",")]; });
  res.anchorFixtures = eligible.map((p) => p.slug).sort().map((s) => { const p = SEED_PEOPLE.find((x) => x.slug === s)!; return [s, rankSimilarPeople(p, SEED_PEOPLE).slice(0, 6).map((m: any) => m.person?.slug ?? m.personId).join(","), (selectOppositePerson(p, SEED_PEOPLE) as any)?.person?.slug ?? (selectOppositePerson(p, SEED_PEOPLE) as any)?.personId ?? null]; });
}
writeFileSync(out, JSON.stringify(res));
