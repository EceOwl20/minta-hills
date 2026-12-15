"use client";

import type { ReactNode } from "react";

import type { BlogLocale } from "@/data/blog";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

type Props = {
  href: string;
  eventName:
    | "booking_click"
    | "availability_contact_click"
    | "capacity_enquiry_click"
    | "countryside_villa_enquiry_click"
    | "pool_heating_enquiry_click"
    | "pool_villa_enquiry_click"
    | "luxury_villa_enquiry_click";
  landingGroup: 1 | 2 | 3 | 22 | 23 | 24 | 25 | 26;
  locale: BlogLocale;
  ctaPosition?:
    | "primary"
    | "closing"
    | "ota_direct_booking";
  className?: string;
  children: ReactNode;
};

export default function CommercialActionLink({
  href,
  eventName,
  landingGroup,
  locale,
  ctaPosition,
  className,
  children,
}: Props) {
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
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
        });
      }}
      className={className}
    >
      {children}
    </a>
  );
}