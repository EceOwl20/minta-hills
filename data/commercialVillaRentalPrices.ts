import villaRentalPricesContent from "@/data/commercial07VillaRentalPrices.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type VillaRentalPricesContent = VillaBlogContent & {
  introSegments?: {
    text: string;
    href?: string;
  }[];
};

export const commercialVillaRentalPrices =
  villaRentalPricesContent as Record<
    BlogLocale,
    VillaRentalPricesContent
  >;