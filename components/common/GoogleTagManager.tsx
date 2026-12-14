"use client";

import { useEffect } from "react";

import {
  getCookieConsent,
  subscribeToCookieConsent,
  type CookieConsentValue,
} from "@/lib/cookieConsent";
import { GTM_DATA_LAYER_NAME } from "@/lib/googleTagManager";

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
  mintaDataLayer?: unknown[];
  gtag?: GoogleConsentCommand;
  __mintaGtmStarted?: boolean;
  __mintaGtmReloading?: boolean;
  __mintaConsentDefaultSet?: boolean;
  __mintaAnalyticsAllowed?: boolean;
  __mintaAdvertisingAllowed?: boolean;
};

// Consent Mode v2 starts privacy-safe. Optional permissions are
// granted only after the visitor has made an explicit choice.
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

function ensureGoogleConsentApi(): {
  dataLayer: unknown[];
  gtag: GoogleConsentCommand;
} {
  const googleWindow = getGoogleWindow();
  const dataLayer =
    googleWindow.mintaDataLayer ??
    (googleWindow.mintaDataLayer = []);

  const gtag =
    googleWindow.gtag ??
    ((...args) => {
      dataLayer.push(args);
    });

  googleWindow.gtag = gtag;

  if (!googleWindow.__mintaConsentDefaultSet) {
    gtag("consent", "default", DEFAULT_CONSENT);
    googleWindow.__mintaConsentDefaultSet = true;
  }

  return { dataLayer, gtag };
}

function getConsentSettings(
  consent: CookieConsentValue | null
): GoogleConsentSettings {
  const analyticsState: ConsentState =
    consent?.analytics === true ? "granted" : "denied";

  const advertisingState: ConsentState =
    consent?.advertising === true ? "granted" : "denied";

  return {
    ...DEFAULT_CONSENT,
    analytics_storage: analyticsState,
    ad_storage: advertisingState,
    ad_user_data: advertisingState,
    ad_personalization: advertisingState,
    functionality_storage:
      consent?.functional === true ? "granted" : "denied",
  };
}

function pushAnalyticsReady(dataLayer: unknown[]): void {
  // The published container currently uses this event to start GA4.
  // It is intentionally separate from Consent Mode updates so the
  // legacy single-value consent tag cannot grant advertising consent.
  dataLayer.push({
    event: "minta_analytics_ready",
    minta_consent_granted: "true",
  });
}

function pushConsentState(
  dataLayer: unknown[],
  settings: GoogleConsentSettings
): void {
  // Diagnostic event only. Google consent is controlled by the native
  // consent command, not by a second custom GTM consent tag.
  dataLayer.push({
    event: "minta_google_consent_state",
    minta_consent_granted:
      settings.analytics_storage === "granted"
        ? "true"
        : "false",
    minta_analytics_consent: settings.analytics_storage,
    minta_advertising_consent: settings.ad_storage,
  });
}

function clearFirstPartyCookies(
  matches: (name: string) => boolean
): void {
  try {
    const hostname = window.location.hostname;
    const domains = new Set<string>([hostname]);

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
      .map((cookie) => cookie.trim().split("=")[0])
      .filter(Boolean)
      .filter(matches);

    for (const name of cookieNames) {
      const expiredCookie =
        `${name}=; Max-Age=0; ` +
        "Expires=Thu, 01 Jan 1970 00:00:00 GMT; " +
        `Path=/${secure}`;

      document.cookie = expiredCookie;

      for (const domain of domains) {
        document.cookie =
          `${expiredCookie}; Domain=${domain}`;
      }
    }
  } catch {
    // Cookie access may be restricted by the browser.
  }
}

function clearAnalyticsCookies(): void {
  clearFirstPartyCookies((name) =>
    /^_ga(?:_[A-Za-z0-9_]+)?$/.test(name)
  );
}

function clearAdvertisingCookies(): void {
  clearFirstPartyCookies((name) =>
    /^_(?:gcl|gac)_/.test(name)
  );
}

