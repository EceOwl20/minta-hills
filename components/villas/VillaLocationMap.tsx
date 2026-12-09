"use client";

import Image from "next/image";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";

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
    (location) => location.key === activeLocation
  );

  return (
    <div className="w-full">
      {/* Interactive drone image */}
      <div
        role="group"
        aria-label={mapLabel}
        className="
          relative isolate overflow-hidden
          bg-brand-charcoal
        "
      >
        <Image
          src={villaLocationMap.image}
          alt={imageAlt}
          width={villaLocationMap.width}
          height={villaLocationMap.height}
          sizes="(max-width: 768px) 100vw, 86vw"
          className="block h-auto w-full"
        />

        {/* Subtle image overlay */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute inset-0
            bg-black/[0.06]
          "
        />

        {/* Villa hotspots */}
        {villaLocationHotspots.map((hotspot) => {
          const location = locations.find(
            (item) => item.key === hotspot.location
          );

          if (!location) return null;

          const isActive =
            activeLocation === hotspot.location;

          return (
            <button
              key={hotspot.id}
              type="button"
              aria-label={location.title}
              aria-pressed={isActive}
              title={location.title}
              onClick={() =>
                setActiveLocation(hotspot.location)
              }
              style={{
                left: `${hotspot.x}%`,
                top: `${hotspot.y}%`,
              }}
              className={`
                absolute z-10
                flex size-11
                -translate-x-1/2
                -translate-y-1/2
                items-center justify-center
                rounded-full border-2
                text-[11px] font-medium
                shadow-[0_4px_20px_rgba(0,0,0,0.25)]
                transition-all duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-white
                motion-reduce:transition-none
                md:size-13 md:text-[13px]
                ${
                  isActive
                    ? `
                      border-white bg-brand-dark
                      text-white ring-8 ring-white/25
                    `
                    : `
                      border-white/90 bg-white/95
                      text-brand-dark hover:scale-110
                      hover:bg-brand-dark hover:text-white
                      motion-reduce:hover:scale-100
                    `
                }
              `}
            >
              {location.number}
            </button>
          );
        })}
      </div>

      {/* Map information */}
      <p
        className="
          mt-3 text-center text-[11px]
          font-light leading-relaxed
          text-text-label
          md:text-xs
        "
      >
        {mapHint}
      </p>

      {/* Villa location selector */}
      <div
        className="
          mt-6 grid grid-cols-3
          divide-x divide-brand-dark/10
          border border-brand-dark/10
          md:mt-8
        "
      >
        {locations.map((location) => {
          const isActive =
            activeLocation === location.key;

          return (
            <button
              key={location.key}
              type="button"
              aria-pressed={isActive}
              onClick={() =>
                setActiveLocation(location.key)
              }
              className={`
                flex min-h-[85px] min-w-0
                flex-col items-center
                justify-center gap-2
                px-2 py-3 md:py-4 text-center
                transition-colors duration-300
                focus-visible:outline-2
                focus-visible:outline-offset-[-2px]
                focus-visible:outline-[#a38c69]
                md:min-h-[105px] md:px-5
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
              <span
                className="
                  text-[10px] font-light
                  tracking-[0.15em] opacity-60
                "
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

      {/* Selected location description */}
      {selectedLocation && (
        <div
          aria-live="polite"
          className="
            flex flex-col gap-5
            border-x border-b
            border-brand-dark/10
            bg-white px-6 py-7
            md:flex-row md:items-center
            md:justify-between md:px-10 md:py-9
          "
        >
          <div className="min-w-0 max-w-3xl">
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

          <a
            href={`#${selectedLocation.id}`}
            className="
              group inline-flex shrink-0
              items-center gap-3 self-start
              border-b border-brand-dark/30
              pb-2 text-xs font-medium
              text-brand-dark
              transition-colors hover:text-[#998568]
              md:self-center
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
          </a>
        </div>
      )}
    </div>
  );
}