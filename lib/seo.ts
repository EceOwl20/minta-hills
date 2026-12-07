
import "server-only";

import { getPathname } from "@/i18n/navigation";
import {
  routing,
  type Locale,
  type StaticAppPathname,
} from "@/i18n/routing";

import { siteConfig } from "@/data/site";

export const openGraphLocales: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_GB",
  de: "de_DE",
  ru: "ru_RU",
};

export type SeoAlternates = {
  canonical: string;
  languages: Record<string, string>;
};

export function getLocalizedAbsoluteUrl(
  pathname: StaticAppPathname,
  locale: Locale
): string {
  const localizedPathname = getPathname({
    locale,
    href: pathname,
  });

  return new URL(
    localizedPathname,
    siteConfig.url
  ).toString();
}

export function createSeoAlternates(
  locale: Locale,
  pathname: StaticAppPathname
): SeoAlternates {
  const languages: Record<string, string> =
    Object.fromEntries(
      routing.locales.map((language) => [
        language,
        getLocalizedAbsoluteUrl(
          pathname,
          language
        ),
      ])
    );

  return {
    canonical: getLocalizedAbsoluteUrl(
      pathname,
      locale
    ),

    languages: {
      ...languages,

      "x-default": getLocalizedAbsoluteUrl(
        pathname,
        routing.defaultLocale
      ),
    },
  };
}