function initializeGoogleTagManager(
  containerId: string,
  consent: CookieConsentValue
): void {
  const googleWindow = getGoogleWindow();

  if (googleWindow.__mintaGtmStarted) {
    return;
  }

  const { dataLayer, gtag } = ensureGoogleConsentApi();

  const settings = getConsentSettings(consent);

  // Apply the visitor's persisted choice before the first GTM event.
  gtag("consent", "update", settings);
  pushConsentState(dataLayer, settings);

  dataLayer.push({
    "gtm.start": Date.now(),
    event: "gtm.js",
  });

  if (consent.analytics) {
    pushAnalyticsReady(dataLayer);
  }

  const script = document.createElement("script");

  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtm.js" +
    `?id=${encodeURIComponent(containerId)}` +
    `&l=${encodeURIComponent(GTM_DATA_LAYER_NAME)}`;

  googleWindow.__mintaGtmStarted = true;
  googleWindow.__mintaAnalyticsAllowed = consent.analytics;
  googleWindow.__mintaAdvertisingAllowed = consent.advertising;

  script.addEventListener(
    "load",
    () => {
      // Reapply the latest native Consent Mode state after the published
      // container has completed its own initialization. This keeps the
      // visitor's separate choices authoritative without requiring a
      // change in the GTM workspace.
      window.setTimeout(() => {
        const latestConsent = getCookieConsent();
        const latestSettings =
          getConsentSettings(latestConsent);

        googleWindow.gtag?.(
          "consent",
          "update",
          latestSettings
        );

        pushConsentState(dataLayer, latestSettings);
      }, 0);
    },
    { once: true }
  );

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

function synchronizeLoadedConsent(
  consent: CookieConsentValue | null
): void {
  const googleWindow = getGoogleWindow();
  const dataLayer = googleWindow.mintaDataLayer;
  const settings = getConsentSettings(consent);
  const analyticsAllowed = consent?.analytics === true;
  const advertisingAllowed = consent?.advertising === true;
  const previousAnalytics =
    googleWindow.__mintaAnalyticsAllowed === true;
  const previousAdvertising =
    googleWindow.__mintaAdvertisingAllowed === true;

  googleWindow.gtag?.("consent", "update", settings);

  if (dataLayer) {
    pushConsentState(dataLayer, settings);

    if (analyticsAllowed && !previousAnalytics) {
      pushAnalyticsReady(dataLayer);
    }
  }

  if (previousAnalytics && !analyticsAllowed) {
    clearAnalyticsCookies();
  }

  if (previousAdvertising && !advertisingAllowed) {
    clearAdvertisingCookies();
  }

  googleWindow.__mintaAnalyticsAllowed = analyticsAllowed;
  googleWindow.__mintaAdvertisingAllowed = advertisingAllowed;
}

function stopGoogleTagManager(): void {
  const googleWindow = getGoogleWindow();

  if (
    !googleWindow.__mintaGtmStarted ||
    googleWindow.__mintaGtmReloading
  ) {
    clearAnalyticsCookies();
    clearAdvertisingCookies();
    return;
  }

  googleWindow.__mintaGtmReloading = true;

  clearAnalyticsCookies();
  clearAdvertisingCookies();

  document.getElementById(GTM_SCRIPT_ID)?.remove();

  // An executed GTM runtime cannot be stopped by removing its script.
  // Reload after the native update has had a chance to be processed;
  // the next load remains tag-free under Basic Consent Mode.
  window.setTimeout(() => {
    window.location.reload();
  }, 150);
}

export default function GoogleTagManager() {
  const containerId =
    process.env.NEXT_PUBLIC_GTM_ID?.trim();

  useEffect(() => {
    function synchronizeConsent() {
      const consent = getCookieConsent();
      const analyticsAllowed = consent?.analytics === true;
      const advertisingAllowed =
        consent?.advertising === true;
      const measurementAllowed =
        analyticsAllowed || advertisingAllowed;
      const googleWindow = getGoogleWindow();
      const hasValidContainerId =
        Boolean(containerId) &&
        /^GTM-[A-Z0-9]+$/i.test(containerId!);

      // Establish denied defaults even in Basic Consent Mode, while
      // keeping the GTM network script blocked until consent exists.
      if (hasValidContainerId) {
        ensureGoogleConsentApi();
      }

      if (googleWindow.__mintaGtmStarted) {
        synchronizeLoadedConsent(consent);

        if (!measurementAllowed) {
          stopGoogleTagManager();
        }

        return;
      }

      if (!measurementAllowed) {
        clearAnalyticsCookies();
        clearAdvertisingCookies();
        return;
      }

      if (!containerId || !hasValidContainerId) {
        return;
      }

      initializeGoogleTagManager(containerId, consent!);
    }

    const unsubscribe =
      subscribeToCookieConsent(synchronizeConsent);

    synchronizeConsent();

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
