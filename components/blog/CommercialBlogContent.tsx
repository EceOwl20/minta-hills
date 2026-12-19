import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

import ReservationWidget from "@/components/home/ReservationWidget";
import Ota2 from "@/components/sections/Ota2";
import FaqSection from "@/components/villas/FaqSection";
import CommercialActionLink from "@/components/blog/CommercialActionLink";
import CommercialArticleNavigation from "@/components/blog/CommercialArticleNavigation";

import SeasonalStayCalculator from "@/components/blog/SeasonalStayCalculator";
import PrivateVillaAreaSelector from "@/components/blog/PrivateVillaAreaSelector";
import VillaBudgetCalculator from "@/components/blog/VillaBudgetCalculator";

import type { BlogLocale, CommercialBlogPostId } from "@/data/blog";

import type {
  CommercialBlogBlock,
  CommercialBlogTextBlock,
} from "@/data/commercialBlogVilla";

import {
  getCommercialBlogConfig,
  getCommercialSectionIds,
  type CommercialBlogWidget,
} from "@/data/commercialBlogConfig";

import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { getCommercialBlogSectionPhotos } from "@/data/commercialBlogGallery";
import HolidayPlanner from "@/components/blog/HolidayPlanner";
import VillaEnquiryBuilder from "@/components/blog/VillaEnquiryBuilder";
import OutdoorEnquiryBuilder from "@/components/blog/OutdoorEnquiryBuilder";
import WeeklyVillaEnquiryBuilder from "@/components/blog/WeeklyVillaEnquiryBuilder";
import MonthlyVillaEnquiryBuilder from "@/components/blog/MonthlyVillaEnquiryBuilder";
import VillaScopeSelector from "@/components/blog/VillaScopeSelector";
import FifteenDayVillaEnquiryBuilder from "@/components/blog/FifteenDayVillaEnquiryBuilder";
import {
  villaLocations,
  type VillaLocationContent,
} from "@/data/villaLocations";

import VillaLocationMap from "@/components/villas/VillaLocationMap";
import ShortStayVillaEnquiryBuilder from "@/components/blog/ShortStayVillaEnquiryBuilder";
import SummerVillaEnquiryBuilder from "@/components/blog/SummerVillaEnquiryBuilder";
import AffordableVillaBudgetCalculator from "@/components/blog/AffordableVillaBudgetCalculator";
import HoneymoonPlanner from "@/components/blog/HoneymoonPlanner";
import VillaReviewComparisonCalculator from "@/components/blog/VillaReviewComparisonCalculator";
import CommercialReviewSourceLink, {
  type ReviewPlatform,
} from "@/components/blog/CommercialReviewSourceLink";
import VillaComplexEnquiryBuilder from "@/components/blog/VillaComplexEnquiryBuilder";
import FurnishedVillaEnquiryBuilder from "@/components/blog/FurnishedVillaEnquiryBuilder";

