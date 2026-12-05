import { Link } from "@/i18n/navigation";

import type { RentalLandingContent } from "@/data/villaCommercialContent";
import { getReservationUrl } from "@/lib/reservation";

type Props = {
  content: RentalLandingContent;
  locale: string;
};

export default function RentalGuideSections({
  content,
  locale,
}: Props) {
  return (
    <section
      aria-label={content.title}
      className="bg-white px-5 py-20 text-brand-dark md:px-[7.5%] md:py-28"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-6 lg:grid-cols-3">
          {content.sections.map((section, index) => (
            <article
              key={section.title}
              className="rounded-[22px] border border-black/15 bg-brand-paper p-6 md:p-8"
            >
              <p className="text-[11px] font-semibold tracking-[0.14em] text-text-label">
                0{index + 1}
              </p>
              <h2 className="mt-5 font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.03em]">
                {section.title}
              </h2>
              <div className="mt-6 space-y-4 text-[14px] leading-[1.85] text-text-body">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[22px] bg-brand-dark p-7 text-white md:flex-row md:items-center md:p-10">
          <div>
            <p className="font-serif text-[30px] leading-tight md:text-[38px]">
              {content.availabilityCta}
            </p>
            {content.availabilityNote && (
              <p className="mt-2 text-[12px] text-white/70">
                {content.availabilityNote}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={getReservationUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center rounded-full border border-white bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-brand-dark"
            >
              {content.availabilityCta}<span aria-hidden="true" className="ml-3">↗</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-full border border-white px-6 text-[11px] font-semibold uppercase tracking-[0.1em] text-white"
            >
              {content.contactCta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
