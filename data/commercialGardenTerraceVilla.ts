import gardenTerraceVillaContent from "@/data/commercial10GardenTerraceVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export const commercialGardenTerraceVilla =
  gardenTerraceVillaContent as Record<BlogLocale, VillaBlogContent>;