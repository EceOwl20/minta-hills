import { Link } from "@/i18n/navigation";

type Props = {
  title: string;
  items: readonly {
    question: string;
    answer: string;
    answerLink?: {
      label: string;
      href: "/contact";
    };
    answerSegments?: readonly {
      text: string;
      href?: string;
    }[];
  }[];
  id?: string;
};

function getSafeFaqHref(href?: string): string | undefined {
  if (!href) return undefined;

  try {
    const url = new URL(href, "https://mintahills.com");

    if (
      url.origin !== "https://mintahills.com" ||
      url.pathname.startsWith("//")
    ) {
      return undefined;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return undefined;
  }
}

export default function FaqSection({
  title,
  items,
  id = "faq-heading",
}: Props) {
  return (
    <section
      aria-labelledby={id}
      className="bg-brand-paper px-5 py-20 text-brand-dark md:px-[7.5%] md:py-28"
    >
      <div className="mx-auto max-w-[1120px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-text-label">
          FAQ
        </p>
        <h2
          id={id}
          className="mt-4 max-w-[820px] font-serif text-[clamp(34px,4vw,58px)] font-normal leading-[1.05] tracking-[-0.035em]"
        >
          {title}
        </h2>

        <div className="mt-10 border-t border-black/20">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-black/20"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[15px] font-semibold leading-[1.6] marker:hidden md:text-[17px] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl font-light transition-transform group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[850px] pb-7 pr-10 text-[14px] leading-[1.9] text-text-body md:text-[15px]">
                {item.answerSegments?.length ? (
                  item.answerSegments.map((segment, index) => {
                    const href = getSafeFaqHref(segment.href);

                    if (!href) {
                      return <span key={index}>{segment.text}</span>;
                    }

                    return (
                      <a
                        key={index}
                        href={href}
                        className="border-b border-current text-brand-dark transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none"
                      >
                        {segment.text}
                      </a>
                    );
                  })
                ) : item.answerLink ? (
                  <>
                    {item.answer.split(item.answerLink.label)[0]}
                    <Link
                      href={item.answerLink.href}
                      className="border-b border-current text-brand-dark transition-opacity hover:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none"
                    >
                      {item.answerLink.label}
                    </Link>
                    {item.answer.split(item.answerLink.label)[1]}
                  </>
                ) : (
                  item.answer
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
