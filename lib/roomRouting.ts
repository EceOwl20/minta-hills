import { getPathname } from "@/i18n/navigation";

import {
  findRoomBySlug,
  findRoomById,
  type RoomId,
} from "@/data/rooms";
import { siteConfig } from "@/data/site";

import {
  routing,
  type Locale,
} from "@/i18n/routing";

export function getLocalizedRoomSlug(
  slug: string,
  currentLocale: Locale,
  targetLocale: Locale
): string | undefined {
  const room = findRoomBySlug(currentLocale, slug);

  return room?.slugs[targetLocale];
}

export function getRoomAbsoluteUrl(
  roomId: RoomId,
  locale: Locale
): string {
  const room = findRoomById(roomId);

  if (!room) {
    throw new Error(`Unknown villa category: ${roomId}`);
  }

  const pathname = getPathname({
    locale,
    href: {
      pathname: "/villas/[slug]",
      params: {
        slug: room.slugs[locale],
      },
    },
  });

  return new URL(pathname, siteConfig.url).toString();
}

export function getRoomAlternates(
  roomId: RoomId,
  locale: Locale
) {
  const languages = Object.fromEntries(
    routing.locales.map((language) => [
      language,
      getRoomAbsoluteUrl(roomId, language),
    ])
  );

  return {
    canonical: getRoomAbsoluteUrl(roomId, locale),
    languages: {
      ...languages,
      "x-default": getRoomAbsoluteUrl(
        roomId,
        routing.defaultLocale
      ),
    },
  };
}
