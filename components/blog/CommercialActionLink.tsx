"use client";

import type { ReactNode } from "react";

import type { BlogLocale } from "@/data/blog";
import {
  supportsCommercialTracking,
  type CommercialLandingGroup,
  type CommercialEventName,
} from "@/data/commercialBlogTracking";

import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

type Props = {
  href: string;
  eventName: CommercialEventName;
  landingGroup: CommercialLandingGroup;
  locale: BlogLocale;
  ctaPosition?:
    | "primary"
    | "closing"
    | "ota_direct_booking"
    | "article_body"
    | "ota_partner";
  partner?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
};

export default function CommercialActionLink({
  href,
  eventName,
  landingGroup,
  locale,
  ctaPosition,
  partner,
  ariaLabel,
  className,
  children,
}: Props) {
  const isExternal = href.startsWith("http");

  const supportsPlacement =
    supportsCommercialTracking(landingGroup);

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      {...(isExternal
        ? {
            target: "_blank",
            rel: "noopener noreferrer",
          }
        : {})}
      onClick={() => {
        if (!hasCookieConsent("analytics")) {
          return;
        }

        pushGoogleTagManagerEvent({
          event: eventName,
          landing_group: landingGroup,
          language: locale,
          ad_group_id: String(landingGroup).padStart(2, "0"),
          page_language: locale,
          cta_position: ctaPosition ?? null,

          ...(supportsPlacement
            ? {
                placement: ctaPosition ?? null,
              }
            : {}),

          ...(eventName === "partner_click" && partner
            ? { partner }
            : {}),
        });
      }}
      className={className}
    >
      {children}
    </a>
  );
}