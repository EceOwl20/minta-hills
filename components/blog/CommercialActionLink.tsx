"use client";

import type { ReactNode } from "react";

import type { BlogLocale } from "@/data/blog";

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[];
};

type Props = {
  href: string;
  eventName:
  | "booking_click"
  | "availability_contact_click"
  | "capacity_enquiry_click";
  landingGroup:  23 | 24 | 25 | 26;
  locale: BlogLocale;
  className?: string;
  children: ReactNode;
};

export default function CommercialActionLink({
  href,
  eventName,
  landingGroup,
  locale,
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
        const analyticsWindow = window as AnalyticsWindow;
        analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
        analyticsWindow.dataLayer.push({
          event: eventName,
          landing_group: landingGroup,
          language: locale,
        });
      }}
      className={className}
    >
      {children}
    </a>
  );
}
