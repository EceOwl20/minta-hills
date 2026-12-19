import { hasLocale } from "next-intl";

import { routing } from "@/i18n/routing";
import { siteConfig } from "@/data/site";
import { withAttribution } from "@/lib/attribution";

export function getReservationUrl(locale: string): string {
  const validLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  return siteConfig.reservation.urls[validLocale];
}

export function getLocalDateInputValue(
  date = new Date()
): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

type ReservationSearch = {
  checkIn?: string;
  checkOut?: string;
  adults: number;
  children: number;
  childAges?: number[];
};

export function buildReservationUrl(
  locale: string,
  search: ReservationSearch
): string {
  const url = new URL(getReservationUrl(locale));

  if (search.checkIn && search.checkOut) {
    url.searchParams.set("checkin", search.checkIn);
    url.searchParams.set("checkout", search.checkOut);
  }

  url.searchParams.set("adult", String(search.adults));
  url.searchParams.set("child", String(search.children));

  if (search.childAges?.length) {
    url.searchParams.set("ChildAges", search.childAges.join("+"));
  }

  return withAttribution(url.toString());
}
