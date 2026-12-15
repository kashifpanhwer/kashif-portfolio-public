import { type ReactNode } from "react";
import { navItems } from "@/data/content";
import { useMagnetic } from "@/hooks/useAnimations";
import { useActiveSection, usePrefersReducedMotion, useScrollProgress } from "@/hooks/usePortfolio";
import { cn } from "@/utils/cn";
import { ArrowUp } from "./Icons";

/** Wraps a button or link so it leans towards the cursor. */
export function Magnetic({
  children,
  strength = 6,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useMagnetic<HTMLSpanElement>(strength);
  return (
    <span ref={ref} className={cn("magnetic", className)}>
      {children}
    </span>
  );
}

/** Sections that share a rail item (they highlight their parent when in view). */
const RAIL_TARGETS: Record<string, string> = {
  top: "top",
  gallery: "gallery",
  about: "about",
  faq: "about",
  stack: "stack",
  skills: "stack",
  services: "services",
  reviews: "services",
  contact: "contact",
};

/**
 * Slim vertical section navigator (desktop only). The active dot stretches
 * into an accent bar and the label fades in on hover.
 */
export function ScrollRail() {
  const active = useActiveSection(Object.keys(RAIL_TARGETS), RAIL_TARGETS);

  return (
    <nav
      aria-label="Section progress"
      className="fixed top-1/2 right-0.5 z-30 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-white/10 bg-ink/85 px-1.5 py-3 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.65)] backdrop-blur-md xl:flex"
    >
      {navItems.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={`${item.label} section`}
            aria-current={isActive ? "true" : undefined}
            className="group relative flex h-4 w-4 items-center justify-center"
          >
            <span
              className={cn(
                "font-mono-tech pointer-events-none absolute right-7 rounded-full border border-white/10 bg-ink/95 px-2.5 py-1 text-[9px] font-semibold tracking-[0.16em] whitespace-nowrap text-white uppercase opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100",
                isActive && "text-accent",
              )}
            >
              {item.label}
            </span>
            <span
              className={cn(
                "block rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isActive
                  ? "h-4 w-[3px] bg-accent"
                  : "h-[3px] w-[3px] bg-white/30 group-hover:bg-white/70",
              )}
            />
          </a>
        );
      })}
    </nav>
  );
}

/** Floating back-to-top button with a circular reading-progress ring. */
export function BackToTop() {
  const progress = useScrollProgress();
  const reduced = usePrefersReducedMotion();
  const visible = progress > 0.06;
  const radius = 20;
  const circumference = 2 * Math.PI * radius;

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed right-5 bottom-5 z-40 hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-ink text-white shadow-[0_16px_36px_-14px_rgba(0,0,0,0.7)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-accent active:scale-95 sm:flex",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={radius} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="none"
          stroke="#EC4E39"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          className="transition-[stroke-dashoffset] duration-200 ease-out"
        />
      </svg>
      <ArrowUp className="relative h-[18px] w-[18px]" />
    </button>
  );
}

/** Slow drifting colour blobs used behind the dark sections. */
export function Aurora({ tone = "warm" }: { tone?: "warm" | "cool" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={cn(
          "animate-aurora-a absolute -top-40 left-[6%] h-[420px] w-[420px] rounded-full blur-3xl",
          tone === "warm"
            ? "bg-[radial-gradient(circle,rgba(236,78,57,0.22),transparent_65%)]"
            : "bg-[radial-gradient(circle,rgba(139,92,246,0.2),transparent_65%)]",
        )}
      />
      <div className="animate-aurora-b absolute top-[38%] right-[2%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.13),transparent_65%)] blur-3xl" />
      <div className="animate-aurora-a absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.12),transparent_65%)] blur-3xl [animation-delay:-8s]" />
    </div>
  );
}
