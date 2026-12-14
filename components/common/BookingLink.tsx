"use client";

import type { ComponentPropsWithoutRef } from "react";
import { useLocale } from "next-intl";
import { trackBookingClick } from "@/lib/googleTagManager";

type Props = ComponentPropsWithoutRef<"a"> & {
  position: string;
};

export default function BookingLink({ position, onClick, ...props }: Props) {
  const locale = useLocale();

  return (
    <a
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          trackBookingClick(locale, position);
        }
      }}
    />
  );
}
