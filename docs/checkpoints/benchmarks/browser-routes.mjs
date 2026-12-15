// Compare (with a result token), quiz and results in a 375 px browser, unthrottled and 4x CPU.
// Usage (copy to the repository root first): node browser-routes.mjs <token> <label=port> [...]
// Build a token with encodeResultToken() from src/core/quiz/serialize.ts.
import { chromium } from "@playwright/test";
const [token, ...targets] = process.argv.slice(2);
const med = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const b = await chromium.launch();
for (const [label, port] of targets.map((t) => t.split("="))) for (const throttle of [1, 4]) {
  for (const [name, path] of [["compare_r", `/en-US/compare/leonardo-da-vinci?r=${token}`], ["quiz", "/en-US/quiz"], ["results_r", `/en-US/results?r=${token}`]]) {
    const ctx = await b.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage(); const cdp = await ctx.newCDPSession(page);
    if (throttle > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: throttle });
    await page.addInitScript(() => { window.__long = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(e.duration); }).observe({ type: "longtask", buffered: true }); });
    const loads = [], longs = [];
    for (let i = 0; i < 4; i++) { await page.goto("about:blank"); await page.goto(`http://localhost:${port}${path}`, { waitUntil: "load" }); await page.waitForTimeout(1200); if (i) { loads.push(await page.evaluate(() => performance.getEntriesByType("navigation")[0].loadEventEnd)); longs.push(await page.evaluate(() => window.__long.reduce((a, c) => a + c, 0))); } }
    let extra = "";
    if (name === "compare_r") {
      const input = page.locator("input").first();
      const t = [];
      for (let i = 0; i < 5; i++) { await input.fill(""); await page.waitForTimeout(100); t.push(await page.evaluate(() => new Promise((res) => { const el = document.querySelector("input"); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set; const t0 = performance.now(); const mo = new MutationObserver(() => { mo.disconnect(); res(performance.now() - t0); }); mo.observe(document.body, { subtree: true, childList: true }); set.call(el, "curie"); el.dispatchEvent(new Event("input", { bubbles: true })); }))); }
      const link = page.locator('a[href*="/compare/marie-curie?r="]').first();
      const n0 = Date.now(); await Promise.all([page.waitForURL(/compare\/marie-curie/), link.click()]); await page.waitForLoadState("load");
      extra = `switcher_search_ms=${med(t).toFixed(1)} navigate_ms=${Date.now() - n0}`;
    }
    console.log(label, `cpu${throttle}x`, name, "load", med(loads).toFixed(0), "longtasks", med(longs).toFixed(0), extra);
    await ctx.close();
  }
}
await b.close();
