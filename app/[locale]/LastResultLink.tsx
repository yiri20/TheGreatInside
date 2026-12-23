"use client";

/**
 * "Return to the last result you opened". Without an account, a finished
 * result was reachable only through browser history or a copied link. Renders
 * nothing until localStorage has been read, and nothing without a result.
 */
import { useEffect, useState } from "react";
import type { Locale } from "@core/types";
import { t } from "@core/i18n/index";
import { Button } from "@ui/index";
import { LAST_RESULT_KEY } from "@lib/results/lastResult";

export function LastResultLink({ locale, className }: { locale: Locale; className?: string }) {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    try {
      setToken(window.localStorage.getItem(LAST_RESULT_KEY));
    } catch {
      // Storage blocked: no link, same as having no result.
    }
  }, []);

  if (!token) return null;
  return (
    <Button
      variant="quiet"
      href={`/${locale}/results?r=${encodeURIComponent(token)}`}
      {...(className ? { className } : {})}
    >
      {t(locale, "results.return_link")}
    </Button>
  );
}
