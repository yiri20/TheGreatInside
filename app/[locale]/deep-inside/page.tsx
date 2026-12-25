import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { deepText, type DeepKey } from "@core/i18n/deepInside";
import { t } from "@core/i18n/index";
import { QUIZ } from "@core/quiz/bank";
import { scoreQuiz } from "@core/quiz/scoring";
import { decodeResultToken } from "@core/quiz/serialize";
import { buildDeepReport, reportPassages, type Block } from "@core/report/deepReport";
import { portraitMayBeShared } from "@core/sharing/shareCard";
import { LAUNCH_LOCALES, type Locale, type Person } from "@core/types";
import { DEEP_INSIDE_SAMPLE_ANSWERS } from "@data/deepInsideSample";
import { GROWTH_THEMES } from "@data/mentors";
import { SEED_PEOPLE } from "@data/people/seed";
import { localizedAlternates } from "@lib/seo";
import { Button, Cluster, ComparisonBar, Eyebrow, formatLifespan, Heading, IdentityHero, shortLicense, Stack, Text } from "@ui/index";
import { PrintButton } from "./PrintButton";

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

function PersonLine({ locale, person, name, match }: { locale: Locale; person: Person; name: string; match: string | undefined }) {
  return (
    <IdentityHero
      name={name}
      portraitWidth="5rem"
      lazy
      {...(person.portrait && portraitMayBeShared(person) ? { portraitUrl: person.portrait.url } : {})}
    >
      <Stack gap={1}>
        <Heading level={3} className="tgi-person-name">
          <a href={`/${locale}/people/${person.slug}`}>{name}</a>
        </Heading>
        <Text tone="muted">
          {[formatLifespan(person.birthYear, person.deathYear, person.isLiving), match].filter(Boolean).join(" · ")}
        </Text>
      </Stack>
    </IdentityHero>
  );
}

