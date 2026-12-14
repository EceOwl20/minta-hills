import Image from "next/image";

import { hasLocale } from "next-intl";
import {
  getLocale,
  getTranslations,
} from "next-intl/server";

import { bookingChannels } from "@/data/bookingChannels";
import { routing } from "@/i18n/routing";

import BookingChannelsSlider from "./BookingChannelsSlider";

const logoScales: Record<string, string> = {
  booking: "scale-[2.2]",
  expedia: "scale-[2.0]",
  emergingTravel: "scale-110",
  airbnb: "scale-75",
  holidayGateTravel: "scale-110",
  jollytur: "scale-85",
  namilaTour: "scale-90",
  ratebeds: "scale-85",
  tatilbudur: "scale-110",
  tatilox: "scale-125",
};

export default async function ReviewCTA() {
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
      aria-labelledby="review-cta-title"
      className="
        border-t border-black/10 bg-white
        py-16 text-brand-dark md:py-20 xl:py-24
      "
    >
      <div
        className="
          mx-auto w-[calc(100%-40px)]
          max-w-[1540px] md:w-[85%]
        "
      >
        <div className="mx-auto max-w-[720px] text-center">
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
            className="mx-auto my-5 h-px w-10 bg-black/25"
          />

          <h2
            id="review-cta-title"
            className="
              font-serif text-[clamp(38px,5vw,64px)]
              font-normal leading-[1.05]
              tracking-[-0.025em]
            "
          >
            {t("title")}
            <span className="block italic text-brand-dark/55">
              {t("subtitle")}
            </span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-[560px] text-[13px]
              font-light leading-[1.9] text-text-body
              md:text-[14px]
            "
          >
            {t("description")}
          </p>
        </div>

        <BookingChannelsSlider
          isDark={false}
          isCompact={false}
          labels={{
            slider: t("sliderLabel"),
            pause: t("pause"),
            play: t("play"),
          }}
        >
          {channels.map((channel) => {
            const href =
              channel.localizedReviewUrls?.[locale] ??
              channel.reviewHref ??
              "";

            const logo = (
              <div
                className="
                  relative h-[65px] w-full max-w-[150px]
                  md:h-[80px] md:max-w-[200px]
                "
              >
                <div
                  className="
                    absolute inset-0 transition-transform
                    duration-300 ease-out
                    group-hover:scale-[1.08]
                    group-focus-visible:scale-[1.08]
                    motion-reduce:scale-100
                    motion-reduce:transition-none
                  "
                >
                  <Image
                    src={channel.logo}
                    alt={channel.name}
                    fill
                    unoptimized
                    loading="eager"
                    fetchPriority="low"
                    draggable={false}
                    sizes="(min-width: 768px) 200px, 150px"
                    className={`
                      select-none object-contain
                      ${logoScales[channel.id] ?? "scale-100"}
                    `}
                  />
                </div>
              </div>
            );

            const cardClassName = `
              group flex min-h-[145px] flex-col
              items-center justify-center gap-0 px-5 py-8
              transition-colors duration-300
              hover:bg-white/70
              focus-visible:outline-2
              focus-visible:outline-offset-[-4px]
              focus-visible:outline-current
              md:min-h-[170px]
              motion-reduce:transition-none
            `;

            return (
              <li
                key={channel.id}
                className="
                  w-[170px] min-w-0 shrink-0
                  snap-start overflow-hidden bg-white
                  sm:w-[190px] md:w-[210px] xl:w-[230px]
                "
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
                    {logo}
                    <svg
                      width="19"
                      height="19"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="
                        opacity-40 transition-[transform,opacity]
                        duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        group-hover:opacity-100
                        motion-reduce:transform-none
                        motion-reduce:transition-none
                      "
                    >
                      <path d="M6 18 18 6M7 6h11v11" />
                    </svg>
                  </a>
                ) : (
                  <div className={cardClassName}>
                    {logo}
                    <span
                      aria-hidden="true"
                      className="size-[19px]"
                    />
                  </div>
                )}
              </li>
            );
          })}
        </BookingChannelsSlider>
      </div>
    </section>
  );
}
