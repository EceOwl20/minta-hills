export const COOKIE_CONSENT_VERSION = 3;

export const COOKIE_CONSENT_KEY =
  "minta-hills:cookie-consent:v3";

const LEGACY_COOKIE_CONSENT_KEYS = [
  "minta-hills:cookie-consent:v1",
  "minta-hills:cookie-consent:v2",
] as const;

export const COOKIE_CONSENT_EVENT =
  "minta-hills:consent-change";

export const COOKIE_PREFERENCES_EVENT =
  "minta-hills:open-cookie-preferences";

export const COOKIE_CONSENT_DURATION_DAYS = 180;

const COOKIE_CONSENT_DURATION_MS =
  COOKIE_CONSENT_DURATION_DAYS * 24 * 60 * 60 * 1000;

const MAX_TIMEOUT_MS = 2_147_483_647;

// Optional cookie categories.
export type CookieConsentPreferences = {
  functional: boolean;
  analytics: boolean;
  advertising: boolean;
};

export type CookieConsentCategory =
  | "necessary"
  | keyof CookieConsentPreferences;

// Stored consent record.
export type CookieConsentValue = Readonly<
  CookieConsentPreferences & {
    necessary: true;
    version: number;
    consentDate: number;
    expiresAt: number;
  }
>;

export type CookieConsentSnapshot =
  | CookieConsentValue
  | null
  | "pending";

// Stable snapshots for useSyncExternalStore.
let cachedRawConsent: string | null = null;
let cachedConsent: CookieConsentValue | null = null;

// Session fallback when localStorage is unavailable.
let sessionConsent: CookieConsentValue | null = null;
let useSessionFallback = false;

// Validate stored consent data.
function parseCookieConsent(
  raw: string
): CookieConsentValue | null {
  try {
    const value: unknown = JSON.parse(raw);

    if (
      typeof value !== "object" ||
      value === null
    ) {
      return null;
    }

    const consent =
      value as Partial<CookieConsentValue>;

    if (
      consent.version !== COOKIE_CONSENT_VERSION ||
      consent.necessary !== true ||
      typeof consent.functional !== "boolean" ||
      typeof consent.analytics !== "boolean" ||
      typeof consent.advertising !== "boolean" ||
      typeof consent.consentDate !== "number" ||
      typeof consent.expiresAt !== "number" ||
      !Number.isSafeInteger(consent.consentDate) ||
      !Number.isSafeInteger(consent.expiresAt) ||
      consent.consentDate <= 0 ||
      consent.expiresAt - consent.consentDate !==
        COOKIE_CONSENT_DURATION_MS
    ) {
      return null;
    }

    return Object.freeze({
      necessary: true,
      functional: consent.functional,
      analytics: consent.analytics,
      advertising: consent.advertising,
      version: COOKIE_CONSENT_VERSION,
      consentDate: consent.consentDate,
      expiresAt: consent.expiresAt,
    });
  } catch {
    return null;
  }
}

// Check whether consent is still valid.
function isConsentValid(
  consent: CookieConsentValue | null
): consent is CookieConsentValue {
  if (!consent) return false;

  const now = Date.now();

  return (
    consent.version === COOKIE_CONSENT_VERSION &&
    consent.consentDate <= now &&
    consent.expiresAt > now
  );
}

// Read the current cookie preferences.
export function getCookieConsent(): CookieConsentValue | null {
  if (typeof window === "undefined") {
    return null;
  }

  if (useSessionFallback) {
    return isConsentValid(sessionConsent)
      ? sessionConsent
      : null;
  }

  try {
    const raw = window.localStorage.getItem(
      COOKIE_CONSENT_KEY
    );

    // Parse only when the stored value changes.
    if (raw !== cachedRawConsent) {
      cachedRawConsent = raw;

      cachedConsent = raw
        ? parseCookieConsent(raw)
        : null;
    }

    return isConsentValid(cachedConsent)
      ? cachedConsent
      : null;
  } catch {
    return null;
  }
}

// Server snapshot for hydration.
export function getServerCookieConsentSnapshot(): CookieConsentSnapshot {
  return "pending";
}

