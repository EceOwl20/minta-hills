export type VirtualTour = {
  id: string;
  url: string;
};

export const virtualTours = {
  garden: {
    id: "garden",
    url: "https://kuula.co/share/collection/7dMtr?logo=0&info=0&fs=1&vr=1&sd=1&initload=0&theme=000000ff&thumbs=1", // Kuula bağlantımız
  },
} as const satisfies Record<string, VirtualTour>;

export type VirtualTourId = keyof typeof virtualTours;