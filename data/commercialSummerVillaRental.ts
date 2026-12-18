import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

import content from "./commercial16SummerVillaRental.json";

export const commercialSummerVillaRental =
  content as unknown as Record<
    BlogLocale,
    VillaBlogContent
  >;