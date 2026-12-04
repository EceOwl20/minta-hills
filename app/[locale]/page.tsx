import { setRequestLocale } from "next-intl/server";

import MainBanner from "@/components/home/MainBanner";
import ReservationWidget from "@/components/home/ReservationWidget";
import HighlightsSection from "@/components/home/HighlightsSection";
import VillasSection from "@/components/home/VillasSection";
import EscapeSection from "@/components/home/EscapeSection";
import ExperiencesSection from "@/components/home/ExperiencesSection";
import GallerySection from "@/components/home/GallerySection";
import BookingSection from "@/components/home/BookingSection";
import BookingChannels from "@/components/sections/BookingChannels";
import ReviewCTA from "@/components/sections/ReviewCTA";
import ReviewCTA2 from "@/components/sections/ReviewCTA2";
import VirtualTourSection from "@/components/sections/VirtualTourSection";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function HomePage({
  params,
}: Props) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <main id="main">
      <MainBanner />

      <ReservationWidget />

       <BookingChannels />

      <HighlightsSection />

      <VillasSection />

      <EscapeSection />

      <ExperiencesSection />

      <GallerySection />

     <VirtualTourSection />

      <BookingSection />

      <ReviewCTA />

      {/* <ReviewCTA2 /> */}
    </main>
  );
}
