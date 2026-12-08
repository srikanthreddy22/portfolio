"use client";

import { useReveal } from "@/lib/useReveal";
import { skills } from "@/lib/content";
import common from "./common.module.css";
import styles from "./Skills.module.css";

export default function Skills() {
  const ref = useReveal({ stagger: 0.08 });

  return (
    <section id="skills" ref={ref} className={`${common.section} ${styles.section}`}>
      <div
        className={common.glow}
        style={{ width: 420, height: 420, background: "var(--accent-blue-glow)", bottom: "-140px", right: "-100px" }}
      />
      <div className={common.inner}>
        <div className={`${common.head} ${styles.head}`}>
          <span className={common.kicker} data-reveal>
            Toolkit
          </span>
          <h2 className={`${common.title} ${styles.title}`} data-reveal>
            The stack behind <em>the work.</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {skills.map((cat) => (
            <div key={cat.group} className={styles.col} data-reveal>
              <h3 className={styles.group}>{cat.group}</h3>
              <ul className={styles.items}>
                {cat.items.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
