"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

type Props = {
  locale: BlogLocale;
  landingGroup?: CommercialLandingGroup;
};

const OPTIONS = ["first", "second"] as const;
type OptionKey = (typeof OPTIONS)[number];
type RatingScale = 5 | 10;
type Entry = { rating: string; scale: RatingScale | ""; reviews: string };
type FormValues = Record<OptionKey, Entry>;
type Field = "rating" | "scale" | "reviews";
type FieldKey = `${OptionKey}.${Field}`;
type FieldError = "required" | "invalidRating" | "ratingRange" | "invalidReviews";
type Errors = Partial<Record<FieldKey, FieldError>>;
type NormalizedEntry = { rating: number; reviews: number };
type Comparison = Record<OptionKey, NormalizedEntry>;

function initialValues(): FormValues {
  return {
    first: { rating: "", scale: "", reviews: "" },
    second: { rating: "", scale: "", reviews: "" },
  };
}

// Ratings accept a decimal point or comma; do not accept grouping, signs,
// scientific notation or values outside the selected 5- or 10-point scale.
function parseRating(raw: string, scale: RatingScale): number | FieldError {
  const input = raw.trim();
  if (!input) return "required";
  if (!/^\d+(?:[.,]\d+)?$/.test(input)) return "invalidRating";

  const [whole, fraction = ""] = input.replace(",", ".").split(".");
  const integer = Number(whole);

  // Check the upper bound using the decimal parts as well, so rounding a
  // number just above the scale's maximum cannot accidentally make it valid.
  if (!Number.isFinite(integer) || integer > scale ||
    (integer === scale && /[1-9]/.test(fraction))) {
    return "ratingRange";
  }

  const value = Number(input.replace(",", "."));
  if (!Number.isFinite(value)) return "ratingRange";
  return scale === 5 ? value * 2 : value;
}

function parseReviewCount(raw: string): number | FieldError {
  const input = raw.trim();
  if (!input) return "required";
  if (!/^\d+$/.test(input)) return "invalidReviews";
  const value = Number(input);
  return Number.isSafeInteger(value) && value > 0 ? value : "invalidReviews";
}

function validateComparison(values: FormValues): {
  errors: Errors;
  result: Comparison | null;
} {
  const errors: Errors = {};
  const parsed: Partial<Comparison> = {};

  for (const key of OPTIONS) {
    const entry = values[key];
    const scale = entry.scale;
    const rating = scale === 5 || scale === 10
      ? parseRating(entry.rating, scale)
      : null;
    const reviews = parseReviewCount(entry.reviews);

    if (scale !== 5 && scale !== 10) errors[`${key}.scale`] = "required";
    if (rating === null) {
      if (!entry.rating.trim()) errors[`${key}.rating`] = "required";
      else if (!/^\d+(?:[.,]\d+)?$/.test(entry.rating.trim())) {
        errors[`${key}.rating`] = "invalidRating";
      }
    } else if (typeof rating !== "number") {
      errors[`${key}.rating`] = rating;
    }
    if (typeof reviews !== "number") errors[`${key}.reviews`] = reviews;

    if (typeof rating === "number" && typeof reviews === "number") {
      parsed[key] = { rating, reviews };
    }
  }

  if (parsed.first && parsed.second && Object.keys(errors).length === 0) {
    return { errors, result: { first: parsed.first, second: parsed.second } };
  }
  return { errors, result: null };
}

const FIELD_ORDER: readonly FieldKey[] = [
  "first.scale", "first.rating", "first.reviews",
  "second.scale", "second.rating", "second.reviews",
];

const contactUrls: Record<BlogLocale, string> = {
  tr: "/tr/iletisim",
  en: "/en/contact",
  de: "/de/kontakt",
  ru: "/ru/kontakty",
};

const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

type ComparisonEvent =
  | "villa_compare_complete"
  | "villa_contact_click"
  | "booking_calendar_click";

function trackComparisonEvent(
  event: ComparisonEvent,
  locale: BlogLocale,
  landingGroup: CommercialLandingGroup,
) {
  if (!hasCookieConsent("analytics")) return false;

  // Do not send ratings, review counts, scales, preferences or form data.
  pushGoogleTagManagerEvent({
    event,
    landing_group: landingGroup,
    ad_group_id: String(landingGroup).padStart(2, "0"),
    language: locale,
    page_language: locale,
    cta_position: "article_body",
    placement: "villa_review_comparison_calculator",
  });
  return true;
}

const inputClassName =
  "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-sm text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-invalid:border-red-700";

