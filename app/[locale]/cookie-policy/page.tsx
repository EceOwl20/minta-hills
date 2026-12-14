import { hasLocale } from "next-intl";
import {
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";

import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { createPageMetadata } from "@/lib/metadata";

import CookieSettingsButton from "@/components/common/CookieSettingsButton";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

const connexeasePrivacyUrls: Record<Locale, string> = {
  tr: "https://connexease.com/tr/gizlilik-sozlesmesi",
  en: "https://connexease.com/en/privacy-policy",
  de: "https://connexease.com/en/privacy-policy",
  ru: "https://connexease.com/en/privacy-policy",
};

export function generateMetadata({ params }: Props) {
  return createPageMetadata({
    params,
    pathname: "/cookie-policy",
    image: "/images/exteriors/banner-header.jpg",
  });
}

const sectionClassName = `
  space-y-4 border-t border-brand-dark/15
  pt-7 md:pt-9
`;

const headingClassName = `
  text-xl font-medium text-brand-dark
  md:text-2xl
`;

const paragraphClassName = `
  text-[13px] leading-[1.9]
  text-text-body md:text-[14px]
`;

export default async function CookiePolicyPage({
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("CookiePolicy");
  const tConsent = await getTranslations("CookieConsent");

  const cookies = [
    {
      name: "minta-hills:cookie-consent:v3",
      provider: "Minta Hills",
      technology: "LocalStorage",
      category: tConsent("necessaryTitle"),
      purpose: t("consentStoragePurpose"),
      duration: t("consentStorageDuration"),
    },
    {
      name: "minta-hills-assistant-auto-opened",
      provider: "Minta Hills",
      technology: "SessionStorage",
      category: tConsent("functionalTitle"),
      purpose: t("assistantStoragePurpose"),
      duration: t("sessionDuration"),
    },
    {
      name: "_ga",
      provider: "Google Analytics",
      technology: t("firstPartyCookie"),
      category: tConsent("analyticsTitle"),
      purpose: t("gaPurpose"),
      duration: t("analyticsDuration"),
    },
    {
      name: "_ga_*",
      provider: "Google Analytics",
      technology: t("firstPartyCookie"),
      category: tConsent("analyticsTitle"),
      purpose: t("gaSessionPurpose"),
      duration: t("analyticsDuration"),
    },
  ];

  return (
    <main
      id="main"
      className="bg-brand-paper text-brand-dark"
    >
      {/* Page heading */}
      <section
        className="
          px-6 pb-10 pt-32
          text-center
          md:px-10 md:pb-14 md:pt-40
          lg:pt-44
        "
      >
        <div className="mx-auto max-w-[850px]">
          <p
            className="
              mb-4 text-[10px] font-medium
              tracking-[0.24em]
            "
          >
            MINTA HILLS
          </p>

          <h1
            className="
              text-4xl font-medium leading-tight
              md:text-5xl lg:text-6xl
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {t("title")}
          </h1>

          <p
            className={`
              ${paragraphClassName}
              mx-auto mt-5 max-w-[680px]
            `}
          >
            {t("intro")}
          </p>
        </div>
      </section>

      {/* Policy content */}
      <div
        className="
          mx-auto w-full max-w-[1100px]
          space-y-9 px-6 pb-16
          md:space-y-12 md:px-10 md:pb-24
        "
      >
        {/* Data controller */}
        <section className={sectionClassName}>
          <h2 className={headingClassName}>
            {t("controllerTitle")}
          </h2>

          <p className={paragraphClassName}>
            {t("controllerDescription")}
          </p>
        </section>

        {/* About cookies */}
        <section className={sectionClassName}>
          <h2 className={headingClassName}>
            {t("aboutTitle")}
          </h2>

          <p className={paragraphClassName}>
            {t("aboutDescription")}
          </p>
        </section>

        {/* Cookie categories */}
        <section className={sectionClassName}>
          <h2 className={headingClassName}>
            {t("categoriesTitle")}
          </h2>

          <div
            className="
              divide-y divide-brand-dark/15
              border border-brand-dark/15
              bg-white
            "
          >
            <div className="space-y-2 p-5 md:p-6">
              <h3 className="text-sm font-semibold">
                {tConsent("necessaryTitle")}
              </h3>

              <p className={paragraphClassName}>
                {t("necessaryDescription")}
              </p>
            </div>

            <div className="space-y-2 p-5 md:p-6">
              <h3 className="text-sm font-semibold">
                {tConsent("functionalTitle")}
              </h3>

              <p className={paragraphClassName}>
                {t("functionalDescription")}
              </p>
            </div>

            <div className="space-y-2 p-5 md:p-6">
              <h3 className="text-sm font-semibold">
                {tConsent("analyticsTitle")}
              </h3>

              <p className={paragraphClassName}>
                {t("analyticsDescription")}
              </p>
            </div>

            <div className="space-y-2 p-5 md:p-6">
              <h3 className="text-sm font-semibold">
                {tConsent("advertisingTitle")}
              </h3>

              <p className={paragraphClassName}>
                {t("advertisingDescription")}
              </p>
            </div>
          </div>
        </section>

        {/* Cookie inventory */}
        <section className={sectionClassName}>
          <h2
            id="cookie-inventory-title"
            className={headingClassName}
          >
            {t("inventoryTitle")}
          </h2>

          <p className={paragraphClassName}>
            {t("inventoryDescription")}
          </p>

          <div
            role="region"
            aria-labelledby="cookie-inventory-title"
            tabIndex={0}
            className="
              overflow-x-auto
              border border-brand-dark/15
              bg-white
              focus-visible:outline
              focus-visible:outline-brand-dark
            "
          >
            <table
              className="
                w-full min-w-[850px]
                border-collapse text-left
                text-[12px] leading-[1.7]
              "
            >
              <thead
                className="
                  bg-brand-dark text-white
                "
              >
                <tr>
                  {[
                    "tableName",
                    "tableProvider",
                    "tableTechnology",
                    "tableCategory",
                    "tablePurpose",
                    "tableDuration",
                  ].map((key) => (
                    <th
                      key={key}
                      scope="col"
                      className="
                        px-4 py-4
                        text-[11px] font-semibold
                      "
                    >
                      {t(key)}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-brand-dark/10">
                {cookies.map((cookie) => (
                  <tr
                    key={cookie.name}
                    className="align-top"
                  >
                    <th
                      scope="row"
                      className="
                        max-w-[190px]
                        break-all px-4 py-4
                        font-medium
                      "
                    >
                      {cookie.name}
                    </th>

                    <td className="px-4 py-4">
                      {cookie.provider}
                    </td>

                    <td className="px-4 py-4">
                      {cookie.technology}
                    </td>

                    <td className="px-4 py-4">
                      {cookie.category}
                    </td>

                    <td className="px-4 py-4">
                      {cookie.purpose}
                    </td>

                    <td className="px-4 py-4">
                      {cookie.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] leading-relaxed text-text-body">
            {t("durationNote")}
          </p>
        </section>

        {/* Third-party services */}
        <section className={sectionClassName}>
          <h2 className={headingClassName}>
            {t("thirdPartyTitle")}
          </h2>

          <p className={paragraphClassName}>
            {t("googleDescription")}
          </p>

          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block text-[13px]
              underline underline-offset-4
              transition-opacity hover:opacity-70
            "
          >
            {t("googlePrivacy")}
          </a>

          <p className={paragraphClassName}>
            {t("connexeaseDescription")}
          </p>

          <a
            href={connexeasePrivacyUrls[locale]}
            target="_blank"
            rel="noopener noreferrer"
            className="
              inline-block text-[13px]
              underline underline-offset-4
              transition-opacity hover:opacity-70
            "
          >
            {t("connexeasePrivacy")}
          </a>

          <p className={paragraphClassName}>
            {t("externalServicesDescription")}
          </p>
        </section>

        {/* Cookie preferences */}
        <section className={sectionClassName}>
          <h2 className={headingClassName}>
            {t("manageTitle")}
          </h2>

          <p className={paragraphClassName}>
            {t("manageDescription")}
          </p>

          <p className={paragraphClassName}>
            {t("browserDescription")}
          </p>

          <CookieSettingsButton
            className="
              inline-flex min-h-[42px]
              cursor-pointer items-center
              justify-center rounded-full
              border border-brand-dark
              bg-brand-dark px-6 py-3

              text-[11px] font-medium
              tracking-wider text-white

              transition-colors duration-200
              hover:bg-transparent
              hover:text-brand-dark

              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-brand-dark

              motion-reduce:transition-none
            "
          />
        </section>

        {/* Contact */}
        <section className={sectionClassName}>
          <h2 className={headingClassName}>
            {t("contactTitle")}
          </h2>

          <p className={paragraphClassName}>
            {t("contactDescription")}
          </p>

          <Link
            href="/contact"
            className="
              inline-block text-[13px] font-medium
              underline underline-offset-4
              transition-opacity hover:opacity-70
            "
          >
            {t("contactLink")}
          </Link>
        </section>
      </div>
    </main>
  );
}
