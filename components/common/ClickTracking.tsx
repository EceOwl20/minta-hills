"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

function classify(href: string): string | null {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  try {
    const host = new URL(href, window.location.href).hostname;
    if (host === "wa.me" || host === "api.whatsapp.com") {
      return "whatsapp_click";
    }
  } catch {
    // Geçersiz URL
  }
  return null;
}

export default function ClickTracking() {
  useEffect(() => {
   function onClick(e: MouseEvent) {
  const anchor = (e.target as Element | null)?.closest?.("a[href]");
  if (!anchor) return;

  const location = anchor.getAttribute("data-track-location") ?? "unknown";
  const platform = anchor.getAttribute("data-platform");

  if (platform) {
    trackEvent("platform_click", { platform, cta_position: location });
    return;
  }

  const eventName = classify(anchor.getAttribute("href") ?? "");
  if (!eventName) return;

  trackEvent(eventName, { cta_position: location });
}

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
