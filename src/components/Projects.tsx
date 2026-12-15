import { useMemo, useState } from "react";
import { projectFilters, projects, services, whatsappUrl, type Project, type Service } from "@/data/content";
import { projectShots, serviceCovers } from "@/lib/assets";
import { useTilt } from "@/hooks/useAnimations";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";
import { CountUp, SplitText } from "./Motion";
import { Aurora } from "./Effects";
import { ArrowUpRight, GlobeIcon, SearchIcon } from "./Icons";

type Mode = "services" | "projects";

const MODE_TABS: { id: Mode; label: string }[] = [
  { id: "services", label: "Services" },
  { id: "projects", label: "Live Projects" },
];

const cardBase =
  "tilt-card group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#131318] hover:border-accent/40 hover:shadow-[0_30px_60px_-36px_rgba(236,78,57,0.45)]";

const tagBase =
  "font-mono-tech rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[9.5px] font-medium text-white/60";

function CardMedia({
  src,
  alt,
  badge,
  index,
  label,
  animate = false,
}: {
  src?: string;
  alt: string;
  badge: string;
  index: string;
  label: string;
  animate?: boolean;
}) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-[#1b1b21]">
      {src && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={cn(
            "h-full w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]",
            animate && "animate-cover",
          )}
        />
      )}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/25"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover:left-[130%] group-hover:opacity-100"
      />
      <span className="font-mono-tech absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[9px] font-semibold tracking-[0.14em] text-white/85 uppercase backdrop-blur-md">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
        {badge}
      </span>
      <span className="font-mono-tech absolute top-3 right-3 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold text-white/75 backdrop-blur-md">
        {index}
      </span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 px-4 pb-3">
        <span className="font-mono-tech text-[9px] font-semibold tracking-[0.18em] text-white/70 uppercase">
          {label}
        </span>
        <span className="font-mono-tech text-[9px] font-semibold tracking-[0.14em] text-white/50 uppercase">
          Kashif Panhwer
        </span>
      </div>
    </div>
  );
}

