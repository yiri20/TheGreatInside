import { test, expect, type Page } from "@playwright/test";
import {
  assertHeadingHierarchy,
  assertNoClippedElements,
  assertNoHorizontalOverflow,
  assertProseMeasureBounded,
  captureConsole,
  elementsAreSideBySide,
} from "./utils/visualChecks";

/**
 * Results visual-smoke suite — Phase 10D-3.
 *
 * All tokens below are SYNTHETIC, generated during the Phase 10D-3 audit via
 * `encodeResultToken` (a pure `src/core/quiz` export) against fixed answer
 * patterns — never a real user's data, never committed elsewhere. Each name
 * documents the specific result-shape branch it exercises; see CLAUDE.md's
 * Phase 10D-3 section for how each was found/derived.
 */
const FIXTURES = {
  /** Baseline "typical" shape: closest/unexpected/opposite/dual-edged all
   *  present, no Advantage. Used for the full responsive matrix. */
  neutral: "quiz_v2.a444a44a444a4a444444a44444a44aa44a4444a4444a4a4444a4444444444444",
  /** High Greatness (88), still no Advantage. */
  high: "quiz_v2.a777a77a777a7a777777a77777a77aa77a7777a7777a7a7777a7777777777777",
  /** Greatness 5, dual-edged ABSENT — exercises the Signature-alone branch. */
  lowNoDualEdged: "quiz_v2.b111a11b111b1a111111b11111b11ad11b1111b1111b1a1111a1111111111111",
  /** 3 dual-edged candidates (only the first renders) — exercises the
   *  multiple-candidates path without changing the rendered count. */
  mixed: "quiz_v2.b555b55b555b5b555555b55555b55bb55b5555b5555b5b5555b5555555555555",
  /** Advantage PRESENT (2 traits) + dual-edged present + no unexpected
   *  match — exercises the You-Both/Advantage rail AND (same token, reused
   *  below as `unexpectedAbsent`) the Unexpected Match empty state /
   *  standalone-Opposite-Profile branch in the same fixture. */
  advantagePresent: "quiz_v2.b666b66b666b6b666666b66666b66bb66b6666b6666b6b6666b6666666666666",
  /** Closest match is coco-chanel, a real portrait-less person — checked
   *  directly against the live roster (via a random-search script over
   *  `scoreQuiz`/`buildResultSet`, not handcrafted or assumed) at the time
   *  this fixture was added. Was `neutral` until Portrait Completion Phase
   *  2D-2 (2026-08) gave that fixture's closest match, Ibn Khaldun, a real
   *  portrait — the same kind of migration `person.visual.spec.ts`'s
   *  no-portrait fixture (socrates -> coco-chanel) already went through for
   *  the same reason. Only used by the one test below that specifically
   *  needs a portrait-less closest match; every other test keeps using
   *  `neutral`. */
  noPortraitClosest: "quiz_v2.b243a33b346b7c411734b73347b14cc77a4542b1713b1a6467a2355733353415",
} as const;

/** A dedicated token for the specific branch (`results.unexpected ===
 *  undefined`, `results.opposite` present) the spotlight-pairing follow-up
 *  needs. ROSTER-1000: previously reused `advantagePresent`'s token, since
 *  that answer pattern happened to also produce no unexpected match against
 *  the 35-person roster — but "no unexpected match" is a property of the
 *  full roster's shape, not of the token alone, and the roster-1000 first
 *  real expansion batch (roster3.ts, +16 people) changed that coincidence:
 *  `advantagePresent` now DOES surface an unexpected match against the
 *  51-person roster. Given its own independent token instead of trying to
 *  keep hunting for one answer pattern that satisfies both fixtures'
 *  requirements at once.
 *
 *  ROSTER-1000 session 18 (roster9.ts, 87 -> 90 people): the SAME
 *  fragility recurred — the roster's own comment above already warned
 *  this could happen again. The prior token now surfaces a real
 *  Unexpected Match against the 90-person roster, so it was replaced
 *  with a fresh one differing by a single leading character (found via a
 *  scripted single-character-mutation search against the live
 *  buildResultSet pipeline, not hand-picked), re-verified to still
 *  produce `unexpected === undefined` and `opposite !== undefined`
 *  against the current roster. See docs/roster-1000-checkpoint.md §84.
 *
 *  ROSTER-1000 session 19 (roster10.ts, 90 -> 95 people): recurred again,
 *  exactly as the pattern above predicted. Replaced with a fresh token
 *  found the same way (single-character-mutation search against the
 *  live buildResultSet pipeline against the current 95-person roster),
 *  re-verified to produce `unexpected === undefined` and
 *  `opposite !== undefined`. See docs/roster-1000-checkpoint.md, Session
 *  19 section.
 *
 *  UX Phase 1 (2026-12): that token was one character short, so only 38 of
 *  its 64 answers were valid; Results now refuses such a link. Replaced with
 *  a complete result from a seeded search, same shape: `unexpected ===
 *  undefined` and `opposite !== undefined`. */
