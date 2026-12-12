import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { skills } from "@/constants/portfolio";

import styles from "./Skills.module.css";

const SKILLS_REVEAL = { stagger: 0.08 };

export default function Skills() {
  return (
    <Section
      id="skills"
      className={styles.section}
      glowClassName={styles.glow}
      revealOptions={SKILLS_REVEAL}
    >
      <SectionHeader
        kicker="Toolkit"
        className={styles.head}
        titleClassName={styles.title}
      >
        The stack behind <em>the work.</em>
      </SectionHeader>

      <div className={styles.grid}>
        {skills.map((category) => (
          <div key={category.group} className={styles.col} data-reveal>
            <h3 className={styles.group}>{category.group}</h3>
            <ul className={styles.items}>
              {category.items.map((item) => (
                <li key={item} className={styles.chip}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
