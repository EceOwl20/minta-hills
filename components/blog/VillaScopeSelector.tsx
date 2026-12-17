"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

type Props = { locale: BlogLocale; landingGroup?: CommercialLandingGroup };
const PREFERENCES = ["whole", "pool", "garden", "walls", "corner", "nearby"] as const;
type Preference = (typeof PREFERENCES)[number];
type ResultType = "shared_facilities" | "confirmation_required" | "availability_required" | "whole_villa" | "none";
type CopyStatus = "idle" | "copying" | "copied" | "manual";
const RESULT_ORDER = ["pool", "garden", "walls", "corner", "nearby", "whole"] as const;
const RESULT_TYPES = {
  whole: "whole_villa", pool: "shared_facilities", garden: "shared_facilities",
  walls: "confirmation_required", corner: "availability_required", nearby: "availability_required",
} as const satisfies Record<Preference, ResultType>;
const contactUrls: Record<BlogLocale, string> = {
  tr: "/tr/iletisim", en: "/en/contact", de: "/de/kontakt", ru: "/ru/kontakty",
};
const calendarUrls: Record<BlogLocale, string> = {
  tr: "https://minta-hills-kemer.rezervasyonal.com/?language=tr",
  en: "https://minta-hills-kemer.rezervasyonal.com/en/?language=en",
  de: "https://minta-hills-kemer.rezervasyonal.com/de/",
  ru: "https://minta-hills-kemer.rezervasyonal.com/ru/?language=ru",
};
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
const focusClassName = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none";
const actionClassName = `inline-flex min-h-11 items-center justify-center gap-2 border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${focusClassName}`;

function orderedPreferences(selected: readonly Preference[]) {
  return RESULT_ORDER.filter((item) => selected.includes(item));
}
function getResultType(selected: readonly Preference[]): ResultType {
  const first = orderedPreferences(selected)[0];
  return first ? RESULT_TYPES[first] : "none";
}
function togglePreference(selected: readonly Preference[], item: Preference, checked: boolean): Preference[] {
  return PREFERENCES.filter((key) => key === item ? checked : selected.includes(key));
}
// null means automatic draft; an empty edited string is still a user's edit.
function resolveDraft(edited: string | null, generated: string): string {
  return edited === null ? generated : edited;
}

export default function VillaScopeSelector(props: Props) {
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  return hydrated ? <VillaScopePanel {...props} /> : null;
}

function VillaScopePanel({ locale, landingGroup = 13 }: Props) {
  const t = useTranslations("VillaScopeSelector");
  const id = useId();
  const [selected, setSelected] = useState<Preference[]>(["whole"]);
  const [editedDraft, setEditedDraft] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const revision = useRef(0);
  const outputRef = useRef<HTMLTextAreaElement>(null);
  const ordered = orderedPreferences(selected);
  const resultType = getResultType(selected);
  const generated = ordered.length ? [
    t("draft.greeting"), t("draft.intro"),
    ordered.map((item) => `- ${t(`questions.${item}`)}`).join("\n"),
    t("draft.request"), t("draft.thanks"),
  ].join("\n\n") : "";
  const draft = resolveDraft(editedDraft, generated);

  function resetCopyStatus() {
    revision.current += 1;
    setCopyStatus("idle");
  }
  function track(event: "villa_scope_change" | "villa_draft_copy", result: ResultType) {
    if (!hasCookieConsent("analytics")) return;
    pushGoogleTagManagerEvent({
      event, landing_group: landingGroup,
      ad_group_id: String(landingGroup).padStart(2, "0"),
      language: locale, page_language: locale,
      cta_position: "villa_scope_selector", placement: "villa_scope_selector",
      result_type: result,
    });
  }
  function changePreference(item: Preference, checked: boolean) {
    if (selected.includes(item) === checked) return;
    const next = togglePreference(selected, item, checked);
    resetCopyStatus();
    setSelected(next);
    // An edited message is intentionally not replaced on selection changes.
    // Only actual user interactions are measured, never initial hydration.
    track("villa_scope_change", getResultType(next));
  }
  async function copyDraft() {
    if (!draft.trim() || pending.current) return;
    const currentRevision = revision.current;
    const copiedResult = resultType;
    pending.current = true;
    setBusy(true);
    setCopyStatus("copying");
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(draft);
    } catch {
      if (revision.current === currentRevision) {
        const output = outputRef.current;
        if (output) {
          output.focus();
          output.select();
          output.setSelectionRange(0, output.value.length);
        }
        setCopyStatus("manual");
      }
        return;
    } finally {
      pending.current = false;
      setBusy(false);
    }
    if (revision.current === currentRevision) setCopyStatus("copied");
    // Count successful clipboard writes only; never transmit the message.
    track("villa_draft_copy", copiedResult);
  }

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927b57]">{t("eyebrow")}</p>
      <h3 id={`${id}-title`} className="mt-3 font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">{t("title")}</h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>
      <fieldset className="mt-6 min-w-0">
        <legend className="mb-3 text-sm font-semibold">{t("choiceLabel")}</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PREFERENCES.map((item) => {
            const checked = selected.includes(item);
            return (
              <label key={item} className={`flex min-h-12 cursor-pointer items-start gap-3 rounded-md border px-3 py-3 text-sm font-medium transition-colors motion-reduce:transition-none ${checked ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white text-brand-dark hover:border-brand-dark"}`}>
                <input type="checkbox" checked={checked} onChange={(event) => changePreference(item, event.currentTarget.checked)} className={`mt-0.5 size-4 shrink-0 ${checked ? "accent-white" : "accent-brand-dark"} ${focusClassName} ${checked ? "focus-visible:outline-white" : ""}`} />
                <span className="min-w-0">{t(`choices.${item}`)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <div className="mt-6 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("resultLabel")}</p>
          {ordered.length ? (
            <ul className="mt-3 space-y-3">
              {ordered.map((item) => (
                <li key={item} className={`rounded-md border p-3 ${RESULT_TYPES[item] === "shared_facilities" ? "border-[#d7bc87] bg-[#fff6e3]" : "border-brand-dark/10 bg-white"}`}>
                  <p className="text-sm font-semibold">{t(`results.${RESULT_TYPES[item]}`)} — {t(`choices.${item}`)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-text-body">{t(`facts.${item}`)}</p>
                </li>
              ))}
            </ul>
          ) : <p className="mt-2 text-sm leading-relaxed text-text-body">{t("noSelection")}</p>}
        </div>
        <label htmlFor={`${id}-draft`} className="mt-6 block text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("draftLabel")}</label>
        <textarea ref={outputRef} id={`${id}-draft`} rows={9} value={draft} onChange={(event) => { resetCopyStatus(); setEditedDraft(event.currentTarget.value); }} aria-describedby={`${id}-copy-help ${id}-edit-help`} placeholder={t("draftPlaceholder")} className={`mt-3 block w-full min-w-0 resize-y rounded-md border border-brand-dark/20 bg-white px-3 py-3 text-[14px] leading-relaxed text-brand-dark ${focusClassName}`} />
        <p id={`${id}-edit-help`} className="mt-2 text-xs leading-relaxed text-text-body">{editedDraft === null ? t("editHelp") : t("editedHelp")}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" disabled={busy || !draft.trim()} onClick={copyDraft} className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50`}>{t("copyAction")}</button>
          {editedDraft !== null && <button type="button" onClick={() => { resetCopyStatus(); setEditedDraft(null); }} className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}>{t("regenerateAction")}</button>}
        </div>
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