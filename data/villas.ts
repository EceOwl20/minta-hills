export const villaConfig = {
  count: 8,

  // image: "/images/exteriors/villa-night.jpg",
  image: "/images/exteriors/new/pool2.jpg",

  href: "/villas",

  specs: {
    livingArea: 145,
    capacity: 6,
    kitchens: 1,
    bedrooms: 3,
    toilets: 3,
    bathrooms: 2,
    balconies: 3,
  },

  beds: {
    double: 2,
    single: 2,
  },
} as const;

export const villaEquipment = [
  "ledTv",
  "refrigerator",
  "dishwasher",
  "washingMachine",
  "builtInOven",
  "builtInMicrowave",
  "electricCooktop",
  "filterCoffeeMachine",
  "teaMachineAndKettle",
  "hairDryer",
  "ironAndIroningBoard",
] as const;

export type VillaEquipmentId =
  (typeof villaEquipment)[number];

  export const villasHero = {
  // image: "/images/exteriors/villa-1.jpg",
  image: "/images/exteriors/new/garden3.jpg",
} as const;

type VillaTourRoomConfig = {
  id: string;
  image: string;
};

export const villaTourRooms = [
  {
    id: "living",
    image: "/images/interiors/new/saloon3.jpg",
  },
  {
    id: "kitchen",
    image: "/images/interiors/new/kitchen2.jpg",
  },
  {
    id: "bedrooms",
    image: "/images/interiors/new/doublebedroom5.jpg",
  },
  {
    id: "bathrooms",
    image: "/images/interiors/bath.jpg",
  },
  {
    id: "balconies",
    image: "/images/exteriors/new/garden3.jpg",
  },
] as const satisfies readonly VillaTourRoomConfig[];

export type VillaTourRoomId =
  (typeof villaTourRooms)[number]["id"];