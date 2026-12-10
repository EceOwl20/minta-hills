import { getTranslations } from "next-intl/server";

import {
  findRoomBySlug,
  defaultRoomHero,
  sharedInteriorImages,
  type RoomDetail,
} from "@/data/rooms";

import type { Locale } from "@/i18n/routing";

export async function getRoomDetail(
  locale: Locale,
  slug: string
): Promise<RoomDetail | null> {
  const room = findRoomBySlug(locale, slug);

  if (!room) {
    return null;
  }

  const t = await getTranslations({
    locale,
    namespace: "RoomDetail",
  });

  return {
    ...room,

    // Localized slug
    slug: room.slugs[locale],

    // Hero image
    hero: room.hero ?? defaultRoomHero,

    // Shared interior gallery fallback
    interiorImages:
      room.interiorImages.length > 0
        ? room.interiorImages
        : sharedInteriorImages,

    // Localized content
    title: t(`${room.id}.title`),

    subtitle: t(`${room.id}.subtitle`),

    description: t(`${room.id}.description`),

    viewTitle: t(`${room.id}.viewTitle`),

    viewDescription: t(
      `${room.id}.viewDescription`
    ),

    // Hero image alt text
    heroAlt: room.hero
      ? t(`${room.id}.heroAlt`)
      : t("common.defaultHeroAlt"),

    // SEO metadata
    metaTitle: t(`${room.id}.metaTitle`),

    metaDescription: t(
      `${room.id}.metaDescription`
    ),
  };
}