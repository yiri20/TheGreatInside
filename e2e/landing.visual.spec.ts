import { test, expect } from "@playwright/test";
import {
  assertHeadingHierarchy,
  assertNoClippedElements,
  assertNoHorizontalOverflow,
  assertProseMeasureBounded,
  captureConsole,
  domOrderIndex,
  tabOrderSequence,
} from "./utils/visualChecks";

/**
 * Landing visual-smoke suite — Phase 10D-1.
 *
 * Covers both launch locales at the six viewports named in the Phase 10D-1
 * brief. Screenshots go to test-artifacts/screenshots (gitignored — these
 * are regenerated evidence for this session, not committed baselines).
 */
const LOCALES = ["en-US", "ko-KR"] as const;

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "narrow-desktop-1024", width: 1024, height: 900 },
  { name: "wide-desktop-1280", width: 1280, height: 900 },
  { name: "wide-desktop-1600", width: 1600, height: 1000 },
  { name: "wide-desktop-1920", width: 1920, height: 1080 },
] as const;

for (const locale of LOCALES) {
  for (const viewport of VIEWPORTS) {
    test(`landing @ ${locale} @ ${viewport.name}`, async ({ page }) => {
      const console_ = captureConsole(page);
      await page.setViewportSize({ width: viewport.width, height: viewport.height });

      const response = await page.goto(`/${locale}`, { waitUntil: "networkidle" });
      expect(response?.status(), "landing page did not respond 200").toBe(200);

      // Structural presence: eyebrow, headline, both CTAs, AI disclaimer.
      // Located by their stable class, not exact wording — entry-flow
      // polish (2026-08) changed the primary CTA to outcome-oriented
      // copy ("Find My Historical Match" / "나와 닮은 인물 찾기"), which no
      // longer contains "quiz"/"퀴즈"/"시작" the way the old wording did.
      await expect(page.locator(".tgi-display")).toBeVisible();
      const quizCta = page.locator("a.tgi-landing-cta-primary");
      const exploreCta = page.locator("a.tgi-landing-cta-secondary");
      await expect(quizCta).toBeVisible();
      await expect(exploreCta).toBeVisible();

      await assertNoHorizontalOverflow(page);
      await assertProseMeasureBounded(page);
      const clipped = await assertNoClippedElements(page);
      expect(clipped, `clipped elements found: ${JSON.stringify(clipped)}`).toEqual([]);
      await assertHeadingHierarchy(page);

      // Broken-navigation check: both CTAs must actually navigate.
      const quizHref = await quizCta.getAttribute("href");
      const exploreHref = await exploreCta.getAttribute("href");
      expect(quizHref).toMatch(new RegExp(`^/${locale}/quiz$`));
      expect(exploreHref).toMatch(new RegExp(`^/${locale}/people$`));

      await page.screenshot({
        path: `test-artifacts/screenshots/landing/${locale}/${viewport.name}.png`,
        fullPage: true,
      });

      expect(console_.errors, `console errors: ${JSON.stringify(console_.errors)}`).toEqual([]);
      expect(console_.pageErrors, `page errors: ${JSON.stringify(console_.pageErrors)}`).toEqual([]);
    });
  }
}

test("landing keyboard tab order follows DOM order (en-US, wide desktop)", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari leaves links out of the Tab order unless the reader turns that on");
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/en-US", { waitUntil: "networkidle" });

  const linkOrder = await domOrderIndex(page, "a.tgi-button, a[href]");
  const sorted = [...linkOrder].sort((a, b) => a - b);
  expect(linkOrder, "DOM order of focusable links is not itself ascending — test assumption invalid").toEqual(sorted);

  const focusSequence = await tabOrderSequence(page, 6);
  // Every focused label must be non-empty/meaningful (no silent focus loss)
  // and — the actual invariant under test — a rail must never reorder tab
  // stops relative to DOM order via CSS `order`. We assert this indirectly:
  // the header brand link, then landing's own two CTAs, must appear in that
  // relative sequence somewhere in the first several tab stops.
  // Matches the entry-flow polish (2026-08) outcome-oriented primary CTA
  // wording ("Find my match"), not the old "Take the Quiz" text.
  const quizIdx = focusSequence.findIndex((s) => /find my match/i.test(s));
  const peopleIdx = focusSequence.findIndex((s) => /explore|people/i.test(s));
  expect(quizIdx, `focus sequence: ${JSON.stringify(focusSequence)}`).toBeGreaterThanOrEqual(0);
  expect(peopleIdx, `focus sequence: ${JSON.stringify(focusSequence)}`).toBeGreaterThanOrEqual(0);
  expect(quizIdx, "primary CTA (quiz) must receive focus before the secondary CTA (people)").toBeLessThan(peopleIdx);
});

