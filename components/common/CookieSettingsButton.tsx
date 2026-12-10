"use client";

import { useTranslations } from "next-intl";

import { openCookiePreferences } from "@/lib/cookieConsent";

type Props = {
  className?: string;
};

export default function CookieSettingsButton({
  className,
}: Props) {
  const t = useTranslations("CookieConsent");

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={openCookiePreferences}
      className={className}
    >
      {t("cookieSettings")}
    </button>
  );
}