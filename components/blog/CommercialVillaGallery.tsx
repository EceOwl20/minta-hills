"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";

import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import {
  commercialBlogGalleryCategories,
  commercialBlogGalleryCopy,
  getCommercialBlogShowcaseEntries,
  type CommercialGalleryCategoryId,
} from "@/data/commercialBlogGallery";
import type { BlogLocale, CommercialBlogPostId } from "@/data/blog";
import { Link } from "@/i18n/navigation";
import { formatBlogDate } from "@/lib/formatDate";
import type { BlogPostSummary } from "@/lib/blog";
import type { ReactNode } from "react";

type ActiveGallery = {
  categoryId: CommercialGalleryCategoryId;
  photoIndex: number;
};

type Props = {
  locale: BlogLocale;
  post: BlogPostSummary;
  postId: CommercialBlogPostId;
  intro: ReactNode;
};

export default function CommercialVillaGallery({
  locale,
  post,
  postId,
  intro,
}: Props) {
  const copy = commercialBlogGalleryCopy[locale];
  const tCaptions = useTranslations("GalleryPage.captions");
  const tBlog = useTranslations("BlogPage");
  const tDetail = useTranslations("BlogDetailPage");
  const [activeGallery, setActiveGallery] = useState<ActiveGallery | null>(
    null,
  );

  const activeCategory = activeGallery
    ? commercialBlogGalleryCategories.find(
        (category) => category.id === activeGallery.categoryId,
      )
    : undefined;
  const activePhoto = activeCategory
    ? activeCategory.photos[activeGallery?.photoIndex ?? 0]
    : undefined;
  const showcaseEntries = getCommercialBlogShowcaseEntries(postId);

  function openGallery(
    categoryId: CommercialGalleryCategoryId,
    photoIndex = 0,
  ) {
    setActiveGallery({ categoryId, photoIndex });
  }

  function showPreviousPhoto() {
    if (!activeGallery || !activeCategory) return;

    setActiveGallery({
      ...activeGallery,
      photoIndex:
        (activeGallery.photoIndex - 1 + activeCategory.photos.length) %
        activeCategory.photos.length,
    });
  }

  function showNextPhoto() {
    if (!activeGallery || !activeCategory) return;

    setActiveGallery({
      ...activeGallery,
      photoIndex: (activeGallery.photoIndex + 1) % activeCategory.photos.length,
    });
  }

  return (
    <section
      aria-labelledby="commercial-article-title"
      className="border-b border-black/10 bg-white px-4 pt-24 pb-5 text-brand-dark sm:px-5 md:px-8 md:pt-32 md:pb-8"
    >
      <div
        className="
          mx-auto grid max-w-[1500px] gap-3
          lg:grid-cols-[1.16fr_0.84fr]
          lg:grid-rows-[auto_auto]
          lg:gap-4"
      >
        <div
          className="
            min-h-[560px] overflow-hidden
            border border-black/10 bg-brand-paper
            lg:col-start-1 lg:row-start-1 lg:min-h-[620px]
          "
        >
          <div className="flex min-h-[560px] items-center px-7 py-10 sm:px-10 md:px-14 lg:min-h-[620px] lg:px-[8%]">
            <div className="max-w-[780px]">
              <nav aria-label={tDetail("backToBlog")}>
                <ol className="flex flex-wrap items-center gap-2 text-[11px] text-text-label">
                  <li>
                    <Link
                      href="/"
                      className="transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
                    >
                      {tBlog("breadcrumbs.home")}
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link
                      href="/blog"
                      className="transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
                    >
                      {tBlog("breadcrumbs.blog")}
                    </Link>
                  </li>
                </ol>
              </nav>

              <time
                dateTime={post.publishedAt}
                className="mt-5 block text-[10px] font-medium tracking-[0.14em] text-text-label"
              >
                {formatBlogDate(post.publishedAt)}
              </time>
              <span
                aria-hidden="true"
                className="mt-5 block h-px w-12 bg-black/30"
              />
              <h1
                id="commercial-article-title"
                className="mt-7 max-w-[780px] font-serif text-[clamp(38px,5vw,68px)] font-normal leading-[0.98] tracking-[-0.04em]"
              >
                {post.title}
              </h1>
              <div className="mt-7 max-w-[720px] text-[14px] font-light leading-[1.85] text-text-body md:text-[15px]">
                {intro}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:grid-rows-2 lg:gap-4">
          {showcaseEntries.map(({ photo, categoryId, photoIndex }, index) => (
            <button
              key={photo.id}
              type="button"
              aria-label={copy.openCategory(copy.categories[categoryId])}
              onClick={() => openGallery(categoryId, photoIndex)}
              className="group relative min-h-[320px] overflow-hidden bg-brand-mist text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-brand-dark lg:min-h-0"
            >
              <Image
                src={photo.src}
                alt={tCaptions(photo.captionKey)}
                fill
                loading={
                  (postId === "weeklyVillaRental" ||
                    postId === "monthlyVillaRental" ||
                    postId === "entireVillaRental" ||
                    postId === "fifteenDayVillaRental" ||
                    postId === "shortStayVillaRental" ||
                    postId === "summerVillaRental" ||
                    postId === "affordableVillaRental" ||
                    postId === "honeymoonVilla" ||
                    postId === "villaReviewsComparison" ||
                    postId === "villaComplexRental" ||
                    postId === "furnishedVillaRental") &&
                  index === 0
                    ? "eager"
                    : "lazy"
                }
                sizes="(max-width: 1023px) calc(100vw - 40px), 42vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                Minta Hills · Kemer
              </span>
              <span
                aria-hidden="true"
                className="absolute bottom-4 right-4 inline-flex size-10 items-center justify-center rounded-full border border-white/60 bg-black/10 text-[22px] font-light text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-brand-dark motion-reduce:transition-none"
              >
                +
              </span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:col-start-1 lg:row-start-2">
          {commercialBlogGalleryCategories.map((category) => {
            const coverPhoto = category.photos[0];
            const categoryLabel = copy.categories[category.id];

            if (!coverPhoto) return null;

            return (
              <button
                key={category.id}
                type="button"
                aria-label={copy.openCategory(categoryLabel)}
                onClick={() => openGallery(category.id)}
                className="group overflow-hidden border border-black/10 bg-brand-paper text-left transition-colors duration-300 hover:bg-brand-mist focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-dark motion-reduce:transition-none"
              >
                <span className="relative block aspect-[5/3.7] overflow-hidden bg-brand-mist">
                  <Image
                    src={coverPhoto.src}
                    alt={tCaptions(coverPhoto.captionKey)}
                    fill
                    sizes="(max-width: 639px) 50vw, (max-width: 1023px) 25vw, 18vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute inset-0 bg-black/5 transition-colors duration-300 group-hover:bg-black/15 motion-reduce:transition-none" />
                </span>

                <span className="flex min-h-[46px] items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-brand-dark">
                    {categoryLabel}
                  </span>
                  <span className="shrink-0 text-[9px] uppercase tracking-[0.08em] text-text-label">
                    {copy.photoCount(category.photos.length)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {activeGallery && activeCategory && activePhoto && (
        <GalleryLightbox
          photo={activePhoto}
          caption={tCaptions(activePhoto.captionKey)}
          currentIndex={activeGallery.photoIndex}
          totalPhotos={activeCategory.photos.length}
          onClose={() => setActiveGallery(null)}
          onPrevious={showPreviousPhoto}
          onNext={showNextPhoto}
        />
      )}
    </section>
  );
}
