"use client";

import {
  useId,
  useState,
  useSyncExternalStore,
} from "react";
import { useTranslations } from "next-intl";

import type { BlogLocale } from "@/data/blog";
import CommercialActionLink from "@/components/blog/CommercialActionLink";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";

type Props = {
  locale: BlogLocale;
  landingGroup?: CommercialLandingGroup;
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

const CURRENCIES = ["TRY", "EUR", "USD", "RUB"] as const;

type Currency = (typeof CURRENCIES)[number];

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6];

const defaultCurrencies: Record<BlogLocale, Currency> = {
  tr: "TRY",
  en: "EUR",
  de: "EUR",
  ru: "RUB",
};

const numberLocales: Record<BlogLocale, string> = {
  tr: "tr-TR",
  en: "en-GB",
  de: "de-DE",
  ru: "ru-RU",
};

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

function parseAmount(value: string): number | null {
  const normalized = value.trim().replace(",", ".");

  if (!/^\d+(?:\.\d+)?$/.test(normalized)) {
    return null;
  }

  const amount = Number(normalized);

  return Number.isFinite(amount) && amount >= 0
    ? amount
    : null;
}

function formatCurrency(
  amount: number,
  currency: Currency,
  locale: BlogLocale,
) {
  return new Intl.NumberFormat(numberLocales[locale], {
    style: "currency",
    currency,
    currencyDisplay: "code",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Keep calculator controls hidden until JavaScript is available.
function subscribe() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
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

const labelClassName =
  "text-[13px] font-medium text-brand-dark";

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

export default function VillaBudgetCalculator({
  locale,
  landingGroup = 7,
}: Props) {
  const t = useTranslations("VillaBudgetCalculator");

  const id = useId();

  const isHydrated = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot,
  );

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [totalAmount, setTotalAmount] = useState("");

  const [currency, setCurrency] = useState<Currency>(
    defaultCurrencies[locale],
  );

  const [guests, setGuests] = useState(2);

  const start = parseUtcDate(checkIn);
  const end = parseUtcDate(checkOut);

  const hasInvalidDate =
    (checkIn !== "" && start === null) ||
    (checkOut !== "" && end === null);

  const hasInvalidRange =
    start !== null &&
    end !== null &&
    end <= start;

  const nights =
    start !== null &&
    end !== null &&
    end > start
      ? (end - start) / MS_PER_DAY
      : null;

  const amount = parseAmount(totalAmount);

  const hasInvalidAmount =
    totalAmount.trim() !== "" && amount === null;

  const nightlyCost =
    nights !== null && amount !== null
      ? amount / nights
      : null;

  const nightlyCostPerGuest =
    nights !== null && amount !== null
      ? amount / (nights * guests)
      : null;

  const hasError =
    hasInvalidDate ||
    hasInvalidRange ||
    hasInvalidAmount;

  return (
    <section
      aria-label={t("budgetCalculator.title")}
      className="
        my-10 overflow-hidden rounded-sm
        border border-brand-dark/15
        bg-brand-dark/[0.025]
        p-5 sm:p-8 md:my-14 md:p-10
      "
    >
      {isHydrated && (
        <>
          {/* Heading */}
          <div className="max-w-[720px]">
            <p
              className="
                text-[10px] font-semibold uppercase
                tracking-[0.18em] text-brand-dark/60
              "
            >
              {t("budgetCalculator.eyebrow")}
            </p>

            <h3
              className="
                mt-3 font-serif
                text-[clamp(27px,3vw,40px)]
                font-normal leading-[1.15]
                tracking-[-0.025em] text-brand-dark
              "
            >
              {t("budgetCalculator.title")}
            </h3>

            <p
              className="
                mt-4 text-[14px] leading-relaxed
                text-text-body md:text-[16px]
              "
            >
              {t("budgetCalculator.description")}
            </p>
          </div>

          {/* Date inputs */}
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor={`${id}-check-in`}
                className={labelClassName}
              >
                {t("nightCounter.checkIn")}
              </label>

              <input
                id={`${id}-check-in`}
                type="date"
                value={checkIn}
                onChange={(event) =>
                  setCheckIn(event.target.value)
                }
                aria-invalid={
                  checkIn !== "" && start === null
                }
                aria-describedby={`${id}-result ${id}-note`}
                className={inputClassName}
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${id}-check-out`}
                className={labelClassName}
              >
                {t("nightCounter.checkOut")}
              </label>

              <input
                id={`${id}-check-out`}
                type="date"
                value={checkOut}
                onChange={(event) =>
                  setCheckOut(event.target.value)
                }
                aria-invalid={
                  hasInvalidRange ||
                  (checkOut !== "" && end === null)
                }
                aria-describedby={`${id}-result ${id}-note`}
                className={inputClassName}
              />
            </div>
          </div>

          {/* Amount, currency and guest count */}
          <div
            className="
              mt-5 grid grid-cols-1 gap-5
              sm:grid-cols-2 xl:grid-cols-3
            "
          >
            <div className="min-w-0">
              <label
                htmlFor={`${id}-amount`}
                className={labelClassName}
              >
                {t("budgetCalculator.totalAmount")}
              </label>

              <input
                id={`${id}-amount`}
                type="text"
                inputMode="decimal"
                autoComplete="off"
                maxLength={24}
                value={totalAmount}
                placeholder={t(
                  "budgetCalculator.amountPlaceholder",
                )}
                onChange={(event) =>
                  setTotalAmount(event.target.value)
                }
                aria-invalid={hasInvalidAmount}
                aria-describedby={`${id}-amount-help ${id}-result`}
                className={inputClassName}
              />

              <p
                id={`${id}-amount-help`}
                className="mt-2 text-[11px] leading-relaxed text-text-body"
              >
                {t("budgetCalculator.amountHelp")}
              </p>
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${id}-currency`}
                className={labelClassName}
              >
                {t("budgetCalculator.currency")}
              </label>

              <select
                id={`${id}-currency`}
                value={currency}
                onChange={(event) => {
                  const nextCurrency = CURRENCIES.find(
                    (item) => item === event.target.value,
                  );

                  if (nextCurrency) {
                    setCurrency(nextCurrency);
                  }
                }}
                className={inputClassName}
              >
                {CURRENCIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${id}-guests`}
                className={labelClassName}
              >
                {t("budgetCalculator.guests")}
              </label>

              <select
                id={`${id}-guests`}
                value={guests}
                onChange={(event) => {
                  const nextGuests = Number(event.target.value);

                  if (GUEST_OPTIONS.includes(nextGuests)) {
                    setGuests(nextGuests);
                  }
                }}
                className={inputClassName}
              >
                {GUEST_OPTIONS.map((guestCount) => (
                  <option
                    key={guestCount}
                    value={guestCount}
                  >
                    {guestCount}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Live results */}
          <div
            id={`${id}-result`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={`
              mt-6 min-h-[116px] rounded-sm
              border px-5 py-6 text-center
              ${
                hasError
                  ? "border-red-800/20 bg-red-50"
                  : "border-brand-dark/10 bg-white"
              }
            `}
          >
            {hasInvalidDate || hasInvalidRange ? (
              <p className="text-[14px] font-medium leading-relaxed text-red-800">
                {hasInvalidDate
                  ? t("nightCounter.invalidDate")
                  : t("nightCounter.invalidRange")}
              </p>
            ) : nights === null ? (
              <p className="text-[14px] leading-relaxed text-text-body">
                {t("nightCounter.selectDates")}
              </p>
            ) : (
              <>
                {/* Night count */}
                <p
                  className="
                    text-[11px] font-medium uppercase
                    tracking-[0.1em] text-brand-dark/65
                  "
                >
                  {t("nightCounter.resultLabel")}
                </p>

                <p
                  className="
                    mt-2 font-serif
                    text-[clamp(32px,4vw,46px)]
                    leading-none tabular-nums text-brand-dark
                  "
                >
                  {t("nightCounter.nights", {
                    count: nights,
                  })}
                </p>

                {/* Budget results */}
                {nightlyCost !== null &&
                  nightlyCostPerGuest !== null && (
                    <div
                      className="
                        mt-6 grid grid-cols-1 gap-4
                        border-t border-brand-dark/10 pt-6
                        sm:grid-cols-2
                      "
                    >
                      <div
                        className="
                          min-w-0 rounded-sm
                          bg-brand-dark/[0.035] p-5
                        "
                      >
                        <p
                          className="
                            text-[11px] font-medium uppercase
                            tracking-[0.08em] text-brand-dark/65
                          "
                        >
                          {t("budgetCalculator.nightlyCost")}
                        </p>

                        <p
                          className="
                            mt-3 break-words font-serif
                            text-[clamp(25px,3vw,38px)]
                            leading-tight tabular-nums text-brand-dark
                          "
                        >
                          {formatCurrency(
                            nightlyCost,
                            currency,
                            locale,
                          )}
                        </p>
                      </div>

                      <div
                        className="
                          min-w-0 rounded-sm
                          bg-brand-dark/[0.035] p-5
                        "
                      >
                        <p
                          className="
                            text-[11px] font-medium uppercase
                            tracking-[0.08em] text-brand-dark/65
                          "
                        >
                          {t(
                            "budgetCalculator.nightlyCostPerGuest",
                          )}
                        </p>

                        <p
                          className="
                            mt-3 break-words font-serif
                            text-[clamp(25px,3vw,38px)]
                            leading-tight tabular-nums text-brand-dark
                          "
                        >
                          {formatCurrency(
                            nightlyCostPerGuest,
                            currency,
                            locale,
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                {!hasInvalidAmount && amount === null && (
                  <p className="mt-4 text-[13px] leading-relaxed text-text-body">
                    {t("budgetCalculator.enterAmount")}
                  </p>
                )}
              </>
            )}

            {hasInvalidAmount && (
              <p className="mt-3 text-[13px] font-medium leading-relaxed text-red-800">
                {t("budgetCalculator.invalidAmount")}
              </p>
            )}
          </div>

          {/* Disclaimers */}
          <div
            id={`${id}-note`}
            className="
              mt-4 space-y-2 text-[12px]
              leading-relaxed text-text-body md:text-[13px]
            "
          >
            <p>{t("budgetCalculator.disclaimer")}</p>

            <p>{t("budgetCalculator.currencyNote")}</p>

            <p>{t("budgetCalculator.guestNote")}</p>
          </div>
        </>
      )}

      {/* Booking calendar remains available without JavaScript */}
      <CommercialActionLink
        href={calendarUrls[locale]}
        eventName="booking_calendar_click"
        landingGroup={landingGroup}
        locale={locale}
        ctaPosition="article_body"
        className={calendarClassName}
      >
        {t("budgetCalculator.calendarAction")}

        <span aria-hidden="true" className="shrink-0">
          ↗
        </span>
      </CommercialActionLink>
    </section>
  );
}