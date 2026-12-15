import type { Metadata } from "next";
import { hasLocale } from "next-intl";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import ArticleHeader from "@/components/blog/ArticleHeader";
import ArticleCover from "@/components/blog/ArticleCover";
import ArticleContent from "@/components/blog/ArticleContent";
import CommercialBlogContent, {
  isCommercialBlogPostId,
} from "@/components/blog/CommercialBlogContent";
import CommercialVillaGallery from "@/components/blog/CommercialVillaGallery";
import JsonLd from "@/components/common/JsonLd";
import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import { commercialYearRoundVillaRental } from "@/data/commercialYearRoundVillaRental";
import { commercialVillaCapacity } from "@/data/commercialVillaCapacity";
import {
  getBlogPostDetail,
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/lib/blog";
import {
  buildBlogArticleMetadata,
  buildBlogArticleJsonLd,
} from "@/lib/blogSeo";
import ReviewCTA from "@/components/sections/ReviewCTA";
import { commercialHeatedPoolVilla } from "@/data/commercialHeatedPoolVilla";
import { commercialModernCountrysideVilla } from "@/data/commercialModernCountrysideVilla";
import type { CommercialBlogPostId } from "@/data/blog";
import { commercialPoolVilla } from "@/data/commercialPoolVilla";
import { commercialLuxuryVilla } from "@/data/commercialLuxuryVilla";
import { commercialBookingPlatforms } from "@/data/commercialBookingPlatforms";
import { commercialSeasonalVilla } from "@/data/commercialSeasonalVilla";
import { commercialPrivateVilla } from "@/data/commercialPrivateVilla";

const commercialBlogContents = {
  privateVilla: commercialPrivateVilla,
  seasonalVilla: commercialSeasonalVilla,
  bookingPlatforms: commercialBookingPlatforms,
  luxuryVilla: commercialLuxuryVilla,
  poolVilla: commercialPoolVilla,
  heatedPoolVilla: commercialHeatedPoolVilla,
  modernCountrysideVilla: commercialModernCountrysideVilla,
  villaCapacity: commercialVillaCapacity,
  yearRoundVillaRental: commercialYearRoundVillaRental,
  villaRentalBooking: commercialBlogRental,
  mintaHillsVillas: commercialBlogVilla,
} as const satisfies Record<CommercialBlogPostId, unknown>;

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  const { locale } = params;

  if (!hasLocale(routing.locales, locale)) {
    return [];
  }

  return getPublishedBlogPosts().map((post) => ({
    slug: post.slugs[locale],
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const config = getBlogPostBySlug(
    locale,
    slug
  );

  if (!config) {
    notFound();
  }

  const post = await getBlogPostDetail(
    locale,
    slug
  );

  if (!post) {
    notFound();
  }

  return buildBlogArticleMetadata({
    locale,
    post,
    config,
  });
}

export default async function BlogDetailPage({
  params,
}: Props) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const [post, t] = await Promise.all([
    getBlogPostDetail(locale, slug),

    getTranslations({
      locale,
      namespace: "BlogPage",
    }),
  ]);

  if (!post) {
    notFound();
  }

const jsonLd = buildBlogArticleJsonLd({
  locale,
  post,
  homeLabel: t("breadcrumbs.home"),
  blogLabel: t("breadcrumbs.blog"),
faqs: isCommercialBlogPostId(post.id)
  ? commercialBlogContents[post.id][locale].faqs
  : undefined,
});

  return (
    <main
      id="main"
      className="bg-brand-paper text-brand-dark"
    >
      <JsonLd data={jsonLd} />

      <article>
        {isCommercialBlogPostId(post.id) ? (
          <>
            <CommercialVillaGallery
              post={post}
              postId={post.id}
              locale={locale}
            />
            <CommercialBlogContent
              postId={post.id}
              locale={locale}
            />
          </>
        ) : (
          <>
            <ArticleHeader post={post} />
            <ArticleCover post={post} />
            <ArticleContent
              postId={post.id}
              locale={locale}
            />
          </>
        )}
      </article>

      <ReviewCTA/>

    </main>
  );
}
