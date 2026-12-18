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

const CURRENCIES = ["TRY", "EUR", "USD", "GBP", "RUB"] as const;
type Currency = (typeof CURRENCIES)[number];
const OFFER_FIELDS = ["accommodation", "fees", "transport", "food", "deposit"] as const;
type OfferField = (typeof OFFER_FIELDS)[number];
type OfferInput = Record<OfferField, string>;
type FormValues = {
  currency: Currency;
  budget: string;
  nights: string;
  guests: string;
  first: OfferInput;
  second: OfferInput;
  compare: boolean;
};
type FieldError = "required" | "invalidAmount" | "invalidNights" | "invalidGuests";
type ValidationErrors = Partial<Record<string, FieldError>>;

// All five supported currencies use two minor-unit decimal places.
// This cap avoids precision loss during arithmetic and currency formatting.
const MAX_AMOUNT_MINOR = 99_999_999_999;
const MAX_GUESTS = 6;

function emptyOffer(): OfferInput {
  return { accommodation: "", fees: "", transport: "", food: "", deposit: "" };
}

function initialValues(): FormValues {
  return {
    currency: "TRY", budget: "", nights: "", guests: "",
    first: emptyOffer(), second: emptyOffer(), compare: false,
  };
}

// Parse decimal strings directly into integer minor units. Accept either
// 12,50 or 12.50, but not thousands separators, signs or scientific notation.
function parseMoney(raw: string, optional = false): number | FieldError {
  const input = raw.trim();
  if (!input) return optional ? 0 : "required";
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(input)) return "invalidAmount";
  const [whole, fraction = ""] = input.replace(",", ".").split(".");
  const minor = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(minor) && minor >= 0 && minor <= MAX_AMOUNT_MINOR
    ? minor : "invalidAmount";
}

function parsePositiveInteger(raw: string, max = Number.MAX_SAFE_INTEGER): number | null {
  const input = raw.trim();
  if (!/^\d+$/.test(input)) return null;
  const value = Number(input);
  return Number.isSafeInteger(value) && value >= 1 && value <= max ? value : null;
}

type OfferResult = {
  accommodationTotal: number;
  total: number;
  balance: number;
  perNight: number;
  perGuest: number;
  deposit: number;
  totalWithDeposit: number;
};

function calculateOffer(
  amounts: Record<OfferField, number>,
  budget: number,
  nights: number,
  guests: number,
): OfferResult {
  const accommodationTotal = amounts.accommodation + amounts.fees;
  const total = accommodationTotal + amounts.transport + amounts.food;
  return {
    accommodationTotal,
    total,
    balance: budget - total,
    perNight: Math.round(total / nights),
    perGuest: Math.round(total / guests),
    deposit: amounts.deposit,
    totalWithDeposit: total + amounts.deposit,
  };
}

type Calculation = { first: OfferResult; second: OfferResult | null };
type Validation = { errors: ValidationErrors; result: Calculation | null };

function validateAndCalculate(values: FormValues): Validation {
  const errors: ValidationErrors = {};
  const budget = parseMoney(values.budget);
  const nights = parsePositiveInteger(values.nights);
  const guests = parsePositiveInteger(values.guests, MAX_GUESTS);

  if (typeof budget !== "number") errors.budget = budget;
  if (nights === null) errors.nights = "invalidNights";
  if (guests === null) errors.guests = "invalidGuests";

  function parseOffer(offer: OfferInput, key: "first" | "second") {
    const amounts = {} as Record<OfferField, number>;
    for (const field of OFFER_FIELDS) {
      const value = parseMoney(offer[field], field !== "accommodation");
      if (typeof value === "number") amounts[field] = value;
      else errors[`${key}.${field}`] = value;
    }
    return amounts;
  }

  const first = parseOffer(values.first, "first");
  const second = values.compare ? parseOffer(values.second, "second") : null;

  if (Object.keys(errors).length || typeof budget !== "number" || nights === null || guests === null) {
    return { errors, result: null };
  }

  return {
    errors,
    result: {
      first: calculateOffer(first, budget, nights, guests),
      second: second ? calculateOffer(second, budget, nights, guests) : null,
    },
  };
}

function compareOffers(first: OfferResult, second: OfferResult) {
  const difference = second.total - first.total;
  return {
    winner: difference === 0 ? "equal" as const : difference > 0 ? "first" as const : "second" as const,
    difference: Math.abs(difference),
  };
}

type BudgetEvent = "villa_budget_calculate" | "villa_budget_compare" | "villa_contact_click" | "booking_calendar_click";

function trackBudgetEvent(
  event: BudgetEvent,
  landingGroup: CommercialLandingGroup,
  locale: BlogLocale,
  offerCount: 0 | 1 | 2,
) {
  if (!hasCookieConsent("analytics")) return false;

  // Never send prices, budget, currency, nights, guest count or deposit.
  pushGoogleTagManagerEvent({
    event,
    landing_group: landingGroup,
    ad_group_id: String(landingGroup).padStart(2, "0"),
    language: locale,
    page_language: locale,
    offer_count: offerCount,
    cta_position: "article_body",
    placement: "affordable_villa_budget_calculator",
  });
  return true;
}

