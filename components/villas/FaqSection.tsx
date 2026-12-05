import type { FaqItem } from "@/data/villaCommercialContent";

type Props = {
  title: string;
  items: readonly FaqItem[];
  id?: string;
};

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
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