type Props = {
  postId: CommercialBlogPostId;
  locale: BlogLocale;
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
  py-2 md:py-5

   lg:grid-cols-[230px_minmax(0,1fr)]
  lg:items-start
  lg:justify-start
  lg:gap-x-6

  xl:max-w-[1380px]
  xl:grid-cols-[280px_minmax(0,1fr)]
  xl:gap-x-6

  2xl:max-w-[1460px]
  2xl:grid-cols-[300px_minmax(0,1fr)]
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
  "inline-flex min-h-12 items-center justify-center border border-white/70 px-8 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-white hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none";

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

function getReviewSourcePlatform(href: string): ReviewPlatform | undefined {
  try {
    const url = new URL(href);

    if (url.protocol !== "https:") return undefined;

    switch (url.hostname) {
      case "booking.com":
      case "www.booking.com":
        return "booking";
      case "expedia.com":
      case "www.expedia.com":
        return "expedia";
      case "otelpuan.com":
      case "www.otelpuan.com":
        return "otelpuan";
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

async function ArticleSectionPhotos({
  postId,
  locale,
  sectionId,
}: Props & {
  sectionId?: string;
}) {
  if (!sectionId) return null;

  const photos = getCommercialBlogSectionPhotos(postId, sectionId);

  if (photos.length === 0) return null;

  const tCaptions = await getTranslations({
    locale,
    namespace: "GalleryPage.captions",
  });

  return (
    <div
      className={`my-7 grid gap-4 md:my-9 ${
        photos.length > 1 ? "sm:grid-cols-2" : "grid-cols-1"
      }`}
    >
      {photos.map((photo) => (
        <figure key={photo.id} className="min-w-0 overflow-hidden">
          <div
            className={`relative overflow-hidden bg-brand-paper ${
              photos.length > 1 ? "aspect-[4/3]" : "aspect-[16/9]"
            }`}
          >
            <Image
              src={photo.src}
              alt={tCaptions(photo.captionKey)}
              fill
              loading="lazy"
              sizes={
                photos.length > 1
                  ? "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 40vw"
                  : "(max-width: 1023px) calc(100vw - 40px), 75vw"
              }
              className="object-contain"
            />
          </div>

          <figcaption className="mt-2 text-xs leading-relaxed text-text-label md:text-[13px]">
            {tCaptions(photo.captionKey)}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function ArticleBlock({
  block,
  index,
  postId,
  locale,
  sectionId,
}: Props & {
  block: CommercialBlogBlock;
  index: number;
  sectionId?: string;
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
        id={sectionId ?? `section-${index}`}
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
  const config = getCommercialBlogConfig(postId);
  const { landingGroup, enhancedTracking: supportsPlatformTracking } = config;

  // Review-source links must not be counted again as booking partner clicks.
  const reviewPlatform =
    postId === "villaReviewsComparison" && supportsPlatformTracking
      ? getReviewSourcePlatform(href)
      : undefined;

  if (reviewPlatform) {
    return (
      <CommercialReviewSourceLink
        href={href}
        platform={reviewPlatform}
        landingGroup={landingGroup}
        locale={locale}
        className={className}
      >
        {children}
      </CommercialReviewSourceLink>
    );
  }

  // The review article also contains an inline link to the contact page.
  if (
    postId === "villaReviewsComparison" &&
    config.useContact &&
    href === config.content[locale].closingAction.href
  ) {
    return (
      <CommercialActionLink
        href={href}
        eventName={config.eventName}
        landingGroup={landingGroup}
        locale={locale}
        ctaPosition="article_body"
        className={className}
      >
        {children}
      </CommercialActionLink>
    );
  }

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

function renderArticleWidget(
  widget: CommercialBlogWidget,
  locale: BlogLocale,
  landingGroup: CommercialLandingGroup,
): ReactNode {
  switch (widget) {
    case "privateVillaAreaSelector":
      return <PrivateVillaAreaSelector locale={locale} />;

    case "seasonalStayCalculator":
      return (
        <SeasonalStayCalculator locale={locale} landingGroup={landingGroup} />
      );

    case "villaBudgetCalculator":
      return (
        <VillaBudgetCalculator locale={locale} landingGroup={landingGroup} />
      );

    case "holidayPlanner":
      return <HolidayPlanner locale={locale} landingGroup={landingGroup} />;

    case "villaEnquiryBuilder":
      return (
        <VillaEnquiryBuilder locale={locale} landingGroup={landingGroup} />
      );

    case "outdoorEnquiryBuilder":
      return (
        <OutdoorEnquiryBuilder locale={locale} landingGroup={landingGroup} />
      );

    case "weeklyVillaEnquiryBuilder":
      return (
        <WeeklyVillaEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    case "monthlyVillaEnquiryBuilder":
      return (
        <MonthlyVillaEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    case "villaScopeSelector":
      return <VillaScopeSelector locale={locale} landingGroup={landingGroup} />;

    case "fifteenDayVillaEnquiryBuilder":
      return (
        <FifteenDayVillaEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );
    case "shortStayVillaEnquiryBuilder":
      return (
        <ShortStayVillaEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );
    case "summerVillaEnquiryBuilder":
      return (
        <SummerVillaEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    case "affordableVillaBudgetCalculator":
      return (
        <AffordableVillaBudgetCalculator
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    case "honeymoonPlanner":
      return <HoneymoonPlanner locale={locale} landingGroup={landingGroup} />;

    case "villaReviewComparisonCalculator":
      return (
        <VillaReviewComparisonCalculator
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    case "villaComplexEnquiryBuilder":
      return (
        <VillaComplexEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    case "furnishedVillaEnquiryBuilder":
      return (
        <FurnishedVillaEnquiryBuilder
          locale={locale}
          landingGroup={landingGroup}
        />
      );

    default: {
      const exhaustive: never = widget;
      return exhaustive;
    }
  }
}

// Return widgets keyed by the index of the final block in their H2 section.
// The order of H2 headings can differ by locale.
function getSectionEndWidgets(
  blocks: readonly CommercialBlogBlock[],
  sectionIds: Record<number, string> | undefined,
  widgetsAfterSection:
    | Readonly<Partial<Record<string, readonly CommercialBlogWidget[]>>>
    | undefined,
) {
  const widgetsByEnd = new Map<number, readonly CommercialBlogWidget[]>();
  if (!sectionIds || !widgetsAfterSection) return widgetsByEnd;

  let activeSectionId: string | undefined;

  blocks.forEach((block, index) => {
    if (block.type === "h2") {
      activeSectionId = sectionIds[index];
    }

    const isSectionEnd =
      index === blocks.length - 1 || blocks[index + 1]?.type === "h2";

    if (!isSectionEnd || !activeSectionId) return;

    const widgets = widgetsAfterSection[activeSectionId];
    if (widgets?.length) widgetsByEnd.set(index, widgets);
  });

  return widgetsByEnd;
}

// This server-rendered action group can be passed into the gallery's intro
// slot when the blog page's hero is wired for review articles.
export async function CommercialReviewActions({ postId, locale }: Props) {
  if (postId !== "villaReviewsComparison") return null;

  const content = getCommercialBlogConfig(postId).content[locale];
  const t = await getTranslations({
    locale,
    namespace: "VillaReviewComparisonCalculator",
  });

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ArticleLink
        href={content.primaryAction.href}
        postId={postId}
        locale={locale}
        className={linkClassName}
      >
        {content.primaryAction.text}
        <span aria-hidden="true">↗</span>
      </ArticleLink>
      <a
        href="#calculator"
        className="inline-flex min-h-[38px] items-center justify-center border border-brand-dark px-3 py-2 text-center text-[12px] font-medium text-brand-dark transition-colors hover:bg-brand-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
      >
        {t("compareAction")}
      </a>
    </div>
  );
}

function CommercialArticle({ postId, locale }: Props) {
  const config = getCommercialBlogConfig(postId);

  const content = config.content[locale];

  const widgets = config.widgetsAfterFirstTable ?? [];

  const widgetAfterIndex =
    widgets.length > 0
      ? content.blocks.findIndex((block) => block.type === "table")
      : -1;

  const sectionIds = getCommercialSectionIds(postId, locale);
  const photoAfterTableSectionId =
    postId === "villaComplexRental"
      ? "complex"
      : postId === "furnishedVillaRental"
        ? "furnished"
        : undefined;

  const photoAfterTableIndex =
    photoAfterTableSectionId !== undefined &&
    sectionIds?.[0] === photoAfterTableSectionId
      ? content.blocks.findIndex((block) => block.type === "table")
      : -1;
  const sectionEndWidgets = getSectionEndWidgets(
    content.blocks,
    sectionIds,
    config.widgetsAfterSection,
  );

  const fallback = commercialClosingFallbacks[locale];

  const useClosingFallback = config.useClosingFallback !== false;

  const closingTitle =
    content.closingTitle.trim() || (useClosingFallback ? fallback.title : "");

  const closingParagraphs =
    content.closingParagraphs.length > 0
      ? content.closingParagraphs
      : useClosingFallback
        ? [fallback.paragraph]
        : [];

  const hasClosingCopy = Boolean(closingTitle || closingParagraphs.length);
  const hasClosingAction = Boolean(
    content.closingAction.href.trim() && content.closingAction.text.trim(),
  );

  return (
    <>
      <div className={articleClassName}>
        <CommercialArticleNavigation
          locale={locale}
          summary={content.excerpt}
          blocks={content.blocks}
          sectionIds={sectionIds}
        />

        <div className="w-full min-w-0 lg:col-start-2 lg:row-start-2">
          {content.blocks.map((block, index) => (
            <Fragment key={`${block.type}-${index}`}>
              <ArticleBlock
                block={block}
                index={index}
                postId={postId}
                locale={locale}
                sectionId={sectionIds?.[index]}
              />

              {block.type === "h2" &&
                !(
                  photoAfterTableIndex !== -1 &&
                  sectionIds?.[index] === photoAfterTableSectionId
                ) && (
                  <ArticleSectionPhotos
                    postId={postId}
                    locale={locale}
                    sectionId={sectionIds?.[index]}
                  />
                )}

              {index === photoAfterTableIndex && (
                <ArticleSectionPhotos
                  postId={postId}
                  locale={locale}
                  sectionId={photoAfterTableSectionId}
                />
              )}

              {index === widgetAfterIndex &&
                widgets.map((widget, widgetIndex) => (
                  <Fragment key={`table-${widget}-${widgetIndex}`}>
                    {renderArticleWidget(widget, locale, config.landingGroup)}
                  </Fragment>
                ))}

              {(sectionEndWidgets.get(index) ?? []).map(
                (widget, widgetIndex) => (
                  <Fragment key={`section-${widget}-${widgetIndex}`}>
                    {renderArticleWidget(widget, locale, config.landingGroup)}
                  </Fragment>
                ),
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

      {(hasClosingCopy || hasClosingAction) && (
        <div
          className={`bg-brand-dark px-5 text-center text-white ${
            hasClosingCopy ? "py-16 md:py-24" : "py-8 md:py-10"
          }`}
        >
          {closingTitle && (
            <h2 className={closingTitleClassName}>{closingTitle}</h2>
          )}

          {closingParagraphs.map((paragraph, index) => (
            <p key={index} className={closingParagraphClassName}>
              {paragraph}
            </p>
          ))}

          {hasClosingAction && (
            <CommercialActionLink
              href={content.closingAction.href}
              eventName={config.eventName}
              landingGroup={config.landingGroup}
              locale={locale}
              ctaPosition="closing"
              className={`${hasClosingCopy ? "mt-8 " : ""}${closingActionClassName}`}
            >
              {content.closingAction.text}
            </CommercialActionLink>
          )}
        </div>
      )}
    </>
  );
}

export { isCommercialBlogPostId } from "@/data/commercialBlogConfig";

export default async function CommercialBlogContent({
  postId,
  locale,
  showReviewActions = true,
}: Props & {
  showReviewActions?: boolean;
}) {
  const config = getCommercialBlogConfig(postId);

  const content = config.content[locale];
  const contactHref = config.useContact
    ? config.contactAction === "closing"
      ? content.closingAction.href
      : content.primaryAction.href
    : undefined;

  // Villa map translations
  const [t, tRoom] = await Promise.all([
    getTranslations({
      locale,
      namespace: "VillaLocationSection",
    }),
    getTranslations({
      locale,
      namespace: "RoomDetail",
    }),
  ]);

  const viewDetails = tRoom("common.viewRoom");

  // Localized villa map data
  const locations: VillaLocationContent[] = villaLocations.map((location) => ({
    ...location,

    slug: location.slugs[locale],

    title: tRoom(`${location.key}.title`),

    description: tRoom(`${location.key}.viewDescription`),

    highlight: t(`locations.${location.key}.highlight`),
  }));

  return (
    <>
      {showReviewActions && postId === "villaReviewsComparison" && (
        <div className="mx-auto w-[calc(100%_-_40px)] max-w-[1500px] pt-5 pb-3 md:pt-8">
          <CommercialReviewActions postId={postId} locale={locale} />
        </div>
      )}

      <ReservationWidget
        landingGroup={config.landingGroup}
        contactHref={contactHref}
      />

      <Ota2 landingGroup={config.landingGroup} />

      <section
        aria-labelledby="commercial-blog-villa-map-heading"
        className="bg-brand-paper px-5 pb-16 md:pb-24 lg:px-[7%]"
      >
        <div className="mx-auto max-w-[1600px]">
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-text-label">
              {t("eyebrow")}
            </p>

            <h2
              id="commercial-blog-villa-map-heading"
              className="mt-4 font-serif text-[clamp(38px,5vw,64px)] font-normal leading-[1.05] tracking-[-0.03em] text-brand-dark"
            >
              {t("title")}
              <span className="block italic">{t("subtitle")}</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm font-light leading-[1.9] text-text-body md:text-[15px]">
              {t("description")}
            </p>
          </div>

          <VillaLocationMap
            locations={locations}
            imageAlt={t("imageAlt")}
            mapLabel={t("mapLabel")}
            mapHint={t("mapHint")}
            viewDetails={viewDetails}
          />
        </div>
      </section>

      <CommercialArticle postId={postId} locale={locale} />
    </>
  );
}
