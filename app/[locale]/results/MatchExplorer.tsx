"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Era, Locale } from "@core/types";
import { personDisplayName, t, type MessageKey } from "@core/i18n/index";
import { PROFESSION_CATEGORIES } from "@core/people/directoryTaxonomy";
import type { InterestScope } from "@core/matching/interestScope";
import {
  filterMatches,
  isMatchFilterActive,
  matchFilterOptions,
  NO_MATCH_FILTER,
  type MatchExplorerEntry,
  type MatchExplorerFilter,
} from "@core/matching/matchExplorer";
import { Button, Cluster, formatLifespan, Grid, Heading, PersonCard, Select, Stack, Text, TextField } from "@ui/index";

/** Kept small so the section stays short on a phone (two columns). */
const FIRST_PAGE = 6;
const PAGE_SIZE = 12;

/**
 * "Explore Your Matches": filters over the ranking the server already computed
 * (see core/matching/matchExplorer.ts). State is local, so changing a filter
 * never reloads the page or touches the result token; it starts from the
 * page's interest scope.
 */
export function MatchExplorer({
  locale,
  token,
  entries,
  initialScope,
}: {
  locale: Locale;
  token: string;
  entries: readonly MatchExplorerEntry[];
  initialScope: InterestScope;
}) {
  const [filter, setFilter] = useState<MatchExplorerFilter>({ ...NO_MATCH_FILTER, scope: initialScope });
  const [limit, setLimit] = useState(FIRST_PAGE);
  const listRef = useRef<HTMLDivElement>(null);
  /** Set when the last "Show more" removes its own button, which would
   *  otherwise drop keyboard focus back to the top of the page. */
  const focusFrom = useRef<number | null>(null);

  const rankBySlug = useMemo(() => new Map(entries.map((e, i) => [e.slug, i + 1])), [entries]);
  const options = useMemo(() => matchFilterOptions(entries), [entries]);
  const regionOptions = useMemo(() => {
    const collator = new Intl.Collator(locale);
    return options.regionCodes
      .map((code) => ({ value: code, label: t(locale, `region.${code}` as MessageKey) }))
      .sort((a, b) => collator.compare(a.label, b.label));
  }, [options, locale]);
  const matches = useMemo(
    () => filterMatches(entries, filter, (e) => personDisplayName(locale, e)),
    [entries, filter, locale],
  );
  const shown = matches.slice(0, limit);
  const remaining = matches.length - shown.length;
  const isFiltered = isMatchFilterActive(filter);

  useEffect(() => {
    if (focusFrom.current === null) return;
    listRef.current?.querySelectorAll<HTMLAnchorElement>(".tgi-personcard__link")[focusFrom.current]?.focus();
    focusFrom.current = null;
  }, [limit]);

  function change(patch: Partial<MatchExplorerFilter>) {
    setFilter((current) => ({ ...current, ...patch }));
    setLimit(FIRST_PAGE);
  }

  /** Clearing removes the button that was just pressed, so hand focus to the
   *  "All matches" choice it selects. */
  function clearFilters() {
    change(NO_MATCH_FILTER);
    document.getElementById("explore-scope-all")?.focus();
  }

  function showMore() {
    if (remaining <= PAGE_SIZE) focusFrom.current = shown.length;
    setLimit(limit + PAGE_SIZE);
  }

  const scopes: { id: InterestScope; label: string }[] = [
    { id: "all", label: t(locale, "results.explorer.all_matches") },
    ...PROFESSION_CATEGORIES.map((c) => ({ id: c.id, label: t(locale, c.labelKey) })),
  ];

  return (
    <section id="explore" aria-labelledby="explore-heading" className="tgi-stack tgi-stack--4">
      <Heading level={2} id="explore-heading">
        {t(locale, "results.explorer.heading")}
      </Heading>
      <Text tone="muted">
        {t(locale, "results.explorer.intro", { count: entries.length })}{" "}
        <a className="tgi-explorer__directory" href={`/${locale}/people`}>{t(locale, "results.explorer.directory_link")}</a>
      </Text>

      <Stack gap={3}>
        <div role="radiogroup" aria-label={t(locale, "results.explorer.category_label")}>
          <Cluster gap={2} className="tgi-taxonomy-chip-row">
            {scopes.map((scope) => (
              <div className="tgi-taxonomy-chip" key={scope.id}>
                <input
                  id={`explore-scope-${scope.id}`}
                  type="radio"
                  name="explore-scope"
                  value={scope.id}
                  checked={filter.scope === scope.id}
                  onChange={() => change({ scope: scope.id })}
                  className="tgi-taxonomy-chip__input"
                />
                <label htmlFor={`explore-scope-${scope.id}`} className="tgi-taxonomy-chip__label">
                  <span className="tgi-taxonomy-chip__check" aria-hidden="true">
                    ✓
                  </span>
                  <span>{scope.label}</span>
                </label>
              </div>
            ))}
          </Cluster>
        </div>

        <Cluster gap={3} className="tgi-filter-bar">
          <TextField
            value={filter.query}
            onChange={(query) => change({ query })}
            placeholder={t(locale, "results.explorer.search_label")}
            ariaLabel={t(locale, "results.explorer.search_label")}
            className="tgi-field--grow"
          />
          <Select<string>
            value={filter.era}
            onChange={(era) => change({ era: era as Era | "" })}
            ariaLabel={t(locale, "people.directory.era_label")}
            options={[
              { value: "", label: `${t(locale, "people.directory.era_label")}: ${t(locale, "people.directory.all")}` },
              ...options.eras.map((era) => ({ value: era, label: t(locale, `era.${era}` as MessageKey) })),
            ]}
          />
          <Select<string>
            value={filter.regionCode}
            onChange={(regionCode) => change({ regionCode })}
            ariaLabel={t(locale, "people.directory.region_label")}
            options={[
              {
                value: "",
                label: `${t(locale, "people.directory.region_label")}: ${t(locale, "people.directory.all")}`,
              },
              ...regionOptions,
            ]}
          />
        </Cluster>

        <Cluster gap={3} between>
          <p className="tgi-text tgi-text--secondary tgi-explorer__count" role="status">
            {isFiltered
              ? t(locale, "results.explorer.count_filtered", { count: matches.length, total: entries.length })
              : t(locale, "results.explorer.count", { count: entries.length })}
          </p>
          {isFiltered ? (
            <Button variant="quiet" className="tgi-explorer__reset" onClick={clearFilters}>
              {t(locale, "results.explorer.reset")}
            </Button>
          ) : null}
        </Cluster>
      </Stack>

      {matches.length === 0 ? (
        <Text tone="muted">{t(locale, "results.explorer.empty")}</Text>
      ) : (
        <div ref={listRef}>
          <Grid min="14rem" className="tgi-results-discovery-grid tgi-explorer__grid">
            {shown.map((entry) => {
              const name = personDisplayName(locale, entry);
              return (
                <PersonCard
                  key={entry.slug}
                  name={name}
                  {...(entry.occupationId
                    ? { subtitle: t(locale, `occupation.${entry.occupationId}` as MessageKey) }
                    : {})}
                  lifespan={formatLifespan(entry.birthYear, entry.deathYear, entry.isLiving)}
                  href={`/${locale}/people/${entry.slug}`}
                  match={entry.match}
                  locale={locale}
                  {...(entry.portraitUrl ? { portraitUrl: entry.portraitUrl } : {})}
                  footer={
                    <div className="tgi-explorer__footer">
                      <span className="tgi-text--muted tgi-numeric">
                        {t(locale, "results.explorer.rank", { rank: rankBySlug.get(entry.slug)! })}
                      </span>
                      <a
                        className="tgi-explorer__compare"
                        href={`/${locale}/compare/${entry.slug}?r=${encodeURIComponent(token)}`}
                        aria-label={t(locale, "compare.cta.from_results", { person: name })}
                      >
                        {t(locale, "results.explorer.compare")}
                      </a>
                    </div>
                  }
                />
              );
            })}
          </Grid>
        </div>
      )}

      {remaining > 0 ? (
        <div>
          <Button variant="secondary" className="tgi-explorer__more" onClick={showMore}>
            {t(locale, "results.explorer.show_more", { count: Math.min(PAGE_SIZE, remaining), remaining })}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
