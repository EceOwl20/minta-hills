"use client";

import Image from "next/image";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

import { Link } from "@/i18n/navigation";

import {
  villaLocationMap,
  villaLocationHotspots,
  type VillaLocationKey,
  type VillaLocationContent,
} from "@/data/villaLocations";

type Props = {
  locations: VillaLocationContent[];
  imageAlt: string;
  mapLabel: string;
  mapHint: string;
  viewDetails: string;
};

const locationColors: Record<VillaLocationKey, string> = {
  corner: "bg-[#39834c]",
  standard: "bg-[#345cba]",
  promo: "bg-[#b63c3c]",
};

export default function VillaLocationMap({
  locations,
  imageAlt,
  mapLabel,
  mapHint,
  viewDetails,
}: Props) {
  const [activeLocation, setActiveLocation] =
    useState<VillaLocationKey>("corner");

  const selectedLocation = locations.find(
    (location) => location.key === activeLocation,
  );

  return (
    <div className="mx-auto w-full max-w-[1300px]">
      {/* Interactive drone image */}
      <div
        role="region"
        aria-label={mapLabel}
        tabIndex={0}
        className="
          overflow-x-auto
          overscroll-x-contain
          focus-visible:outline-2
          focus-visible:outline-[#998568] 
        "
      >
        <div
          className="
  relative isolate min-w-[560px]
  overflow-hidden bg-brand-charcoal
  md:min-w-0
"
        >
          <Image
  src={villaLocationMap.image}
  alt={imageAlt}
  width={villaLocationMap.width}
  height={villaLocationMap.height}
  sizes="
    (max-width: 607px) 560px,
    (max-width: 1023px) calc(100vw - 48px),
    (max-width: 1511px) 86vw,
    1300px
  "
  className="block h-auto w-full"
/>

{/* Subtle image overlay */}
<div
  aria-hidden="true"
  className="
    pointer-events-none absolute
    inset-0 bg-black/[0.06]
  "
/>

{/* Smooth edge transitions */}

{/* Top gradient */}
<div
  aria-hidden="true"
  className="
    pointer-events-none absolute
    inset-x-0 top-0 z-[5]
    h-[clamp(25px,5vw,70px)]
    bg-linear-to-b
    from-[#f6f4ef]
    to-transparent
  "
/>

{/* Bottom gradient */}
<div
  aria-hidden="true"
  className="
    pointer-events-none absolute
    inset-x-0 bottom-0 z-[5]
    h-[clamp(45px,8vw,110px)]
    bg-linear-to-b
    from-transparent
    via-[#f6f4ef]/40
    to-[#f6f4ef]
  "
/>

{/* Left gradient */}
<div
  aria-hidden="true"
  className="
    pointer-events-none absolute
    inset-y-0 left-0 z-[5]
    w-[clamp(20px,5vw,75px)]
    bg-linear-to-r
    from-[#f6f4ef]
    to-transparent
  "
/>

{/* Right gradient */}
<div
  aria-hidden="true"
  className="
    pointer-events-none absolute
    inset-y-0 right-0 z-[5]
    w-[clamp(20px,5vw,75px)]
    bg-linear-to-l
    from-[#f6f4ef]
    to-transparent
  "
/>
          {/* Villa hotspots */}
          {villaLocationHotspots.map((hotspot) => {
            const location = locations.find(
              (item) => item.key === hotspot.location,
            );

            if (!location) return null;

            const isActive = activeLocation === hotspot.location;

            return (
              <button
                key={hotspot.id}
                type="button"
                aria-label={location.title}
                aria-pressed={isActive}
                title={location.title}
                onClick={() => setActiveLocation(hotspot.location)}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                }}
                className={`
                  absolute flex size-8
                  -translate-x-1/2
                  -translate-y-1/2
                  items-center justify-center
                  rounded-full border-2 border-white
                  text-[10px] font-medium text-white
                  shadow-[0_4px_20px_rgba(0,0,0,0.3)]
                  transition-all duration-300
                  hover:z-30 hover:scale-110
                  focus-visible:z-30
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-white
                  motion-reduce:transition-none
                  md:size-9 md:text-[11px]

                  ${locationColors[hotspot.location]}

                  ${
                    isActive
                      ? "z-20 ring-[3px] ring-white/40"
                      : "z-10 opacity-90 hover:opacity-100"
                  }
                `}
              >
                {location.number}
              </button>
            );
          })}
        </div>
      </div>

      {/* Map hint */}
      <p
        className="
          mt-3 text-center text-[11px]
          font-light leading-relaxed
          text-text-label md:text-xs
        "
      >
        {mapHint}
      </p>

      {/* Villa category selector */}
      <div
        role="group"
        aria-label={mapLabel}
         className="
    mx-auto mt-6 grid
    w-full max-w-[1300px]
    grid-cols-3 items-stretch
    divide-x divide-brand-dark/10
    border border-brand-dark/10
    md:mt-8
  "
      >
        {locations.map((location) => {
          const isActive = activeLocation === location.key;

          return (
            <button
              key={location.key}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveLocation(location.key)}
              className={`
                flex min-h-[100px] min-w-0
                flex-col items-center
                justify-center gap-3
                px-2 py-4 text-center
                transition-colors duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-[-2px]
                focus-visible:outline-[#a38c69]
                md:min-h-[115px] md:px-5

                ${
                  isActive
                    ? "bg-brand-dark text-white"
                    : `
                      bg-white text-brand-dark
                      hover:bg-brand-mist
                    `
                }
              `}
            >
              {/* Category color */}
              <span
                className={`
                  flex size-7 items-center
                  justify-center rounded-full
                  text-[10px] font-medium text-white
                  ${locationColors[location.key]}
                `}
              >
                {location.number}
              </span>

              <span
                className="
                  break-words text-[11px]
                  font-medium leading-relaxed
                  md:text-sm
                "
              >
                {location.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected villa category */}
      {selectedLocation && (
        <div
          className="
            flex flex-col gap-5
            border-x border-b
            border-brand-dark/10
            bg-white px-6 py-7
            md:flex-row items-center
            md:justify-between
            md:px-10 md:py-9 text-center justify-center md:text-start 
          "
        >
          <div aria-live="polite" className="min-w-0 max-w-[1000px]">
            <p
              className="
                text-[10px] font-medium
                uppercase tracking-[0.18em]
                text-[#998568]
              "
            >
              {selectedLocation.highlight}
            </p>

            <h3
              className="
                mt-2 text-3xl font-normal
                text-brand-dark md:text-4xl
              "
              style={{
                fontFamily: "var(--font-cormorant)",
              }}
            >
              {selectedLocation.title}
            </h3>

            <p
              className="
                mt-3 text-sm font-light
                leading-[1.9] text-text-body
              "
            >
              {selectedLocation.description}
            </p>
          </div>

          {/* Villa detail page */}
          <Link
            href={{
              pathname: "/villas/[slug]",
              params: {
                slug: selectedLocation.slug,
              },
            }}
            aria-label={`${viewDetails}: ${selectedLocation.title}`}
            className="
              group inline-flex shrink-0
              items-center gap-3
              border-b border-brand-dark/30
              pb-2 text-xs font-medium
              text-brand-dark
              transition-colors
              hover:text-[#998568]
              md:
              self-center
            "
          >
            {viewDetails}

            <FiArrowUpRight
              aria-hidden="true"
              className="
                size-4 transition-transform
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transform-none
              "
            />
          </Link>
        </div>
      )}
    </div>
  );
}
