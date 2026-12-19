import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navigationItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { bookingPlatforms } from "@/data/footer";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getPublishedBlogPosts } from "@/lib/blog";
import { isCommercialBlogPostId } from "@/components/blog/CommercialBlogContent";
import CookieSettingsButton from "@/components/common/CookieSettingsButton";

export default async function Footer() {
  const t = await getTranslations("Footer");
  const tNav = await getTranslations("Header.navigation");
  const tConsent = await getTranslations("CookieConsent");

  const requestedLocale = await getLocale();

  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale;

  const tBlog = await getTranslations({
    locale,
    namespace: "BlogPosts",
  });

    const blogNavigationItem = navigationItems.find(
    (item) => item.key === "blog"
  );

  const footerNavigation = navigationItems.filter(
    (item) => item.key !== "contact"
  );

  const blogLinks = getPublishedBlogPosts()
    .filter((post) => isCommercialBlogPostId(post.id))
    .map((post) => ({
      id: post.id,
      title: tBlog(`${post.id}.title`),
      slug: post.slugs[locale],
    }));

    const visibleBlogCount = 3;

const visibleBlogLinks = blogLinks.slice(
  0,
  visibleBlogCount
);

const remainingBlogLinks = blogLinks.slice(
  visibleBlogCount
);

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#131313] text-white">
      <div className="mx-auto w-full max-w-[1900px] px-6 lg:px-[7%]">

        {/* Main footer */}
        <div
          className="
            grid grid-cols-1 gap-10 py-14
            md:grid-cols-2 md:gap-12 md:py-16
            xl:grid-cols-[1.6fr_0.65fr_0.95fr_0.65fr]
            xl:gap-[5%] xl:py-[72px]
          "
        >

          {/* Brand */}
          <div className="flex min-w-0 flex-col gap-5 text-center items-center md:text-start md:items-start">
            <div className="flex items-center gap-5">

              <Link href="/" className="shrink-0">
                <Image
                  src={siteConfig.logo}
                  alt={siteConfig.name}
                  width={132}
                  height={132}
                  className="
                    size-[100px] rounded-sm object-contain
                    lg:size-[120px] 2xl:size-[132px]
                  "
                />
              </Link>

              <div>
                <p
                  className="
                    text-[17px] font-light leading-[1.3]
                    text-white/90 lg:text-[19px]
                  "
                >
                  {t("tagline")}
                  <br />
                  {t("taglineSecond")}
                </p>

                <p
                  className="
                    mt-3 text-[9px] font-normal
                    tracking-[0.17em] text-white/80
                  "
                >
                  {t("location")}
                </p>
              </div>
            </div>

            {/* Tourism license */}
            <div
              className="
                border-t border-white/15 pt-4
                text-[8px] font-normal
                leading-relaxed tracking-[0.08em]
                text-[#8a8a8a]
              "
            >
              <p>{t("ministry")}</p>

              <p className="mt-1 font-medium text-white/85">
                {t("license")}: {siteConfig.tourismLicense}
              </p>
            </div>

            {/* Booking platforms */}
            <div
              aria-label={t("platforms")}
              role="group"
              className="flex flex-wrap items-center gap-2"
            >
              {bookingPlatforms.map((platform) => (
                <a
                  key={platform.id}
                  href={
                    platform.localizedUrls?.[locale] ??
                    platform.href
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={platform.name}
                  className="
                    grid h-[38px] w-[44px]
                    place-items-center rounded-sm
                    border border-white/15
                    bg-white/[0.02]
                    transition-colors duration-200
                    hover:border-white/50 hover:bg-white/10
                  "
                >
                  <Image
                    src={platform.logo}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Explore navigation */}
          <nav
            aria-label={t("footerMenu")}
            className="flex flex-col items-center md:items-start text-center md:text-start"
          >
            <h2
              className="
                mb-5 text-[9px] font-medium
                tracking-[0.16em] text-white/60
              "
            >
              {t("explore")}
            </h2>

            <ul className="flex flex-col gap-3">
              {footerNavigation.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="
                      text-[12px] font-light
                      capitalize leading-relaxed
                      text-white/85
                      transition-colors duration-200
                      hover:text-white
                    "
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="flex min-w-0 flex-col items-center md:items-start">
            <h2
              className="
                mb-5 text-[10px] font-normal
                tracking-[0.16em] text-white/60
              "
            >
              {t("contact")}
            </h2>

            <address
              className="
                text-[13px] font-light not-italic
                leading-[1.8] text-white/75 text-center md:text-start
              "
            >
              {siteConfig.address.street}
              <br />
              {siteConfig.address.district}
              {" / "}
              {siteConfig.address.city}
            </address>

            <a
              href={siteConfig.phone.href} data-track-location="footer"
              className="
                mt-3 text-[13px] font-light
                text-white/85 transition-colors
                hover:text-white
              "
            >
              {siteConfig.phone.display}
            </a>

            <Link
              href="/contact"
              className="
                group mt-5 inline-flex min-h-[38px]
                max-w-full items-center justify-between gap-3
                rounded-full border border-white/30
                px-4 py-2
                text-[10px] font-light
                leading-relaxed tracking-wider
                transition-colors duration-200
                hover:border-white hover:bg-white
                hover:text-brand-dark
              "
            >
              {t("directions")}

              <svg
                width={14}
                height={14}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="
                  shrink-0 transition-transform
                  group-hover:translate-x-0.5
                  group-hover:-translate-y-0.5
                  motion-reduce:transform-none
                "
              >
                <path d="M6 18L18 6M7 6h11v11" />
              </svg>
            </Link>
          </div>

          {/* Social media */}
          <div className="flex flex-col items-center md:items-start">
            <h2
              className="
                mb-5 text-[9px] font-medium
                tracking-[0.16em] text-white/60
              "
            >
              {t("social")}
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">

              {/* Instagram */}
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("instagram")}
                className="
                  grid size-[42px] place-items-center
                  rounded-full border border-white/20
                  text-white/85
                  transition-colors duration-200
                  hover:border-white hover:bg-white
                  hover:text-brand-dark
                "
              >
                <svg
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                  />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="0.75"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("whatsapp")}
                className="
                  grid size-[42px] place-items-center
                  rounded-full border border-white/20
                  text-white/85
                  transition-colors duration-200
                  hover:border-white hover:bg-white
                  hover:text-brand-dark
                "
              >
                <svg
                  width={18}
                  height={18}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.5-4.9A8.5 8.5 0 1 1 20.5 11.5Z"
                  />
                  <path
                    d="M8 7.5c-.5.5-.5 2 .5 3.5s2.5 3 4 3.5 2.5.5 3-.5l-2-1.5-1 1c-1.5-.5-3-2-3.5-3.5l1-1-1.5-2Z"
                  />
                </svg>
              </a>

            </div>
{/* Blog navigation */}
{blogNavigationItem && (
  <nav
    aria-label={tNav(blogNavigationItem.key)}
    className="mt-7 w-full min-w-0 text-center md:text-start"
  >
    <ul>
      <li>
        <Link
          href={blogNavigationItem.href}
          className="
            text-[12px] font-medium
            leading-relaxed text-white/85
            transition-colors duration-200
            hover:text-white
          "
        >
          {tNav(blogNavigationItem.key)}
        </Link>

        {blogLinks.length > 0 && (
          <ul
            className="
              mt-3 flex flex-col gap-2.5
              md:border-l md:border-white/20 md:pl-3
            "
          >
            {/* First three blogs */}
            {visibleBlogLinks.map((blog) => (
              <li key={blog.id} className="min-w-0">
                <Link
                  href={{
                    pathname: "/blog/[slug]",
                    params: {
                      slug: blog.slug,
                    },
                  }}
                  className="
                    block break-words
                    text-[11.5px] font-light
                    leading-relaxed text-white/65
                    transition-colors duration-200
                    hover:text-white
                  "
                >
                  {blog.title}
                </Link>
              </li>
            ))}

            {/* Expandable blog links */}
            {remainingBlogLinks.length > 0 && (
              <li className="min-w-0">
                <details className="group">
                  <summary
                    className="
                      flex min-h-9 cursor-pointer
                      list-none items-center
                      justify-center gap-2
                      text-[11px] font-medium
                      text-white/75
                      transition-colors duration-200
                      hover:text-white
                      focus-visible:outline-1
                      focus-visible:outline-offset-4
                      focus-visible:outline-white
                      md:justify-start
                      [&::-webkit-details-marker]:hidden
                    "
                  >
                    <span className="group-open:hidden">
                      {t("showMoreBlogs", {
                        count: remainingBlogLinks.length,
                      })}
                    </span>

                    <span className="hidden group-open:inline">
                      {t("showLessBlogs")}
                    </span>

                    <svg
                      width={13}
                      height={13}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="
                        shrink-0 transition-transform
                        duration-300 group-open:rotate-180
                        motion-reduce:transition-none
                      "
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>

                  <div
                    role="region"
                    aria-label={t("additionalBlogs")}
                    tabIndex={0}
                    className="
                      mt-2 max-h-[160px]
                      overflow-y-auto overscroll-contain
                      pr-2
                      [scrollbar-width:thin]
                      [scrollbar-color:#555_transparent]
                      focus-visible:outline-1
                      focus-visible:outline-white/50
                    "
                  >
                    <ul className="flex flex-col gap-2.5">
                      {remainingBlogLinks.map((blog) => (
                        <li
                          key={blog.id}
                          className="min-w-0"
                        >
                          <Link
                            href={{
                              pathname: "/blog/[slug]",
                              params: {
                                slug: blog.slug,
                              },
                            }}
                            className="
                              block break-words
                              text-[11.5px] font-light
                              leading-relaxed text-white/65
                              transition-colors duration-200
                              hover:text-white
                            "
                          >
                            {blog.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </details>
              </li>
            )}

            {/* All blog posts */}
            <li className="mt-1 border-t border-white/10 pt-3">
              <Link
                href="/blog"
                className="
                  group inline-flex items-center gap-2
                  text-[11px] font-medium text-white/85
                  transition-colors duration-200
                  hover:text-white
                "
              >
                {t("allBlogs")}

                <span
                  aria-hidden="true"
                  className="
                    transition-transform duration-200
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    motion-reduce:transform-none
                  "
                >
                  ↗
                </span>
              </Link>
            </li>
          </ul>
        )}
      </li>
    </ul>
  </nav>
)}
          </div>

          
        </div>

     {/* Bottom footer */}
<div
  className="
    flex flex-col justify-between
    gap-4 border-t border-white/15 py-6
    text-[7px] font-normal
    leading-relaxed tracking-[0.1em]
    text-white/60
    md:flex-row items-center
  "
>
  <p className="font-light text-[]">
    © {year} MINTA HILLS. {t("rights")}
  </p>

  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
    <Link
      href="/contact"
      className="transition-colors hover:text-white"
    >
      {t("privacy")}
    </Link>

    <Link
      href="/cookie-policy"
      className="transition-colors hover:text-white"
    >
      {tConsent("cookiePolicy")}
    </Link>

    <CookieSettingsButton
      className="
        cursor-pointer
        transition-colors hover:text-white
        focus-visible:outline
        focus-visible:outline-1
        focus-visible:outline-offset-4
        focus-visible:outline-white
      "
    />
  </div>
</div>
      </div>
    </footer>
  );
}
