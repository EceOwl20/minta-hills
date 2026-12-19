import BookingLink from "@/components/common/BookingLink";
import Image from "next/image";

import { hasLocale } from "next-intl";
import {
  getLocale,
  getTranslations,
} from "next-intl/server";
import { routing } from "@/i18n/routing";
import { bookingChannels } from "@/data/bookingChannels";
import { getReservationUrl } from "@/lib/reservation";
import BookingChannelsSlider from "./BookingChannelsSlider";

type BookingChannelsProps = {
  variant?: "default" | "compact";
  theme?: "light" | "dark";
  showDirectBooking?: boolean;
};

const logoScales: Record<string, string> = {
  booking: "scale-[2.2]",
  expedia: "scale-[2.0]",
  google: "scale-[1.8]",
  tripadvisor: "scale-[1.0]",
  emergingTravel: "scale-110",
  airbnb: "scale-75",
  holidayGateTravel: "scale-110",
  jollytur: "scale-85",
  namilaTour: "scale-90",
  ratebeds: "scale-85",
  tatilbudur: "scale-110",
  tatilox: "scale-125",
};

export default async function BookingChannels({
  variant = "default",
  theme = "light",
  showDirectBooking = true,
}: BookingChannelsProps) {
  const t = await getTranslations("BookingChannels");

  const requestedLocale = await getLocale();

  const locale = hasLocale(
    routing.locales,
    requestedLocale
  )
    ? requestedLocale
    : routing.defaultLocale;

const channels = bookingChannels.filter(
  (channel) => channel.enabled
);

  const isCompact = variant === "compact";
  const isDark = theme === "dark";

  const reservationHref = getReservationUrl(locale);

  if (channels.length === 0) return null;

  return (
    <section
      aria-label={t("sectionLabel")}
      className={`
        ${
          isDark
            ? "bg-brand-charcoal text-white"
            : "bg-white text-brand-dark "
        }

        ${
          isCompact
            ? "py-12 md:py-16"
            : "py-12 md:py-16 xl:py-18"
        }
      `}
    >
      <div
        className="
          mx-auto
          w-[calc(100%-40px)]
          max-w-[1540px]
          
          md:w-[85%]
        "
      >
        {/* Section heading */}
        <div className="mx-auto max-w-[680px] text-center">
          <p
            className={`
              text-[10px] font-medium
              uppercase tracking-[0.25em]

              ${isDark ? "text-white/60" : "text-text-label"}
            `}
          >
            {t("eyebrow")}
          </p>

          <div
            aria-hidden="true"
            className={`
              mx-auto my-5 h-px w-10

              ${isDark ? "bg-white/30" : "bg-black/25"}
            `}
          />

          <h2
            className={`
              font-serif font-normal
              leading-[1.05] tracking-[-0.025em]

              ${
                isCompact
                  ? "text-[clamp(32px,4vw,48px)]"
                  : "text-[clamp(38px,5vw,64px)]"
              }
            `}
          >
            {t("title")}

            <span
              className={`
                block italic

                ${isDark ? "text-white/65" : "text-brand-dark/65"}
              `}
            >
              {t("subtitle")}
            </span>
          </h2>

          {!isCompact && (
            <p
              className={`
                mx-auto mt-5 max-w-[540px]

                text-[13px] font-light
                leading-[1.9] md:text-[14px]

                ${isDark ? "text-white/65" : "text-text-body"}
              `}
            >
              {t("description")}
            </p>
          )}
        </div>

        {/* Direct booking notice for guests accessing the site from Türkiye */}
        {/* {showDirectBooking && (
          <div
            className={`
              mx-auto mt-8 grid max-w-[1080px]
              gap-6 border px-6 py-7
              md:mt-10 md:grid-cols-[minmax(0,1fr)_auto]
              md:items-center md:px-9 md:py-8

              ${
                isDark
                  ? "border-white/20 bg-white/8"
                  : "border-black/10 bg-[#f2f0eb]"
              }
            `}
          >
            <div className="min-w-0">
              <p
                className={`
                  text-[10px] font-semibold uppercase
                  tracking-[0.2em]

                  ${isDark ? "text-white/60" : "text-text-label"}
                `}
              >
                {t("directBookingEyebrow")}
              </p>

              <h3
                className="
                  mt-3 font-serif text-[clamp(27px,3vw,38px)]
                  font-normal leading-[1.08] tracking-[-0.02em]
                "
              >
                {t("directBookingTitle")}
              </h3>

              <p
                className={`
                  mt-3 max-w-[700px] text-[13px]
                  font-light leading-[1.8] md:text-[14px]

                  ${isDark ? "text-white/65" : "text-text-body"}
                `}
              >
                {t("directBookingDescription")}
              </p>
            </div>

            <BookingLink
              position="booking_channels_primary"
              href={reservationHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                group inline-flex min-h-12 w-full
                items-center justify-between gap-5
                rounded-full px-6 py-3
                text-[10px] font-semibold uppercase
                tracking-[0.12em]
                transition-colors duration-200
                focus-visible:outline-2 focus-visible:outline-offset-4
                motion-reduce:transition-none
                md:w-auto md:min-w-[250px]

                ${
                  isDark
                    ? "bg-white text-brand-dark hover:bg-white/80"
                    : "bg-brand-charcoal text-white hover:bg-black/75"
                }
              `}
            >
              {t("directBookingCta")}

              <svg
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  shrink-0 transition-transform duration-200
                  group-hover:translate-x-0.5 group-hover:-translate-y-0.5
                  motion-reduce:transform-none motion-reduce:transition-none
                "
              >
                <path d="M6 18 18 6M7 6h11v11" />
              </svg>
            </BookingLink>
          </div>
        )} */}

     {/* Booking and travel platforms */}
<BookingChannelsSlider
  isDark={isDark}
  isCompact={isCompact}
  labels={{
    slider: t("sliderLabel"),
    pause: t("pause"),
    play: t("play"),
  }}
>
  {channels.map((channel) => {
    const href =
      channel.localizedUrls?.[locale] ??
      channel.href;

    const cardClassName = `
      group relative flex
      flex-col items-center justify-center
      gap-0 px-5

      ${
        isCompact
          ? "min-h-[110px] py-6"
          : "min-h-[145px] py-8 md:min-h-[170px]"
      }

      transition-colors duration-300

      ${
        isDark
          ? "hover:bg-white/5"
          : "hover:bg-white/70"
      }

      focus-visible:outline-2
      focus-visible:outline-offset-[-4px]
      focus-visible:outline-current

      motion-reduce:transition-none
    `;

    const logoContent = (
      <>
        <div
          className={`
            relative w-full
            max-w-[150px]
            md:max-w-[200px]

            ${
              isCompact
                ? "h-[50px] md:h-[60px]"
                : "h-[65px] md:h-[80px]"
            }
          `}
        >
          <div
            className="
              absolute inset-0

              transition-transform
              duration-300 ease-out

              group-hover:scale-[1.08]
              group-focus-visible:scale-[1.08]

              motion-reduce:transition-none
              motion-reduce:scale-100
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
    object-contain
    select-none

    ${logoScales[channel.id] ?? "scale-100"}
  `}
/>
          </div>
        </div>

        {href ? (
          <svg
            width={19}
            height={19}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.3}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="
              opacity-40

              transition-[transform,opacity]
              duration-300

              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
              group-hover:opacity-100

              motion-reduce:transition-none
              motion-reduce:transform-none
              motion-reduce:translate-none
            "
          >
            <path d="M6 18 18 6M7 6h11v11" />
          </svg>
        ) : (
          <span
            aria-hidden="true"
            className="size-[19px]"
          />
        )}
      </>
    );

    return (
      <li
  key={channel.id}
  className={`
    min-w-0 shrink-0

    w-[170px]
    sm:w-[190px]
    md:w-[210px]
    xl:w-[230px]

    snap-start
    overflow-hidden

    ${
      isDark
        ? "bg-brand-charcoal"
        : "bg-white"
    }
  `}
>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-platform={channel.id}
            data-track-location="booking_channels"
            aria-label={t("visitPlatform", {
            platform: channel.name,
            })}
            className={cardClassName}
          >
            {logoContent}
          </a>
        ) : (
          <div className={cardClassName}>
            {logoContent}
          </div>
        )}
      </li>
    );
  })}
</BookingChannelsSlider>

 {/* Direct booking */}
        {showDirectBooking && (
          <div
            className="
              mt-4 flex flex-col
              items-center justify-center gap-3
              text-center

              md:mt-6
              md:flex-row md:gap-5
            "
          >
            <p
              className={`
                text-[13px] font-normal

                ${
                  isDark
                    ? "text-white/55"
                    : "text-text-body"
                }
              `}
            >
              {t("directBookingNote")}
            </p>

            <BookingLink
              position="booking_channels_secondary"
              href={reservationHref}
              target="_blank"
              rel="noopener"
              className="
                group inline-flex min-h-11
                items-center gap-2
                text-[11px] font-medium
                uppercase tracking-[0.12em]
                transition-opacity duration-200
                hover:opacity-60
                focus-visible:outline-2
                focus-visible:outline-offset-4
                motion-reduce:transition-none px-4 py-3 bg-brand-charcoal text-white rounded-4xl hover:bg-white hover:text-black
              "
            >
              {t("directBooking")}

              <svg
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 18 18 6M7 6h11v11" />
              </svg>
            </BookingLink>
          </div>
        )}
      </div>
    </section>
  );
}
