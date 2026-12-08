import yearRoundRentalContent from "@/data/commercial24YearRoundVillaRental.json";
import type { BlogLocale } from "@/data/blog";
import type { CommercialBlogBlock } from "@/data/commercialBlogVilla";

type YearRoundRentalAction = {
  type: "link";
  text: string;
  href: string;
};

type YearRoundRentalContent = {
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  intro: string;
  primaryAction: YearRoundRentalAction;
  blocks: readonly CommercialBlogBlock[];
  faqTitle: string;
  faqs: readonly {
    question: string;
    answer: string;
  }[];
  closingTitle: string;
  closingParagraphs: readonly string[];
  closingAction: YearRoundRentalAction;
};

export const commercialYearRoundVillaRental =
  yearRoundRentalContent as Record<
    BlogLocale,
    YearRoundRentalContent
  >;

export type { YearRoundRentalContent };
