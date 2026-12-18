"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import { useTranslations } from "next-intl";
import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";

type Props = { locale: BlogLocale; landingGroup?: CommercialLandingGroup };
type Field = { value: string; badInput: boolean };
type Priority = (typeof PRIORITIES)[number];
type EditedDraft = { key: string; text: string };
type CopyStatus = "idle" | "copying" | "copied" | "manual";
const PRIORITIES = ["sea", "family", "kitchen", "couple"] as const;
const MIN_NIGHTS = 2;
const DAY_MS = 86_400_000;
const MAX_GUESTS = 6;
const contactUrls: Record<BlogLocale, string> = {
  tr: "/tr/iletisim", en: "/en/contact", de: "/de/kontakt", ru: "/ru/kontakty",
};
// Localized destinations from the existing localized booking setup; no dates or guest data are passed.
const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};

function getIstanbulToday(now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function parseUtcDate(value: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith("0000-")) return null;
  const time = Date.parse(`${value}T00:00:00.000Z`);
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === value
    ? time : null;
}

type StayError =
  | "requiredDate"
  | "invalidDate"
  | "pastDate"
  | "invalidOrder"
  | "minimumStay";

function getStay(checkIn: Field, checkOut: Field, today: string) {
  const invalid = (error: StayError) => ({
    error, start: null, end: null, nights: 0, suggestedCheckOut: null,
  });

   if (checkIn.badInput || checkOut.badInput) return invalid("invalidDate");
  if (!today || !checkIn.value || !checkOut.value) return invalid("requiredDate");
  const start = parseUtcDate(checkIn.value);
  const end = parseUtcDate(checkOut.value);
  if (start === null || end === null) return invalid("invalidDate");
  if (checkIn.value < today) return invalid("pastDate");
  if (end <= start) return invalid("invalidOrder");

  const nights = (end - start) / DAY_MS;
  if (nights < MIN_NIGHTS) {
    const suggested = start + MIN_NIGHTS * DAY_MS;
    const suggestedIso = new Date(suggested).toISOString().slice(0, 10);
    return {
      error: "minimumStay" as const,
      start, end, nights,
      suggestedCheckOut: parseUtcDate(suggestedIso) === suggested ? suggestedIso : null,
    };
  }
  return { error: null, start, end, nights, suggestedCheckOut: null };
}

function getGuests(adults: Field, children: Field) {
  const a = /^\d+$/.test(adults.value) ? Number(adults.value) : NaN;
  const c = /^\d+$/.test(children.value) ? Number(children.value) : NaN;
  if (adults.badInput || children.badInput || !Number.isSafeInteger(a) || !Number.isSafeInteger(c) || a < 1 || c < 0) {
    return { adults: 0, children: 0, error: "invalidGuests" as const };
  }
  if (a + c > MAX_GUESTS) return { adults: 0, children: 0, error: "capacityExceeded" as const };
  return { adults: a, children: c, error: null };
}

function resolveDraft(key: string | null, edited: EditedDraft | null, generated: string) {
  return {
    draft: key === null ? "" : edited?.text ?? generated,
    stale: key !== null && edited !== null && edited.key !== key,
  };
}

const inputClassName = "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-[14px] text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";
const actionClassName = "inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

type SummerEvent =
  | "villa_draft_ready"
  | "villa_draft_copy"
  | "villa_contact_click"
  | "booking_calendar_click";

function trackSummerEvent(
  event: SummerEvent,
  landingGroup: CommercialLandingGroup,
  locale: BlogLocale,
  priority: Priority,
) {
  if (!hasCookieConsent("analytics")) return;

  // Only non-personal analytics fields. Never pass dates, counts or draft text.
  pushGoogleTagManagerEvent({
    event,
    landing_group: landingGroup,
    ad_group_id: String(landingGroup).padStart(2, "0"),
    language: locale,
    page_language: locale,
     priority,
    cta_position: "article_body",
    placement: "summer_villa_enquiry_builder",
  });
}

