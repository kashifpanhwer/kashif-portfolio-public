import { useState, type ComponentType, type FormEvent, type SVGProps } from "react";
import { profile, serviceOptions, whatsappUrl } from "@/data/content";
import { avatar } from "@/lib/assets";
import { useTilt } from "@/hooks/useAnimations";
import { cn } from "@/utils/cn";
import { Aurora } from "./Effects";
import { SplitText } from "./Motion";
import { Reveal } from "./Reveal";
import {
  ArrowUpRight,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

type InfoCardProps = {
  icon: IconComponent;
  tone: string;
  title: string;
  value: string;
  href?: string;
  badge?: string;
};

function InfoCard({ icon: Icon, tone, title, value, href, badge }: InfoCardProps) {
  const tiltRef = useTilt<HTMLDivElement>(4);
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl", tone)}
        >
          <Icon className="h-5 w-5" />
        </span>
        {href ? (
          <ArrowUpRight className="h-4 w-4 text-white/35 transition-colors group-hover:text-accent" />
        ) : badge ? (
          <span className="font-mono-tech rounded-md border border-white/10 px-2 py-1 text-[9px] font-semibold tracking-[0.12em] text-white/50">
            {badge}
          </span>
        ) : null}
      </div>
      <div>
        <p className="font-mono-tech text-[9.5px] font-semibold tracking-[0.16em] text-white/40 uppercase">
          {title}
        </p>
        <p className="font-display mt-1.5 text-sm leading-snug font-bold break-words text-white sm:text-[15px]">
          {value}
        </p>
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5 transition-colors duration-300 hover:border-accent/40 hover:bg-white/[0.06]";

  return (
    <div ref={tiltRef} className="tilt-card h-full rounded-2xl">
      {href ? (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={className}
        >
          {inner}
        </a>
      ) : (
        <div className={className}>{inner}</div>
      )}
    </div>
  );
}

const fieldLabel =
  "font-mono-tech block text-[10px] font-semibold uppercase tracking-[0.16em] text-white/45";
const fieldBase =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white transition-[border-color,box-shadow] placeholder:text-white/25 focus:border-accent/70 focus:shadow-[0_0_0_4px_rgba(236,78,57,0.14)] focus:outline-none";

function StartProjectForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError("Please add your name so Kashif knows who he is talking to.");
      return;
    }
    if (!service) {
      setError("Please choose the service you need.");
      return;
    }
    if (cleanMessage.length < 10) {
      setError("Tell Kashif a little more about the project — at least 10 characters.");
      return;
    }

    setError("");
    const brief = [
      "Assalam-o-Alaikum Kashif! I want to start a project.",
      "",
      `• Name: ${cleanName}`,
      `• Service: ${service}`,
      `• Details: ${cleanMessage}`,
    ].join("\n");
    window.open(whatsappUrl(brief), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6">
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
        <label className="block">
          <span className={fieldLabel}>Your name</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={40}
            placeholder="e.g. Ahmed Raza"
            autoComplete="name"
            className={fieldBase}
          />
        </label>

        <label className="block">
          <span className={fieldLabel}>Service needed</span>
          <span className="relative mt-2 block">
            <select
              value={service}
              onChange={(event) => setService(event.target.value)}
              className={cn(
                "w-full appearance-none rounded-xl border border-white/10 bg-[#16161b] px-4 py-3 pr-10 text-sm text-white transition-colors focus:border-accent/70 focus:outline-none",
                !service && "text-white/40",
              )}
            >
              <option value="" disabled className="bg-[#16161b] text-white">
                Choose a service…
              </option>
              {serviceOptions.map((option) => (
                <option key={option} value={option} className="bg-[#16161b] text-white">
                  {option}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-white/40"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </label>

        <label className="block sm:col-span-2">
          <span className={fieldLabel}>Your message</span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={4}
            maxLength={900}
            placeholder="e.g. I need a 5-page business website with a blog and WhatsApp orders."
            className={cn(fieldBase, "resize-y")}
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-xs font-medium text-red-400">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-col items-start gap-3">
        <button
          type="submit"
          className="shine inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-[#06320f] shadow-[0_18px_36px_-18px_rgba(37,211,102,0.9)] transition-all hover:-translate-y-0.5 hover:brightness-105"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Send on WhatsApp
        </button>
        <p className="font-mono-tech text-[10px] leading-relaxed text-white/40">
          This opens WhatsApp — your message is sent from WhatsApp itself, not from this website.
        </p>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      aria-label="Verified contact and profile hub"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#111115] pt-14 pb-28 text-[#f4f4f2] sm:pt-28 sm:pb-28 md:pb-20"
    >
      <Aurora tone="cool" />
      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-12">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
            {/* profile */}
            <div>
              <p className="font-mono-tech flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-xs">
                <span aria-hidden="true" className="text-white/50">
                  ◎
                </span>
                03. Verified Profile · Official
              </p>

              <div className="mt-6 flex items-start gap-4">
                <img
                  src={avatar}
                  alt="Kashif Panhwer"
                  width={72}
                  height={72}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-white/10 object-cover sm:h-[72px] sm:w-[72px]"
                />
                <div className="min-w-0">
                  <p className="font-display text-gradient-cool text-3xl leading-none font-bold tracking-tight sm:text-4xl">
                    Kashif
                  </p>
                  <p className="font-mono-tech mt-3 text-[10px] leading-relaxed tracking-[0.06em] text-white/60 sm:text-[11px]">
                    Full-Stack Web Developer · Three.js 3D · Cyber Security
                  </p>
                  <p className="font-mono-tech mt-1.5 text-[10px] leading-relaxed tracking-[0.04em] text-white/40 sm:text-[11px]">
                    Open for New Projects · Mirpurkhas, Sindh, Pakistan · Available Worldwide
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
                Kashif Panhwer helps founders and brands ship fast, secure and unforgettable digital
                products — from the first sketch to global edge deployment, all from Mirpurkhas,
                Sindh.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/60 sm:text-[15px]">
                Available for new projects — message on WhatsApp to start.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl(
                    "Assalam-o-Alaikum Kashif! I want to start a project. Let's discuss the details.",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shine inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-5 py-3 text-[13px] font-bold text-[#06320f] shadow-[0_18px_36px_-18px_rgba(37,211,102,0.9)] transition-all hover:-translate-y-0.5 hover:brightness-105"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Direct WhatsApp ({profile.phoneDisplay})
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex max-w-full items-center gap-2.5 rounded-xl bg-white px-5 py-3 text-[13px] font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-white/90"
                >
                  <MailIcon className="h-5 w-5 shrink-0 text-[#EA4335]" />
                  <span className="truncate">{profile.email}</span>
                </a>
              </div>

              <p className="font-mono-tech mt-4 text-[10px] tracking-[0.12em] text-white/35 uppercase">
                Website ·{" "}
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent"
                >
                  {profile.domain}
                </a>
              </p>
            </div>

            {/* channels */}
            <div className="flex flex-col gap-3">
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <InfoCard
                  icon={PhoneIcon}
                  tone="bg-[#25D366] text-white"
                  title="Phone & WhatsApp"
                  value={profile.phoneDisplay}
                  href={`tel:+${profile.phoneIntl}`}
                />
                <InfoCard
                  icon={MailIcon}
                  tone="border border-black/5 bg-white text-[#EA4335]"
                  title="Verified Gmail"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                />
                <InfoCard
                  icon={MapPinIcon}
                  tone="bg-accent/15 text-accent"
                  title="Base Location"
                  value={profile.location}
                  badge="PK"
                />
                <InfoCard
                  icon={GlobeIcon}
                  tone="bg-accent/15 text-accent"
                  title="Official Website"
                  value={profile.domain}
                  href={profile.website}
                />
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
                <p className="font-mono-tech flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.16em] text-white/40 uppercase">
                  <GlobeIcon className="h-3.5 w-3.5 text-accent" />
                  Verified Contact Channels
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={whatsappUrl("Assalam-o-Alaikum Kashif! I found you through your portfolio.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-white/75 transition-colors hover:border-accent/40 hover:text-white sm:text-xs"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    WhatsApp
                    <ArrowUpRight className="h-3 w-3 text-white/35" />
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-white/75 transition-colors hover:border-accent/40 hover:text-white sm:text-xs"
                  >
                    <MailIcon className="h-4 w-4 text-[#EA4335]" />
                    Email
                    <ArrowUpRight className="h-3 w-3 text-white/35" />
                  </a>
                  <a
                    href={profile.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-[11px] font-medium text-white/75 transition-colors hover:border-accent/40 hover:text-white sm:text-xs"
                  >
                    <GlobeIcon className="h-4 w-4 text-accent" />
                    {profile.tiktokHandle}
                    <ArrowUpRight className="h-3 w-3 text-white/35" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* start a project */}
        <Reveal delay={100}>
          <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:mt-16 sm:p-9">
            <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
              Start A Project
            </p>
            <SplitText
              segments={[
                { text: "Tell me what you" },
                { text: "need.", className: "font-serif-it" },
              ]}
              className="font-display mt-3 text-2xl leading-tight font-bold tracking-tight sm:text-[34px]"
              delay={60}
            />
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">
              Fill this in and press the button — WhatsApp opens with your message ready, and you
              send it from there.
            </p>
            <StartProjectForm />
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-[11px] leading-relaxed text-white/40 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Kashif Panhwer · Mirpurkhas, Sindh, Pakistan</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech tracking-[0.06em] uppercase transition-colors hover:text-white"
            >
              bykashif.site ↗
            </a>
            <a
              href={profile.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-tech tracking-[0.06em] uppercase transition-colors hover:text-white"
            >
              TikTok ↗
            </a>
            <a
              href="#top"
              className="font-mono-tech tracking-[0.06em] uppercase transition-colors hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
