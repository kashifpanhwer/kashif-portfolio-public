import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  heroFanGalleryIndices,
  heroFanStart,
  heroServiceWords,
  marqueeItems,
  profile,
} from "@/data/content";
import { galleryPhotos } from "@/lib/assets";
import { usePrefersReducedMotion } from "@/hooks/usePortfolio";
import { cn } from "@/utils/cn";
import { ChevronLeft, ChevronRight, SparkleIcon } from "./Icons";

/* ------------------------------------------------------------------ */
/*  Title — two skewed layers (outline + solid) that sway in opposite  */
/*  directions, exactly like the reference hero.                       */
/* ------------------------------------------------------------------ */

const TITLE_SIZE =
  "font-portfolio-hero whitespace-nowrap text-[clamp(1.75rem,8.4vw,5.2rem)] leading-none tracking-[0.04em] select-none";

const CLIP = {
  upperOutline: "polygon(56% -25%, 100% -25%, 100% 125%, 48% 125%)",
  upperSolid: "polygon(0% -25%, 56% -25%, 48% 125%, 0% 125%)",
  lowerOutline: "polygon(0% -25%, 52% -25%, 44% 125%, 0% 125%)",
  lowerSolid: "polygon(52% -25%, 100% -25%, 100% 125%, 44% 125%)",
} as const;

function TitleLayer({
  outlineClip,
  solidClip,
  outlineClass,
  offset,
}: {
  outlineClip: string;
  solidClip: string;
  outlineClass: string;
  offset: string;
}) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{ transform: `translate3d(0px, ${offset}, 0px) skewX(-10deg) scaleX(1.08)` }}
    >
      <span className={cn(TITLE_SIZE, "relative z-10", outlineClass)} style={{ clipPath: outlineClip }}>
        PORTFOLIO
      </span>
      <span className="absolute inset-0 z-20 flex items-center justify-center">
        <span className={cn(TITLE_SIZE, "text-[#181818]")} style={{ clipPath: solidClip }}>
          PORTFOLIO
        </span>
      </span>
    </div>
  );
}

function SwayTitle() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-full w-full items-center justify-center"
      style={{ transform: "rotate(-3.2deg)" }}
    >
      <span className="title-sway-upper absolute inset-0 flex items-center justify-center">
        <TitleLayer
          outlineClip={CLIP.upperOutline}
          solidClip={CLIP.upperSolid}
          outlineClass="text-stroke-dark"
          offset="-9px"
        />
      </span>
      <span className="title-sway-lower absolute inset-0 flex items-center justify-center">
        <TitleLayer
          outlineClip={CLIP.lowerOutline}
          solidClip={CLIP.lowerSolid}
          outlineClass="text-stroke-thin"
          offset="9px"
        />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hanging four-point stars + registration marks                      */
/* ------------------------------------------------------------------ */

type Star = {
  left: number;
  len: number;
  size: number;
  color: string;
  dur: number;
  delay: number;
  drop: number;
  md?: boolean;
};

/** Percentages and colour order follow the reference: coral / amber / ink. */
const STARS: Star[] = [
  { left: 7.2, len: 82, size: 17, color: "#ec4e39", dur: 3.6, delay: 0.1, drop: 0.12 },
  { left: 15.9, len: 98, size: 13, color: "#f59e0b", dur: 4.2, delay: 0.35, drop: 0.24 },
  { left: 25.05, len: 68, size: 15, color: "#141414", dur: 3.2, delay: 0.5, drop: 0.36 },
  { left: 33.83, len: 104, size: 12, color: "#ec4e39", dur: 4.0, delay: 0.2, drop: 0.46 },
  { left: 43.4, len: 84, size: 19, color: "#ec4e39", dur: 3.8, delay: 0.4, drop: 0.3 },
  { left: 52.97, len: 94, size: 14, color: "#f59e0b", dur: 3.4, delay: 0.15, drop: 0.5, md: true },
  { left: 62.18, len: 74, size: 17, color: "#141414", dur: 4.4, delay: 0.3, drop: 0.4, md: true },
  { left: 71.9, len: 104, size: 13, color: "#ec4e39", dur: 3.3, delay: 0.45, drop: 0.2, md: true },
  { left: 81.25, len: 82, size: 18, color: "#f59e0b", dur: 4.1, delay: 0.25, drop: 0.34 },
  { left: 91.04, len: 100, size: 15, color: "#ec4e39", dur: 3.7, delay: 0.55, drop: 0.42 },
];

