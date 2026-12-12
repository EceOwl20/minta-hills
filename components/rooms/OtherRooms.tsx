import Image from "next/image";

import { hasLocale } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import {
  FiArrowUpRight,
  FiMaximize,
  FiUsers,
} from "react-icons/fi";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

import {
  rooms,
  sharedRoomFeatures,
  type RoomId,
} from "@/data/rooms";

type Props = {
  currentRoom: RoomId;
};

export default async function OtherRooms({
  currentRoom,
}: Props) {
  const locale = await getLocale();

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "RoomDetail",
  });

  const otherRooms = rooms.filter(
    (room) => room.id !== currentRoom
  );

  if (otherRooms.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="other-rooms-heading"
      className="
        bg-white px-6 py-16
        md:py-24 lg:px-[7%]
      "
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <div
          className="
            mb-10 text-center md:mb-14
          "
        >
          <p
            className="
              text-[10px] font-medium
              uppercase tracking-[0.2em]
              text-[#998568]
            "
          >
            {t("common.eyebrow")}
          </p>

          <h2
            id="other-rooms-heading"
            className="
              mt-4 text-[38px] font-normal
              leading-tight text-[#131313]
              md:text-[54px]
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {t("common.otherRooms")}
          </h2>
        </div>

        {/* Room cards */}
        <div
          className="
            mx-auto grid max-w-[1100px]
            grid-cols-1 gap-6
            md:grid-cols-2 lg:gap-8
          "
        >
          {otherRooms.map((room) => (
            <article
              key={room.id}
              className="
                group h-full
                border border-black/10
                bg-white
                transition-colors duration-300
                hover:border-[#998568]/60
              "
            >
              <Link
                href={{
                  pathname: "/villas/[slug]",
                  params: {
                    slug: room.slugs[locale],
                  },
                }}
                aria-label={`${t("common.viewRoom")}: ${t(
                  `${room.id}.title`
                )}`}
                className="
                  flex h-full flex-col
                  focus-visible:outline-2
                  focus-visible:outline-[#998568]
                "
              >
                {/* Category image */}
                {room.hero && (
                  <div
                    className="
                      relative aspect-[16/10]
                      overflow-hidden bg-[#e9e5df]
                    "
                  >
                    <Image
                      src={room.hero}
                      alt={t(`${room.id}.heroAlt`)}
                      fill
                      sizes="
                        (max-width: 768px) 100vw,
                        43vw
                      "
                      className="
                        object-cover
                        transition-transform
                        duration-700
                        group-hover:scale-105
                        motion-reduce:transform-none
                      "
                    />
                  </div>
                )}

                {/* Card content */}
                <div
                  className="
                    flex flex-1 flex-col
                    p-3 md:p-6 lg:p-8 items-center justify-center md:items-start
                  "
                >
                  <h3
                    className="
                      text-[32px] font-normal
                      leading-tight text-[#131313]
                      md:text-[36px] lg:text-[40px]
                    "
                    style={{
                      fontFamily:
                        "var(--font-cormorant)",
                    }}
                  >
                    {t(`${room.id}.title`)}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm font-light
                      leading-relaxed text-[#626262]
                    "
                  >
                    {t(`${room.id}.subtitle`)}
                  </p>

                  {/* Shared specifications */}
                  <div
                    className="
                      mt-4 md:mt-6 flex flex-wrap
                      items-center gap-x-6 gap-y-3
                      text-xs font-light
                      text-[#626262]
                    "
                  >
                    <span
                      className="
                        inline-flex items-center gap-2
                      "
                    >
                      <FiMaximize
                        aria-hidden="true"
                        className="size-4 text-[#998568]"
                      />

                      {sharedRoomFeatures.area} m²
                    </span>

                    <span
                      className="
                        inline-flex items-center gap-2
                      "
                    >
                      <FiUsers
                        aria-hidden="true"
                        className="size-4 text-[#998568]"
                      />

                      {sharedRoomFeatures.capacity}{" "}
                      {t("common.capacity")}
                    </span>
                  </div>

                  {/* CTA */}
                  <div className="mt-auto pt-7">
                    <div
                      className="
                        flex items-center
                        justify-between gap-4
                        border-t border-black/10
                        pt-5 text-xs font-medium
                        text-[#131313]
                      "
                    >
                      {t("common.viewRoom")}

                      <FiArrowUpRight
                        aria-hidden="true"
                        className="
                          size-5 shrink-0
                          text-[#998568]
                          transition-transform
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                          motion-reduce:transform-none
                        "
                      />
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}