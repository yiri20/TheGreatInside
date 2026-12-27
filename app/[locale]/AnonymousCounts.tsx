"use client";

/**
 * Counts how a visit starts and which features are used, as anonymous daily
 * totals (docs/reference/anonymous-counts.md). The quiz counts its own steps in
 * QuizClient. One listener on the document, so the pages themselves stay
 * unchanged and statically generated. Each action counts once per page.
 */
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { count, countOpened } from "@lib/counts/count";
import { resultLinkEvent, visitEvents, type CountEvent } from "@lib/counts/events";
import { LAST_RESULT_KEY } from "@lib/results/lastResult";
import { readPendingOwnResults } from "@lib/results/pendingOwnResults";

const SHARE_EVENTS: Record<string, CountEvent> = {
  results: "share_result",
  compare: "share_comparison",
  people: "share_profile",
};

/** Runs before the page's own effects (this sits above it in the layout), so
 *  the result being opened now is not yet stored as the last one viewed. */
function knownTokens(): string[] {
  const known = readPendingOwnResults().map((entry) => entry.resultToken);
  try {
    const last = window.localStorage.getItem(LAST_RESULT_KEY);
    if (last) known.push(last);
  } catch {
    // Storage blocked: treated as a first visit.
  }
  return known;
}

export function AnonymousCounts() {
  const pathname = usePathname();

  // Once per document: moving from the quiz to its result is not a new visit.
  useEffect(() => {
    const [navigation] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    visitEvents({
      pathname: window.location.pathname,
      resultToken: new URLSearchParams(window.location.search).get("r"),
      referrer: document.referrer,
      origin: window.location.origin,
      navigationType: navigation?.type,
      knownTokens: knownTokens(),
    }).forEach(count);
  }, []);

  useEffect(() => {
    const section = pathname?.split("/")[2] ?? "";
    const counted = new Set<CountEvent>();
    const once = (event: CountEvent | undefined) => {
      if (!event || counted.has(event)) return;
      counted.add(event);
      count(event);
    };

    // The theme itself is not sent. The class keeps a mistyped address out.
    if (section === "grow" && document.querySelector(".tgi-theme")) countOpened("growth_theme_opened");

    function onClick(e: MouseEvent) {
      if (!(e.target instanceof Element)) return;
      if (e.target.closest(".tgi-share button")) once(SHARE_EVENTS[section]);
      if (e.target.closest(".tgi-shared-notice a")) once("shared_quiz_opened");
      if (section === "deep-inside" && pathname?.endsWith("/mine") && e.target.closest(".tgi-report-print")) {
        once("deep_report_printed");
      }
      if (section !== "results") return;
      if (e.target.closest(".tgi-card-open")) once("card_opened");
      if (e.target.closest(".tgi-card-keep")) once("card_saved");
      if (e.target.closest(".tgi-explorer__more")) once("result_explorer_used");
      const link = e.target.closest("a[href]");
      if (link) once(resultLinkEvent(link.getAttribute("href")!, new URL(window.location.href)));
    }
    function onInput(e: Event) {
      if (section === "results" && e.target instanceof Element && e.target.closest("#explore")) once("result_explorer_used");
    }

    document.addEventListener("click", onClick, true);
    document.addEventListener("input", onInput, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("input", onInput, true);
    };
  }, [pathname]);

  return null;
}
