"use client";

import BookingLink from "@/components/common/BookingLink";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { siteConfig } from "@/data/site";
import type { HeaderProps } from "@/types/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import { hasLocale, useLocale, useTranslations } from "next-intl";
import { getReservationUrl } from "@/lib/reservation";
import { useParams } from "next/navigation";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";

import { rooms } from "@/data/rooms";
import { routing } from "@/i18n/routing";

export default function HeaderClient({ items, labels }: HeaderProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const params = useParams();

  const tRoom = useTranslations("RoomDetail");

  const activeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const reservationHref = getReservationUrl(locale);

  const villaLinks = rooms.map((room) => ({
    id: room.id,
    label: tRoom(`${room.id}.title`),
    slug: room.slugs[activeLocale],
  }));


  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVillaMenuOpen, setIsVillaMenuOpen] = useState(false);

  const progressRef = useRef<HTMLDivElement>(null);

  const villaMenuRef = useRef<HTMLDivElement>(null);
  const villaMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let animationFrame: number | null = null;

    function updateScroll() {
      const scrollY = window.scrollY;

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollableHeight > 0
          ? Math.min(Math.max(scrollY / scrollableHeight, 0), 1)
          : 0;

      setIsScrolled(scrollY > 50);

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      animationFrame = null;
    }

    function handleScroll() {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(updateScroll);
    }

    updateScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    const resizeObserver = new ResizeObserver(handleScroll);

    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      resizeObserver.disconnect();

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    function handleResize(event: MediaQueryListEvent) {
      if (event.matches) {
        setIsMenuOpen(false);
      } else {
    setIsVillaMenuOpen(false);
  }
    }

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);
  

  useEffect(() => {
  if (!isVillaMenuOpen) return;

  function handleOutsideClick(event: PointerEvent) {
    if (
      event.target instanceof Node &&
      villaMenuRef.current &&
      !villaMenuRef.current.contains(event.target)
    ) {
      setIsVillaMenuOpen(false);
    }
  }

  document.addEventListener("pointerdown", handleOutsideClick);

  return () => {
    document.removeEventListener("pointerdown", handleOutsideClick);
  };
}, [isVillaMenuOpen]);

  function isActive(href: string) {
    return (
      pathname === href || (href !== "/" && pathname.startsWith(`${href}/`))
    );
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="
    pointer-events-none fixed inset-x-0 top-0
    z-[100] h-[2px]
  "
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-white"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header
        className={`
    inset-x-0 top-0 z-50
    h-(--header-height) w-full text-white
    ${
      isScrolled
        ? "fixed bg-[linear-gradient(180deg,rgba(7,11,13,0.88)_0%,rgba(7,11,13,0.66)_64%,rgba(7,11,13,0.20)_100%)]"
        : "absolute bg-[linear-gradient(180deg,rgba(7,11,13,0.82)_0%,rgba(7,11,13,0.48)_64%,rgba(7,11,13,0)_100%)]"
    }
  `}
      >
        <nav
          aria-label={labels.mainMenu}
          className="
            mx-auto grid h-full w-full max-w-[1500px]
            grid-cols-[auto_1fr] items-center
            gap-4 px-5
            xl:grid-cols-[112px_minmax(0,1fr)_auto]
            xl:gap-4 xl:px-7
            2xl:grid-cols-[132px_minmax(0,1fr)_auto]
            2xl:gap-6
          "
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label={labels.homeLinkLabel}
            className="
              grid size-[78px] shrink-0 place-items-center
              xl:h-[112px] xl:w-[108px]
              2xl:w-[124px]
            "
          >
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={320}
              height={320}
              sizes="(min-width: 1536px) 118px, (min-width: 1280px) 104px, 76px"
              loading="eager"
              className="
                size-[76px] rounded-sm object-contain
                xl:size-[104px]
                2xl:h-[108px] 2xl:w-[118px]
              "
            />
          </Link>

        {/* Desktop navigation */}
<div
  className="
    hidden min-w-0 items-center justify-center
    gap-[clamp(10px,1.25vw,24px)]
    xl:flex
  "
>
  {items.map((item) => {
    const active = isActive(item.href);

    const linkClassName = `
      whitespace-nowrap text-[11px] lg:text-[12px]
      font-light leading-none tracking-[0.045em]
      text-white transition-opacity duration-200
      2xl:text-[13px] 2xl:tracking-[0.09em]
      ${
        active
          ? "opacity-100"
          : "opacity-85 hover:opacity-100"
      }
    `;

    // Accommodation dropdown
    if (item.href === "/villas") {
      return (
        <div
          key={item.href}
          ref={villaMenuRef}
          className="relative shrink-0"
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget)
            ) {
              setIsVillaMenuOpen(false);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && isVillaMenuOpen) {
              event.preventDefault();
              setIsVillaMenuOpen(false);
              villaMenuButtonRef.current?.focus();
            }
          }}
        >
          {/* Dropdown trigger */}
          <button
            ref={villaMenuButtonRef}
            type="button"
            aria-expanded={isVillaMenuOpen}
            aria-controls="desktop-villa-menu"
            onClick={() =>
              setIsVillaMenuOpen((previous) => !previous)
            }
            className={`
              inline-flex cursor-pointer
              items-center gap-1.5
              ${linkClassName}
            `}
          >
            {item.label}

            <FiChevronDown
              aria-hidden="true"
              className={`
                size-3 shrink-0
                transition-transform duration-300
                motion-reduce:transition-none
                ${isVillaMenuOpen ? "rotate-180" : ""}
              `}
            />
          </button>

          {/* Accommodation dropdown links */}
         <ul
  id="desktop-villa-menu"
  hidden={!isVillaMenuOpen}
  className="
    absolute left-1/2 top-full z-50
    mt-2 w-[165px]
    -translate-x-1/2
   bg-[linear-gradient(180deg,rgba(7,11,13,0.10)_0%,rgba(7,11,13,0.55)_36%,rgba(7,11,13,0.70)_100%)]
    border border-white/10
    p-1
    shadow-lg backdrop-blur-md
  "
>
            {/* Main accommodation page */}
            <li className="mb-1 border-b border-white/15 pb-1">
              <Link
                href="/villas"
                aria-current={
                  pathname === "/villas" ? "page" : undefined
                }
                onClick={() => setIsVillaMenuOpen(false)}
                className={`
                  group flex items-center justify-between gap-2 px-3 py-2.5

                  text-[12px] font-medium
                  leading-relaxed tracking-wide

                  transition-colors duration-200
                  hover:bg-white/10 hover:text-white

                  ${
                    pathname === "/villas"
                      ? "bg-white/10 text-white"
                      : "text-white/90"
                  }
                `}
              >
                {item.label}

                <FiArrowUpRight
                  aria-hidden="true"
                  className="
                    size-3 shrink-0
                    transition-transform duration-200
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                    motion-reduce:transform-none
                  "
                />
              </Link>
            </li>

            {/* Villa category links */}
            {villaLinks.map((villa) => {
              const isVillaActive =
                pathname === "/villas/[slug]" &&
                params.slug === villa.slug;

              return (
                <li key={villa.id}>
                  <Link
                    href={{
                      pathname: "/villas/[slug]",
                      params: {
                        slug: villa.slug,
                      },
                    }}
                    aria-current={
                      isVillaActive ? "page" : undefined
                    }
                    onClick={() => setIsVillaMenuOpen(false)}
                    className={`
                      group flex items-center justify-between gap-5
                      whitespace-nowrap px-4 py-3

                      text-[12px] font-light
                      leading-relaxed tracking-wide

                      transition-colors duration-200
                      hover:bg-white/10 hover:text-white

                      ${
                        isVillaActive
                          ? "bg-white/10 text-white"
                          : "text-white/75"
                      }
                    `}
                  >
                    {villa.label}

                    <FiArrowUpRight
                      aria-hidden="true"
                      className="
                        size-3 shrink-0
                        transition-transform duration-200
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        motion-reduce:transform-none
                      "
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      );
    }

    // Existing navigation links
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={
          pathname === item.href ? "page" : undefined
        }
        className={linkClassName}
      >
        {item.label}
      </Link>
    );
  })}
