/**
 * Sends one anonymous count from the browser. Fire and forget: it never blocks,
 * retries, or reports an error to the visitor.
 */
import { CANONICAL_HOST } from "@lib/canonicalHost";
import { isRepeatView, type CountEvent, type CountScreen } from "./events";

/** Matches the width below which the site uses its phone layout. */
const PHONE_QUERY = "(max-width: 640px)";

/** Only the live site counts, never for a visitor who asked not to be tracked,
 *  and never for an automated browser. */
export function mayCount(browser: {
  hostname: string;
  globalPrivacyControl?: boolean | undefined;
  doNotTrack?: string | null | undefined;
  webdriver?: boolean | undefined;
}): boolean {
  return (
    browser.hostname === CANONICAL_HOST &&
    browser.globalPrivacyControl !== true &&
    browser.doNotTrack !== "1" &&
    browser.webdriver !== true
  );
}

/** Counts a page that was opened, unless it is only being loaded again. */
export function countOpened(event: CountEvent): void {
  const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!isRepeatView(navigation?.type)) count(event);
}

export function count(event: CountEvent): void {
  try {
    const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (
      !mayCount({
        hostname: window.location.hostname,
        globalPrivacyControl: nav.globalPrivacyControl,
        doNotTrack: nav.doNotTrack,
        webdriver: nav.webdriver,
      })
    ) {
      return;
    }
    const screen: CountScreen = window.matchMedia(PHONE_QUERY).matches ? "phone" : "larger";
    void fetch("/api/count", {
      method: "POST",
      body: JSON.stringify({ event, locale: document.documentElement.lang, screen }),
      // Survives the page being left, as following a link does.
      keepalive: true,
      credentials: "omit",
      // Without this the browser attaches the page address, which on Results
      // and Compare contains the quiz answers.
      referrerPolicy: "no-referrer",
    }).catch(() => undefined);
  } catch {
    // Counting must never break a page.
  }
}