const UNEXPECTED_ABSENT_TOKEN =
  "quiz_v2.b411b26b357a1c715513b73232a56bb11b7416b5653a7c6731c3421357667351";

const VIEWPORTS = [
  { name: "mobile-390", width: 390, height: 1200 },
  { name: "tablet-768", width: 768, height: 1200 },
  { name: "narrow-desktop-1024", width: 1024, height: 1200 },
  { name: "wide-desktop-1280", width: 1280, height: 1200 },
  { name: "wide-desktop-1600", width: 1600, height: 1200 },
  { name: "wide-desktop-1920", width: 1920, height: 1200 },
] as const;

const LOCALES = ["en-US", "ko-KR"] as const;

/** Everything folded away is closed: what a visitor sees before opening anything. */
const openAll = (page: Page) =>
  page.evaluate(() => document.querySelectorAll<HTMLDetailsElement>("main details").forEach((d) => (d.open = true)));

for (const locale of LOCALES) {
  for (const viewport of VIEWPORTS) {
    test(`results (neutral) @ ${locale} @ ${viewport.name}`, async ({ page }) => {
      const console_ = captureConsole(page);
      await page.setViewportSize({ width: viewport.width, height: viewport.height });

      const response = await page.goto(`/${locale}/results?r=${encodeURIComponent(FIXTURES.neutral)}`, {
        waitUntil: "networkidle",
      });
      expect(response?.status(), "results page did not respond 200").toBe(200);

      // Closest match, and the Greatness Potential number further down.
      await expect(page.locator("h2.tgi-person-name")).toBeVisible();
      await expect(page.locator(".tgi-personcard__match-value").first()).toBeVisible();
      await expect(page.locator(".tgi-potential")).toHaveText(/\d+\s*\/\s*100/);

      await assertNoHorizontalOverflow(page);
      await assertProseMeasureBounded(page);
      const clipped = await assertNoClippedElements(page);
      expect(clipped, `clipped elements found: ${JSON.stringify(clipped)}`).toEqual([]);
      await assertHeadingHierarchy(page);

      // The match and its reason share a row from 1024px and stack below it.
      const matchSideBySide = await elementsAreSideBySide(page, ".tgi-match__who", ".tgi-match__why");
      expect(matchSideBySide, `match layout at ${viewport.width}px`).toBe(viewport.width >= 1024);

      await page.screenshot({
        path: `test-artifacts/screenshots/results/${locale}/${viewport.name}.png`,
        fullPage: true,
      });

      expect(console_.errors, `console errors: ${JSON.stringify(console_.errors)}`).toEqual([]);
      expect(console_.pageErrors, `page errors: ${JSON.stringify(console_.pageErrors)}`).toEqual([]);
    });
  }
}

for (const locale of LOCALES) {
  test(`closest-match hero renders an initials fallback, not an empty portrait column, when the match has no portrait (${locale})`, async ({
    page,
  }) => {
    // FIXTURES.noPortraitClosest's closest match against the current roster
    // is Coco Chanel, a real portrait-less person (checked directly against
    // src/data/people, not assumed) — exercises the fix for the reported
    // defect: IdentityHero used to render nothing at all for the portrait
    // column here, unlike PersonCard's initials fallback used elsewhere on
    // this same page (Category Matches, Unexpected Match, etc.).
    const console_ = captureConsole(page);
    await page.goto(`/${locale}/results?r=${encodeURIComponent(FIXTURES.noPortraitClosest)}`, {
      waitUntil: "networkidle",
    });

    await expect(page.locator(".tgi-identity-hero__portrait")).toHaveCount(1);
    await expect(page.locator(".tgi-identity-hero__portrait img")).toHaveCount(0);
    const placeholder = page.locator(".tgi-identity-hero__placeholder");
    await expect(placeholder).toBeVisible();
    await expect(placeholder).toHaveAttribute("aria-hidden", "true");
    await expect(placeholder).not.toHaveAttribute("aria-label");
    await expect(page.locator("h2.tgi-person-name")).toBeVisible();

    await assertNoHorizontalOverflow(page);
    expect(console_.errors).toEqual([]);
    expect(console_.pageErrors).toEqual([]);
  });
}

