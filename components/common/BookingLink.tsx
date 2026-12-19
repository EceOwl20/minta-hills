"use client";

import { useEffect, useState, type ComponentPropsWithoutRef } from "react";
import { useLocale } from "next-intl";
import { trackBookingClick } from "@/lib/googleTagManager";
import { withAttribution } from "@/lib/attribution";

type Props = ComponentPropsWithoutRef<"a"> & {
  position: string;
};

export default function BookingLink({ position, onClick, href, ...props }: Props) {
  const locale = useLocale();
  const [finalHref, setFinalHref] = useState(href);

  useEffect(() => {
    if (href) setFinalHref(withAttribution(href));
  }, [href]);

  return (
    <a
      {...props}
      href={finalHref}
      onClick={(event) => {
        // Tıklama anında en güncel UTM'leri tekrar ekle
        if (href) event.currentTarget.href = withAttribution(href);

        onClick?.(event);
        if (!event.defaultPrevented) {
          trackBookingClick(locale, position);
        }
      }}
    />
  );
}