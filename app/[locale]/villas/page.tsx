import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import PageHero from "@/components/common/PageHero";
import ManifestoSection from "@/components/sections/ManifestoSection";
import {
  villaConfig,
  villasHero,
} from "@/data/villas";
import FiguresSection from "@/components/sections/FiguresSection";
import VillaTourSection from "@/components/villas/VillaTourSection";
import VillaCapacitySection from "@/components/villas/VillaCapacitySection";
import VillaEquipmentSection from "@/components/sections/VillaEquipmentSection";
import SeasonsSection from "@/components/sections/SeasonsSection";
import DistancesSection from "@/components/sections/DistancesSection";
import ClosingSection from "@/components/sections/ClosingSection";
import BookingChannels from "@/components/sections/BookingChannels";
import ReviewCTA from "@/components/sections/ReviewCTA";
import JsonLd from "@/components/common/JsonLd";
import VillaOverviewSection from "@/components/villas/VillaOverviewSection";
import FaqSection from "@/components/villas/FaqSection";
import { routing } from "@/i18n/routing";
import { villaOverviewContent } from "@/data/villaCommercialContent";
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

  const content = villaOverviewContent[locale];

  return buildPageMetadata({
    pathname: "/villas",
    locale,
    title: content.seoTitle,
    description: content.metaDescription,
    image: villasHero.image,
    imageAlt: content.introTitle,
  });
}

export default async function VillasPage({
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const content = villaOverviewContent[locale];

  const t = await getTranslations({
    locale,
    namespace: "VillasPage.hero",
  });

  const jsonLd = buildCommercialPageJsonLd({
    pathname: "/villas",
    locale,
    title: content.seoTitle,
    description: content.metaDescription,
    breadcrumbs: [
      { name: t("home"), pathname: "/" },
      { name: t("current"), pathname: "/villas" },
    ],
    faqs: content.faqs,
  });

  return (
    <main id="main">
      <JsonLd data={jsonLd} />
      <PageHero
        image={villasHero.image}
        imageAlt={t("imageAlt")}
        eyebrow={t("eyebrow")}
        title={content.heroTitle}
        description={content.intro}
        breadcrumbLabel={t("breadcrumbLabel")}
        breadcrumbs={[
          {
            label: t("home"),
            href: "/",
          },
          {
            label: t("current"),
          },
        ]}
        meta={[
          t("villas", {
            count: villaConfig.count,
          }),
          t("livingArea", {
            area: villaConfig.specs.livingArea,
          }),
          t("capacity", {
            capacity: villaConfig.specs.capacity,
          }),
        ]}
      />

      <VillaOverviewSection
        content={content}
        locale={locale}
      />

      <BookingChannels />

      <ManifestoSection
  namespace="VillasPage.manifesto"
  values={{
    count: villaConfig.count,
    livingArea: villaConfig.specs.livingArea,
    kitchens: villaConfig.specs.kitchens,
    bedrooms: villaConfig.specs.bedrooms,
    toilets: villaConfig.specs.toilets,
    bathrooms: villaConfig.specs.bathrooms,
    balconies: villaConfig.specs.balconies,
  }}
/>

<FiguresSection variant="villas" />

<VillaTourSection />

<VillaCapacitySection />

<VillaEquipmentSection variant="villas" />

<SeasonsSection variant="villas" />

<DistancesSection variant="villas" />

<FaqSection
  title={content.faqTitle}
  items={content.faqs}
  id="villa-faq-heading"
/>

<ClosingSection variant="villas" />

<ReviewCTA />
    </main>
  );
}
