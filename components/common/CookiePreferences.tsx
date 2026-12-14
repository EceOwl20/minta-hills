"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import { useTranslations } from "next-intl";

import {
  acceptAllCookies,
  rejectAllCookies,
  setCookieConsent,
  type CookieConsentValue,
} from "@/lib/cookieConsent";
import { Link } from "@/i18n/navigation";

type Props = {
  consent: CookieConsentValue | null;
  onClose: () => void;
};

const actionButtonClass = `
  min-h-[40px] rounded-full
  border border-brand-dark
  bg-white px-3 py-2.5

  text-[11px] font-semibold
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

export default function CookiePreferences({
  consent,
  onClose,
}: Props) {
  const t = useTranslations("CookieConsent");

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const [functional, setFunctional] = useState(
    consent?.functional ?? false
  );

  const [analytics, setAnalytics] = useState(
    consent?.analytics ?? false
  );

  const [advertising, setAdvertising] = useState(
    consent?.advertising ?? false
  );

  // Open the native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog.open) {
        dialog.close();
      }
    };
  }, []);

  function closeDialog() {
    dialogRef.current?.close();
    onClose();
  }

  function handleAcceptAll() {
    acceptAllCookies();
    closeDialog();
  }

  function handleRejectAll() {
    rejectAllCookies();
    closeDialog();
  }

  function handleSavePreferences() {
    setCookieConsent({
      functional,
      analytics,
      advertising,
    });

    closeDialog();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cookie-preferences-title"
      aria-describedby="cookie-preferences-description"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      className="
        fixed inset-0 m-auto
        max-h-[calc(100dvh_-_32px)]
        w-[calc(100%_-_32px)] max-w-[440px]

        overflow-y-auto overscroll-contain

        border-0 border-t-2 border-brand-dark
        bg-white p-5 text-brand-dark

        shadow-[0_15px_60px_rgba(0,0,0,0.18)]
        backdrop:bg-black/40

        sm:p-6
      "
    >
      {/* Dialog heading */}
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2
          id="cookie-preferences-title"
          className="
            text-[14px] font-semibold
            leading-relaxed tracking-[0.12em]
          "
        >
          {t("preferencesTitle")}
        </h2>

        <button
          type="button"
          onClick={closeDialog}
          aria-label={t("close")}
          className="
            flex size-8 shrink-0
            items-center justify-center

            rounded-full text-xl leading-none

            transition-colors
            hover:bg-brand-dark/5

            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-brand-dark

            motion-reduce:transition-none
          "
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      {/* Preferences description */}
      <p
        id="cookie-preferences-description"
        className="
          mb-5 text-[12px]
          leading-[1.75] text-text-body
        "
      >
        {t("preferencesDescription")}
      </p>

      <Link
  href="/cookie-policy"
  onClick={closeDialog}
  className="
    inline-block text-xs
    text-current underline underline-offset-4
    transition-opacity hover:opacity-70
  "
>
  {t("cookiePolicy")}
</Link>

      {/* Cookie categories */}
      <div className="divide-y divide-brand-dark/15 border-y border-brand-dark/15">
        {/* Necessary cookies */}
        <div className="py-4">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-[12px] font-semibold">
              {t("necessaryTitle")}
            </h3>

            <span
              className="
                rounded-full bg-brand-dark/5
                px-2.5 py-1
                text-[10px] font-medium
              "
            >
              {t("alwaysActive")}
            </span>
          </div>

          <p className="text-[12px] leading-[1.7] text-text-body">
            {t("necessaryDescription")}
          </p>
        </div>

        {/* Functional cookies */}
        <div className="py-4">
          <label
            className="
              flex cursor-pointer items-start
              justify-between gap-4
            "
          >
            <span className="min-w-0">
              <span className="mb-1.5 block text-[12px] font-semibold">
                {t("functionalTitle")}
              </span>

              <span className="block text-[12px] leading-[1.7] text-text-body">
                {t("functionalDescription")}
              </span>
            </span>

            <input
              type="checkbox"
              checked={functional}
              onChange={(event) =>
                setFunctional(event.target.checked)
              }
              className="
                mt-0.5 size-5 shrink-0
                cursor-pointer
                accent-brand-dark
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-brand-dark
              "
            />
          </label>
        </div>

        {/* Analytics cookies */}
        <div className="py-4">
          <label
            className="
              flex cursor-pointer items-start
              justify-between gap-4
            "
          >
            <span className="min-w-0">
              <span className="mb-1.5 block text-[12px] font-semibold">
                {t("analyticsTitle")}
              </span>

              <span className="block text-[12px] leading-[1.7] text-text-body">
                {t("analyticsDescription")}
              </span>
            </span>

            <input
              type="checkbox"
              checked={analytics}
              onChange={(event) =>
                setAnalytics(event.target.checked)
              }
              className="
                mt-0.5 size-5 shrink-0
                cursor-pointer
                accent-brand-dark
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-brand-dark
              "
            />
          </label>
        </div>

        {/* Advertising cookies */}
        <div className="py-4">
          <label
            className="
              flex cursor-pointer items-start
              justify-between gap-4
            "
          >
            <span className="min-w-0">
              <span className="mb-1.5 block text-[12px] font-semibold">
                {t("advertisingTitle")}
              </span>

              <span className="block text-[12px] leading-[1.7] text-text-body">
                {t("advertisingDescription")}
              </span>
            </span>

            <input
              type="checkbox"
              checked={advertising}
              onChange={(event) =>
                setAdvertising(event.target.checked)
              }
              className="
                mt-0.5 size-5 shrink-0
                cursor-pointer
                accent-brand-dark
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-brand-dark
              "
            />
          </label>
        </div>
      </div>

      {/* Consent actions */}
      <div className="mt-5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleAcceptAll}
          className={actionButtonClass}
        >
          {t("accept")}
        </button>

        <button
          type="button"
          onClick={handleRejectAll}
          className={actionButtonClass}
        >
          {t("reject")}
        </button>

        <button
          type="button"
          onClick={handleSavePreferences}
          className={`
            ${actionButtonClass}
            col-span-2
          `}
        >
          {t("savePreferences")}
        </button>
      </div>
    </dialog>
  );
}
