"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";

import {
  getCookieConsent,
  subscribeToCookieConsent,
} from "@/lib/cookieConsent";

function getServerConsentSnapshot() {
  return null;
}

export default function GoogleTagManager() {
  const consent = useSyncExternalStore(
    subscribeToCookieConsent,
    getCookieConsent,
    getServerConsentSnapshot
  );
  const containerId = process.env.NEXT_PUBLIC_GTM_ID?.trim();

  if (
    consent !== "accepted" ||
    !containerId ||
    !/^GTM-[A-Z0-9]+$/i.test(containerId)
  ) {
    return null;
  }

  return (
    <>
      <Script id="google-tag-manager-data-layer" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
          window.gtag('js', new Date());
        `}
      </Script>

      <Script
        id="google-tag-manager"
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`}
        strategy="afterInteractive"
        async
      />
    </>
  );
}
