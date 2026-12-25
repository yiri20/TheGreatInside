import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { deepText, type DeepKey } from "@core/i18n/deepInside";
import { QUIZ } from "@core/quiz/bank";
import { scoreQuiz } from "@core/quiz/scoring";
import { decodeResultToken } from "@core/quiz/serialize";
import { buildDeepReport } from "@core/report/deepReport";
import { LAUNCH_LOCALES, type Locale } from "@core/types";
import { DEEP_INSIDE_SAMPLE_ANSWERS } from "@data/deepInsideSample";
import { GROWTH_THEMES } from "@data/mentors";
import { SEED_PEOPLE } from "@data/people/seed";
import { localizedAlternates } from "@lib/seo";
import { Button, Cluster, Eyebrow, Heading, Stack, Text } from "@ui/index";
import { PrintReport, ReportFacts, ReportView } from "./ReportView";

interface PageParams {
  locale: string;
}

const localeOf = (param: string): Locale | undefined =>
  LAUNCH_LOCALES.includes(param as Locale) ? (param as Locale) : undefined;

export async function generateMetadata({ params }: { params: Promise<PageParams> }): Promise<Metadata> {
  const locale = localeOf((await params).locale) ?? "en-US";
  return {
    title: deepText(locale, "meta.title"),
    description: deepText(locale, "meta.description"),
    alternates: localizedAlternates(locale, "/deep-inside"),
  };
}

/**
 * The public, complete sample of the long report, built from made-up answers.
 * It takes no result, sells nothing and locks nothing. A visitor's own report
 * (./mine) comes from the same builder and the same view.
 */
export default async function DeepInsidePage({ params }: { params: Promise<PageParams> }) {
  const locale = localeOf((await params).locale);
  if (!locale) notFound();
  const say = (key: DeepKey, values?: Record<string, string | number>) => deepText(locale, key, values);
  const answers = decodeResultToken(DEEP_INSIDE_SAMPLE_ANSWERS, QUIZ);
  if (!answers) throw new Error("The sample answers no longer fit the quiz.");
  const user = scoreQuiz({ quiz: QUIZ, responses: answers.responses, profileId: "sample", completedAt: new Date(0).toISOString() });
  const report = buildDeepReport(user, SEED_PEOPLE, GROWTH_THEMES, locale);

  return (
    <main className="tgi-container tgi-results tgi-report">
      <Stack gap={7}>
        <Stack gap={4}>
          <Eyebrow>{say("page.eyebrow")}</Eyebrow>
          <Heading level={1}>{say("page.title")}</Heading>
          <p className="tgi-match__reason">{say("page.lede")}</p>
          <ReportFacts locale={locale} report={report} />
          <div className="tgi-report__notice">
            <Heading level={2} visualLevel={3}>
              {say("page.sample_heading")}
            </Heading>
            <Text>{say("page.sample")}</Text>
            {/* No token in the link: that page reads the result from the browser. */}
            <div className="tgi-report__screen">
              <Button href={`/${locale}/deep-inside/mine`}>{say("page.own")}</Button>
            </div>
          </div>
          <PrintReport locale={locale} />
        </Stack>

        <ReportView locale={locale} report={report} />

        <Stack gap={3} className="tgi-report__screen">
          <Text tone="secondary">{say("page.free")}</Text>
          <Cluster gap={3}>
            <Button href={`/${locale}/quiz`}>{say("page.quiz")}</Button>
            <Button variant="secondary" href={`/${locale}/grow`}>
              {say("page.themes")}
            </Button>
          </Cluster>
        </Stack>
      </Stack>
    </main>
  );
}
