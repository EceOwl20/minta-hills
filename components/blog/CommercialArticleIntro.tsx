import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import type { BlogLocale } from "@/data/blog";
import { getReservationUrl } from "@/lib/reservation";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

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
    const content = commercialBlogVilla[locale];
    const eventName =
      locale === "de"
        ? "availability_contact_click"
        : "booking_click";

    return (
      <>
        <span>{content.intro}</span>
        <br />
        <CommercialActionLink
          href={content.primaryAction.href}
          eventName={eventName}
          locale={locale}
          className="relative -left-6 mt-4 inline-flex min-h-12 items-center justify-center border border-[#a98656] px-7 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8a693d] transition-colors hover:bg-[#a98656] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a693d] motion-reduce:transition-none sm:left-0 sm:mt-7"
        >
          {content.primaryAction.text}
        </CommercialActionLink>
      </>
    );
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
