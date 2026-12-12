import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { FiChevronRight } from "react-icons/fi";

import { Link } from "@/i18n/navigation";

import {
  defaultRoomHero,
  type RoomDetail,
} from "@/data/rooms";

type Props = {
  room: RoomDetail;
};

export default async function RoomHero({
  room,
}: Props) {
  const t = await getTranslations(
    "RoomDetail.common"
  );

  return (
    <>
      {/* Hero */}
      <section
        aria-labelledby="room-heading"
        className="
          relative isolate flex
          min-h-[440px] items-end
          overflow-hidden bg-[#131313]
          sm:min-h-[500px]
          lg:min-h-[580px]
          xl:min-h-[650px]
        "
      >
        <Image
          src={room.hero ?? defaultRoomHero}
          alt={room.heroAlt}
          fill
          priority
          sizes="100vw"
          className="
            object-cover object-center
          "
        />

        {/* Overlay */}
        <div
          aria-hidden="true"
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black/80 via-black/20
            to-black/10
          "
        />

        {/* Hero content */}
        <div
          className="
            relative z-10 mx-auto
            w-full max-w-[1900px]
            px-6 pb-12
            md:pb-16
            lg:px-[7%] lg:pb-20 text-center md:text-start
          "
        >
          <p
            className="
              mb-4 text-[10px]
              font-medium uppercase
              tracking-[0.22em]
              text-white/75
              md:text-xs
            "
          >
            {t("eyebrow")}
          </p>

          <h1
            id="room-heading"
            className="
              text-[56px] font-normal
              leading-none text-white
              sm:text-[70px]
              lg:text-[90px]
              xl:text-[105px]
            "
            style={{
              fontFamily:
                "var(--font-cormorant)",
            }}
          >
            {room.title}
          </h1>

          <p
            className="
              mt-5 max-w-xl
              text-sm font-light
              leading-relaxed text-white/85
              md:text-base
            "
          >
            {room.subtitle}
          </p>
        </div>
      </section>

      {/* Breadcrumb */}
      <nav
        aria-label={t("breadcrumb")}
        className="
          border-b border-black/5
          bg-[#f6f4ef]
        "
      >
        <ol
          className="
            mx-auto flex max-w-[1900px]
            flex-wrap items-center gap-3
            px-6 py-5
            text-[11px] font-light
            text-[#777777]
            lg:px-[7%]
          "
        >
          <li>
            <Link
              href="/"
              className="
                transition-colors
                hover:text-[#131313]
              "
            >
              {t("home")}
            </Link>
          </li>

          <li aria-hidden="true">
            <FiChevronRight />
          </li>

          <li>
            <Link
              href="/villas"
              className="
                transition-colors
                hover:text-[#131313]
              "
            >
              {t("villas")}
            </Link>
          </li>

          <li aria-hidden="true">
            <FiChevronRight />
          </li>

          <li
            aria-current="page"
            className="
              font-medium text-[#131313]
            "
          >
            {room.title}
          </li>
        </ol>
      </nav>
    </>
  );
}