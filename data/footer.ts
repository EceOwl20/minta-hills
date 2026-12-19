import type { Locale } from "@/i18n/routing";

type FooterBookingPlatform = {
  id: string;
  name: string;
  logo: string;
  href: string;
  localizedUrls?: Partial<Record<Locale, string>>;
};

export const bookingPlatforms: readonly FooterBookingPlatform[] = [
  {
    id: "tripadvisor",
    name: "Tripadvisor",
    logo: "/images/branding/tripadvisor.svg",
    href: "https://www.tripadvisor.com.tr/Hotel_Review-g297966-d33512770-Reviews-Minta_Hills_Villas_Kemer-Kemer_Turkish_Mediterranean_Coast.html",
  },
  {
    id: "booking",
    name: "Booking.com",
    logo: "/images/branding/booking.svg",
    href: "https://www.booking.com/hotel/tr/minta-hills.tr.html",
    localizedUrls: {
      tr: "https://www.booking.com/hotel/tr/minta-hills.tr.html",
      en: "https://www.booking.com/hotel/tr/minta-hills.en-gb.html",
      de: "https://www.booking.com/hotel/tr/minta-hills.de.html",
      ru: "https://www.booking.com/hotel/tr/minta-hills.ru.html",
    },
  },
  {
    id: "airbnb",
    name: "Airbnb",
    logo: "/images/branding/airbnb.svg",
    href: "https://www.airbnb.com.tr/rooms/1169607738161973766?adults=1&s=67&unique_share_id=dddaf6f9-664d-4c7e-b036-e33fc01c3940",
  },
];
