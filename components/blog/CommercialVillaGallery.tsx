"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";

import GalleryLightbox from "@/components/gallery/GalleryLightbox";
import {
  commercialBlogGalleryCategories,
  commercialBlogGalleryCopy,
  type CommercialGalleryCategoryId,
} from "@/data/commercialBlogGallery";
import type { BlogLocale } from "@/data/blog";

type ActiveGallery = {
  categoryId: CommercialGalleryCategoryId;
  photoIndex: number;
};

type Props = {
  locale: BlogLocale;
};

export default function CommercialVillaGallery({ locale }: Props) {
  const copy = commercialBlogGalleryCopy[locale];
  const tCaptions = useTranslations("GalleryPage.captions");
  const [activeGallery, setActiveGallery] =
    useState<ActiveGallery | null>(null);

  const activeCategory = activeGallery
    ? commercialBlogGalleryCategories.find(
        (category) => category.id === activeGallery.categoryId
      )
    : undefined;
  const activePhoto = activeCategory
    ? activeCategory.photos[activeGallery?.photoIndex ?? 0]
    : undefined;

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
      photoIndex:
        (activeGallery.photoIndex + 1) % activeCategory.photos.length,
    });
  }

  return (
    <section
      aria-labelledby="commercial-gallery-title"
      className="bg-brand-charcoal px-5 py-16 text-white md:px-8 md:py-24 xl:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 border-b border-white/15 pb-10 md:grid-cols-[0.85fr_1.15fr] md:items-end md:gap-16 md:pb-14">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/55">
              {copy.eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="mt-5 block h-px w-12 bg-white/35"
            />
            <h2
              id="commercial-gallery-title"
              className="mt-7 max-w-[720px] font-serif text-[clamp(36px,4.4vw,68px)] font-normal leading-[1.05] tracking-[-0.03em]"
            >
              {copy.title}
            </h2>
          </div>

          <p className="max-w-[620px] text-[15px] font-light leading-[1.9] text-white/65 md:justify-self-end md:text-[17px]">
            {copy.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {commercialBlogGalleryCategories.map((category) => {
            const coverPhoto = category.photos[0];
            const categoryLabel = copy.categories[category.id];

            if (!coverPhoto) return null;

            return (
              <button
                key={category.id}
                type="button"
                aria-label={copy.openCategory(categoryLabel)}
                onClick={() =>
                  setActiveGallery({
                    categoryId: category.id,
                    photoIndex: 0,
                  })
                }
                className="group overflow-hidden border border-white/15 bg-white/[0.035] text-left transition-colors duration-300 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
              >
                <span className="relative block aspect-[4/3] overflow-hidden bg-black/20">
                  <Image
                    src={coverPhoto.src}
                    alt={tCaptions(coverPhoto.captionKey)}
                    fill
                    sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/10 text-[22px] font-light text-white backdrop-blur-sm transition-colors duration-300 group-hover:bg-white group-hover:text-brand-dark motion-reduce:transition-none"
                  >
                    +
                  </span>
                </span>

                <span className="flex min-h-[82px] items-center justify-between gap-4 px-5 py-4">
                  <span className="font-serif text-[24px] leading-none tracking-[-0.02em]">
                    {categoryLabel}
                  </span>
                  <span className="shrink-0 text-[10px] uppercase tracking-[0.12em] text-white/45">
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
