import { hasCookieConsent } from "@/lib/cookieConsent";

const STORAGE_KEY = "minta_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid", "fbclid"];
const BOOKING_HOSTS = ["minta-hills-kemer.rezervasyonal.com"];

type Attribution = Record<string, string>;

let memoryAttribution: Attribution = {};

function persistIfAllowed(): void {
  if (!hasCookieConsent("analytics")) return;
  if (Object.keys(memoryAttribution).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(memoryAttribution));
  } catch {
    // Depolama engellenmiş olabilir
  }
}

export function captureAttribution(): void {
  const params = new URLSearchParams(window.location.search);
  const keys = hasCookieConsent("advertising")
    ? [...UTM_KEYS, ...CLICK_ID_KEYS]
    : UTM_KEYS;

  const found: Attribution = {};
  for (const key of keys) {
    const value = params.get(key);
    if (value) found[key] = value.slice(0, 200);
  }

  // Yeni UTM yoksa eskisini ezme
  if (Object.keys(found).length > 0) memoryAttribution = found;

  persistIfAllowed();
}

export function getAttribution(): Attribution {
  if (Object.keys(memoryAttribution).length > 0) return memoryAttribution;
  if (!hasCookieConsent("analytics")) return {};
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function withAttribution(url: string): string {
  try {
    captureAttribution();
    const target = new URL(url);
    if (!BOOKING_HOSTS.includes(target.hostname)) return url;

    for (const [key, value] of Object.entries(getAttribution())) {
      if (!target.searchParams.has(key)) target.searchParams.set(key, value);
    }
    return target.toString();
  } catch {
    return url;
  }
}