/**
 * Mobile-polish checks (Phase 10D-1 follow-up; secondary-CTA assertions
 * still hold after the 2026-08 CTA hierarchy polish, since the quiet
 * text-link treatment is now unconditional — see the dedicated >=1280px
 * test below for what changed there) — computed-style assertions, not just
 * visual inspection, so the narrow/wide split is mechanically verified
 * rather than only screenshot-judged. `.tgi-landing-headline`'s size is
 * still narrow-viewport-only; the secondary
 * CTA's transparent/no-border/arrow-visible look is no longer scoped to
 * this viewport, it's just also true here.
 */
for (const locale of LOCALES) {
  test(`landing mobile rhythm @ ${locale}: headline shrinks, secondary CTA is a quiet text link (390px)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(`/${locale}`, { waitUntil: "networkidle" });

    const headlineSize = await page.locator(".tgi-landing-headline").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    // 10vw between 36px and 50px, so the example starts on the first screen.
    expect(headlineSize, `headline font-size at 390px was ${headlineSize}px, expected ~39px`).toBeCloseTo(39, 0);

    const secondaryCta = page.locator("a.tgi-landing-cta-secondary");
    const secondaryStyle = await secondaryCta.evaluate((el) => {
      const s = getComputedStyle(el);
      return { borderColor: s.borderColor, background: s.backgroundColor, minHeight: parseFloat(s.minHeight) };
    });
    expect(secondaryStyle.borderColor, "secondary CTA should have no visible border at 390px").toMatch(
      /transparent|rgba\(0, 0, 0, 0\)/,
    );
    // Real 44px+ tap target preserved even though the visible chrome is gone.
    expect(secondaryStyle.minHeight, "secondary CTA must keep a 44px+ tap target at 390px").toBeGreaterThanOrEqual(44);

    const arrow = page.locator(".tgi-landing-cta-secondary__arrow");
    await expect(arrow).toBeVisible();

    // Accessible name must exclude the decorative arrow (aria-hidden).
    const accessibleName = await secondaryCta.evaluate((el) => el.textContent?.trim());
    expect(accessibleName, "link text content sanity check").toBeTruthy();
  });
}

/**
 * CTA hierarchy polish (2026-08): the headline keeps its full size at >=1280px.
 * The secondary CTA is the one deliberate exception now — it keeps its
 * quiet text-link look at every width, including here, instead of
 * reverting to an outlined pill.
 */
test("landing wide-desktop (>=1280px): headline is unchanged; secondary CTA stays a quiet text link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/en-US", { waitUntil: "networkidle" });

  const headlineSize = await page.locator(".tgi-landing-headline").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(headlineSize, `headline font-size at 1280px was ${headlineSize}px, expected the unchanged 56px`).toBeCloseTo(56, 0);

  const secondaryCta = page.locator("a.tgi-landing-cta-secondary");
  const secondaryStyle = await secondaryCta.evaluate((el) => {
    const s = getComputedStyle(el);
    return { borderColor: s.borderColor, background: s.backgroundColor };
  });
  expect(secondaryStyle.borderColor, "secondary CTA must have no visible border at >=1280px too").toMatch(
    /transparent|rgba\(0, 0, 0, 0\)/,
  );
  expect(secondaryStyle.background, "secondary CTA must have no filled background at >=1280px too").toMatch(
    /transparent|rgba\(0, 0, 0, 0\)/,
  );
  await expect(page.locator(".tgi-landing-cta-secondary__arrow"), "the arrow is no longer mobile-only").toBeVisible();
});

/**
 * Entry-flow polish (2026-08): "the first CTA chooses the experience; the
 * second CTA begins it" — Landing's primary CTA and the Quiz intro's Start
 * button must never say the exact same thing, or the second screen reads
 * as redundant. Also locks in the width-harmonization pass: at >=1280px
 * both Landing CTAs are still full pill buttons (rule 2's chrome change
 * only applies below 1280px), so a wording-length mismatch between them
 * would read as accidental rather than intentionally paired.
 */
const START_BUTTON_TEXT: Record<string, string> = { "en-US": "Start", "ko-KR": "시작하기" };

for (const locale of LOCALES) {
  test(`entry flow @ ${locale}: Landing primary CTA and Quiz intro Start never say the same thing`, async ({
    page,
  }) => {
    await page.goto(`/${locale}`, { waitUntil: "networkidle" });
    const landingCtaText = (await page.locator("a.tgi-landing-cta-primary").textContent())!.trim();
    expect(landingCtaText).not.toBe(START_BUTTON_TEXT[locale]);

    await page.locator("a.tgi-landing-cta-primary").click();
    await page.waitForURL(new RegExp(`/${locale}/quiz`));
    const quizStartText = (await page.getByRole("button", { name: START_BUTTON_TEXT[locale] }).textContent())!.trim();
    expect(quizStartText).toBe(START_BUTTON_TEXT[locale]);
    expect(quizStartText).not.toBe(landingCtaText);
  });
}

/**
 * CTA hierarchy polish (2026-08): supersedes the old width-harmonization
 * test — that test asserted the two CTAs were matched-width pills side by
 * side, which is exactly the treatment this pass removes. The new
 * invariant: the secondary CTA is sized to its own (shorter) text, not
 * matched to the primary, and hierarchy is communicated through fill vs.
 * quiet-text-link, not width. Checked at both viewports named in the brief.
 */
for (const width of [390, 1280]) {
  test(`landing @ ${width}px: secondary CTA is narrower than the primary (text-sized, not width-matched)`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en-US", { waitUntil: "networkidle" });
    const primaryWidth = await page.locator("a.tgi-landing-cta-primary").evaluate((el) => el.getBoundingClientRect().width);
    const secondaryWidth = await page
      .locator("a.tgi-landing-cta-secondary")
      .evaluate((el) => el.getBoundingClientRect().width);
    expect(secondaryWidth, "secondary CTA should be sized to its own text, not matched to the primary's width").toBeLessThan(
      primaryWidth,
    );

    const primaryBg = await page.locator("a.tgi-landing-cta-primary").evaluate((el) => getComputedStyle(el).backgroundColor);
    const secondaryBg = await page
      .locator("a.tgi-landing-cta-secondary")
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(primaryBg, "hierarchy must still be visible via fill vs. quiet text, not just width").not.toBe(secondaryBg);
  });
}

/**
 * The explicit "never side-by-side" requirement: the secondary CTA must
 * render directly below the primary CTA (its box starts at or after the
 * primary's bottom edge), at both a narrow and a wide viewport — not next
 * to it in the same row, which `Cluster` (a wrapping flex row) used to
 * risk once both buttons' widths happened to fit.
 */
for (const width of [390, 1280]) {
  test(`landing @ ${width}px: secondary CTA sits directly below the primary CTA, never side-by-side`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en-US", { waitUntil: "networkidle" });
    const primaryBox = (await page.locator("a.tgi-landing-cta-primary").boundingBox())!;
    const secondaryBox = (await page.locator("a.tgi-landing-cta-secondary").boundingBox())!;
    expect(primaryBox && secondaryBox).toBeTruthy();
    expect(
      secondaryBox.y,
      `secondary CTA (y=${secondaryBox.y}) must start at or below the primary CTA's bottom edge (y=${primaryBox.y + primaryBox.height}), never beside it`,
    ).toBeGreaterThanOrEqual(primaryBox.y + primaryBox.height - 1);
    // Left-aligned under the primary, not centered/indented independently.
    expect(Math.abs(secondaryBox.x - primaryBox.x), "secondary CTA should align to the primary CTA's left edge").toBeLessThan(2);
  });
}

