import Image from "next/image";
import { hasLocale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";

import { bookingChannels } from "@/data/bookingChannels";
import { routing } from "@/i18n/routing";
import { getReservationUrl } from "@/lib/reservation";
import CommercialActionLink from "@/components/blog/CommercialActionLink";
import mintalogo from "@/public/images/branding/logo-crest.png";
import {
  supportsCommercialTracking,
  type CommercialLandingGroup,
} from "@/data/commercialBlogTracking";

const logoScales: Record<string, string> = {
  booking: "scale-[2.2]",
  expedia: "scale-[2.0]",
  emergingTravel: "scale-120",
  airbnb: "scale-75",
  holidayGateTravel: "scale-110",
  jollytur: "scale-85",
  namilaTour: "scale-90",
  ratebeds: "scale-85",
  tatilbudur: "scale-110",
  tatilox: "scale-125",
};

function getTrackedPartner(href: string) {
  try {
    const url = new URL(href);

    if (url.protocol !== "https:") {
      return undefined;
    }

    switch (url.hostname) {
      case "booking.com":
      case "www.booking.com":
        return "booking";

      case "expedia.com":
      case "www.expedia.com":
        return "expedia";

      case "airbnb.com":
      case "www.airbnb.com":
        return "airbnb";

      case "etstur.com":
      case "www.etstur.com":
        return "etstur";

      default:
        return undefined;
    }
  } catch {
    return undefined;
  }
}

export default async function Ota2({
  landingGroup,
}: {
  landingGroup: CommercialLandingGroup;
}) {
  const t = await getTranslations("BookingChannels");
  const requestedLocale = await getLocale();
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;
  const channels = bookingChannels.filter((channel) => channel.enabled);

const supportsPlatformTracking =
  supportsCommercialTracking(landingGroup);

  if (channels.length === 0) return null;

  return (
    <section
      aria-labelledby="ota2-title"
      className="border-y border-black/10 bg-brand-charcoal my-20"
    >
      <div className="mx-auto grid max-w-[1800px] lg:grid-cols-[0.78fr_1.22fr]">
        <div className="flex items-center bg-brand-charcoal px-5 py-16 text-brand-dark md:px-[10%] md:py-20 lg:px-[12%] xl:py-24">
          <div className="max-w-[560px] items-center md:items-start text-center md:text-start justify-center md:justify-start">
            <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-text-label text-white">
              {t("eyebrow")}
            </p>

            <div aria-hidden="true" className="my-6 h-px w-10 bg-black/25 " />

            <h2
              id="ota2-title"
              className="font-serif text-[clamp(40px,5vw,70px)] font-normal leading-[1.02] tracking-[-0.03em] text-white"
            >
              {t("title")}
              <span className="block italic text-white">{t("subtitle")}</span>
            </h2>

            <p className="mt-6 max-w-[500px] text-[14px] font-light leading-[1.9] text-text-body text-white">
              {t("description")}
            </p>

            <CommercialActionLink
              href={getReservationUrl(locale)}
             eventName={
  supportsPlatformTracking
    ? "booking_calendar_click"
    : "booking_click"
}
              landingGroup={landingGroup}
              locale={locale}
              ctaPosition="ota_direct_booking"
              className="group text-black justify-center px-3 mt-8 inline-flex min-h-11 items-center bg-white gap-1 border-b border-white pb-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-opacity duration-200 hover:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none  rounded-4xl"
            >
              <Image src={mintalogo} alt="" width={50} height={50} />
              {t("directBooking")}
              <span
                aria-hidden="true"
                className="text-black transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 ml-1"
              >
                ↗
              </span>
            </CommercialActionLink>
          </div>
        </div>

        <div className="min-w-0 overflow-hidden bg-brand-charcoal px-5 py-14 text-white md:px-[7%] md:py-16 lg:flex lg:flex-col lg:justify-center xl:py-20">
          <div className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-10 shrink-0 bg-white/35"
            />
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/60">
              {t("sliderLabel")}
            </p>
          </div>

          <ul
            aria-label={t("sliderLabel")}
            className="mt-8 grid grid-cols-2 border-l border-t border-white/10 md:grid-cols-3 xl:grid-cols-5"
          >
            {channels.map((channel) => {
              const href = channel.localizedUrls?.[locale] ?? channel.href;

             const partner =
  supportsPlatformTracking && href
    ? getTrackedPartner(href)
    : undefined;

              const logo = (
                <div className="relative h-[54px] w-full max-w-[150px] md:h-[64px] md:max-w-[170px]">
                  <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none">
                    <Image
                      src={channel.logo}
                      alt={channel.name}
                      fill
                      unoptimized
                      draggable={false}
                      sizes="(min-width: 768px) 200px, 170px"
                      className={`select-none object-contain ${logoScales[channel.id] ?? "scale-100"}`}
                    />
                  </div>
                </div>
              );

              const itemClassName =
                "group flex min-h-[116px] items-center justify-center px-4 py-6 transition-colors duration-300 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white motion-reduce:transition-none md:min-h-[132px]";

              return (
                <li
                  key={channel.id}
                  className="min-w-0 overflow-hidden border-b border-r border-black/10 bg-white"
                >
                  {href ? (
                    partner ? (
                      <CommercialActionLink
                        href={href}
                        eventName="partner_click"
                        landingGroup={landingGroup}
                        locale={locale}
                        ctaPosition="ota_partner"
                        partner={partner}
                        ariaLabel={t("visitPlatform", {
                          platform: channel.name,
                        })}
                        className={itemClassName}
                      >
                        {logo}
                      </CommercialActionLink>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t("visitPlatform", {
                          platform: channel.name,
                        })}
                        className={itemClassName}
                      >
                        {logo}
                      </a>
                    )
                  ) : (
                    <div className={itemClassName}>{logo}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