// Save category-based cookie preferences.
// Returns true when the preference is persisted.
export function setCookieConsent(
  preferences: CookieConsentPreferences
): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  const consentDate = Date.now();

  const consent: CookieConsentValue = Object.freeze({
    necessary: true,
    functional: preferences.functional === true,
    analytics: preferences.analytics === true,
    advertising: preferences.advertising === true,
    version: COOKIE_CONSENT_VERSION,
    consentDate,
    expiresAt:
      consentDate + COOKIE_CONSENT_DURATION_MS,
  });

  const raw = JSON.stringify(consent);

  let persisted = false;

  try {
    window.localStorage.setItem(
      COOKIE_CONSENT_KEY,
      raw
    );

    // Earlier versions did not contain a separate advertising choice.
    // Remove them instead of interpreting analytics consent as ad consent.
    for (const key of LEGACY_COOKIE_CONSENT_KEYS) {
      window.localStorage.removeItem(key);
    }

    cachedRawConsent = raw;
    cachedConsent = consent;

    sessionConsent = null;
    useSessionFallback = false;

    persisted = true;
  } catch {
    // Keep preferences available for the current page session.
    sessionConsent = consent;
    useSessionFallback = true;

    // Prevent an older preference from being reused
    // if the new value could not be saved.
    try {
      window.localStorage.removeItem(
        COOKIE_CONSENT_KEY
      );
    } catch {
      // Storage may be completely unavailable.
    }
  }

  window.dispatchEvent(
    new Event(COOKIE_CONSENT_EVENT)
  );

  return persisted;
}

// Accept all optional cookies.
export function acceptAllCookies(): boolean {
  return setCookieConsent({
    functional: true,
    analytics: true,
    advertising: true,
  });
}

// Reject all optional cookies.
export function rejectAllCookies(): boolean {
  return setCookieConsent({
    functional: false,
    analytics: false,
    advertising: false,
  });
}

// Check permission for a specific category.
export function hasCookieConsent(
  category: CookieConsentCategory
): boolean {
  if (category === "necessary") {
    return true;
  }

  const consent = getCookieConsent();

  return consent?.[category] === true;
}

// Open the cookie preferences panel.
export function openCookiePreferences(): void {
  if (typeof window === "undefined") return;

  window.dispatchEvent(
    new Event(COOKIE_PREFERENCES_EVENT)
  );
}

// Subscribe to consent changes.
export function subscribeToCookieConsent(
  callback: () => void
): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  let expirationTimer: number | undefined;

  function clearExpirationTimer() {
    if (expirationTimer !== undefined) {
      window.clearTimeout(expirationTimer);
      expirationTimer = undefined;
    }
  }

  function scheduleExpiration() {
    clearExpirationTimer();

    const consent = getCookieConsent();

    if (!consent) return;

    const remaining =
      consent.expiresAt - Date.now();

    expirationTimer = window.setTimeout(
      notify,
      Math.min(
        Math.max(remaining, 1),
        MAX_TIMEOUT_MS
      )
    );
  }

  function notify() {
    callback();
    scheduleExpiration();
  }

  function handleStorage(event: StorageEvent) {
    if (
      event.key !== COOKIE_CONSENT_KEY &&
      event.key !== null
    ) {
      return;
    }

    try {
      if (
        event.storageArea &&
        event.storageArea !== window.localStorage
      ) {
        return;
      }
    } catch {
      return;
    }

    // A change in another tab takes precedence.
    sessionConsent = null;
    useSessionFallback = false;

    notify();
  }

  function handleVisibilityChange() {
    if (document.visibilityState === "visible") {
      notify();
    }
  }

  window.addEventListener(
    "storage",
    handleStorage
  );

  window.addEventListener(
    COOKIE_CONSENT_EVENT,
    notify
  );

  window.addEventListener(
    "focus",
    notify
  );

  document.addEventListener(
    "visibilitychange",
    handleVisibilityChange
  );

  scheduleExpiration();

  return () => {
    clearExpirationTimer();

    window.removeEventListener(
      "storage",
      handleStorage
    );

    window.removeEventListener(
      COOKIE_CONSENT_EVENT,
      notify
    );

    window.removeEventListener(
      "focus",
      notify
    );

    document.removeEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
  };
}
