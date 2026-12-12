"use client";

import { useReveal } from "@/hooks/useReveal";
import styles from "./Section.module.css";

/**
 * Shared section wrapper that attaches scroll-reveal animations, optional
 * ambient glow backdrop, and centered container width.
 */
export default function Section({
  id,
  className = "",
  glowClassName = "",
  revealOptions,
  children,
}) {
  const sectionRef = useReveal(revealOptions);
  const sectionClasses = className
    ? `${styles.section} ${className}`
    : styles.section;

  return (
    <section id={id} ref={sectionRef} className={sectionClasses}>
      {glowClassName && (
        <div
          className={`${styles.glow} ${glowClassName}`}
          aria-hidden="true"
        />
      )}
      <div className={styles.inner}>{children}</div>
    </section>
  );
}
