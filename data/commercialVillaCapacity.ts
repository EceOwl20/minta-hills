import villaCapacityContent from "@/data/commercialVillaCapacity.json";
import type { BlogLocale } from "@/data/blog";
import type { CommercialBlogBlock } from "@/data/commercialBlogVilla";

type VillaCapacityAction = {
  type: "link";
  text: string;
  href: string;
};

type VillaCapacityContent = {
  seoTitle: string;
  metaDescription: string;
  title: string;
  excerpt: string;
  imageAlt: string;
  intro: string;
  primaryAction: VillaCapacityAction;
  blocks: readonly CommercialBlogBlock[];
  faqTitle: string;
  faqs: readonly {
    question: string;
    answer: string;
  }[];
  closingTitle: string;
  closingParagraphs: readonly string[];
  closingLinks?: readonly VillaCapacityAction[];
  closingAction: VillaCapacityAction;
};

export const commercialVillaCapacity =
  villaCapacityContent as Record<
    BlogLocale,
    VillaCapacityContent
  >;

export type { VillaCapacityContent };