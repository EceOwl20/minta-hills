"use client";

import { useCallback, useEffect, useRef } from "react";
import Script from "next/script";
import { useTranslations } from "next-intl";

import { siteConfig } from "@/data/site";
import type { Locale } from "@/i18n/routing";

const AUTO_OPEN_DELAY = 3500;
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
};

export default function ConnexeaseLiveChat({ locale }: Props) {
  const t = useTranslations("ConnexeaseChat");
  const openTimerRef = useRef<number | null>(null);
  const initializationRef = useRef<Promise<void> | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current === null) return;

    window.clearTimeout(openTimerRef.current);
    openTimerRef.current = null;
  }, []);

  const scheduleAutoOpen = useCallback(() => {
    clearOpenTimer();

    openTimerRef.current = window.setTimeout(() => {
      try {
        window.Connexease?.open();
      } catch (error) {
        console.error("Connexease chat could not be opened.", error);
      }
    }, AUTO_OPEN_DELAY);
  }, [clearOpenTimer]);

  const initializeChat = useCallback(() => {
    const messenger = window.Connexease;

    if (!messenger) {
      console.error("Connexease messenger could not be loaded.");
      return Promise.resolve();
    }

    if (
      window.__connexeaseInitialized &&
      window.__connexeaseLocale === locale
    ) {
      scheduleAutoOpen();
      return Promise.resolve();
    }

    if (initializationRef.current) {
      return initializationRef.current;
    }

    const initialization = (async () => {
      try {
        const response = await fetch(
          `https://cdn.allinone.connexease.com/livechat/settings/${siteConfig.connexease.messengerId}.json`
        );

        if (!response.ok) {
          throw new Error(`Settings request failed with ${response.status}.`);
        }

        const data = (await response.json()) as SettingsResponse;
        const defaultSettings = data.setting?.default_settings ?? {};

        if (window.__connexeaseInitialized) {
          await messenger.destroy();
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
            conversationListHeaderText: t("conversations"),
            conversationListPreviewUserText: t("you"),
            newConversationButtonText: t("newConversation"),
            prechatCaptureGreetingText: t("greeting"),
          },
        });

        window.__connexeaseInitialized = true;
        window.__connexeaseLocale = locale;
        scheduleAutoOpen();
      } catch (error) {
        window.__connexeaseInitialized = false;
        console.error("Connexease initialization failed.", error);
      } finally {
        initializationRef.current = null;
      }
    })();

    initializationRef.current = initialization;
    return initialization;
  }, [locale, scheduleAutoOpen, t]);

  useEffect(() => {
    if (window.Connexease) {
      void initializeChat();
    }

    return clearOpenTimer;
  }, [clearOpenTimer, initializeChat]);

  return (
    <Script
      id="connexease-live-chat"
      src={WEB_MESSENGER_SRC}
      strategy="afterInteractive"
      onReady={() => {
        void initializeChat();
      }}
      onError={() => {
        console.error("Connexease script failed to load.");
      }}
    />
  );
}
