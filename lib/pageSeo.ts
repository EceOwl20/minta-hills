import "server-only";

import type { Metadata } from "next";

import { getPathname } from "@/i18n/navigation";
import {
  routing,
  type Locale,
  type StaticAppPathname,
} from "@/i18n/routing";
import { siteConfig } from "@/data/site";

const openGraphLocales: Record<Locale, string> = {
  tr: "tr_TR",
  en: "en_GB",
  de: "de_DE",
  ru: "ru_RU",
};

export function getLocalizedPageUrl(
  pathname: StaticAppPathname,
  locale: Locale
) {
  return new URL(
    getPathname({ locale, href: pathname }),
    siteConfig.url
  ).toString();
}

export function getPageAlternates(
  pathname: StaticAppPathname,
  locale: Locale
) {
  const languages = Object.fromEntries(
    routing.locales.map((language) => [
      language,
      getLocalizedPageUrl(pathname, language),
    ])
  );

  return {
    canonical: getLocalizedPageUrl(pathname, locale),
    languages: {
      ...languages,
      "x-default": getLocalizedPageUrl(
        pathname,
        routing.defaultLocale
      ),
    },
  };
}

type PageMetadataInput = {
  pathname: StaticAppPathname;
  locale: Locale;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
};

export function buildPageMetadata({
  pathname,
  locale,
  title,
  description,
  image,
  imageAlt,
}: PageMetadataInput): Metadata {
  const alternates = getPageAlternates(pathname, locale);
  const imageUrl = new URL(image, siteConfig.url).toString();

  return {
    title: { absolute: title },
    description,
    alternates,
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
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}

type CommercialJsonLdInput = {
  pathname: StaticAppPathname;
  locale: Locale;
  title: string;
  description: string;
  breadcrumbs: readonly { name: string; pathname: StaticAppPathname }[];
  faqs: readonly { question: string; answer: string }[];
};

export function buildCommercialPageJsonLd({
  pathname,
  locale,
  title,
  description,
  breadcrumbs,
  faqs,
}: CommercialJsonLdInput) {
  const url = getLocalizedPageUrl(pathname, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: {
          "@type": "WebSite",
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: getLocalizedPageUrl(item.pathname, locale),
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
