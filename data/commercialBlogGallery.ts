import type {
  BlogLocale,
  CommercialBlogPostId,
} from "@/data/blog";
import {
  galleryPhotos,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/data/gallery";

export type CommercialGalleryCategoryId =
  | "general"
  | "rooms"
  | "pool"
  | "garden";

export type CommercialGalleryCategory = {
  id: CommercialGalleryCategoryId;
  photos: readonly GalleryPhoto[];
};

type CommercialBlogImageConfig = {
  showcasePhotoIds?: readonly string[];
  sectionPhotoIds?: Readonly<
    Record<string, readonly string[]>
  >;
};

export type CommercialGalleryPhotoEntry = {
  categoryId: CommercialGalleryCategoryId;
  photoIndex: number;
  photo: GalleryPhoto;
};

type CommercialGalleryCopy = {
  eyebrow: string;
  title: string;
  description: string;
  categories: Record<CommercialGalleryCategoryId, string>;
  photoCount: (count: number) => string;
  openCategory: (category: string) => string;
};

const categorySources: Record<
  CommercialGalleryCategoryId,
  readonly GalleryCategory[]
> = {
  general: ["villaExterior", "socialArea", "walkingPaths"],
  rooms: ["villaInterior"],
  pool: ["pool", "poolOutdoor"],
  garden: ["garden", "gardenEvening"],
};

export const commercialBlogShowcasePhotos: readonly GalleryPhoto[] = [
  {
    id: "commercialOverview01",
    category: "villaExterior",
    src: "/images/exteriors/hero-1.jpg",
    width: 1600,
    height: 900,
    captionKey: "poolAndVillas",
  },
  {
    id: "commercialOverview02",
    category: "villaExterior",
    src: "/images/exteriors/hero-2.jpg",
    width: 1600,
    height: 900,
    captionKey: "villaExterior",
  },
  {
    id: "commercialOverview03",
    category: "villaExterior",
    src: "/images/exteriors/hero-3.jpg",
    width: 1600,
    height: 900,
    captionKey: "villaAtNight",
  },
];

function getUniquePhotos(
  categories: readonly GalleryCategory[]
): readonly GalleryPhoto[] {
  const seenSources = new Set<string>();
  const photos: GalleryPhoto[] = [];

  categories.forEach((category) => {
    galleryPhotos
      .filter((photo) => photo.category === category)
      .forEach((photo) => {
        if (seenSources.has(photo.src)) return;

        seenSources.add(photo.src);
        photos.push(photo);
      });
  });

  return photos;
}

export const commercialBlogGalleryCategories: readonly CommercialGalleryCategory[] =
  (Object.entries(categorySources) as Array<
    [CommercialGalleryCategoryId, readonly GalleryCategory[]]
  >).map(([id, categories]) => {
    const categoryPhotos = getUniquePhotos(categories);

    return {
      id,
      photos:
        id === "general"
          ? [
              ...commercialBlogShowcasePhotos,
              ...categoryPhotos.filter(
                (photo) =>
                  !commercialBlogShowcasePhotos.some(
                    (showcasePhoto) => showcasePhoto.src === photo.src
                  )
              ),
            ]
          : categoryPhotos,
    };
  });

  export const commercialBlogImageConfig: Partial<
  Record<CommercialBlogPostId, CommercialBlogImageConfig>
> = {

  furnishedVillaRental: {
  showcasePhotoIds: [
    "new-interiors-kitchen2",
    "new-interiors-saloon4",
  ],

  sectionPhotoIds: {
    furnished: [
      "new-interiors-kitchen4",
    ],

    kitchen: [
      "new-interiors-kitchen3",
      "new-interiors-kitchen5",
    ],

    bedrooms: [
      "new-interiors-doublebedroom3",
      "new-interiors-doublebedroom4",
    ],
  },
},

  villaComplexRental: {
  showcasePhotoIds: [
    "commercialOverview02",
    "new-exteriors-poolgarden4",
  ],

  sectionPhotoIds: {
    complex: [
      "new-exteriors-genel4",
    ],

    small: [
      "new-exteriors-garden1",
      "walking01",
    ],

    stay: [
      "new-interiors-kitchen4",
      "new-interiors-saloon4",
    ],

    family: [
      "new-interiors-doublebedroom3",
      "new-interiors-doublebedroom4",
    ],

    pool: [
      "new-exteriors-pool",
      "new-exteriors-poolgarden3",
    ],

    categories: [
      "villaExterior03",
      "villaExterior04",
    ],

    together: [
      "new-exteriors-genel6",
    ],
  },
},

  villaReviewsComparison: {
  showcasePhotoIds: [
    "commercialOverview01",
    "new-interiors-saloon6",
  ],

  sectionPhotoIds: {
    tour: [
      "new-interiors-kitchen3",
      "new-interiors-saloon4",
    ],

    family: [
      "new-interiors-doublebedroom2",
      "villaInterior08",
    ],

    pool: [
      "new-exteriors-pool",
      "new-exteriors-poolgarden3",
    ],

    compare: [
      "new-exteriors-genel4",
      "villaExterior03",
      "villaExterior04",
    ],
  },
},

  honeymoonVilla: {
  showcasePhotoIds: [
    "new-exteriors-genel4",
    "new-exteriors-garden2",
  ],

  sectionPhotoIds: {
    two: [
      "new-interiors-doublebedroom1",
      "villaInterior08",
    ],

    newlyweds: [
      "new-interiors-saloon3",
    ],

    privacy: [
      "new-exteriors-poolgarden4",
      "new-exteriors-garden1",
    ],

    choice: [
      "villaExterior03",
      "villaExterior04",
    ],

    romance: [
      "new-interiors-kitchen2",
      "new-interiors-saloon4",
    ],
  },
},
  affordableVillaRental: {
  showcasePhotoIds: [
    "new-exteriors-poolgarden1",
    "new-interiors-saloon6",
  ],

  sectionPhotoIds: {
    family: [
      "new-interiors-doublebedroom3",
      "villaInterior08",
    ],

    choice: [
      "new-exteriors-genel4",
      "villaExterior03",
    ],

    kitchen: [
      "new-interiors-kitchen3",
      "new-interiors-kitchen4",
    ],
  },
},
  summerVillaRental: {
  showcasePhotoIds: [
    "new-exteriors-pool",
    "new-exteriors-garden2",
  ],

  sectionPhotoIds: {
    family: [
      "new-interiors-doublebedroom2",
      "villaInterior07",
    ],

    kitchen: [
      "new-interiors-kitchen5",
      "new-interiors-saloon1",
    ],

    pool: [
      "new-exteriors-poolgarden3",
      "new-exteriors-garden1",
    ],

    choice: [
      "new-exteriors-genel4",
      "villaExterior03",
    ],
  },
},
  shortStayVillaRental: {
  showcasePhotoIds: [
    "new-exteriors-poolgarden2",
    "new-interiors-saloon3",
  ],

  sectionPhotoIds: {
    weekend: [
      "new-interiors-kitchen2",
    ],

    family: [
      "new-interiors-doublebedroom1",
      "villaInterior07",
    ],

    summer: [
      "new-exteriors-pool",
      "new-exteriors-garden1",
    ],

    categories: [
      "villaExterior03",
    ],
  },
},
   fifteenDayVillaRental: {
    showcasePhotoIds: [
      "new-exteriors-poolgarden3",
      "new-interiors-saloon6",
    ],

    sectionPhotoIds: {
      family: [
        "new-interiors-doublebedroom3",
        "new-interiors-doublebedroom4",
      ],

      furnished: [
        "new-interiors-kitchen6",
        "new-interiors-kitchen7",
      ],
    },
  },
   entireVillaRental: {
    showcasePhotoIds: [
      "new-exteriors-poolgarden4",
      "villaInterior01",
    ],

    sectionPhotoIds: {
      layout: [
        "new-exteriors-genel4",
        "villaExterior03",
      ],

      family: [
        "villaInterior06",
        "villaInterior09",
      ],
    },
  },
  monthlyVillaRental: {
    showcasePhotoIds: [
      "new-interiors-kitchen4",
      "new-exteriors-poolgarden2",
    ],

    sectionPhotoIds: {
      furnished: [
        "new-interiors-kitchen5",
        "new-interiors-saloon1",
      ],

      family: [
        "new-interiors-doublebedroom2",
        "villaInterior08",
      ],

      plan: [
        "new-exteriors-poolgarden3",
      ],
    },
  },

  weeklyVillaRental: {
    showcasePhotoIds: [
      "new-interiors-kitchen2",
      "new-exteriors-poolgarden1",
    ],

    sectionPhotoIds: {
      family: [
        "new-interiors-doublebedroom1",
        "villaInterior07",
      ],

      kitchen: [
        "new-interiors-kitchen3",
        "new-interiors-saloon3",
      ],

      plan: [
        "new-exteriors-pool",
      ],
    },
  },

  gardenTerraceVilla: {
    showcasePhotoIds: [
      "new-exteriors-garden1",
      "new-exteriors-gardengate",
    ],

    sectionPhotoIds: {
      grove: [
        "new-exteriors-garden2",
        "walking01",
      ],

      three: [
        "villaExterior01",
      ],

      terrace: [
        "villaExterior02",
        "villaExterior04",
      ],

      view: [
        "new-exteriors-poolgarden4",
      ],
    },
  },
};

function findCommercialGalleryPhoto(
  photoId: string,
): CommercialGalleryPhotoEntry | undefined {
  for (const category of commercialBlogGalleryCategories) {
    const photoIndex = category.photos.findIndex(
      (photo) => photo.id === photoId,
    );

    if (photoIndex !== -1) {
      return {
        categoryId: category.id,
        photoIndex,
        photo: category.photos[photoIndex],
      };
    }
  }

  return undefined;
}

export function getCommercialBlogShowcaseEntries(
  postId: CommercialBlogPostId,
): readonly CommercialGalleryPhotoEntry[] {
  const customPhotoIds =
    commercialBlogImageConfig[postId]?.showcasePhotoIds;

  if (customPhotoIds?.length) {
    const customPhotos = customPhotoIds
      .map(findCommercialGalleryPhoto)
      .filter(
        (entry): entry is CommercialGalleryPhotoEntry =>
          entry !== undefined,
      );

    if (customPhotos.length === 2) {
      return customPhotos;
    }
  }

  const generalCategory =
    commercialBlogGalleryCategories.find(
      (category) => category.id === "general",
    );

  return (
    generalCategory?.photos
      .slice(1, 3)
      .map((photo, index) => ({
        categoryId: generalCategory.id,
        photoIndex: index + 1,
        photo,
      })) ?? []
  );
}

export function getCommercialBlogSectionPhotos(
  postId: CommercialBlogPostId,
  sectionId: string,
): readonly GalleryPhoto[] {
  const photoIds =
    commercialBlogImageConfig[postId]
      ?.sectionPhotoIds?.[sectionId] ?? [];

  return photoIds
    .map((photoId) =>
      galleryPhotos.find((photo) => photo.id === photoId),
    )
    .filter(
      (photo): photo is GalleryPhoto =>
        photo !== undefined,
    );
}

export const commercialBlogGalleryCopy: Record<
  BlogLocale,
  CommercialGalleryCopy
> = {
  tr: {
    eyebrow: "MINTA HILLS FOTOĞRAF GALERİSİ",
    title: "Villayı, bahçeyi ve havuzu yakından keşfedin.",
    description:
      "Konaklama kararınızı vermeden önce villaların yaşam alanlarını, odaları, ortak havuzu ve portakal bahçesini gerçek fotoğraflarla inceleyin.",
    categories: {
      general: "Genel",
      rooms: "Odalar",
      pool: "Havuz",
      garden: "Bahçe",
    },
    photoCount: (count) => `${count} fotoğraf`,
    openCategory: (category) => `${category} fotoğraflarını aç`,
  },
  en: {
    eyebrow: "MINTA HILLS PHOTO GALLERY",
    title: "Explore the villa, garden and pool up close.",
    description:
      "Before planning your stay, browse real photographs of the villas, bedrooms, shared swimming pool and orange garden.",
    categories: {
      general: "Overview",
      rooms: "Rooms",
      pool: "Pool",
      garden: "Garden",
    },
    photoCount: (count) => `${count} photos`,
    openCategory: (category) => `Open ${category} photos`,
  },
  de: {
    eyebrow: "MINTA HILLS FOTOGALERIE",
    title: "Entdecken Sie Villa, Garten und Pool aus der Nähe.",
    description:
      "Sehen Sie sich vor Ihrer Buchung echte Fotos der Villen, Schlafzimmer, des Gemeinschaftspools und des Orangengartens an.",
    categories: {
      general: "Überblick",
      rooms: "Zimmer",
      pool: "Pool",
      garden: "Garten",
    },
    photoCount: (count) => `${count} Fotos`,
    openCategory: (category) => `Fotos der Kategorie ${category} öffnen`,
  },
  ru: {
    eyebrow: "ФОТОГАЛЕРЕЯ MINTA HILLS",
    title: "Рассмотрите виллу, сад и бассейн в деталях.",
    description:
      "Перед бронированием посмотрите реальные фотографии вилл, спален, общего бассейна и апельсинового сада.",
    categories: {
      general: "Обзор",
      rooms: "Комнаты",
      pool: "Бассейн",
      garden: "Сад",
    },
    photoCount: (count) => `${count} фото`,
    openCategory: (category) => `Открыть фотографии: ${category}`,
  },
};
