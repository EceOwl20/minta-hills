import privateVillaContent from "@/data/commercial06PrivateVilla.json";

import type { BlogLocale } from "@/data/blog";
import type { VillaBlogContent } from "@/data/commercialBlogVilla";

export type PrivateVillaContent = VillaBlogContent;

export const commercialPrivateVilla =
  privateVillaContent as Record<BlogLocale, PrivateVillaContent>;