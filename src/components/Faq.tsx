import { faqs } from "@/data/content";
import { Reveal } from "./Reveal";
import { SplitText } from "./Motion";

export function Faq() {
  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-12 sm:py-20"
    >
      <Reveal variant="fade">
        <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-xs">
          Frequently Asked Questions
        </p>
      </Reveal>
      <SplitText
        segments={[{ text: "Questions," }, { text: "answered.", className: "font-serif-it" }]}
        className="font-display mt-4 text-[30px] leading-[1.1] font-bold tracking-[-0.025em] sm:text-5xl"
        delay={80}
      />

      <div className="mt-8 grid gap-4 md:grid-cols-2 sm:mt-10">
        {faqs.map((faq, index) => (
          <Reveal key={faq.q} delay={(index % 2) * 90}>
            <article className="hover-lift group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-white px-5 py-5 shadow-[0_18px_40px_-38px_rgba(0,0,0,0.7)] hover:border-accent/30 hover:shadow-[0_26px_46px_-38px_rgba(0,0,0,0.55)] sm:px-7 sm:py-6">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-accent via-[#f59e0b] to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
              <h3 className="font-display text-sm leading-snug font-bold tracking-tight sm:text-base">
                {faq.q}
              </h3>
              <p className="mt-2.5 text-[13px] leading-relaxed text-ink/65 sm:text-sm">{faq.a}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
