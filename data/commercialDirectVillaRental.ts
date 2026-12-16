import directVillaRentalContent from "@/data/commercial09DirectVillaRental.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export const commercialDirectVillaRental =
  directVillaRentalContent as Record<BlogLocale, VillaBlogContent>;