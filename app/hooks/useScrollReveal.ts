"use client";

import { useEffect, useRef, useState } from "react";

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useScrollReveal<T extends Element = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const { threshold = 0.12, rootMargin = "0px 0px -60px 0px", once = true } = options;
  const ref = useRef<T>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

/** Returns a CSS class string for a reveal animation */
export function revealClass(
  isVisible: boolean,
  variant: "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scaleUp" = "fadeUp",
  delay: number = 0
): string {
  const base = "transition-all ease-out";
  const duration = "duration-700";
  const delayClass = delay > 0 ? `delay-[${delay}ms]` : "";

  const variants: Record<typeof variant, { hidden: string; visible: string }> = {
    fadeUp: {
      hidden: "opacity-0 translate-y-10",
      visible: "opacity-100 translate-y-0",
    },
    fadeIn: {
      hidden: "opacity-0",
      visible: "opacity-100",
    },
    slideLeft: {
      hidden: "opacity-0 -translate-x-12",
      visible: "opacity-100 translate-x-0",
    },
    slideRight: {
      hidden: "opacity-0 translate-x-12",
      visible: "opacity-100 translate-x-0",
    },
    scaleUp: {
      hidden: "opacity-0 scale-95",
      visible: "opacity-100 scale-100",
    },
  };

  const { hidden, visible } = variants[variant];
  return `${base} ${duration} ${delayClass} ${isVisible ? visible : hidden}`;
}
