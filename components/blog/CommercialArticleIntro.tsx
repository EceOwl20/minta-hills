import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import { commercialYearRoundVillaRental } from "@/data/commercialYearRoundVillaRental";
import type { BlogLocale } from "@/data/blog";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

const actionClassName =
  "mt-6 inline-flex min-h-12 items-center justify-center border border-[#a98656] px-7 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8a693d] transition-colors hover:bg-[#a98656] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8a693d] motion-reduce:transition-none sm:text-[11px]";

type Props = {
  postId:
    | "yearRoundVillaRental"
    | "villaRentalBooking"
    | "mintaHillsVillas";
  locale: BlogLocale;
};

export default function CommercialArticleIntro({
  postId,
  locale,
}: Props) {
  if (postId === "yearRoundVillaRental") {
    const content = commercialYearRoundVillaRental[locale];

    return (
      <>
        <span>{content.intro}</span>
        <br />
        <CommercialActionLink
          href={content.primaryAction.href}
          eventName="availability_contact_click"
          landingGroup={24}
          locale={locale}
          className={actionClassName}
        >
          {content.primaryAction.text}
        </CommercialActionLink>
      </>
    );
  }

  if (postId === "mintaHillsVillas") {
    const content = commercialBlogVilla[locale];

    return (
      <>
        <span>{content.intro}</span>
        <br />
        <CommercialActionLink
          href={content.primaryAction.href}
          eventName="booking_click"
          landingGroup={26}
          locale={locale}
          className={actionClassName}
        >
          {content.primaryAction.text}
        </CommercialActionLink>
      </>
    );
  }

  const content = commercialBlogRental[locale];

  return (
    <>
      <span>{content.intro}</span>
      <br />
      <CommercialActionLink
        href={content.primaryAction.href}
        eventName="booking_click"
        landingGroup={25}
        locale={locale}
        className={actionClassName}
      >
        {content.primaryAction.text}
      </CommercialActionLink>
    </>
  );
}
