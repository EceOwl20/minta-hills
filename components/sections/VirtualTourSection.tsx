import { getTranslations } from "next-intl/server";

import {
  virtualTours,
  type VirtualTourId,
} from "@/data/virtualTours";

type Props = {
  tour?: VirtualTourId;
  theme?: "light" | "dark";
};

export default async function VirtualTourSection({
  tour = "garden",
  theme = "light",
}: Props) {
  const t = await getTranslations("VirtualTourSection");

  const config = virtualTours[tour];
  const isDark = theme === "dark";

  if (!config.url) return null;

  const embedUrl = new URL(config.url);

  embedUrl.pathname = embedUrl.pathname.replace(
    /^\/post\//,
    "/share/"
  );

  embedUrl.searchParams.set("initload", "1");

  return (
    <section
      aria-label={t("sectionLabel")}
      className={`
        py-16 md:py-20 xl:py-24

        ${
          isDark
            ? "bg-brand-charcoal text-white"
            : "bg-brand-paper text-brand-dark"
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
        <div className="mx-auto max-w-[760px] text-center">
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
            className="
              font-serif font-normal
              text-[clamp(38px,5vw,64px)]
              leading-[1.05]
              tracking-[-0.025em]
            "
          >
            {t("title")}

            <span
              className={`
                block italic

                ${
                  isDark
                    ? "text-white/65"
                    : "text-brand-dark/65"
                }
              `}
            >
              {t("subtitle")}
            </span>
          </h2>

          <p
            className={`
              mx-auto mt-5 max-w-[620px]
              text-[13px] font-light
              leading-[1.9] md:text-[14px]

              ${isDark ? "text-white/65" : "text-text-body"}
            `}
          >
            {t(`tours.${tour}.description`)}
          </p>
        </div>

        {/* Interactive virtual tour */}
        <div
          className="
            relative isolate mt-10
            w-full overflow-hidden

            aspect-[4/3]
            sm:aspect-[16/10]
            lg:aspect-[21/9]

            bg-brand-charcoal

            md:mt-14
          "
        >
          <iframe
            src={embedUrl.toString()}
            title={t(`tours.${tour}.title`)}
            loading="lazy"
            allow="
              fullscreen;
              xr-spatial-tracking;
              gyroscope;
              accelerometer
            "
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="
              absolute inset-0
              h-full w-full border-0
            "
          />
        </div>

        {/* Tour information */}
        <div
          className={`
            flex flex-col gap-5
            border-b py-6 items-center
            md:flex-row justify-center
            md:justify-between

            ${
              isDark
                ? "border-white/20"
                : "border-black/15"
            }
          `}
        >
          <div className="flex flex-col items-center justify-center md:items-start">
            <h3
              className="
                font-serif font-normal
                text-[26px] leading-tight
                md:text-[32px]
              "
            >
              {t(`tours.${tour}.title`)}
            </h3>

            <p
              className={`
                mt-2 text-[10px]
                uppercase tracking-[0.12em]

                ${
                  isDark
                    ? "text-white/55"
                    : "text-text-label"
                }
              `}
            >
              {t("experienceLabel")}
            </p>
          </div>

          <a
            href={config.url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              group inline-flex min-h-11
              shrink-0 items-center gap-3

              rounded-full border border-current
              px-5 py-2 md:py-3

              text-[10px] font-medium
              uppercase tracking-wider

              transition-opacity duration-200
              hover:opacity-60

              focus-visible:outline-2
              focus-visible:outline-offset-4

              md:self-auto
              motion-reduce:transition-none
            "
          >
            {t("openExternal")}

            <svg
              width={12}
              height={12}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.3}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 18 18 6M7 6h11v11" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}