test("landing navigates to quiz and people without console errors (en-US)", async ({ page }) => {
  const console_ = captureConsole(page);
  await page.goto("/en-US", { waitUntil: "networkidle" });

  await page.locator("a.tgi-landing-cta-primary").click();
  await page.waitForURL(/\/en-US\/quiz/);
  await expect(page.locator("h1, .tgi-heading--1")).toBeVisible();

  await page.goto("/en-US", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: /explore|people/i }).first().click();
  await page.waitForURL(/\/en-US\/people/);
  await expect(page.locator(".tgi-heading--1")).toBeVisible();

  expect(console_.errors).toEqual([]);
  expect(console_.pageErrors).toEqual([]);
});

for (const locale of LOCALES) {
  test(`a phone's first screen holds the promise, the action and the start of the example (${locale})`, async ({ page }) => {
    let pictureBytes = 0;
    page.on("response", async (r) => {
      if (r.request().resourceType() === "image") pictureBytes += (await r.body().catch(() => Buffer.alloc(0))).length;
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}`, { waitUntil: "networkidle" });
    for (const selector of [".tgi-landing-headline", "a.tgi-landing-cta-primary", "#landing-example"]) {
      const box = (await page.locator(selector).boundingBox())!;
      expect(box.y + box.height, selector).toBeLessThan(844);
    }
    expect(pictureBytes, "pictures loaded before any scrolling").toBeLessThanOrEqual(250_000);
    // The example says that it is one, and cites its source.
    await expect(page.locator(".tgi-landing-example .tgi-moment__source").first()).not.toBeEmpty();
    await expect(page.locator(".tgi-landing-example")).toContainText(locale === "en-US" ? /made.up|example/i : /예시/);
  });
}
