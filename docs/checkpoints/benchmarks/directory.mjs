// Directory interaction benchmark. Run from a checkout that has @playwright/test installed.
// Usage (copy to the repository root first): node directory.mjs <label=port> [<label=port> ...]
// Writes ./directory.json (or $OUT). ONLY=<profile name> runs a single profile.
import { chromium } from "@playwright/test";
import { writeFileSync } from "node:fs";

const OUT = process.env.OUT ?? "directory.json";
const ONLY = process.env.ONLY;
const targets = process.argv.slice(2).map((a) => a.split("="));
const PROFILES = [
  { name: "desktop", viewport: { width: 1280, height: 900 }, throttle: 1 },
  { name: "mobile375", viewport: { width: 375, height: 812 }, mobile: true, throttle: 1 },
  { name: "mobile375_cpu4x", viewport: { width: 375, height: 812 }, mobile: true, throttle: 4 },
];
const REPS = 5;
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2; };

// Everything below runs in the page.
const HELPERS = () => {
  window.__long = [];
  window.__shift = 0;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(e.duration); }).observe({ type: "longtask", buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__shift += e.value; }).observe({ type: "layout-shift", buffered: true });
  const countEl = () => document.querySelector(".tgi-directory-count");
  const sig = () => (countEl()?.textContent ?? "") + "|" + (document.querySelector(".tgi-directory-grid a")?.getAttribute("href") ?? "none");
  window.__measure = (action) => new Promise((resolve) => {
    const before = sig();
    const longStart = window.__long.length;
    let t0;
    const done = () => {
      const commit = performance.now() - t0;
      mo.disconnect();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const paint = performance.now() - t0;
        setTimeout(() => resolve({ commit, paint, long: window.__long.slice(longStart).reduce((a, b) => a + b, 0), after: countEl()?.textContent }), 60);
      }));
    };
    const mo = new MutationObserver(() => { if (sig() !== before) done(); });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true });
    t0 = performance.now();
    action();
    setTimeout(() => { if (sig() === before) { mo.disconnect(); resolve({ commit: null, paint: null, long: 0, after: countEl()?.textContent, unchanged: true }); } }, 15000);
  });
  window.__type = (value) => {
    const input = document.querySelector('.tgi-filter-bar input');
    const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    set.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  };
  window.__select = (index, value) => {
    const sel = document.querySelectorAll(".tgi-filter-bar select")[index];
    const set = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value").set;
    set.call(sel, value);
    sel.dispatchEvent(new Event("change", { bubbles: true }));
  };
  window.__chip = (column, labelText) => {
    const d = document.querySelectorAll("details.tgi-taxonomy-disclosure")[column];
    d.open = true;
    const label = [...d.querySelectorAll("label")].find((l) => l.textContent.trim().toLowerCase() === labelText.toLowerCase());
    if (!label) throw new Error("chip " + labelText);
    document.getElementById(label.htmlFor).click();
  };
};

