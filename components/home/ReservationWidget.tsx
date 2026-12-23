"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";

import {
  buildReservationUrl,
  getLocalDateInputValue,
} from "@/lib/reservation";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent, trackBookingClick } from "@/lib/googleTagManager";
import { getCommercialBlogTracking } from "@/data/commercialBlogTracking";

const MIN_ADULTS = 1;
const MAX_GUESTS = 6;
const CHILD_AGES = Array.from({ length: 13 }, (_, age) => age);

type LuxuryVillaCategory = "corner" | "standard" | "promo";

type Props = {
  contactHref?: string;
  landingGroup?: number;
};

function CounterButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="
        inline-flex size-8 items-center justify-center
        rounded-full text-[18px] font-light
        text-brand-dark transition-colors duration-200
        hover:bg-black/5 disabled:cursor-not-allowed
        disabled:text-black/25
        focus-visible:outline-offset-1
        motion-reduce:transition-none
      "
    >
      {children}
    </button>
  );
}

export default function ReservationWidget({
  contactHref,
  landingGroup,
}: Props = {}) {
  const t = useTranslations("ReservationWidget");
  const locale = useLocale();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [childAges, setChildAges] = useState<string[]>([]);
  const [villaCategory, setVillaCategory] = useState<
    LuxuryVillaCategory | ""
  >("");
  const [error, setError] = useState("");

  const totalGuests = adults + children;
const isGuestLimitReached = totalGuests >= MAX_GUESTS;

  const today = getLocalDateInputValue();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (
      (checkIn && checkIn < today) ||
      (checkOut && checkOut < today)
    ) {
      setError(t("pastDateError"));
      return;
    }

    if (Boolean(checkIn) !== Boolean(checkOut)) {
      setError(t("datePairError"));
      return;
    }

    if (checkIn && checkOut && checkOut <= checkIn) {
      setError(t("dateOrderError"));
      return;
    }

    if (children > 0 && childAges.some((age) => age === "")) {
      setError(t("childAgeError"));
      return;
    }

    setError("");

if (!contactHref) {
  trackBookingClick(locale, "reservation_widget", landingGroup);
} else if (landingGroup && hasCookieConsent("analytics")) {
  const tracking = getCommercialBlogTracking(landingGroup);

  const eventName =
    tracking && tracking.eventName !== "booking_click"
      ? tracking.eventName
      : "availability_contact_click";

  pushGoogleTagManagerEvent({
    event: eventName,
    landing_group: landingGroup,
    language: locale,
    ad_group_id: String(landingGroup).padStart(2, "0"),
    page_language: locale,
    cta_position: "reservation_widget",

    ...(tracking?.enhancedTracking
      ? { placement: "reservation_widget" }
      : {}),
  });
}

    if (contactHref) {
      const contactUrl = new URL(contactHref, window.location.origin);

      contactUrl.searchParams.set("source", "commercial-blog");

      if (landingGroup) {
        contactUrl.searchParams.set(
          "landingGroup",
          String(landingGroup).padStart(2, "0"),
        );
      }

      if (checkIn) contactUrl.searchParams.set("checkIn", checkIn);
      if (checkOut) contactUrl.searchParams.set("checkOut", checkOut);
      contactUrl.searchParams.set("adults", String(adults));
      contactUrl.searchParams.set("children", String(children));

      if (childAges.length > 0) {
        contactUrl.searchParams.set("childAges", childAges.join(","));
      }

      if (landingGroup === 3 && villaCategory) {
        contactUrl.searchParams.set("villaCategory", villaCategory);
      }

      contactUrl.hash = "contactForm";
      window.location.assign(contactUrl.toString());
      return;
    }

    const reservationUrl = buildReservationUrl(locale, {
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      adults,
      children,
      childAges: childAges.map(Number),
    });

    window.open(
      reservationUrl,
      "_blank",
      "noopener"
    );
  }

  return (
    <section
      aria-label={t("label")}
      className="
        relative z-30 border-b border-black/10
        bg-[#f2f0eb] text-brand-dark
        shadow-[0_12px_32px_rgba(21,21,21,0.06)]
      "
    >
      <form
        onSubmit={handleSubmit}
        className="
          mx-auto grid w-full max-w-[1500px]
          grid-cols-1 px-5 py-5
          sm:grid-cols-2 sm:px-6
          lg:grid-cols-[1.2fr_1.2fr_0.78fr_0.78fr_1.25fr]
          lg:px-[3%] lg:py-0 items-center justify-center
        "
      >
        <h2 className="sr-only">{t("label")}</h2>

        <label
          className="
            flex min-h-[78px] items-center gap-5
            border-b border-black/10 py-3
            sm:border-r sm:pr-6
            lg:min-h-[96px] lg:border-b-0 lg:px-7
          "
        >
          <span className="shrink-0 text-[10px] font-semibold tracking-[0.13em]">
            {t("checkIn")}
          </span>
          <input
            type="date"
            name="checkin"
            min={today}
            value={checkIn}
            onChange={(event) => {
              const nextCheckIn = event.target.value;

              if (nextCheckIn && nextCheckIn < today) {
                setError(t("pastDateError"));
                return;
              }

              setCheckIn(nextCheckIn);

              if (checkOut && checkOut <= nextCheckIn) {
                setCheckOut("");
              }

              setError("");
            }}
            className="
              min-w-0 flex-1 bg-transparent
              font-sans text-[12px] font-normal
              tracking-[0.02em] text-text-body
              outline-none [color-scheme:light]
            "
          />
        </label>

        <label
          className="
            flex min-h-[78px] items-center gap-5
            border-b border-black/10 py-3
            sm:pl-6
            lg:min-h-[96px] lg:border-r lg:border-b-0
            lg:px-7
          "
        >
          <span className="shrink-0 text-[10px] font-semibold tracking-[0.13em]">
            {t("checkOut")}
          </span>
          <input
            type="date"
            name="checkout"
            min={checkIn || today}
            value={checkOut}
            onChange={(event) => {
              const nextCheckOut = event.target.value;
              const minimumCheckOut = checkIn || today;

              if (nextCheckOut && nextCheckOut < minimumCheckOut) {
                setError(
                  nextCheckOut < today
                    ? t("pastDateError")
                    : t("dateOrderError")
                );
                return;
              }

              setCheckOut(nextCheckOut);
              setError("");
            }}
            className="
              min-w-0 flex-1 bg-transparent
              font-sans text-[12px] font-normal
              tracking-[0.02em] text-text-body
              outline-none [color-scheme:light]
            "
          />
        </label>

        <div
          className="
            flex min-h-[78px] items-center justify-between
            border-b border-r border-black/10 py-3 pr-3
            sm:px-5
            lg:min-h-[96px] lg:border-b-0
          "
        >
          <span className="text-[10px] font-semibold tracking-[0.13em]">
            {t("adults")}
          </span>
          <div className="flex items-center gap-1">
            <CounterButton
              label={t("decreaseAdults")}
              disabled={adults <= MIN_ADULTS}
              onClick={() =>
                setAdults((current) =>
                  Math.max(MIN_ADULTS, current - 1)
                )
              }
            >
              −
            </CounterButton>
            <output
              aria-label={t("adultCount", { count: adults })}
              className="w-6 text-center text-[13px] tabular-nums"
            >
              {adults}
            </output>
           <CounterButton
  label={t("increaseAdults")}
  disabled={isGuestLimitReached}
  onClick={() =>
    setAdults((current) =>
      Math.min(MAX_GUESTS - children, current + 1)
    )
  }
>
  +
</CounterButton>
          </div>
        </div>

        <div
          className="
            flex min-h-[78px] items-center justify-between
            border-b border-black/10 py-3 pl-3
            sm:px-5
            lg:min-h-[96px] lg:border-r lg:border-b-0
          "
        >
          <span className="text-[10px] font-semibold tracking-[0.13em]">
            {t("children")}
          </span>
          <div className="flex items-center gap-1">
            <CounterButton
              label={t("decreaseChildren")}
              disabled={children <= 0}
              onClick={() => {
                const next = Math.max(0, children - 1);
                setChildren(next);
                setChildAges((ages) => ages.slice(0, next));
                setError("");
              }}
            >
              −
            </CounterButton>
            <output
              aria-label={t("childCount", { count: children })}
              className="w-6 text-center text-[13px] tabular-nums"
            >
              {children}
            </output>
           <CounterButton
  label={t("increaseChildren")}
  disabled={isGuestLimitReached}
  onClick={() => {
    if (isGuestLimitReached) return;

    setChildren((current) => current + 1);
    setChildAges((ages) => [...ages, ""]);
    setError("");
  }}
>
  +
</CounterButton>
          </div>
        </div>

        {children > 0 && (
          <fieldset
            className="
              flex flex-wrap items-center gap-x-5 gap-y-3
              border-t border-black/10 py-4
              sm:col-span-2 lg:col-span-5 lg:px-7
            "
          >
            <legend className="sr-only">{t("childAges")}</legend>
            <span
              aria-hidden="true"
              className="text-[10px] font-semibold tracking-[0.13em]"
            >
              {t("childAges")}
            </span>

            {childAges.map((age, index) => (
              <label key={index} className="flex items-center gap-2">
                <span className="text-[10px] text-text-body">
                  {t("childAge", { number: index + 1 })}
                </span>
                <select
                  value={age}
                  onChange={(event) => {
                    const nextAge = event.target.value;
                    setChildAges((current) =>
                      current.map((item, itemIndex) =>
                        itemIndex === index ? nextAge : item
                      )
                    );
                    setError("");
                  }}
                  className="
                    min-h-9 border border-black/15 bg-transparent
                    px-3 text-[11px] text-brand-dark outline-none
                    focus:border-[#a98656]
                  "
                >
                  <option value="">—</option>
                  {CHILD_AGES.map((childAge) => (
                    <option key={childAge} value={childAge}>
                      {childAge}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </fieldset>
        )}

        {contactHref && landingGroup === 3 && (
          <label
            className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-black/10 py-4 sm:col-span-2 lg:col-span-5 lg:px-7"
          >
            <span className="text-[10px] font-semibold tracking-[0.13em]">
              {t("villaCategory")}
            </span>

            <select
              name="villaCategory"
              value={villaCategory}
              onChange={(event) =>
                setVillaCategory(
                  event.target.value as LuxuryVillaCategory | "",
                )
              }
              className="min-h-9 border border-black/15 bg-transparent px-3 text-[11px] text-brand-dark outline-none focus:border-[#a98656]"
            >
              <option value="">{t("villaCategories.any")}</option>
              <option value="corner">{t("villaCategories.corner")}</option>
              <option value="standard">{t("villaCategories.standard")}</option>
              <option value="promo">{t("villaCategories.promo")}</option>
            </select>
          </label>
        )}

        <div
          className="
            flex min-h-[88px] flex-col items-center justify-center py-4
            sm:col-span-2 lg:col-span-1
            lg:min-h-[96px] lg:pl-8 
          "
        >
          <button
            type="submit"
            className="
              group inline-flex min-h-[48px] w-full
              items-center justify-between gap-5
              border border-[#1a1a19]
              bg-transparent px-4 py-3
              text-[10px] font-semibold tracking-[0.15em]
              text-[#1a1a19]
              transition-colors duration-200
                hover:bg-[#1a1a19] hover:text-white
              focus-visible:outline-[#1a1a19]
              motion-reduce:transition-none max-w-[220px] 
            "
          >
         <span>
  {t(contactHref ? "contactSubmit" : "submit")}
</span>
            <span
              aria-hidden="true"
              className="text-[16px] transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
            >
              ↗
            </span>
          </button>

          {error && (
            <p
              role="alert"
              className="mt-2 text-[10px] leading-relaxed text-red-800"
            >
              {error}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
