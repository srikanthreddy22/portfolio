import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/constants/portfolio";

import styles from "./Experience.module.css";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionHeader kicker="Experience">
        Building experience in <em>Generative AI.</em>
      </SectionHeader>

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
                {job.points.map((point) => (
                  <li key={point} className={styles.point}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
