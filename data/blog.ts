import type { routing } from "@/i18n/routing";

export type BlogLocale =
  (typeof routing.locales)[number];

export type BlogPostId =
  | "furnishedVillaRental"
  | "villaComplexRental"
  | "villaReviewsComparison"
  | "honeymoonVilla"
  | "affordableVillaRental"
  | "summerVillaRental"
  | "shortStayVillaRental"
  | "fifteenDayVillaRental"
  | "entireVillaRental"
  | "monthlyVillaRental"
  | "weeklyVillaRental"
  | "gardenTerraceVilla"
  | "directVillaRental"
  | "holidayVilla"
  | "villaRentalPrices"
  | "privateVilla"
  | "seasonalVilla"
  | "bookingPlatforms"
  | "luxuryVilla"
  | "poolVilla"
  | "heatedPoolVilla"
  | "modernCountrysideVilla"
  | "villaCapacity"
  | "yearRoundVillaRental"
  | "villaRentalBooking"
  | "mintaHillsVillas"
  | "ciraliYanartasOlympos"
  | "tahtaliCableCar"
  | "phaselisGuide"
  | "kemerVillaHoliday"
  | "kemerTravelGuide";

export type CommercialBlogPostId = Extract<
  BlogPostId,
  | "furnishedVillaRental"
  | "villaComplexRental"
  | "villaReviewsComparison"
  | "honeymoonVilla"
  | "affordableVillaRental"
  | "summerVillaRental"
  | "shortStayVillaRental"
  | "fifteenDayVillaRental"
  | "entireVillaRental"
  | "monthlyVillaRental"
  | "weeklyVillaRental"
  | "gardenTerraceVilla"
  | "directVillaRental"
  | "holidayVilla"
  | "villaRentalPrices"
  | "privateVilla"
  | "seasonalVilla"
  | "bookingPlatforms"
  | "luxuryVilla"
  | "poolVilla"
  | "heatedPoolVilla"
  | "modernCountrysideVilla"
  | "villaCapacity"
  | "yearRoundVillaRental"
  | "villaRentalBooking"
  | "mintaHillsVillas"
>;

export type BlogPostConfig = {
  id: BlogPostId;
  slugs: Record<BlogLocale, string>;
  image: string;
  publishedAt: string;
  updatedAt?: string;
  status: "draft" | "published";
};

