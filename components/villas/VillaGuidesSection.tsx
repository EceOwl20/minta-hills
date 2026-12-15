import Image from "next/image";
import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

import type { BlogPostSummary } from "@/lib/blog";

type Props = {
  posts: readonly BlogPostSummary[];
};

export default async function VillaGuidesSection({ posts }: Props) {
  const [t, tBlog] = await Promise.all([
    getTranslations("VillasPage.guides"),
    getTranslations("BlogPage"),
  ]);

const useFourColumns =
  posts.length === 4 ||
  (posts.length >= 7 &&
    (posts.length % 4 === 0 || posts.length % 3 !== 0));

const gridColumns = useFourColumns
  ? "xl:grid-cols-8"
  : "xl:grid-cols-6";

const desktopColumns = useFourColumns ? 4 : 3;
const remainingPosts = posts.length % desktopColumns;

  return (
    <section
      aria-labelledby="villa-guides-heading"
      className="bg-brand-mist px-5 py-20 md:px-[7%] md:py-24 xl:py-[120px]"
    >
      <div className="mx-auto max-w-[1500px] items-center text-center justify-center md:items-start md:text-start md:justify-start">
        <div className="max-w-[820px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-label">
            {t("eyebrow")}
          </p>

          <h2
            id="villa-guides-heading"
            className="mt-5 font-serif text-[clamp(34px,4vw,64px)] font-normal leading-[1.04] tracking-[-0.035em] text-brand-dark"
          >
            {t("title")}
          </h2>

          <p className="mt-6 max-w-[720px] text-[16px] leading-[1.75] text-text-body md:text-[17px]">
            {t("description")}
          </p>
        </div>

       <div
  className={`mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:mt-16 ${gridColumns}`}
>
  {posts.map((post, index) => (
    <article
      key={post.id}
      className={`min-w-0 bg-white xl:col-span-2 ${
        index === posts.length - remainingPosts
          ? useFourColumns
            ? remainingPosts === 1
              ? "xl:col-start-4"
              : remainingPosts === 2
                ? "xl:col-start-3"
                : remainingPosts === 3
                  ? "xl:col-start-2"
                  : ""
            : remainingPosts === 1
              ? "xl:col-start-3"
              : remainingPosts === 2
                ? "xl:col-start-2"
                : ""
          : ""
      }`}
    >
              <Link
                href={{
                  pathname: "/blog/[slug]",
                  params: { slug: post.slug },
                }}
                className="group grid h-full grid-cols-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
              >
                <div className="relative min-h-[250px] overflow-hidden bg-brand-charcoal sm:min-h-[320px] xl:min-h-[280px]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                  sizes={`(max-width: 767px) calc(100vw - 40px), (max-width: 1279px) 43vw, ${
  useFourColumns ? "21vw" : "28vw"
}`}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

<div
  className={`flex flex-col justify-center p-7 md:p-8 ${
    useFourColumns ? "xl:p-6" : "xl:p-10"
  }`}
>
                  <h3 className="font-sans text-[clamp(20px,2vw,24px)] font-normal leading-[1.15] tracking-[0.02em] text-brand-dark">
                    {post.title}
                  </h3>

                  <p className="mt-4 text-[15px] leading-[1.5] text-text-body">
                    {post.excerpt}
                  </p>

                  <span className="mt-8 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-dark">
                    {tBlog("readArticle")}
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    >
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