</div>

         {/* Header actions */}
<div className="flex items-center justify-self-end gap-1.5">
  <div className="flex items-center gap-1.5">
    {/* Phone */}
    <a
      href={siteConfig.phone.href} data-track-location="header"
      aria-label={labels.callUs}
      className="
        grid size-[44px] shrink-0 place-items-center
        rounded-full border border-white/50
        bg-black/15

        transition-colors duration-200
        hover:bg-white hover:text-brand-dark

        xl:size-[34px] xl:bg-transparent
      "
    >
      <svg
        width={16}
        height={16}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
        className="size-[18px] shrink-0 xl:size-4"
      >
        <path d="M5.4 3.8 8.8 3l1.6 4-2.2 1.7a14 14 0 0 0 7.1 7.1l1.7-2.2 4 1.6-.8 3.4c-.2.9-1 1.5-1.9 1.4C10.7 19.1 4.9 13.3 4 5.7c-.1-.9.5-1.7 1.4-1.9Z" />
      </svg>
    </a>

    {/* Language - Desktop only */}
    <div className="hidden xl:block">
      <LanguageSwitcher label={labels.chooseLanguage} />
    </div>

    {/* Reservation */}
    <BookingLink
      position="header"
      href={reservationHref}
      target="_blank"
      rel="noopener"
      aria-label={labels.reservation}
      className="
        inline-flex h-[44px] min-w-[44px]
        shrink-0 items-center justify-center
        whitespace-nowrap rounded-full
        border border-white/55 bg-black/15
        px-3
        text-[9px] font-medium tracking-widest
        transition-colors duration-200
        hover:border-white hover:bg-white
        hover:text-brand-dark
        xl:h-[34px] xl:min-w-[112px]
        xl:bg-transparent
      "
    >
      {/* Calendar icon for narrow mobile screens */}
      <svg
        width={18}
        height={18}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-[18px] min-[360px]:hidden"
      >
        <rect
          x="3"
          y="5"
          width="18"
          height="16"
          rx="2"
        />

        <path d="M16 3v4M8 3v4M3 10h18" />

        <path d="m9 15 2 2 4-4" />
      </svg>

      {/* Reservation label */}
      <span className="hidden min-[360px]:inline">
        {labels.reservation}
      </span>
    </BookingLink>
  </div>

  {/* Mobile menu toggle */}
  <button
    type="button"
    aria-label={labels.openMenu}
    aria-controls="mobile-menu"
    aria-expanded={isMenuOpen}
    onClick={() => setIsMenuOpen(true)}
    className="
      grid size-[44px] shrink-0
      place-content-center
      gap-[5px] rounded-full
      border border-white/50 bg-black/15
      xl:hidden
    "
  >
    <span className="block h-px w-5 bg-current" />
    <span className="block h-px w-5 bg-current" />
    <span className="block h-px w-5 bg-current" />
  </button>
</div>
        </nav>
      </header>

      <MobileMenu
        key={pathname}
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        items={items}
        pathname={pathname}
        labels={labels}
      />
    </>
  );
}