const results = {};
const browser = await chromium.launch();
for (const [label, port] of targets) {
  for (const profile of PROFILES.filter((p) => !ONLY || p.name === ONLY)) {
    for (const locale of ["en-US", "ko-KR"]) {
      const key = `${label}|${profile.name}|${locale}`;
      const context = await browser.newContext({ viewport: profile.viewport, isMobile: !!profile.mobile, hasTouch: !!profile.mobile, deviceScaleFactor: profile.mobile ? 2 : 1 });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send("Performance.enable");
      if (profile.throttle > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: profile.throttle });
      await page.addInitScript(HELPERS);
      const url = `http://localhost:${port}/${locale}/people`;
      const nav = [];
      for (let i = 0; i < 4; i++) {
        await page.goto("about:blank");
        await page.goto(url, { waitUntil: "commit" });
        const usable = await page.waitForFunction(() => { const el = document.querySelector(".tgi-filter-bar input"); return el && Object.keys(el).some((k) => k.startsWith("__reactProps")) ? performance.now() : false; }, null, { polling: 16, timeout: 90000 }).then((h) => h.jsonValue());
        await page.waitForLoadState("load");
        await page.waitForTimeout(1500);
        nav.push(await page.evaluate((usable) => { const n = performance.getEntriesByType("navigation")[0]; const fcp = performance.getEntriesByName("first-contentful-paint")[0]?.startTime; const res = performance.getEntriesByType("resource"); return { usable, fcp, dcl: n.domContentLoadedEventEnd, load: n.loadEventEnd, htmlBytes: n.transferSize, longTotal: window.__long.reduce((a, b) => a + b, 0), longMax: Math.max(0, ...window.__long), shift: window.__shift, requests: res.length + 1, scriptBytes: res.filter((r) => r.name.endsWith(".js")).reduce((a, r) => a + r.transferSize, 0), imageRequests: res.filter((r) => r.initiatorType === "img").length }; }, usable));
      }
      const dom = await page.evaluate(() => ({ count: document.querySelector(".tgi-directory-count").textContent, cards: document.querySelectorAll(".tgi-directory-grid > *").length, imgs: document.querySelectorAll(".tgi-directory-grid img").length, lazy: document.querySelectorAll('.tgi-directory-grid img[loading="lazy"]').length, nodes: document.getElementsByTagName("*").length, heap: performance.memory?.usedJSHeapSize, overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth, height: document.documentElement.scrollHeight }));

      const en = locale === "en-US";
      const sortValues = await page.evaluate(() => [...document.querySelectorAll(".tgi-filter-bar select")[2].options].map((o) => o.value));
      const fieldName = en ? "physics" : "물리학";
      const chipLabels = await page.evaluate(() => [...document.querySelectorAll("details.tgi-taxonomy-disclosure")].map((d) => [...d.querySelectorAll("label")].map((l) => l.textContent.trim())));
      const field = chipLabels[0].find((l) => l.toLowerCase() === fieldName.toLowerCase()) ?? chipLabels[0][0];
      const trait = chipLabels[1][0];
      const exact = en ? "Leonardo da Vinci" : "레오나르도 다 빈치";
      const run = (fn, arg) => page.evaluate(`window.__measure(() => (${fn})(${JSON.stringify(arg)}))`);
      const T = "(v) => window.__type(v)";
      const F = "(a) => window.__chip(a[0], a[1])";
      const S = "(v) => window.__select(2, v)";
      const E = "(v) => window.__select(0, v)";
      const CLEAR = "() => document.querySelector('.tgi-selected-clear-all').click()";
      const eraValue = await page.evaluate(() => document.querySelectorAll(".tgi-filter-bar select")[0].options[1].value);
      const allEra = await page.evaluate(() => document.querySelectorAll(".tgi-filter-bar select")[0].options[0].value);
      const ops = {};
      const add = (n, r) => { (ops[n] ??= []).push(r); };
      for (let rep = 0; rep <= REPS; rep++) {
        const seq = [
          ["search_common", T, en ? "an" : "이"],
          ["clear_to_all", T, ""],
          ["search_partial", T, en ? "mar" : "마리"],
          ["clear_after_partial", T, ""],
          ["search_exact_rare", T, exact],
          ["clear_after_exact", T, ""],
          ["search_no_result", T, "zzzzqxv"],
          ["clear_empty_to_all", T, ""],
          ["sort_change", S, sortValues[1]],
          ["sort_restore", S, sortValues[0]],
          ["filter_field_on", F, [0, field]],
          ["filter_field_off", F, [0, field]],
          ["filter_trait_on", F, [1, trait]],
          ["filter_trait_off", F, [1, trait]],
          ["combined_field", F, [0, field]],
          ["combined_plus_trait", F, [1, trait]],
          ["combined_plus_era", E, eraValue],
          ["combined_era_reset", E, allEra],
          ["reset_all", CLEAR, null],
        ];
        for (const [name, fn, arg] of seq) {
          const r = await run(fn, arg);
          if (rep > 0) add(name, r);
        }
      }
      const summary = {};
      for (const [n, list] of Object.entries(ops)) {
        const ok = list.filter((r) => r.commit !== null);
        summary[n] = ok.length ? { commit: +median(ok.map((r) => r.commit)).toFixed(1), commitMin: +Math.min(...ok.map((r) => r.commit)).toFixed(1), commitMax: +Math.max(...ok.map((r) => r.commit)).toFixed(1), paint: +median(ok.map((r) => r.paint)).toFixed(1), longTask: +median(ok.map((r) => r.long)).toFixed(0), after: ok.at(-1).after } : { unchanged: true, after: list.at(-1).after };
      }
      // search semantics
      const variants = en
        ? [["Marie Curie", "marie-curie"], ["mariecurie", "marie-curie"], ["Yi Sun-sin", "yi-sun-sin"], ["yi sunsin", "yi-sun-sin"]]
        : [["마리 퀴리", "marie-curie"], ["마리퀴리", "marie-curie"], ["마리 퀴리".normalize("NFD"), "marie-curie"], ["Marie Curie", "marie-curie"]];
      const semantics = [];
      for (const [q, slug] of variants) {
        await page.evaluate((v) => window.__type(v), q);
        await page.waitForTimeout(400);
        semantics.push([q, q.length, await page.evaluate((s) => !!document.querySelector(`.tgi-directory-grid a[href$="/people/${s}"]`), slug)]);
      }
      await page.evaluate(() => window.__type(""));
      await page.waitForTimeout(800);
      const scrollStart = await page.evaluate(() => ({ long: window.__long.length, shift: window.__shift }));
      const scroll = await page.evaluate(async (s) => {
        const loaded = () => [...document.querySelectorAll(".tgi-directory-grid img")].filter((i) => i.complete && i.naturalWidth > 0).length;
        const first = loaded();
        const t0 = performance.now();
        const frames = [];
        let last = performance.now();
        for (let y = 0; y <= document.documentElement.scrollHeight; y += window.innerHeight) {
          window.scrollTo(0, y);
          await new Promise((r) => requestAnimationFrame(() => r()));
          const now = performance.now(); frames.push(now - last); last = now;
          await new Promise((r) => setTimeout(r, 30));
        }
        await new Promise((r) => setTimeout(r, 3000));
        frames.sort((a, b) => a - b);
        return { imagesAtTop: first, imagesAfter: loaded(), ms: performance.now() - t0, stepP95: frames[Math.floor(frames.length * 0.95)], longCount: window.__long.length - s.long, shift: window.__shift - s.shift, heap: performance.memory?.usedJSHeapSize };
      }, scrollStart);
      const metrics = Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.filter((m) => ["JSHeapUsedSize", "Nodes", "LayoutCount"].includes(m.name)).map((m) => [m.name, m.value]));
      const first = nav[0];
      const warm = nav.slice(1);
      const navSummary = {};
      for (const k of Object.keys(first)) navSummary[k] = { first: +(first[k] ?? 0).toFixed(3), warmMedian: +median(warm.map((n) => n[k] ?? 0)).toFixed(3) };
      results[key] = { nav: navSummary, dom, ops: summary, semantics, scroll, metrics, field, trait };
      console.log(key, "usable", navSummary.usable.warmMedian, "clear", summary.clear_to_all.commit, "emptyToAll", summary.clear_empty_to_all.commit);
      writeFileSync(OUT, JSON.stringify(results, null, 1));
      await context.close();
    }
  }
}
await browser.close();
console.log("DONE");
