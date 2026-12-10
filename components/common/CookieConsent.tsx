"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

import {
  COOKIE_PREFERENCES_EVENT,
  acceptAllCookies,
  rejectAllCookies,
  getCookieConsent,
  getServerCookieConsentSnapshot,
  subscribeToCookieConsent,
  type CookieConsentSnapshot,
} from "@/lib/cookieConsent";

import CookiePreferences from "./CookiePreferences";

const actionButtonClass = `
  min-h-[36px] rounded-full
  border border-brand-dark
  bg-white px-3 py-2

  text-[10px] font-semibold
  leading-relaxed tracking-[0.06em]
  text-brand-dark

  transition-colors duration-200
  hover:bg-brand-dark hover:text-white

  focus-visible:outline
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-brand-dark

  motion-reduce:transition-none
`;

export default function CookieConsent() {
  const t = useTranslations("CookieConsent");

  const [preferencesOpen, setPreferencesOpen] =
    useState(false);

  const consent =
    useSyncExternalStore<CookieConsentSnapshot>(
      subscribeToCookieConsent,
      getCookieConsent,
      getServerCookieConsentSnapshot
    );

  // Allow cookie preferences to be opened from
  // other components, such as the footer.
  useEffect(() => {
    function handleOpenPreferences() {
      setPreferencesOpen(true);
    }

    window.addEventListener(
      COOKIE_PREFERENCES_EVENT,
      handleOpenPreferences
    );

    return () => {
      window.removeEventListener(
        COOKIE_PREFERENCES_EVENT,
        handleOpenPreferences
      );
    };
  }, []);

  // Wait until the client preference is available.
  if (consent === "pending") {
    return null;
  }

  return (
    <>
      {/* Initial cookie notice */}
      {consent === null && (
        <aside
          aria-labelledby="cookie-consent-title"
          aria-describedby="cookie-consent-description"
          className="
            fixed bottom-3 left-3 z-[120]
            w-[calc(100%_-_24px)] max-w-[320px]

            border-t-2 border-brand-dark
            bg-white px-4 pb-[15px] pt-[14px]
            text-brand-dark

            shadow-[0_10px_30px_rgba(0,0,0,0.14)]

            md:bottom-[18px] md:left-[18px]
          "
        >
          {/* Cookie notice heading */}
          <h2
            id="cookie-consent-title"
            className="
              mb-[6px] text-[11px] font-semibold
              leading-relaxed tracking-[0.16em]
            "
          >
            {t("title")}
          </h2>

          {/* Description */}
          <p
            id="cookie-consent-description"
            className="
              mb-[6px] text-[12px]
              font-normal leading-[1.65]
              text-text-body
            "
          >
            {t("description")}
          </p>

          <Link
  href="/cookie-policy"
  className="
    inline-block text-[11px]
    text-current underline underline-offset-4
    transition-opacity hover:opacity-70
  "
>
  {t("cookiePolicy")}
</Link>

          {/* Consent actions */}
          <div className="grid grid-cols-2 gap-1.5 mt-3.5">
            <button
              type="button"
              onClick={() => acceptAllCookies()}
              className={actionButtonClass}
            >
              {t("accept")}
            </button>

            <button
              type="button"
              onClick={() => rejectAllCookies()}
              className={actionButtonClass}
            >
              {t("reject")}
            </button>

            {/* Manage cookie preferences */}
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setPreferencesOpen(true)}
              className={`
                ${actionButtonClass}
                col-span-2
              `}
            >
              {t("managePreferences")}
            </button>
          </div>
        </aside>
      )}

      {/* Cookie preferences dialog */}
      {preferencesOpen && (
        <CookiePreferences
          consent={consent}
          onClose={() => setPreferencesOpen(false)}
        />
      )}
    </>
  );
}