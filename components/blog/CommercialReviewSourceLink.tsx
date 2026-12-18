"use client";

import type { ReactNode } from "react";
import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

export type ReviewPlatform = "booking" | "expedia" | "otelpuan";

type Props = {
  href: string;
  platform: ReviewPlatform;
  locale: BlogLocale;
  landingGroup: CommercialLandingGroup;
  className?: string;
  children: ReactNode;
};

export default function CommercialReviewSourceLink({
  href,
  platform,
  locale,
  landingGroup,
  className,
  children,
}: Props) {
  function trackReviewSource() {
    if (!hasCookieConsent("analytics")) return;

    // Only send the platform and standard attribution fields.
    // Do not send the URL, guest review, rating or calculator inputs.
    pushGoogleTagManagerEvent({
      event: "review_source_click",
      landing_group: landingGroup,
      ad_group_id: String(landingGroup).padStart(2, "0"),
      language: locale,
      page_language: locale,
      platform,
    });
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackReviewSource}
      className={className}
    >
      {children}
    </a>
  );
}