const contactUrls: Record<BlogLocale, string> = {
  tr: "/tr/iletisim", en: "/en/contact", de: "/de/kontakt", ru: "/ru/kontakty",
};
const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

const inputClassName = "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-sm text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-invalid:border-red-700";
const actionClassName = "inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

export default function AffordableVillaBudgetCalculator({
  locale,
  landingGroup = 17,
}: Props) {
  const t = useTranslations("AffordableVillaBudgetCalculator");
  const id = useId();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [attempted, setAttempted] = useState(false);
  const [result, setResult] = useState<Calculation | null>(null);
  const [changed, setChanged] = useState(false);
  const tracked = useRef({ calculated: false, compared: false });
  const validation = validateAndCalculate(values);
  const errors: ValidationErrors = attempted ? validation.errors : {};

  const formatter = new Intl.NumberFormat(locale, {
    style: "currency", currency: values.currency,
    currencyDisplay: "code", minimumFractionDigits: 2, maximumFractionDigits: 2,
  });
  const money = (minor: number) => formatter.format(minor / 100);
  const contactHref = `${contactUrls[locale]}?source=commercial-blog&landingGroup=${String(landingGroup).padStart(2, "0")}#contactForm`;
  const offerCount = result ? result.second ? 2 : 1 : 0;

  function updateValues(next: (previous: FormValues) => FormValues) {
    if (result) setChanged(true);
    setResult(null);
    setValues(next);
  }

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAttempted(true);
    const calculated = validation.result;
    setResult(calculated);
    setChanged(false);

    if (!calculated) {
      // aria-invalid may not have rendered yet on the first submit.
      const firstKey = Object.keys(validation.errors)[0];
      const target = document.getElementById(`${id}-${firstKey}`);
      target?.focus();
      return;
    }

    // Fire once per calculation session, never on keystrokes or invalid input.
    if (!tracked.current.calculated) {
      tracked.current.calculated = trackBudgetEvent("villa_budget_calculate", landingGroup, locale, calculated.second ? 2 : 1);
    }
    if (calculated.second && !tracked.current.compared) {
      tracked.current.compared = trackBudgetEvent("villa_budget_compare", landingGroup, locale, 2);
    }
  }

  function reset() {
    setValues(initialValues());
    setResult(null);
    setAttempted(false);
    setChanged(false);
    tracked.current = { calculated: false, compared: false };
  }

  function renderField(
    name: string,
    label: string,
    value: string,
    onChange: (value: string) => void,
    required: boolean,
    integer = false,
  ) {
    const fieldId = `${id}-${name}`;
    const error = errors[name];
    return (
      <div className="min-w-0">
        <label htmlFor={fieldId} className="mb-2 block text-sm font-medium">
          {label}
          {!required && <span className="ml-1 text-xs font-normal text-text-body">({t("optional")})</span>}
        </label>
        <input
          id={fieldId}
          type="text"
          inputMode={integer ? "numeric" : "decimal"}
          required={required}
          autoComplete="off"
          spellCheck={false}
          maxLength={integer ? 16 : 20}
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : integer ? undefined : `${id}-money-help`}
          className={inputClassName}
        />
        {error && <p id={`${fieldId}-error`} className="mt-1 text-xs text-red-800">{t(`errors.${error}`)}</p>}
      </div>
    );
  }

  function renderOffer(key: "first" | "second") {
    return (
      <fieldset className="min-w-0 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <legend className="px-2 text-sm font-semibold">{t(key === "first" ? "offerA" : "offerB")}</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {OFFER_FIELDS.map((field) => (
            <div key={field}>
              {renderField(
                `${key}.${field}`,
                t(`fields.${field}`),
                values[key][field],
                (value) => updateValues((previous) => ({
                  ...previous,
                  [key]: { ...previous[key], [field]: value },
                })),
                field === "accommodation",
              )}
            </div>
          ))}
        </div>
      </fieldset>
    );
  }

  const comparison = result?.second ? compareOffers(result.first, result.second) : null;

  function resultRows(offer: OfferResult) {
    return [
      { key: "accommodationTotal", value: money(offer.accommodationTotal) },
      { key: "total", value: money(offer.total) },
      { key: offer.balance < 0 ? "overBudget" : "remainingBudget", value: money(Math.abs(offer.balance)) },
      { key: "perNight", value: money(offer.perNight) },
      { key: "perGuest", value: money(offer.perGuest) },
      { key: "deposit", value: money(offer.deposit) },
      { key: "totalWithDeposit", value: money(offer.totalWithDeposit) },
    ] as const;
  }

  function renderResult(offer: OfferResult, label: string) {
    return (
      <div className="min-w-0 rounded-md border border-[#e2d9c9] bg-white p-4 sm:p-5">
        <h4 className="mb-3 text-sm font-semibold">{label}</h4>
        <dl className="divide-y divide-[#e2d9c9]">
          {resultRows(offer).map(({ key, value }) => (
            <div key={key} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 py-3">
              <dt className={key === "total" ? "text-sm font-semibold" : "text-xs text-text-body"}>{t(`results.${key}`)}</dt>
              <dd className={`break-words text-right text-sm font-semibold tabular-nums ${key === "overBudget" ? "text-red-800" : key === "remainingBudget" ? "text-green-800" : "text-brand-dark"}`}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <h3 id={`${id}-title`} className="font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">{t("title")}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>

      <form noValidate onSubmit={calculate} className="mt-6 space-y-5">
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold">{t("tripLabel")}</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor={`${id}-currency`} className="mb-2 block text-sm font-medium">{t("currency")}</label>
              <select id={`${id}-currency`} value={values.currency} onChange={(event) => {
                const currency = event.currentTarget.value as Currency;
                if (CURRENCIES.includes(currency)) updateValues((previous) => ({ ...previous, currency }));
              }} className={inputClassName} aria-describedby={`${id}-currency-help`}>
                {CURRENCIES.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
              </select>
            </div>
            {renderField("budget", t("budget"), values.budget, (budget) => updateValues((previous) => ({ ...previous, budget })), true)}
            {renderField("nights", t("nights"), values.nights, (nights) => updateValues((previous) => ({ ...previous, nights })), true, true)}
            {renderField("guests", t("guests"), values.guests, (guests) => updateValues((previous) => ({ ...previous, guests })), true, true)}
          </div>
          <p id={`${id}-currency-help`} className="mt-3 text-xs leading-relaxed text-text-body">{t("currencyHelp")}</p>
          <p id={`${id}-money-help`} className="mt-2 text-xs leading-relaxed text-text-body">{t("moneyHelp")}</p>
          <p className="mt-2 text-xs leading-relaxed text-text-body">{t("guestsHelp")}</p>
        </fieldset>

        <p className="text-sm leading-relaxed text-text-body">{t("offerHelp")}</p>

        <div className={`grid gap-4 ${values.compare ? "xl:grid-cols-2" : ""}`}>
          {renderOffer("first")}
          {values.compare && renderOffer("second")}
        </div>

        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
          <input type="checkbox" checked={values.compare} onChange={(event) => {
            const compare = event.currentTarget.checked;
            updateValues((previous) => ({ ...previous, compare }));
          }} className="size-4 shrink-0 accent-brand-dark" />
          {t("compareToggle")}
        </label>

        <p className="text-xs leading-relaxed text-text-body">{t("depositHelp")}</p>

        <div className="flex flex-wrap gap-3">
          <button type="submit" className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}>
            {t(values.compare ? "compareAction" : "calculateAction")}
          </button>
          <button type="button" onClick={reset} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>
            {t("resetAction")}
          </button>
        </div>
        <p role="status" aria-atomic="true" className="text-sm">
          {attempted && Object.keys(errors).length > 0 ? (
            <span className="text-red-800">{t("invalidForm")}</span>
          ) : changed ? (
            <span className="text-text-body">{t("changed")}</span>
          ) : null}
        </p>
      </form>

      <div role="status" aria-live="polite" aria-atomic="true">
        {result && (
          <div className="mt-6 space-y-4">
            <h4 className="font-serif text-2xl font-normal">{t("resultsTitle")}</h4>
            {parsePositiveInteger(values.nights) === 1 && (
              <p className="rounded-md border border-[#d7bc87] bg-[#fff6e3] p-3 text-sm leading-relaxed">
                {t("minimumStay")}
              </p>
            )}
            <div className={`grid gap-4 ${result.second ? "xl:grid-cols-2" : ""}`}>
              {renderResult(result.first, t("offerA"))}
              {result.second && renderResult(result.second, t("offerB"))}
            </div>
            {comparison && (
              <p className="rounded-md border border-[#e2d9c9] bg-white/70 p-4 text-sm font-medium leading-relaxed">
                {comparison.winner === "equal"
                  ? t("equal")
                  : t("cheaper", { offer: t(comparison.winner === "first" ? "offerA" : "offerB"), difference: money(comparison.difference) })}
              </p>
            )}
            <p className="text-xs leading-relaxed text-text-body">{t("resultsHelp")}</p>
          </div>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-text-body">{t("disclaimer")}</p>
      <noscript><p className="mt-3 text-sm text-text-body">{t("noScript")}</p></noscript>

      <div className="mt-5 flex flex-wrap gap-3">
        <a href={contactHref} onClick={() => trackBudgetEvent("villa_contact_click", landingGroup, locale, offerCount)} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}>
          {t("contactAction")} <span aria-hidden="true">↗</span>
        </a>
        <a href={calendarUrls[locale]} target="_blank" rel="noopener noreferrer" onClick={() => trackBudgetEvent("booking_calendar_click", landingGroup, locale, offerCount)} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>
          {t("calendarAction")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
