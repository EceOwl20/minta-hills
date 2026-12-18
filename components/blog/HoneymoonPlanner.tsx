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
type EditedDraft = { key: string; text: string };
type CopyStatus = "idle" | "copying" | "copied" | "manual";

const DAY_PLANS = ["slow", "sea", "culture"] as const;
const VILLA_PREFERENCES = ["balcony", "corner", "kitchen"] as const;
const POOL_PREFERENCES = ["shared", "private"] as const;
type DayPlan = (typeof DAY_PLANS)[number];
type VillaPreference = (typeof VILLA_PREFERENCES)[number];
type PoolPreference = (typeof POOL_PREFERENCES)[number];
const MIN_NIGHTS = 2;
const DAY_MS = 86_400_000;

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
    error, start: null, end: null, nights: 0, suggestedCheckOut: null, firstFullDay: null,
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
      start, end, nights, firstFullDay: null,
      suggestedCheckOut: parseUtcDate(suggestedIso) === suggested ? suggestedIso : null,
    };
  }
  return { error: null, start, end, nights, suggestedCheckOut: null, firstFullDay: start + DAY_MS };
}

function makeDraftKey(
  locale: BlogLocale,
  checkIn: Field,
  checkOut: Field,
  stay: ReturnType<typeof getStay>,
  dayPlan: DayPlan,
  villa: VillaPreference,
  pool: PoolPreference,
) {
  // The pool setting is deliberately not part of the key. Temporarily selecting
  // a private pool hides the draft but must not erase an edit when switching back.
  if (pool === "private" || stay.error || stay.firstFullDay === null) return null;
  return JSON.stringify([locale, checkIn.value, checkOut.value, dayPlan, villa]);
}

function resolveDraft(key: string | null, edited: EditedDraft | null, generated: string) {
  const stale = key !== null && edited !== null && edited.key !== key;
  const draft = key === null || stale ? "" : edited?.text ?? generated;
  return { draft, stale, canCopy: key !== null && !stale && Boolean(draft.trim()) };
}

type HoneymoonEvent =
  | "honeymoon_plan_ready"
  | "honeymoon_request_copy"
  | "villa_contact_click"
  | "booking_calendar_click";

function trackHoneymoonEvent(
  event: HoneymoonEvent,
  landingGroup: CommercialLandingGroup,
  locale: BlogLocale,
  nights?: number,
) {
  if (!hasCookieConsent("analytics")) return false;
  // Do not send travel dates, preferences, private requests or message text.
  pushGoogleTagManagerEvent({
    event,
    landing_group: landingGroup,
    ad_group_id: String(landingGroup).padStart(2, "0"),
    language: locale,
    page_language: locale,
    ...(nights !== undefined ? { nights } : {}),
    cta_position: "article_body",
    placement: "honeymoon_planner",
  });
  return true;
}

const inputClassName = "block min-h-12 w-full min-w-0 rounded-md border border-brand-dark/20 bg-white px-3 py-2 text-[14px] text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-invalid:border-red-700";
const actionClassName = "inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";