test("saving is offered after everything about the match and before the rest (Phase 10C contract)", async ({ page }) => {
  await page.goto(`/en-US/results?r=${encodeURIComponent(FIXTURES.neutral)}`, { waitUntil: "networkidle" });
  const at = await page.evaluate(() => {
    const body = document.body.innerText;
    return {
      match: body.indexOf("Your closest match"),
      differ: body.indexOf("Where you part ways"),
      save: Math.max(body.indexOf("Sign in with Google"), body.indexOf("Save your result"), body.indexOf("Saved to your account")),
      pattern: body.indexOf("Your own pattern"),
    };
  });
  expect(at.match).toBeGreaterThan(-1);
  expect(at.differ).toBeGreaterThan(at.match);
  expect(at.pattern).toBeGreaterThan(at.differ);
  if (at.save > 0) {
    expect(at.save).toBeGreaterThan(at.differ);
    expect(at.save).toBeLessThan(at.pattern);
  }
});

test("links lead to the full comparison, the profile, a new quiz and all people (en-US)", async ({ page }) => {
  const console_ = captureConsole(page);
  await page.goto(`/en-US/results?r=${encodeURIComponent(FIXTURES.neutral)}`, { waitUntil: "networkidle" });
  await expect(page.locator("#comparison")).toBeVisible();

  const viewProfile = page.getByRole("link", { name: /view profile/i }).first();
  expect(await viewProfile.getAttribute("href")).toMatch(/^\/en-US\/people\/[^?]+\?why=match&trait=/);
  const retake = page.getByRole("link", { name: /retake/i });
  expect(await retake.getAttribute("href")).toBe("/en-US/quiz");
  const backToPeople = page.getByRole("link", { name: /all people|back to people/i });
  expect(await backToPeople.getAttribute("href")).toBe("/en-US/people");

  await page.getByRole("link", { name: /full comparison/i }).click();
  await page.waitForURL(/\/en-US\/compare\/[^?]+\?r=/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(console_.errors).toEqual([]);
  expect(console_.pageErrors).toEqual([]);
});

// -------------------------------------------------------- result-shape branches
for (const [name, token] of Object.entries({ ...FIXTURES, unexpectedAbsent: UNEXPECTED_ABSENT_TOKEN })) {
  test(`story holds together for the "${name}" result`, async ({ page }) => {
    const console_ = captureConsole(page);
    for (const [locale, width] of [["en-US", 390], ["ko-KR", 390], ["en-US", 1920]] as const) {
      await page.setViewportSize({ width, height: 1200 });
      await page.goto(`/${locale}/results?r=${encodeURIComponent(token)}`, { waitUntil: "networkidle" });
      await assertNoHorizontalOverflow(page);
      expect(await assertNoClippedElements(page)).toEqual([]);

      // Chapters count up without gaps, and the total is the real one.
      const chapters = await page.locator(".tgi-chapter__n").allTextContents();
      const numbers = chapters.map((c) => c.match(/\d+/g)!.map(Number));
      expect(numbers.map(([n]) => n)).toEqual(numbers.map((_, i) => i + 2));
      expect(new Set(numbers.map(([, total]) => total))).toEqual(new Set([numbers.length + 1]));

      // One trait is never shown as two discoveries. (Growth themes start from the difference on purpose.)
      const labels = await page
        .locator(".tgi-match [role=img][aria-label*=\". \"], .tgi-pair [role=img][aria-label*=\". \"], .tgi-pair [role=progressbar]")
        .evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")!.split(". ")[0]));
      expect(labels.length).toBeGreaterThan(1);
      expect(new Set(labels).size, JSON.stringify(labels)).toBe(labels.length);

      // Every moment names its source.
      for (const m of await page.locator(".tgi-moment").all()) await expect(m.locator(".tgi-moment__source").first()).not.toBeEmpty();
      // No section heading stands over nothing.
      for (const ch of await page.locator(".tgi-chapter").all()) expect((await ch.innerText()).length).toBeGreaterThan(60);
    }
    expect(console_.errors).toEqual([]);
    expect(console_.pageErrors).toEqual([]);
  });
}

for (const locale of LOCALES) {
  test(`a phone visitor is not flooded: length, words and percentages (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const token of [FIXTURES.neutral, FIXTURES.advantagePresent, UNEXPECTED_ABSENT_TOKEN]) {
      await page.goto(`/${locale}/results?r=${encodeURIComponent(token)}`, { waitUntil: "networkidle" });
      const seen = await page.evaluate(() => {
        const main = document.querySelector("main")!;
        // Only someone opening a shared link sees this notice, not the person who took the quiz.
        document.querySelector(".tgi-shared-notice")?.remove();
        const text = main.innerText;
        return { screens: main.getBoundingClientRect().height / 844, words: text.split(/\s+/).length, percentages: (text.match(/\d+%/g) ?? []).length };
      });
      expect(seen.screens, JSON.stringify(seen)).toBeLessThanOrEqual(7.5);
      expect(seen.words, JSON.stringify(seen)).toBeLessThanOrEqual(450);
      expect(seen.percentages, JSON.stringify(seen)).toBeLessThanOrEqual(5);
    }
  });
}

test("folded parts open with the keyboard and hold their content", async ({ page }) => {
  await page.goto(`/en-US/results?r=${encodeURIComponent(FIXTURES.neutral)}`, { waitUntil: "networkidle" });
  const folds = page.locator("main details.tgi-fold");
  expect(await folds.count()).toBeGreaterThanOrEqual(5);
  for (const fold of await folds.all()) {
    await expect(fold).not.toHaveAttribute("open");
    await fold.locator("> summary").focus();
    await page.keyboard.press("Enter");
    await expect(fold).toHaveAttribute("open");
    await expect(fold.locator("> .tgi-details-body")).toBeVisible();
    expect((await fold.locator("> summary").boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
  // All 34 traits stay available.
  await expect(folds.filter({ hasText: "All Traits" }).first().locator("[role=progressbar]")).toHaveCount(34);
});

test("invalid/missing token still renders the explicit invalid state, not a crash (en-US)", async ({ page }) => {
  const console_ = captureConsole(page);
  await page.goto("/en-US/results", { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  expect(console_.errors).toEqual([]);
  expect(console_.pageErrors).toEqual([]);
});

// --------------------------------------- follow-up: mobile discovery grids
// Category Matches (7 cards) and Explore Your Matches (first 6 cards) switch
// to a compact 2-column layout at <=640px, replacing the long single-column
// stack that measured 4271px/3207px tall respectively for the neutral
// fixture (13242px total page height) before this change.

for (const locale of LOCALES) {
  test(`discovery grids are compact 2-column at 390px, content preserved (${locale})`, async ({ page }) => {
    const console_ = captureConsole(page);
    await page.setViewportSize({ width: 390, height: 1200 });
    await page.goto(`/${locale}/results?r=${encodeURIComponent(FIXTURES.neutral)}`, { waitUntil: "networkidle" });

    await openAll(page);
    const grids = page.locator(".tgi-results-discovery-grid");
    await expect(grids).toHaveCount(2);

    for (let i = 0; i < 2; i++) {
      const columns = await grids
        .nth(i)
        .evaluate((el) => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
      expect(columns, `grid #${i} should render exactly 2 columns at 390px`).toBe(2);
    }

    // Category Matches: exactly 7 cards (one per facet); no overlap between
    // any two cards (a real risk if column math is off).
    const categoryCards = grids.nth(0).locator(".tgi-personcard");
    await expect(categoryCards).toHaveCount(7);
    const boxes = await categoryCards.evaluateAll((els) => els.map((el) => el.getBoundingClientRect().toJSON()));
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i]!;
        const b = boxes[j]!;
        const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
        expect(overlap, `cards ${i} and ${j} in Category Matches must not overlap`).toBe(false);
      }
    }

    // Explore Your Matches: the first page of 6 cards.
    await expect(grids.nth(1).locator(".tgi-personcard")).toHaveCount(6);

    // Names and match percentages remain visible and readable (not removed
    // to make the compact layout fit).
    await expect(categoryCards.first().locator(".tgi-personcard__name")).toBeVisible();
    await expect(categoryCards.first().locator(".tgi-personcard__match-value")).toBeVisible();

    // Link integrity: every card in both grids still links somewhere real.
    const allLinks = page.locator(".tgi-results-discovery-grid .tgi-personcard__link");
    const hrefs = await allLinks.evaluateAll((els) => els.map((el) => (el as HTMLAnchorElement).getAttribute("href")));
    for (const href of hrefs) {
      expect(href, "every discovery-grid card must link somewhere real").toMatch(new RegExp(`^/${locale}/people/`));
    }

    await assertNoHorizontalOverflow(page);
    const clipped = await assertNoClippedElements(page);
    expect(clipped, `clipped elements found: ${JSON.stringify(clipped)}`).toEqual([]);

    await page.screenshot({
      path: `test-artifacts/screenshots/results/${locale}/discovery-grids-390.png`,
      fullPage: true,
    });

    expect(console_.errors).toEqual([]);
    expect(console_.pageErrors).toEqual([]);
  });
}

test("discovery grids: 768px keeps the original auto-fit behavior (regression check)", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1200 });
  await page.goto(`/en-US/results?r=${encodeURIComponent(FIXTURES.neutral)}`, { waitUntil: "networkidle" });
  await openAll(page);
  const columns = await page
    .locator(".tgi-results-discovery-grid")
    .first()
    .evaluate((el) => getComputedStyle(el).gridTemplateColumns.trim().split(/\s+/).length);
  expect(columns, "768px should NOT use the 2-column mobile override").toBeGreaterThan(2);
});
