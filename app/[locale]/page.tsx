
import type { Metadata } from "next";

import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import { createTranslatedMetadata } from "@/lib/metadata";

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
import VirtualTourSection from "@/components/sections/VirtualTourSection";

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

  return createTranslatedMetadata({
    locale,
    pathname: "/",
    image: "/images/exteriors/banner-about.jpg",
  });
}

export default async function HomePage({
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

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
    </main>
  );
}
