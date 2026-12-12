import Section from "@/components/ui/Section";
import sectionStyles from "@/components/ui/Section.module.css";
import { about } from "@/constants/portfolio";

import styles from "./About.module.css";

export default function About() {
  return (
    <Section id="about" glowClassName={styles.glow}>
      <div className={styles.grid}>
        <div className={styles.left}>
          <span className={sectionStyles.kicker} data-reveal>
            About
          </span>
          <h2 className={sectionStyles.title} data-reveal>
            Engineering <em>intelligent</em> systems, end to end.
          </h2>
          <p className={sectionStyles.lead} data-reveal>
            {about.lead}
          </p>
          <p className={styles.body} data-reveal>
            {about.body}
          </p>
        </div>

        <div className={styles.stats}>
          {about.stats.map((stat) => (
            <div key={stat.label} className={styles.stat} data-reveal>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
