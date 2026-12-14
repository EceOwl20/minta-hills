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
