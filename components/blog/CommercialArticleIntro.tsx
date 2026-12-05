import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import type { BlogLocale } from "@/data/blog";
import { getReservationUrl } from "@/lib/reservation";

const rentalLinkLabels: Record<BlogLocale, string> = {
  tr: "Tarihlerim için müsaitliği kontrol et",
  en: "Check availability for my dates",
  de: "Verfügbarkeit prüfen – Buchungskalender auf Englisch",
  ru: "Проверить свободные даты",
};

type Props = {
  postId: "villaRentalBooking" | "mintaHillsVillas";
  locale: BlogLocale;
};

export default function CommercialArticleIntro({
  postId,
  locale,
}: Props) {
  if (postId === "mintaHillsVillas") {
    return commercialBlogVilla[locale].intro;
  }

  const content = commercialBlogRental[locale];
  const label = rentalLinkLabels[locale];
  const [before, after] = content.intro.split(label);

  return (
    <>
      {before}
      <a
        href={getReservationUrl(locale)}
        target="_blank"
        rel="noopener noreferrer"
        className="border-b border-current text-brand-dark transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none"
      >
        {label}
      </a>
      {after}
    </>
  );
}
