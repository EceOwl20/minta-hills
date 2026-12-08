import modernCountrysideVillaContent from "@/data/commercial22ModernCountrysideVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type ModernCountrysideVillaContent = VillaBlogContent;

export const commercialModernCountrysideVilla =
  modernCountrysideVillaContent as Record<
    BlogLocale,
    ModernCountrysideVillaContent
  >;