import { useLayoutEffect, useRef, useState } from "react";
import { navItems, whatsappUrl } from "@/data/content";
import { useScrolled } from "@/hooks/useAnimations";
import { useActiveSection } from "@/hooks/usePortfolio";
import { cn } from "@/utils/cn";
import { Magnetic } from "./Effects";
import { VerifiedBadge } from "./Icons";

/** Sections that share a nav tab (they highlight their parent when in view). */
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

const ALL_IDS = Object.keys(RAIL_TARGETS);

const START_LINK = whatsappUrl(
  "Assalam-o-Alaikum Kashif! I visited your portfolio and want to start a project.",
);

function LogoMark() {
  return (
    <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-ink shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
      <span
        aria-hidden="true"
        className="brand-shine-mark absolute -inset-2 bg-[conic-gradient(from_0deg,transparent_0_240deg,#EC4E39_360deg)] opacity-80"
      />
      <span aria-hidden="true" className="absolute inset-[1.5px] rounded-[10px] bg-ink" />
      <span className="font-portfolio-hero relative z-10 text-[17px] leading-none text-accent sm:text-[19px]">
        K
      </span>
    </span>
  );
}

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand-shine group inline-flex select-none items-center gap-2.5 sm:gap-3">
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="inline-flex items-baseline gap-1.5">
          <span className="font-display text-base font-bold tracking-tight text-ink sm:text-lg">
            KASHIF
          </span>
          {!compact && (
            <span className="font-mono-tech hidden rounded bg-accent/12 px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-accent xl:inline">
              OFFICIAL PORTFOLIO
            </span>
          )}
          <VerifiedBadge className="h-[18px] w-[18px] shrink-0 self-center" />
        </span>
        {compact && (
          <span className="font-mono-tech pt-1 text-[8px] font-semibold tracking-[0.18em] text-ink/45 uppercase">
            Full-Stack Developer
          </span>
        )}
      </span>
    </span>
  );
}

function desktopLinkClass(active: boolean) {
  return cn(
    "relative z-10 shrink-0 rounded-full px-3.5 py-2.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 xl:px-5 xl:text-sm",
    active ? "text-white" : "text-white/70 hover:text-white",
  );
}

function mobileLinkClass(active: boolean) {
  return cn(
    "shrink-0 rounded-full px-2.5 py-2 text-[10px] font-semibold whitespace-nowrap transition-colors sm:px-3 sm:text-[11px]",
    active ? "bg-accent text-white" : "text-white/75 hover:bg-white/10 hover:text-white",
  );
}

export function Header() {
  const active = useActiveSection(ALL_IDS, RAIL_TARGETS);
  const scrolled = useScrolled(10);
  const navRef = useRef<HTMLElement | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  /* Slide the coral indicator under the active link. */
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const update = () => {
      const link = nav.querySelector<HTMLElement>(`[data-nav="${active}"]`);
      if (!link) return;
      const left = link.offsetLeft;
      const width = link.offsetWidth;
      setPill((previous) =>
        previous.ready && previous.left === left && previous.width === width
          ? previous
          : { left, width, ready: true },
      );
    };

    update();
    const resizer =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    resizer?.observe(nav);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update).catch(() => {});

    return () => {
      resizer?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [active]);

  return (
    <>
      {/* Desktop header */}
      <header
        className={cn(
          "sticky top-0 z-40 hidden transition-shadow duration-500 lg:block",
          scrolled && "shadow-[0_16px_34px_-28px_rgba(0,0,0,0.55)]",
        )}
      >
        <div className="bg-[#E5E5E3]">
          <div className="mx-auto grid h-[68px] w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 pt-4 lg:px-12">
            <a
              href="#top"
              aria-label="Kashif Panhwer — back to top"
              className="justify-self-start whitespace-nowrap"
            >
              <Wordmark />
            </a>

            <nav
              ref={navRef}
              aria-label="Primary"
              className="relative inline-flex items-center gap-0.5 justify-self-center rounded-full bg-ink px-2 py-1.5 text-white shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-4px_rgba(0,0,0,0.1)]"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 bottom-1.5 left-0 rounded-full bg-accent shadow-[0_8px_20px_-10px_rgba(236,78,57,0.9)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  width: pill.width,
                  transform: `translateX(${pill.left}px)`,
                  opacity: pill.ready ? 1 : 0,
                }}
              />
              {navItems.map((item) => (
                <a
                  key={item.id}
                  data-nav={item.id}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  className={desktopLinkClass(active === item.id)}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-2 justify-self-end">
              <Magnetic strength={5}>
                <a
                  href={START_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shine inline-flex items-center justify-center rounded-full bg-accent px-3.5 py-2 text-[11px] font-semibold whitespace-nowrap text-white shadow-[0_10px_24px_-12px_rgba(236,78,57,0.9)] transition-all hover:-translate-y-0.5 hover:brightness-110 xl:px-4 xl:py-2.5 xl:text-xs"
                >
                  Get Started
                </a>
              </Magnetic>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center rounded-full bg-ink px-3.5 py-2 text-[11px] font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-ink/85 xl:px-4 xl:py-2.5 xl:text-xs"
              >
                View Gallery
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / tablet top bar */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#E8E8E6]/95 backdrop-blur-md lg:hidden">
        <div className="flex h-[52px] items-center justify-between gap-3 px-4">
          <a href="#top" aria-label="Kashif Panhwer — back to top">
            <Wordmark compact />
          </a>
          <Magnetic strength={4}>
            <a
              href={START_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="shine inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-[11px] font-semibold whitespace-nowrap text-white shadow-[0_8px_20px_-10px_rgba(236,78,57,0.9)]"
            >
              Get Started
            </a>
          </Magnetic>
        </div>
      </header>

      {/* Mobile floating bottom navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="no-scrollbar fixed bottom-3 left-1/2 z-40 flex max-w-[calc(100vw-1.25rem)] -translate-x-1/2 items-center gap-0.5 overflow-x-auto rounded-full bg-ink px-1.5 py-1.5 text-white shadow-[0_14px_34px_-10px_rgba(0,0,0,0.65)] lg:hidden"
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? "true" : undefined}
            className={mobileLinkClass(active === item.id)}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
