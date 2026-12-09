import {
  FiHome,
  FiSun,
  FiWind,
} from "react-icons/fi";

import type {
  VillaLocationKey,
  VillaLocationContent,
} from "@/data/villaLocations";

const locationIcons = {
  corner: FiHome,
  pool: FiSun,
  garden: FiWind,
} satisfies Record<VillaLocationKey, typeof FiHome>;

type Props = {
  location: VillaLocationContent;
};

export default function VillaLocationCard({
  location,
}: Props) {
  const Icon = locationIcons[location.key];

  return (
    <article
      id={location.id}
      className="
        group relative flex h-full
        scroll-mt-32 flex-col overflow-hidden
        border border-brand-dark/10
        bg-white p-7
        transition-colors duration-300
        hover:border-[#a38c69]/60
        md:p-9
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

      {/* Location icon */}
      <div
        className="
          relative flex size-12
          items-center justify-center
          rounded-full border
          border-brand-dark/15
          text-[#998568]
          transition-colors duration-300
          group-hover:border-brand-dark
          group-hover:bg-brand-dark
          group-hover:text-white
        "
      >
        <Icon
          aria-hidden="true"
          className="size-5"
        />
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

      <div
        aria-hidden="true"
        className="
          mt-auto pt-7
        "
      >
        <div
          className="
            h-px w-12 bg-[#a38c69]/60
            transition-all duration-500
            group-hover:w-20
            motion-reduce:transition-none
          "
        />
      </div>
    </article>
  );
}