"use server";

/**
 * Builds a visitor's own long report. The token arrives in the body of a
 * request to this site only, never in an address. It is read, scored and
 * forgotten: nothing is stored, logged or passed on, and the finished page
 * that goes back does not contain it.
 */
import type { ReactNode } from "react";
import { deepText } from "@core/i18n/deepInside";
import { QUIZ } from "@core/quiz/bank";
import { scoreQuiz } from "@core/quiz/scoring";
import { buildDeepReport } from "@core/report/deepReport";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { GROWTH_THEMES } from "@data/mentors";
import { SEED_PEOPLE } from "@data/people/seed";
import { readResultToken } from "@lib/results/readResultToken";
import { Stack } from "@ui/index";
import { PrintReport, ReportFacts, ReportView } from "../ReportView";

/** `null` when the token is not a complete result of the current quiz. */
export async function openOwnReport(localeParam: Locale, token: string): Promise<ReactNode> {
  const locale = LAUNCH_LOCALES.find((l) => l === localeParam);
  const answers = readResultToken(token);
  if (!locale || !answers) return null;
  const user = scoreQuiz({ quiz: QUIZ, responses: answers.responses, profileId: "own", completedAt: new Date(0).toISOString() });
  const report = buildDeepReport(user, SEED_PEOPLE, GROWTH_THEMES, locale);
  return (
    <Stack gap={7}>
      <Stack gap={4}>
        <ReportFacts locale={locale} report={report} />
        <PrintReport locale={locale} note={deepText(locale, "mine.keep")} />
      </Stack>
      <ReportView locale={locale} report={report} />
    </Stack>
  );
}
