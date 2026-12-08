import heatedPoolVillaContent from "@/data/commercial01HeatedPoolVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type HeatedPoolVillaContent = VillaBlogContent;

export const commercialHeatedPoolVilla =
  heatedPoolVillaContent as Record<
    BlogLocale,
    HeatedPoolVillaContent
  >;