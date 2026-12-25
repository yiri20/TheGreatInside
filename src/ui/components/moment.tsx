import type { ReactNode } from "react";
import type { Locale } from "@core/types";
import { t } from "@core/i18n/index";

/**
 * One sourced moment from a person's life: what happened, and where that is
 * recorded. The text is this site's own summary, so it is never set in
 * quotation marks. A source without a web address is named, not linked.
 */
export function EvidenceMoment({
  locale,
  person,
  text,
  note,
  sources,
}: {
  locale: Locale;
  /** Named in the label: many texts are notes that start with the verb. */
  person: string;
  text: string;
  /** Optional reading of the moment, kept visibly apart from the fact. */
  note?: ReactNode;
  sources: readonly { label: string; url: string | undefined }[];
}) {
  return (
    <figure className="tgi-moment">
      <p className="tgi-moment__label">{t(locale, "story.evidence_label", { person })}</p>
      <p className="tgi-moment__text">{text}</p>
      {note ? <p className="tgi-moment__note">{note}</p> : null}
      <figcaption className="tgi-moment__sources">
        {sources.map((s) => (
          <span key={s.label} className="tgi-moment__source">
            {s.url ? (
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {t(locale, "story.source", { source: s.label })}
              </a>
            ) : (
              t(locale, "story.source", { source: s.label })
            )}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
