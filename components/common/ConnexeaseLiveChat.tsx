"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Script from "next/script";
import { useTranslations } from "next-intl";

import { siteConfig } from "@/data/site";
import type { Locale } from "@/i18n/routing";

import {
  COOKIE_CONSENT_KEY,
  getCookieConsent,
  getServerCookieConsentSnapshot,
  hasCookieConsent,
  subscribeToCookieConsent,
  type CookieConsentSnapshot,
} from "@/lib/cookieConsent";

const WEB_MESSENGER_SRC =
  "https://cdn.livechat.connexease.com/connexease.1.1.15.min.js";

const COLLAPSED_MESSENGER_MAX_WIDTH = 120;
const COLLAPSED_MESSENGER_MAX_HEIGHT = 130;
const MESSENGER_RESIZE_DIRECTION_THRESHOLD = 4;

function getPixelValue(value: string): number | null {
  const match = /^([0-9]+(?:\.[0-9]+)?)px$/i.exec(value.trim());

  if (!match) return null;

  const parsed = Number(match[1]);

  return Number.isFinite(parsed) ? parsed : null;
}

function hasCollapsedTargetSize(frame: HTMLIFrameElement): boolean {
  const width = getPixelValue(frame.style.width);
  const height = getPixelValue(frame.style.height);

  return (
    width !== null &&
    height !== null &&
    width > 0 &&
    height > 0 &&
    width <= COLLAPSED_MESSENGER_MAX_WIDTH &&
    height <= COLLAPSED_MESSENGER_MAX_HEIGHT
  );
}

const connexeaseLocales: Record<Locale, string> = {
  tr: "tr-TR",
  en: "en-GB",
  de: "de-DE",
  ru: "ru-RU",
};

type MessengerSettings = Record<string, unknown> & {
  customText?: Record<string, string>;
};

type SettingsResponse = {
  integration_id: string;
  setting?: {
    default_settings?: MessengerSettings;
  };
};

type ConnexeaseApi = {
  destroy: () => Promise<unknown> | void;
  init: (settings: MessengerSettings) => Promise<unknown>;
  open: () => Promise<unknown> | void;
};

declare global {
  interface Window {
    Connexease?: ConnexeaseApi;
    __connexeaseInitialized?: boolean;
    __connexeaseLocale?: Locale;
  }
}

type Props = {
  locale: Locale;
  active?: boolean;
  onFailure?: () => void;
};

// Keep watching consent while the third-party runtime
// may still be active, even if the component unmounts.
let stopWatchingFunctionalConsent:
  | (() => void)
  | undefined;

// Destroy the messenger when functional consent is withdrawn.
async function destroyChatAfterWithdrawal(): Promise<void> {
  try {
    await window.Connexease?.destroy();
  } catch (error) {
    console.error(
      "Connexease chat could not be destroyed.",
      error
    );
  } finally {
    window.__connexeaseInitialized = false;
    window.__connexeaseLocale = undefined;
  }
}

// Avoid restoring an older consent after a failed storage write.
function canReloadWithoutFunctionalConsent(): boolean {
  try {
    const raw = window.localStorage.getItem(
      COOKIE_CONSENT_KEY
    );

    if (raw === null) return true;

    const stored = JSON.parse(raw) as {
      functional?: unknown;
      expiresAt?: unknown;
    } | null;

    return (
      stored?.functional !== true ||
      (
        typeof stored.expiresAt === "number" &&
        stored.expiresAt <= Date.now()
      )
    );
  } catch {
    return false;
  }
}

// Stop the messenger when functional consent is withdrawn.
function watchFunctionalConsent(): void {
  if (stopWatchingFunctionalConsent) return;

  function handleConsentChange() {
    if (hasCookieConsent("functional")) return;

    stopWatchingFunctionalConsent?.();
    stopWatchingFunctionalConsent = undefined;

    void destroyChatAfterWithdrawal();

    // Reload to remove the already executed third-party runtime.
    // Only reload if the stored preference will remain denied.
    if (canReloadWithoutFunctionalConsent()) {
      window.location.reload();
    }
  }

  stopWatchingFunctionalConsent =
    subscribeToCookieConsent(handleConsentChange);

  handleConsentChange();
}

