"use client";

import { useReveal } from "@/lib/useReveal";
import { experience } from "@/lib/content";
import common from "./common.module.css";
import styles from "./Experience.module.css";

export default function Experience() {
  const ref = useReveal();

  return (
    <section id="experience" ref={ref} className={common.section}>
      <div className={common.inner}>
        <div className={common.head}>
          <span className={common.kicker} data-reveal>
            Experience
          </span>
          <h2 className={common.title} data-reveal>
            Building experience in <em>Generative AI.</em>
          </h2>
        </div>

        <div className={styles.list}>
          {experience.map((job) => (
            <article key={job.company} className={styles.item} data-reveal>
              <div className={styles.meta}>
                <span className={styles.company}>{job.company}</span>
                {job.location && (
                  <span className={styles.location}>{job.location}</span>
                )}
                <span className={styles.period}>{job.period}</span>
              </div>
              <div className={styles.body}>
                <h3 className={styles.role}>{job.role}</h3>
                <ul className={styles.points}>
                  {job.points.map((pt, i) => (
                    <li key={i} className={styles.point}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
