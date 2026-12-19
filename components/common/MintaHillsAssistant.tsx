"use client";
import BookingLink from "@/components/common/BookingLink";
import { useTranslations } from "next-intl";
import { trackEvent } from "@/lib/analytics";

import {
  hasCookieConsent,
  openCookiePreferences,
  subscribeToCookieConsent,
} from "@/lib/cookieConsent";

import {
  Bot,
  CalendarCheck,
  Headphones,
  House,
  Send,
  X,
} from "lucide-react";
import { TbMessageCircleUser } from "react-icons/tb";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { assistantCopy } from "@/data/mintaHillsAssistant";
import ConnexeaseLiveChat from "./ConnexeaseLiveChat";

const AUTO_OPEN_DELAY = 3500;
const AUTO_OPEN_STORAGE_KEY =
  "minta-hills-assistant-auto-opened";

type Props = {
  locale: Locale;
  bookingUrl: string;
};

type Message = {
  role: "assistant" | "user";
  content: string;
};

const actionClassName = `
  flex min-h-16 flex-col items-center
  justify-center gap-1.5 px-2 py-2
  text-center text-[10px] font-medium
  leading-snug text-[#232323]
  transition-colors duration-200
  hover:bg-[#f7f5f0]
  focus-visible:outline-2
  focus-visible:outline-[#b99b6c]
  focus-visible:outline-offset-[-2px]
`;

let assistantOpenedInMemory = false;

function rememberAssistantOpened() {
  assistantOpenedInMemory = true;

  if (!hasCookieConsent("functional")) return;

  try {
    sessionStorage.setItem(
      AUTO_OPEN_STORAGE_KEY,
      "true"
    );
  } catch {
    // Storage may be unavailable.
  }
}

function hasAssistantOpened() {
  if (assistantOpenedInMemory) return true;
  if (!hasCookieConsent("functional")) return false;

  try {
    assistantOpenedInMemory =
      sessionStorage.getItem(AUTO_OPEN_STORAGE_KEY) === "true";

    return assistantOpenedInMemory;
  } catch {
    return false;
  }
}