export default function ConnexeaseLiveChat({
  locale,
  active = false,
  onFailure,
}: Props) {
  const t = useTranslations("ConnexeaseChat");

  const consent =
    useSyncExternalStore<CookieConsentSnapshot>(
      subscribeToCookieConsent,
      getCookieConsent,
      getServerCookieConsentSnapshot
    );

  const functionalAllowed =
    consent !== "pending" &&
    consent?.functional === true;

  const [scriptReady, setScriptReady] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);

  const initializationRef =
    useRef<Promise<void> | null>(null);
  const activeRef = useRef(active);

  // Watch for consent withdrawal after the script is allowed.
  useEffect(() => {
    if (!functionalAllowed) return;

    watchFunctionalConsent();
  }, [functionalAllowed]);

  // Connexease leaves its own launcher iframe behind after the
  // conversation window is closed. Minta Hills already provides the
  // assistant launcher, so hide only this duplicate collapsed state.
  // ResizeObserver restores the iframe as soon as Connexease opens it.
  useEffect(() => {
    if (!functionalAllowed) return;

    let observedFrame: HTMLIFrameElement | null = null;
    let resizeObserver: ResizeObserver | null = null;
    let frameMutationObserver: MutationObserver | null = null;
    let previousWidth = 0;
    let previousHeight = 0;

    function setFrameHidden(
      frame: HTMLIFrameElement,
      hidden: boolean
    ) {
      const isForcedHidden =
        frame.dataset.connexeaseForcedHidden === "true";

      if (hidden && !isForcedHidden) {
        frame.dataset.connexeaseForcedHidden = "true";
        frame.style.setProperty(
          "visibility",
          "hidden",
          "important"
        );
        frame.style.setProperty(
          "opacity",
          "0",
          "important"
        );
        frame.style.setProperty(
          "pointer-events",
          "none",
          "important"
        );
        return;
      }

      if (!hidden && isForcedHidden) {
        delete frame.dataset.connexeaseForcedHidden;
        frame.style.removeProperty("visibility");
        frame.style.removeProperty("opacity");
        frame.style.removeProperty("pointer-events");
      }
    }

    function updateFrameState(frame: HTMLIFrameElement) {
      const { width, height } =
        frame.getBoundingClientRect();

      const isCollapsed =
        hasCollapsedTargetSize(frame) ||
        (
          width > 0 &&
          height > 0 &&
          width <= COLLAPSED_MESSENGER_MAX_WIDTH &&
          height <= COLLAPSED_MESSENGER_MAX_HEIGHT
        );

      const wasExpanded =
        previousWidth > COLLAPSED_MESSENGER_MAX_WIDTH ||
        previousHeight > COLLAPSED_MESSENGER_MAX_HEIGHT;

      const isGrowing =
        width >
          previousWidth +
            MESSENGER_RESIZE_DIRECTION_THRESHOLD ||
        height >
          previousHeight +
            MESSENGER_RESIZE_DIRECTION_THRESHOLD;

      const isStartingToClose =
        wasExpanded &&
        !isCollapsed &&
        (
          width <
            previousWidth -
              MESSENGER_RESIZE_DIRECTION_THRESHOLD ||
          height <
            previousHeight -
              MESSENGER_RESIZE_DIRECTION_THRESHOLD
        );

      if (isGrowing) {
        frame.dataset.connexeaseClosing = "false";
      } else if (isStartingToClose) {
        frame.dataset.connexeaseClosing = "true";
      }

      const shouldHideFrame =
        isCollapsed ||
        frame.dataset.connexeaseClosing === "true" ||
        !activeRef.current;

      setFrameHidden(frame, shouldHideFrame);

      frame.dataset.connexeaseCollapsed = String(
        isCollapsed
      );
      frame.dataset.connexeaseActive = String(
        activeRef.current
      );

      previousWidth = width;
      previousHeight = height;
    }

    function observeMessengerFrame() {
      const frame =
        document.querySelector<HTMLIFrameElement>(
          "#web-messenger-container"
        );

      if (!frame || frame === observedFrame) return;

      resizeObserver?.disconnect();
      frameMutationObserver?.disconnect();
      observedFrame?.removeAttribute(
        "data-connexease-collapsed"
      );

      observedFrame = frame;
      previousWidth = 0;
      previousHeight = 0;
      frame.dataset.connexeaseManaged = "true";
      frame.dataset.connexeaseClosing = "false";
      resizeObserver = new ResizeObserver(() => {
        updateFrameState(frame);
      });
      frameMutationObserver = new MutationObserver(() => {
        updateFrameState(frame);
      });

      resizeObserver.observe(frame);
      frameMutationObserver.observe(frame, {
        attributes: true,
        attributeFilter: ["class", "height", "style", "width"],
      });
      updateFrameState(frame);
    }

    const mutationObserver = new MutationObserver(
      observeMessengerFrame
    );

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    observeMessengerFrame();

    return () => {
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
      frameMutationObserver?.disconnect();
      observedFrame?.removeAttribute(
        "data-connexease-collapsed"
      );
      observedFrame?.removeAttribute(
        "data-connexease-active"
      );
      observedFrame?.removeAttribute(
        "data-connexease-managed"
      );
      observedFrame?.removeAttribute(
        "data-connexease-closing"
      );

      if (
        observedFrame?.dataset.connexeaseForcedHidden ===
        "true"
      ) {
        delete observedFrame.dataset.connexeaseForcedHidden;
        observedFrame.style.removeProperty("visibility");
        observedFrame.style.removeProperty("opacity");
        observedFrame.style.removeProperty("pointer-events");
      }
    };
  }, [functionalAllowed]);

  useEffect(() => {
    activeRef.current = active;

    if (!functionalAllowed) return;

    const frame =
      document.querySelector<HTMLIFrameElement>(
        "#web-messenger-container"
      );

    if (frame) {
      frame.dataset.connexeaseActive = String(active);
    }
  }, [active, functionalAllowed]);

  const initializeChat = useCallback(async () => {
    // Do not initialize without functional consent.
    if (!hasCookieConsent("functional")) {
      return;
    }

    const messenger = window.Connexease;

    if (!messenger) {
      throw new Error(
        "Connexease messenger could not be loaded."
      );
    }

    if (
      window.__connexeaseInitialized &&
      window.__connexeaseLocale === locale
    ) {
      return;
    }

    if (initializationRef.current) {
      await initializationRef.current;

      // Consent may have changed while waiting.
      if (!hasCookieConsent("functional")) {
        return;
      }

      if (
        window.__connexeaseInitialized &&
        window.__connexeaseLocale === locale
      ) {
        return;
      }
    }

    const initialization = (async () => {
      try {
        const response = await fetch(
          `https://cdn.allinone.connexease.com/livechat/settings/${siteConfig.connexease.messengerId}.json`
        );

        if (!response.ok) {
          throw new Error(
            `Settings request failed with ${response.status}.`
          );
        }

        const data =
          (await response.json()) as SettingsResponse;

        // Check consent again after the asynchronous request.
        if (!hasCookieConsent("functional")) {
          return;
        }

        const defaultSettings =
          data.setting?.default_settings ?? {};

        if (window.__connexeaseInitialized) {
          await messenger.destroy();

          window.__connexeaseInitialized = false;
        }

        // Do not start the messenger if consent was withdrawn.
        if (!hasCookieConsent("functional")) {
          return;
        }

        await messenger.init({
          ...defaultSettings,

          integrationId: data.integration_id,

          locale: connexeaseLocales[locale],

          customText: {
            ...defaultSettings.customText,

            headerText: t("header"),
            introAppText: t("greeting"),
            inputPlaceholder: t("inputPlaceholder"),
            sendButtonText: t("send"),

            conversationListHeaderText:
              t("conversations"),

            conversationListPreviewUserText:
              t("you"),

            newConversationButtonText:
              t("newConversation"),

            prechatCaptureGreetingText:
              t("greeting"),
          },
        });

        // Consent may have been withdrawn during initialization.
        if (!hasCookieConsent("functional")) {
          await destroyChatAfterWithdrawal();
          return;
        }

        window.__connexeaseInitialized = true;
        window.__connexeaseLocale = locale;
      } catch (error) {
        window.__connexeaseInitialized = false;
        throw error;
      }
    })();

    initializationRef.current = initialization;

    try {
      await initialization;
    } finally {
      if (
        initializationRef.current === initialization
      ) {
        initializationRef.current = null;
      }
    }
  }, [locale, t]);

  useEffect(() => {
    // Require functional consent before opening the chat.
    if (!active || !functionalAllowed) return;

    if (scriptFailed) {
      onFailure?.();
      return;
    }

    if (!scriptReady && !window.Connexease) {
      return;
    }

    let cancelled = false;

    async function openChat() {
      try {
        await initializeChat();

        if (
          cancelled ||
          !hasCookieConsent("functional")
        ) {
          return;
        }

        if (!window.Connexease) {
          throw new Error(
            "Connexease is unavailable."
          );
        }

        await window.Connexease.open();
      } catch (error) {
        // Withdrawing consent is not a messenger failure.
        if (
          cancelled ||
          !hasCookieConsent("functional")
        ) {
          return;
        }

        console.error(
          "Connexease chat could not be opened.",
          error
        );

        onFailure?.();
      }
    }

    void openChat();

    return () => {
      cancelled = true;
    };
  }, [
    active,
    functionalAllowed,
    scriptReady,
    scriptFailed,
    initializeChat,
    onFailure,
  ]);

  // Do not load the third-party script without consent.
  if (!functionalAllowed) {
    return null;
  }

  return (
    <Script
      id="connexease-live-chat"
      src={WEB_MESSENGER_SRC}
      strategy="afterInteractive"
      onReady={() => {
        setScriptReady(true);
      }}
      onError={() => {
        setScriptFailed(true);

        console.error(
          "Connexease script failed to load."
        );
      }}
    />
  );
}
