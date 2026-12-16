"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import type { BlogLocale } from "@/data/blog";
import type { CommercialLandingGroup } from "@/data/commercialBlogTracking";
import { hasCookieConsent } from "@/lib/cookieConsent";
import { pushGoogleTagManagerEvent } from "@/lib/googleTagManager";
import CommercialActionLink from "@/components/blog/CommercialActionLink";

const CHOICES = ["orangeTrees", "shadeCoffee", "familyDining", "mountainView", "gardenAccess", "threeBalconies"] as const;
const TIMES = ["morning", "midday", "lateAfternoon"] as const;
type Choice = (typeof CHOICES)[number];
type Time = (typeof TIMES)[number];
type CopyStatus = "idle" | "copying" | "copied" | "manual";
type Props = { locale: BlogLocale; landingGroup?: CommercialLandingGroup };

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

function optionClassName(selected: boolean) {
  return `min-h-12 rounded-md border px-3 py-3 text-sm font-medium transition-colors ${focusClassName} ${selected ? "border-brand-dark bg-brand-dark text-white" : "border-brand-dark/20 bg-white text-brand-dark hover:border-brand-dark"}`;
}

// The interactive panel is mounted only in the browser. Article content and CTAs remain server-rendered.
export default function OutdoorEnquiryBuilder(props: Props) {
  const hydrated = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  return hydrated ? <OutdoorPanel {...props} /> : null;
}

function OutdoorPanel({ locale, landingGroup = 10 }: Props) {
  const t = useTranslations("OutdoorEnquiryBuilder");
  const id = useId();
  const [expanded, setExpanded] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const [choice, setChoice] = useState<Choice>("orangeTrees");
  const [time, setTime] = useState<Time>("morning");
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [busy, setBusy] = useState(false);
  const copyingRef = useRef(false);
  const revision = useRef(0);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const fact = t(`facts.${choice}`);
  const draft = [t("greeting"), t(`phrases.${time}`), t(`questions.${choice}.${time}`), t("thanks")].join("\n\n");

  function resetCopyStatus() {
    revision.current += 1;
    setCopyStatus("idle");
  }

  async function copyDraft() {
    if (copyingRef.current) return;
    const currentRevision = revision.current;
    copyingRef.current = true;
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
      copyingRef.current = false;
      setBusy(false);
    }
    if (revision.current === currentRevision) setCopyStatus("copied");
     // Only a confirmed clipboard write is counted. No draft text or personal details.
    if (hasCookieConsent("analytics")) {
      pushGoogleTagManagerEvent({
        event: "villa_draft_copy",
        landing_group: landingGroup,
        ad_group_id: String(landingGroup).padStart(2, "0"),
        language: locale,
        page_language: locale,
        cta_position: "outdoor_enquiry_builder",
        placement: "outdoor_enquiry_builder",
        topic: choice,
        time_of_day: time,
      });
    }
  }

  return (
    <section aria-labelledby={`${id}-title`} className="my-8 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:p-8">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#927b57]">{t("eyebrow")}</p>
      <h3 id={`${id}-title`} className="mt-3 font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]">
        <button type="button" aria-expanded={expanded} aria-controls={`${id}-panel`} onClick={() => setExpanded((value) => !value)} className={`flex w-full items-center justify-between gap-4 text-left ${focusClassName}`}>
          <span>{t("title")}</span>
          <span aria-hidden="true" className="shrink-0 text-2xl">{expanded ? "−" : "+"}</span>
        </button>
      </h3>
      <div id={`${id}-panel`} hidden={!expanded}>
        <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">{t("description")}</p>
        <fieldset className="mt-6 min-w-0">
          <legend className="mb-3 text-sm font-semibold">{t("choiceLabel")}</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {CHOICES.map((item) => (
              <button key={item} type="button" aria-pressed={choice === item} onClick={() => { resetCopyStatus(); setChoice(item); }} className={optionClassName(choice === item)}>{t(`choices.${item}`)}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-6 min-w-0">
          <legend className="mb-3 text-sm font-semibold">{t("timeLabel")}</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {TIMES.map((item) => (
              <button key={item} type="button" aria-pressed={time === item} onClick={() => { resetCopyStatus(); setTime(item); }} className={optionClassName(time === item)}>{t(`times.${item}`)}</button>
            ))}
          </div>
        </fieldset>
         <div className="mt-6 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
          <div aria-live="polite" aria-atomic="true">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("factLabel")}</p>
            <p className="mt-2 text-sm leading-relaxed text-text-body">{fact}</p>
            <p className="sr-only">{t("selection", { choice: t(`choices.${choice}`), time: t(`times.${time}`) })}</p>
          </div>
          <label htmlFor={`${id}-draft`} className="mt-5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#927b57]">{t("draftLabel")}</label>
          <textarea ref={outputRef} id={`${id}-draft`} readOnly rows={7} value={draft} aria-describedby={`${id}-copy-help`} className={`mt-3 block w-full min-w-0 resize-y rounded-md border border-brand-dark/20 bg-white px-3 py-3 text-[14px] leading-relaxed text-brand-dark ${focusClassName}`} />
          <button type="button" disabled={busy} onClick={copyDraft} className={`${actionClassName} mt-4 bg-brand-dark text-white hover:bg-brand-charcoal disabled:cursor-not-allowed disabled:opacity-50`}>{t("copyAction")}</button>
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
      </div>
    </section>
  );
}
