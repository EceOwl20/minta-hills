import ReservationWidget from "@/components/home/ReservationWidget";
import Ota2 from "@/components/sections/Ota2";
import FaqSection from "@/components/villas/FaqSection";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

import { commercialBlogRental } from "@/data/commercialBlogRental";
import {
  commercialBlogVilla,
  type CommercialBlogBlock,
  type CommercialBlogTextBlock,
} from "@/data/commercialBlogVilla";
import { commercialYearRoundVillaRental } from "@/data/commercialYearRoundVillaRental";
import { commercialVillaCapacity } from "@/data/commercialVillaCapacity";

import type { BlogLocale, BlogPostId } from "@/data/blog";
import { commercialHeatedPoolVilla } from "@/data/commercialHeatedPoolVilla";
import { commercialModernCountrysideVilla } from "@/data/commercialModernCountrysideVilla";
import CommercialArticleNavigation from "@/components/blog/CommercialArticleNavigation";
import { commercialPoolVilla } from "@/data/commercialPoolVilla";
import { commercialLuxuryVilla } from "@/data/commercialLuxuryVilla";
import { Fragment, type ReactNode } from "react";
import { commercialBookingPlatforms } from "@/data/commercialBookingPlatforms";
import { commercialSeasonalVilla } from "@/data/commercialSeasonalVilla";
import SeasonalStayCalculator from "@/components/blog/SeasonalStayCalculator";
import { commercialPrivateVilla } from "@/data/commercialPrivateVilla";
import PrivateVillaAreaSelector from "@/components/blog/PrivateVillaAreaSelector";

const commercialArticles = {
  privateVilla: {
    content: commercialPrivateVilla,
    landingGroup: 6,
    eventName: "private_villa_enquiry_click",
    faqId: "private-villa-blog-faq-heading",
    useContact: true,
  },
  seasonalVilla: {
    content: commercialSeasonalVilla,
    landingGroup: 5,
    eventName: "seasonal_enquiry_click",
    faqId: "seasonal-villa-blog-faq-heading",
    useContact: true,
  },
  bookingPlatforms: {
    content: commercialBookingPlatforms,
    landingGroup: 4,
    eventName: "villa_enquiry_click",
    faqId: "booking-platforms-blog-faq-heading",
    useContact: true,
  },
  luxuryVilla: {
    content: commercialLuxuryVilla,
    landingGroup: 3,
    eventName: "luxury_villa_enquiry_click",
    faqId: "luxury-villa-blog-faq-heading",
    useContact: true,
  },
  poolVilla: {
    content: commercialPoolVilla,
    landingGroup: 2,
    eventName: "pool_villa_enquiry_click",
    faqId: "pool-villa-blog-faq-heading",
    useContact: true,
  },

  heatedPoolVilla: {
    content: commercialHeatedPoolVilla,
    landingGroup: 1,
    eventName: "pool_heating_enquiry_click",
    faqId: "heated-pool-blog-faq-heading",
    useContact: true,
  },

  modernCountrysideVilla: {
    content: commercialModernCountrysideVilla,
    landingGroup: 22,
    eventName: "countryside_villa_enquiry_click",
    faqId: "modern-countryside-villa-blog-faq-heading",
    useContact: true,
  },

  villaCapacity: {
    content: commercialVillaCapacity,
    landingGroup: 23,
    eventName: "capacity_enquiry_click",
    faqId: "villa-capacity-blog-faq-heading",
    useContact: true,
  },

  yearRoundVillaRental: {
    content: commercialYearRoundVillaRental,
    landingGroup: 24,
    eventName: "availability_contact_click",
    faqId: "year-round-blog-faq-heading",
    useContact: true,
  },

  villaRentalBooking: {
    content: commercialBlogRental,
    landingGroup: 25,
    eventName: "booking_click",
    faqId: "rental-blog-faq-heading",
    useContact: false,
  },

  mintaHillsVillas: {
    content: commercialBlogVilla,
    landingGroup: 26,
    eventName: "booking_click",
    faqId: "villa-blog-faq-heading",
    useContact: false,
  },
} as const;

