import { getTranslations } from "next-intl/server";

import {
  FiWind,
  FiThermometer,
  FiWifi,
  FiArrowUpRight,
} from "react-icons/fi";

import {
  LuCookingPot,
  LuWaves,
  LuTrees,
} from "react-icons/lu";

import type { IconType } from "react-icons";

import { Link } from "@/i18n/navigation";

import {
  sharedRoomAmenities,
  type RoomAmenity,
} from "@/data/rooms";

const amenityIcons: Record<RoomAmenity, IconType> = {
  kitchen: LuCookingPot,
  airConditioning: FiWind,
  underfloorHeating: FiThermometer,
  wifi: FiWifi,
  swimmingPool: LuWaves,
  garden: LuTrees,
};

export default async function RoomFeatures() {
  const t = await getTranslations(
    "RoomDetail.common"
  );

  return (
    <section
      aria-labelledby="room-features-heading"
      className="
        bg-[#f6f4ef] px-6 py-16
        md:py-24 lg:px-[7%]
      "
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div
          className="
            mx-auto mb-10 max-w-3xl
            text-center md:mb-14
          "
        >
          <p
            className="
              text-[10px] font-medium
              uppercase tracking-[0.2em]
              text-[#998568]
            "
          >
            {t("eyebrow")}
          </p>

          <h2
            id="room-features-heading"
            className="
              mt-4 text-[38px] font-normal
              leading-tight text-[#131313]
              md:text-[54px]
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {t("features")}
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-sm font-light
              leading-[1.9] text-[#626262]
            "
          >
            {t("sharedComfort")}
          </p>
        </div>

        {/* Shared amenities */}
        <ul
          className="
            grid grid-cols-2 gap-3
            md:grid-cols-3 md:gap-5
            lg:grid-cols-6
          "
        >
          {sharedRoomAmenities.map((amenity) => {
            const Icon = amenityIcons[amenity];

            return (
              <li
                key={amenity}
                className="
                  group flex min-h-[130px]
                  min-w-0 flex-col items-center
                  justify-center gap-4
                  border border-black/10
                  bg-white px-4 py-6
                  text-center
                  transition-colors duration-300
                  hover:border-[#998568]/60
                  md:min-h-[160px]
                "
              >
                <Icon
                  aria-hidden="true"
                  className="
                    size-7 text-[#998568]
                    transition-transform duration-300
                    group-hover:-translate-y-1
                    motion-reduce:transform-none
                    md:size-8
                  "
                />

                <span
                  className="
                    text-[11px] font-medium
                    leading-relaxed text-[#444444]
                    md:text-xs
                  "
                >
                  {t(`amenities.${amenity}`)}
                </span>
              </li>
            );
          })}
        </ul>

        {/* Main villas page */}
        <div
          className="
            mt-10 flex justify-center
            md:mt-14
          "
        >
          <Link
            href="/villas"
            className="
              group inline-flex items-center gap-3
              border-b border-[#998568]/50
              pb-2 text-center text-xs
              font-medium text-[#131313]
              transition-colors
              hover:text-[#998568]
            "
          >
            {t("allFeatures")}

            <FiArrowUpRight
              aria-hidden="true"
              className="
                size-4 shrink-0
                transition-transform
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
                motion-reduce:transform-none
              "
            />
          </Link>
        </div>
      </div>
    </section>
  );
}