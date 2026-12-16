"use client";

import { useId, useRef, useState, useSyncExternalStore, type ChangeEvent } from "react";
import { useTranslations } from "next-intl";

import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

const TOPICS = ["quote", "operator", "photos", "pool", "beds", "lateArrival"] as const;
type Topic = (typeof TOPICS)[number];
type Props = { locale: BlogLocale; landingGroup?: CommercialLandingGroup };
type Field = { value: string; badInput: boolean };
type CopyStatus = "idle" | "copying" | "copied" | "manual";

const contactUrls: Record<BlogLocale, string> = {
  tr: "/tr/iletisim",
  en: "/en/contact",
  de: "/de/kontakt",
  ru: "/ru/kontakty",
};

// Match the localized calendar links in the [09] source article.
const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

const DAY_MS = 86_400_000;
const MAX_GUESTS = 6;
const emptyField: Field = { value: "", badInput: false };
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function parseUtcDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) return null;
  const time = Date.parse(`${value}T00:00:00.000Z`);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
    ? time
    : null;
}
function getDates(checkIn: Field, checkOut: Field) {
  const start = checkIn.value ? parseUtcDate(checkIn.value) : null;
  const end = checkOut.value ? parseUtcDate(checkOut.value) : null;
  if (checkIn.badInput || checkOut.badInput || (checkIn.value && start === null) || (checkOut.value && end === null)) {
    return { start: null, end: null, nights: null, error: "invalidDate" as const };
  }
  if (start !== null && end !== null && end <= start) {
    return { start: null, end: null, nights: null, error: "invalidRange" as const };
  }
  return { start, end, nights: start !== null && end !== null ? (end - start) / DAY_MS : null, error: null };
}

function getGuests(adults: Field, children: Field) {
  const a = /^\d+$/.test(adults.value) ? Number(adults.value) : NaN;
  const c = /^\d+$/.test(children.value) ? Number(children.value) : NaN;
  if (adults.badInput || children.badInput || !Number.isSafeInteger(a) || !Number.isSafeInteger(c) || a < 1 || c < 0) {
    return { adults: 0, children: 0, error: "invalidGuests" as const };
  }
  if (a + c > MAX_GUESTS) {
    return { adults: 0, children: 0, error: "capacityExceeded" as const };
  }
  return { adults: a, children: c, error: null };
}

const inputClassName = "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-[14px] text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";
const actionClassName = "inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