function ServiceCard({ service, onShowWork }: { service: Service; onShowWork: () => void }) {
  const tiltRef = useTilt<HTMLElement>(4);
  return (
    <article ref={tiltRef} className={cardBase}>
      <CardMedia
        src={serviceCovers[service.cover]}
        alt={`${service.title} — service illustration`}
        badge={service.tag}
        index={service.index}
        label="Service Showcase"
        animate
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
          {service.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-white/55 sm:text-sm">{service.desc}</p>
        <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
          {service.tags.map((tag) => (
            <span key={tag} className={tagBase}>
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <a
            href={whatsappUrl(
              `Assalam-o-Alaikum Kashif! I'm interested in your "${service.title}" service for my business.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-white transition-colors hover:text-accent"
          >
            Discuss This Service
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
          <button
            type="button"
            onClick={onShowWork}
            className="font-mono-tech cursor-pointer text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-white/50 uppercase transition-colors hover:text-accent"
          >
            See Live Work →
          </button>
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const tiltRef = useTilt<HTMLElement>(4);
  return (
    <article ref={tiltRef} className={cardBase}>
      <CardMedia
        src={projectShots[project.cover]}
        alt={`${project.title} — live project preview`}
        badge="Live"
        index={project.index}
        label="Selected Work"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
          {project.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-white/55 sm:text-sm">{project.desc}</p>
        <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span key={tag} className={tagBase}>
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display group/link inline-flex items-center gap-1.5 text-[13px] font-bold text-white transition-colors hover:text-accent"
          >
            View Live
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </a>
          {project.caseStudy ? (
            <a
              href={project.caseStudy}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-white/50 uppercase transition-colors hover:text-accent"
            >
              Case Study
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : (
            <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] whitespace-nowrap text-white/40 uppercase">
              <GlobeIcon className="h-3 w-3" />
              Official Site
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [mode, setMode] = useState<Mode>("services");
  const [category, setCategory] = useState<string>("All Systems");
  const [query, setQuery] = useState("");

  const listedServices = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return services.filter(
      (service) =>
        !needle ||
        `${service.title} ${service.desc} ${service.tags.join(" ")} ${service.index} ${service.tag}`
          .toLowerCase()
          .includes(needle),
    );
  }, [query]);

  const listedProjects = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const inCategory = category === "All Systems" || project.category === category;
      const inQuery =
        !needle ||
        `${project.title} ${project.desc} ${project.tags.join(" ")} ${project.category} ${project.index}`
          .toLowerCase()
          .includes(needle);
      return inCategory && inQuery;
    });
  }, [category, query]);

  const total = mode === "services" ? services.length : projects.length;
  const visible = mode === "services" ? listedServices.length : listedProjects.length;

  const resetFilters = () => {
    setQuery("");
    setCategory("All Systems");
  };

  const showProjects = () => {
    setMode("projects");
    setCategory("All Systems");
    setQuery("");
  };

  const gridKey = `${mode}|${category}|${query.trim().toLowerCase()}`;

  return (
    <section
      id="services"
      aria-label="Services and selected work"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#0b0b0e] py-14 text-[#f4f4f2] sm:py-28"
    >
      <Aurora />
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-12">
        {/* header */}
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
          <div>
            <Reveal>
              <p className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-accent uppercase sm:text-xs">
                02. Services &amp; Work{" "}
                <span className="text-white/35">· Live Content · Kashif Panhwer</span>
              </p>
            </Reveal>
            <SplitText
              segments={[
                { text: "What I Do For Your" },
                { text: "Business", className: "text-gradient-warm" },
              ]}
              className="font-display mt-4 max-w-3xl text-[30px] leading-[1.1] font-bold tracking-[-0.025em] text-white sm:text-5xl"
              delay={80}
            />
            <Reveal delay={140}>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/55 sm:text-base">
                Every service and project below is real work by Kashif Panhwer — full-stack builds,
                3D scenes, security, e-commerce, AI-ready SEO and design. Switch between services
                and live deployments to explore.
              </p>
            </Reveal>
          </div>

          <Reveal delay={180} variant="scale">
            <div className="flex items-end gap-6 sm:gap-10">
              <div>
                <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  <CountUp to={visible} pad={2} />
                </p>
                <p className="font-mono-tech mt-1 text-[9px] tracking-[0.16em] text-white/45 uppercase sm:text-[10px]">
                  {mode === "services" ? "Services Listed" : "Matching Projects"}
                </p>
              </div>
              <span aria-hidden="true" className="mb-1 h-10 w-px bg-white/10" />
              <div>
                <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  <CountUp to={total} pad={2} />
                </p>
                <p className="font-mono-tech mt-1 text-[9px] tracking-[0.16em] text-white/45 uppercase sm:text-[10px]">
                  {mode === "services" ? "Service Lines" : "Live Deployments"}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* controls */}
        <Reveal delay={80}>
          <div className="mt-8 border-t border-white/10 pt-4 sm:mt-10">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="group"
                  aria-label="Switch between services and live projects"
                  className="inline-flex items-center gap-1 rounded-2xl bg-white/[0.06] p-1"
                >
                  {MODE_TABS.map((tab) => {
                    const isActive = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          setMode(tab.id);
                          if (tab.id === "projects") setCategory("All Systems");
                          setQuery("");
                        }}
                        className={cn(
                          "cursor-pointer rounded-lg px-3.5 py-2 text-[11px] font-semibold transition-all duration-300 sm:text-xs",
                          isActive
                            ? "bg-accent text-white shadow-[0_10px_24px_-14px_rgba(236,78,57,0.9)]"
                            : "text-white/60 hover:bg-white/[0.06] hover:text-white",
                        )}
                      >
                        {tab.label} ({tab.id === "services" ? services.length : projects.length})
                      </button>
                    );
                  })}
                </div>

                {mode === "projects" && (
                  <div
                    role="group"
                    aria-label="Filter projects by category"
                    className="anim-fade-up flex flex-wrap items-center gap-2"
                  >
                    {projectFilters.map((entry) => {
                      const isActive = category === entry;
                      const count =
                        entry === "All Systems"
                          ? projects.length
                          : projects.filter((project) => project.category === entry).length;
                      return (
                        <button
                          key={entry}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setCategory(entry)}
                          className={cn(
                            "cursor-pointer rounded-full border px-3 py-1.5 text-[10px] font-semibold transition-all duration-300 sm:text-[11px]",
                            isActive
                              ? "border-accent/60 bg-accent/15 text-white"
                              : "border-white/10 bg-white/[0.04] text-white/55 hover:-translate-y-0.5 hover:border-white/20 hover:text-white",
                          )}
                        >
                          {entry} ({count})
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <label className="relative block w-full xl:w-[260px]">
                <span className="sr-only">Search services and live projects</span>
                <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={mode === "services" ? "Search services…" : "Search projects…"}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.05] py-2.5 pr-3 pl-10 text-sm text-white transition-shadow placeholder:text-white/30 focus:border-accent/60 focus:shadow-[0_0_0_4px_rgba(236,78,57,0.12)] focus:outline-none"
                />
              </label>
            </div>
          </div>
        </Reveal>

        {/* cards */}
        <div className="mt-6 sm:mt-8">
          {visible === 0 ? (
            <div className="anim-fade-up rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center">
              <p className="font-display text-lg font-bold sm:text-xl">
                Nothing matches that search yet.
              </p>
              <p className="mt-1.5 text-sm text-white/50">
                Try a shorter keyword, or reset the filters to see everything.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="shine mt-5 cursor-pointer rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div
              key={gridKey}
              className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
            >
              {mode === "services"
                ? listedServices.map((service, index) => (
                    <Reveal key={service.id} delay={(index % 6) * 55} variant="scale" className="h-full">
                      <ServiceCard service={service} onShowWork={showProjects} />
                    </Reveal>
                  ))
                : listedProjects.map((project, index) => (
                    <Reveal key={project.id} delay={(index % 6) * 55} variant="scale" className="h-full">
                      <ProjectCard project={project} />
                    </Reveal>
                  ))}
            </div>
          )}
        </div>

        <p className="font-mono-tech mt-8 text-[10px] leading-relaxed tracking-[0.14em] text-white/35 uppercase">
          {mode === "services"
            ? "Every service includes a clear plan, milestone updates and a fixed delivery window."
            : "Every deployment above is live — open it in a new tab and see the real thing."}
        </p>
      </div>
    </section>
  );
}
