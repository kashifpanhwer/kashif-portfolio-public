import { Fragment } from "react";
import { useInView, useCountUp } from "@/hooks/useAnimations";
import { cn } from "@/utils/cn";

export type HeadingSegment = { text: string; className?: string };

/**
 * Word-by-word masked heading reveal.
 * Each word rises out of its own clipping mask, staggered, when the heading
 * scrolls into view. Segments let individual words keep their gradient or
 * serif-italic styling.
 */
export function SplitText({
  segments,
  className,
  delay = 0,
  stagger = 45,
}: {
  segments: HeadingSegment[];
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const [ref, inView] = useInView<HTMLHeadingElement>({ threshold: 0.25 });
  const words: HeadingSegment[] = [];

  for (const segment of segments) {
    for (const word of segment.text.split(" ")) {
      if (word) words.push({ text: word, className: segment.className });
    }
  }

  return (
    <h2 ref={ref} className={className}>
      {words.map((word, index) => (
        <Fragment key={`${word.text}-${index}`}>
          <span className="split-word">
            <span
              className={cn(
                "inline-block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform motion-reduce:transition-none",
                inView ? "translate-y-0" : "translate-y-[112%]",
                word.className,
              )}
              style={{ transitionDelay: `${delay + index * stagger}ms` }}
            >
              {word.text}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </h2>
  );
}

/** Number that counts up from its previous value when scrolled into view. */
export function CountUp({
  to,
  from = 0,
  decimals = 0,
  pad = 0,
  prefix = "",
  suffix = "",
  duration = 1700,
  className,
}: {
  to: number;
  from?: number;
  decimals?: number;
  /** Zero-pad the integer part to this many digits (e.g. 7 → "07"). */
  pad?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const value = useCountUp(to, { from, decimals, duration, start: inView });
  const formatted = pad > 0 ? value.padStart(pad, "0") : value;

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
