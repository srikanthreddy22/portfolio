"use client";

import { useReveal } from "@/lib/useReveal";
import { education } from "@/lib/content";
import common from "./common.module.css";
import styles from "./Education.module.css";

export default function Education() {
  const ref = useReveal();

  return (
    <section id="education" ref={ref} className={common.section}>
      <div className={common.inner}>
        <div className={common.head}>
          <span className={common.kicker} data-reveal>
            Education
          </span>
          <h2 className={common.title} data-reveal>
            The <em>foundation.</em>
          </h2>
        </div>

        <div className={styles.timeline}>
          {education.map((e) => (
            <article key={e.school} className={styles.node} data-reveal>
              <span className={styles.dot} />
              <div className={styles.card}>
                <div className={styles.row}>
                  <h3 className={styles.school}>{e.school}</h3>
                  <span className={styles.period}>{e.period}</span>
                </div>
                <p className={styles.detail}>{e.detail}</p>
                <span className={styles.place}>{e.place}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
