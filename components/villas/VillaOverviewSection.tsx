import type { VillaOverviewContent } from "@/data/villaCommercialContent";
import { Link } from "@/i18n/navigation";
import { getReservationUrl } from "@/lib/reservation";

type Props = {
  content: VillaOverviewContent;
  locale: string;
};

export default function VillaOverviewSection({
  content,
  locale,
}: Props) {
  return (
    <section
      aria-labelledby="villa-overview-heading"
      className="bg-white px-5 py-20 text-brand-dark md:px-[7.5%] md:py-28"
    >
      <div className="mx-auto grid max-w-[1260px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-label">
            Minta Hills · Kemer
          </p>
          <h2
            id="villa-overview-heading"
            className="mt-4 font-serif text-[clamp(36px,4.2vw,60px)] font-normal leading-[1.02] tracking-[-0.04em]"
          >
            {content.introTitle}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={getReservationUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-dark bg-brand-dark px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.11em] text-white transition-colors hover:bg-transparent hover:text-brand-dark motion-reduce:transition-none"
            >
              {content.availabilityCta}
              <span aria-hidden="true" className="ml-4">↗</span>
            </a>
            <Link
              href="/villas/rent-and-book"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-dark px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.11em] text-brand-dark transition-colors hover:bg-brand-dark hover:text-white motion-reduce:transition-none"
            >
              {content.rentalGuideCta}
              <span aria-hidden="true" className="ml-4">→</span>
            </Link>
          </div>
          {content.availabilityNote && (
            <p className="mt-3 text-[12px] leading-relaxed text-text-note">
              {content.availabilityNote}
            </p>
          )}
        </div>

        <div className="overflow-hidden rounded-[22px] border border-black/15 bg-brand-paper">
          <h3 className="px-5 pb-4 pt-6 font-serif text-[28px] font-normal md:px-7">
            {content.summaryTitle}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="bg-brand-dark text-white">
                  {content.summaryHeaders.map((header) => (
                    <th key={header} scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.1em] md:px-7">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {content.summaryRows.map(([label, value]) => (
                  <tr key={label} className="border-b border-black/10 last:border-b-0">
                    <th scope="row" className="w-[34%] px-5 py-4 text-[13px] font-semibold md:px-7">
                      {label}
                    </th>
                    <td className="px-5 py-4 text-[13px] leading-[1.7] text-text-body md:px-7">
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
