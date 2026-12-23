import { getTranslations } from "next-intl/server";

import { siteConfig } from "@/data/site";

export default async function BookingSection() {
  const t = await getTranslations("BookingSection");

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="
        grid grid-cols-1 items-center
        gap-[45px] bg-[#dedbd4]
        px-6 py-[72px] text-brand-dark
        lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]
        lg:gap-0 lg:px-[7%] lg:py-[95px] text-center md:text-start
      "
    >
      {/* Section content */}
      <div className="min-w-0">
        <p
          className="
            mb-6 text-[11px] font-semibold
            leading-relaxed tracking-[0.16em]
            text-text-label
          "
        >
          {t("eyebrow")}
        </p>

        <h2
          id="booking-heading"
          className="
            font-sans font-light
            text-[clamp(32px,7vw,38px)]
            leading-none tracking-[-0.035em]
            text-brand-dark

            lg:text-[clamp(40px,4vw,62px)]
          "
        >
          {t("title")}

          <br />

          {t("subtitle")}
        </h2>
      </div>

      {/* Reservation and contact */}
      <div
        className="
          flex min-w-0 flex-col md:items-start
          border-t border-black/20 pt-[35px]

          lg:border-t-0 lg:border-l
          lg:pl-[12%] lg:pt-0 text-center md:text-start items-center
        "
      >
        {/* Contact label */}
        <p
          className="
            mb-4 text-[11px] font-normal
            leading-relaxed tracking-[0.16em]
          "
        >
          {t("contactLabel")}
        </p>

        {/* Phone number */}
        <a
          href={siteConfig.phone.href}
          className="
            font-serif text-[30px]
            font-normal leading-tight
            tracking-[-0.02em]
            text-brand-dark
            transition-opacity duration-200
            hover:opacity-70

            lg:text-[32px]
          "
        >
          {siteConfig.phone.display}
        </a>

      </div>
    </section>
  );
}
