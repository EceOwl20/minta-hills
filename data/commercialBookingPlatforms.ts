import bookingPlatformsContent from "@/data/commercial04BookingPlatforms.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type BookingPlatformsContent = VillaBlogContent;

export const commercialBookingPlatforms =
  bookingPlatformsContent as Record<
    BlogLocale,
    BookingPlatformsContent
  >;