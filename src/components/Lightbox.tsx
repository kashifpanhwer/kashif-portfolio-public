import { useCallback, useEffect } from "react";
import type { GalleryItem } from "@/data/content";
import { useBodyScrollLock } from "@/hooks/usePortfolio";
import { ChevronLeft, ChevronRight, CloseIcon } from "./Icons";

export type LightboxItem = GalleryItem & { src: string };

type LightboxProps = {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
};

const arrowClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition-colors hover:border-accent hover:text-accent sm:h-12 sm:w-12";

export function Lightbox({ items, index, onClose, onNavigate }: LightboxProps) {
  useBodyScrollLock(true);

  const go = useCallback(
    (direction: number) => {
      onNavigate((index + direction + items.length) % items.length);
    },
    [index, items.length, onNavigate],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go, onClose]);

  const item = items[index];
  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Portrait viewer — ${item.title}`}
      className="lightbox-backdrop fixed inset-0 z-[80] flex flex-col bg-[#0b0b0e]/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-8">
        <p className="font-mono-tech text-[10px] font-semibold tracking-[0.18em] text-white/60 uppercase">
          Frame {item.n} <span className="text-white/30">/</span>{" "}
          {String(items.length).padStart(2, "0")} · {item.category}
        </p>
        <button
          type="button"
          autoFocus
          onClick={(event) => {
            event.stopPropagation();
            onClose();
          }}
          aria-label="Close portrait viewer"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-accent hover:text-accent"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center gap-2 px-3 pb-5 sm:gap-5 sm:px-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous portrait"
          className={arrowClass}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <figure className="flex h-full min-w-0 flex-1 flex-col items-center justify-center gap-4 sm:gap-5">
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            draggable={false}
            className="anim-zoom-in max-h-[56vh] w-auto max-w-full rounded-2xl object-contain shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:max-h-[64vh]"
          />
          <figcaption className="text-center">
            <p className="font-serif-it text-xl text-white sm:text-2xl">{item.title}</p>
            <p className="mt-1 text-xs text-white/50">
              Kashif Panhwer · {item.category} · Frame {item.n}
            </p>
          </figcaption>
        </figure>

        <button type="button" onClick={() => go(1)} aria-label="Next portrait" className={arrowClass}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <p className="font-mono-tech hidden pb-5 text-center text-[10px] tracking-[0.18em] text-white/35 uppercase sm:block">
        Esc to close · ← → to browse
      </p>
    </div>
  );
}
