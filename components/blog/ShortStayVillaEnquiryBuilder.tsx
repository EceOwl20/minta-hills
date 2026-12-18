"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
} from "react";
import { useTranslations } from "next-intl";
import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

type Props = { locale: BlogLocale; landingGroup?: CommercialLandingGroup };
type Field = { value: string; badInput: boolean };
type Nights = 2 | 3;
type EditedDraft = { key: string; text: string };
type CopyStatus = "idle" | "copying" | "copied" | "manual";
const DURATIONS = [2, 3] as const;
const DAY_MS = 86_400_000;
const MAX_GUESTS = 6;
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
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

function getStay(checkIn: Field, nights: Nights, today: string) {
  const invalid = (error: "requiredDate" | "invalidDate" | "pastDate") => ({ error, start: null, end: null });
  if (checkIn.badInput) return invalid("invalidDate");
  if (!checkIn.value) return invalid("requiredDate");
  const start = parseUtcDate(checkIn.value);
  if (start === null || (nights !== 2 && nights !== 3)) return invalid("invalidDate");
  if (!today || checkIn.value < today) return invalid("pastDate");
  const end = start + nights * DAY_MS;
  const endIso = new Date(end).toISOString().slice(0, 10);
  if (parseUtcDate(endIso) !== end) return invalid("invalidDate");
  return { error: null, start, end };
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
  return { draft: key === null ? "" : edited?.text ?? generated, stale: key !== null && edited !== null && edited.key !== key };
}

const inputClassName = "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-[14px] text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";
const actionClassName = "inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

