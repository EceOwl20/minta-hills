"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import Script from "next/script";
import { useTranslations } from "next-intl";

import { siteConfig } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const WEB_MESSENGER_SRC =
  "https://cdn.livechat.connexease.com/connexease.1.1.15.min.js";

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

export default function ConnexeaseLiveChat({
  locale,
  active = false,
  onFailure,
}: Props) {
  const t = useTranslations("ConnexeaseChat");

  const [scriptReady, setScriptReady] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);

  const initializationRef =
    useRef<Promise<void> | null>(null);

  const initializeChat = useCallback(async () => {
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

        const defaultSettings =
          data.setting?.default_settings ?? {};

        if (window.__connexeaseInitialized) {
          await messenger.destroy();

          window.__connexeaseInitialized = false;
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
    if (!active) return;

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

        if (cancelled) return;

        if (!window.Connexease) {
          throw new Error(
            "Connexease is unavailable."
          );
        }

        await window.Connexease.open();
      } catch (error) {
        console.error(
          "Connexease chat could not be opened.",
          error
        );

        if (!cancelled) {
          onFailure?.();
        }
      }
    }

    void openChat();

    return () => {
      cancelled = true;
    };
  }, [
    active,
    scriptReady,
    scriptFailed,
    initializeChat,
    onFailure,
  ]);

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