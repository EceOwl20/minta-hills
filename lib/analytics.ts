// lib/analytics.ts
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

type Params = Record<string, string | number | boolean | null>;

export function trackEvent(event: string, params: Params = {}): void {
  if (!hasCookieConsent("analytics")) return;

  pushGoogleTagManagerEvent({
    event,
    page_path: window.location.pathname,
    ...params,
  });
}