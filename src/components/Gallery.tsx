import { useMemo, useState } from "react";
import { galleryFilters, galleryItems, type GalleryFilterId } from "@/data/content";
import { galleryPhotos } from "@/lib/assets";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { Lightbox, type LightboxItem } from "./Lightbox";
import { CountUp, SplitText } from "./Motion";
import { SearchIcon } from "./Icons";

type LayoutMode = "masonry" | "uniform";

const chipBase =
  "rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors sm:px-4 sm:text-xs cursor-pointer";

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState<LayoutMode>("uniform");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = useMemo<LightboxItem[]>(
    () =>
      galleryItems
        .map((item, index) => ({ ...item, src: galleryPhotos[index] ?? "" }))
        .filter((item) => Boolean(item.src)),
    [],
  );

  const counts: Record<GalleryFilterId, number> = useMemo(
    () => ({
      all: items.length,
      Portrait: items.filter((item) => item.category === "Portrait").length,
      Cinematic: items.filter((item) => item.category === "Cinematic").length,
    }),
    [items],
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const inFilter = filter === "all" || item.category === filter;
      const inQuery =
        !needle || `${item.title} ${item.n} ${item.category}`.toLowerCase().includes(needle);
      return inFilter && inQuery;
    });
  }, [items, filter, query]);

  const openViewer = (item: LightboxItem) => {
    const index = filtered.findIndex((entry) => entry.n === item.n);
    if (index >= 0) setOpenIndex(index);
  };

  const gridKey = `${filter}|${query.trim().toLowerCase()}|${layout}`;

  return (
    <section
      id="gallery"
      aria-label="Curated photography and visual showcase"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-12 sm:py-28"
    >
      {/* header */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
        <Reveal>
          <p className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-accent uppercase sm:text-xs">
            01. Curated Archive <span className="text-ink/40">· Live Content · Kashif Panhwer</span>
          </p>
          <SplitText
            segments={[
              { text: "Selected" },
              { text: "Visual", className: "text-gradient-warm" },
              { text: "& Portrait Picks" },
            ]}
            className="font-display mt-4 max-w-3xl text-[30px] leading-[1.1] font-bold tracking-[-0.025em] sm:text-5xl"
          />
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/65 sm:text-base">
            A curated showcase of frames shot with and for Kashif Panhwer — editorial portraits and
            cinematic selects, shown clean with no clutter. Tap any frame to open it full screen.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex items-end gap-6 sm:gap-10">
            <div>
              <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                <CountUp to={filtered.length} pad={2} />
              </p>
              <p className="font-mono-tech mt-1 text-[9px] tracking-[0.16em] text-ink/50 uppercase sm:text-[10px]">
                Visible Plates
              </p>
            </div>
            <span aria-hidden="true" className="mb-1 h-10 w-px bg-black/10" />
            <div>
              <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                <CountUp to={items.length} pad={2} />
              </p>
              <p className="font-mono-tech mt-1 text-[9px] tracking-[0.16em] text-ink/50 uppercase sm:text-[10px]">
                Total Archive
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* controls */}
      <Reveal delay={80}>
        <div className="mt-8 border-t border-black/10 pt-4 sm:mt-10">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div
              role="group"
              aria-label="Filter frames by category"
              className="flex w-max max-w-full items-center gap-1 rounded-2xl bg-black/[0.05] p-1"
            >
              {galleryFilters.map((entry) => {
                const isActive = filter === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(entry.id)}
                    className={cn(
                      chipBase,
                      isActive
                        ? "bg-ink text-white shadow-[0_8px_20px_-12px_rgba(0,0,0,0.8)]"
                        : "text-ink/60 hover:bg-white/70 hover:text-ink",
                    )}
                  >
                    {entry.label} ({counts[entry.id]})
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <label className="relative block w-full sm:w-[250px]">
                <span className="sr-only">Search frames by title or number</span>
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink/40" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search title or #01…"
                  className="w-full rounded-xl border border-black/10 bg-white/70 py-2.5 pr-3 pl-10 text-sm text-ink transition-shadow placeholder:text-ink/35 focus:border-ink/30 focus:shadow-[0_0_0_4px_rgba(20,20,20,0.06)] focus:outline-none"
                />
              </label>

              <span
                aria-hidden="true"
                className="font-mono-tech hidden items-center gap-1.5 rounded-xl border border-black/10 bg-white/60 px-3 py-2.5 text-[11px] font-medium text-ink/60 sm:inline-flex"
              >
                01 <span className="text-ink/35">→</span> 12
              </span>

              <div
                role="group"
                aria-label="Grid layout"
                className="inline-flex items-center gap-1 rounded-xl border border-black/10 bg-white/60 p-1"
              >
                {(["masonry", "uniform"] as LayoutMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    aria-pressed={layout === mode}
                    onClick={() => setLayout(mode)}
                    className={cn(
                      "cursor-pointer rounded-lg px-3 py-1.5 text-[11px] font-semibold capitalize transition-colors",
                      layout === mode ? "bg-ink text-white" : "text-ink/55 hover:text-ink",
                    )}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* grid — remounts on filter changes so the tiles cascade back in */}
      <div className="mt-6 sm:mt-8">
        {filtered.length === 0 ? (
          <div className="anim-fade-up rounded-3xl border border-dashed border-black/15 px-6 py-16 text-center">
            <p className="font-display text-lg font-bold sm:text-xl">No frames match that search.</p>
            <p className="mt-1.5 text-sm text-ink/55">
              Try a different title or number — or reset the filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setFilter("all");
              }}
              className="shine mt-5 cursor-pointer rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div
            key={gridKey}
            className={cn(
              layout === "masonry"
                ? "columns-2 gap-3 sm:columns-3 sm:gap-6 lg:columns-4"
                : "grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4",
            )}
          >
            {filtered.map((item, index) => (
              <Reveal
                key={item.n}
                delay={(index % 8) * 45}
                className={cn(layout === "masonry" && "mb-3 break-inside-avoid sm:mb-6")}
              >
                <button
                  type="button"
                  onClick={() => openViewer(item)}
                  aria-label={`Open frame ${item.n} — ${item.title} (${item.category})`}
                  className={cn(
                    "group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-black/10 bg-[#D8D8D4] text-left transition-transform duration-300 will-change-transform hover:-translate-y-1 sm:rounded-2xl",
                    layout === "uniform" && "aspect-[3/4]",
                  )}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={cn(
                      "transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]",
                      layout === "uniform"
                        ? "h-full w-full object-cover object-[center_20%]"
                        : "block h-auto w-full",
                    )}
                  />

                  {/* gradient + sweep of light on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100"
                  />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-3.5 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4"
                  >
                    <span className="min-w-0">
                      <span className="font-mono-tech block text-[9px] font-semibold tracking-[0.16em] text-white/70 uppercase">
                        {item.category} · {item.n}
                      </span>
                      <span className="font-display mt-1 block truncate text-sm font-bold text-white sm:text-base">
                        {item.title}
                      </span>
                    </span>
                    <span className="font-mono-tech shrink-0 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[9px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
                      View ↗
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <p className="font-mono-tech mt-8 text-[10px] tracking-[0.16em] text-ink/40 uppercase">
        Tap any frame for the full-resolution viewer
      </p>

      {openIndex !== null && (
        <Lightbox
          items={filtered}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={(next) => setOpenIndex(next)}
        />
      )}
    </section>
  );
}