type CommercialPostId = Extract<BlogPostId, keyof typeof commercialArticles>;

type Props = {
  postId: CommercialPostId;
  locale: BlogLocale;
};

type ArticleAction = {
  type: "link";
  text: string;
  href: string;
};

type ArticleContentData = {
  excerpt: string;
  primaryAction: ArticleAction;
  blocks: readonly CommercialBlogBlock[];
  faqTitle: string;
  faqs: readonly {
    question: string;
    answer: string;
  }[];
  closingTitle: string;
  closingParagraphs: readonly string[];
  closingLinks?: readonly ArticleAction[];
  closingAction: ArticleAction;
};

const commercialClosingFallbacks: Record<
  BlogLocale,
  {
    title: string;
    paragraph: string;
  }
> = {
  tr: {
    title: "Minta Hills’te konaklamanızı planlayın",
    paragraph:
      "Seyahat tarihlerinizi ve kişi sayınızı paylaşın; villa seçeneklerini, güncel müsaitliği ve konaklamanızla ilgili ayrıntıları birlikte netleştirelim.",
  },
  en: {
    title: "Plan your stay at Minta Hills",
    paragraph:
      "Share your travel dates and party size so we can help you confirm the right villa, current availability and the details of your stay.",
  },
  de: {
    title: "Planen Sie Ihren Aufenthalt bei Minta Hills",
    paragraph:
      "Teilen Sie uns Ihre Reisedaten und die Personenzahl mit, damit wir die passende Villa, die aktuelle Verfügbarkeit und die Einzelheiten Ihres Aufenthalts gemeinsam klären können.",
  },
  ru: {
    title: "Спланируйте отдых в Minta Hills",
    paragraph:
      "Сообщите даты поездки и количество гостей, чтобы мы помогли подобрать подходящую виллу, проверить актуальную доступность и уточнить детали проживания.",
  },
};

const articleClassName = `
  mx-auto grid w-[calc(100%_-_40px)]
  max-w-[1220px]
  py-2 md:py-6

  lg:grid-cols-[260px_minmax(0,1120px)]
  lg:items-start
  lg:justify-start
  lg:gap-x-6

  xl:max-w-[1380px]
  xl:grid-cols-[340px_minmax(0,1120px)]
  xl:gap-x-6

  2xl:max-w-[1460px]
  2xl:grid-cols-[400px_minmax(0,1120px)]
  2xl:gap-x-8
`;

const paragraphClassName =
  "mt-5 text-[16px] leading-[1.9] text-text-body md:text-[18px]";

const linkClassName = `
  inline-flex min-h-[38px] max-w-full
  items-center justify-center gap-3
  bg-brand-dark px-3 py-2

  text-center text-[12px] font-medium
  leading-relaxed tracking-[0.04em]
  text-white

  transition-colors duration-300
  hover:bg-brand-charcoal

  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-brand-dark

  motion-reduce:transition-none
`;

const closingTitleClassName =
  "mx-auto max-w-[820px] font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.15] tracking-[-0.025em]";

const closingParagraphClassName =
  "mx-auto mt-5 max-w-[760px] text-[15px] leading-7 text-white/75 md:text-[17px]";

const closingActionClassName =
  "mt-8 inline-flex min-h-12 items-center justify-center border border-white/70 px-8 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-white hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none";

function isExternalLink(href: string) {
  try {
    const url = new URL(href, "https://mintahills.com");

    return (
      ["http:", "https:"].includes(url.protocol) &&
      !["mintahills.com", "www.mintahills.com"].includes(url.hostname)
    );
  } catch {
    return false;
  }
}

function getBookingPlatformTracking(
  href: string,
):
  | { eventName: "booking_calendar_click"; partner?: never }
  | { eventName: "partner_click"; partner: string }
  | undefined {
  try {
    const url = new URL(href);

    if (url.protocol !== "https:") return undefined;

    switch (url.hostname) {
      case "minta-hills-kemer.rezervasyonal.com":
        return { eventName: "booking_calendar_click" };

      case "www.booking.com":
        return { eventName: "partner_click", partner: "booking" };

      case "www.airbnb.com":
        return { eventName: "partner_click", partner: "airbnb" };

      case "www.expedia.com":
        return { eventName: "partner_click", partner: "expedia" };

      case "www.etstur.com":
        return { eventName: "partner_click", partner: "etstur" };

      default:
        return undefined;
    }
  } catch {
    return undefined;
  }
}

