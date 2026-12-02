import Image from "next/image";

import { hasLocale } from "next-intl";
import {
  getLocale,
  getTranslations,
} from "next-intl/server";

import { routing } from "@/i18n/routing";
import { bookingChannels } from "@/data/bookingChannels";
import { getReservationUrl } from "@/lib/reservation";

type BookingChannelsProps = {
  variant?: "default" | "compact";
  theme?: "light" | "dark";
  showDirectBooking?: boolean;
};

const logoScales: Record<string, string> = {
  booking: "scale-[2.2]",
  expedia: "scale-[1.9]",
  google: "scale-[1.8]",
  tripadvisor: "scale-[1.0]",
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
    (channel) => channel.enabled && channel.href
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
            : "bg-brand-paper text-brand-dark"
        }

        ${
          isCompact
            ? "py-12 md:py-16"
            : "py-16 md:py-24 xl:py-28"
        }
      `}
    >
      <div
        className="
          mx-auto
          w-[calc(100%-40px)]
          max-w-[1440px]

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

        {/* Booking and travel platforms */}
        <ul
          className={`
            grid grid-cols-2 gap-px

            ${isCompact ? "mt-8" : "mt-10 md:mt-14"}

            ${
              channels.length === 3
                ? "md:grid-cols-3"
                : "md:grid-cols-4"
            }

            ${
              isDark
                ? "bg-white/15"
                : "bg-black/15"
            }

            border-y
            ${
              isDark
                ? "border-white/15"
                : "border-black/15"
            }
          `}
        >
          {channels.map((channel, index) => {
            const href =
              channel.localizedUrls?.[locale] ??
              channel.href;

            return (
              <li
                key={channel.id}
                className={`
                  min-w-0

                  ${
                    isDark
                      ? "bg-brand-charcoal"
                      : "bg-brand-paper"
                  }

                  ${
                    channels.length % 2 !== 0 &&
                    index === channels.length - 1
                      ? "col-span-2 md:col-span-1"
                      : ""
                  }
                `}
              >
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("visitPlatform", {
                    platform: channel.name,
                  })}
                  className={`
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
                  `}
                >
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

      transition-transform duration-300 ease-out

      group-hover:scale-[1.08]
      group-focus-visible:scale-[1.08]

      motion-reduce:transition-none
      motion-reduce:transform-none
      motion-reduce:scale-100
    "
  >
    <Image
      src={channel.logo}
      alt={channel.name}
      fill
      unoptimized
      sizes="(min-width: 768px) 200px, 150px"
      className={`
        object-contain

        ${logoScales[channel.id] ?? "scale-100"}
      `}
    />
  </div>
</div>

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
                    "
                  >
                    <path d="M6 18 18 6M7 6h11v11" />
                  </svg>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Direct booking */}
        {showDirectBooking && (
          <div
            className="
              mt-8 flex flex-col
              items-center justify-center gap-3
              text-center

              md:mt-10
              md:flex-row md:gap-5
            "
          >
            <p
              className={`
                text-[12px] font-light

                ${
                  isDark
                    ? "text-white/55"
                    : "text-text-body"
                }
              `}
            >
              {t("directBookingNote")}
            </p>

            <a
              href={reservationHref}
              target="_blank"
              rel="noopener noreferrer"
              className="
                group inline-flex min-h-11
                items-center gap-2

                text-[10px] font-medium
                uppercase tracking-[0.12em]

                underline underline-offset-[6px]

                transition-opacity duration-200
                hover:opacity-60

                focus-visible:outline-2
                focus-visible:outline-offset-4

                motion-reduce:transition-none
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
            </a>
          </div>
        )}
      </div>
    </section>
  );
}