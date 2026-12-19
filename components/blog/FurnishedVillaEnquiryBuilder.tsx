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

const TOPICS = [
  "cookware",
  "coffeeFilters",
  "dishwasherTablets",
  "laundry",
  "babyEquipment",
  "linen",
] as const;

type EnquiryTopic = (typeof TOPICS)[number];
type CopyStatus = "idle" | "copying" | "copied" | "manual";

type DraftCopy = {
  greeting: string;
  dates: string;
  guests: string;
  request: string;
  thanks: string;
  questions: Record<EnquiryTopic, string>;
};

function updateTopics(
  current: readonly EnquiryTopic[],
  topic: EnquiryTopic,
  checked: boolean,
): EnquiryTopic[] {
  // Use a stable order, prevent duplicates and remove unchecked questions.
  return TOPICS.filter((item) =>
    item === topic ? checked : current.includes(item),
  );
}

function buildDraft(
  selected: readonly EnquiryTopic[],
  copy: DraftCopy,
): string {
  const topics = TOPICS.filter((topic) => selected.includes(topic));
  if (topics.length === 0) return "";

  return [
    copy.greeting,
    [copy.dates, copy.guests].join("\n"),
    copy.request,
    topics.map((topic) => `- ${copy.questions[topic]}`).join("\n"),
    copy.thanks,
  ].join("\n\n");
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
  selectedTopicCount: number,
): boolean {
  try {
    if (!hasCookieConsent("analytics")) return false;

    // No message text, selected topic IDs, dates or personal information.
    pushGoogleTagManagerEvent({
      event,
      landing_group: landingGroup,
      ad_group_id: String(landingGroup).padStart(2, "0"),
      language: locale,
      page_language: locale,
      selected_topic_count: selectedTopicCount,
      cta_position: "article_body",
      placement: "furnished_villa_enquiry_builder",
    });

    return true;
  } catch {
    // Analytics must never block the enquiry tool.
    return false;
  }
}

const actionClassName =
  "inline-flex min-h-11 items-center justify-center border border-brand-dark px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50";

