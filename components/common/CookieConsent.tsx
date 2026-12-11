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

  lg:px-5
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
    fixed inset-x-0 bottom-0 z-[120]
    w-full

    border-t-2 border-brand-dark
    bg-white/40 backdrop-blur-sm
    text-brand-dark

    shadow-[0_-6px_30px_rgba(0,0,0,0.12)]
  "
>
       <div
  className="
    mx-auto flex w-full max-w-[1900px]
    flex-col gap-3

    px-4 pt-3
    pb-[calc(12px+env(safe-area-inset-bottom))]

    sm:px-6

    lg:flex-row lg:items-center
    lg:justify-between lg:gap-8
    lg:px-[7%]
  "
>
            {/* Cookie notice content */}
           <div className="min-w-0 flex-1 text-center lg:text-left">
              {/* Cookie notice heading */}
              <h2
                id="cookie-consent-title"
                className="
                  mb-1 text-[12px] font-semibold
                  leading-relaxed tracking-[0.16em]
                "
              >
                {t("title")}
              </h2>

              {/* Description */}
              <p
                id="cookie-consent-description"
                className="
                  mb-1 text-[12px] lg:text-[14px]
                  font-normal leading-[1.4]
                  text-text-body
                "
              >
                {t("description")} {" "} <Link
                href="/cookie-policy"
                className="
                  inline-block text-[12px] lg:text-[14px]
                  text-current underline underline-offset-3
                  transition-opacity hover:opacity-70
                "
              >
                {t("cookiePolicy")}
              </Link>
              </p>

              
            </div>

            {/* Consent actions */}
           <div
  className="
    grid w-full grid-cols-2 gap-2

    sm:grid-cols-3

    lg:flex lg:w-auto lg:shrink-0
    lg:items-center lg:gap-2
    lg:max-w-[45%]
  "
>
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
                  col-span-2 sm:col-span-1
                `}
              >
                {t("managePreferences")}
              </button>
            </div>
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