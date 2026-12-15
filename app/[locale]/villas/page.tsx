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
import VillaGuidesSection from "@/components/villas/VillaGuidesSection";
import type { BlogLocale, BlogPostId } from "@/data/blog";
import { getBlogPostSummaries } from "@/lib/blog";
import VillaLocationSection from "@/components/villas/VillaLocationSection";
import { createPageMetadata } from "@/lib/metadata";

const villaGuidePostIds = new Set<BlogPostId>([
  "privateVilla",
  "seasonalVilla",
  "bookingPlatforms",
  "luxuryVilla",
  "poolVilla",
  "heatedPoolVilla",
  "modernCountrysideVilla",
  "mintaHillsVillas",
  "villaRentalBooking",
  "yearRoundVillaRental",
  "villaCapacity",
]);

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateMetadata({ params }: Props) {
  return createPageMetadata({
    params,
    pathname: "/villas",
    image: "/images/exteriors/villa-1.jpg",
  });
}

export default async function VillasPage({
  params,
}: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: "VillasPage.hero",
  });

const guidePosts = (
  await getBlogPostSummaries(locale as BlogLocale)
).filter((post) => villaGuidePostIds.has(post.id));

  return (
    <main id="main">
      <PageHero
        image={villasHero.image}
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

      <BookingChannels />

       <VillaLocationSection />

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

<VillaGuidesSection posts={guidePosts} />

<ClosingSection variant="villas" />

<ReviewCTA />
    </main>
  );
}
