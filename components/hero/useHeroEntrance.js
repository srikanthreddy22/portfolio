"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

/**
 * Choreographs the staggered GSAP hero entrance once the stage is ready.
 * The outer stage opacity transition is CSS-driven via [data-ready="1"]
 * so hero visibility never gets stuck if JS animation is interrupted.
 */
export function useHeroEntrance({ rootRef, ready, styles }) {
  useEffect(() => {
    if (!ready) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(`.${styles.animItem}`, {
          opacity: 1,
          y: 0,
          filter: "none",
        });
        return;
      }

      const timeline = gsap.timeline({ delay: 0.35 });
      timeline
        .from(`.${styles.tagline}`, {
          y: 24,
          opacity: 0,
          filter: "blur(8px)",
          duration: 1,
          ease: "power3.out",
        })
        .from(
          `.${styles.nameLine}`,
          {
            yPercent: 115,
            opacity: 0,
            duration: 1.25,
            ease: "expo.out",
            stagger: 0.12,
          },
          "-=0.55"
        )
        .from(
          `.${styles.role}`,
          { y: 22, opacity: 0, duration: 0.9, ease: "power3.out" },
          "-=0.7"
        )
        .from(
          `.${styles.subtitle}`,
          { y: 18, opacity: 0, duration: 0.9, ease: "power3.out" },
          "-=0.65"
        )
        .from(
          `.${styles.links} > *`,
          {
            y: 14,
            opacity: 0,
            duration: 0.7,
            ease: "power2.out",
            stagger: 0.1,
          },
          "-=0.55"
        )
        .from(
          `.${styles.controls} > *`,
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
            stagger: 0.1,
          },
          "-=0.5"
        )
        .from(
          `.${styles.scrollIndicator}`,
          { opacity: 0, y: 10, duration: 0.8, ease: "power2.out" },
          "-=0.3"
        );
    }, rootRef);

    return () => context.revert();
  }, [ready, rootRef, styles]);
}
