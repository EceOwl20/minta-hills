import type { MetadataRoute } from "next";

import { routing } from "@/i18n/routing";

import { getLocalizedAbsoluteUrl } from "@/lib/blogSeo";
import { getBlogSitemapEntries } from "@/lib/blogSitemap";
import { rooms } from "@/data/rooms";
import { getRoomAbsoluteUrl } from "@/lib/roomRouting";

const staticPaths = [
  "/",
  "/hakkimizda",
  "/hospitality",
  "/experiences",
  "/villas",
  "/gallery",
  "/contact",
  "/cookie-policy",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap =
    staticPaths.flatMap((pathname) => {
      const languages: Record<string, string> =
        Object.fromEntries(
          routing.locales.map((locale) => [
            locale,
            getLocalizedAbsoluteUrl(
              pathname,
              locale
            ),
          ])
        );

      languages["x-default"] =
        getLocalizedAbsoluteUrl(
          pathname,
          routing.defaultLocale
        );

      return routing.locales.map((locale) => ({
        url: getLocalizedAbsoluteUrl(
          pathname,
          locale
        ),

        alternates: {
          languages,
        },
      }));
    });

  const roomEntries: MetadataRoute.Sitemap =
    rooms.flatMap((room) => {
      const languages: Record<string, string> =
        Object.fromEntries(
          routing.locales.map((locale) => [
            locale,
            getRoomAbsoluteUrl(room.id, locale),
          ])
        );

      languages["x-default"] = getRoomAbsoluteUrl(
        room.id,
        routing.defaultLocale
      );

      return routing.locales.map((locale) => ({
        url: getRoomAbsoluteUrl(room.id, locale),
        alternates: {
          languages,
        },
      }));
    });

  return [
    ...staticEntries,
    ...roomEntries,
    ...getBlogSitemapEntries(),
  ];
}
