import Image from "next/image";

import { hasLocale } from "next-intl";
import {
  getLocale,
  getTranslations,
} from "next-intl/server";

import { bookingChannels } from "@/data/bookingChannels";
import { routing } from "@/i18n/routing";

const logoScales: Record<string, string> = {
  booking: "scale-[2.05]",
  expedia: "scale-[1.85]",
  emergingTravel: "scale-105",
  airbnb: "scale-75",
  holidayGateTravel: "scale-105",
  jollytur: "scale-85",
  namilaTour: "scale-90",
  ratebeds: "scale-85",
  tatilbudur: "scale-105",
  tatilox: "scale-120",
};

export default async function ReviewCTA2() {
  const t = await getTranslations("ReviewCTA");
  const requestedLocale = await getLocale();
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;
  const channels = bookingChannels.filter(
    (channel) => channel.enabled
  );

  if (channels.length === 0) return null;

  return (
    <section
      aria-labelledby="review-cta2-title"
      className="
        border-t border-black/10 bg-white
        px-5 py-16 text-brand-dark
        md:px-[7.5%] md:py-20 xl:py-24
      "
    >
      <div
        className="
          mx-auto grid w-full max-w-[1540px]
          gap-12 xl:grid-cols-[0.72fr_1.28fr]
          xl:items-center xl:gap-20
        "
      >
        <div className="max-w-[620px]">
          <p
            className="
              text-[10px] font-medium uppercase
              tracking-[0.25em] text-text-label
            "
          >
            {t("eyebrow")}
          </p>

          <div
            aria-hidden="true"
            className="my-6 h-px w-10 bg-black/25"
          />

          <h2
            id="review-cta2-title"
            className="
              font-serif text-[clamp(40px,5vw,68px)]
              font-normal leading-[1.02]
              tracking-[-0.03em]
            "
          >
            {t("title")}
            <span className="block italic text-brand-dark/55">
              {t("subtitle")}
            </span>
          </h2>

          <p
            className="
              mt-6 max-w-[520px] text-[13px]
              font-light leading-[1.9] text-text-body
              md:text-[14px]
            "
          >
            {t("description")}
          </p>
        </div>

        <ul
          aria-label={t("sliderLabel")}
          className="
            grid grid-cols-2 gap-x-7 gap-y-12
            md:grid-cols-3 md:gap-x-10
            xl:grid-cols-5 xl:gap-x-8
          "
        >
          {channels.map((channel, index) => {
            const href =
              channel.localizedReviewUrls?.[locale] ??
              channel.reviewHref ??
              "";
            const content = (
              <>
                <span
                  aria-hidden="true"
                  className="
                    absolute left-0 top-0 text-[8px]
                    tracking-[0.18em] text-brand-dark/35
                  "
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative h-[64px] w-full">
                  <div
                    className="
                      absolute inset-0 transition-transform
                      duration-300 ease-out
                      group-hover:scale-[1.06]
                      group-focus-visible:scale-[1.06]
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >
                    <Image
                      src={channel.logo}
                      alt={channel.name}
                      fill
                      unoptimized
                      draggable={false}
                      sizes="(min-width: 1280px) 160px, (min-width: 768px) 200px, 150px"
                      className={`
                        select-none object-contain
                        ${logoScales[channel.id] ?? "scale-100"}
                      `}
                    />
                  </div>
                </div>

                {href ? (
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="
                      absolute bottom-0 right-0
                      text-brand-dark/40 transition-transform
                      duration-300 group-hover:-translate-y-0.5
                      group-hover:translate-x-0.5
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >
                    <path d="M6 18 18 6M7 6h11v11" />
                  </svg>
                ) : null}
              </>
            );

            const cardClassName = `
              group relative flex min-h-[112px]
              items-center justify-center px-2 py-5
              text-brand-dark focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-brand-dark
            `;

            return (
              <li
                key={channel.id}
                className="min-w-0 overflow-hidden"
              >
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("platformLabel", {
                      platform: channel.name,
                    })}
                    className={cardClassName}
                  >
                    {content}
                  </a>
                ) : (
                  <div className={cardClassName}>
                    {content}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