export default function FurnishedVillaEnquiryBuilder({
  locale,
  landingGroup = 21,
}: Props) {
  const t = useTranslations("FurnishedVillaEnquiryBuilder");
  const id = useId();

  const [selected, setSelected] = useState<readonly EnquiryTopic[]>([]);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [busy, setBusy] = useState(false);

  const trackedReady = useRef(false);
  const copyPending = useRef(false);
  const outputRef = useRef<HTMLTextAreaElement>(null);

  const contactHref = `${contactUrls[locale]}?source=commercial-blog&landingGroup=${String(landingGroup).padStart(2, "0")}#contactForm`;

  const draft = buildDraft(selected, {
    greeting: t("draft.greeting"),
    dates: t("draft.dates"),
    guests: t("draft.guests"),
    request: t("draft.request"),
    thanks: t("draft.thanks"),
    questions: {
      cookware: t("topics.cookware.question"),
      coffeeFilters: t("topics.coffeeFilters.question"),
      dishwasherTablets: t("topics.dishwasherTablets.question"),
      laundry: t("topics.laundry.question"),
      babyEquipment: t("topics.babyEquipment.question"),
      linen: t("topics.linen.question"),
    },
  });

  function changeTopic(topic: EnquiryTopic, checked: boolean) {
    if (copyPending.current) return;

    const next = updateTopics(selected, topic, checked);
    setSelected(next);
    setCopyStatus("idle");

    // Track the first non-empty selection only once per mount, with consent.
    if (next.length > 0 && !trackedReady.current) {
      trackedReady.current = trackRequest(
        "villa_request_ready",
        landingGroup,
        locale,
        next.length,
      );
    }
  }

  async function copyDraft() {
    if (!draft || copyPending.current) return;

    copyPending.current = true;
    setBusy(true);
    setCopyStatus("copying");

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(draft);
      setCopyStatus("copied");

      trackRequest(
        "villa_request_copy",
        landingGroup,
        locale,
        selected.length,
      );
    } catch {
      setCopyStatus("manual");
      // Keep the draft selectable when clipboard access is unavailable.
      outputRef.current?.focus();
      outputRef.current?.select();
    } finally {
      copyPending.current = false;
      setBusy(false);
    }
  }

  return (
    <section
      id="villa-request"
      aria-labelledby={`${id}-title`}
      className="my-8 min-w-0 scroll-mt-28 rounded-xl border border-[#e2d9c9] bg-[#f5f1e9] p-5 text-brand-dark sm:p-7 md:my-10 md:scroll-mt-36 md:p-8"
    >
      <h3
        id={`${id}-title`}
        className="font-serif text-[clamp(26px,3vw,38px)] font-normal leading-[1.15] tracking-[-0.025em]"
      >
        {t("title")}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-text-body sm:text-base">
        {t("description")}
      </p>

      <fieldset
        disabled={busy}
        aria-describedby={`${id}-selection-help`}
        className="mt-5 min-w-0"
      >
        <legend className="mb-2 text-sm font-semibold">
          {t("topicsLabel")}
        </legend>
        <p id={`${id}-selection-help`} className="mb-3 text-xs leading-relaxed text-text-body">
          {t("selectionHelp")}
        </p>
        <div className="grid min-w-0 gap-2 sm:grid-cols-2">
          {TOPICS.map((topic) => {
            const checked = selected.includes(topic);

            return (
              <label
                key={topic}
                className={`flex min-h-12 min-w-0 cursor-pointer items-center gap-3 rounded-md border px-3 py-3 text-sm font-medium focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-dark ${
                  checked
                    ? "border-brand-dark bg-brand-dark text-white"
                    : "border-brand-dark/20 bg-white"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(event) => changeTopic(topic, event.currentTarget.checked)}
                  className="size-4 shrink-0 accent-[#927b57]"
                />
                <span className="min-w-0 break-words">
                  {t(`topics.${topic}.label`)}
                </span>
              </label>
            );
          })}
        </div>
        <p role="status" aria-atomic="true" className="mt-3 text-sm font-medium">
          {t("selectedCount", { count: selected.length })}
        </p>
      </fieldset>

      <div className="mt-5 min-w-0 rounded-md border border-[#e2d9c9] bg-white/70 p-4 sm:p-5">
        <label
          htmlFor={`${id}-draft`}
          className="block text-xs font-semibold uppercase tracking-[0.12em] text-text-label"
        >
          {t("draftLabel")}
        </label>
        <textarea
          ref={outputRef}
          id={`${id}-draft`}
          value={draft}
          placeholder={t("draftPlaceholder")}
          rows={12}
          readOnly
          aria-describedby={`${id}-draft-help`}
          className="mt-3 block w-full min-w-0 resize-y whitespace-pre-wrap rounded-md border border-brand-dark/20 bg-white px-3 py-3 text-sm leading-relaxed text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
        />
        <p
          id={`${id}-draft-help`}
          className="mt-3 text-xs leading-relaxed text-text-body sm:text-sm"
        >
          {t("draftHelp")}
        </p>
        <button
          type="button"
          disabled={!draft || busy}
          onClick={copyDraft}
          className={`${actionClassName} mt-4 bg-brand-dark text-white hover:bg-brand-charcoal`}
        >
          {t("copyAction")}
        </button>

        <p role="status" aria-atomic="true" className="mt-2 text-sm font-medium">
          {copyStatus === "copying" && t("copying")}
          {copyStatus === "copied" && t("copied")}
          {copyStatus === "manual" && t("manualCopy")}
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-text-body">
        {t("disclaimer")}
      </p>
      <noscript>
        <p className="mt-3 text-sm text-text-body">{t("noScript")}</p>
      </noscript>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={contactHref}
          onClick={() => trackRequest("villa_contact_click", landingGroup, locale, selected.length)}
          className={`${actionClassName} bg-brand-dark text-white hover:bg-brand-charcoal`}
        >
          {t("contactAction")}
        </a>
        <a
          href={calendarUrls[locale]}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackRequest("booking_calendar_click", landingGroup, locale, selected.length)}
          className={`${actionClassName} bg-white text-brand-dark hover:bg-brand-dark hover:text-white`}
        >
          {t("calendarAction")}
        </a>
      </div>
    </section>
  );
}
