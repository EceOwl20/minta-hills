"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Image from "next/image";

type Slide = {
  id: number;
  src: string;
  alt: string;
};

type Props = {
  slides: Slide[];
  labels: {
    nextSlide: string;
    pauseSlider: string;
    playSlider: string;
  };
};

const AUTOPLAY_DELAY = 6000;
const PRELOAD_DELAY = 4000;

export default function HeroSlider({
  slides,
  labels,
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  const [requestedIndex, setRequestedIndex] =
    useState<number | null>(null);

  const [loadedIndexes, setLoadedIndexes] =
    useState<Set<number>>(() => new Set());
  const loadedIndexesRef = useRef<Set<number>>(new Set());

  const [pendingIndex, setPendingIndex] =
    useState<number | null>(null);

  const totalSlides = slides.length;

  const activateSlide = useCallback(
    (index: number) => {
      setPreviousIndex(activeIndex);
      setActiveIndex(index);
      setPendingIndex(null);
      setRequestedIndex(null);
    },
    [activeIndex]
  );

  // Respect reduced motion preferences.
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function handleChange() {
      setReducedMotion(mediaQuery.matches);
    }

    handleChange();

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Prepare only the next slide before autoplay.
  useEffect(() => {
    if (
      totalSlides <= 1 ||
      isPaused ||
      reducedMotion ||
      pendingIndex !== null
    ) {
      return;
    }

    const nextIndex = (activeIndex + 1) % totalSlides;

    const timeout = window.setTimeout(() => {
      setRequestedIndex(nextIndex);
    }, PRELOAD_DELAY);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    totalSlides,
    isPaused,
    reducedMotion,
    pendingIndex,
  ]);

  // Request the next slide after the autoplay interval.
  useEffect(() => {
    if (
      totalSlides <= 1 ||
      isPaused ||
      reducedMotion ||
      pendingIndex !== null
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % totalSlides;

      setRequestedIndex(nextIndex);

      if (loadedIndexesRef.current.has(nextIndex)) {
        activateSlide(nextIndex);
      } else {
        setPendingIndex(nextIndex);
      }
    }, AUTOPLAY_DELAY);

    return () => window.clearTimeout(timeout);
  }, [
    activeIndex,
    totalSlides,
    isPaused,
    reducedMotion,
    pendingIndex,
    activateSlide,
  ]);

  function handleImageLoad(index: number) {
    loadedIndexesRef.current.add(index);

    setLoadedIndexes((current) => {
      if (current.has(index)) return current;

      const next = new Set(current);
      next.add(index);

      return next;
    });

    if (pendingIndex === index) {
      activateSlide(index);
    }
  }

  function handleImageError(index: number) {
    setRequestedIndex((current) =>
      current === index ? null : current
    );

    setPendingIndex((current) =>
      current === index ? null : current
    );
  }

  function handleNext() {
    if (
      totalSlides <= 1 ||
      pendingIndex !== null
    ) {
      return;
    }

    const nextIndex = (activeIndex + 1) % totalSlides;

    setRequestedIndex(nextIndex);

    if (loadedIndexesRef.current.has(nextIndex)) {
      activateSlide(nextIndex);
    } else {
      setPendingIndex(nextIndex);
    }
  }

  function formatNumber(value: number) {
    return String(value).padStart(2, "0");
  }

  if (totalSlides === 0) return null;

  return (
    <>
      {/* Background images */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const isPrevious = index === previousIndex;

          const shouldRender =
            isActive ||
            isPrevious ||
            index === requestedIndex ||
            loadedIndexes.has(index);

          // Avoid loading every slide on the initial render.
          if (!shouldRender) return null;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`
                absolute inset-0
                transition-opacity duration-[900ms]
                ease-in-out motion-reduce:transition-none 
                ${
                  isActive
                    ? "z-20 opacity-100"
                    : isPrevious
                      ? "z-10 opacity-100"
                      : "z-0 opacity-0"
                }
              `}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                preload={index === 0}
                loading={
                  index === 0 ? undefined : "eager"
                }
                fetchPriority={
                  index === 0 ? undefined : "low"
                }
                onLoad={() => handleImageLoad(index)}
                onError={() => handleImageError(index)}
                className="object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* Gradient overlay */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 z-10
          bg-linear-to-b
          from-black/10 via-black/20 to-black/35
        "
      />

      {totalSlides > 1 && (
        <>
          {/* Next slide button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label={labels.nextSlide}
            className="
              absolute bottom-[5%] right-6 z-30
              grid size-[46px] place-items-center
              rounded-full border border-white/65
              bg-transparent text-white
              transition-colors duration-200
              hover:bg-white hover:text-brand-dark
              md:bottom-auto md:right-[7.5%]
              md:top-1/2 md:size-[54px]
            "
          >
            <svg
              width={22}
              height={22}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h16M15 7l5 5-5 5" />
            </svg>
          </button>

          {/* Slide counter */}
          <div
            className="
              absolute bottom-[6%] left-6 z-30
              flex items-center gap-3
              text-[11px] font-medium
              tracking-[0.12em] text-white
              md:bottom-[12%] md:left-auto md:right-[7.5%]
            "
          >
            <span>{formatNumber(activeIndex + 1)}</span>

            <span
              aria-hidden="true"
              className="h-px w-[72px] bg-white/55"
            />

            <span>{formatNumber(totalSlides)}</span>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => {
                  setIsPaused((prev) => !prev);
                  setPendingIndex(null);
                }}
                aria-label={
                  isPaused
                    ? labels.playSlider
                    : labels.pauseSlider
                }
                className="
                  ml-1 grid size-8 place-items-center
                  rounded-full transition-colors
                  hover:bg-white/15
                "
              >
                {isPaused ? (
                  <svg
                    width={12}
                    height={12}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7 4l14 8-14 8z" />
                  </svg>
                ) : (
                  <svg
                    width={12}
                    height={12}
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M7 4h3v16H7zm7 0h3v16h-3z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </>
      )}
    </>
  );
}