export default function HoneymoonPlanner({
  locale,
  landingGroup = 18,
}: Props) {
  const t = useTranslations("HoneymoonPlanner");
  const id = useId();
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState<Field>({ value: "", badInput: false });
  const [checkOut, setCheckOut] = useState<Field>({ value: "", badInput: false });
  const [dayPlan, setDayPlan] = useState<DayPlan>("slow");
  const [villa, setVilla] = useState<VillaPreference>("balcony");
  const [pool, setPool] = useState<PoolPreference>("shared");
  const [editedDraft, setEditedDraft] = useState<EditedDraft | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [busy, setBusy] = useState(false);
  const trackedReady = useRef(false);
  const copyPending = useRef(false);
  const revision = useRef(0);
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
  const draftKey = makeDraftKey(locale, checkIn, checkOut, stay, dayPlan, villa, pool);
  const validPlan = draftKey !== null;
  const formatter = new Intl.DateTimeFormat(locale, {
    year: "numeric", month: "long", day: "numeric", weekday: "long", timeZone: "UTC",
  });
  const dateLabel = (date: number | null) => date === null ? "" : formatter.format(date);
  const firstDayLabel = dateLabel(stay.firstFullDay);
  const suggestedDate = stay.suggestedCheckOut
    ? dateLabel(parseUtcDate(stay.suggestedCheckOut))
    : "";
  const generated = validPlan
    ? [
        t("draft.greeting"),
        t("draft.dates", { checkIn: dateLabel(stay.start), checkOut: dateLabel(stay.end) }),
        t("draft.duration", { duration: t("nights", { count: stay.nights }) }),
        t("draft.guests"),
        t(`dayPlans.${dayPlan}.question`),
        t(`villaPreferences.${villa}.question`),
        t("draft.pool"),
        t("draft.request"),
        t("draft.thanks"),
      ].join("\n\n")
    : "";
  const { draft, stale, canCopy } = resolveDraft(draftKey, editedDraft, generated);

  // Only the first valid plan in this mounted planner is counted. Debounce
  // quick changes and check Istanbul's date again before emitting an event.
  useEffect(() => {
    if (!draftKey || trackedReady.current) return;
    const timeout = window.setTimeout(() => {
      if (!trackedReady.current && checkIn.value >= getIstanbulToday()) {
        trackedReady.current = trackHoneymoonEvent("honeymoon_plan_ready", landingGroup, locale, stay.nights);
      }
    }, 500);
    return () => window.clearTimeout(timeout);
  }, [draftKey, checkIn.value, landingGroup, locale, stay.nights]);

  const contactHref = `${contactUrls[locale]}?source=commercial-blog&landingGroup=${String(landingGroup).padStart(2, "0")}#contactForm`;

  function resetCopyStatus() {
    revision.current += 1;
    setCopyStatus("idle");
  }

  function updateField(setField: (field: Field) => void, event: ChangeEvent<HTMLInputElement>) {
    if (copyPending.current) return;
    resetCopyStatus();
    setToday(getIstanbulToday());
    setField({ value: event.currentTarget.value, badInput: event.currentTarget.validity.badInput });
  }

  function chooseOption<T extends string>(setValue: (value: T) => void, value: T) {
    if (copyPending.current) return;
    resetCopyStatus();
    setToday(getIstanbulToday());
    setValue(value);
  }

  function useSuggestedDate() {
    if (!stay.suggestedCheckOut || copyPending.current) return;
    resetCopyStatus();
    setToday(getIstanbulToday());
    setCheckOut({ value: stay.suggestedCheckOut, badInput: false });
  }

  async function copyDraft() {
    const currentToday = getIstanbulToday();
    setToday(currentToday);
    if (!canCopy || copyPending.current || pool !== "shared" || getStay(checkIn, checkOut, currentToday).error) return;
    const currentRevision = revision.current;
    copyPending.current = true;
    setBusy(true);
    setCopyStatus("copying");

    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft);
      // The promise resolving is the only success path.
      if (revision.current === currentRevision) {
        setCopyStatus("copied");
        trackHoneymoonEvent("honeymoon_request_copy", landingGroup, locale, stay.nights);
      }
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
  }

  function renderChoices<T extends string>(
    name: string,
    options: readonly T[],
    selected: T,
    setValue: (value: T) => void,
    title: string,
    label: (option: T) => string,
  ) {
    return (
      <fieldset disabled={busy} className="mt-5 min-w-0">
        <legend className="mb-3 text-sm font-semibold">{title}</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {options.map((option) => (
            <label key={option} className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-md border px-3 py-3 text-sm font-medium focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark ${selected === option ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white text-brand-dark"}`}>
              <input
                type="radio"
                name={`${id}-${name}`}
                value={option}
                checked={selected === option}
                onChange={() => chooseOption(setValue, option)}
                className="size-4 shrink-0 accent-[#927b57]"
              />
              <span>{label(option)}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <h3 id={`${id}-title`} className="font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">{t("title")}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>
      <p className="mt-3 rounded-md border border-[#e2d9c9] bg-white/70 p-3 text-sm leading-relaxed">{t("propertyInfo")}</p>

      {renderChoices("pool", POOL_PREFERENCES, pool, setPool, t("poolLabel"), (option) => t(`poolPreferences.${option}`))}

      {pool === "private" ? (
        <p role="status" className="mt-4 rounded-md border border-[#d7bc87] bg-[#fff6e3] p-4 text-sm leading-relaxed">{t("privatePoolWarning")}</p>
      ) : (
        <>
          <fieldset disabled={!today || busy} className="mt-6 min-w-0">
            <legend className="mb-2 text-sm font-semibold">{t("datesLabel")}</legend>
            <p className="mb-3 text-sm font-medium">{t("twoAdults")}</p>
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
                  {!!stay.suggestedCheckOut && <p className="mt-2 text-sm font-medium">{t("suggestedDate", { date: suggestedDate })}</p>}
                </>
              ) : (
                <>
                  <dl className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-xs font-semibold text-text-label">{t("checkIn")}</dt>
                      <dd className="mt-1 text-sm font-medium">{dateLabel(stay.start)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-text-label">{t("checkOut")}</dt>
                      <dd className="mt-1 text-sm font-medium">{dateLabel(stay.end)}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 border-t border-[#e2d9c9] pt-3 text-sm font-semibold">{t("nights", { count: stay.nights })}</p>
                </>
              )}
            </div>
            {!!stay.suggestedCheckOut && (
              <button type="button" onClick={useSuggestedDate} className={`${actionClassName} mt-3 bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>{t("useSuggestedDate")}</button>
            )}
          </fieldset>

          {renderChoices("day", DAY_PLANS, dayPlan, setDayPlan, t("dayPlanLabel"), (option) => t(`dayPlans.${option}.label`))}
          {renderChoices("villa", VILLA_PREFERENCES, villa, setVilla, t("villaPreferenceLabel"), (option) => t(`villaPreferences.${option}.label`))}

          {validPlan && (
            <div className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
              <h4 className="font-serif text-2xl font-normal">{t("firstDay", { date: firstDayLabel })}</h4>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div><dt className="font-semibold">{t("morning")}</dt><dd className="mt-1 text-text-body">{t(`dayPlans.${dayPlan}.morning`)}</dd></div>
                <div><dt className="font-semibold">{t("afternoon")}</dt><dd className="mt-1 text-text-body">{t(`dayPlans.${dayPlan}.afternoon`)}</dd></div>
                <div><dt className="font-semibold">{t("evening")}</dt><dd className="mt-1 text-text-body">{t(`villaPreferences.${villa}.evening`)}</dd></div>
                <div><dt className="font-semibold">{t("villaTip")}</dt><dd className="mt-1 text-text-body">{t(`villaPreferences.${villa}.tip`)}</dd></div>
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-text-body">{t("planNote")}</p>
            </div>
          )}

          <div className="mt-5 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
            <label htmlFor={`${id}-draft`} className="block text-xs font-semibold uppercase tracking-[0.12em] text-text-label">{t("draftLabel")}</label>
            <textarea
              ref={outputRef}
              id={`${id}-draft`}
              rows={10}
              value={draft}
              disabled={!validPlan}
              readOnly={stale || busy}
              onChange={(event) => {
                if (!draftKey || stale || copyPending.current) return;
                resetCopyStatus();
                setEditedDraft({ key: draftKey, text: event.currentTarget.value });
              }}
              placeholder={t("draftPlaceholder")}
              aria-describedby={`${id}-edit-help ${id}-copy-help`}
              className={`${inputClassName} mt-3 resize-y whitespace-pre-wrap leading-relaxed`}
            />
            <p id={`${id}-edit-help`} role="status" className={`mt-3 text-sm leading-relaxed ${stale ? "rounded-md border border-[#d7bc87] bg-[#fff6e3] p-3" : "text-text-body"}`}>
              {validPlan ? t(stale ? "staleDraft" : "editHelp") : ""}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" disabled={!canCopy || busy} onClick={copyDraft} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50`}>{t("copyAction")}</button>
              {validPlan && editedDraft !== null && (
                <button type="button" disabled={busy} onClick={() => { resetCopyStatus(); setEditedDraft(null); }} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white disabled:opacity-50`}>{t("regenerateAction")}</button>
              )}
            </div>
            <p id={`${id}-copy-help`} className="mt-3 text-xs leading-relaxed text-text-body">{t("copyHelp")}</p>
            <p role="status" aria-atomic="true" className="mt-2 text-sm font-medium">{canCopy && copyStatus !== "idle" ? t(copyStatus === "manual" ? "manualCopy" : copyStatus) : ""}</p>
          </div>
        </>
      )}

      <p className="mt-4 text-xs leading-relaxed text-text-body">{t("disclaimer")}</p>
      <noscript><p className="mt-3 text-sm text-text-body">{t("noScript")}</p></noscript>

      <div className="mt-5 flex flex-wrap gap-3">
        <a href={contactHref} onClick={() => trackHoneymoonEvent("villa_contact_click", landingGroup, locale, validPlan ? stay.nights : undefined)} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}>
          {t("contactAction")} <span aria-hidden="true">↗</span>
        </a>
        {pool === "shared" && (
          <a href={calendarUrls[locale]} target="_blank" rel="noopener noreferrer" onClick={() => trackHoneymoonEvent("booking_calendar_click", landingGroup, locale, validPlan ? stay.nights : undefined)} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>
            {t("calendarAction")} <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </section>
  );
}
