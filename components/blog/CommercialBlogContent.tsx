import ReservationWidget from "@/components/home/ReservationWidget";
import FaqSection from "@/components/villas/FaqSection";
import CommercialActionLink from "@/components/blog/CommercialActionLink";
import CommercialVillaGallery from "@/components/blog/CommercialVillaGallery";
import { commercialBlogRental } from "@/data/commercialBlogRental";
import {
  commercialBlogVilla,
  type CommercialBlogBlock,
} from "@/data/commercialBlogVilla";
import type { BlogLocale, BlogPostId } from "@/data/blog";
import { Link } from "@/i18n/navigation";
import { getLocalizedBlogSlug } from "@/lib/blog";

type Props = {
  postId: Extract<
    BlogPostId,
    "villaRentalBooking" | "mintaHillsVillas"
  >;
  locale: BlogLocale;
};

const articleClassName =
  "mx-auto w-[calc(100%_-_40px)] max-w-[920px] py-16 md:py-24";

const paragraphClassName =
  "mt-5 text-[16px] leading-[1.9] text-text-body md:text-[18px]";

const linkClassName =
  "inline-flex border-b border-brand-dark pb-1 text-[13px] font-semibold tracking-[0.04em] text-brand-dark transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

function RentalArticle({ locale }: { locale: BlogLocale }) {
  const content = commercialBlogRental[locale];
  const villaPostSlug = getLocalizedBlogSlug(
    "mintaHillsVillas",
    locale
  );

  return (
    <>
      <div className={articleClassName}>
        <div className="space-y-14 md:space-y-20">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.1] tracking-[-0.03em]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className={paragraphClassName}>
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <nav
          aria-label={content.title}
          className="mt-16 flex flex-wrap gap-x-8 gap-y-5 border-y border-black/15 py-8"
        >
          {villaPostSlug && (
            <Link
              href={{
                pathname: "/blog/[slug]",
                params: { slug: villaPostSlug },
              }}
              className={linkClassName}
            >
              {content.villasLink}
            </Link>
          )}
          <Link href="/contact" className={linkClassName}>
            {content.contactLink}
          </Link>
        </nav>
      </div>

      <FaqSection
        title={content.faqTitle}
        items={content.faqs}
        id="rental-blog-faq-heading"
      />
    </>
  );
}

function InlineContent({ block }: { block: CommercialBlogBlock }) {
  if (!block.segments) {
    return block.text;
  }

  return block.segments.map((segment, index) => {
    if (!segment.href) {
      return <span key={index}>{segment.text}</span>;
    }

    const isExternal = segment.href.startsWith("http");

    return (
      <a
        key={`${segment.href}-${index}`}
        href={segment.href}
        {...(isExternal
          ? {
              target: "_blank",
              rel: "noopener noreferrer",
            }
          : {})}
        className="border-b border-current text-brand-dark transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none"
      >
        {segment.text}
      </a>
    );
  });
}

function ArticleBlock({
  block,
  index,
}: {
  block: CommercialBlogBlock;
  index: number;
}) {
  if (block.type === "h2") {
    return (
      <h2
        id={`section-${index}`}
        className="mt-16 scroll-mt-28 font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.1] tracking-[-0.03em] first:mt-0 md:mt-24"
      >
        <InlineContent block={block} />
      </h2>
    );
  }

  if (block.type === "h3") {
    return (
      <h3 className="mt-10 font-serif text-[clamp(23px,2.2vw,32px)] font-normal leading-[1.25] tracking-[-0.02em]">
        <InlineContent block={block} />
      </h3>
    );
  }

  if (block.type === "link" && block.href) {
    const isExternal = block.href.startsWith("http");

    return (
      <p className="mt-7">
        <a
          href={block.href}
          {...(isExternal
            ? {
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {})}
          className={linkClassName}
        >
          {block.text}
          <span aria-hidden="true" className="ml-2">
            ↗
          </span>
        </a>
      </p>
    );
  }

  return (
    <p className={paragraphClassName}>
      <InlineContent block={block} />
    </p>
  );
}

function VillaArticle({ locale }: { locale: BlogLocale }) {
  const content = commercialBlogVilla[locale];
  const eventName =
    locale === "de"
      ? "availability_contact_click"
      : "booking_click";

  return (
    <>
      <div className={articleClassName}>
        {content.blocks.map((block, index) => (
          <ArticleBlock
            key={`${block.type}-${index}`}
            block={block}
            index={index}
          />
        ))}
      </div>

      <FaqSection
        title={content.faqTitle}
        items={content.faqs}
        id="villa-blog-faq-heading"
      />

      <section className="bg-brand-dark px-5 py-16 text-center text-white md:py-24">
        <h2 className="mx-auto max-w-[820px] font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.15] tracking-[-0.025em]">
          {content.closingTitle}
        </h2>
        {content.closingParagraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="mx-auto mt-5 max-w-[760px] text-[15px] leading-7 text-white/75 md:text-[17px]"
          >
            {paragraph}
          </p>
        ))}
        <CommercialActionLink
          href={content.closingAction.href}
          eventName={eventName}
          locale={locale}
          className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/70 px-8 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-white hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
        >
          {content.closingAction.text}
        </CommercialActionLink>
      </section>
    </>
  );
}

export function isCommercialBlogPostId(
  postId: BlogPostId
): postId is Props["postId"] {
  return (
    postId === "villaRentalBooking" ||
    postId === "mintaHillsVillas"
  );
}

export default function CommercialBlogContent({
  postId,
  locale,
}: Props) {
  const villaContent = commercialBlogVilla[locale];

  return (
    <>
      <ReservationWidget
        landingGroup={postId === "mintaHillsVillas" ? 26 : undefined}
        contactHref={
          postId === "mintaHillsVillas" && locale === "de"
            ? villaContent.primaryAction.href
            : undefined
        }
      />
      <CommercialVillaGallery locale={locale} />

      {postId === "villaRentalBooking" ? (
        <RentalArticle locale={locale} />
      ) : (
        <VillaArticle locale={locale} />
      )}
    </>
  );
}
