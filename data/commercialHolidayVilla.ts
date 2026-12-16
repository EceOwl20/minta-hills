import holidayVillaContent from "@/data/commercial08HolidayVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export const commercialHolidayVilla =
  holidayVillaContent as Record<BlogLocale, VillaBlogContent>;