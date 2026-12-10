import { getTranslations } from "next-intl/server";

import {
  FiMaximize,
  FiUsers,
  FiHome,
  FiGrid,
} from "react-icons/fi";

import {
  LuBedDouble,
} from "react-icons/lu";

import {
  sharedRoomFeatures,
  type RoomDetail,
} from "@/data/rooms";

type Props = {
  room: RoomDetail;
};

export default async function RoomOverview({
  room,
}: Props) {
  const t = await getTranslations(
    "RoomDetail.common"
  );

  const features = [
    {
      key: "area",
      value: `${sharedRoomFeatures.area} m²`,
      icon: FiMaximize,
    },
    {
      key: "capacity",
      value: sharedRoomFeatures.capacity,
      icon: FiUsers,
    },
    {
      key: "bedrooms",
      value: sharedRoomFeatures.bedrooms,
      icon: LuBedDouble,
    },
    {
      key: "bathrooms",
      value: sharedRoomFeatures.bathrooms,
      icon: FiGrid,
    },
    {
      key: "balconies",
      value: sharedRoomFeatures.balconies,
      icon: FiHome,
    },
  ] as const;

  return (
    <section
      aria-labelledby="room-overview-heading"
      className="
        bg-[#f6f4ef] px-6 py-14
        md:py-20 lg:px-[7%]
      "
    >
      <div
        className="
          mx-auto max-w-[1400px]
        "
      >
        {/* Introduction */}
        <div
          className="
            mx-auto max-w-3xl text-center
          "
        >
          <p
            className="
              text-[10px] font-medium
              uppercase tracking-[0.2em]
              text-[#998568]
            "
          >
            {t("eyebrow")}
          </p>

          <h2
            id="room-overview-heading"
            className="
              mt-4 text-[40px]
              font-normal leading-tight
              text-[#131313]
              md:text-[54px]
            "
            style={{
              fontFamily:
                "var(--font-cormorant)",
            }}
          >
            {t("overview")}
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-sm font-light
              leading-[1.9] text-[#626262]
              md:text-[15px]
            "
          >
            {room.description}
          </p>
        </div>

        {/* Shared villa specifications */}
        <dl
          className="
            mt-10 grid grid-cols-2
            border-y border-black/10
            sm:grid-cols-3
            lg:mt-14 lg:grid-cols-5
            lg:divide-x lg:divide-black/10
          "
        >
          {features.map((feature) => (
            <div
              key={feature.key}
              className="
                flex min-w-0 flex-col
                items-center gap-3
                px-3 py-6 text-center
                lg:py-9
              "
            >
              <feature.icon
                aria-hidden="true"
                className="
                  size-6 text-[#998568]
                "
              />

              <dt
                className="
                  order-3 text-[11px]
                  font-light leading-relaxed
                  text-[#777777]
                "
              >
                {t(feature.key)}
              </dt>

              <dd
                className="
                  text-[32px] font-normal
                  leading-none text-[#131313]
                  md:text-[42px]
                "
                style={{
                  fontFamily:
                    "var(--font-cormorant)",
                }}
              >
                {feature.value}
              </dd>
            </div>
          ))}
        </dl>

        <p
          className="
            mx-auto mt-6 max-w-2xl
            text-center text-xs
            font-light leading-relaxed
            text-[#777777]
          "
        >
          {t("sharedComfort")}
        </p>
      </div>
    </section>
  );
}