function InlineContent({
  block,
  postId,
  locale,
}: Props & {
  block: CommercialBlogTextBlock;
}) {
  if (!block.segments?.length) {
    return block.text ?? "";
  }

  return block.segments.map((segment, index) => {
    if (!segment.href) {
      return <span key={index}>{segment.text}</span>;
    }

    return (
      <ArticleLink
        key={`${segment.href}-${index}`}
        href={segment.href}
        postId={postId}
        locale={locale}
        className={`${linkClassName} mx-1 my-1 align-middle`}
      >
        {segment.text}

        <span aria-hidden="true" className="shrink-0">
          ↗
        </span>
      </ArticleLink>
    );
  });
}

function ArticleBlock({
  block,
  index,
  postId,
  locale,
}: Props & {
  block: CommercialBlogBlock;
  index: number;
}) {
  if (block.type === "table") {
    return (
      <div
        role="region"
        aria-label={block.headers.join(", ")}
        tabIndex={0}
        className="my-8 w-full overflow-x-auto rounded-sm border border-brand-dark/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark md:my-10"
      >
        <table className="w-full min-w-[600px] border-collapse text-left text-[14px] leading-relaxed md:text-[16px]">
          <thead className="bg-brand-dark text-white">
            <tr>
              {block.headers.map((header, headerIndex) => (
                <th
                  key={headerIndex}
                  scope="col"
                  className="px-5 py-4 font-semibold"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-b border-brand-dark/10 last:border-b-0 even:bg-brand-dark/[0.035]"
              >
                {row.map((cell, cellIndex) =>
                  cellIndex === 0 ? (
                    <th
                      key={cellIndex}
                      scope="row"
                      className="px-5 py-4 align-top font-semibold text-brand-dark"
                    >
                      {cell}
                    </th>
                  ) : (
                    <td
                      key={cellIndex}
                      className="px-5 py-4 align-top text-text-body"
                    >
                      {cell}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (block.type === "h2") {
    return (
      <h2
        id={`section-${index}`}
        className="mt-16 scroll-mt-28 font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.1] tracking-[-0.03em] first:mt-0 md:mt-24"
      >
        <InlineContent block={block} postId={postId} locale={locale} />
      </h2>
    );
  }

  if (block.type === "h3") {
    return (
      <h3 className="mt-10 font-serif text-[clamp(23px,2.2vw,32px)] font-normal leading-[1.25] tracking-[-0.02em]">
        <InlineContent block={block} postId={postId} locale={locale} />
      </h3>
    );
  }

  if (block.type === "h4") {
    return (
      <h4 className="mt-8 font-serif text-[clamp(20px,1.8vw,26px)] font-normal leading-[1.3] tracking-[-0.015em] text-brand-dark">
        <InlineContent block={block} postId={postId} locale={locale} />
      </h4>
    );
  }

  if (block.type === "h5") {
    return (
      <h5 className="mt-6 font-sans text-[clamp(17px,1.5vw,20px)] font-medium leading-[1.4] text-brand-dark">
        <InlineContent block={block} postId={postId} locale={locale} />
      </h5>
    );
  }

  if (block.type === "link" && block.href) {
    return (
      <p className="mt-7">
        <ArticleLink
          href={block.href}
          postId={postId}
          locale={locale}
          className={linkClassName}
        >
          {block.text}

          <span aria-hidden="true" className="shrink-0">
            ↗
          </span>
        </ArticleLink>
      </p>
    );
  }

  return (
    <p className={paragraphClassName}>
      <InlineContent block={block} postId={postId} locale={locale} />
    </p>
  );
}

function ArticleLink({
  href,
  postId,
  locale,
  className,
  children,
}: Props & {
  href: string;
  className: string;
  children: ReactNode;
}) {
  const { landingGroup } = commercialArticles[postId];

  const supportsPlatformTracking =
    landingGroup === 4 || landingGroup === 5 || landingGroup === 6;

  const tracking = supportsPlatformTracking
    ? getBookingPlatformTracking(href)
    : undefined;

  if (tracking) {
    return (
      <CommercialActionLink
        href={href}
        eventName={tracking.eventName}
        landingGroup={landingGroup}
        locale={locale}
        ctaPosition="article_body"
        partner={tracking.partner}
        className={className}
      >
        {children}
      </CommercialActionLink>
    );
  }

  const isExternal = isExternalLink(href);

  return (
    <a
      href={href}
      {...(isExternal
        ? {
            target: "_blank",
            rel: "noopener noreferrer",
          }
        : {})}
      className={className}
    >
      {children}
    </a>
  );
}

function CommercialArticle({ postId, locale }: Props) {
  const config = commercialArticles[postId];

  const content: ArticleContentData = config.content[locale];

  const calculatorLandingGroup =
    postId === "privateVilla" ? 6 : postId === "seasonalVilla" ? 5 : undefined;

  const calculatorAfterIndex =
    calculatorLandingGroup !== undefined
      ? content.blocks.findIndex((block) => block.type === "table")
      : -1;

  const fallback = commercialClosingFallbacks[locale];
  const closingTitle = content.closingTitle.trim() || fallback.title;
  const closingParagraphs =
    content.closingParagraphs.length > 0
      ? content.closingParagraphs
      : [fallback.paragraph];

  return (
    <>
      <div className={articleClassName}>
        <CommercialArticleNavigation
          locale={locale}
          summary={content.excerpt}
          blocks={content.blocks}
        />

        <div className="w-full min-w-0 lg:col-start-2 lg:row-start-2">
          {content.blocks.map((block, index) => (
            <Fragment key={`${block.type}-${index}`}>
              <ArticleBlock
                block={block}
                index={index}
                postId={postId}
                locale={locale}
              />

              {postId === "privateVilla" && index === calculatorAfterIndex && (
                <PrivateVillaAreaSelector locale={locale} />
              )}

              {calculatorLandingGroup !== undefined &&
                index === calculatorAfterIndex && (
                  <SeasonalStayCalculator
                    locale={locale}
                    landingGroup={calculatorLandingGroup}
                  />
                )}
            </Fragment>
          ))}
        </div>
      </div>

      <FaqSection
        title={content.faqTitle}
        items={content.faqs}
        id={config.faqId}
      />

      {!!content.closingLinks?.length && (
        <div className="mx-auto w-[calc(100%_-_40px)] max-w-[920px] py-10 md:py-14">
          {content.closingLinks.map((link, index) => (
            <ArticleBlock
              key={`${link.href}-${index}`}
              block={link}
              index={index}
              postId={postId}
              locale={locale}
            />
          ))}
        </div>
      )}

      <div className="bg-brand-dark px-5 py-16 text-center text-white md:py-24">
        <h2 className={closingTitleClassName}>{closingTitle}</h2>

        {closingParagraphs.map((paragraph, index) => (
          <p key={index} className={closingParagraphClassName}>
            {paragraph}
          </p>
        ))}

        <CommercialActionLink
          href={content.closingAction.href}
          eventName={config.eventName}
          landingGroup={config.landingGroup}
          locale={locale}
          ctaPosition="closing"
          className={closingActionClassName}
        >
          {content.closingAction.text}
        </CommercialActionLink>
      </div>
    </>
  );
}

export function isCommercialBlogPostId(
  postId: BlogPostId,
): postId is CommercialPostId {
  return Object.prototype.hasOwnProperty.call(commercialArticles, postId);
}

export default function CommercialBlogContent({ postId, locale }: Props) {
  const config = commercialArticles[postId];

  const contactHref = config.useContact
    ? config.content[locale].primaryAction.href
    : undefined;

  return (
    <>
      <ReservationWidget
        landingGroup={config.landingGroup}
        contactHref={contactHref}
      />

      <Ota2 landingGroup={config.landingGroup} />

      <CommercialArticle postId={postId} locale={locale} />
    </>
  );
}