function HeroStars() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto h-[104px] w-full max-w-[1440px] shrink-0 overflow-hidden sm:h-[134px]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-black/15" />
      {STARS.map((star, index) => (
        <div
          key={index}
          className={cn("absolute top-0 -translate-x-1/2", star.md && "hidden md:block")}
          style={{ left: `${star.left}%` }}
        >
          <div className="star-drop-in origin-top" style={{ animationDelay: `${star.drop}s` }}>
            <div className="flex origin-top scale-y-[0.76] flex-col items-center sm:scale-y-100">
              <div
                className="star-sway flex flex-col items-center will-change-transform"
                style={{ animationDuration: `${star.dur}s`, animationDelay: `${star.delay}s` }}
              >
                <span
                  className="block w-px"
                  style={{
                    height: star.len,
                    background:
                      "linear-gradient(to bottom, rgba(20,20,20,0.04), rgba(20,20,20,0.32))",
                  }}
                />
                <SparkleIcon
                  className="star-twinkle -mt-px block shrink-0"
                  style={{
                    width: star.size,
                    height: star.size,
                    color: star.color,
                    animationDelay: `${star.delay}s`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function PlusMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "absolute hidden h-4 w-4 items-center justify-center rounded-full border border-black/35 md:flex",
        className,
      )}
    >
      <span className="absolute h-px w-2 bg-black/45" />
      <span className="absolute h-2 w-px bg-black/45" />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Dial — in-flow at the bottom of the hero, partly below the edge    */
/* ------------------------------------------------------------------ */

function Dial() {
  return (
    <div className="dial-neumorphic relative flex h-full w-full flex-col items-center justify-start rounded-full border border-white/80 pt-3.5 sm:pt-4">
      <div className="relative z-10 flex flex-col items-center">
        <span
          aria-hidden="true"
          className="block h-0 w-0 border-r-[5px] border-b-[8px] border-l-[5px] border-r-transparent border-b-ink border-l-transparent sm:border-r-[6px] sm:border-b-[10px] sm:border-l-[6px]"
        />
        <span className="font-display mt-1 text-[10px] font-bold tracking-[0.18em] text-ink sm:text-xs">
          ME
        </span>
      </div>

      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="dial-ring-rock pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id="portfolio-dial-ring"
            d="M 100,100 m -66,0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
          />
        </defs>
        {/* Rotated so the natural gap between repeats sits at 12 o'clock,
            leaving the top of the dial clear for the ME marker. */}
        <g transform="rotate(146.7 100 100)">
          <text
            fill="rgba(20,20,20,0.45)"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="3.2"
            fontFamily="'JetBrains Mono', ui-monospace, monospace"
          >
            <textPath href="#portfolio-dial-ring" startOffset="0%">
              • PORTFOLIO • PORTFOLIO • PORTFOLIO
            </textPath>
          </text>
        </g>
      </svg>

      <a
        href="#gallery"
        aria-label="View gallery"
        className="font-mono-tech relative z-10 mt-4 rounded-full bg-black/[0.06] px-3 py-1 text-[9px] font-semibold tracking-[0.14em] text-ink/70 transition-colors duration-300 hover:bg-accent hover:text-white sm:mt-7 sm:px-3.5 sm:text-[10px]"
      >
        VIEW GALLERY
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Portrait fan                                                       */
/* ------------------------------------------------------------------ */

/** Offsets from the upright card: x, y, rotation, scale, z-index, opacity. */
const FAN_OFFSETS = [
  { x: 0, y: 0, r: 0, s: 1, z: 60, o: 1 },
  { x: 253, y: 48, r: 19.8, s: 0.945, z: 45, o: 1 },
  { x: 471, y: 186, r: 39.6, s: 0.89, z: 35, o: 0.97 },
  { x: 623, y: 393, r: 59.3, s: 0.835, z: 25, o: 0.72 },
];

function fanScaleForWidth(width: number) {
  if (width < 640) return 0.72;
  if (width < 1024) return 0.9;
  return 1;
}

function PortraitWheel({
  active,
  onSelect,
  entered,
}: {
  active: number;
  onSelect: (index: number) => void;
  entered: boolean;
}) {
  const fan = heroFanGalleryIndices.map((index) => galleryPhotos[index]).filter(Boolean);
  const total = fan.length;
  const [fanScale, setFanScale] = useState(() =>
    typeof window === "undefined" ? 1 : fanScaleForWidth(window.innerWidth),
  );

  useEffect(() => {
    const onResize = () => setFanScale(fanScaleForWidth(window.innerWidth));
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      {fan.map((src, i) => {
        let diff = (((i - active) % total) + total) % total;
        if (diff > total / 2) diff -= total;
        const distance = Math.min(Math.abs(diff), FAN_OFFSETS.length - 1);
        const offset = FAN_OFFSETS[distance];
        const direction = diff === 0 ? 0 : diff > 0 ? 1 : -1;

        const style: CSSProperties = entered
          ? {
              zIndex: offset.z,
              opacity: offset.o,
              transform: `translate(calc(-50% + ${direction * offset.x * fanScale}px), ${
                offset.y * fanScale
              }px) rotate(${direction * offset.r}deg) scale(${offset.s})`,
              transitionDelay: `${200 + i * 70}ms`,
            }
          : {
              zIndex: 60,
              opacity: 0,
              transform: "translate(-50%, 56px) rotate(0deg) scale(0.55)",
              transitionDelay: "0ms",
            };

        return (
          <button
            key={i}
            type="button"
            onClick={() => onSelect(i)}
            tabIndex={distance === 0 ? 0 : -1}
            aria-label={
              distance === 0
                ? `Portrait ${i + 1} of ${total} — currently upright`
                : `Rotate the wheel to portrait ${i + 1} of ${total}`
            }
            aria-current={distance === 0 ? "true" : undefined}
            className="fan-card-shadow absolute top-2 left-1/2 h-[236px] w-[168px] cursor-pointer overflow-hidden rounded-[22px] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform select-none sm:top-6 sm:h-[336px] sm:w-[248px] sm:rounded-[26px]"
            style={style}
          >
            <img
              src={src}
              alt={`Kashif Panhwer portrait ${i + 1}`}
              loading={distance === 0 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="pointer-events-none h-full w-full object-cover object-[center_20%]"
            />
          </button>
        );
      })}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [word, setWord] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [activeCard, setActiveCard] = useState(heroFanStart);
  const [entered, setEntered] = useState(false);
  /** Bumped whenever the visitor rotates the wheel, to restart the autoplay timer. */
  const [manualKey, setManualKey] = useState(0);

  const heroRef = useRef<HTMLElement | null>(null);
  const fanRef = useRef<HTMLDivElement | null>(null);
  const titleParallaxRef = useRef<HTMLDivElement | null>(null);
  const wheelParallaxRef = useRef<HTMLDivElement | null>(null);
  const finePointerRef = useRef(false);
  const ignoreClickRef = useRef(false);
  const dragRef = useRef({ x: 0, y: 0, active: false, moved: false });

  const total = heroFanGalleryIndices.length;

  /* ---------------- entrance sequence ---------------- */
  useEffect(() => {
    if (reduced) {
      setEntered(true);
      return;
    }
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setEntered(true));
    });
    const safety = window.setTimeout(() => setEntered(true), 600);
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      window.clearTimeout(safety);
    };
  }, [reduced]);

  /* ---------------- rotating service word ---------------- */
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(
      () => setWord((current) => (current + 1) % heroServiceWords.length),
      2800,
    );
    return () => window.clearInterval(timer);
  }, [reduced]);

  /* ---------------- only auto-rotate while visible ---------------- */
  useEffect(() => {
    const el = fanRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(Boolean(entries[0]?.isIntersecting)),
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !inView || !entered) return;
    const timer = window.setInterval(() => setActiveCard((current) => (current + 1) % total), 4200);
    return () => window.clearInterval(timer);
  }, [reduced, paused, inView, entered, total, manualKey]);

  useEffect(() => {
    finePointerRef.current = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  /* ---------------- rotation helpers ---------------- */
  const rotateBy = useCallback(
    (direction: number) => {
      setActiveCard((current) => (current + direction + total) % total);
      setManualKey((key) => key + 1);
    },
    [total],
  );

  const handleSelect = useCallback((index: number) => {
    if (ignoreClickRef.current) return;
    setActiveCard(index);
    setManualKey((key) => key + 1);
  }, []);

  const handleWheelKeys = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      rotateBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      rotateBy(1);
    }
  };

  /* ---------------- drag / swipe the wheel ---------------- */
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragRef.current = { x: event.clientX, y: event.clientY, active: true, moved: false };
    setPaused(true);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      drag.moved = true;
      ignoreClickRef.current = true;
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active) return;
    drag.active = false;
    setPaused(false);
    const dx = event.clientX - drag.x;
    if (Math.abs(dx) > 40) {
      rotateBy(dx < 0 ? 1 : -1);
      ignoreClickRef.current = true;
    }
    if (drag.moved) {
      window.setTimeout(() => {
        ignoreClickRef.current = false;
      }, 90);
    }
  };

  const handlePointerCancel = () => {
    dragRef.current.active = false;
    ignoreClickRef.current = false;
    setPaused(false);
  };

  /* ---------------- pointer spotlight + parallax ---------------- */
  const handleHeroPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero || reduced || !finePointerRef.current) return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    hero.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    hero.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    const nx = x - 0.5;
    const ny = y - 0.5;
    if (titleParallaxRef.current) {
      titleParallaxRef.current.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(-ny * 8).toFixed(1)}px, 0)`;
    }
    if (wheelParallaxRef.current) {
      wheelParallaxRef.current.style.transform = `translate3d(${(nx * 20).toFixed(1)}px, ${(ny * 12).toFixed(1)}px, 0)`;
    }
  };

  const resetHeroPointer = () => {
    const hero = heroRef.current;
    if (!hero) return;
    hero.style.setProperty("--mx", "50%");
    hero.style.setProperty("--my", "42%");
    if (titleParallaxRef.current) titleParallaxRef.current.style.transform = "";
    if (wheelParallaxRef.current) wheelParallaxRef.current.style.transform = "";
  };

  return (
    <section
      id="top"
      ref={heroRef}
      aria-label="Interactive portfolio showcase"
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={resetHeroPointer}
      className="studio-canvas-bg relative flex min-h-[670px] w-full flex-col overflow-hidden select-none sm:min-h-[860px] lg:h-[900px]"
    >
      {/* studio spotlight that follows the cursor */}
      <div aria-hidden="true" className="hero-spotlight pointer-events-none absolute inset-0 z-[5]" />

      {/* stars strip — first block in the flow, like the reference */}
      <HeroStars />

      {/* corner brackets (absolute to the hero, like the reference overlay) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-4 z-20 h-2.5 w-2.5 border-t border-l border-black/40 sm:top-6 sm:left-12"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-4 z-20 h-2.5 w-2.5 border-t border-r border-black/40 sm:top-6 sm:right-12"
      />

      {/* welcome row */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1360px] items-start justify-between px-5 pt-6 sm:px-14 sm:pt-10">
        <div
          className={cn(
            "flex flex-col gap-1.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:gap-2",
            entered ? "translate-y-0 opacity-100 blur-0" : "translate-y-3 opacity-0 blur-[2px]",
          )}
          style={{ transitionDelay: entered ? "80ms" : "0ms" }}
        >
          <p className="font-portfolio-hero origin-left scale-x-105 text-[11px] leading-[1.08] tracking-[0.14em] text-ink sm:text-sm">
            WELCOME
            <br />
            TO MY
          </p>
          <div className="flex items-center gap-1.5 pt-0.5" aria-hidden="true">
            <span className="h-[2.5px] w-6 bg-ink sm:h-[3px] sm:w-7" />
            <span className="h-px w-4 bg-ink/60 sm:w-5" />
          </div>
        </div>

        <a
          href="#gallery"
          aria-label="Jump to Full Photography Grid"
          className={cn(
            "group relative flex h-9 w-9 items-center justify-center rounded-full border border-ink/80 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-accent sm:h-10 sm:w-10",
            entered ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
          style={{ transitionDelay: entered ? "220ms" : "0ms" }}
        >
          <svg
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
            className="h-6 w-6 text-ink transition-transform duration-300 group-hover:rotate-45 group-hover:text-accent sm:h-7 sm:w-7"
          >
            <polygon
              points="18,2 29,7 34,18 29,29 18,34 7,29 2,18 7,7"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M18 7 L20.8 15.2 L29 18 L20.8 20.8 L18 29 L15.2 20.8 L7 18 L15.2 15.2 Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <circle cx="18" cy="18" r="2" fill="currentColor" />
          </svg>
        </a>
      </div>

      {/* registration marks */}
      <PlusMark className="top-[35%] left-8" />
      <PlusMark className="top-[35%] right-8" />
      <PlusMark className="bottom-10 left-8" />
      <PlusMark className="bottom-10 right-8" />

      {/* title block */}
      <div className="relative z-20 mx-auto mt-1 flex w-full max-w-[1360px] flex-col items-center px-3 sm:px-12">
        <h1 className="sr-only">
          {profile.name} — {profile.role} portfolio
        </h1>

        <div
          ref={titleParallaxRef}
          className="w-full max-w-[1140px] transition-transform duration-500 ease-out will-change-transform"
        >
          <div
            className={cn(
              "flex h-[78px] w-full items-center justify-center transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] sm:h-[145px]",
              entered
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-8 scale-[0.92] opacity-0",
            )}
            style={{ transitionDelay: entered ? "120ms" : "0ms" }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="mr-6 hidden h-5 w-5 shrink-0 -rotate-6 text-ink sm:block md:mr-10"
            >
              <polygon points="3,12 20,5 15,12 20,19" stroke="currentColor" strokeWidth="1.6" />
            </svg>

            <div className="relative flex h-full w-full max-w-[330px] items-center justify-center sm:max-w-[680px] md:max-w-[820px]">
              <SwayTitle />
            </div>

            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="ml-6 hidden h-5 w-5 shrink-0 -rotate-6 text-ink sm:block md:ml-10"
            >
              <polygon points="21,12 4,5 9,12 4,19" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </div>
        </div>

        <div
          className={cn(
            "z-20 mt-3 flex w-full max-w-[1020px] items-center justify-center px-4 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-8 sm:px-8",
            entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: entered ? "380ms" : "0ms" }}
        >
          <span className="font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-ink/80 uppercase sm:text-[11px] sm:tracking-[0.16em]">
            Full-Stack Web Developer
          </span>
        </div>

        <div
          className={cn(
            "z-20 mt-2 flex w-full items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:mt-4",
            entered ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: entered ? "480ms" : "0ms" }}
        >
          <p className="font-mono-tech flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-ink/60 uppercase sm:text-xs">
            <span>We do</span>
            <span
              key={word}
              className="animate-service-word font-display text-xs font-bold normal-case tracking-tight sm:text-base"
            >
              {heroServiceWords[word]}
            </span>
          </p>
        </div>
      </div>

      {/* portrait fan */}
      <div className="relative z-20 mt-4 flex w-full flex-1 items-center justify-center sm:mt-1">
        <div
          ref={wheelParallaxRef}
          className="w-full max-w-[1440px] transition-transform duration-500 ease-out will-change-transform"
        >
          <div
            ref={fanRef}
            role="group"
            aria-roledescription="carousel"
            aria-label="Kashif Panhwer portrait wheel — swipe, drag or use the arrow keys to rotate"
            onKeyDown={handleWheelKeys}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={(event) => {
              if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
                setPaused(true);
              }
            }}
            onBlur={() => setPaused(false)}
            className="relative mx-auto flex h-[275px] w-full max-w-[1440px] touch-pan-y items-center justify-center sm:h-[385px]"
          >
            <PortraitWheel active={activeCard} onSelect={handleSelect} entered={entered} />
          </div>
        </div>
      </div>

      {/* dial + previous / next */}
      <div className="relative z-30 flex w-full flex-col items-center justify-end pt-1 sm:pt-2">
        <div className="flex items-center gap-4 sm:gap-14">
          <button
            type="button"
            onClick={() => rotateBy(-1)}
            aria-label="Previous portfolio portrait"
            className="flex h-10 w-10 -translate-y-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/90 text-ink transition-all duration-300 hover:bg-ink hover:text-white active:scale-90 sm:-translate-y-12"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="h-52 w-52 -mb-24 shrink-0 sm:h-72 sm:w-72 sm:-mb-32">
            <div
              className={cn(
                "h-full w-full transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                entered
                  ? "translate-y-0 scale-100 opacity-100"
                  : "translate-y-10 scale-90 opacity-0",
              )}
              style={{ transitionDelay: entered ? "700ms" : "0ms" }}
            >
              <Dial />
            </div>
          </div>

          <button
            type="button"
            onClick={() => rotateBy(1)}
            aria-label="Next portfolio portrait"
            className="flex h-10 w-10 -translate-y-10 cursor-pointer items-center justify-center rounded-full border border-black/15 bg-white/90 text-ink transition-all duration-300 hover:bg-ink hover:text-white active:scale-90 sm:-translate-y-12"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Highlights marquee                                                 */
/* ------------------------------------------------------------------ */

export function HeroMarquee() {
  return (
    <div
      aria-label="Highlights"
      className="w-full overflow-hidden border-y border-white/10 bg-[#141414] py-3 text-white select-none sm:py-4"
    >
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {[0, 1, 2, 3].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy > 0 ? true : undefined}
          >
            {marqueeItems.map((item, index) => (
              <span key={index} className="inline-flex items-center gap-6 sm:gap-8">
                <span className="font-portfolio-hero text-sm leading-[32px] font-extrabold tracking-tight whitespace-nowrap uppercase sm:text-2xl">
                  {item}
                </span>
                <span aria-hidden="true" className="animate-marquee-dot text-2xl leading-none">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
