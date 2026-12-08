"use client";

import { useReveal } from "@/lib/useReveal";
import { certifications, education, positions } from "@/lib/content";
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
                {e.place && <span className={styles.place}>{e.place}</span>}
              </div>
            </article>
          ))}
        </div>

        <div className={styles.extras}>
          <section className={styles.extraCard} data-reveal>
            <h3 className={styles.extraTitle}>Certifications</h3>
            <ul className={styles.extraList}>
              {certifications.map((cert) => (
                <li key={cert.name}>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {cert.name}
                  </a>
                  <span>{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className={styles.extraCard} data-reveal>
            <h3 className={styles.extraTitle}>Positions of Responsibility</h3>
            <ul className={styles.extraList}>
              {positions.map((position) => (
                <li key={position}>{position}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