const actionClassName =
  "inline-flex min-h-11 items-center justify-center border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

export default function VillaReviewComparisonCalculator({
  locale,
  landingGroup = 19,
}: Props) {
  const t = useTranslations("VillaReviewComparisonCalculator");
  const id = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Comparison | null>(null);
  const [changed, setChanged] = useState(false);
  const [requiresPrivatePool, setRequiresPrivatePool] = useState(false);
  const [requiresBeachfront, setRequiresBeachfront] = useState(false);
  const trackedComparison = useRef(false);
  const hadResult = useRef(false);

  const ratingFormatter = new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 8,
  });
  const countFormatter = new Intl.NumberFormat(locale);
  const contactHref =
    `${contactUrls[locale]}?source=commercial-blog&landingGroup=${landingGroup}#contactForm`;
  const fieldId = (key: OptionKey, field: Field) => `${id}-${key}-${field}`;

  function updateField<K extends Field>(
    key: OptionKey,
    field: K,
    value: Entry[K],
  ) {
    setValues((previous) => ({
      ...previous,
      [key]: { ...previous[key], [field]: value },
    }));
    setErrors((previous) => {
      const next = { ...previous };
      delete next[`${key}.${field}`];
      if (field === "scale") delete next[`${key}.rating`];
      return next;
    });
    setResult(null);
    setChanged(hadResult.current);
  }

  function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validateComparison(values);
    setErrors(next.errors);
    setResult(next.result);
    setChanged(false);

    if (!next.result) {
      const first = FIELD_ORDER.find((key) => next.errors[key]);
      if (first) {
        const [option, field] = first.split(".") as [OptionKey, Field];
        document.getElementById(fieldId(option, field))?.focus();
      }
      return;
    }

    hadResult.current = true;
    // Only one consented successful comparison per mounted widget.
    // Resetting the inputs must not count a second conversion.
    if (!trackedComparison.current &&
      trackComparisonEvent("villa_compare_complete", locale, landingGroup)) {
      trackedComparison.current = true;
    }
  }

  function reset() {
    setValues(initialValues());
    setErrors({});
    setResult(null);
    setChanged(false);
    setRequiresPrivatePool(false);
    setRequiresBeachfront(false);
    hadResult.current = false;
    document.getElementById(fieldId("first", "scale"))?.focus();
  }

  function renderError(key: OptionKey, field: Field) {
    const error = errors[`${key}.${field}`];
    return error ? (
      <p id={`${fieldId(key, field)}-error`} className="mt-1 text-xs text-red-700">
        {t(`errors.${error}`)}
      </p>
    ) : null;
  }

  function describedBy(key: OptionKey, field: Field, help?: string) {
    return [
      help,
      errors[`${key}.${field}`] ? `${fieldId(key, field)}-error` : undefined,
    ].filter(Boolean).join(" ") || undefined;
  }

  return (
    <section
      id="calculator"
      aria-labelledby={`${id}-title`}
      className="my-10 scroll-mt-28 border border-brand-dark/15 bg-brand-paper p-5 text-brand-dark sm:p-7 md:my-14 md:p-9"
    >
      <h3 id={`${id}-title`} className="font-serif text-[clamp(26px,3.2vw,38px)] font-normal leading-[1.1]">
        {t("title")}
      </h3>
      <p className="mt-3 text-sm font-light leading-relaxed text-text-body">
        {t("description")}
      </p>

      <form noValidate onSubmit={compare} className="mt-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          {OPTIONS.map((key) => (
            <fieldset key={key} className="min-w-0 space-y-4 border border-brand-dark/15 bg-white p-4 sm:p-5">
              <legend className="px-2 text-sm font-semibold text-brand-dark">
                {t(key === "first" ? "optionA" : "optionB")}
              </legend>

              <div>
                <label htmlFor={fieldId(key, "scale")} className="mb-2 block text-xs font-semibold">
                  {t("ratingScale")}
                </label>
                <select
                  id={fieldId(key, "scale")}
                  className={inputClassName}
                  value={values[key].scale}
                  required
                  aria-invalid={Boolean(errors[`${key}.scale`])}
                  aria-describedby={describedBy(key, "scale")}
                  onChange={(event) => {
                    const value = event.target.value;
                    updateField(key, "scale", value === "5" ? 5 : value === "10" ? 10 : "");
                  }}
                >
                  <option value="">{t("chooseScale")}</option>
                  <option value="5">{t("scaleFive")}</option>
                  <option value="10">{t("scaleTen")}</option>
                </select>
                {renderError(key, "scale")}
              </div>

              <div>
                <label htmlFor={fieldId(key, "rating")} className="mb-2 block text-xs font-semibold">
                  {t("rating")}
                </label>
                <input
                  id={fieldId(key, "rating")}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  required
                  value={values[key].rating}
                  className={inputClassName}
                  aria-invalid={Boolean(errors[`${key}.rating`])}
                  aria-describedby={describedBy(key, "rating", `${id}-rating-help`)}
                  onChange={(event) => updateField(key, "rating", event.target.value)}
                />
                {renderError(key, "rating")}
              </div>

              <div>
                <label htmlFor={fieldId(key, "reviews")} className="mb-2 block text-xs font-semibold">
                  {t("reviewCount")}
                </label>
                <input
                  id={fieldId(key, "reviews")}
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  required
                  value={values[key].reviews}
                  className={inputClassName}
                  aria-invalid={Boolean(errors[`${key}.reviews`])}
                  aria-describedby={describedBy(key, "reviews", `${id}-reviews-help`)}
                  onChange={(event) => updateField(key, "reviews", event.target.value)}
                />
                {renderError(key, "reviews")}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="space-y-1 text-xs leading-relaxed text-text-body">
          <p id={`${id}-rating-help`}>{t("ratingHelp")}</p>
          <p id={`${id}-reviews-help`}>{t("reviewsHelp")}</p>
        </div>

        <fieldset className="space-y-3 border-t border-brand-dark/15 pt-4">
          <legend className="pr-3 text-sm font-semibold">{t("requirementsLabel")}</legend>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input
              type="checkbox"
              checked={requiresPrivatePool}
              onChange={(event) => setRequiresPrivatePool(event.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
            />
            <span>{t("privatePool")}</span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
            <input
              type="checkbox"
              checked={requiresBeachfront}
              onChange={(event) => setRequiresBeachfront(event.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark"
            />
            <span>{t("beachfront")}</span>
          </label>
        </fieldset>

        <div aria-live="polite" aria-atomic="true">
          {(requiresPrivatePool || requiresBeachfront) && (
            <div className="space-y-2 border border-amber-800/25 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
              <p className="font-semibold">{t("mismatchTitle")}</p>
              {requiresPrivatePool && <p>{t("privatePoolWarning")}</p>}
              {requiresBeachfront && <p>{t("beachfrontWarning")}</p>}
              <p>{t("otherVillasHelp")}</p>
            </div>
          )}
        </div>

        {Object.keys(errors).length > 0 && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {t("invalidForm")}
          </p>
        )}

        <div className="flex flex-wrap gap-3">
          <button type="submit" className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-dark/85`}>
            {t("compareAction")}
          </button>
          <button type="button" onClick={reset} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-mist`}>
            {t("resetAction")}
          </button>
        </div>
      </form>

      <div aria-live="polite" aria-atomic="true">
        {changed && (
          <p className="mt-5 text-sm text-text-body">{t("changed")}</p>
        )}

        {result && (
          <div className="mt-6 border-t border-brand-dark/15 pt-6">
            <h4 className="font-serif text-2xl font-normal">{t("resultsTitle")}</h4>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {OPTIONS.map((key) => (
                <div key={key} className="min-w-0 border border-brand-dark/15 bg-white p-4">
                  <h5 className="text-sm font-semibold">{t(key === "first" ? "optionA" : "optionB")}</h5>
                  <dl className="mt-3 space-y-3">
                    <div>
                      <dt className="text-xs text-text-label">{t("normalizedRating")}</dt>
                      <dd className="mt-1 break-words font-serif text-3xl font-normal tabular-nums">
                        {t("scoreResult", { score: ratingFormatter.format(result[key].rating) })}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-text-label">{t("reviewCount")}</dt>
                      <dd className="mt-1 break-words text-base font-semibold tabular-nums">
                        {countFormatter.format(result[key].reviews)}
                      </dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-body">
              {t("resultsHelp")}
            </p>
          </div>
        )}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-text-label">
        {t("disclaimer")}
      </p>
      <noscript>
        <p className="mt-3 text-sm text-text-body">{t("noScript")}</p>
      </noscript>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={contactHref}
          onClick={() => trackComparisonEvent("villa_contact_click", locale, landingGroup)}
          className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-dark/85`}
        >
          {t("contactAction")}
        </a>
        <a
          href={calendarUrls[locale]}
          onClick={() => trackComparisonEvent("booking_calendar_click", locale, landingGroup)}
          className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-mist`}
        >
          {t("calendarAction")}
        </a>
      </div>
    </section>
  );
}
