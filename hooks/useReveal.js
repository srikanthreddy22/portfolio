"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const DEFAULT_STAGGER = 0.09;
const DEFAULT_START = "top 78%";

/**
 * Animates descendant `[data-reveal]` elements into view on scroll.
 * Falls back immediately to visible state when reduced motion is preferred,
 * and cleans up ScrollTrigger instances on unmount.
 */
export function useReveal(options = {}) {
  const { stagger = DEFAULT_STAGGER, start = DEFAULT_START } = options;
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const context = gsap.context(() => {
      gsap.set(items, { opacity: 0, y: 42 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1.05,
        ease: "power3.out",
        stagger,
        scrollTrigger: {
          trigger: container,
          start,
          once: true,
        },
      });
    }, container);

    return () => context.revert();
  }, [stagger, start]);

  return containerRef;
}