export default function SummerVillaEnquiryBuilder({
  locale,
  landingGroup = 16,
}: Props) {
  const t = useTranslations("SummerVillaEnquiryBuilder");
  const id = useId();
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState<Field>({ value: "", badInput: false });
  const [checkOut, setCheckOut] = useState<Field>({ value: "", badInput: false });
  const [adults, setAdults] = useState<Field>({ value: "2", badInput: false });
  const [children, setChildren] = useState<Field>({ value: "0", badInput: false });
  const [priority, setPriority] = useState<Priority>("sea");
  const [editedDraft, setEditedDraft] = useState<EditedDraft | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [busy, setBusy] = useState(false);
  const revision = useRef(0);
  const copyPending = useRef(false);
  const lastReadyKey = useRef<string | null>(null);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const refresh = () => setToday(getIstanbulToday());
    refresh();
    const interval = window.setInterval(refresh, 15_000);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  const stay = getStay(checkIn, checkOut, today);
  const guests = getGuests(adults, children);
  const valid = !stay.error && !guests.error;
  const draftKey = valid
    ? JSON.stringify([locale, checkIn.value, checkOut.value, guests.adults, guests.children, priority])
    : null;

  const formatter = new Intl.DateTimeFormat(locale, {
    year: "numeric", month: "long", day: "numeric", weekday: "long", timeZone: "UTC",
  });
  const startLabel = stay.start === null ? "" : formatter.format(stay.start);
  const endLabel = stay.end === null ? "" : formatter.format(stay.end);
  const suggestedDate = stay.suggestedCheckOut
    ? formatter.format(parseUtcDate(stay.suggestedCheckOut)!)
    : "";
  const generated = valid
    ? [
        t("draft.greeting"),
        t("draft.dates", { checkIn: startLabel, checkOut: endLabel }),
        t("draft.duration", { duration: t("nights", { count: stay.nights }) }),
        t("draft.guests", {
             adults: t("draft.adults", { count: guests.adults }),
          children: t("draft.children", { count: guests.children }),
        }),
        t(`priorities.${priority}.question`),
        t("draft.request"),
        t("draft.thanks"),
      ].join("\n\n")
    : "";

  const { draft, stale } = resolveDraft(draftKey, editedDraft, generated);
  const readyKey = valid && !stale && draft.trim() ? draftKey : null;

  // Debounce an automatically generated valid draft, not individual input events.
  // The key is only for local deduplication. It is never sent to GTM.
  useEffect(() => {
    if (!readyKey || lastReadyKey.current === readyKey) return;
    const timeout = window.setTimeout(() => {
      const [, arrival] = JSON.parse(readyKey) as [string, string];
      if (arrival < getIstanbulToday() || lastReadyKey.current === readyKey) return;
      if (!hasCookieConsent("analytics")) return;
      lastReadyKey.current = readyKey;
      trackSummerEvent("villa_draft_ready", landingGroup, locale, priority);
    }, 500);
    return () => window.clearTimeout(timeout);
  }, [readyKey, landingGroup, locale, priority]);

  // Do not transfer the draft, dates, guest counts or priority via the URL.
  // Source information alone is compatible with the existing ContactForm.
  const contactHref = `${contactUrls[locale]}?source=commercial-blog&landingGroup=${String(landingGroup).padStart(2, "0")}#contactForm`;

  function resetCopyStatus() {
    revision.current += 1;
    setCopyStatus("idle");
  }

  function updateField(setField: (field: Field) => void, event: ChangeEvent<HTMLInputElement>) {
    const { value, validity } = event.currentTarget;
    resetCopyStatus();
    setToday(getIstanbulToday());
    setField({ value, badInput: validity.badInput });
  }

  function useSuggestedDate() {
    if (!stay.suggestedCheckOut) return;
    resetCopyStatus();
    setToday(getIstanbulToday());
    setCheckOut({ value: stay.suggestedCheckOut, badInput: false });
  }

  async function copyDraft() {
    const currentToday = getIstanbulToday();
    setToday(currentToday);
    if (!readyKey || getStay(checkIn, checkOut, currentToday).error || copyPending.current) return;

    const currentRevision = revision.current;
    copyPending.current = true;
    setBusy(true);
    setCopyStatus("copying");
    try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft);
    } catch {
      if (revision.current !== currentRevision || getStay(checkIn, checkOut, getIstanbulToday()).error) return;
      const output = outputRef.current;
      if (output) {
        output.focus();
        output.select();
        output.setSelectionRange(0, output.value.length);
      }
      setCopyStatus("manual");
    } finally {
      copyPending.current = false;
      setBusy(false);
    }
    if (revision.current === currentRevision) setCopyStatus("copied");
    trackSummerEvent("villa_draft_copy", landingGroup, locale, priority);
  }

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <h3 id={`${id}-title`} className="font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">{t("title")}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>

      <fieldset disabled={!today || busy} className="mt-6 min-w-0">
        <legend className="mb-2 text-sm font-semibold">{t("datesLabel")}</legend>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${id}-in`} className="mb-2 block text-sm font-medium">{t("checkIn")}</label>
            <input id={`${id}-in`} type="date" min={today || undefined} required value={checkIn.value} onChange={(event) => updateField(setCheckIn, event)} aria-invalid={Boolean(stay.error && stay.error !== "requiredDate")} aria-describedby={`${id}-date-help ${id}-stay-status`} className={inputClassName} />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-out`} className="mb-2 block text-sm font-medium">{t("checkOut")}</label>
            <input id={`${id}-out`} type="date" min={checkIn.value || today || undefined} required value={checkOut.value} onChange={(event) => updateField(setCheckOut, event)} aria-invalid={Boolean(stay.error && stay.error !== "requiredDate")} aria-describedby={`${id}-date-help ${id}-stay-status`} className={inputClassName} />
          </div>
        </div>
        <p id={`${id}-date-help`} className="mt-2 text-xs leading-relaxed text-text-body">{t("dateHelp")}</p>
        <div id={`${id}-stay-status`} role="status" aria-atomic="true" className="mt-4 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
          {stay.error ? (
            <>
              <p className={`text-sm ${stay.error === "requiredDate" ? "text-text-body" : "text-red-800"}`}>{t(stay.error)}</p>
              {!!stay.suggestedCheckOut && (
                <p className="mt-2 text-sm font-medium">{t("suggestedDate", { date: suggestedDate })}</p>
              )}
            </>
          ) : (
            <>
              <dl className="grid gap-3 sm:grid-cols-2">
                <div><dt className="text-xs font-semibold text-[#927b57]">{t("checkIn")}</dt><dd className="mt-1 text-sm font-medium">{startLabel}</dd></div>
                <div><dt className="text-xs font-semibold text-[#927b57]">{t("checkOut")}</dt><dd className="mt-1 text-sm font-medium">{endLabel}</dd></div>
              </dl>
              <p className="mt-3 border-t border-[#e2d9c9] pt-3 text-sm font-semibold">{t("nights", { count: stay.nights })}</p>
            </>
          )}
        </div>
        {!!stay.suggestedCheckOut && (
          <button type="button" onClick={useSuggestedDate} className={`${actionClassName} mt-3 bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>{t("useSuggestedDate")}</button>
        )}
      </fieldset>
      <fieldset disabled={!today || busy} className="mt-5 min-w-0">
        <legend className="mb-1 text-sm font-semibold">{t("guestsLabel")}</legend>
        <p id={`${id}-guest-help`} className="mb-3 text-xs leading-relaxed text-text-body">{t("guestsHelp")}</p>
        <div className="grid min-w-0 gap-3 sm:grid-cols-2">
          <div className="min-w-0">
            <label htmlFor={`${id}-adults`} className="mb-2 block text-sm font-medium">{t("adults")}</label>
            <input id={`${id}-adults`} type="number" required inputMode="numeric" min={1} max={MAX_GUESTS} step={1} value={adults.value} onChange={(event) => updateField(setAdults, event)} aria-invalid={Boolean(guests.error)} aria-describedby={`${id}-guest-help ${id}-guest-status`} className={inputClassName} />
          </div>
          <div className="min-w-0">
            <label htmlFor={`${id}-children`} className="mb-2 block text-sm font-medium">{t("children")}</label>
            <input id={`${id}-children`} type="number" required inputMode="numeric" min={0} max={MAX_GUESTS - 1} step={1} value={children.value} onChange={(event) => updateField(setChildren, event)} aria-invalid={Boolean(guests.error)} aria-describedby={`${id}-guest-help ${id}-guest-status`} className={inputClassName} />
          </div>
        </div>
        <div id={`${id}-guest-status`} role="status" aria-atomic="true" className="mt-2 text-sm">{guests.error && <p className="text-red-800">{t(guests.error)}</p>}</div>
      </fieldset>

      <fieldset disabled={!today || busy} className="mt-5 min-w-0">
        <legend className="mb-3 text-sm font-semibold">{t("priorityLabel")}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {PRIORITIES.map((option) => (
            <label key={option} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3 py-3 text-sm font-medium focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark ${priority === option ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white text-brand-dark"}`}>
              <input type="radio" name={`${id}-priority`} value={option} checked={priority === option} onChange={() => { resetCopyStatus(); setToday(getIstanbulToday()); setPriority(option); }} className="size-4 shrink-0 accent-[#927b57]" />
              <span>{t(`priorities.${option}.label`)}</span>
            </label>
          ))}
        </div>
        <p role="status" aria-atomic="true" className="mt-3 rounded-md border border-[#e2d9c9] bg-white/70 p-4 text-sm leading-relaxed text-text-body">{t(`priorities.${priority}.tip`)}</p>
      </fieldset>

      <div className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <label htmlFor={`${id}-draft`} className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("draftLabel")}</label>
        <textarea ref={outputRef} id={`${id}-draft`} rows={10} value={stale ? "" : draft} disabled={!valid} readOnly={stale || busy} onChange={(event) => {
          if (!draftKey || stale || busy) return;
          resetCopyStatus();
          setEditedDraft({ key: draftKey, text: event.currentTarget.value });
        }} placeholder={t("draftPlaceholder")} aria-describedby={`${id}-copy-help ${id}-edit-help`} className={`${inputClassName} mt-3 resize-y whitespace-pre-wrap leading-relaxed`} />
        {valid && guests.children > 0 && <p className="mt-3 text-sm leading-relaxed text-text-body">{t("childAgesNote")}</p>}
        <p id={`${id}-edit-help`} role="status" className={`mt-3 text-sm leading-relaxed ${stale ? "rounded-md border border-[#d7bc87] bg-[#fff6e3] p-3 text-brand-dark" : "text-text-body"}`}>{valid ? t(stale ? "staleDraft" : "editHelp") : ""}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" disabled={!readyKey || busy} onClick={copyDraft} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50`}>{t("copyAction")}</button>
          {valid && editedDraft !== null && <button type="button" disabled={busy} onClick={() => { resetCopyStatus(); setEditedDraft(null); }} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white disabled:opacity-50`}>{t("regenerateAction")}</button>}
        </div>
        <p id={`${id}-copy-help`} className="mt-3 text-xs leading-relaxed text-text-body">{t("copyHelp")}</p>
        <p role="status" aria-atomic="true" className="mt-2 text-sm font-medium">{readyKey && copyStatus !== "idle" ? t(copyStatus === "manual" ? "manualCopy" : copyStatus) : ""}</p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-text-body">{t("disclaimer")}</p>
      <noscript><p className="mt-3 text-sm text-text-body">{t("noScript")}</p></noscript>

      {/* Server-rendered links work without JS. Track directly once to include
          the chosen priority without changing the shared CommercialActionLink. */}
      <div className="mt-5 flex flex-wrap gap-3">
        <a href={contactHref} onClick={() => trackSummerEvent("villa_contact_click", landingGroup, locale, priority)} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}>
          {t("contactAction")} <span aria-hidden="true">↗</span>
        </a>
        <a href={calendarUrls[locale]} target="_blank" rel="noopener noreferrer" onClick={() => trackSummerEvent("booking_calendar_click", landingGroup, locale, priority)} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>
          {t("calendarAction")} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}