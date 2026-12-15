import luxuryVillaContent from "@/data/commercial03LuxuryVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type LuxuryVillaContent = VillaBlogContent;

export const commercialLuxuryVilla =
  luxuryVillaContent as Record<
    BlogLocale,
    LuxuryVillaContent
  >;