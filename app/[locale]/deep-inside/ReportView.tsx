/**
 * The long report as a page body. Used by the public sample and by a visitor's
 * own report, so the two cannot drift apart. Rendered on the server only; it
 * holds no result token and no answers.
 */
import { deepText, type DeepKey } from "@core/i18n/deepInside";
import { personDisplayName, t } from "@core/i18n/index";
import { reportPassages, type Block, type DeepReport } from "@core/report/deepReport";
import { portraitMayBeShared } from "@core/sharing/shareCard";
import type { Locale, Person } from "@core/types";
import { ComparisonBar, formatLifespan, Heading, IdentityHero, initialsFromName, shortLicense, Stack, Text } from "@ui/index";
import { PrintButton } from "./PrintButton";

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

/** Length, people and sources, a warning when the evidence is thin, and the
 *  three closest people. */
export function ReportFacts({ locale, report }: { locale: Locale; report: DeepReport }) {
  return (
    <>
      <Text tone="muted">
        {deepText(locale, "page.about", {
          minutes: readingMinutes(locale, reportPassages(report)),
          people: report.people.length,
          sources: report.sources.length,
        })}
      </Text>
      {report.meetsDepth ? null : <p className="tgi-report__notice">{deepText(locale, "depth.short")}</p>}
      <ul className="tgi-report__faces">
        {report.people.slice(0, 3).map((person) => {
          const name = personDisplayName(locale, person);
          return (
            <li key={person.slug}>
              {person.portrait && portraitMayBeShared(person) ? (
                // eslint-disable-next-line @next/next/no-img-element -- the same portraits as in the chapters below
                <img src={person.portrait.url} alt="" />
              ) : (
                <span aria-hidden="true">{initialsFromName(name)}</span>
              )}
              {name}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function PrintReport({ locale, note }: { locale: Locale; note?: string }) {
  return (
    <Stack gap={2} className="tgi-report__screen">
      <div>
        <PrintButton label={deepText(locale, "page.print")} />
      </div>
      {note ? <Text>{note}</Text> : null}
      <Text tone="muted">{deepText(locale, "page.print_help")}</Text>
    </Stack>
  );
}

/** The builder opens chapter 1 with the thin-evidence warning. ReportFacts shows
 *  it above the contents instead, where it is read first. */
const isDepthNotice = (block: Block) => block.type === "text" && block.tone === "notice";

/** The contents and the ten chapters. */
export function ReportView({ locale, report }: { locale: Locale; report: DeepReport }) {
  const say = (key: DeepKey, values?: Record<string, string | number>) => deepText(locale, key, values);
  const pictured = report.people.filter((p) => p.portrait && portraitMayBeShared(p));
  return (
    <>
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
            {blocks.filter((block) => !isDepthNotice(block)).map((block, n) => (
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
    </>
  );
}
