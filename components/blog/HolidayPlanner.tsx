"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";

import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

const THEMES = [
  "family",
  "couples",
  "nature",
  "kitchen",
  "winter",
] as const;

type Theme = (typeof THEMES)[number];
type PlanType = "general" | "short" | "long";

type Props = {
  locale: BlogLocale;
  landingGroup?: CommercialLandingGroup;
};

const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

const DAY_MS = 86_400_000;

function parseUtcDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) {
    return null;
  }

  const timestamp = Date.parse(`${value}T00:00:00.000Z`);

  if (!Number.isFinite(timestamp)) return null;

  return new Date(timestamp).toISOString().slice(0, 10) === value
   ? timestamp
    : null;
}

type StayResult = {
  nights: number | null;
  error: "invalidDate" | "invalidRange" | null;
  planType: PlanType;
};

function getStayResult(checkIn: string, checkOut: string): StayResult {
  if (!checkIn || !checkOut) {
    return { nights: null, error: null, planType: "general" };
  }

  const start = parseUtcDate(checkIn);
  const end = parseUtcDate(checkOut);

  if (start === null || end === null) {
    return { nights: null, error: "invalidDate", planType: "general" };
  }

  if (end <= start) {
    return { nights: null, error: "invalidRange", planType: "general" };
  }

  const nights = (end - start) / DAY_MS;

  return {
    nights,
    error: null,
    planType: nights <= 2 ? "short" : "long",
  };
}

const inputClassName =
  "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-[14px] text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";


  export default function HolidayPlanner({
  locale,
  landingGroup = 8,
}: Props) {
  const t = useTranslations("HolidayPlanner");
  const id = useId();

  const [theme, setTheme] = useState<Theme>("family");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const { nights, error, planType } = getStayResult(checkIn, checkOut);

  function selectTheme(nextTheme: Theme) {
    setTheme(nextTheme);

    if (!hasCookieConsent("analytics")) return;

    pushGoogleTagManagerEvent({
      event: "holiday_plan_select",
      landing_group: landingGroup,
      ad_group_id: String(landingGroup).padStart(2, "0"),
      language: locale,
      page_language: locale,
      cta_position: "holiday_planner",
      placement: "holiday_planner",
      theme: nextTheme,
    });
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927b57]">
        {t("eyebrow")}
      </p>

      <h3
        id={`${id}-title`}
        className="mt-3 font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]"
      > {t("title")}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">
        {t("description")}
      </p>

      <div
        role="group"
        aria-labelledby={`${id}-themes`}
        className="mt-6"
      >
        <p id={`${id}-themes`} className="mb-3 text-sm font-semibold">
          {t("themeLabel")}
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {THEMES.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={theme === item}
              onClick={() => selectTheme(item)}
              className={`min-h-12 rounded-md border px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none ${
                theme === item
                  ? "border-brand-dark bg-brand-dark text-white"
                  : "border-brand-dark/20 bg-white text-brand-dark hover:border-brand-dark hover:bg-white/60"
              }`}
            >
              {t(`themes.${item}.label`)}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6">
        <p className="mb-1 text-sm font-semibold">{t("datesLabel")}</p>
        <p id={`${id}-date-help`} className="mb-3 text-xs leading-relaxed text-text-body">
          {t("datesHelp")}
        </p>

        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${id}-check-in`} className="mb-2 block text-sm font-medium">
              {t("checkIn")}
            </label>
            <input
              id={`${id}-check-in`}
              type="date"
              value={checkIn}
              onChange={(event) => setCheckIn(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={`${id}-date-help ${id}-date-status`}
              className={inputClassName}
            />
          </div>

          <div className="min-w-0">
            <label htmlFor={`${id}-check-out`} className="mb-2 block text-sm font-medium">
              {t("checkOut")}
            </label>
            <input
              id={`${id}-check-out`}
              type="date"
              value={checkOut}
              onChange={(event) => setCheckOut(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={`${id}-date-help ${id}-date-status`}
              className={inputClassName}
            />
          </div>
        </div>
<div id={`${id}-date-status`} role="status" aria-atomic="true" className="mt-3 text-sm">
          {error ? (
            <p className="text-red-800">{t(error)}</p>
          ) : nights !== null ? (
            <p className="font-semibold text-brand-dark">{t("nights", { count: nights })}</p>
          ) : checkIn || checkOut ? (
            <p className="text-text-body">{t("selectBothDates")}</p>
          ) : null}
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">
          {t(`planLabels.${planType}`)}
        </p>
        <p className="mt-2 text-base font-semibold">{t(`themes.${theme}.label`)}</p>
        <p className="mt-2 text-sm leading-relaxed text-text-body sm:text-base">
          {t(`themes.${theme}.${planType}`)}
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-text-body">{t("disclaimer")}</p>

      <CommercialActionLink
        href={calendarUrls[locale]}
        eventName="booking_calendar_click"
        landingGroup={landingGroup}
        locale={locale}
        ctaPosition="article_body"
        className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark bg-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-brand-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
      >
        {t("calendarAction")}
        <span aria-hidden="true">↗</span>
      </CommercialActionLink>
    </section>
  );
}
