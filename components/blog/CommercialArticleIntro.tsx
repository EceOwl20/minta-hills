import { Fragment } from "react";
import { getTranslations } from "next-intl/server";

import type {
  BlogLocale,
  CommercialBlogPostId,
} from "@/data/blog";

import { getCommercialBlogConfig } from "@/data/commercialBlogConfig";

import CommercialActionLink from "@/components/blog/CommercialActionLink";

const baseActionClassName =
  "inline-flex min-h-12 items-center justify-center border border-[#1a1a19] px-7 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1a1a19] transition-colors hover:bg-[#1a1a19] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a1a19] motion-reduce:transition-none sm:text-[11px]";

const actionClassName = `mt-6 ${baseActionClassName}`;

const introLinkClassName =
  "font-medium underline underline-offset-4 transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none";

type Props = {
  postId: CommercialBlogPostId;
  locale: BlogLocale;
};

export default async function CommercialArticleIntro({
  postId,
  locale,
}: Props) {
  const config = getCommercialBlogConfig(postId);
  const content = config.content[locale];

  const jumpNamespace =
    postId === "villaComplexRental"
      ? "VillaComplexEnquiryBuilder"
      : postId === "furnishedVillaRental"
        ? "FurnishedVillaEnquiryBuilder"
        : null;

  const tJump = jumpNamespace
    ? await getTranslations({
        locale,
        namespace: jumpNamespace,
      })
    : null;

  return (
    <>
      <span>
        {config.useIntroSegments &&
        content.introSegments?.length
          ? content.introSegments.map((segment, index) =>
              segment.href ? (
                <CommercialActionLink
                  key={index}
                  href={segment.href}
                  eventName="booking_calendar_click"
                  landingGroup={config.landingGroup}
                  locale={locale}
                  ctaPosition="article_body"
                  className={introLinkClassName}
                >
                  {segment.text}
                </CommercialActionLink>
              ) : (
                <Fragment key={index}>
                  {segment.text}
                </Fragment>
              ),
            )
          : content.intro}
      </span>

      {tJump ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CommercialActionLink
            href={content.primaryAction.href}
            eventName={config.eventName}
            landingGroup={config.landingGroup}
            locale={locale}
            ctaPosition="primary"
            className={baseActionClassName}
          >
            {content.primaryAction.text}
          </CommercialActionLink>

          <a
            href="#villa-request"
            className={baseActionClassName}
          >
            {tJump("jumpAction")}
          </a>
        </div>
      ) : postId !== "villaReviewsComparison" ? (
        <>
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
      ) : null}
    </>
  );
}