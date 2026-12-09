import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";

import PageHero from "@/components/common/PageHero";

import ManifestoSection from "@/components/sections/ManifestoSection";
import FiguresSection from "@/components/sections/FiguresSection";
import VillaAnatomySection from "@/components/about/VillaAnatomySection";
import SeasonsSection from "@/components/sections/SeasonsSection";
import FacilitiesSection from "@/components/sections/FacilitiesSection";
import ClosingSection from "@/components/sections/ClosingSection";
import { createPageMetadata } from "@/lib/metadata";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateMetadata({ params }: Props) {
  return createPageMetadata({
    params,
    pathname: "/hakkimizda",
    image: "/images/exteriors/banner-about.jpg",
  });
}

export default async function AboutPage({
  params,
}: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "AboutPage.hero",
  });

  // "/images/exteriors/hero-3.jpg"

  return (
    <main id="main">
      <PageHero
        image="/images/exteriors/new/poolgarden1.jpg"
        imageAlt={t("imageAlt")}
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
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
          t("foothills"),
          t("mountains"),
          t("garden"),
        ]}
      />

      <ManifestoSection namespace="AboutPage.manifesto" />

      <FiguresSection />

      <VillaAnatomySection />

      <SeasonsSection />

      <FacilitiesSection />

      <ClosingSection />
    </main>
  );
}
