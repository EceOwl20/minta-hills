import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import PageHero from "@/components/common/PageHero";
import JsonLd from "@/components/common/JsonLd";
import ReservationWidget from "@/components/home/ReservationWidget";
import BookingChannels from "@/components/sections/BookingChannels";
import ReviewCTA from "@/components/sections/ReviewCTA";
import FaqSection from "@/components/villas/FaqSection";
import RentalGuideSections from "@/components/villas/RentalGuideSections";
import { rentalLandingContent } from "@/data/villaCommercialContent";
import { villasHero } from "@/data/villas";
import { routing } from "@/i18n/routing";
import {
  buildCommercialPageJsonLd,
  buildPageMetadata,
} from "@/lib/pageSeo";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const content = rentalLandingContent[locale];

  return buildPageMetadata({
    pathname: "/villas/rent-and-book",
    locale,
    title: content.seoTitle,
    description: content.metaDescription,
    image: villasHero.image,
    imageAlt: content.imageAlt,
  });
}

export default async function VillaRentalPage({
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const content = rentalLandingContent[locale];
  const jsonLd = buildCommercialPageJsonLd({
    pathname: "/villas/rent-and-book",
    locale,
    title: content.seoTitle,
    description: content.metaDescription,
    breadcrumbs: [
      { name: content.home, pathname: "/" },
      { name: content.villas, pathname: "/villas" },
      {
        name: content.current,
        pathname: "/villas/rent-and-book",
      },
    ],
    faqs: content.faqs,
  });

  return (
    <main id="main" className="bg-brand-paper text-brand-dark">
      <JsonLd data={jsonLd} />

      <PageHero
        image={villasHero.image}
        imageAlt={content.imageAlt}
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.intro}
        breadcrumbLabel={content.breadcrumbLabel}
        breadcrumbs={[
          { label: content.home, href: "/" },
          { label: content.villas, href: "/villas" },
          { label: content.current },
        ]}
        height="large"
      />

      <ReservationWidget />

      <RentalGuideSections
        content={content}
        locale={locale}
      />

      <FaqSection
        title={content.faqTitle}
        items={content.faqs}
        id="rental-faq-heading"
      />

      <BookingChannels />
      <ReviewCTA />
    </main>
  );
}
