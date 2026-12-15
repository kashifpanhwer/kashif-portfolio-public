import { type ReactNode } from "react";
import { useInView } from "@/hooks/useAnimations";
import { cn } from "@/utils/cn";

export type RevealVariant = "up" | "fade" | "scale" | "left" | "right" | "blur";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds. */
  delay?: number;
  variant?: RevealVariant;
};

const hiddenByVariant: Record<RevealVariant, string> = {
  up: "translate-y-6 opacity-0",
  fade: "opacity-0",
  scale: "translate-y-4 scale-[0.94] opacity-0",
  left: "-translate-x-8 opacity-0",
  right: "translate-x-8 opacity-0",
  blur: "translate-y-4 opacity-0 blur-[6px]",
};

const shownByVariant: Record<RevealVariant, string> = {
  up: "translate-y-0 opacity-100",
  fade: "opacity-100",
  scale: "translate-y-0 scale-100 opacity-100",
  left: "translate-x-0 opacity-100",
  right: "translate-x-0 opacity-100",
  blur: "translate-y-0 opacity-100 blur-0",
};

/**
 * Fades + lifts content into place the first time it enters the viewport.
 * Falls back to fully visible when motion is reduced or IO is unavailable.
 */
export function Reveal({ children, className, delay = 0, variant = "up" }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.06, rootMargin: "0px 0px -6% 0px" });

  return (
    <div
      ref={ref}
      className={cn(
        "transition-[opacity,transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        inView ? shownByVariant[variant] : hiddenByVariant[variant],
        className,
      )}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
