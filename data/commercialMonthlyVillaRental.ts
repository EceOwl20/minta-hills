import monthlyVillaRentalContent from "@/data/commercial12MonthlyVillaRental.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export const commercialMonthlyVillaRental =
  monthlyVillaRentalContent as Record<BlogLocale, VillaBlogContent>;