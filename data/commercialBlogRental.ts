import rentalContent from "@/data/commercialBlogRentalContent.json";
import type { BlogLocale } from "@/data/blog";
import type { CommercialBlogBlock } from "@/data/commercialBlogVilla";

type RentalBlogAction = {
  type: "link";
  text: string;
  href: string;
};

type RentalBlogContent = {
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  intro: string;
  primaryAction: RentalBlogAction;
  blocks: readonly CommercialBlogBlock[];
  faqTitle: string;
  faqs: readonly {
    question: string;
    answer: string;
  }[];
  closingTitle: string;
  closingParagraphs: readonly string[];
  closingAction: RentalBlogAction;
};

export const commercialBlogRental = rentalContent as Record<
  BlogLocale,
  RentalBlogContent
>;

export type { RentalBlogContent };
