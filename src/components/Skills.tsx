import { skillGroups } from "@/data/content";
import { Reveal } from "./Reveal";
import { SplitText } from "./Motion";

type SkillGroup = (typeof skillGroups)[number];

/** Each group cascades its chips in once it scrolls into view. */
function SkillList({ group, groupIndex }: { group: SkillGroup; groupIndex: number }) {
  return (
    <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
      {group.skills.map((skill, index) => (
        <li
          key={skill}
          className="anim-pop group flex items-center gap-2.5 rounded-xl border border-black/10 bg-white px-4 py-3 text-[13px] font-medium text-ink/80 shadow-[0_10px_24px_-26px_rgba(0,0,0,0.7)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-white hover:shadow-[0_20px_34px_-26px_rgba(0,0,0,0.55)] sm:text-sm"
          style={{ animationDelay: `${Math.min(groupIndex * 30 + index * 30, 360)}ms` }}
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: group.color }}
          />
          {skill}
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      aria-label="Skills and tools"
      className="mx-auto w-full max-w-[1440px] px-4 py-14 sm:px-12 sm:py-20"
    >
      <Reveal variant="fade">
        <p className="font-mono-tech text-[10px] font-semibold tracking-[0.16em] text-accent uppercase sm:text-xs">
          My Skills
        </p>
      </Reveal>
      <SplitText
        segments={[
          { text: "What I know. What I" },
          { text: "build.", className: "font-serif-it" },
        ]}
        className="font-display mt-4 text-[30px] leading-[1.1] font-bold tracking-[-0.025em] sm:text-5xl"
        delay={80}
      />
      <Reveal delay={140}>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/65 sm:text-base">
          Every service below is backed by the real tools I use daily — from full-stack web apps and
          3D scenes to zero-trust security and AI-ready search.
        </p>
      </Reveal>

      <div className="mt-10 space-y-8 sm:space-y-9">
        {skillGroups.map((group, groupIndex) => (
          <Reveal key={group.title} delay={groupIndex * 50}>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3
                  className="font-display text-xl font-bold tracking-tight sm:text-2xl"
                  style={{ color: group.color }}
                >
                  {group.title}
                </h3>
                <span className="rounded-full bg-ink px-2.5 py-1 text-[10px] font-semibold text-white">
                  {group.skills.length} skills
                </span>
                <span aria-hidden="true" className="h-px min-w-10 flex-1 bg-black/10" />
              </div>

              <SkillList group={group} groupIndex={groupIndex} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
