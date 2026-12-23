/**
 * Adds one to a daily total through the database function, with the public key
 * and no session: the database never learns whether a visitor is signed in.
 */
import { supabasePublishableKey, supabaseUrl } from "@lib/supabase/env";
import type { Count } from "./events";

export async function addDailyCount(count: Count): Promise<void> {
  const response = await fetch(`${supabaseUrl()}/rest/v1/rpc/add_daily_count`, {
    method: "POST",
    headers: { apikey: supabasePublishableKey(), "content-type": "application/json" },
    body: JSON.stringify({ p_event: count.event, p_locale: count.locale, p_screen: count.screen }),
    cache: "no-store",
    signal: AbortSignal.timeout(3000),
  });
  if (!response.ok) throw new Error(`add_daily_count returned ${response.status}`);
}
