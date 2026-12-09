import { getTranslations } from "next-intl/server";

import {
  FiMaximize,
  FiUsers,
  FiHome,
  FiArrowUpRight,
} from "react-icons/fi";

import { Link } from "@/i18n/navigation";

import {
  villaLocations,
  type VillaLocationContent,
} from "@/data/villaLocations";

import VillaLocationMap from "./VillaLocationMap";
import VillaLocationCard from "./VillaLocationCard";

type Props = {
  bookingUrl?: string;
};

export default async function VillaLocationSection({
  bookingUrl,
}: Props) {
  const t = await getTranslations(
    "VillaLocationSection"
  );

  const locations: VillaLocationContent[] =
    villaLocations.map((location) => ({
      ...location,
      title: t(`locations.${location.key}.title`),
      description: t(
        `locations.${location.key}.description`
      ),
      highlight: t(
        `locations.${location.key}.highlight`
      ),
    }));

  const specs = [
    {
      key: "livingArea",
      value: "145 m²",
      icon: FiMaximize,
    },
    {
      key: "capacity",
      value: t("specs.capacityValue"),
      icon: FiUsers,
    },
    {
      key: "bedrooms",
      value: t("specs.bedroomsValue"),
      icon: FiHome,
    },
  ] as const;

  const ctaClassName = `
    group inline-flex min-h-[48px]
    items-center justify-center gap-4
    bg-brand-dark px-7 py-4
    text-center text-xs font-medium
    text-white transition-colors
    duration-300 hover:bg-brand-charcoal
  `;

  return (
    <section
      id="villa-konumlari"
      aria-labelledby="villa-locations-heading"
      className="
        scroll-mt-28 bg-[#f6f4ef]
        px-4 sm:px-6 py-12
        md:py-24
        lg:px-[7%] lg:py-28
      "
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Section introduction */}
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
              text-text-label
            "
          >
            {t("eyebrow")}
          </p>

          <h2
            id="villa-locations-heading"
            className="
              mt-4 text-[38px] font-normal
              leading-[1.05] text-brand-dark
              sm:text-5xl lg:text-[64px]
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {t("title")}

            <span className="block italic">
              {t("subtitle")}
            </span>
          </h2>

          <p
            className="
              mx-auto mt-6 max-w-2xl
              text-sm font-light leading-[1.9]
              text-text-body md:text-[15px]
            "
          >
            {t("description")}
          </p>
        </div>

        {/* Interactive location map */}
        <VillaLocationMap
          locations={locations}
          imageAlt={t("imageAlt")}
          mapLabel={t("mapLabel")}
          mapHint={t("mapHint")}
          viewDetails={t("viewDetails")}
        />

        {/* Static location cards */}
        <div
          className="
            mt-8 grid grid-cols-1 gap-4
            md:grid-cols-3 md:gap-5
            lg:mt-12 lg:gap-7
          "
        >
          {locations.map((location) => (
            <VillaLocationCard
              key={location.key}
              location={location}
            />
          ))}
        </div>

        {/* Shared villa specifications */}
        <div
          className="
            mt-12 border-y border-brand-dark/10
            py-10 text-center
            md:mt-16 md:py-14
          "
        >
          <h3
            className="
              text-3xl font-normal
              text-brand-dark md:text-4xl
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {t("sharedTitle")}
          </h3>

          <p
            className="
              mx-auto mt-4 max-w-2xl
              text-sm font-light
              leading-[1.9] text-text-body
            "
          >
            {t("sharedDescription")}
          </p>

          <div
            className="
              mx-auto mt-8 grid max-w-3xl
              grid-cols-3 divide-x
              divide-brand-dark/10
            "
          >
            {specs.map((spec) => (
              <div
                key={spec.key}
                className="
                  flex min-w-0 flex-col items-center
                  gap-3 px-2 md:px-6
                "
              >
                <spec.icon
                  aria-hidden="true"
                  className="
                    size-5 text-[#998568]
                    md:size-6
                  "
                />

                <span
                  className="
                    text-2xl font-normal
                    text-brand-dark md:text-4xl
                  "
                  style={{
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  {spec.value}
                </span>

                <span
                  className="
                    text-center text-[10px]
                    font-light leading-relaxed
                    text-text-label md:text-xs
                  "
                >
                  {t(`specs.${spec.key}`)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Reservation CTA */}
        <div
          className="
            mt-10 flex flex-col items-center
            gap-4 text-center md:mt-12
          "
        >
          <p
            className="
              max-w-xl text-xs font-light
              leading-relaxed text-text-label
            "
          >
            {t("availabilityNote")}
          </p>

          {bookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaClassName}
            >
              {t("booking")}

              <FiArrowUpRight
                aria-hidden="true"
                className="size-4"
              />
            </a>
          ) : (
            <Link
              href="/contact"
              className={ctaClassName}
            >
              {t("contact")}

              <FiArrowUpRight
                aria-hidden="true"
                className="size-4"
              />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}