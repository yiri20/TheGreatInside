"use client";

/**
 * Reads the last result from this browser and asks the server to build the
 * report from it. The token never enters the address bar or the page itself.
 */
import { useEffect, useState, type ReactNode } from "react";
import type { Locale } from "@core/types";
import { countOpened } from "@lib/counts/count";
import { LAST_RESULT_KEY } from "@lib/results/lastResult";
import { readPendingOwnResults } from "@lib/results/pendingOwnResults";
import { Button, Cluster, Heading, Stack, Text } from "@ui/index";
import { openOwnReport } from "./actions";

type State =
  | { step: "building" | "empty" | "invalid" | "failed" }
  | { step: "ready"; report: ReactNode; date: string; knownOwn: boolean };

/** Sent by the server page, so the report's words stay out of the browser bundle. */
export interface OwnReportWords {
  building: string;
  made: string;
  notOwn: string;
  empty: string;
  emptyText: string;
  invalid: string;
  invalidText: string;
  failed: string;
  failedText: string;
  retry: string;
  quiz: string;
  sample: string;
}

function lastResult(): string | null {
  try {
    return window.localStorage.getItem(LAST_RESULT_KEY);
  } catch {
    return null;
  }
}

export function OwnReport({ locale, words }: { locale: Locale; words: OwnReportWords }) {
  const [state, setState] = useState<State>({ step: "building" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const token = lastResult();
    if (!token) {
      setState({ step: "empty" });
      return;
    }
    let cancelled = false;
    setState({ step: "building" });
    openOwnReport(locale, token)
      .then((report) => {
        if (cancelled) return;
        if (!report) {
          setState({ step: "invalid" });
          return;
        }
        countOpened("deep_report_opened");
        setState({
          step: "ready",
          report,
          date: new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date()),
          knownOwn: readPendingOwnResults().some((e) => e.resultToken === token),
        });
      })
      .catch(() => {
        if (!cancelled) setState({ step: "failed" });
      });
    return () => {
      cancelled = true;
    };
  }, [locale, attempt]);

  // A link into a chapter is followed before the chapter has arrived.
  useEffect(() => {
    if (state.step === "ready" && window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [state.step]);

  if (state.step === "ready") {
    return (
      <Stack gap={4}>
        <Text tone="muted">{words.made.replace("{date}", state.date)}</Text>
        {state.knownOwn ? null : <p className="tgi-report__notice">{words.notOwn}</p>}
        {state.report}
      </Stack>
    );
  }
  if (state.step === "building") {
    return (
      <p className="tgi-text tgi-text--secondary tgi-report__building" role="status">
        {words.building}
      </p>
    );
  }
  const [heading, text] = {
    empty: [words.empty, words.emptyText],
    invalid: [words.invalid, words.invalidText],
    failed: [words.failed, words.failedText],
  }[state.step] as [string, string];
  return (
    <Stack gap={4} className="tgi-measure-stack">
      <div role="status">
        <Stack gap={2}>
          <Heading level={2} visualLevel={3}>
            {heading}
          </Heading>
          <Text tone="secondary">{text}</Text>
        </Stack>
      </div>
      <Cluster gap={3}>
        {state.step === "failed" ? (
          <Button onClick={() => setAttempt((n) => n + 1)}>{words.retry}</Button>
        ) : (
          <Button href={`/${locale}/quiz`}>{words.quiz}</Button>
        )}
        <Button variant="secondary" href={`/${locale}/deep-inside`}>
          {words.sample}
        </Button>
      </Cluster>
    </Stack>
  );
}