export default function VillaEnquiryBuilder({ locale, landingGroup = 9 }: Props) {
  const t = useTranslations("VillaEnquiryBuilder");
  const id = useId();
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [topic, setTopic] = useState<Topic>("quote");
  const [checkIn, setCheckIn] = useState<Field>(emptyField);
  const [checkOut, setCheckOut] = useState<Field>(emptyField);
  const [adults, setAdults] = useState<Field>({ value: "2", badInput: false });
  const [children, setChildren] = useState<Field>({ value: "0", badInput: false });
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const revision = useRef(0);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const dates = getDates(checkIn, checkOut);
  const guests = getGuests(adults, children);
  const error = dates.error ?? guests.error;
  const formatter = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" });
   const draft = error ? "" : [
    t("draft.greeting"),
    t("draft.dates", {
      checkIn: dates.start === null ? t("draft.flexible") : formatter.format(dates.start),
      checkOut: dates.end === null ? t("draft.flexible") : formatter.format(dates.end),
    }),
    ...(dates.nights === null ? [] : [t("draft.nights", { count: dates.nights })]),
    t("draft.guests", {
      adults: t("draft.adults", { count: guests.adults }),
      children: t("draft.children", { count: guests.children }),
    }),
    t(`topics.${topic}.message`),
    t("draft.thanks"),
  ].join("\n\n");

  function resetCopyStatus() {
    revision.current += 1;
    setCopyStatus("idle");
  }

  function updateField(setField: (field: Field) => void, event: ChangeEvent<HTMLInputElement>) {
    const { value, validity } = event.currentTarget;
    resetCopyStatus();
    setField({ value, badInput: validity.badInput });
  }

  async function copyDraft() {
    if (!draft || error || copyStatus === "copying") return;
    const currentRevision = revision.current;
    setCopyStatus("copying");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft);
    } catch {
      if (revision.current !== currentRevision) return;
      const output = outputRef.current;
      if (output) {
        output.focus();
        output.select();
        output.setSelectionRange(0, output.value.length);
      }
      setCopyStatus("manual");
      return;
    }
    if (revision.current === currentRevision) setCopyStatus("copied");

    // Only report a successful clipboard operation; never send draft/guest/date data.
    if (hasCookieConsent("analytics")) {
      pushGoogleTagManagerEvent({
        event: "villa_draft_copy",
        landing_group: landingGroup,
        ad_group_id: String(landingGroup).padStart(2, "0"),
        language: locale,
        page_language: locale,
        cta_position: "enquiry_builder",
        placement: "enquiry_builder",
      });
    }
  }

  // The main article and its existing contact/calendar CTAs remain usable without JS.
  if (!hydrated) return null;

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927b57]">{t("eyebrow")}</p>
      <h3 id={`${id}-title`} className="mt-3 font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">{t("title")}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>

      <fieldset className="mt-6 min-w-0">
        <legend className="mb-3 text-sm font-semibold">{t("topicLabel")}</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {TOPICS.map((item) => (
            <button key={item} type="button" aria-pressed={topic === item} onClick={() => { resetCopyStatus(); setTopic(item); }} className={`min-h-12 rounded-md border px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none ${topic === item ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white text-brand-dark hover:border-brand-dark hover:bg-white/60"}`}>
              {t(`topics.${item}.label`)}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-6 min-w-0">
        <legend className="mb-1 text-sm font-semibold">{t("datesLabel")}</legend>
        <p id={`${id}-date-help`} className="mb-3 text-xs leading-relaxed text-text-body">{t("datesHelp")}</p>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${id}-in`} className="mb-2 block text-sm font-medium">{t("checkIn")}</label>
            <input id={`${id}-in`} type="date" value={checkIn.value} onChange={(event) => updateField(setCheckIn, event)} aria-invalid={Boolean(dates.error)} aria-describedby={`${id}-date-help ${id}-date-status`} className={inputClassName} />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-out`} className="mb-2 block text-sm font-medium">{t("checkOut")}</label>
            <input id={`${id}-out`} type="date" value={checkOut.value} onChange={(event) => updateField(setCheckOut, event)} aria-invalid={Boolean(dates.error)} aria-describedby={`${id}-date-help ${id}-date-status`} className={inputClassName} />
          </div>
        </div>
        <div id={`${id}-date-status`} role="status" aria-atomic="true" className="mt-2 text-sm">
          {dates.error ? <p className="text-red-800">{t(dates.error)}</p> : dates.nights !== null && !guests.error ? <p className="font-semibold">{t("nights", { count: dates.nights })}</p> : null}
        </div>
      </fieldset>

      <fieldset className="mt-5 min-w-0">
        <legend className="mb-1 text-sm font-semibold">{t("guestsLabel")}</legend>
        <p id={`${id}-guest-help`} className="mb-3 text-xs leading-relaxed text-text-body">{t("guestsHelp")}</p>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${id}-adults`} className="mb-2 block text-sm font-medium">{t("adults")}</label>
            <input id={`${id}-adults`} type="number" inputMode="numeric" min={1} max={MAX_GUESTS} step={1} value={adults.value} onChange={(event) => updateField(setAdults, event)} aria-invalid={Boolean(guests.error)} aria-describedby={`${id}-guest-help ${id}-guest-status`} className={inputClassName} />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-children`} className="mb-2 block text-sm font-medium">{t("children")}</label>
            <input id={`${id}-children`} type="number" inputMode="numeric" min={0} max={MAX_GUESTS - 1} step={1} value={children.value} onChange={(event) => updateField(setChildren, event)} aria-invalid={Boolean(guests.error)} aria-describedby={`${id}-guest-help ${id}-guest-status`} className={inputClassName} />
          </div>
        </div>
        <div id={`${id}-guest-status`} role="status" aria-atomic="true" className="mt-2 text-sm">
          {guests.error && <p className="text-red-800">{t(guests.error)}</p>}
        </div>
      </fieldset>
       <div className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <label htmlFor={`${id}-draft`} className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("draftLabel")}</label>
        <textarea ref={outputRef} id={`${id}-draft`} readOnly rows={9} value={draft} placeholder={t("draftPlaceholder")} aria-describedby={`${id}-copy-help`} className={`${inputClassName} mt-3 resize-y whitespace-pre-wrap leading-relaxed`} />
        {!guests.error && guests.children > 0 && <p className="mt-3 text-sm leading-relaxed text-text-body">{t("childAgesNote")}</p>}
        <button type="button" disabled={!draft || copyStatus === "copying"} onClick={copyDraft} className={`${actionClassName} mt-4 bg-brand-dark text-white hover:bg-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50`}>{t("copyAction")}</button>
        <p id={`${id}-copy-help`} className="mt-3 text-xs leading-relaxed text-text-body">{t("copyHelp")}</p>
        <p role="status" aria-atomic="true" className="mt-2 text-sm font-medium">{copyStatus === "copied" ? t("copied") : copyStatus === "manual" ? t("manualCopy") : copyStatus === "copying" ? t("copying") : ""}</p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-text-body">{t("disclaimer")}</p>
      <div className="mt-5 flex flex-wrap gap-3">
        <CommercialActionLink href={contactUrls[locale]} eventName="villa_contact_click" landingGroup={landingGroup} locale={locale} ctaPosition="article_body" className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}>
          {t("contactAction")} <span aria-hidden="true">↗</span>
        </CommercialActionLink>
        <CommercialActionLink href={calendarUrls[locale]} eventName="booking_calendar_click" landingGroup={landingGroup} locale={locale} ctaPosition="article_body" className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>
          {t("calendarAction")} <span aria-hidden="true">↗</span>
        </CommercialActionLink>
      </div>
    </section>
  );
}
