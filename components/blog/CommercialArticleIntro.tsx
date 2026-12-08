import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import type { BlogLocale } from "@/data/blog";
import { getReservationUrl } from "@/lib/reservation";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

const rentalLinkLabels: Record<BlogLocale, string> = {
  tr: "Tarihlerim için müsaitliği kontrol et",
  en: "Check availability for my dates",
  de: "Verfügbarkeit prüfen ",
  ru: "Проверить свободные даты",
};

const actionClassName =
  "mt-6 inline-flex min-h-12 items-center justify-center border border-[#a98656] px-7 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8a693d] transition-colors hover:bg-[#a98656] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a693d] motion-reduce:transition-none sm:text-[11px]";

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

    return (
      <>
        <span>{content.intro}</span>
        <br />
        <CommercialActionLink
          href={content.primaryAction.href}
          eventName="booking_click"
          locale={locale}
          className={actionClassName}
        >
          {content.primaryAction.text}
        </CommercialActionLink>
      </>
    );
  }

  const content = commercialBlogRental[locale];
  const label = rentalLinkLabels[locale];
  const [before, after] = content.intro.split(label);
  const intro = `${before.trim()} ${after.replace(/^\.\s*/, "").trim()}`;

  return (
    <>
      <span>{intro}</span>
      <br />
      <CommercialActionLink
        href={getReservationUrl(locale)}
        eventName="booking_click"
        locale={locale}
        className={actionClassName}
      >
        {label}
      </CommercialActionLink>
    </>
  );
}
