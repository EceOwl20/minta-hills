"use client";

import {
  Children,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type PointerEvent,
  type MouseEvent,
} from "react";

const AUTOPLAY_INTERVAL = 4500;
const DRAG_THRESHOLD = 5;

type Props = {
  children: ReactNode;
  isDark: boolean;
  isCompact: boolean;
  labels: {
    slider: string;
    pause: string;
    play: string;
  };
};

export default function BookingChannelsSlider({
  children,
  isDark,
  isCompact,
  labels,
}: Props) {
  const sliderRef = useRef<HTMLUListElement>(null);

  const isHoveredRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const isDraggingRef = useRef(false);
  const suppressClickRef = useRef(false);

  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const lastInteractionRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const items = Children.toArray(children);
  const itemCount = items.length;

  // Calculate the width of one complete logo sequence.
  function getLoopWidth(slider: HTMLUListElement) {
    const firstItem = slider.children[0];
    const middleItem = slider.children[itemCount];

    if (!firstItem || !middleItem) return 0;

    return (
      middleItem.getBoundingClientRect().left -
      firstItem.getBoundingClientRect().left
    );
  }

  // Start from the middle sequence.
  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider || itemCount === 0) return;

    function initializePosition() {
      if (!slider) return;

      const firstItem = slider.children[0];
      const middleItem = slider.children[itemCount];

      if (!firstItem || !middleItem) return;

      const loopWidth =
        middleItem.getBoundingClientRect().left -
        firstItem.getBoundingClientRect().left;

      slider.scrollTo({
        left: loopWidth,
        behavior: "instant",
      });
    }

    initializePosition();

    const observer = new ResizeObserver(
      initializePosition
    );

    observer.observe(slider);

    return () => {
      observer.disconnect();
    };
  }, [itemCount]);

  // Seamless infinite loop.
  function normalizePosition() {
    const slider = sliderRef.current;

    if (!slider) return;

    const loopWidth = getLoopWidth(slider);

    if (loopWidth <= slider.clientWidth) return;

    const currentPosition = slider.scrollLeft;

    let nextPosition = currentPosition;

    if (currentPosition >= loopWidth * 2) {
      nextPosition -= loopWidth;
    } else if (currentPosition < loopWidth) {
      nextPosition += loopWidth;
    }

    if (nextPosition !== currentPosition) {
      slider.scrollTo({
        left: nextPosition,
        behavior: "instant",
      });

      // Preserve drag continuity after wrapping.
      if (isDraggingRef.current) {
        startScrollLeftRef.current +=
          nextPosition - currentPosition;
      }
    }
  }

  // Automatic sliding.
  useEffect(() => {
    const slider = sliderRef.current;

    if (!slider || isPaused || itemCount === 0) {
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const interval = window.setInterval(() => {
      if (
        reducedMotion.matches ||
        document.hidden ||
        isHoveredRef.current ||
        isPointerDownRef.current ||
        slider.contains(document.activeElement) ||
        Date.now() - lastInteractionRef.current < 2000
      ) {
        return;
      }

      const firstItem = slider.firstElementChild;
      const middleItem = slider.children[itemCount];

      if (!firstItem || !middleItem) return;

      const loopWidth =
        middleItem.getBoundingClientRect().left -
        firstItem.getBoundingClientRect().left;

      if (loopWidth <= slider.clientWidth) return;

      const itemWidth =
        firstItem.getBoundingClientRect().width;

      slider.scrollBy({
        left: itemWidth,
        behavior: "smooth",
      });
    }, AUTOPLAY_INTERVAL);

    return () => {
      window.clearInterval(interval);
    };
  }, [isPaused, itemCount]);

  // Start dragging.
  function handlePointerDown(
    event: PointerEvent<HTMLUListElement>
  ) {
    const slider = sliderRef.current;

    if (!slider || !event.isPrimary) return;

    if (
      event.pointerType === "mouse" &&
      event.button !== 0
    ) {
      return;
    }

    isPointerDownRef.current = true;
    suppressClickRef.current = false;

    lastInteractionRef.current = Date.now();

    // Mobile devices use native touch scrolling.
    if (event.pointerType !== "mouse") return;

    startXRef.current = event.clientX;
    startScrollLeftRef.current = slider.scrollLeft;
  }

  // Drag horizontally.
  function handlePointerMove(
    event: PointerEvent<HTMLUListElement>
  ) {
    const slider = sliderRef.current;

    if (
      !slider ||
      !isPointerDownRef.current ||
      event.pointerType !== "mouse"
    ) {
      return;
    }

    const distance =
      event.clientX - startXRef.current;

    if (
      !isDraggingRef.current &&
      Math.abs(distance) < DRAG_THRESHOLD
    ) {
      return;
    }

    if (!isDraggingRef.current) {
      isDraggingRef.current = true;
      suppressClickRef.current = true;

      setIsDragging(true);

      slider.setPointerCapture(event.pointerId);
    }

    event.preventDefault();

    slider.scrollLeft =
      startScrollLeftRef.current - distance;
  }

  // Finish dragging.
  function handlePointerEnd(
    event: PointerEvent<HTMLUListElement>
  ) {
    const slider = sliderRef.current;

    isPointerDownRef.current = false;
    isDraggingRef.current = false;

    lastInteractionRef.current = Date.now();

    setIsDragging(false);

    if (
      slider?.hasPointerCapture(event.pointerId)
    ) {
      slider.releasePointerCapture(event.pointerId);
    }
  }

  // Prevent accidental navigation after dragging.
  function handleClickCapture(
    event: MouseEvent<HTMLUListElement>
  ) {
    if (
      suppressClickRef.current &&
      event.detail !== 0
    ) {
      event.preventDefault();
      event.stopPropagation();

      suppressClickRef.current = false;
    }
  }

  return (
    <div
      className={
        isCompact ? "mt-8" : "mt-10 md:mt-14"
      }
    >
      <ul
        ref={sliderRef}
        tabIndex={0}
        aria-label={labels.slider}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;

          if (!isDraggingRef.current) {
            isPointerDownRef.current = false;
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
        onClickCapture={handleClickCapture}
        onScroll={() => {
          lastInteractionRef.current = Date.now();

          normalizePosition();
        }}
        onDragStart={(event) => {
          event.preventDefault();
        }}
        className={`
          flex w-full overflow-x-auto

          overscroll-x-contain
          select-none

          border-y

          [scrollbar-width:none]
          [&::-webkit-scrollbar]:hidden

          focus-visible:outline-2
          focus-visible:outline-offset-4

          ${
            isDragging
              ? "cursor-grabbing snap-none [&_a]:cursor-grabbing"
              : "cursor-grab snap-x snap-mandatory [&_a]:cursor-grab"
          }

          ${
            isDark
              ? "border-white/15"
              : "border-black/15"
          }
        `}
      >
        {items}
        {items}
        {items}
      </ul>

      {/* Autoplay accessibility control */}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          className={`
            text-[10px] tracking-wider
            underline underline-offset-4

            transition-opacity duration-200

            hover:opacity-100

            focus-visible:outline-2
            focus-visible:outline-offset-4

            motion-reduce:transition-none

            ${
              isDark
                ? "text-white/60"
                : "text-brand-dark/60"
            }
          `}
        >
          {isPaused ? labels.play : labels.pause}
        </button>
      </div>
    </div>
  );
}