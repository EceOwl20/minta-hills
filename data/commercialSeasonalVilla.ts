import seasonalVillaContent from "@/data/commercial05SeasonalVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type SeasonalVillaContent = VillaBlogContent;

export const commercialSeasonalVilla =
  seasonalVillaContent as Record<
    BlogLocale,
    SeasonalVillaContent
  >;