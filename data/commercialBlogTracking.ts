import type { CommercialBlogPostId } from "@/data/blog";

type TrackingConfig = {
  landingGroup: number;
  eventName: string;
  enhancedTracking: boolean;
};

export const commercialBlogTracking = {
  furnishedVillaRental: {
    landingGroup: 21,
    eventName: "villa_contact_click",
    enhancedTracking: true,
  },
  villaComplexRental: {
  landingGroup: 20,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  villaReviewsComparison: {
  landingGroup: 19,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  honeymoonVilla: {
  landingGroup: 18,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  affordableVillaRental: {
  landingGroup: 17,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  summerVillaRental: {
  landingGroup: 16,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  shortStayVillaRental: {
  landingGroup: 15,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
   fifteenDayVillaRental: {
    landingGroup: 14,
    eventName: "villa_contact_click",
    enhancedTracking: true,
  },
  entireVillaRental: {
    landingGroup: 13,
    eventName: "villa_contact_click",
    enhancedTracking: true,
  },
   monthlyVillaRental: {
    landingGroup: 12,
    eventName: "villa_contact_click",
    enhancedTracking: true,
  },

  weeklyVillaRental: {
    landingGroup: 11,
    eventName: "villa_contact_click",
    enhancedTracking: true,
  },
  gardenTerraceVilla: {
  landingGroup: 10,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  directVillaRental: {
  landingGroup: 9,
  eventName: "villa_contact_click",
  enhancedTracking: true,
},
  holidayVilla: {
  landingGroup: 8,
  eventName: "holiday_enquiry_click",
  enhancedTracking: true,
},
  villaRentalPrices: {
    landingGroup: 7,
    eventName: "villa_quote_click",
    enhancedTracking: true,
  },

  privateVilla: {
    landingGroup: 6,
    eventName: "private_villa_enquiry_click",
    enhancedTracking: true,
  },

  seasonalVilla: {
    landingGroup: 5,
    eventName: "seasonal_enquiry_click",
    enhancedTracking: true,
  },

  bookingPlatforms: {
    landingGroup: 4,
    eventName: "villa_enquiry_click",
    enhancedTracking: true,
  },

  luxuryVilla: {
    landingGroup: 3,
    eventName: "luxury_villa_enquiry_click",
    enhancedTracking: false,
  },

  poolVilla: {
    landingGroup: 2,
    eventName: "pool_villa_enquiry_click",
    enhancedTracking: false,
  },

  heatedPoolVilla: {
    landingGroup: 1,
    eventName: "pool_heating_enquiry_click",
    enhancedTracking: false,
  },

  modernCountrysideVilla: {
    landingGroup: 22,
    eventName: "countryside_villa_enquiry_click",
    enhancedTracking: false,
  },

  villaCapacity: {
    landingGroup: 23,
    eventName: "capacity_enquiry_click",
    enhancedTracking: false,
  },

  yearRoundVillaRental: {
    landingGroup: 24,
    eventName: "availability_contact_click",
    enhancedTracking: false,
  },

  villaRentalBooking: {
    landingGroup: 25,
    eventName: "booking_click",
    enhancedTracking: false,
  },

  mintaHillsVillas: {
    landingGroup: 26,
    eventName: "booking_click",
    enhancedTracking: false,
  },
} as const satisfies Record<
  CommercialBlogPostId,
  TrackingConfig
>;

type CommercialTracking =
  (typeof commercialBlogTracking)[keyof typeof commercialBlogTracking];

export type CommercialLandingGroup =
  CommercialTracking["landingGroup"];

export type CommercialEventName =
  | CommercialTracking["eventName"]
  | "booking_calendar_click"
  | "partner_click"
  | "holiday_plan_select"
  | "villa_draft_copy"
  | "villa_week_calculate"
  | "villa_month_calculate"
  | "villa_scope_change"
  | "villa_stay_calculate"
  | "villa_draft_ready"
  | "villa_budget_calculate"
  | "villa_budget_compare"
  | "honeymoon_plan_ready"
  | "honeymoon_request_copy"
  | "villa_compare_complete"
  | "review_source_click"
  | "villa_request_ready"
  | "villa_request_copy";

export function getCommercialBlogTracking(
  landingGroup?: number,
) {
  return Object.values(commercialBlogTracking).find(
    (config) => config.landingGroup === landingGroup,
  );
}

export function supportsCommercialTracking(
  landingGroup?: number,
): boolean {
  return (
    getCommercialBlogTracking(landingGroup)
      ?.enhancedTracking ?? false
  );
}