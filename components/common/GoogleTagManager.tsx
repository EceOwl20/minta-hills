"use client";

import { useEffect } from "react";

import {
  hasCookieConsent,
  subscribeToCookieConsent,
} from "@/lib/cookieConsent";

const GTM_SCRIPT_ID = "google-tag-manager";

type ConsentState = "granted" | "denied";

type GoogleConsentSettings = {
  analytics_storage: ConsentState;
  ad_storage: ConsentState;
  ad_user_data: ConsentState;
  ad_personalization: ConsentState;
  functionality_storage: ConsentState;
  personalization_storage: ConsentState;
  security_storage: ConsentState;
};

type GoogleConsentCommand = (
  command: "consent",
  action: "default" | "update",
  settings: GoogleConsentSettings
) => void;

type GoogleWindow = {
  dataLayer?: unknown[];
  gtag?: GoogleConsentCommand;
  __mintaGtmStarted?: boolean;
  __mintaGtmReloading?: boolean;
};

type MintaConsentValue = "true" | "false";

// All optional Google permissions are denied by default.
const DEFAULT_CONSENT: GoogleConsentSettings = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  functionality_storage: "denied",
  personalization_storage: "denied",
  security_storage: "granted",
};

function getGoogleWindow(): GoogleWindow {
  return window as unknown as GoogleWindow;
}

function pushMintaConsentUpdate(
  dataLayer: unknown[],
  consentGranted: MintaConsentValue
): void {
  dataLayer.push({
    event: "minta_consent_update",
    minta_consent_granted: consentGranted,
  });
}

// Remove known Google Analytics first-party cookies.
function clearAnalyticsCookies(): void {
  try {
    const hostname = window.location.hostname;

    const domains = new Set<string>([
      hostname,
    ]);

    if (
      hostname === "mintahills.com" ||
      hostname.endsWith(".mintahills.com")
    ) {
      domains.add("mintahills.com");
    }

    const secure =
      window.location.protocol === "https:"
        ? "; Secure"
        : "";

    const cookieNames = document.cookie
      .split(";")
      .map((cookie) =>
        cookie.trim().split("=")[0]
      )
      .filter((name) =>
        /^_ga(?:_[A-Za-z0-9_]+)?$/.test(name)
      );

    for (const name of cookieNames) {
      const expiredCookie =
        `${name}=; Max-Age=0; ` +
        "Expires=Thu, 01 Jan 1970 00:00:00 GMT; " +
        `Path=/${secure}`;

      // Remove host-only cookies.
      document.cookie = expiredCookie;

      // Remove domain cookies.
      for (const domain of domains) {
        document.cookie =
          `${expiredCookie}; Domain=${domain}`;
      }
    }
  } catch {
    // Cookie access may be restricted by the browser.
  }
}

// Initialize Google Tag Manager after analytics consent.
function initializeGoogleTagManager(
  containerId: string
): void {
  const googleWindow = getGoogleWindow();

  if (googleWindow.__mintaGtmStarted) {
    return;
  }

  const dataLayer =
    googleWindow.dataLayer ??
    (googleWindow.dataLayer = []);

  // Do not replay events collected before consent.
  dataLayer.length = 0;

  const gtag: GoogleConsentCommand = (...args) => {
    dataLayer.push(args);
  };

  googleWindow.gtag = gtag;

  // Set the default consent before loading Google tags.
  gtag("consent", "default", {
    ...DEFAULT_CONSENT,
  });

  // Grant analytics permission only.
  gtag("consent", "update", {
    ...DEFAULT_CONSENT,
    analytics_storage: "granted",
  });

  // Standard Google Tag Manager initialization event.
  dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  // Keep the application consent state in sync with the
  // custom events and variables configured in this GTM container.
  pushMintaConsentUpdate(dataLayer, "true");

  dataLayer.push({
    event: "minta_analytics_ready",
    minta_consent_granted: "true",
  });

  const script = document.createElement("script");

  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtm.js" +
    `?id=${encodeURIComponent(containerId)}`;

  googleWindow.__mintaGtmStarted = true;

  script.addEventListener(
    "error",
    () => {
      googleWindow.__mintaGtmStarted = false;
      script.remove();
    },
    { once: true }
  );

  document.head.appendChild(script);
}

// Withdraw analytics consent and stop the loaded runtime.
function revokeAnalyticsConsent(): void {
  const googleWindow = getGoogleWindow();

  if (googleWindow.__mintaGtmReloading) {
    return;
  }

  const wasStarted =
    googleWindow.__mintaGtmStarted === true;

  if (!wasStarted) {
    clearAnalyticsCookies();
    return;
  }

  googleWindow.__mintaGtmReloading = true;

  try {
    // Notify Google about the withdrawn permission.
    googleWindow.gtag?.(
      "consent",
      "update",
      {
        ...DEFAULT_CONSENT,
      }
    );

    if (googleWindow.dataLayer) {
      pushMintaConsentUpdate(
        googleWindow.dataLayer,
        "false"
      );
    }
  } finally {
    clearAnalyticsCookies();

    document
      .getElementById(GTM_SCRIPT_ID)
      ?.remove();

    // Removing a script does not stop already executed code.
    // Reload to start without the Google Tag Manager runtime.
    window.location.reload();
  }
}

export default function GoogleTagManager() {
  const containerId =
    process.env.NEXT_PUBLIC_GTM_ID?.trim();

  useEffect(() => {
    function synchronizeConsent() {
      const analyticsAllowed =
        hasCookieConsent("analytics");

      if (!analyticsAllowed) {
        revokeAnalyticsConsent();
        return;
      }

      if (
        !containerId ||
        !/^GTM-[A-Z0-9]+$/i.test(containerId)
      ) {
        return;
      }

      initializeGoogleTagManager(containerId);
    }

    const unsubscribe =
      subscribeToCookieConsent(
        synchronizeConsent
      );

    // Apply the current preference on initialization.
    synchronizeConsent();

    // Recheck when a page is restored from browser cache.
    window.addEventListener(
      "pageshow",
      synchronizeConsent
    );

    return () => {
      unsubscribe();

      window.removeEventListener(
        "pageshow",
        synchronizeConsent
      );
    };
  }, [containerId]);

  return null;
}