export default function ShortStayVillaEnquiryBuilder({ locale, landingGroup = 15 }: Props) {
  const t = useTranslations("ShortStayVillaEnquiryBuilder");
  const id = useId();
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState<Field>({ value: "", badInput: false });
  const [nights, setNights] = useState<Nights>(2);
  const [adults, setAdults] = useState<Field>({ value: "2", badInput: false });
  const [children, setChildren] = useState<Field>({ value: "0", badInput: false });
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [editedDraft, setEditedDraft] = useState<EditedDraft | null>(null);
  const [busy, setBusy] = useState(false);
  const revision = useRef(0);
  const copyPending = useRef(false);
  const lastCalculation = useRef<string | null>(null);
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

  const stay2 = getStay(checkIn, 2, today);
  const stay3 = getStay(checkIn, 3, today);
  const stay = nights === 2 ? stay2 : stay3;
  const dateError = stay2.error ?? stay3.error;
  const guests = getGuests(adults, children);
  const valid = !dateError && !guests.error;
  const calculationKey = valid ? `${checkIn.value}|${nights}` : null;
  const draftKey = valid ? JSON.stringify([checkIn.value, nights, guests.adults, guests.children]) : null;
  // Discard edits on invalid input, including a date becoming past at midnight.
  // A guarded render-time adjustment prevents invalid drafts being restored later.
  if (!valid && editedDraft !== null) setEditedDraft(null);

  // Debounce date input; only a changed, valid date/duration pair is measured.
  // The key is local only; no dates, guest counts or message content enter GTM.
   useEffect(() => {
    if (!hydrated || !calculationKey || calculationKey === lastCalculation.current) return;
    const timeout = window.setTimeout(() => {
      if (getStay({ value: calculationKey.split("|")[0], badInput: false }, 3, getIstanbulToday()).error) return;
      if (!hasCookieConsent("analytics")) return;
      if (calculationKey === lastCalculation.current) return;
      lastCalculation.current = calculationKey;
      pushGoogleTagManagerEvent({
        event: "villa_stay_calculate", landing_group: landingGroup,
        ad_group_id: String(landingGroup).padStart(2, "0"), language: locale,
        page_language: locale, cta_position: "short_stay_enquiry_builder",
        placement: "short_stay_enquiry_builder", nights,
      });
    }, 600);
    return () => window.clearTimeout(timeout);
  }, [hydrated, calculationKey, nights, landingGroup, locale]);

  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: "long", year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
  const weekdayFormatter = new Intl.DateTimeFormat(locale, {
    weekday: "long", timeZone: "UTC",
  });
  const dayListFormatter = new Intl.ListFormat(locale, {
    style: "long", type: "conjunction",
  });
  function formatFullDays(start: number, duration: Nights): string {
    return dayListFormatter.format(
      Array.from({ length: duration - 1 }, (_, index) =>
        weekdayFormatter.format(start + (index + 1) * DAY_MS),
      ),
    );
  }
  const startLabel = stay.start === null ? "" : formatter.format(stay.start);
  const endLabel = stay.end === null ? "" : formatter.format(stay.end);
  const generated = valid ? [
    t("draft.greeting"),
    t("draft.dates", { checkIn: startLabel, checkOut: endLabel }),
    t("draft.duration", { duration: t(`durations.${nights}`) }),
    t("draft.alternatives", { end2: stay2.end === null ? "" : formatter.format(stay2.end), end3: stay3.end === null ? "" : formatter.format(stay3.end) }),
    t("draft.guests", { adults: t("draft.adults", { count: guests.adults }), children: t("draft.children", { count: guests.children }) }),
    t("draft.request"),
    t("draft.thanks"),
  ].join("\n\n") : "";
  const { draft, stale } = resolveDraft(draftKey, editedDraft, generated);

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

  async function copyDraft() {
    const currentToday = getIstanbulToday();
    setToday(currentToday);
    if (!valid || stale || !draft.trim() || getStay(checkIn, 3, currentToday).error || copyPending.current) return;
    const currentRevision = revision.current;
    copyPending.current = true;
    setBusy(true);
    setCopyStatus("copying");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft);
    } catch {
      if (revision.current !== currentRevision || getStay(checkIn, 3, getIstanbulToday()).error) return;
      const output = outputRef.current;
      if (output) {
        output.focus();
        output.select();
        output.setSelectionRange(0, output.value.length);
      }
      setCopyStatus("manual");
      return;
    } finally {
      copyPending.current = false;
      setBusy(false);
    }
    if (revision.current === currentRevision) setCopyStatus("copied");
    if (hasCookieConsent("analytics")) {
      pushGoogleTagManagerEvent({
        event: "villa_draft_copy", landing_group: landingGroup,
        ad_group_id: String(landingGroup).padStart(2, "0"), language: locale,
        page_language: locale, cta_position: "short_stay_enquiry_builder",
        placement: "short_stay_enquiry_builder", nights,
      });
    }
  }

  // Keep the article and its own contact/calendar links available without JS.
  if (!hydrated || !today) return null;

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927b57]">{t("eyebrow")}</p>
      <h3 id={`${id}-title`} className="mt-3 font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">{t("title")}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>

      <div className="mt-6 min-w-0">
        <label htmlFor={`${id}-in`} className="mb-2 block text-sm font-medium">{t("checkIn")}</label>
        <input id={`${id}-in`} type="date" min={today} required value={checkIn.value} onChange={(event) => updateField(setCheckIn, event)} aria-invalid={Boolean(dateError && dateError !== "requiredDate")} aria-describedby={`${id}-date-help ${id}-stay-status`} className={inputClassName} />
        <p id={`${id}-date-help`} className="mt-2 text-xs leading-relaxed text-text-body">{t("dateHelp")}</p>
      </div>

      <fieldset className="mt-5 min-w-0">
        <legend className="mb-3 text-sm font-semibold">{t("durationLabel")}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {DURATIONS.map((duration) => (
            <label key={duration} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3 py-3 text-sm font-medium focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark ${nights === duration ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white text-brand-dark"}`}>
              <input type="radio" name={`${id}-duration`} value={duration} checked={nights === duration} onChange={() => { resetCopyStatus(); setToday(getIstanbulToday()); setNights(duration); }} className="size-4 shrink-0 accent-[#927b57]" />
              <span className="min-w-0">
                <span className="block">{t(`durations.${duration}`)}</span>
                <span className="mt-1 block text-xs font-normal">
                  {t("checkOut")}: {dateError ? "—" : formatter.format((duration === 2 ? stay2.end : stay3.end)!)}
                </span>
                <span className="mt-1 block text-xs font-normal">
                  {t(`fullDays.${duration}`)}
                  {!dateError && stay2.start !== null
                    ? ` · ${formatFullDays(stay2.start, duration)}`
                    : ""}
                </span>
              </span>
               </label>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-text-body">{t("fullDaysHelp")}</p>
      </fieldset>

      <div id={`${id}-stay-status`} role="status" aria-atomic="true" className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        {dateError ? <p className={`text-sm ${dateError === "requiredDate" ? "text-text-body" : "text-red-800"}`}>{t(dateError)}</p> : (
          <>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("selectedStay")}</p>
            <dl className="grid gap-3 sm:grid-cols-2">
              <div><dt className="text-xs font-semibold text-[#927b57]">{t("checkIn")}</dt><dd className="mt-1 text-sm font-medium">{startLabel}</dd></div>
              <div><dt className="text-xs font-semibold text-[#927b57]">{t("checkOut")}</dt><dd className="mt-1 text-sm font-medium">{endLabel}</dd></div>
            </dl>
            <p className="mt-4 border-t border-[#e2d9c9] pt-3 text-sm font-semibold">{t(`counts.${nights}`)}</p>
          </>
        )}
      </div>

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
        <div id={`${id}-guest-status`} role="status" aria-atomic="true" className="mt-2 text-sm">{guests.error && <p className="text-red-800">{t(guests.error)}</p>}</div>
      </fieldset>

      <div className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <label htmlFor={`${id}-draft`} className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("draftLabel")}</label>
        <textarea ref={outputRef} id={`${id}-draft`} rows={10} value={draft} disabled={!valid} readOnly={stale} onChange={(event) => {
          if (!draftKey || stale) return;
          resetCopyStatus();
          setEditedDraft({ key: draftKey, text: event.currentTarget.value });
        }} placeholder={t("draftPlaceholder")} aria-describedby={`${id}-copy-help ${id}-edit-help`} className={`${inputClassName} mt-3 resize-y whitespace-pre-wrap leading-relaxed`} />
        {draft && guests.children > 0 && <p className="mt-3 text-sm leading-relaxed text-text-body">{t("childAgesNote")}</p>}
        <p id={`${id}-edit-help`} className={`mt-3 text-sm leading-relaxed ${stale ? "rounded-md border border-[#d7bc87] bg-[#fff6e3] p-3 text-brand-dark" : "text-text-body"}`} role="status">{valid ? t(stale ? "staleDraft" : "editHelp") : ""}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" disabled={!valid || stale || !draft.trim() || busy} onClick={copyDraft} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50`}>{t("copyAction")}</button>
          {valid && editedDraft !== null && <button type="button" onClick={() => { resetCopyStatus(); setEditedDraft(null); }} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>{t("regenerateAction")}</button>}
        </div>
        <p id={`${id}-copy-help`} className="mt-3 text-xs leading-relaxed text-text-body">{t("copyHelp")}</p>
        <p role="status" aria-atomic="true" className="mt-2 text-sm font-medium">{valid && !stale && draft && copyStatus !== "idle" ? t(copyStatus === "manual" ? "manualCopy" : copyStatus) : ""}</p>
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
