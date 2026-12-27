"use client";

/** The card itself; see SharedResultNotice.tsx. Only the browser knows which
 *  results were completed in it. */
import { useLayoutEffect, useState } from "react";
import type { Locale } from "@core/types";
import { t } from "@core/i18n/index";
import { Button, Card, Text } from "@ui/index";
import { PENDING_OWN_RESULTS_KEY, readPendingOwnResults } from "@lib/results/pendingOwnResults";

/** Runs while the page is being read, before React and before the first paint.
 *  It takes the token from the address, so no visitor text is written into it. */
const HIDE_OWN = `try{var r=new URLSearchParams(location.search).get("r");if(JSON.parse(localStorage.getItem(${JSON.stringify(
  PENDING_OWN_RESULTS_KEY,
)})||"[]").some(function(e){return e.resultToken===r}))document.currentScript.previousElementSibling.hidden=true}catch(e){}`;

export function SharedNoticeCard({ locale, token }: { locale: Locale; token: string }) {
  const [own, setOwn] = useState(false);

  // Also covers arriving from the quiz, where the script above does not run.
  useLayoutEffect(() => {
    setOwn(readPendingOwnResults().some((e) => e.resultToken === token));
  }, [token]);

  return (
    <>
      <div className="tgi-shared-notice" hidden={own} suppressHydrationWarning>
        <Card variant="sunken">
          <div className="tgi-shared-notice__row">
            <Text tone="secondary">{t(locale, "results.shared_notice.body")}</Text>
            <Button variant="secondary" href={`/${locale}/quiz`}>
              {t(locale, "results.shared_notice.cta")}
            </Button>
          </div>
        </Card>
      </div>
      <script dangerouslySetInnerHTML={{ __html: HIDE_OWN }} />
    </>
  );
}
