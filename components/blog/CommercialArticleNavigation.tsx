import { getTranslations } from "next-intl/server";
import type { BlogLocale } from "@/data/blog";
import type { CommercialBlogBlock } from "@/data/commercialBlogVilla";

type Props = {
  locale: BlogLocale;
  summary: string;
  blocks: readonly CommercialBlogBlock[];
  sectionIds?: Record<number, string>;
};

type Section = {
  id: string;
  title: string;
};

type TableOfContentsProps = {
  sections: readonly Section[];
  title: string;
};

function SectionLinks({ sections }: { sections: readonly Section[] }) {
  return (
    <ol className="space-y-1">
      {sections.map((section, index) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="group/link flex min-h-9 items-start gap-3 rounded-md px-2 py-2 text-[12.5px] leading-[1.50] text-brand-dark/75 transition-colors hover:bg-[#f5f1e9] hover:text-[#927b57] focus-visible:outline-2 focus-visible:outline-[#927b57]"
          >
            <span
              aria-hidden="true"
              className="shrink-0 font-medium tabular-nums text-[#a28e70]"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="flex-1">{section.title}</span>

            <span
              aria-hidden="true"
              className="shrink-0 text-[#a28e70] transition-transform group-hover/link:translate-x-0.5 group-hover/link:translate-y-0.5"
            >
              ↘
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function DesktopTableOfContents({
  sections,
  title,
}: TableOfContentsProps) {
  return (
    <aside className="hidden lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:block lg:self-stretch">
      <nav
        aria-label={title}
        className="sticky top-[calc(var(--header-height)+24px)] max-h-[calc(100dvh-var(--header-height)-48px)] overflow-y-auto rounded-xl border border-[#e2d9c9] bg-white/55 p-4 xl:p-5"
      >
        <div className="mb-3 flex items-center gap-2.5 border-b border-[#e2d9c9] pb-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-5 w-5 shrink-0 text-[#927b57]"
          >
            <path d="M9 6h12M9 12h12M9 18h12" />
            <path d="M3 6h2M3 12h2M3 18h2" />
          </svg>

          <span className="text-sm font-semibold text-brand-dark">
            {title}
          </span>
        </div>

        <SectionLinks sections={sections} />
      </nav>
    </aside>
  );
}

export default async function CommercialArticleNavigation({
  locale,
  summary,
  blocks,
  sectionIds,
}: Props) {
  const t = await getTranslations({
    locale,
    namespace: "BlogPage.commercialNavigation",
  });

  const sections = blocks.flatMap((block, index) => {
    if (block.type !== "h2") {
      return [];
    }

    const title =
      block.text?.trim() ||
      block.segments
        ?.map((segment) => segment.text)
        .join("")
        .trim();

    if (!title) return [];

  return [
  {
    id: sectionIds?.[index] ?? `section-${index}`,
    title,
  },
];
  });

  if (!summary.trim() && sections.length === 0) {
    return null;
  }

  return (
    <>
      <div className="my-8 space-y-5 sm:my-10 lg:col-start-2 lg:row-start-1 lg:my-12">
        {/* Article summary */}
        {summary.trim() && (
          <aside
            aria-label={t("summaryTitle")}
            className="rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] px-5 py-5 sm:px-7 sm:py-6"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#927b57]">
              {t("summaryTitle")}
            </p>

            <p className="text-sm leading-relaxed text-brand-dark/85 sm:text-base sm:leading-8">
              {summary}
            </p>
          </aside>
        )}

        {/* Collapsible table of contents for mobile and portrait tablets */}
        {sections.length > 0 && (
          <nav aria-label={t("title")} className="lg:hidden">
          <details className="group rounded-xl border border-[#e2d9c9] bg-white/50">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#927b57] sm:px-7 [&::-webkit-details-marker]:hidden">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5 shrink-0 text-[#927b57]"
              >
                <path d="M9 6h12M9 12h12M9 18h12" />
                <path d="M3 6h2M3 12h2M3 18h2" />
              </svg>

              <span className="flex-1 text-base font-semibold text-brand-dark sm:text-lg">
                {t("title")}
              </span>

              <span className="text-xs text-brand-dark/60 sm:text-sm">
                {t("sectionCount", {
                  count: sections.length,
                })}
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="h-5 w-5 shrink-0 text-[#927b57] transition-transform duration-300 group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>

            <div className="mx-5 border-t border-[#e2d9c9] pb-5 pt-3 sm:mx-7 sm:pb-6">
              <SectionLinks sections={sections} />
            </div>
          </details>
          </nav>
        )}
      </div>

      {sections.length > 0 && (
        <DesktopTableOfContents
          sections={sections}
          title={t("title")}
        />
      )}
    </>
  );
}
