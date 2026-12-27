import base from "./playwright.config";

/**
 * The visitor's journey in Firefox and WebKit, against the same production
 * build as the main suite. Run on demand:
 *
 *   corepack pnpm@10 exec playwright install firefox webkit   (once)
 *   corepack pnpm@10 exec playwright test -c playwright.browsers.config.ts
 *
 * WebKit here is Playwright's own build of the engine behind Safari. It is not
 * Safari: it says nothing about the iOS share sheet, saving to Photos, or how
 * Safari prints. Those still need a person with an Apple device.
 */
export default {
  ...base,
  testMatch: /(coreJourney|wholeVisit|resultAddress|shareCard|share|grow|deepInside|ownReport|results\.visual|landing\.visual|compare\.visual|quizLikert|legal)\.spec\.ts$/,
  projects: [
    { name: "firefox", use: { browserName: "firefox" as const } },
    { name: "webkit", use: { browserName: "webkit" as const } },
  ],
};
