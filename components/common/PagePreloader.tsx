"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { siteConfig } from "@/data/site";

const MOBILE_FADE_DURATION = 300;
const DESKTOP_FADE_DURATION = 900;

const MOBILE_MAX_WAIT_DURATION = 1200;
const DESKTOP_MAX_WAIT_DURATION = 5000;

export default function PagePreloader() {
  const [isLeaving, setIsLeaving] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let dismissed = false;

    let fallbackTimeout: number | undefined;
    let removalTimeout: number | undefined;

    const isMobile = window.matchMedia(
      "(max-width: 767px)"
    ).matches;

    const fadeDuration = isMobile
      ? MOBILE_FADE_DURATION
      : DESKTOP_FADE_DURATION;

    const maxWaitDuration = isMobile
      ? MOBILE_MAX_WAIT_DURATION
      : DESKTOP_MAX_WAIT_DURATION;

    function dismissPreloader() {
      if (dismissed) return;

      dismissed = true;

      window.clearTimeout(fallbackTimeout);

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      setIsLeaving(true);

      removalTimeout = window.setTimeout(
        () => {
          setIsVisible(false);
        },
        reducedMotion ? 0 : fadeDuration
      );
    }

    if (isMobile) {
      // On mobile, do not wait for all page resources.
      if (document.readyState !== "loading") {
        fallbackTimeout = window.setTimeout(
          dismissPreloader,
          0
        );
      } else {
        document.addEventListener(
          "DOMContentLoaded",
          dismissPreloader,
          { once: true }
        );

        fallbackTimeout = window.setTimeout(
          dismissPreloader,
          maxWaitDuration
        );
      }
    } else {
      // Preserve the existing desktop loading behavior.
      if (document.readyState === "complete") {
        fallbackTimeout = window.setTimeout(
          dismissPreloader,
          0
        );
      } else {
        window.addEventListener(
          "load",
          dismissPreloader,
          { once: true }
        );

        fallbackTimeout = window.setTimeout(
          dismissPreloader,
          maxWaitDuration
        );
      }
    }

    return () => {
      dismissed = true;

      document.removeEventListener(
        "DOMContentLoaded",
        dismissPreloader
      );

      window.removeEventListener(
        "load",
        dismissPreloader
      );

      window.clearTimeout(fallbackTimeout);
      window.clearTimeout(removalTimeout);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className={`
        animate-preloader-safety

        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-black

        transition-opacity duration-300
        md:duration-[900ms]
        ease-in-out

        motion-reduce:transition-none

        ${
          isLeaving
            ? "pointer-events-none opacity-0"
            : "opacity-100"
        }
      `}
    >
      <Image
        src={siteConfig.logo}
        alt=""
        width={320}
        height={320}
        loading="eager"
        sizes="(min-width: 768px) 200px, 150px"
        className={`
          size-[150px] object-contain

          transition-transform duration-300
          md:duration-[900ms]
          ease-in-out

          md:size-[200px]

          motion-reduce:transition-none

          ${isLeaving ? "scale-105" : "scale-100"}
        `}
      />
    </div>
  );
}