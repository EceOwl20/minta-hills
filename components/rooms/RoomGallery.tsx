import Image from "next/image";
import { getTranslations } from "next-intl/server";

import type {
  RoomDetail,
  RoomImage,
} from "@/data/rooms";

type Props = {
  room: RoomDetail;
};

type GalleryGridProps = {
  images: RoomImage[];
  getAlt: (key: string) => string;
  columns?: 2 | 3;
};

function GalleryGrid({
  images,
  getAlt,
  columns = 3,
}: GalleryGridProps) {
  if (images.length === 0) {
    return null;
  }

  return (
    <div
      className={`
        grid grid-cols-1 gap-3
        sm:grid-cols-2 md:gap-5
        ${columns === 3 ? "lg:grid-cols-3" : ""}
      `}
    >
      {images.map((image, index) => (
        <div
          key={`${image.src}-${index}`}
          className="
            group relative aspect-[4/3]
            overflow-hidden bg-[#e9e5df]
          "
        >
          <Image
            src={image.src}
            alt={getAlt(image.altKey)}
            fill
            sizes={
              columns === 2
                ? "(max-width: 640px) 100vw, 43vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 43vw, 29vw"
            }
            className="
              object-cover
              transition-transform duration-700
              group-hover:scale-[1.035]
              motion-reduce:transform-none
            "
          />
        </div>
      ))}
    </div>
  );
}

export default async function RoomGallery({
  room,
}: Props) {
  const t = await getTranslations("RoomDetail");

  const getImageAlt = (key: string): string => {
  if (t.has(key)) {
    return t(key);
  }

  console.warn(
    `[RoomGallery] Missing image alt translation: RoomDetail.${key}`
  );

  return room.heroAlt;
};

  const hasExteriorImages =
    room.exteriorImages.length > 0;

  const hasInteriorImages =
    room.interiorImages.length > 0;

  return (
    <section
      aria-labelledby="room-view-heading"
      className="
        bg-white px-6 py-16
        md:py-24 lg:px-[7%]
      "
    >
      <div className="mx-auto max-w-[1500px]">
        {/* Location and view introduction */}
        <div
          className="
            mx-auto mb-10 max-w-3xl
            text-center md:mb-14
          "
        >
          <p
            className="
              text-[10px] font-medium
              uppercase tracking-[0.2em]
              text-[#998568]
            "
          >
            {t("common.view")}
          </p>

          <h2
            id="room-view-heading"
            className="
              mt-4 text-[38px] font-normal
              leading-[1.1] text-[#131313]
              md:text-[54px]
            "
            style={{
              fontFamily: "var(--font-cormorant)",
            }}
          >
            {room.viewTitle}
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-sm font-light leading-[1.9]
              text-[#626262] md:text-[15px]
            "
          >
            {room.viewDescription}
          </p>
        </div>

        {/* Category-specific view images */}
        <GalleryGrid
          images={room.viewImages}
         getAlt={getImageAlt}
          columns={2}
        />

        {/* Exterior gallery */}
        {hasExteriorImages && (
          <div className="mt-12 md:mt-20">
            <h3
              className="
                mb-6 text-[32px] font-normal
                text-[#131313] md:text-[42px]
              "
              style={{
                fontFamily: "var(--font-cormorant)",
              }}
            >
              {t("common.exterior")}
            </h3>

            <GalleryGrid
  images={room.exteriorImages}
  getAlt={getImageAlt}
/>
          </div>
        )}

        {/* Interior gallery */}
        {hasInteriorImages && (
          <div
            className="
              mt-12 border-t border-black/10
              pt-10 md:mt-20 md:pt-14
            "
          >
            <h3
              className="
                mb-6 text-[32px] font-normal
                text-[#131313] md:text-[42px]
              "
              style={{
                fontFamily: "var(--font-cormorant)",
              }}
            >
              {t("common.interior")}
            </h3>

           <GalleryGrid
  images={room.interiorImages}
  getAlt={getImageAlt}
/>

            <p
              className="
                mx-auto mt-6 max-w-2xl
                text-center text-xs font-light
                leading-relaxed text-[#777777]
              "
            >
              {t("common.sharedComfort")}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}