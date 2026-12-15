"use client";

/**
 * Switches the comparison target WITHOUT retaking the quiz — the token stays
 * in the URL, only `slug` changes. Client-side because it needs live text
 * filtering; the actual switch is a plain navigation (no state carried in
 * memory), so a refresh/bookmark of the resulting URL works exactly like any
 * other comparison link.
 */
import { useMemo, useState } from "react";
import { searchPeople, type SearchablePerson } from "@core/people/explorer";
import type { Locale } from "@core/types";
import { personDisplayName, t } from "@core/i18n/index";
import { Card, Stack, Text, TextField } from "@ui/index";

export function TargetSwitcher({
  locale,
  token,
  people,
}: {
  locale: Locale;
  token: string;
  /** Who can be switched to: match-eligible people other than the current
   *  target, already narrowed by the server. Only the searched fields, never
   *  full `Person` records — every prop here is written into the page. */
  people: readonly SearchablePerson[];
}) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    if (query.trim() === "") return [];
    // Same search as the Directory: the name each result is shown under below
    // is one of the names it can be found by.
    return searchPeople(people, query, (p) => personDisplayName(locale, p)).slice(0, 6);
  }, [query, people, locale]);

  return (
    <Card variant="sunken">
      <Stack gap={3}>
        <Text>
          <strong>{t(locale, "compare.switch.title")}</strong>
        </Text>
        <TextField
          value={query}
          onChange={setQuery}
          placeholder={t(locale, "compare.switch.placeholder")}
          ariaLabel={t(locale, "compare.switch.placeholder")}
        />
        {query.trim() !== "" ? (
          results.length === 0 ? (
            <Text tone="muted">{t(locale, "compare.switch.empty")}</Text>
          ) : (
            <Stack gap={2} as="ul">
              {results.map((p) => (
                <li key={p.slug}>
                  <a href={`/${locale}/compare/${p.slug}?r=${encodeURIComponent(token)}`}>
                    {personDisplayName(locale, p)}
                  </a>
                </li>
              ))}
            </Stack>
          )
        ) : null}
      </Stack>
    </Card>
  );
}
