"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { FiLock, FiUsers, FiChevronDown } from "react-icons/fi";

import type { BlogLocale } from "@/data/blog";

type Props = {
  locale: BlogLocale;
};

const areas = [
  { id: "livingKitchen", access: "private" },
  { id: "bedrooms", access: "private" },
  { id: "bathrooms", access: "private" },
  { id: "balconies", access: "private" },
  { id: "garden", access: "shared" },
  { id: "pool", access: "shared" },
] as const;

type AreaId = (typeof areas)[number]["id"];

export default function PrivateVillaAreaSelector({
  locale,
}: Props) {
  const t = useTranslations("PrivateVillaAreaSelector");

  const id = useId();

  const [selectedArea, setSelectedArea] =
    useState<AreaId>("livingKitchen");

  const area =
    areas.find((item) => item.id === selectedArea) ?? areas[0];

  const isPrivate = area.access === "private";

  return (
    <section
      lang={locale}
      aria-labelledby={`${id}-heading`}
      className="my-8 w-full min-w-0 border border-brand-dark/15 bg-brand-dark/[0.025] p-5 md:my-10 md:p-8"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-dark/70">
        {t("eyebrow")}
      </p>

      <h3
        id={`${id}-heading`}
        className="mt-3 font-serif text-[clamp(24px,2.6vw,36px)] font-normal leading-[1.2] text-brand-dark"
      >
        {t("title")}
      </h3>

      <p className="mt-3 text-[14px] leading-relaxed text-text-body md:text-[16px]">
        {t("description")}
      </p>

      <div className="mt-6">
        <label
          htmlFor={`${id}-area`}
          className="mb-2 block text-[13px] font-medium text-brand-dark"
        >
          {t("selectLabel")}
        </label>

        <div className="relative">
          <select
            id={`${id}-area`}
            value={selectedArea}
            aria-controls={`${id}-result`}
            onChange={(event) => {
              const nextArea = areas.find(
                (item) => item.id === event.target.value
              );

              if (nextArea) {
                setSelectedArea(nextArea.id);
              }
            }}
            className="min-h-12 w-full appearance-none rounded-none border border-brand-dark/20 bg-white py-3 pl-4 pr-12 text-[15px] text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
          >
            {areas.map((item) => (
              <option key={item.id} value={item.id}>
                {t(`areas.${item.id}.label`)}
              </option>
            ))}
          </select>

          <FiChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-dark"
            size={18}
          />
        </div>
      </div>

      <div
        id={`${id}-result`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="mt-5 border border-brand-dark/10 bg-white p-5 md:p-6"
      >
        <div className="flex items-center gap-3 text-brand-dark">
          {isPrivate ? (
            <FiLock
              aria-hidden="true"
              className="shrink-0"
              size={20}
            />
          ) : (
            <FiUsers
              aria-hidden="true"
              className="shrink-0"
              size={20}
            />
          )}

          <p className="text-[15px] font-semibold md:text-[17px]">
            {isPrivate
              ? t("privateLabel")
              : t("sharedLabel")}
          </p>
        </div>

        <p className="mt-3 text-[14px] leading-relaxed text-text-body md:text-[16px]">
          {t(`areas.${area.id}.description`)}
        </p>
      </div>

      <p className="mt-4 text-[12px] leading-relaxed text-brand-dark/65 md:text-[13px]">
        {t("note")}
      </p>
    </section>
  );
}