import ExternalLink from "@/components/ui/ExternalLink";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { certifications, education, positions } from "@/constants/portfolio";

import styles from "./Education.module.css";

export default function Education() {
  return (
    <Section id="education">
      <SectionHeader kicker="Education">
        The <em>foundation.</em>
      </SectionHeader>

      <div className={styles.timeline}>
        {education.map((entry) => (
          <article key={entry.school} className={styles.node} data-reveal>
            <span className={styles.dot} />
            <div className={styles.card}>
              <div className={styles.row}>
                <h3 className={styles.school}>{entry.school}</h3>
                <span className={styles.period}>{entry.period}</span>
              </div>
              <p className={styles.detail}>{entry.detail}</p>
              {entry.place && <span className={styles.place}>{entry.place}</span>}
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
                <ExternalLink href={cert.url}>{cert.name}</ExternalLink>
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
    </Section>
  );
}
