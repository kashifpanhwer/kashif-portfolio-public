import { useState, type ReactNode } from "react";
import {
  architectureMetrics,
  architectureNodes,
  capabilityBars,
  codeTabs,
  technologies,
} from "@/data/content";
import { icons } from "@/lib/assets";
import { useInView } from "@/hooks/useAnimations";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { CountUp, SplitText } from "./Motion";
import { CheckIcon } from "./Icons";

const TOKEN_RE =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*")|\b(export|async|function|const|let|await|return|if|new|import|from|true|false|null)\b|\b(\d+(?:\.\d+)?)\b/g;

/** Tiny dependency-free syntax highlighter for the code samples. */
function highlight(line: string): ReactNode[] {
  const output: ReactNode[] = [];
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > last) output.push(line.slice(last, match.index));
    const className = match[1]
      ? "text-[#6b7280] italic"
      : match[2]
        ? "text-[#a16207]"
        : match[3]
          ? "text-[#c2410c]"
          : "text-[#1d4ed8]";
    output.push(
      <span key={`token-${key++}`} className={className}>
        {match[0]}
      </span>,
    );
    last = match.index + match[0].length;
  }

  if (last < line.length) output.push(line.slice(last));
  return output;
}

export function Architecture() {
  const [tabId, setTabId] = useState(codeTabs[0].id);
  const activeTab = codeTabs.find((tab) => tab.id === tabId) ?? codeTabs[0];

  const [barsRef, barsInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      id="stack"
      aria-label="Full-stack development and engineering architecture"
      className="relative w-full overflow-hidden border-t border-black/10 bg-[#E5E5E3] py-16 text-ink sm:py-24"
    >
      <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(236,78,57,0.14),transparent_65%)]"
      />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-12">
        {/* header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
          <div>
            <Reveal>
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-xs">
                &gt;_ Full-Stack Development · Production Ecosystem Stack
              </p>
            </Reveal>
            <SplitText
              segments={[
                { text: "Interactive" },
                { text: "Code", className: "text-gradient-warm" },
                { text: "& System Architecture" },
              ]}
              className="font-display mt-4 max-w-3xl text-[30px] leading-[1.1] font-bold tracking-[-0.025em] sm:text-5xl"
              delay={80}
            />
            <Reveal delay={140}>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/65 sm:text-base">
                Every build by Kashif Panhwer is engineered with modern production technologies,
                careful hands-on work and smooth, fast delivery.
              </p>
            </Reveal>
          </div>

          <Reveal delay={200} variant="scale">
            <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-black/10 bg-white/70 px-4 py-2.5 backdrop-blur-sm lg:self-end">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.08em] text-ink/70 uppercase sm:text-[11px]">
                Build: Passing · 99/100 Core Web Vitals
              </span>
            </div>
          </Reveal>
        </div>

        {/* verified stack */}
        <Reveal delay={80} variant="blur">
          <div className="mt-8 rounded-3xl border border-black/10 bg-white/70 p-4 backdrop-blur-sm sm:mt-10 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-4">
              <p className="font-mono-tech text-[9.5px] font-semibold tracking-[0.16em] text-ink/45 uppercase sm:text-[10px]">
                Production engineering logos · Verified stack
              </p>
              <p className="font-mono-tech text-[9.5px] font-semibold tracking-[0.12em] text-accent uppercase sm:text-[10px]">
                {technologies.length} Active Technologies
              </p>
            </div>
            <ul className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-2.5 lg:grid-cols-9">
              {technologies.map((tech, index) => (
                <li
                  key={tech.label}
                  className="anim-pop group flex flex-col items-center justify-center gap-2 rounded-xl border border-black/10 bg-white p-2.5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_30px_-22px_rgba(236,78,57,0.5)] sm:p-3"
                  style={{ animationDelay: `${index * 26}ms` }}
                >
                  <img
                    src={icons[tech.icon]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7"
                  />
                  <span className="text-[10px] leading-tight font-medium text-ink/70 sm:text-[11px]">
                    {tech.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* architecture nodes */}
        <div className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {architectureNodes.map((node, index) => (
            <div
              key={node.index}
              className="anim-pop group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-white/80 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 hover:bg-white"
              style={{ animationDelay: `${140 + index * 70}ms` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-accent uppercase sm:text-[10px]">
                  {node.index}
                </span>
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  {node.icons.map((icon) => (
                    <img
                      key={icon}
                      src={icons[icon]}
                      alt=""
                      loading="lazy"
                      className="h-4 w-4 object-contain opacity-80"
                    />
                  ))}
                </span>
              </div>
              <h3 className="font-display mt-4 text-base font-bold tracking-tight sm:text-lg">
                {node.title}
              </h3>
              <p className="font-mono-tech mt-1 text-[10px] text-ink/50 sm:text-[11px]">
                {node.sub}
              </p>
              <span
                aria-hidden="true"
                className="mt-5 block h-[3px] w-full overflow-hidden rounded-full bg-black/[0.07]"
              >
                <span className="relative block h-full w-2/3 overflow-hidden rounded-full bg-gradient-to-r from-accent to-[#f59e0b]">
                  <span className="animate-pulse-line absolute inset-y-0 left-0 w-1/3 bg-white/70 blur-[2px]" />
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* code window + capability bars */}
        <div className="mt-4 grid gap-4 sm:mt-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-5">
          <Reveal delay={60} variant="blur">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_30px_60px_-44px_rgba(0,0,0,0.6)]">
              <div className="flex flex-wrap items-center gap-3 border-b border-black/[0.06] px-4 py-3 sm:px-5">
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="font-mono-tech text-[10px] text-ink/55 sm:text-[11px]">
                  {activeTab.file}
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Engineering disciplines"
                className="flex flex-wrap gap-2 border-b border-black/[0.05] px-4 py-3 sm:px-5"
              >
                {codeTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`code-tab-${tab.id}`}
                    aria-selected={tab.id === tabId}
                    aria-controls="code-panel"
                    onClick={() => setTabId(tab.id)}
                    className={cn(
                      "font-mono-tech cursor-pointer rounded-md px-2.5 py-1.5 text-[9px] font-semibold tracking-[0.1em] transition-all duration-300 sm:text-[10px]",
                      tab.id === tabId
                        ? "bg-accent text-white shadow-[0_10px_20px_-12px_rgba(236,78,57,0.9)]"
                        : "bg-black/[0.04] text-ink/55 hover:-translate-y-0.5 hover:bg-black/[0.07] hover:text-ink",
                    )}
                  >
                    {tab.tab}
                  </button>
                ))}
              </div>

              <div
                id="code-panel"
                role="tabpanel"
                aria-labelledby={`code-tab-${activeTab.id}`}
                className="px-4 py-5 sm:px-7 sm:py-7"
              >
                <div key={`head-${activeTab.id}`} className="anim-fade-up">
                  <p className="font-mono-tech text-[9px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-[10px]">
                    {activeTab.eyebrow}
                  </p>
                  <h3 className="font-display mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                    {activeTab.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[13px] leading-relaxed text-ink/60 sm:text-sm">
                    {activeTab.desc}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeTab.badges.map((badge) => (
                      <span
                        key={badge}
                        className="font-mono-tech rounded-md border border-black/10 bg-[#f7f7f5] px-2.5 py-1 text-[10px] font-medium text-ink/65"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 overflow-x-auto rounded-xl border border-black/10 bg-[#f6f6f4] p-4 sm:p-5">
                  <pre className="font-mono-tech text-[10.5px] leading-[1.8] sm:text-xs">
                    <code key={activeTab.id} className="block">
                      {activeTab.code.map((line, index) => (
                        <span
                          key={index}
                          className="code-line block whitespace-pre"
                          style={{ animationDelay: `${index * 75}ms` }}
                        >
                          <span
                            aria-hidden="true"
                            className="mr-4 inline-block w-5 text-right text-ink/25 select-none"
                          >
                            {index + 1}
                          </span>
                          {highlight(line)}
                          {index === activeTab.code.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="code-caret ml-1 inline-block h-[1.05em] w-[7px] translate-y-[2px] bg-accent align-middle"
                            />
                          )}
                        </span>
                      ))}
                    </code>
                  </pre>
                </div>

                <p className="font-mono-tech mt-4 flex items-start gap-2 text-[10px] leading-relaxed text-ink/50 sm:text-[11px]">
                  <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{activeTab.compile}</span>
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-black/[0.06] px-4 py-4 sm:grid-cols-3 sm:px-7">
                {architectureMetrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono-tech text-[9px] tracking-[0.14em] text-ink/45 uppercase">
                      {metric.label}
                    </p>
                    <p className="font-display mt-1 text-lg font-bold tracking-tight sm:text-xl">
                      <CountUp to={metric.to} suffix={metric.suffix} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div ref={barsRef} className="flex flex-col gap-3">
            {capabilityBars.map((bar, index) => (
              <Reveal key={bar.title} delay={index * 60}>
                <div className="hover-lift group rounded-2xl border border-black/10 bg-white/80 p-4 backdrop-blur-sm hover:border-accent/40 hover:bg-white hover:shadow-[0_22px_40px_-34px_rgba(0,0,0,0.55)]">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/[0.045] transition-transform duration-300 group-hover:scale-110"
                    >
                      <img
                        src={icons[bar.icon]}
                        alt=""
                        loading="lazy"
                        className="h-4 w-4 object-contain"
                      />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-display truncate text-[13px] font-bold tracking-tight sm:text-sm">
                        {bar.title}
                      </p>
                      <p className="text-[11px] text-ink/50">{bar.sub}</p>
                    </div>
                    <span className="font-mono-tech shrink-0 text-xs font-semibold text-accent sm:text-sm">
                      {bar.value}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${bar.title} proficiency`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={bar.value}
                    className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.07]"
                  >
                    <span
                      className="block h-full rounded-full bg-gradient-to-r from-accent via-[#f59e0b] to-[#fbbf24] transition-[width] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        width: barsInView ? `${bar.value}%` : "0%",
                        transitionDelay: barsInView ? `${index * 90}ms` : "0ms",
                      }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
