import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";

import ContactHero from "@/components/contact/ContactHero";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactFormSection from "@/components/contact/ContactFormSection";
import ContactMap from "@/components/contact/ContactMap";
import ContactDistances from "@/components/contact/ContactDistances";
import ContactClosing from "@/components/contact/ContactClosing";
import BookingChannels from "@/components/sections/BookingChannels";
import ReviewCTA from "@/components/sections/ReviewCTA";
import { createPageMetadata } from "@/lib/metadata";
import ReservationWidget from "@/components/home/ReservationWidget";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateMetadata({ params }: Props) {
  return createPageMetadata({
    params,
    pathname: "/contact",
    image: "/images/exteriors/banner-header.jpg",
  });
}

export default async function ContactPage({
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <main
      id="main"
      className="bg-brand-paper text-brand-dark"
    >
      <ContactHero />

      <ReservationWidget />

      <BookingChannels />

      <ContactChannels />

      <ContactFormSection />

      <ContactMap />

      <ContactDistances />

      <ContactClosing />

      <ReviewCTA />
    </main>
  );
}
