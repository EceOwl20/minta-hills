import type { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export type BookingChannel = {
  id: string;
  name: string;
  logo: string;
  href: string;
  localizedUrls?: Partial<Record<Locale, string>>;
  enabled: boolean;
};

export const bookingChannels: readonly BookingChannel[] = [
  {
    id: "booking",
    name: "Booking.com",
    logo: "/images/partners/booking.svg",
    href: "https://www.booking.com/hotel/tr/minta-hills.html",

    localizedUrls: {
      en: "https://www.booking.com/hotel/tr/minta-hills.en-gb.html",
    },

    enabled: true,
  },

  {
    id: "expedia",
    name: "Expedia",
    logo: "/images/partners/expedia.svg",
    href: "https://expe.onelink.me/hnLd/d7oayiio",
    enabled: true,
  },

  {
    id: "google",
    name: "Google Hotels",
    logo: "/images/partners/google.svg",
    href: "https://www.google.com.tr/travel/hotels/entity/ChkIk4PdrfL3vr0qGg0vZy8xMXp6ODJkNzE0EAE",
    enabled: true,
  },

  {
    id: "tripadvisor",
    name: "Tripadvisor",
    logo: "/images/partners/tripadvisor.svg",
    href: "https://www.tripadvisor.com.tr/Hotel_Review-g297966-d33512770-Reviews-Minta_Hills_Villas_Kemer-Kemer_Turkish_Mediterranean_Coast.html",
    enabled: true,
  },
];