function ReportBlock({ locale, block }: { locale: Locale; block: Block }) {
  switch (block.type) {
    case "text":
      if (block.tone === "lead") return <p className="tgi-match__reason">{block.text}</p>;
      if (block.tone === "notice") return <p className="tgi-report__notice">{block.text}</p>;
      return <Text {...(block.tone ? { tone: block.tone } : {})}>{block.text}</Text>;
    case "heading":
      return (
        <Heading level={3} className="tgi-report__heading">
          {block.text}
        </Heading>
      );
    case "trait":
      return (
        <div className="tgi-report__trait">
          <Heading level={3} visualLevel={3}>
            {block.name} <span className="tgi-text--muted tgi-numeric">{Math.round(block.score)}</span>
          </Heading>
          <Text>{block.text}</Text>
        </div>
      );
    case "compare":
      return (
        <div className="tgi-report__compare">
          <ComparisonBar
            locale={locale}
            label={block.name}
            userScore={block.userScore}
            personScore={block.personScore}
            personName={block.personName}
          />
          {block.text ? <Text>{block.text}</Text> : null}
        </div>
      );
    case "table":
      return (
        <div className="tgi-report__tables">
          {block.groups.map((group) => (
            <table className="tgi-report__table" key={group.name}>
              <caption>{group.name}</caption>
              <thead className="tgi-visually-hidden">
                <tr>
                  <th scope="col">{deepText(locale, "pattern.col_trait")}</th>
                  <th scope="col">{deepText(locale, "pattern.col_place")}</th>
                  <th scope="col">{deepText(locale, "pattern.col_score")}</th>
                </tr>
              </thead>
              <tbody>
                {group.rows.map((row) => (
                  <tr key={row.attributeId}>
                    <th scope="row">{row.name}</th>
                    <td>{row.place}</td>
                    <td className="tgi-numeric">{Math.round(row.score)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      );
    case "person":
      return <PersonLine locale={locale} person={block.person} name={block.name} match={block.match} />;
    case "moment":
      return (
        <figure className="tgi-moment">
          <p className="tgi-moment__label">{t(locale, "story.evidence_label", { person: block.personName })}</p>
          <p className="tgi-moment__text">
            {block.text}{" "}
            {block.cites.map((n) => (
              <a className="tgi-report__cite" key={n} href={`#source-${n}`} aria-label={t(locale, "story.source", { source: String(n) })}>
                [{n}]
              </a>
            ))}
          </p>
        </figure>
      );
    case "plan":
      return (
        <dl className="tgi-plan__steps tgi-report__plan">
          <div>
            <dt>{t(locale, "growth.plan.week_one")}</dt>
            <dd>{block.plan.weekOne}</dd>
          </div>
          <div>
            <dt>{t(locale, "growth.plan.week_two")}</dt>
            <dd>{block.plan.weekTwo}</dd>
          </div>
          <div>
            <dt>{t(locale, "growth.plan.end")}</dt>
            <dd>{block.end}</dd>
          </div>
          <div>
            <dt>{t(locale, "compare.learn.watch_for")}</dt>
            <dd>{block.plan.caution}</dd>
          </div>
        </dl>
      );
    case "sources":
      return (
        <ol className="tgi-report__sources">
          {block.rows.map((row) => (
            <li key={row.n} id={`source-${row.n}`}>
              {row.url ? (
                <a href={row.url} target="_blank" rel="noopener noreferrer">
                  {row.label}
                </a>
              ) : (
                row.label
              )}{" "}
              <span className="tgi-text--muted">{deepText(locale, "sources.for", { person: row.usedFor })}</span>
            </li>
          ))}
        </ol>
      );
  }
}

/** Unhurried reading: about 200 English words, or 450 Korean characters, a minute. */
function readingMinutes(locale: Locale, passages: readonly string[]): number {
  const text = passages.join(" ");
  return Math.round(locale === "ko-KR" ? text.replace(/\s/g, "").length / 450 : text.split(/\s+/).length / 200);
}

/**
 * The public, complete sample of the long report, built from made-up answers.
 * It takes no result, sells nothing and locks nothing. The same builder can
 * later serve a visitor's own result, if the owner decides to offer that.
 */
export default async function DeepInsidePage({ params }: { params: Promise<PageParams> }) {
  const locale = localeOf((await params).locale);
  if (!locale) notFound();
  const say = (key: DeepKey, values?: Record<string, string | number>) => deepText(locale, key, values);
  const answers = decodeResultToken(DEEP_INSIDE_SAMPLE_ANSWERS, QUIZ);
  if (!answers) throw new Error("The sample answers no longer fit the quiz.");
  const user = scoreQuiz({ quiz: QUIZ, responses: answers.responses, profileId: "sample", completedAt: new Date(0).toISOString() });
  const report = buildDeepReport(user, SEED_PEOPLE, GROWTH_THEMES, locale);
  const pictured = report.people.filter((p) => p.portrait && portraitMayBeShared(p));

  return (
    <main className="tgi-container tgi-results tgi-report">
      <Stack gap={7}>
        <Stack gap={4}>
          <Eyebrow>{say("page.eyebrow")}</Eyebrow>
          <Heading level={1}>{say("page.title")}</Heading>
          <p className="tgi-match__reason">{say("page.lede")}</p>
          <Text tone="muted">
            {say("page.about", {
              minutes: readingMinutes(locale, reportPassages(report)),
              people: report.people.length,
              sources: report.sources.length,
            })}
          </Text>
          <div className="tgi-report__notice">
            <Heading level={2} visualLevel={3}>
              {say("page.sample_heading")}
            </Heading>
            <Text>{say("page.sample")}</Text>
          </div>
          <div className="tgi-report__screen">
            <PrintButton label={say("page.print")} />
          </div>
        </Stack>

        <nav aria-labelledby="report-contents" className="tgi-report__contents">
          <Heading level={2} visualLevel={3} id="report-contents">
            {say("page.contents")}
          </Heading>
          <ol>
            {report.chapters.map(({ key, title }) => (
              <li key={key}>
                <a href={`#${key}`}>{title}</a>
              </li>
            ))}
          </ol>
        </nav>

        {report.chapters.map(({ key, title, blocks }, i) => (
          <section className="tgi-chapter" id={key} key={key} aria-labelledby={`${key}-title`}>
            <div>
              <p className="tgi-chapter__n">{say("page.chapter", { n: i + 1 })}</p>
              <Heading level={2} id={`${key}-title`}>
                {title}
              </Heading>
            </div>
            <div className="tgi-report__body">
              {blocks.map((block, n) => (
                <ReportBlock key={n} locale={locale} block={block} />
              ))}
              {key === "sources" && pictured.length > 0 ? (
                <>
                  <Heading level={3} className="tgi-report__heading">
                    {say("sources.portraits")}
                  </Heading>
                  <ul className="tgi-report__sources">
                    {pictured.map((p) => (
                      <li key={p.slug}>
                        {[p.portrait!.attribution, shortLicense(p.portrait!.license)].filter(Boolean).join(" · ")}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
            </div>
          </section>
        ))}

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
