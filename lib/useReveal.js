"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * useReveal — staggered scroll-into-view entrance for any [data-reveal]
 * descendants of the returned ref. Fail-safe: if motion is reduced, items
 * are simply shown. Cleans up its ScrollTriggers on unmount.
 */
export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(items, { opacity: 0, y: 42 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1.05,
        ease: "power3.out",
        stagger: options.stagger ?? 0.09,
        scrollTrigger: {
          trigger: el,
          start: options.start ?? "top 78%",
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [options.stagger, options.start]);

  return ref;
}