export const blogPosts = [
  {
  id: "furnishedVillaRental",
  slugs: {
    tr: "kemer-esyali-kiralik-villa",
    en: "furnished-villa-rental-in-kemer",
    de: "moeblierte-villa-in-kemer",
    ru: "meblirovannaya-villa-v-kemere",
  },
  image: "/images/interiors/new/kitchen2.jpg",
  publishedAt: "2026-12-19",
  status: "published",
},
  {
  id: "villaComplexRental",
  slugs: {
    tr: "kemer-site-icinde-kiralik-villa",
    en: "small-villa-complex-in-kemer",
    de: "kleine-villenanlage-in-kemer",
    ru: "villa-v-nebolshom-komplekse-v-kemere",
  },
  image: "/images/exteriors/new/genel5.jpg",
  publishedAt: "2026-12-18",
  status: "published",
},
  {
  id: "villaReviewsComparison",
  slugs: {
    tr: "kemer-villa-yorumlari-ve-karsilastirma",
    en: "kemer-villa-reviews-and-comparisons",
    de: "villen-in-kemer-bewertungen-und-vergleich",
    ru: "otzyvy-i-sravnenie-vill-v-kemere",
  },
  image: "/images/exteriors/hero-1.jpg",
  publishedAt: "2026-12-18",
  status: "published",
},
  {
  id: "honeymoonVilla",
  slugs: {
    tr: "kemer-balayi-villasi",
    en: "honeymoon-villa-in-kemer",
    de: "villa-fuer-die-flitterwochen-in-kemer",
    ru: "villa-dlya-medovogo-mesyatsa-v-kemere",
  },
  image: "/images/exteriors/new/genel4.jpg",
  publishedAt: "2026-12-18",
  status: "published",
},
  {
  id: "affordableVillaRental",
  slugs: {
    tr: "kemer-uygun-fiyatli-villa-kiralama",
    en: "affordable-villa-rental-in-kemer",
    de: "guenstige-villa-in-kemer-mieten",
    ru: "snyat-nedoroguyu-villu-v-kemere",
  },
  image: "/images/exteriors/new/poolgarden2.jpg",
  publishedAt: "2026-12-18",
  status: "published",
},
  {
  id: "summerVillaRental",
  slugs: {
    tr: "kemer-yazlik-villa-kiralama",
    en: "summer-villa-rental-in-kemer",
    de: "sommervilla-in-kemer-mieten",
    ru: "arenda-villy-letom-v-kemere",
  },
  image: "/images/exteriors/new/poolgarden1.jpg",
  publishedAt: "2026-12-18",
  status: "published",
},
  {
  id: "shortStayVillaRental",
  slugs: {
    tr: "kemer-gunluk-kiralik-villa",
    en: "short-stay-villa-rental-in-kemer",
    de: "villa-in-kemer-fuers-wochenende-mieten",
    ru: "posutochnaya-arenda-villy-v-kemere",
  },
  image: "/images/exteriors/new/poolgarden2.jpg",
  publishedAt: "2026-12-18",
  status: "published",
},
  {
  id: "fifteenDayVillaRental",
  slugs: {
    tr: "kemer-15-gunluk-kiralik-villa",
    en: "15-day-villa-rental-in-kemer",
    de: "villa-fuer-15-tage-in-kemer-mieten",
    ru: "snyat-villu-na-15-dney-v-kemere",
  },
  image: "/images/exteriors/new/poolgarden3.jpg",
  publishedAt: "2026-12-17",
  status: "published",
},
  {
  id: "entireVillaRental",
  slugs: {
    tr: "kemer-mustakil-villa",
    en: "rent-an-entire-villa-in-kemer",
    de: "ganze-villa-in-kemer-mieten",
    ru: "snyat-villu-tselikom-v-kemere",
  },
  image: "/images/exteriors/new/poolgarden4.jpg",
  publishedAt: "2026-12-17",
  status: "published",
},
  {
  id: "monthlyVillaRental",
  slugs: {
    tr: "kemer-aylik-kiralik-villa",
    en: "monthly-villa-rental-in-kemer",
    de: "villa-fuer-einen-monat-in-kemer",
    ru: "snyat-villu-na-mesyats-v-kemere",
  },
  image: "/images/interiors/new/saloon4.jpg",
  publishedAt: "2026-12-17",
  status: "published",
},
  {
  id: "weeklyVillaRental",
  slugs: {
    tr: "kemer-haftalik-kiralik-villa",
    en: "weekly-villa-rental-in-kemer",
    de: "villa-fuer-eine-woche-in-kemer",
    ru: "snyat-villu-na-nedelyu-v-kemere",
  },
  image: "/images/interiors/new/doublebedroom1.jpg",
  publishedAt: "2026-12-16",
  status: "published",
},
  {
  id: "gardenTerraceVilla",
  slugs: {
    tr: "kemer-bahceli-terasli-villa",
    en: "kemer-villa-garden-balconies-terrace",
    de: "villa-mit-garten-und-balkonen-in-kemer",
    ru: "villa-s-sadom-i-balkonami-v-kemere",
  },
  image: "/images/exteriors/new/genel6.jpg",
  publishedAt: "2026-12-16",
  status: "published",
},
  {
  id: "directVillaRental",
  slugs: {
    tr: "kemer-sahibinden-kiralik-villa",
    en: "book-a-villa-direct-in-kemer",
    de: "villa-in-kemer-direkt-buchen",
    ru: "snyat-villu-napryamuyu-v-kemere",
  },
  image: "/images/exteriors/new/genel3.jpg",
  publishedAt: "2026-12-16",
  status: "published",
},
  {
  id: "holidayVilla",
  slugs: {
    tr: "kemer-tatil-villasi",
    en: "holiday-villa-in-kemer",
    de: "ferienvilla-in-kemer",
    ru: "villa-dlya-otdyha-v-kemere",
  },
  image: "/images/exteriors/new/genel2.jpg",
  publishedAt: "2026-12-16",
  status: "published",
},
  {
  id: "villaRentalPrices",
  slugs: {
    tr: "kemer-villa-kiralama-fiyatlari",
    en: "villa-rental-prices-in-kemer",
    de: "mietpreise-fuer-villen-in-kemer",
    ru: "tseny-na-arendu-vill-v-kemere",
  },
  image: "/images/exteriors/new/gardengate.jpg",
  publishedAt: "2026-12-15",
  status: "published",
},
  {
  id: "privateVilla",
  slugs: {
    tr: "kemer-ozel-villa",
    en: "private-villa-in-kemer",
    de: "private-villa-in-kemer",
    ru: "chastnaya-villa-v-kemere",
  },
  image: "/images/exteriors/new/gardengate3.jpg",
  publishedAt: "2026-12-15",
  status: "published",
},
  {
  id: "seasonalVilla",
  slugs: {
    tr: "kemer-sezonluk-kiralik-villa",
    en: "seasonal-villa-rental-in-kemer",
    de: "villa-in-kemer-zur-saisonmiete",
    ru: "arenda-villy-na-sezon-v-kemere",
  },
  image: "/images/exteriors/new/gardengate2.jpg",
  publishedAt: "2026-12-15",
  status: "published",
},
  {
  id: "bookingPlatforms",
  slugs: {
    tr: "kemer-villa-rezervasyon-platformlari",
    en: "kemer-villa-booking-platforms",
    de: "villa-in-kemer-buchen-portale",
    ru: "bronirovanie-villy-v-kemere",
  },
  image: "/images/exteriors/new/garden3.jpg",
  publishedAt: "2026-12-15",
  status: "published",
},
  {
  id: "luxuryVilla",
  slugs: {
    tr: "kemer-luks-villa",
    en: "luxury-villas-in-kemer",
    de: "luxusvilla-in-kemer",
    ru: "roskoshnye-villy-v-kemere",
  },
  image: "/images/exteriors/new/villa1.jpg",
  publishedAt: "2026-12-15",
  status: "published",
},
  {
    id: "poolVilla",
    slugs: {
      tr: "kemer-havuzlu-villa",
      en: "kemer-villas-with-pool",
      de: "villa-mit-pool-in-kemer",
      ru: "villa-s-basseynom-v-kemere",
    },
    image: "/images/exteriors/new/pool2.jpg",
    publishedAt: "2026-12-14",
    status: "published",
  },
  {
    id: "heatedPoolVilla",
    slugs: {
      tr: "kemer-isitmali-havuzlu-villa",
      en: "kemer-villa-with-heated-pool",
      de: "villa-mit-beheiztem-pool-in-kemer",
      ru: "villa-s-podogrevaemym-basseynom-v-kemere",
    },
    image: "/images/exteriors/pool-2.jpg",
    publishedAt: "2026-12-08",
    status: "published",
  },
  {
    id: "modernCountrysideVilla",
    slugs: {
      tr: "kemer-modern-kir-villasi",
      en: "modern-countryside-villa-in-kemer",
      de: "moderne-landvilla-in-kemer",
      ru: "sovremennaya-zagorodnaya-villa-v-kemere",
    },
    image: "/images/exteriors/new/villa2.jpg",
    publishedAt: "2026-12-08",
    status: "published",
  },
  {
    id: "villaCapacity",
    slugs: {
      tr: "kemerde-villa-kapasitesi-ve-yatak-yerlesimi",
      en: "villa-capacity-and-bedroom-layout-in-kemer",
      de: "villa-in-kemer-belegung-und-schlafzimmer",
      ru: "vmestimost-i-spalni-villy-v-kemere",
    },
    image: "/images/exteriors/new/villa3.jpg",
    publishedAt: "2026-12-08",
    status: "published",
  },
  {
    id: "yearRoundVillaRental",
    slugs: {
      tr: "kemer-yaz-kis-kiralik-villa",
      en: "year-round-villa-rental-in-kemer",
      de: "villa-in-kemer-ganzjaehrig-mieten",
      ru: "arenda-villy-v-kemere-kruglyy-god",
    },
    image: "/images/exteriors/hero-1.jpg",
    publishedAt: "2026-12-08",
    status: "published",
  },
  {
    id: "villaRentalBooking",
    slugs: {
      tr: "kemerde-villa-kiralama-ve-rezervasyon",
      en: "rent-and-book-a-villa-in-kemer",
      de: "eine-villa-in-kemer-mieten-und-buchen",
      ru: "arenda-i-bronirovanie-villy-v-kemere",
    },
    image: "/images/exteriors/villa-night.jpg",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-08",
    status: "published",
  },
  {
    id: "mintaHillsVillas",
    slugs: {
      tr: "kemer-villa",
      en: "villas-in-kemer",
      de: "villen-in-kemer",
      ru: "villy-v-kemere",
    },
    image: "/images/exteriors/villa-1.jpg",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-08",
    status: "published",
  },
  {
    id: "ciraliYanartasOlympos",
    slugs: {
      tr: "cirali-yanartas-olympos-gezi-rehberi",
      en: "cirali-yanartas-olympos-travel-guide",
      de: "cirali-yanartas-olympos-reisefuehrer",
      ru: "cirali-yanartas-olympos-putevoditel",
    },
    image: "/images/blog/cirali-yanartas.jpg",
    publishedAt: "2026-08-13",
    status: "published",
  },
  {
    id: "tahtaliCableCar",
    slugs: {
      tr: "tahtali-dagi-olympos-teleferik-rehberi",
      en: "tahtali-mountain-olympos-cable-car-guide",
      de: "tahtali-berg-olympos-seilbahn-reisefuehrer",
      ru: "tahtali-olympos-kanatnaya-doroga",
    },
    image: "/images/blog/tahtali-dagi.jpg",
    publishedAt: "2026-08-12",
    status: "published",
  },
  {
    id: "phaselisGuide",
    slugs: {
      tr: "phaselis-antik-kenti-gezi-rehberi",
      en: "phaselis-ancient-city-travel-guide",
      de: "phaselis-antike-stadt-reisefuehrer",
      ru: "phaselis-putevoditel",
    },
    image: "/images/blog/phaselis-antik-kenti.jpg",
    publishedAt: "2026-08-11",
    status: "published",
  },
  {
    id: "kemerVillaHoliday",
    slugs: {
      tr: "kemer-villa-tatili-rehberi",
      en: "kemer-villa-holiday-guide",
      de: "kemer-villenurlaub-reisefuehrer",
      ru: "otdyh-na-ville-v-kemere",
    },
    image: "/images/blog/kemer-villa-tatili.jpg",
    publishedAt: "2026-08-10",
    status: "published",
  },
  {
    id: "kemerTravelGuide",
    slugs: {
      tr: "kemer-gezilecek-yerler-gezi-rehberi",
      en: "things-to-do-in-kemer-travel-guide",
      de: "kemer-sehenswuerdigkeiten-reisefuehrer",
      ru: "kemer-dostoprimechatelnosti-putevoditel",
    },
    image: "/images/blog/kemer-gezi-rehberi.jpg",
    publishedAt: "2026-08-09",
    status: "published",
  },
] as const satisfies readonly BlogPostConfig[];

export type BlogContentSection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  list?: readonly string[];
};

export type BlogArticleContent = {
  intro: string;
  sections: readonly BlogContentSection[];
  outro?: string;
  sources?: string;
};