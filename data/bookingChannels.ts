import type { routing } from "@/i18n/routing";

type Locale = (typeof routing.locales)[number];

export type BookingChannel = {
  id: string;
  name: string;
  logo: string;
  href: string;
  localizedUrls?: Partial<Record<Locale, string>>;
  reviewHref?: string;
  localizedReviewUrls?: Partial<Record<Locale, string>>;
  enabled: boolean;
};

export const bookingChannels: readonly BookingChannel[] = [

{
  id: "airbnb",
  name: "Airbnb",
  logo: "/images/partners/airbnb.svg",
  href: "https://www.airbnb.com.tr/rooms/1169607738161973766",
  reviewHref: "https://www.airbnb.com.tr/rooms/1169607738161973766",
  enabled: true,
},

  {
    id: "booking",
    name: "Booking.com",
    logo: "/images/partners/booking.svg",
    href: "https://www.booking.com/hotel/tr/minta-hills.tr.html",

    localizedUrls: {
      tr: "https://www.booking.com/hotel/tr/minta-hills.tr.html",
      en: "https://www.booking.com/hotel/tr/minta-hills.en-gb.html",
      de: "https://www.booking.com/hotel/tr/minta-hills.de.html",
      ru: "https://www.booking.com/hotel/tr/minta-hills.ru.html",
    },
    reviewHref: "https://www.booking.com/hotel/tr/minta-hills.tr.html",
    localizedReviewUrls: {
      tr: "https://www.booking.com/hotel/tr/minta-hills.tr.html",
      en: "https://www.booking.com/hotel/tr/minta-hills.en-gb.html",
      de: "https://www.booking.com/hotel/tr/minta-hills.de.html",
      ru: "https://www.booking.com/hotel/tr/minta-hills.ru.html",
    },
    enabled: true,
  },

  {
    id: "expedia",
    name: "Expedia",
    logo: "/images/partners/expedia.svg",
    href: "https://www.expedia.com/Kemer-Hotels-Minta-Hills-Villas-Kemer.h106692426.Hotel-Information",
    reviewHref: "https://www.expedia.com/Kemer-Hotels-Minta-Hills-Villas-Kemer.h106692426.Hotel-Information",
    enabled: true,
  },

  // {
  //   id: "google",
  //   name: "Google Hotels",
  //   logo: "/images/partners/google.svg",
  //   href: "https://www.google.com.tr/travel/hotels/entity/ChkIk4PdrfL3vr0qGg0vZy8xMXp6ODJkNzE0EAE",
  //   enabled: true,
  // },

  // {
  //   id: "tripadvisor",
  //   name: "Tripadvisor",
  //   logo: "/images/partners/tripadvisor.svg",
  //   href: "https://www.tripadvisor.com.tr/Hotel_Review-g297966-d33512770-Reviews-Minta_Hills_Villas_Kemer-Kemer_Turkish_Mediterranean_Coast.html",
  //   enabled: true,
  // },

  {
  id: "holidayGateTravel",
  name: "Holiday Gate Travel",
  logo: "/images/partners/holiday-gate-travel.svg",
  href: "",
  enabled: true,
},

  {
  id: "emergingTravel",
  name: "Emerging Travel",
  logo: "/images/partners/emerging-travel.svg",
  href: "https://ostrovok.ru/hotel/turkey/kemer/mid13124603/minta_hills_villas_kemer_villa/",
  enabled: true,
},

{
  id: "jollytur",
  name: "Jolly",
  logo: "/images/partners/jollytur.svg",
  href: "",
  enabled: true,
},
{
  id: "namilaTour",
  name: "Namila Tour",
  logo: "/images/partners/namila-tour.svg",
  href: "",
  enabled: true,
},
{
  id: "ratebeds",
  name: "Ratebeds",
  logo: "/images/partners/ratebeds.svg",
  href: "",
  enabled: true,
},
{
  id: "tatilbudur",
  name: "TatilBudur",
  logo: "/images/partners/tatilbudur.svg",
  href: "https://www.tatilbudur.com/minta-hills-villas-kemer",
  reviewHref: "https://www.tatilbudur.com/minta-hills-villas-kemer",
  enabled: true,
},
{
  id: "tatilox",
  name: "Tatilox",
  logo: "/images/partners/tatilox.svg",
  href: "https://www.tatilox.com/tesis-detayi/kod-0754-antalya-kemer-ortak-havuzlu-luks-villa/",
  enabled: true,
},
];
