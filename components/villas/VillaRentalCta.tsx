import { Link } from "@/i18n/navigation";

import type { RentalGuideCtaContent } from "@/data/villaCommercialContent";

type Props = {
  content: RentalGuideCtaContent;
};

export default function VillaRentalCta({ content }: Props) {
  return (
    <aside
      aria-labelledby="villa-rental-cta-heading"
      className="bg-brand-mist px-5 py-16 text-brand-dark md:px-[7.5%] md:py-20"
    >
      <div className="mx-auto grid max-w-[1120px] items-center gap-8 rounded-[24px] border border-black/15 bg-white px-6 py-10 md:grid-cols-[1fr_auto] md:px-10 md:py-12">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-label">
            {content.eyebrow}
          </p>
          <h2
            id="villa-rental-cta-heading"
            className="mt-4 max-w-[760px] font-serif text-[clamp(32px,3.5vw,50px)] font-normal leading-[1.04] tracking-[-0.035em]"
          >
            {content.title}
          </h2>
          <p className="mt-5 max-w-[760px] text-[14px] leading-[1.85] text-text-body md:text-[15px]">
            {content.description}
          </p>
        </div>

        <Link
          href="/villas/rent-and-book"
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-dark bg-brand-dark px-7 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-transparent hover:text-brand-dark motion-reduce:transition-none"
        >
          {content.linkLabel}
          <span aria-hidden="true" className="ml-4">→</span>
        </Link>
      </div>
    </aside>
  );
}
