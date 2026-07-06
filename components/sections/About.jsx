"use client";

import { useReveal } from "@/lib/useReveal";
import { about } from "@/lib/content";
import common from "./common.module.css";
import styles from "./About.module.css";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" ref={ref} className={common.section}>
      <div className={common.glow} style={{ width: 480, height: 480, background: "rgba(255,138,61,0.16)", top: "-120px", left: "-120px" }} />
      <div className={common.inner}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <span className={common.kicker} data-reveal>
              About
            </span>
            <h2 className={common.title} data-reveal>
              Engineering <em>intelligent</em> systems, end to end.
            </h2>
            <p className={common.lead} data-reveal>
              {about.lead}
            </p>
            <p className={styles.body} data-reveal>
              {about.body}
            </p>
          </div>

          <div className={styles.stats}>
            {about.stats.map((s) => (
              <div key={s.label} className={styles.stat} data-reveal>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
