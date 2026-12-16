"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";

import type { BlogLocale } from "@/data/blog";
import CommercialActionLink from "@/components/blog/CommercialActionLink";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";

type Props = {
  locale: BlogLocale;
  landingGroup?: CommercialLandingGroup;
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

function parseUtcDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const timestamp = Date.parse(`${value}T00:00:00.000Z`);

  if (!Number.isFinite(timestamp)) {
    return null;
  }

  if (new Date(timestamp).toISOString().slice(0, 10) !== value) {
    return null;
  }

  return timestamp;
}

const inputClassName = `
  mt-2 block min-h-[52px] w-full min-w-0
  rounded-sm border border-brand-dark/20
  bg-white px-4 py-3
  text-[16px] text-brand-dark
  transition-colors duration-200
  hover:border-brand-dark/40
  focus:border-brand-dark
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-brand-dark
  motion-reduce:transition-none
`;

const calendarClassName = `
  mt-6 inline-flex min-h-12
  w-full items-center justify-center gap-3
  border border-brand-dark
  bg-brand-dark px-6 py-3
  text-center text-[12px] font-medium
  leading-relaxed tracking-[0.04em] text-white
  transition-colors duration-300
  hover:bg-brand-charcoal
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-brand-dark
  motion-reduce:transition-none
  sm:w-auto
`;

export default function SeasonalStayCalculator({
  locale,
  landingGroup = 5,
}: Props) {
  const t = useTranslations("SeasonalStayCalculator");

  const id = useId();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const start = parseUtcDate(checkIn);
  const end = parseUtcDate(checkOut);

  const hasBothDates = Boolean(checkIn && checkOut);

  const hasInvalidDate =
    (checkIn !== "" && start === null) || (checkOut !== "" && end === null);

  const hasInvalidRange = start !== null && end !== null && end <= start;

  const nights =
    start !== null && end !== null && end > start
      ? (end - start) / MS_PER_DAY
      : null;

  const hasError = hasInvalidDate || hasInvalidRange;

  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="
        my-10 overflow-hidden rounded-sm
        border border-brand-dark/15
        bg-brand-dark/[0.025]
        p-5 sm:p-8 md:my-14 md:p-10
      "
    >
      {/* Heading */}
      <div className="max-w-[720px]">
        <p
          className="
          text-[10px] font-semibold uppercase
          tracking-[0.18em] text-brand-dark/60
        "
        >
          {t("eyebrow")}
        </p>

        <h3
          id={`${id}-heading`}
          className="
            mt-3 font-serif
            text-[clamp(27px,3vw,40px)]
            font-normal leading-[1.15]
            tracking-[-0.025em] text-brand-dark
          "
        >
          {t("title")}
        </h3>

        <p
          className="
          mt-4 text-[14px] leading-relaxed
          text-text-body md:text-[16px]
        "
        >
          {t("description")}
        </p>
      </div>

      {/* Date inputs */}
      <div
        className="
        mt-7 grid grid-cols-1 gap-5
        sm:grid-cols-2
      "
      >
        <div className="min-w-0">
          <label
            htmlFor={`${id}-check-in`}
            className="text-[13px] font-medium text-brand-dark"
          >
            {t("checkIn")}
          </label>

          <input
            id={`${id}-check-in`}
            type="date"
            value={checkIn}
            onChange={(event) => setCheckIn(event.target.value)}
            aria-invalid={checkIn !== "" && start === null}
            aria-describedby={`${id}-result ${id}-note`}
            className={inputClassName}
          />
        </div>

        <div className="min-w-0">
          <label
            htmlFor={`${id}-check-out`}
            className="text-[13px] font-medium text-brand-dark"
          >
            {t("checkOut")}
          </label>

          <input
            id={`${id}-check-out`}
            type="date"
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
            aria-invalid={hasInvalidRange || (checkOut !== "" && end === null)}
            aria-describedby={`${id}-result ${id}-note`}
            className={inputClassName}
          />
        </div>
      </div>

      {/* Live result */}
      <div
        id={`${id}-result`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`
          mt-6 flex min-h-[116px] flex-col
          items-center justify-center rounded-sm
          border px-5 py-6 text-center
          ${
            hasError
              ? "border-red-800/20 bg-red-50 text-red-800"
              : "border-brand-dark/10 bg-white text-brand-dark"
          }
        `}
      >
        {hasError ? (
          <p className="text-[14px] font-medium leading-relaxed">
            {hasInvalidDate ? t("invalidDate") : t("invalidRange")}
          </p>
        ) : !hasBothDates || nights === null ? (
          <p className="text-[14px] leading-relaxed text-text-body">
            {t("selectDates")}
          </p>
        ) : (
          <>
            <p
              className="
              text-[11px] font-medium uppercase
              tracking-[0.1em] text-brand-dark/65
            "
            >
              {t("resultLabel")}
            </p>

            <p
              className="
              mt-2 font-serif text-[clamp(32px,4vw,46px)]
              leading-none tabular-nums
            "
            >
              {t("nights", { count: nights })}
            </p>
          </>
        )}
      </div>

      {/* Availability disclaimer */}
      <p
        id={`${id}-note`}
        className="
          mt-4 text-[12px] leading-relaxed
          text-text-body md:text-[13px]
        "
      >
        {t("disclaimer")}
      </p>

      {/* Official booking calendar */}
      <CommercialActionLink
        href={calendarUrls[locale]}
        eventName="booking_calendar_click"
        landingGroup={landingGroup}
        locale={locale}
        ctaPosition="article_body"
        className={calendarClassName}
      >
        {t("calendarAction")}

        <span aria-hidden="true" className="shrink-0">
          ↗
        </span>
      </CommercialActionLink>
    </section>
  );
}
