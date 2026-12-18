"use client";

import { useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

type Props = {
  locale: BlogLocale;
  landingGroup?: CommercialLandingGroup;
};

const CATEGORIES = ["any", "corner", "standard", "promo"] as const;
type VillaCategory = (typeof CATEGORIES)[number];
type VillaCount = 1 | 2;
type VillaIndex = 0 | 1;
type VillaSelection = {
  adults: number;
  children: number;
  category: VillaCategory;
};
type Villas = [VillaSelection, VillaSelection];
type Draft = { key: string; text: string };
type CopyStatus = "idle" | "copying" | "copied" | "manual";
type VillaError = "invalidAdults" | "invalidChildren" | "invalidCategory" | "capacityExceeded";

const MAX_GUESTS = 6;
const ADULT_OPTIONS = [1, 2, 3, 4, 5, 6] as const;
const CHILD_OPTIONS = [0, 1, 2, 3, 4, 5] as const;

function initialVillas(): Villas {
  return [
    { adults: 2, children: 0, category: "any" },
    { adults: 2, children: 0, category: "any" },
  ];
}

function validateVilla(villa: VillaSelection): VillaError | null {
  if (!Number.isInteger(villa.adults) || villa.adults < 1 || villa.adults > 6) return "invalidAdults";
  if (!Number.isInteger(villa.children) || villa.children < 0 || villa.children > 5) return "invalidChildren";
  if (!CATEGORIES.includes(villa.category)) return "invalidCategory";
  return villa.adults + villa.children > MAX_GUESTS ? "capacityExceeded" : null;
}

function getRequest(
  locale: BlogLocale,
  count: VillaCount,
  villas: Villas,
  nearby: boolean,
  requiresPrivatePool: boolean,
) {
  // Never use the inactive second villa's data or its previous preference.
  const activeVillas = villas.slice(0, count);
  const errors = activeVillas.map(validateVilla);
  const total = activeVillas.reduce((sum, villa) => sum + villa.adults + villa.children, 0);
  const hasChildren = activeVillas.some((villa) => villa.children > 0);
  const wantsNearby = count === 2 && nearby;
  const valid = !requiresPrivatePool && errors.every((error) => error === null);
  const key = valid
    ? JSON.stringify([locale, count, activeVillas, wantsNearby])
    : null;

  return { activeVillas, errors, total, hasChildren, wantsNearby, valid, key };
}

function resolveDraft(key: string | null, saved: Draft | null) {
  const stale = key !== null && saved !== null && saved.key !== key;
  const text = key !== null && saved?.key === key ? saved.text : "";
  return { text, stale, canCopy: key !== null && !stale && Boolean(text.trim()) };
}

const contactUrls: Record<BlogLocale, string> = {
  tr: "/tr/iletisim",
  en: "/en/contact",
  de: "/de/kontakt",
  ru: "/ru/kontakty",
};

const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

type RequestEvent =
  | "villa_request_ready"
  | "villa_request_copy"
  | "villa_contact_click"
  | "booking_calendar_click";

function trackRequest(
  event: RequestEvent,
  landingGroup: CommercialLandingGroup,
  locale: BlogLocale,
  villaCount: VillaCount,
): boolean {
  try {
    if (!hasCookieConsent("analytics")) return false;
    // No guest counts, categories, dates, ages, preferences or message text.
    pushGoogleTagManagerEvent({
      event,
      landing_group: landingGroup,
      ad_group_id: String(landingGroup).padStart(2, "0"),
      language: locale,
      page_language: locale,
      villa_count: villaCount,
      cta_position: "article_body",
      placement: "villa_complex_enquiry_builder",
    });
    return true;
  } catch {
    // Analytics must not prevent using the enquiry tool.
    return false;
  }
}

const inputClassName =
  "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-sm text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-invalid:border-red-700";

const actionClassName =
  "inline-flex min-h-11 items-center justify-center border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";

export default function VillaComplexEnquiryBuilder({
  locale,
  landingGroup = 20,
}: Props) {
  const t = useTranslations("VillaComplexEnquiryBuilder");
  const id = useId();
  const [villaCount, setVillaCount] = useState<VillaCount>(1);
  const [villas, setVillas] = useState<Villas>(initialVillas);
  const [nearby, setNearby] = useState(false);
  const [requiresPrivatePool, setRequiresPrivatePool] = useState(false);
  const [savedDraft, setSavedDraft] = useState<Draft | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [busy, setBusy] = useState(false);

  const trackedReady = useRef(false);
  const copyPending = useRef(false);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const request = getRequest(locale, villaCount, villas, nearby, requiresPrivatePool);
  const draft = resolveDraft(request.key, savedDraft);

  const contactHref =
    `${contactUrls[locale]}?source=commercial-blog&landingGroup=${String(landingGroup).padStart(2, "0")}#contactForm`;

  function changeCount(count: VillaCount) {
    if (copyPending.current) return;
    setVillaCount(count);
    // Require a fresh proximity choice after switching back to two villas.
    if (count === 1) setNearby(false);
    setCopyStatus("idle");
  }

  function updateVilla<K extends keyof VillaSelection>(
    index: VillaIndex,
    field: K,
    value: VillaSelection[K],
  ) {
    if (copyPending.current) return;
    setVillas((previous) => {
      const next: Villas = [{ ...previous[0] }, { ...previous[1] }];
      next[index][field] = value;
      return next;
    });
    setCopyStatus("idle");
  }

  function generateDraft() {
    if (!request.valid || !request.key || copyPending.current) return;

    const lines = [
      t("draft.greeting"),
      t("draft.villaCount", { count: villaCount }),
      t("draft.dates"),
      ...request.activeVillas.map((villa, index) =>
        t("draft.villa", {
          number: index + 1,
          adults: t("adultsCount", { count: villa.adults }),
          children: t("childrenCount", { count: villa.children }),
          category: t(`categories.${villa.category}`),
        }),
      ),
      t("draft.total", { count: request.total }),
    ];

    if (request.hasChildren) lines.push(t("draft.childAges"));
    if (request.wantsNearby) lines.push(t("draft.nearby"));
    lines.push(t("draft.sharedPool"), t("draft.request"), t("draft.thanks"));

    setSavedDraft({ key: request.key, text: lines.join("\n\n") });
    setCopyStatus("idle");

    // One valid, consented generation per mounted component, not per render.
    if (!trackedReady.current) {
      trackedReady.current = trackRequest("villa_request_ready", landingGroup, locale, villaCount);
    }
  }

  async function copyDraft() {
    if (!draft.canCopy || copyPending.current) return;

    copyPending.current = true;
    setBusy(true);
    setCopyStatus("copying");

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft.text);
      setCopyStatus("copied");
      trackRequest("villa_request_copy", landingGroup, locale, villaCount);
    } catch {
      setCopyStatus("manual");
      outputRef.current?.focus();
      outputRef.current?.select();
    } finally {
      copyPending.current = false;
      setBusy(false);
    }
  }

  function renderVilla(villa: VillaSelection, index: VillaIndex) {
    const prefix = `${id}-villa-${index + 1}`;
    const error = request.errors[index];
    return (
      <fieldset
        key={index}
        disabled={busy}
        className="min-w-0 rounded-lg border border-[#e2d9c9] bg-white/80 p-4 sm:p-5"
      >
        <legend className="px-2 text-sm font-semibold">{t("villaLabel", { number: index + 1 })}</legend>
        <div className="grid min-w-0 grid-cols-2 gap-3">
          <div className="min-w-0">
            <label htmlFor={`${prefix}-adults`} className="mb-2 block text-sm font-medium">{t("adults")}</label>
            <select
              id={`${prefix}-adults`}
              value={villa.adults}
              onChange={(event) => updateVilla(index, "adults", Number(event.currentTarget.value))}
              aria-invalid={error === "invalidAdults" || error === "capacityExceeded"}
              aria-describedby={`${prefix}-status`}
              className={inputClassName}
            >
              {ADULT_OPTIONS.map((count) => <option key={count} value={count}>{count}</option>)}
            </select>
          </div>
          <div className="min-w-0">
            <label htmlFor={`${prefix}-children`} className="mb-2 block text-sm font-medium">{t("children")}</label>
            <select
              id={`${prefix}-children`}
              value={villa.children}
              onChange={(event) => updateVilla(index, "children", Number(event.currentTarget.value))}
              aria-invalid={error === "invalidChildren" || error === "capacityExceeded"}
              aria-describedby={`${prefix}-status`}
              className={inputClassName}
            >
              {CHILD_OPTIONS.map((count) => <option key={count} value={count}>{count}</option>)}
            </select>
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor={`${prefix}-category`} className="mb-2 block text-sm font-medium">{t("categoryLabel")}</label>
          <select
            id={`${prefix}-category`}
            value={villa.category}
            onChange={(event) => {
              const value = CATEGORIES.find((category) => category === event.currentTarget.value);
              if (value) updateVilla(index, "category", value);
            }}
            aria-invalid={error === "invalidCategory"}
            aria-describedby={`${prefix}-tip ${prefix}-status`}
            className={inputClassName}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>{t(`categories.${category}`)}</option>
            ))}
          </select>
          <p id={`${prefix}-tip`} className="mt-2 text-xs leading-relaxed text-text-body">
            {t(`categoryTips.${villa.category}`)}
          </p>
        </div>

        <p
          id={`${prefix}-status`}
          role="status"
          aria-atomic="true"
          className={`mt-4 border-t border-[#e2d9c9] pt-3 text-sm font-medium ${error ? "text-red-800" : "text-brand-dark"}`}
        >
          {error
            ? t(`errors.${error}`, error === "capacityExceeded" ? { count: villa.adults + villa.children } : {})
            : t("villaGuests", { count: villa.adults + villa.children })}
        </p>
      </fieldset>
    );
  }

  return (
    <section
      id="villa-request"
      aria-labelledby={`${id}-title`}
      className="my-8 scroll-mt-28 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:scroll-mt-36 md:p-8"
    >
      <h3 id={`${id}-title`} className="font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">
        {t("title")}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>
      <p className="mt-3 rounded-md border border-[#e2d9c9] bg-white/70 p-3 text-sm leading-relaxed">{t("propertyInfo")}</p>

      <fieldset disabled={busy} className="mt-5 min-w-0">
        <legend className="mb-3 text-sm font-semibold">{t("villaCountLabel")}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {([1, 2] as const).map((count) => (
            <label
              key={count}
              className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3 py-3 text-sm font-medium focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark ${villaCount === count ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white"}`}
            >
              <input
                type="radio"
                name={`${id}-villa-count`}
                value={count}
                checked={villaCount === count}
                onChange={() => changeCount(count)}
                className="size-4 shrink-0 accent-[#927b57]"
              />
              {t("villaCount", { count })}
            </label>
          ))}
        </div>
      </fieldset>
      <p className="mt-3 text-xs leading-relaxed text-text-body">{t("capacityHelp")}</p>

      <div className="mt-4 grid min-w-0 gap-4">
        {request.activeVillas.map((villa, index) => renderVilla(villa, index as VillaIndex))}
      </div>

      {villaCount === 2 && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-md border border-brand-dark/20 bg-white p-3 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark">
          <input
            type="checkbox"
            checked={nearby}
            disabled={busy}
            onChange={(event) => {
              if (copyPending.current) return;
              setNearby(event.currentTarget.checked);
              setCopyStatus("idle");
            }}
            className="mt-0.5 size-4 shrink-0 accent-[#927b57]"
          />
          <span>
            <span className="block font-medium">{t("nearbyLabel")}</span>
            <span className="mt-1 block text-xs leading-relaxed text-text-body">{t("nearbyHelp")}</span>
          </span>
        </label>
      )}

      <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-md border border-brand-dark/20 bg-white p-3 text-sm focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark">
        <input
          type="checkbox"
          checked={requiresPrivatePool}
          disabled={busy}
          onChange={(event) => {
            if (copyPending.current) return;
            setRequiresPrivatePool(event.currentTarget.checked);
            setCopyStatus("idle");
          }}
          className="mt-0.5 size-4 shrink-0 accent-[#927b57]"
        />
        <span className="font-medium">{t("privatePoolLabel")}</span>
      </label>

      <p role="status" aria-atomic="true" className="mt-4 rounded-md border border-[#e2d9c9] bg-white/70 p-3 text-sm font-semibold">
        {t("totalGuests", { count: request.total })}
      </p>

      {requiresPrivatePool && (
        <p role="alert" className="mt-3 rounded-md border border-[#d7bc87] bg-[#fff6e3] p-4 text-sm leading-relaxed">
          {t("privatePoolWarning")}
        </p>
      )}

      {!requiresPrivatePool && (
        <div className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
          <button
            type="button"
            disabled={!request.valid || busy}
            onClick={generateDraft}
            className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}
          >
            {t(savedDraft ? "regenerateAction" : "generateAction")}
          </button>

          {draft.stale && (
            <p role="status" className="mt-3 rounded-md border border-[#d7bc87] bg-[#fff6e3] p-3 text-sm leading-relaxed">
              {t("staleDraft")}
            </p>
          )}

          <label htmlFor={`${id}-draft`} className="mt-4 block text-xs font-semibold uppercase tracking-[0.12em] text-text-label">
            {t("draftLabel")}
          </label>
          <textarea
            ref={outputRef}
            id={`${id}-draft`}
            rows={12}
            value={draft.text}
            readOnly={busy || !request.key || savedDraft?.key !== request.key}
            onChange={(event) => {
              if (!request.key || savedDraft?.key !== request.key || copyPending.current) return;
              setSavedDraft({ key: request.key, text: event.currentTarget.value });
              setCopyStatus("idle");
            }}
            placeholder={t("draftPlaceholder")}
            aria-describedby={`${id}-edit-help ${id}-copy-help`}
            className={`${inputClassName} mt-3 resize-y whitespace-pre-wrap leading-relaxed`}
          />
          <p id={`${id}-edit-help`} className="mt-3 text-sm leading-relaxed text-text-body">{t("editHelp")}</p>
          <div className="mt-4">
            <button
              type="button"
              disabled={!draft.canCopy || busy}
              onClick={copyDraft}
              className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}
            >
              {t("copyAction")}
            </button>
            <p id={`${id}-copy-help`} className="mt-3 text-xs leading-relaxed text-text-body">{t("copyHelp")}</p>
            <p role="status" aria-atomic="true" className="mt-2 text-sm font-medium">
              {copyStatus !== "idle" && draft.canCopy
                ? t(copyStatus === "manual" ? "manualCopy" : copyStatus)
                : ""}
            </p>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs leading-relaxed text-text-body">{t("disclaimer")}</p>
      <noscript><p className="mt-3 text-sm text-text-body">{t("noScript")}</p></noscript>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={contactHref}
          onClick={() => trackRequest("villa_contact_click", landingGroup, locale, villaCount)}
          className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}
        >
          {t("contactAction")}
        </a>
        {!requiresPrivatePool && (
          <a
            href={calendarUrls[locale]}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackRequest("booking_calendar_click", landingGroup, locale, villaCount)}
            className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}
          >
            {t("calendarAction")}
          </a>
        )}
      </div>
    </section>
  );
}
