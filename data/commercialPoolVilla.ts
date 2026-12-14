import poolVillaContent from "@/data/commercial02PoolVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type PoolVillaContent = VillaBlogContent;

export const commercialPoolVilla =
  poolVillaContent as Record<
    BlogLocale,
    PoolVillaContent
  >;