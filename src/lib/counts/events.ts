/**
 * The complete list of what the site counts, shared by the browser, the
 * endpoint and (as a check constraint) the database. A count is one of these
 * names plus a language and a screen size: nothing else can be expressed, so
 * nothing else can be sent or stored. See docs/reference/anonymous-counts.md.
 */
import { LAUNCH_LOCALES, type Locale } from "@core/types";

export const COUNT_EVENTS = [
  "visit_home",
  "visit_shared_result",
  "visit_profile",
  "visit_other",
  "visit_returning",
  "quiz_opened",
  "quiz_started",
  "quiz_section_2",
  "quiz_section_3",
  "quiz_section_4",
  "quiz_section_5",
  "quiz_section_6",
  "quiz_finished",
  "quiz_resumed",
  "result_area_used",
  "result_explorer_used",
  "result_profile_opened",
  "result_compare_opened",
  "share_result",
  "share_comparison",
  "share_profile",
  "shared_quiz_opened",
  "card_opened",
  "card_saved",
  "growth_theme_opened",
  "deep_report_opened",
  "deep_report_printed",
] as const;
export type CountEvent = (typeof COUNT_EVENTS)[number];

export const COUNT_SCREENS = ["phone", "larger"] as const;
export type CountScreen = (typeof COUNT_SCREENS)[number];

export interface Count {
  event: CountEvent;
  locale: Locale;
  screen: CountScreen;
}

/** Accepts exactly the three known fields with known values, else nothing. */
export function parseCount(value: unknown): Count | undefined {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return undefined;
  if (Object.keys(value).sort().join() !== "event,locale,screen") return undefined;
  const { event, locale, screen } = value as Record<string, unknown>;
  if (!COUNT_EVENTS.includes(event as CountEvent)) return undefined;
  if (!LAUNCH_LOCALES.includes(locale as Locale)) return undefined;
  if (!COUNT_SCREENS.includes(screen as CountScreen)) return undefined;
  return { event: event as CountEvent, locale: locale as Locale, screen: screen as CountScreen };
}

/** The first page of a visit: somewhere the visitor arrived at from outside. */
export function visitEvents(page: {
  pathname: string;
  /** The `r` param, when the page shows a result. */
  resultToken: string | null;
  /** `document.referrer`; only compared here, never sent. */
  referrer: string;
  origin: string;
  navigationType: string | undefined;
  /** Results this browser completed or had already opened before this page. */
  knownTokens: readonly string[];
}): CountEvent[] {
  if (isRepeatView(page.navigationType)) return [];
  if (page.referrer !== "") {
    let from: URL;
    try {
      from = new URL(page.referrer);
    } catch {
      return [];
    }
    // Coming back from the Google sign-in is the same visit.
    if (from.origin === page.origin || from.hostname === "accounts.google.com" || from.hostname.endsWith(".supabase.co")) {
      return [];
    }
  }
  const events: CountEvent[] = [];
  const [, , section, slug] = page.pathname.split("/");
  if (!section) events.push("visit_home");
  else if (
    (section === "results" || section === "compare") &&
    page.resultToken !== null &&
    !page.knownTokens.includes(page.resultToken)
  ) {
    events.push("visit_shared_result");
  } else if (section === "people" && slug) events.push("visit_profile");
  else events.push("visit_other");
  if (page.knownTokens.length > 0) events.push("visit_returning");
  return events;
}

/** Going back to a page, or loading it again, is not opening it once more. */
export function isRepeatView(navigationType: string | undefined): boolean {
  return navigationType === "reload" || navigationType === "back_forward";
}

/** What following a link on Results counts as, if anything. */
export function resultLinkEvent(href: string, current: URL): CountEvent | undefined {
  let target: URL;
  try {
    target = new URL(href, current);
  } catch {
    return undefined;
  }
  if (target.origin !== current.origin) return undefined;
  const [, , section, slug] = target.pathname.split("/");
  if (section === "people" && slug) return "result_profile_opened";
  if (section === "compare" && slug) return "result_compare_opened";
  if (target.pathname === current.pathname && target.searchParams.get("scope") !== current.searchParams.get("scope")) {
    return "result_area_used";
  }
  return undefined;
}
