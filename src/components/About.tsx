import { aboutCards, aboutChips, aboutParagraphs, statCards } from "@/data/content";
import { Reveal } from "./Reveal";
import { CountUp, SplitText } from "./Motion";

export function About() {
  return (
    <section
      id="about"
      aria-label="About Kashif Panhwer"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-12 sm:py-20"
    >
      <Reveal>
        <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-xs">
          02. About Kashif
        </p>

        <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-600/10 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 sm:text-xs">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Available for Work
        </span>

        <SplitText
          segments={[
            { text: "Founded at" },
            { text: "16.", className: "text-gradient-warm" },
            { text: "Built with" },
            { text: "direction.", className: "font-serif-it" },
          ]}
          className="font-display mt-5 max-w-4xl text-[30px] leading-[1.1] font-bold tracking-[-0.025em] sm:text-5xl"
          delay={60}
        />

        <div className="mt-6 max-w-[860px] space-y-4">
          <p className="text-[15px] leading-snug font-semibold text-ink sm:text-base">
            Full-Stack Web Developer from Mirpurkhas, Sindh, Pakistan — and the founder of his own
            digital studio.
          </p>
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 24)} className="text-sm leading-relaxed text-ink/65 sm:text-[15px]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {aboutChips.map((chip) => (
            <span
              key={chip.label}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.04] bg-white px-3 py-1.5 text-[11px] font-semibold text-ink shadow-[0_8px_20px_-20px_rgba(0,0,0,0.5)] sm:text-xs"
            >
              <span className="font-mono-tech text-[9.5px] tracking-[0.08em] text-accent uppercase">
                {chip.label}
              </span>
              {chip.value}
            </span>
          ))}
        </div>
      </Reveal>

      <div className="mt-8 grid max-w-[768px] gap-3 sm:grid-cols-3 sm:gap-4">
        {statCards.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 80} variant="scale">
            <div className="hover-lift h-full rounded-2xl border border-black/10 bg-white px-4 py-6 text-center shadow-[0_16px_36px_-32px_rgba(0,0,0,0.6)] hover:border-accent/30 hover:shadow-[0_24px_44px_-32px_rgba(0,0,0,0.5)] sm:py-7">
              <p className="font-display text-[32px] leading-none font-bold tracking-tight sm:text-[38px]">
                <CountUp to={stat.to} suffix={stat.suffix} />
              </p>
              <p className="font-mono-tech mt-3 text-[9px] font-medium tracking-[0.18em] text-ink/45 uppercase sm:text-[10px]">
                {stat.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:gap-4 md:grid-cols-3">
        {aboutCards.map((card, index) => (
          <Reveal key={card.title} delay={index * 80}>
            <article className="hover-lift h-full rounded-2xl border border-black/10 bg-white p-5 shadow-[0_16px_36px_-34px_rgba(0,0,0,0.6)] hover:border-accent/30 hover:shadow-[0_24px_44px_-34px_rgba(0,0,0,0.5)] sm:p-6">
              <h3 className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                {card.title}
              </h3>
              <p className="mt-3 text-[13px] leading-relaxed text-ink/65 sm:text-sm">{card.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
