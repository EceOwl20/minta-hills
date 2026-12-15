import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import { commercialYearRoundVillaRental } from "@/data/commercialYearRoundVillaRental";
import { commercialVillaCapacity } from "@/data/commercialVillaCapacity";
import { commercialHeatedPoolVilla } from "@/data/commercialHeatedPoolVilla";
import { commercialModernCountrysideVilla } from "@/data/commercialModernCountrysideVilla";
import { commercialPoolVilla } from "@/data/commercialPoolVilla";
import { commercialLuxuryVilla } from "@/data/commercialLuxuryVilla";
import { commercialBookingPlatforms } from "@/data/commercialBookingPlatforms";
import { commercialSeasonalVilla } from "@/data/commercialSeasonalVilla";
import { commercialPrivateVilla } from "@/data/commercialPrivateVilla";

import type {
  BlogLocale,
  CommercialBlogPostId,
} from "@/data/blog";

import CommercialActionLink from "@/components/blog/CommercialActionLink";

const actionClassName =
  "mt-6 inline-flex min-h-12 items-center justify-center border border-[#1a1a19] px-7 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1a1a19] transition-colors hover:bg-[#1a1a19] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a1a19] motion-reduce:transition-none sm:text-[11px]";

const commercialArticleIntros = {
  privateVilla: {
  content: commercialPrivateVilla,
  eventName: "private_villa_enquiry_click",
  landingGroup: 6,
},
  seasonalVilla: {
    content: commercialSeasonalVilla,
    eventName: "seasonal_enquiry_click",
    landingGroup: 5,
  },

  bookingPlatforms: {
    content: commercialBookingPlatforms,
    eventName: "villa_enquiry_click",
    landingGroup: 4,
  },

  luxuryVilla: {
    content: commercialLuxuryVilla,
    eventName: "luxury_villa_enquiry_click",
    landingGroup: 3,
  },

  poolVilla: {
    content: commercialPoolVilla,
    eventName: "pool_villa_enquiry_click",
    landingGroup: 2,
  },

  heatedPoolVilla: {
    content: commercialHeatedPoolVilla,
    eventName: "pool_heating_enquiry_click",
    landingGroup: 1,
  },

  modernCountrysideVilla: {
    content: commercialModernCountrysideVilla,
    eventName: "countryside_villa_enquiry_click",
    landingGroup: 22,
  },

  villaCapacity: {
    content: commercialVillaCapacity,
    eventName: "capacity_enquiry_click",
    landingGroup: 23,
  },

  yearRoundVillaRental: {
    content: commercialYearRoundVillaRental,
    eventName: "availability_contact_click",
    landingGroup: 24,
  },

  villaRentalBooking: {
    content: commercialBlogRental,
    eventName: "booking_click",
    landingGroup: 25,
  },

  mintaHillsVillas: {
    content: commercialBlogVilla,
    eventName: "booking_click",
    landingGroup: 26,
  },
} as const satisfies Record<
  CommercialBlogPostId,
  {
    content: Record<
      BlogLocale,
      {
        intro: string;
        primaryAction: {
          text: string;
          href: string;
        };
      }
    >;
eventName:
  | "booking_click"
  | "availability_contact_click"
  | "capacity_enquiry_click"
  | "countryside_villa_enquiry_click"
  | "pool_heating_enquiry_click"
  | "pool_villa_enquiry_click"
  | "luxury_villa_enquiry_click"
  | "villa_enquiry_click"
  | "seasonal_enquiry_click"
  | "private_villa_enquiry_click";
   landingGroup: 1 | 2 | 3 | 4 | 5 | 6 | 22 | 23 | 24 | 25 | 26;
  }
>;

type Props = {
  postId: CommercialBlogPostId;
  locale: BlogLocale;
};

export default function CommercialArticleIntro({
  postId,
  locale,
}: Props) {
  const config = commercialArticleIntros[postId];
  const content = config.content[locale];

  return (
    <>
      <span>{content.intro}</span>

      <br />

      <CommercialActionLink
        href={content.primaryAction.href}
        eventName={config.eventName}
        landingGroup={config.landingGroup}
        locale={locale}
        ctaPosition="primary"
        className={actionClassName}
      >
        {content.primaryAction.text}
      </CommercialActionLink>
    </>
  );
}