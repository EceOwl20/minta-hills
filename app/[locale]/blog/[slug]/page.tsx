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
import CommercialArticleIntro from "@/components/blog/CommercialArticleIntro";
import CommercialBlogContent, {
  isCommercialBlogPostId,
} from "@/components/blog/CommercialBlogContent";
import Ota2 from "@/components/sections/Ota2";
import JsonLd from "@/components/common/JsonLd";
import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";

import {
  getBlogPostDetail,
  getBlogPostBySlug,
  getPublishedBlogPosts,
} from "@/lib/blog";

import {
  buildBlogArticleMetadata,
  buildBlogArticleJsonLd,
} from "@/lib/blogSeo";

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
    faqs:
      post.id === "villaRentalBooking"
        ? commercialBlogRental[locale].faqs
        : post.id === "mintaHillsVillas"
          ? commercialBlogVilla[locale].faqs
          : undefined,
  });

  return (
    <main
      id="main"
      className="bg-brand-paper text-brand-dark"
    >
      <JsonLd data={jsonLd} />

      <article>
        <ArticleHeader
          post={post}
          description={
            isCommercialBlogPostId(post.id) ? (
              <CommercialArticleIntro
                postId={post.id}
                locale={locale}
              />
            ) : undefined
          }
        />

        {post.id !== "mintaHillsVillas" && (
          <ArticleCover post={post} />
        )}

        {isCommercialBlogPostId(post.id) ? (
          <CommercialBlogContent
            postId={post.id}
            locale={locale}
            cover={
              post.id === "mintaHillsVillas" ? (
                <ArticleCover post={post} />
              ) : undefined
            }
          />
        ) : (
          <ArticleContent
            postId={post.id}
            locale={locale}
          />
        )}
      </article>

      {isCommercialBlogPostId(post.id) && <Ota2 />}
    </main>
  );
}
