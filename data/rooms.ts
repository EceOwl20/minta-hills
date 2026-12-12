import type { Locale } from "@/i18n/routing";

// Shared villa features
export const sharedRoomFeatures = {
  area: 145,
  capacity: 6,
  bedrooms: 3,
  bathrooms: 2,
  balconies: 3,
} as const;

export type RoomId = "corner" | "standard" | "promo";

export type RoomSlugs = Record<Locale, string>;

export const roomSlugs = {
  corner: {
    tr: "kose-villa",
    en: "corner-villa",
    de: "eckvilla",
    ru: "uglovaya-villa",
  },

  standard: {
    tr: "standart-villa",
    en: "standard-villa",
    de: "standardvilla",
    ru: "standartnaya-villa",
  },

  promo: {
    tr: "promo-villa",
    en: "promo-villa",
    de: "promo-villa",
    ru: "promo-villa",
  },
} as const satisfies Record<RoomId, RoomSlugs>;

export type RoomImage = {
  src: string;
  altKey: string;
};

export type RoomDefinition = {
  id: RoomId;
  slugs: RoomSlugs;
  count: number;
  hero: string | null;
  exteriorImages: RoomImage[];
  viewImages: RoomImage[];
  interiorImages: RoomImage[];
};

// Temporary shared hero image
export const defaultRoomHero =
  "/images/exteriors/genel2.webp";

// Shared interior gallery
export const sharedInteriorImages: RoomImage[] = [
  {
    src: "/images/interiors/new/saloon3.jpg",
    altKey: "common.imageAlt.livingRoom",
  },
  {
    src: "/images/interiors/new/doublebedroom1.jpg",
    altKey: "common.imageAlt.bedroom",
  },
  {
    src: "/images/interiors/new/kitchen2.jpg",
    altKey: "common.imageAlt.kitchen",
  },
];

// Room categories
export const rooms: RoomDefinition[] = [
  // Corner Villa
  {
    id: "corner",

    slugs: roomSlugs.corner,

    count: 2,

    hero: "/images/exteriors/new/corner.png",

    exteriorImages: [
      {
        src: "/images/exteriors/new/corner.png",
        altKey: "corner.exteriorImageAlt",
      },
       {
        src: "/images/exteriors/new/villa2.jpg",
        altKey: "corner.viewImageAlt",
      },
        {
        src: "/images/exteriors/new/villa4.jpg",
        altKey: "corner.viewImageAlt",
      },
    ],

    viewImages: [
      {
        src: "/images/exteriors/new/corner.png",
        altKey: "corner.viewImageAlt",
      },
       {
        src: "/images/exteriors/new/villa2.jpg",
        altKey: "corner.viewImageAlt",
      },
    ],

    interiorImages: [],
  },

  // Standard Villa
  {
    id: "standard",

    slugs: roomSlugs.standard,

    count: 5,

    hero: "/images/exteriors/new/garden2.jpg",

    exteriorImages: [
      {
        src: "/images/exteriors/new/garden2.jpg",
        altKey: "standard.exteriorImageAlt",
      },
        {
        src: "/images/exteriors/new/garden1.jpg",
        altKey: "standard.exteriorImageAlt",
      },
       {
        src: "/images/exteriors/new/garden3.jpg",
        altKey: "standard.exteriorImageAlt",
      },
    ],

    viewImages: [
      {
        src: "/images/exteriors/new/garden2.jpg",
        altKey: "standard.viewImageAlt",
      },
       {
        src: "/images/exteriors/new/garden1.jpg",
        altKey: "standard.exteriorImageAlt",
      },
    ],

    interiorImages: [],
  },

  // Promo Villa
  {
    id: "promo",

    slugs: roomSlugs.promo,

    count: 1,

    hero: "/images/exteriors/new/promo4.png",

    exteriorImages: [
      {
        src: "/images/exteriors/new/promo4.png",
        altKey: "promo.exteriorImageAlt",
      },
       {
        src: "/images/exteriors/new/genel10.png",
        altKey: "promo.exteriorImageAlt",
      },
       {
        src: "/images/exteriors/new/genel12.png",
        altKey: "promo.exteriorImageAlt",
      },
    ],

    viewImages: [
      {
        src: "/images/exteriors/new/promo4.png",
        altKey: "promo.viewImageAlt",
      },
        {
        src: "/images/exteriors/new/genel10.png",
        altKey: "promo.exteriorImageAlt",
      },
    ],

    interiorImages: [],
  },
];

// Find a room using its localized slug
export function findRoomBySlug(
  locale: Locale,
  slug: string
): RoomDefinition | undefined {
  return rooms.find(
    (room) => room.slugs[locale] === slug
  );
}

// Find a room using its language-independent ID
export function findRoomById(
  id: RoomId
): RoomDefinition | undefined {
  return rooms.find((room) => room.id === id);
}

// Localized room detail
export type RoomDetail = RoomDefinition & {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  viewTitle: string;
  viewDescription: string;
  heroAlt: string;
  metaTitle: string;
  metaDescription: string;
};

// Shared villa amenities
export const sharedRoomAmenities = [
  "kitchen",
  "airConditioning",
  "underfloorHeating",
  "wifi",
  "swimmingPool",
  "garden",
] as const;

export type RoomAmenity =
  (typeof sharedRoomAmenities)[number];
