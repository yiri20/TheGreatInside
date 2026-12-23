"use client";

/**
 * Shown on Results and Compare when this browser did not complete the result
 * being viewed: usually a friend's link, on a page that says "you" throughout.
 * It can also be the visitor's own link on another device, so the wording
 * does not claim to know. Signed-in visitors never see it: saving empties the
 * pending queue, so for them absence from it means nothing.
 */
import { useEffect, useState } from "react";
import type { Locale } from "@core/types";
import { t } from "@core/i18n/index";
import { Button, Card, Stack, Text } from "@ui/index";
import { createClient } from "@lib/supabase/client";
import { readPendingOwnResults } from "@lib/results/pendingOwnResults";

export function SharedResultNotice({ locale, token }: { locale: Locale; token: string }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (readPendingOwnResults().some((e) => e.resultToken === token)) return;
    let cancelled = false;
    createClient()
      .auth.getUser()
      .then(({ data }) => {
        if (!cancelled) setShown(data.user === null);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (!shown) return null;
  return (
    <Card variant="sunken" className="tgi-shared-notice">
      <Stack gap={3}>
        <Text tone="secondary">{t(locale, "results.shared_notice.body")}</Text>
        <div>
          <Button variant="secondary" href={`/${locale}/quiz`}>
            {t(locale, "results.shared_notice.cta")}
          </Button>
        </div>
      </Stack>
    </Card>
  );
}
