export const villaLocations = [
  {
    id: "kose-villa",
    key: "corner",
    number: "01",
  },
  {
    id: "havuz-manzarali-villa",
    key: "pool",
    number: "02",
  },
  {
    id: "bahce-manzarali-villa",
    key: "garden",
    number: "03",
  },
] as const;

export type VillaLocation =
  (typeof villaLocations)[number];

export type VillaLocationKey =
  VillaLocation["key"];

export const villaLocationMap = {
  image: "/images/exteriors/new/genel2.jpg",
  width: 1652,
  height: 927,
} as const;

type VillaLocationHotspot = {
  id: string;
  location: VillaLocationKey;
  x: number;
  y: number;
};

export const villaLocationHotspots: VillaLocationHotspot[] = [
  {
    id: "corner-1",
    location: "corner",
    x: 15,
    y: 45,
  },
  {
    id: "pool-1",
    location: "pool",
    x: 40,
    y: 40,
  },
  {
    id: "pool-2",
    location: "pool",
    x: 76,
    y: 39,
  },
  {
    id: "garden-1",
    location: "garden",
    x: 58,
    y: 34,
  },
];

export type VillaLocationContent = VillaLocation & {
  title: string;
  description: string;
  highlight: string;
};