"use client";

/**
 * A two-week experiment and a button that copies it. The plan goes to the
 * visitor's clipboard only: nothing is sent, counted or stored, and the text
 * holds no score, answer or result link.
 */
import { useEffect, useId, useRef, useState } from "react";
import type { GrowthPlan } from "@core/growth/growthThemes";
import { t } from "@core/i18n/index";
import type { ScoreBand } from "@core/interpretation/development";
import type { Locale } from "@core/types";
import { Button } from "./primitives.js";

type CopyState = "" | "growth.plan.copied" | "growth.plan.copy_failed";

export function GrowthPlanCard({ locale, plan, copyText }: { locale: Locale; plan: GrowthPlan; copyText: string }) {
  const [state, setState] = useState<CopyState>("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    let next: CopyState = "growth.plan.copied";
    try {
      await navigator.clipboard.writeText(copyText);
    } catch {
      next = "growth.plan.copy_failed";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState(""), 5000);
  }

  return (
    <div className="tgi-plan">
      <dl className="tgi-plan__steps">
        {(
          [
            ["growth.plan.week_one", plan.weekOne],
            ["growth.plan.week_two", plan.weekTwo],
            ["growth.plan.end", t(locale, "growth.plan.end_text")],
          ] as const
        ).map(([label, text]) => (
          <div key={label}>
            <dt>{t(locale, label)}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="tgi-plan__caution">
        <strong>{t(locale, "compare.learn.watch_for")}</strong> {plan.caution}
      </p>
      <span className="tgi-share tgi-plan__copy">
        <Button variant="secondary" onClick={copy}>
          {t(locale, "growth.plan.copy")}
        </Button>
        <span aria-live="polite" className="tgi-share__feedback tgi-text--muted">
          {state ? t(locale, state) : ""}
        </span>
      </span>
    </div>
  );
}

/** For a visitor without a result: they say where they start, and the plan follows. */
export function GrowthPlanPicker({
  locale,
  plans,
}: {
  locale: Locale;
  plans: Readonly<Record<ScoreBand, { plan: GrowthPlan; copyText: string }>>;
}) {
  const [band, setBand] = useState<ScoreBand>("medium");
  const name = useId();
  return (
    <div className="tgi-stack tgi-stack--4">
      <fieldset className="tgi-card-choice">
        <legend>{t(locale, "growth.plan.start")}</legend>
        <div className="tgi-card-choice__row">
          {(["low", "medium", "high"] as const).map((b) => (
            <label key={b}>
              <input type="radio" name={name} value={b} checked={band === b} onChange={() => setBand(b)} />
              {t(locale, `growth.plan.start.${b}`)}
            </label>
          ))}
        </div>
      </fieldset>
      <GrowthPlanCard key={band} locale={locale} {...plans[band]} />
    </div>
  );
}
