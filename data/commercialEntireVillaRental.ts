import entireVillaRentalContent from "@/data/commercial13EntireVillaRental.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export const commercialEntireVillaRental =
  entireVillaRentalContent as Record<BlogLocale, VillaBlogContent>;