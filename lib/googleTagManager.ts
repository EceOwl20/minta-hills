import { hasCookieConsent } from "./cookieConsent";

export const GTM_DATA_LAYER_NAME =
  "mintaDataLayer" as const;

type GoogleTagManagerWindow = Window & {
  mintaDataLayer?: unknown[];
};

export function pushGoogleTagManagerEvent(
  event: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;

  const googleWindow =
    window as GoogleTagManagerWindow;

  googleWindow.mintaDataLayer =
    googleWindow.mintaDataLayer || [];

  googleWindow.mintaDataLayer.push(event);
}

export function trackBookingClick(
  locale: string,
  position: string,
  landingGroup?: number
): void {
  if (!hasCookieConsent("analytics")) return;

  pushGoogleTagManagerEvent({
    event: "booking_click",
    landing_group: landingGroup ?? null,
    language: locale,
    ad_group_id: landingGroup == null ? null : String(landingGroup).padStart(2, "0"),
    page_language: locale,
    cta_position: position,
  });
}
