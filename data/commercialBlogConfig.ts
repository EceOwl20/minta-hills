import "server-only";

import type {
  BlogLocale,
  BlogPostId,
  CommercialBlogPostId,
} from "@/data/blog";

import {
  commercialBlogVilla,
  type VillaBlogContent,
  type CommercialBlogInline,
} from "@/data/commercialBlogVilla";

import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialYearRoundVillaRental } from "@/data/commercialYearRoundVillaRental";
import { commercialVillaCapacity } from "@/data/commercialVillaCapacity";
import { commercialHeatedPoolVilla } from "@/data/commercialHeatedPoolVilla";
import { commercialModernCountrysideVilla } from "@/data/commercialModernCountrysideVilla";
import { commercialPoolVilla } from "@/data/commercialPoolVilla";
import { commercialLuxuryVilla } from "@/data/commercialLuxuryVilla";
import { commercialBookingPlatforms } from "@/data/commercialBookingPlatforms";
import { commercialSeasonalVilla } from "@/data/commercialSeasonalVilla";
import { commercialPrivateVilla } from "@/data/commercialPrivateVilla";
import { commercialVillaRentalPrices } from "@/data/commercialVillaRentalPrices";

import { commercialBlogTracking } from "@/data/commercialBlogTracking";

/* --------------------------------------------------
   Shared content types
-------------------------------------------------- */

export type CommercialArticleContent = VillaBlogContent & {
  introSegments?: readonly CommercialBlogInline[];
};

/* --------------------------------------------------
   Optional article widgets
-------------------------------------------------- */

export type CommercialBlogWidget =
  | "seasonalStayCalculator"
  | "privateVillaAreaSelector"
  | "villaBudgetCalculator";

/* --------------------------------------------------
   Custom section anchors
-------------------------------------------------- */

export type CommercialSectionAnchors = {
  first: readonly string[];
  last?: string;
};

/* --------------------------------------------------
   Commercial blog configuration
-------------------------------------------------- */

export type CommercialBlogConfig = {
  content: Record<BlogLocale, CommercialArticleContent>;

  faqId: string;

  useContact: boolean;

  useIntroSegments?: boolean;

  widgetsAfterFirstTable?: readonly CommercialBlogWidget[];

  sectionAnchors?: CommercialSectionAnchors;

  useClosingFallback?: boolean;

  showInVillaGuides?: boolean;
};

/* --------------------------------------------------
   Commercial blog registry
-------------------------------------------------- */

export const commercialBlogConfig: Record<
  CommercialBlogPostId,
  CommercialBlogConfig
> = {
  // [07] Villa Rental Prices
  villaRentalPrices: {
    content: commercialVillaRentalPrices,
    faqId: "villa-rental-prices-blog-faq-heading",
    useContact: true,
    useIntroSegments: true,
    useClosingFallback: false,

    widgetsAfterFirstTable: [
      "villaBudgetCalculator",
    ],

    sectionAnchors: {
      first: [
        "prices",
        "cost",
        "night",
        "week",
        "family",
      ],
      last: "quote",
    },
  },

  // [06] Private Villa
  privateVilla: {
    content: commercialPrivateVilla,
    faqId: "private-villa-blog-faq-heading",
    useContact: true,

    widgetsAfterFirstTable: [
      "privateVillaAreaSelector",
      "seasonalStayCalculator",
    ],
  },

  // [05] Seasonal Villa
  seasonalVilla: {
    content: commercialSeasonalVilla,
    faqId: "seasonal-villa-blog-faq-heading",
    useContact: true,

    widgetsAfterFirstTable: [
      "seasonalStayCalculator",
    ],
  },

  // [04] Booking Platforms
  bookingPlatforms: {
    content: commercialBookingPlatforms,
    faqId: "booking-platforms-blog-faq-heading",
    useContact: true,
  },

  // [03] Luxury Villa
  luxuryVilla: {
    content: commercialLuxuryVilla,
    faqId: "luxury-villa-blog-faq-heading",
    useContact: true,
  },

  // [02] Pool Villa
  poolVilla: {
    content: commercialPoolVilla,
    faqId: "pool-villa-blog-faq-heading",
    useContact: true,
  },

  // [01] Heated Pool Villa
  heatedPoolVilla: {
    content: commercialHeatedPoolVilla,
    faqId: "heated-pool-blog-faq-heading",
    useContact: true,
  },

  // [22] Modern Countryside Villa
  modernCountrysideVilla: {
    content: commercialModernCountrysideVilla,
    faqId: "modern-countryside-villa-blog-faq-heading",
    useContact: true,
  },

  // [23] Villa Capacity
  villaCapacity: {
    content: commercialVillaCapacity,
    faqId: "villa-capacity-blog-faq-heading",
    useContact: true,
  },

  // [24] Year-round Villa Rental
  yearRoundVillaRental: {
    content: commercialYearRoundVillaRental,
    faqId: "year-round-blog-faq-heading",
    useContact: true,
  },

  // [25] Villa Rental and Booking
  villaRentalBooking: {
    content: commercialBlogRental,
    faqId: "rental-blog-faq-heading",
    useContact: false,
  },

  // [26] Minta Hills Villas
  mintaHillsVillas: {
    content: commercialBlogVilla,
    faqId: "villa-blog-faq-heading",
    useContact: false,
  },
};

/* --------------------------------------------------
   Commercial blog type guard
-------------------------------------------------- */

export function isCommercialBlogPostId(
  postId: BlogPostId,
): postId is CommercialBlogPostId {
  return Object.prototype.hasOwnProperty.call(
    commercialBlogConfig,
    postId,
  );
}

/* --------------------------------------------------
   Combined configuration
-------------------------------------------------- */

export function getCommercialBlogConfig(
  postId: CommercialBlogPostId,
) {
  return {
    ...commercialBlogConfig[postId],
    ...commercialBlogTracking[postId],
  };
}

/* --------------------------------------------------
   Localized article content
-------------------------------------------------- */

export function getCommercialBlogContent(
  postId: CommercialBlogPostId,
  locale: BlogLocale,
): CommercialArticleContent {
  return commercialBlogConfig[postId].content[locale];
}

/* --------------------------------------------------
   Custom section IDs
-------------------------------------------------- */

export function getCommercialSectionIds(
  postId: CommercialBlogPostId,
  locale: BlogLocale,
): Record<number, string> | undefined {
  const config = commercialBlogConfig[postId];

  if (!config.sectionAnchors) {
    return undefined;
  }

  const blocks = config.content[locale].blocks;

  const headingIndexes = blocks.flatMap(
    (block, index) =>
      block.type === "h2" ? [index] : [],
  );

  const ids: Record<number, string> = {};

  config.sectionAnchors.first.forEach(
    (anchor, position) => {
      const index = headingIndexes[position];

      if (index !== undefined) {
        ids[index] = anchor;
      }
    },
  );

  if (
    config.sectionAnchors.last &&
    headingIndexes.length >
      config.sectionAnchors.first.length
  ) {
    const lastIndex =
      headingIndexes[headingIndexes.length - 1];

    if (lastIndex !== undefined) {
      ids[lastIndex] = config.sectionAnchors.last;
    }
  }

  return ids;
}

export function isVillaGuidePostId(
  postId: BlogPostId,
): boolean {
  return (
    isCommercialBlogPostId(postId) &&
    commercialBlogConfig[postId].showInVillaGuides !== false
  );
}