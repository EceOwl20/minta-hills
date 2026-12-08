import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Link } from "@/i18n/navigation";
import { formatBlogDate } from "@/lib/formatDate";

import type { BlogPostSummary } from "@/lib/blog";

type Props = {
  post: BlogPostSummary;
  description?: ReactNode;
};

export default async function ArticleHeader({
  post,
  description,
}: Props) {
  const [t, blogT] = await Promise.all([
    getTranslations("BlogDetailPage"),
    getTranslations("BlogPage"),
  ]);

  return (
    <header
      className="
        mx-auto
        w-[calc(100%_-_40px)]
        max-w-[1000px]
        pt-28 pb-10
        text-center
        md:pt-32 md:pb-12
        xl:pt-36 xl:pb-16
      "
    >
      <nav aria-label={t("backToBlog")}>
        <ol className="flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#65635d]">
          <li>
            <Link
              href="/"
              className="transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
            >
              {blogT("breadcrumbs.home")}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href="/blog"
              className="transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
            >
              {blogT("breadcrumbs.blog")}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li
            aria-current="page"
            className="max-w-[360px] truncate text-brand-dark"
          >
            {post.title}
          </li>
        </ol>
      </nav>

      {/* Publication date */}
      <time
        dateTime={post.publishedAt}
        className="
          mt-8 block
          font-sans text-[10px]
          font-medium
          tracking-[0.14em]
          text-text-label
          md:mt-11 text-[#65635d]
        "
      >
        {formatBlogDate(post.publishedAt)}
      </time>

      {/* Article title */}
      <h1
        className="
          mt-3
          font-sans font-light
          text-[clamp(34px,4vw,76px)]
          leading-[1.02]
          tracking-[-0.045em]
          text-brand-dark
          wrap-break-word
        "
      >
        {post.title}
      </h1>

      {/* Article excerpt */}
      <p
        className="
          mx-auto mt-4
          max-w-[1020px]
          font-sans font-light
          text-[clamp(17px,1.2vw,23px)]
          leading-[1.6]
          text-text-body
          md:mt-7 text-[#65635d]
        "
      >
        {description ?? post.excerpt}
      </p>
    </header>
  );
}
