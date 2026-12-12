import { FiArrowUpRight } from "react-icons/fi";

import { Link } from "@/i18n/navigation";

import type {
  VillaLocationKey,
  VillaLocationContent,
} from "@/data/villaLocations";

const locationColors: Record<VillaLocationKey, string> = {
  corner: "bg-[#39834c]",
  standard: "bg-[#345cba]",
  promo: "bg-[#b63c3c]",
};

type Props = {
  location: VillaLocationContent;
  viewDetails: string;
};

export default function VillaLocationCard({
  location,
  viewDetails,
}: Props) {
  return (
    <article
      id={location.id}
      className="
        group relative h-full
        scroll-mt-32 overflow-hidden
        border border-brand-dark/10
        bg-white
        transition-colors duration-300
        hover:border-[#a38c69]/60
      "
    >
      <Link
        href={{
          pathname: "/villas/[slug]",
          params: {
            slug: location.slug,
          },
        }}
        aria-label={`${viewDetails}: ${location.title}`}
        className="
          flex h-full flex-col
          p-7 md:p-9
          focus-visible:outline-2
          focus-visible:outline-offset-[-2px]
          focus-visible:outline-[#998568] items-center md:items-start
        "
      >
        {/* Decorative location number */}
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-2 -top-8
            select-none text-[140px]
            font-light leading-none
            text-brand-dark/[0.035]
            md:text-[165px]
          "
          style={{
            fontFamily: "var(--font-cormorant)",
          }}
        >
          {location.number}
        </span>

        {/* Category color */}
        <div
          className={`
            relative flex size-12
            items-center justify-center
            rounded-full text-sm
            font-medium text-white
            ${locationColors[location.key]}
          `}
        >
          {location.number}
        </div>

        {/* Location content */}
        <div className="relative mt-7">
          <p
            className="
              text-[10px] font-medium
              uppercase tracking-[0.16em]
              text-[#998568]
            "
          >
            {location.highlight}
          </p>

          <h3
            className="
              mt-3 text-[32px] font-normal
              leading-[1.1] text-brand-dark
              md:text-[36px]
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {location.title}
          </h3>

          <p
            className="
              mt-4 text-[13px] font-light
              leading-[1.9] text-text-body
            "
          >
            {location.description}
          </p>
        </div>

        {/* Detail page CTA */}
        <div className="relative mt-auto pt-7">
          <div
            className="
              flex items-center justify-between
              gap-4 border-t
              border-brand-dark/10 pt-5
              text-xs font-medium
              text-brand-dark
            "
          >
            <span>{viewDetails}</span>

            <FiArrowUpRight
              aria-hidden="true"
              className="
                size-5 shrink-0
                text-[#998568]
                transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
                motion-reduce:transform-none
              "
            />
          </div>
        </div>
      </Link>
    </article>
  );
}