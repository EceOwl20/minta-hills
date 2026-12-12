import type { Metadata } from "next";

import { hasLocale } from "next-intl";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";

import { rooms } from "@/data/rooms";
import { siteConfig } from "@/data/site";
import { getRoomDetail } from "@/lib/getRoomDetail";
import {
  getRoomAbsoluteUrl,
  getRoomAlternates,
} from "@/lib/roomRouting";
import {
  getLocalizedAbsoluteUrl,
  openGraphLocales,
} from "@/lib/seo";

import JsonLd from "@/components/common/JsonLd";
import RoomHero from "@/components/rooms/RoomHero";
import RoomOverview from "@/components/rooms/RoomOverview";
import RoomGallery from "@/components/rooms/RoomGallery";
import RoomFeatures from "@/components/rooms/RoomFeatures";
import OtherRooms from "@/components/rooms/OtherRooms";
import ReservationWidget from "@/components/home/ReservationWidget";
import VirtualTourSection from "@/components/sections/VirtualTourSection";

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

type StaticParamsProps = {
  params: {
    locale: string;
  };
};

export const dynamicParams = false;

export function generateStaticParams({
  params,
}: StaticParamsProps) {
  const { locale } = params;

  if (!hasLocale(routing.locales, locale)) {
    return [];
  }

  return rooms.map((room) => ({
    slug: room.slugs[locale],
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const room = await getRoomDetail(locale, slug);

  if (!room) {
    notFound();
  }

  const alternates = getRoomAlternates(
    room.id,
    locale
  );
  const title = `${room.metaTitle} | ${siteConfig.name}`;
  const image = new URL(
    room.hero ?? "/images/exteriors/new/genel9.png",
    siteConfig.url
  ).toString();

  return {
    title: {
      absolute: title,
    },
    description: room.metaDescription,
    alternates,

    robots: {
      index: true,
      follow: true,

      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      title,
      description: room.metaDescription,
      url: alternates.canonical,
      siteName: siteConfig.name,
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales
        .filter((language) => language !== locale)
        .map((language) => openGraphLocales[language]),
      images: [
        {
          url: image,
          alt: room.heroAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description: room.metaDescription,
      images: [
        {
          url: image,
          alt: room.heroAlt,
        },
      ],
    },
  };
}

export default async function RoomPage({
  params,
}: Props) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const room = await getRoomDetail(locale, slug);

  if (!room) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "RoomDetail.common",
  });
  const url = getRoomAbsoluteUrl(room.id, locale);
  const villasUrl = getLocalizedAbsoluteUrl(
    "/villas",
    locale
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: room.title,
        description: room.metaDescription,
        inLanguage: locale,
        breadcrumb: {
          "@id": `${url}#breadcrumb`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: new URL(
            room.hero ?? "/images/exteriors/new/genel9.png",
            siteConfig.url
          ).toString(),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t("home"),
            item: getLocalizedAbsoluteUrl("/", locale),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t("villas"),
            item: villasUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: room.title,
            item: url,
          },
        ],
      },
    ],
  };

  return (
    <main id="main">
      <JsonLd data={jsonLd} />

      <RoomHero room={room} />

      <ReservationWidget />

      <RoomOverview room={room} />

      <RoomGallery room={room} />

      <RoomFeatures />

      <VirtualTourSection />

      <OtherRooms currentRoom={room.id} />
    </main>
  );
}
