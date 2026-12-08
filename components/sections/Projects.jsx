"use client";

import { useReveal } from "@/lib/useReveal";
import { projects } from "@/lib/content";
import common from "./common.module.css";
import styles from "./Projects.module.css";

export default function Projects() {
  const ref = useReveal({ stagger: 0.07, start: "top 82%" });

  return (
    <section id="projects" ref={ref} className={common.section}>
      <div className={common.inner}>
        <div className={common.head}>
          <span className={common.kicker} data-reveal>
            Selected Work
          </span>
          <h2 className={common.title} data-reveal>
            Models that learn, <em>apps that ship.</em>
          </h2>
        </div>

        <div className={styles.grid}>
          {projects.map((p) => (
            <article key={p.title} className={styles.card} data-reveal>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <span className={styles.cardSubtitle}>{p.subtitle}</span>
                </div>
                {p.status && <span className={styles.badge}>{p.status}</span>}
              </div>

              <p className={styles.cardDesc}>{p.description}</p>

              <ul className={styles.tags}>
                {p.tags.map((t) => (
                  <li key={t} className={styles.tag}>
                    {t}
                  </li>
                ))}
                {p.github && (
                  <li>
                    <a
                      className={styles.tag}
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                  </li>
                )}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
