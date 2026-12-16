import weeklyVillaRentalContent from "@/data/commercial11WeeklyVillaRental.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export const commercialWeeklyVillaRental =
  weeklyVillaRentalContent as Record<BlogLocale, VillaBlogContent>;