import {
  rooms,
  type RoomId,
  type RoomSlugs,
} from "@/data/rooms";

const locationNumbers: Record<RoomId, string> = {
  corner: "01",
  standard: "02",
  promo: "03",
};

const locationAnchorIds: Record<RoomId, string> = {
  corner: "kose-villa",
  standard: "standard-villa",
  promo: "promo-villa",
};

export type VillaLocationKey = RoomId;

export type VillaLocation = {
  id: string;
  key: VillaLocationKey;
  slugs: RoomSlugs;
  number: string;
  count: number;
};

export const villaLocations: VillaLocation[] =
  rooms.map((room) => ({
    id: locationAnchorIds[room.id],
    key: room.id,
    slugs: room.slugs,
    number: locationNumbers[room.id],
    count: room.count,
  }));

// Villa location map
export const villaLocationMap = {
  image: "/images/exteriors/new/genel9.png",
  width: 882,
  height: 537,
} as const;

export type VillaLocationHotspot = {
  id: string;
  location: VillaLocationKey;
  x: number;
  y: number;
};

export const villaLocationHotspots: VillaLocationHotspot[] = [
  // First building - left
  {
    id: "corner-1",
    location: "corner",
    x: 15.9,
    y: 24,
  },
  {
    id: "standard-1",
    location: "standard",
    x: 27.2,
    y: 24,
  },

  // Second building - middle
  {
    id: "standard-2",
    location: "standard",
    x: 43.7,
    y: 24,
  },
  {
    id: "standard-3",
    location: "standard",
    x: 55.5,
    y: 24,
  },

  // Third building - right
  {
    id: "standard-4",
    location: "standard",
    x: 71,
    y: 24,
  },
  {
    id: "promo-1",
    location: "promo",
    x: 83.3,
    y: 24,
  },

  // Fourth building - vertical
  {
    id: "standard-5",
    location: "standard",
    x: 82,
    y: 55,
  },
  {
    id: "corner-2",
    location: "corner",
    x: 82,
    y: 75,
  },
];

// Localized villa location content
export type VillaLocationContent = VillaLocation & {
  slug: string;
  title: string;
  description: string;
  highlight: string;
};