export default function MintaHillsAssistant({
  locale,
  bookingUrl,
}: Props) {
  const copy = assistantCopy[locale];
  const t = useTranslations("CookieConsent");

  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  const [functionalAllowed, setFunctionalAllowed] =
    useState(false);

  const [hasRequestedLiveSupport, setHasRequestedLiveSupport] =
    useState(false);

  const [isLiveSupportActive, setIsLiveSupportActive] =
    useState(false);

  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const launcherRef = useRef<HTMLButtonElement>(null);

  const autoOpenCancelledRef = useRef(false);

  useEffect(() => {
    function handleConsentChange() {
      const nextFunctionalAllowed =
        hasCookieConsent("functional");

      setFunctionalAllowed(nextFunctionalAllowed);

      if (nextFunctionalAllowed) {
        // Preserve the auto-open preference after consent.
        if (assistantOpenedInMemory) {
          rememberAssistantOpened();
        }

        return;
      }

      // Remove optional browser storage.
      try {
        window.sessionStorage.removeItem(
          AUTO_OPEN_STORAGE_KEY
        );
      } catch {
        // Storage may be unavailable.
      }

      setHasRequestedLiveSupport(false);

      // Return to the assistant if live support was active.
      if (isLiveSupportActive) {
        setIsLiveSupportActive(false);
        setIsOpen(true);
      }
    }

    const unsubscribe =
      subscribeToCookieConsent(handleConsentChange);

    handleConsentChange();

    return unsubscribe;
  }, [isLiveSupportActive]);

  // Automatically open once per browser tab session.
  useEffect(() => {
    if (!functionalAllowed) return;
    if (hasAssistantOpened()) return;

    const timeout = window.setTimeout(() => {
      if (
        hasAssistantOpened() ||
        autoOpenCancelledRef.current
      ) {
        return;
      }

      rememberAssistantOpened();
      setIsOpen(true);
    }, AUTO_OPEN_DELAY);

    return () => window.clearTimeout(timeout);
  }, [functionalAllowed]);

  // Automatically scroll to the latest message.
  useEffect(() => {
    if (!isOpen) return;

    const scrollArea = scrollAreaRef.current;

    scrollArea?.scrollTo({
      top: scrollArea.scrollHeight,
      behavior: "smooth",
    });
  }, [isOpen, messages]);

// Close with Escape.
useEffect(() => {
  if (!isOpen) return;

  function handleKeyDown(event: KeyboardEvent) {
    // Let the cookie preferences dialog handle Escape.
    if (
      event.defaultPrevented ||
      document.querySelector(
        'dialog[open][aria-labelledby="cookie-preferences-title"]'
      )
    ) {
      return;
    }

    if (event.key === "Escape") {
      setIsOpen(false);

      window.requestAnimationFrame(() => {
        launcherRef.current?.focus();
      });
    }
  }

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener(
      "keydown",
      handleKeyDown
    );
  };
}, [isOpen]);

  function openAssistant() {
    autoOpenCancelledRef.current = true;
    rememberAssistantOpened();

    setIsLiveSupportActive(false);
    setIsOpen(true);
  }

  function closeAssistant() {
    autoOpenCancelledRef.current = true;
    rememberAssistantOpened();
    setIsOpen(false);
  }

  function sendMessage(rawMessage: string) {
    const message = rawMessage.trim();

    if (!message) return;

    const normalizedMessage =
      message.toLocaleLowerCase(locale);

    const exactMatch = copy.faq.find(
      (item) =>
        item.question.toLocaleLowerCase(locale) ===
        normalizedMessage
    );

    const keywordMatch = copy.faq.find((item) =>
      item.keywords.some((keyword) =>
        normalizedMessage.includes(
          keyword.toLocaleLowerCase(locale)
        )
      )
    );

    const answer =
      exactMatch?.answer ??
      keywordMatch?.answer ??
      copy.fallback;

    setMessages((current) => [
      ...current,
      {
        role: "user",
        content: message,
      },
      {
        role: "assistant",
        content: answer,
      },
    ]);

    setInput("");
  }

 function openLiveSupport() {
  autoOpenCancelledRef.current = true;
  rememberAssistantOpened();

  if (!hasCookieConsent("functional")) {
    const message = t("liveSupportConsentRequired");

    setMessages((current) => {
      const lastMessage = current[current.length - 1];

      if (
        lastMessage?.role === "assistant" &&
        lastMessage.content === message
      ) {
        return current;
      }

      return [
        ...current,
        { role: "assistant", content: message },
      ];
    });

    openCookiePreferences();
    return;
  }

  setIsOpen(false);
  setHasRequestedLiveSupport(true);
  setIsLiveSupportActive(true);
}

  const handleLiveSupportError = useCallback(() => {
    setIsLiveSupportActive(false);
    setIsOpen(true);

    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        content: copy.liveSupportError,
      },
    ]);
  }, [copy.liveSupportError]);

  return (
    <div
      id="minta-hills-chat"
      data-live-support={isLiveSupportActive}
    >
      {hasRequestedLiveSupport && (
        <ConnexeaseLiveChat
          locale={locale}
          active={isLiveSupportActive}
          onFailure={handleLiveSupportError}
        />
      )}

      {isLiveSupportActive ? (
        <button
          type="button"
          aria-label={copy.backToAssistant}
          title={copy.backToAssistant}
          onClick={openAssistant}
          className="
            fixed bottom-6 right-[10px] z-[100]
            inline-flex size-[52px] items-center
            justify-center rounded-full
            border border-white/70
            bg-[#232323] text-white
            shadow-lg transition-colors
            hover:bg-white hover:text-[#232323]
            md:right-[22px]
            lg:right-[18px] lg:size-[60px]
          "
        >
          <TbMessageCircleUser
            aria-hidden="true"
            className="size-5"
          />
        </button>
      ) : isOpen ? (
        <section
          aria-label={copy.title}
          className="
            fixed inset-x-3 bottom-4 z-[100]
            flex h-[min(42rem,calc(100dvh-2rem))]
            flex-col overflow-hidden
            border border-[#232323]/15
            bg-[#f7f5f0]
            shadow-[0_24px_80px_rgba(0,0,0,0.25)]
            sm:inset-x-auto sm:bottom-6
            sm:right-6 sm:w-[25rem]
            sm:h-[min(42rem,calc(100dvh-3rem))]
          "
        >
          {/* Header */}
          <header
            className="
              flex shrink-0 items-center
              justify-between gap-4
              bg-[#232323] px-5 py-4
              text-white
            "
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="
                  inline-flex size-10 shrink-0
                  items-center justify-center
                  rounded-full border border-white/25
                  bg-white/10
                "
              >
                <TbMessageCircleUser
                  aria-hidden="true"
                  className="size-5 text-[#d5bd99]"
                />
              </span>

              <div className="min-w-0">
                <h2
                  className="
                    truncate text-xl font-medium
                    tracking-wide
                  "
                  style={{
                    fontFamily: "var(--font-cormorant)",
                  }}
                >
                  {copy.title}
                </h2>

                <p className="text-[10px] text-white/65">
                  {copy.status}
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label={copy.close}
              onClick={closeAssistant}
              className="
                inline-flex size-9 shrink-0
                items-center justify-center
                rounded-full transition-colors
                hover:bg-white/10
              "
            >
              <X
                aria-hidden="true"
                className="size-5"
              />
            </button>
          </header>

          {/* Conversation */}
          <div
            ref={scrollAreaRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="
              min-h-0 flex-1 space-y-4
              overflow-y-auto overscroll-contain
              px-4 py-5
            "
          >
            {/* Welcome message */}
            <div className="flex items-start gap-2.5">
              <span
                className="
                  mt-1 inline-flex size-7 shrink-0
                  items-center justify-center
                  rounded-full bg-[#232323]
                  text-white
                "
              >
                <Bot
                  aria-hidden="true"
                  className="size-4"
                />
              </span>

              <p
                className="
                  max-w-[85%] whitespace-pre-line
                  rounded-[1.1rem_1.1rem_1.1rem_0.25rem]
                  border border-[#232323]/10
                  bg-white px-4 py-3
                  text-[13px] leading-6
                  text-[#525252]
                "
              >
                {copy.welcome}
              </p>
            </div>

            {/* Suggested questions */}
            {messages.length === 0 && (
              <div
                className="
                  flex flex-col items-start
                  gap-2 pl-9
                "
              >
                {copy.faq.map((item) => (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() =>
                      sendMessage(item.question)
                    }
                    className="
                      border border-[#232323]/15
                      bg-white px-3 py-2
                      text-left text-xs leading-5
                      text-[#232323]
                      transition-colors
                      hover:border-[#b99b6c]
                      hover:bg-[#fcfaf6]
                    "
                  >
                    {item.question}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation messages */}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex gap-2.5 ${
                  message.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <span
                    className="
                      mt-1 inline-flex size-7 shrink-0
                      items-center justify-center
                      rounded-full bg-[#232323]
                      text-white
                    "
                  >
                    <Bot
                      aria-hidden="true"
                      className="size-4"
                    />
                  </span>
                )}

                <p
                  className={`
                    max-w-[85%] whitespace-pre-line
                    break-words px-4 py-3
                    text-[13px] leading-6
                    ${
                      message.role === "user"
                        ? `
                          rounded-[1.1rem_1.1rem_0.25rem_1.1rem]
                          bg-[#232323] text-white
                        `
                        : `
                          rounded-[1.1rem_1.1rem_1.1rem_0.25rem]
                          border border-[#232323]/10
                          bg-white text-[#525252]
                        `
                    }
                  `}
                >
                  {message.content}
                </p>
              </div>
            ))}
          </div>

          {/* Quick actions */}
          <div
            className="
              grid shrink-0 grid-cols-3
              divide-x divide-[#232323]/10
              border-y border-[#232323]/10
              bg-white
            "
          >
            {/* Rates and availability */}
            <BookingLink
              position="assistant"
              href={bookingUrl}
              target="_blank"
              rel="noopener"
              className={actionClassName}
            >
              <CalendarCheck
                aria-hidden="true"
                className="size-4 text-[#232323]"
              />

              {copy.booking}
            </BookingLink>

            {/* Explore villas */}
            <Link
              href="/villas"
              onClick={closeAssistant}
              className={actionClassName}
            >
              <House
                aria-hidden="true"
                className="size-4 text-[#232323]"
              />

              {copy.villas}
            </Link>

            {/* Live support */}
            <button
              type="button"
              onClick={openLiveSupport}
              className={actionClassName}
            >
              <Headphones
                aria-hidden="true"
                className="size-4 text-[#232323]"
              />

              {copy.liveSupport}
            </button>
          </div>

          {/* Message form */}
          <form
            className="shrink-0 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage(input);
            }}
          >
            <div
              className="
                flex items-end gap-2
                border border-[#232323]/15
                bg-[#faf9f6] p-2
                focus-within:border-[#b99b6c]
              "
            >
              <textarea
                aria-label={copy.placeholder}
                placeholder={copy.placeholder}
                value={input}
                maxLength={800}
                rows={1}
                onChange={(event) =>
                  setInput(event.target.value)
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey &&
                    !event.nativeEvent.isComposing
                  ) {
                    event.preventDefault();
                    sendMessage(input);
                  }
                }}
                className="
                  min-h-10 max-h-28 min-w-0 flex-1
                  resize-none bg-transparent
                  px-2 py-2 text-sm leading-5
                  text-[#333333] outline-none
                  placeholder:text-[#666666]
                "
              />

              <button
                type="submit"
                aria-label={copy.send}
                disabled={!input.trim()}
                className="
                  inline-flex size-10 shrink-0
                  items-center justify-center
                  bg-[#232323] text-white
                  transition-opacity
                  disabled:cursor-not-allowed
                  disabled:opacity-35
                "
              >
                <Send
                  aria-hidden="true"
                  className="size-4"
                />
              </button>
            </div>

            <p
              className="
                mt-2 px-1 text-[9px]
                leading-4 text-[#666666]
              "
            >
              {copy.privacy}
            </p>
          </form>
        </section>
      ) : (
        /* Assistant launcher */
        <button
          ref={launcherRef}
          type="button"
          aria-label={copy.open}
         onClick={() => {
    trackEvent("assistant_open", { cta_position: "launcher" });
    openAssistant();
  }}
          className="
            fixed bottom-4 right-[10px] z-[70]
            inline-flex size-[52px]
            items-center justify-center
            rounded-full border border-white
            bg-[#232323] text-white
            shadow-[0_14px_38px_rgba(0,0,0,0.25)]
            transition-colors duration-200
            hover:border-[#232323]
            hover:bg-white hover:text-[#b99b6c]
            md:right-[22px]
            lg:right-[18px] lg:size-[60px]
          "
        >
          <TbMessageCircleUser
            aria-hidden="true"
            className="size-6"
          />

          <span
            aria-hidden="true"
            className="
              pulse-ring absolute inset-[-1px]
              rounded-full border border-white
            "
          />
        </button>
      )}
    </div>
  );
}
