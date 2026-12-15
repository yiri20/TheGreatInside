// Measures the Results page against a running production server.
// Usage: node docs/checkpoints/benchmarks/results-explorer.mjs http://localhost:3301
import http from "node:http";
import { gzipSync } from "node:zlib";
import { chromium } from "@playwright/test";

const base = process.argv[2] ?? "http://localhost:3301";
const token = "quiz_v2.a444a44a444a4a444444a44444a44aa44a4444a4444a4a4444a4444444444444";
const RUNS = 5;
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

const fetchRaw = (url) =>
  new Promise((resolve, reject) => {
    const started = performance.now();
    http.get(url, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => resolve({ body: Buffer.concat(chunks), ms: performance.now() - started }));
      res.on("error", reject);
    }).on("error", reject);
  });

/** Fires the event inside the page and times it to the frame after React has
 *  rendered, so no Playwright round trip or actionability wait is counted. */
function timed(page, action, value) {
  return page.evaluate(
    ([action, value]) =>
      new Promise((resolve) => {
        const root = document.querySelector("#explore");
        const t0 = performance.now();
        if (action === "search") {
          const input = root.querySelector("input[type=search]");
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(input, value);
          input.dispatchEvent(new Event("input", { bubbles: true }));
        } else {
          root.querySelector(value).click();
        }
        requestAnimationFrame(() => setTimeout(() => resolve(performance.now() - t0), 0));
      }),
    [action, value],
  );
}

const out = {};
for (const locale of ["en-US", "ko-KR"]) {
  const url = `${base}/${locale}/results?r=${encodeURIComponent(token)}`;
  const server = [];
  let html;
  for (let i = 0; i < RUNS; i++) {
    const res = await fetchRaw(url);
    server.push(res.ms);
    html = res.body;
  }
  const row = {
    htmlBytes: html.length,
    htmlGzipBytes: gzipSync(html).length,
    serverMsMedian: Math.round(median(server)),
  };

  const browser = await chromium.launch();
  for (const throttle of [1, 4]) {
    const loads = [];
    const interactions = {};
    for (let i = 0; i < RUNS; i++) {
      const page = await browser.newPage({ viewport: { width: 375, height: 800 } });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
      await page.addInitScript(() => {
        window.__long = 0;
        new PerformanceObserver((list) => {
          for (const e of list.getEntries()) window.__long = Math.max(window.__long, e.duration);
        }).observe({ type: "longtask", buffered: true });
      });
      await page.goto(url, { waitUntil: "load" });
      // "networkidle" alone can fire mid-parse on a busy machine, and an event
      // sent before React has attached would measure nothing: wait for the load
      // event and for hydration, then let late requests and tasks finish.
      await page.waitForFunction(() => {
        const nav = performance.getEntriesByType("navigation")[0];
        const input = document.querySelector("#explore input[type=search]");
        return nav.loadEventEnd > 0 && (!input || Object.keys(input).some((k) => k.startsWith("__reactProps")));
      });
      await page.waitForTimeout(1500);
      loads.push(
        await page.evaluate(() => {
          const nav = performance.getEntriesByType("navigation")[0];
          const js = performance.getEntriesByType("resource").filter((r) => r.name.includes(".js"));
          return {
            domContentLoadedMs: nav.domContentLoadedEventEnd,
            loadMs: nav.loadEventEnd,
            longestTaskMs: window.__long,
            jsBytes: js.reduce((s, r) => s + r.decodedBodySize, 0),
            jsGzipBytes: js.reduce((s, r) => s + r.encodedBodySize, 0),
            domNodes: document.getElementsByTagName("*").length,
          };
        }),
      );

      const search = page.locator("#explore input[type=search]");
      if (await search.count()) {
        const step = async (name, action, value) => {
          (interactions[name] ??= []).push(await timed(page, action, value));
          await page.waitForTimeout(300);
        };
        await step("searchType", "search", "a");
        await step("searchClear", "search", "");
        await step("category", "click", "input[value=arts_culture]");
        await step("categoryAll", "click", "input[value=all]");
        await step("showMore", "click", "button.tgi-explorer__more");
      }
      await page.close();
    }
    row[`throttle${throttle}`] = {
      ...Object.fromEntries(Object.keys(loads[0]).map((k) => [k, Math.round(median(loads.map((l) => l[k])))])),
      ...Object.fromEntries(Object.entries(interactions).map(([k, v]) => [`${k}Ms`, Math.round(median(v))])),
    };
  }
  await browser.close();
  out[locale] = row;
}
console.log(JSON.stringify(out, null, 2));
