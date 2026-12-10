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
  id: "airbnb",
  name: "Airbnb",
  logo: "/images/partners/airbnb.svg",
  href: "https://www.airbnb.com.tr/rooms/1169607738161973766?adults=1&s=67&unique_share_id=dddaf6f9-664d-4c7e-b036-e33fc01c3940",
  enabled: true,
},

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
  href: "https://www.emergingtravel.com/",
  enabled: true,
},

{
  id: "jollytur",
  name: "Jolly",
  logo: "/images/partners/jollytur.svg",
  href: "https://www.jollytur.com",
  enabled: true,
},
{
  id: "namilaTour",
  name: "Namila Tour",
  logo: "/images/partners/namila-tour.svg",
  href: "https://www.namila.com/",
  enabled: true,
},
{
  id: "ratebeds",
  name: "Ratebeds",
  logo: "/images/partners/ratebeds.svg",
  href: "https://ratebeds.com/",
  enabled: true,
},
{
  id: "tatilbudur",
  name: "TatilBudur",
  logo: "/images/partners/tatilbudur.svg",
  href: "https://www.tatilbudur.com/minta-hills-villas-kemer?tb_source=1004&gad_source=1&gad_campaignid=12464094414&gbraid=0AAAAADsCO0JKGCJHh_PQ1iLUIXNHLUVdW&gclid=CjwKCAiAoL_YBhAnEiwADSU8EsadNXWD4IxNoNzrzCricP9Lp0heJsL6m7902C08GPh9J4nRsI95wBoCpVIQAvD_BwE",
  enabled: true,
},
{
  id: "tatilox",
  name: "Tatilox",
  logo: "/images/partners/tatilox.svg",
  href: "https://www.tatilox.com/",
  enabled: true,
},
];