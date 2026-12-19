"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";
import { subscribeToCookieConsent } from "@/lib/cookieConsent";

export default function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
    return subscribeToCookieConsent(() => captureAttribution());
  }, []);

  return null;
}