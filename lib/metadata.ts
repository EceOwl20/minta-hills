
import "server-only";

import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import {
  routing,
  type Locale,
  type StaticAppPathname,
} from "@/i18n/routing";

import { siteConfig } from "@/data/site";

import {
  createSeoAlternates,
  openGraphLocales,
} from "@/lib/seo";

const pageMetadataKeys = {
  "/": "home",
  "/hakkimizda": "about",
  "/hospitality": "hospitality",
  "/experiences": "experiences",
  "/villas": "villas",
  "/gallery": "gallery",
  "/blog": "blog",
  "/contact": "contact",
  "/cookie-policy": "cookiePolicy",
} as const satisfies Record<StaticAppPathname, string>;

type MetadataProps = {
  locale: Locale;
  pathname: StaticAppPathname;
  image?: string;
  index?: boolean;
};

type PageMetadataProps = Omit<MetadataProps, "locale"> & {
  params: Promise<{
    locale: string;
  }>;
};

export async function createPageMetadata({
  params,
  ...metadataProps
}: PageMetadataProps): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return createTranslatedMetadata({
    locale,
    ...metadataProps,
  });
}

export async function createTranslatedMetadata({
  locale,
  pathname,
  image = "/images/exteriors/banner-about.jpg",
  index = true,
}: MetadataProps): Promise<Metadata> {
  const page = pageMetadataKeys[pathname];

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  const pageTitle = t(`${page}.title`);
  const title = `${pageTitle} | ${siteConfig.name}`;
  const description = t(`${page}.description`);

  const alternates = createSeoAlternates(
    locale,
    pathname
  );

  const imageUrl = new URL(
    image,
    siteConfig.url
  ).toString();

  return {
    title: {
      absolute: title,
    },

    description,

    alternates,

    robots: {
      index,
      follow: true,

      googleBot: {
        index,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      title,
      description,

      url: alternates.canonical,
      siteName: siteConfig.name,

      locale: openGraphLocales[locale],

      alternateLocale: routing.locales
        .filter((language) => language !== locale)
        .map((language) => openGraphLocales[language]),

      images: [
        {
          url: imageUrl,
          alt: pageTitle,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,

      images: [
        {
          url: imageUrl,
          alt: pageTitle,
        },
      ],
    },
  };
}
