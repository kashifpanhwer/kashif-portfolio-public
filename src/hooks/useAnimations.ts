import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePortfolio";

function prefersReduced() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function canHover() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

/** Observes an element and flips to true the first time it enters the viewport. */
export function useInView<T extends Element>(options: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
} = {}) {
  const { threshold = 0.15, rootMargin = "0px 0px -8% 0px", once = true } = options;
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined" || prefersReduced()) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.disconnect();
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return [ref, inView] as const;
}

/**
 * Eases a number from its previous value to `to` while `start` is true.
 * Returns a fixed-precision string. Reduced motion jumps straight to `to`.
 */
export function useCountUp(
  to: number,
  options: { from?: number; duration?: number; decimals?: number; start?: boolean } = {},
) {
  const { from = 0, duration = 1700, decimals = 0, start = true } = options;
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? to : from);
  const currentRef = useRef(reduced ? to : from);

  useEffect(() => {
    if (!start) return;

    if (reduced) {
      currentRef.current = to;
      setValue(to);
      return;
    }

    const begin = currentRef.current;
    if (begin === to) {
      setValue(to);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = begin + (to - begin) * eased;
      currentRef.current = next;
      setValue(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, duration, start, reduced]);

  return value.toFixed(decimals);
}

/**
 * Subtle 3D tilt that follows the pointer across a card.
 * Writes --rx / --ry on the element; pair with the `.tilt-card` class.
 */
export function useTilt<T extends HTMLElement>(max = 4.5) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover() || prefersReduced()) return;

    let frame = 0;
    let active = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const apply = () => {
      frame = 0;
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      el.style.setProperty("--rx", `${currentX.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${currentY.toFixed(2)}deg`);
      if (active || Math.abs(targetX - currentX) > 0.02 || Math.abs(targetY - currentY) > 0.02) {
        frame = requestAnimationFrame(apply);
      }
    };

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const py = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      targetX = -py * max;
      targetY = px * max;
      active = true;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      active = false;
      targetX = 0;
      targetY = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointercancel", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointercancel", onLeave);
      if (frame) cancelAnimationFrame(frame);
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };
  }, [max]);

  return ref;
}

/** Pulls an element towards the cursor. Pair with the `.magnetic` class. */
export function useMagnetic<T extends HTMLElement>(strength = 7) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !canHover() || prefersReduced()) return;

    const onMove = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `translate3d(${(px * strength * 2).toFixed(2)}px, ${(py * strength * 2).toFixed(2)}px, 0)`;
    };

    const onLeave = () => {
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointercancel", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointercancel", onLeave);
      el.style.transform = "";
    };
  }, [strength]);

  return ref;
}

/** True once the page has been scrolled past `threshold` pixels. */
export function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > threshold);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [threshold]);

  return scrolled;
}
