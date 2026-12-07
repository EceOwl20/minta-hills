import ReservationWidget from "@/components/home/ReservationWidget";
import FaqSection from "@/components/villas/FaqSection";
import { getTranslations } from "next-intl/server";
import CommercialVillaGallery from "@/components/blog/CommercialVillaGallery";
import { commercialBlogRental } from "@/data/commercialBlogRental";
import { commercialBlogVilla } from "@/data/commercialBlogVilla";
import type { BlogLocale, BlogPostId } from "@/data/blog";
import { Link } from "@/i18n/navigation";
import { getLocalizedBlogSlug } from "@/lib/blog";
import { getReservationUrl } from "@/lib/reservation";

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

const villaSectionLinkLabels: Record<
  BlogLocale,
  Record<"gallery" | "map", string>
> = {
  tr: {
    gallery: "galerideki geniş dış çekimlere",
    map: "konum haritasında",
  },
  en: {
    gallery: "wide shots in the gallery",
    map: "property map",
  },
  de: {
    gallery: "Außenaufnahmen in der Fotogalerie",
    map: "Karte mit dem Standort der Anlage",
  },
  ru: {
    gallery: "общие планы территории в фотогалерее",
    map: "карте с расположением вилл",
  },
};

function VillaParagraph({
  paragraph,
  locale,
  link,
}: {
  paragraph: string;
  locale: BlogLocale;
  link?: "gallery" | "map";
}) {
  if (!link) {
    return <p className={paragraphClassName}>{paragraph}</p>;
  }

  const label = villaSectionLinkLabels[locale][link];

  if (!paragraph.includes(label)) {
    return <p className={paragraphClassName}>{paragraph}</p>;
  }

  const [before, after] = paragraph.split(label);

  return (
    <p className={paragraphClassName}>
      {before}
      <Link
        href={link === "gallery" ? "/gallery" : "/contact"}
        className="border-b border-current text-brand-dark transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none"
      >
        {label}
      </Link>
      {after}
    </p>
  );
}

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

function VillaArticle({
  locale,
  bookingLabel,
}: {
  locale: BlogLocale;
  bookingLabel: string;
}) {
  const content = commercialBlogVilla[locale];

  return (
    <>
      <div className={articleClassName}>
        <section>
          <h2 className="font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.1] tracking-[-0.03em]">
            {content.summaryTitle}
          </h2>
          <div className="mt-8 border-y border-black/20">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-black/20">
                  {content.summaryHeaders.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="px-2 py-4 text-[9px] font-semibold uppercase leading-5 tracking-[0.08em] text-text-label first:w-[36%] first:pl-0 last:pr-0 sm:px-4 sm:py-5 sm:text-[11px] sm:tracking-[0.12em]"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.summaryRows.map(([label, value]) => (
                  <tr key={label} className="border-b border-black/10 last:border-0">
                    <th
                      scope="row"
                      className="break-words px-2 py-4 pl-0 align-top text-[12px] font-semibold leading-6 sm:px-4 sm:py-5 sm:text-[15px] sm:leading-7"
                    >
                      {label}
                    </th>
                    <td className="break-words px-2 py-4 pr-0 align-top text-[12px] leading-6 text-text-body sm:px-4 sm:py-5 sm:text-[15px] sm:leading-7">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <div className={articleClassName}>
        <div className="space-y-14 md:space-y-20">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-serif text-[clamp(30px,3.3vw,48px)] font-normal leading-[1.1] tracking-[-0.03em]">
                {section.title}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <VillaParagraph
                  key={paragraph}
                  paragraph={paragraph}
                  locale={locale}
                  link={section.link}
                />
              ))}
            </section>
          ))}
        </div>
      </div>

      <FaqSection
        title={content.faqTitle}
        items={content.faqs}
        id="villa-blog-faq-heading"
      />

      <section className="bg-brand-dark px-5 py-16 text-center text-white md:py-24">
        <p className="mx-auto max-w-[760px] font-serif text-[clamp(28px,3vw,44px)] leading-[1.2] tracking-[-0.025em]">
          {content.availabilityCta}
        </p>
        <a
          href={getReservationUrl(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-12 items-center justify-center border border-white/70 px-8 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-white hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
        >
          {bookingLabel}
        </a>
        {content.calendarNote && (
          <p className="mx-auto mt-4 max-w-[620px] text-[12px] leading-6 text-white/70">
            {content.calendarNote}
          </p>
        )}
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

export default async function CommercialBlogContent({
  postId,
  locale,
}: Props) {
  const t = await getTranslations({
    locale,
    namespace: "ReservationWidget",
  });

  return (
    <>
      <ReservationWidget />
      <CommercialVillaGallery locale={locale} />

      {postId === "villaRentalBooking" ? (
        <RentalArticle locale={locale} />
      ) : (
        <VillaArticle
          locale={locale}
          bookingLabel={t("submit")}
        />
      )}
    </>
  );
}
